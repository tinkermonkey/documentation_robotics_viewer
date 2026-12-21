/**
 * e2eServerScript.spec.ts — scripts/e2e-server.sh stops the DR process it started when the run ends, however it
 * ends, and never one it didn't start (documentation_robotics#2412). A stand-in `dr` stands for the CLI: it answers
 * the script's version and help probes and, as `serve --foreground --json`, spawns a child that prints the ready line
 * (the real launcher spawns serve-entry the same way). A bystander process stands for the user's own DR process.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import { chmodSync, mkdtempSync, mkdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const SCRIPT = resolve(__dirname, '../../scripts/e2e-server.sh');
const alive = (pid: number): boolean => {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
};
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const until = async (fn: () => boolean, ms: number): Promise<boolean> => {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    if (fn()) return true;
    await sleep(100);
  }
  return fn();
};

const FAKE_DR = `#!/bin/bash
case "$1" in
  --version) echo "CLI Version: 9.9.9"; exit 0 ;;
  serve)
    if [ "$2" = "--help" ]; then echo "Usage: dr serve [options] --state-dir <dir>"; exit 0; fi
    # serve --foreground --json: the launcher runs one child that serves, and waits for it.
    bash -c 'echo "{\\"ready\\":true,\\"pid\\":$$}"; exec sleep 600' &
    CHILD=$!
    trap 'kill $CHILD 2>/dev/null; exit 0' TERM
    wait $CHILD
    ;;
esac
`;

describe('scripts/e2e-server.sh stops what it started', () => {
  const live: ChildProcess[] = [];
  const dirs: string[] = [];
  afterEach(() => {
    for (const c of live.splice(0)) if (c.pid && alive(c.pid)) c.kill('SIGKILL');
    for (const d of dirs.splice(0)) rmSync(d, { recursive: true, force: true });
  });

  async function startScript(port: string) {
    const dir = mkdtempSync(join(tmpdir(), 'e2e-script-spec-'));
    dirs.push(dir);
    mkdirSync(join(dir, 'bundle'));
    writeFileSync(join(dir, 'bundle', 'index.html'), '<html></html>');
    writeFileSync(join(dir, 'dr'), FAKE_DR);
    chmodSync(join(dir, 'dr'), 0o755);
    const bystander = spawn('sleep', ['600'], { stdio: 'ignore' });
    live.push(bystander);
    const script = spawn('bash', [SCRIPT], {
      stdio: ['ignore', 'pipe', 'pipe'],
      env: {
        ...process.env,
        DR_CLI: join(dir, 'dr'),
        E2E_PORT: port,
        E2E_BUNDLE: join(dir, 'bundle'),
        E2E_INFO: join(dir, 'server.json'),
        TMPDIR: dir,
      },
    });
    live.push(script);
    let out = '';
    script.stdout!.on('data', (b) => (out += b));
    script.stderr!.on('data', (b) => (out += b));
    expect(await until(() => out.includes('e2e-server: serving'), 30_000), out).toBe(true);
    const ready = join(dir, `dr-viewer-e2e-${port}`, 'ready.json');
    const entry = Number(/"pid":(\d+)/.exec(spawnSync('cat', [ready], { encoding: 'utf8' }).stdout)![1]);
    expect(alive(entry)).toBe(true);
    return { dir, script, entry, bystander, work: join(dir, `dr-viewer-e2e-${port}`) };
  }

  it('on SIGTERM stops its server and removes its files, and leaves a bystander', async () => {
    const r = await startScript('18101');
    r.script.kill('SIGTERM');
    expect(await until(() => !alive(r.entry), 10_000)).toBe(true);
    expect(await until(() => !existsSync(r.work), 5_000)).toBe(true);
    expect(alive(r.bystander.pid!)).toBe(true);
  }, 60_000);

  it('after a SIGKILL of the script (no trap runs), stops its server and leaves a bystander', async () => {
    const r = await startScript('18102');
    r.script.kill('SIGKILL');
    expect(await until(() => !alive(r.entry), 15_000)).toBe(true);
    expect(await until(() => !existsSync(r.work), 5_000)).toBe(true);
    expect(alive(r.bystander.pid!)).toBe(true);
  }, 60_000);
});
