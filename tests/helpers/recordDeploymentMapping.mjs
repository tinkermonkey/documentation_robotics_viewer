// Records the dr CLI's `c4-deployment` answer for a running `dr serve`, with the model it read, as
// tests/fixtures/c4-deployment-mapping.json. Run by hand when the mapping changes; never at test time.
//   DR_URL=http://127.0.0.1:18741 DR_TOKEN=<token> DR_PROJECT=shop [DR_CHECKOUT=main] [DR_CLI_NOTE='0.12.0 main c5ab2d1e'] \
//     node tests/helpers/recordDeploymentMapping.mjs
// Use a scratch farm (see tests/fixtures/README.md), never the central process on :8080.
import { writeFileSync } from 'node:fs';
import path from 'node:path';

const { DR_URL, DR_TOKEN, DR_PROJECT, DR_CHECKOUT = 'main' } = process.env;
if (!DR_URL || !DR_TOKEN || !DR_PROJECT) {
  console.error('Set DR_URL, DR_TOKEN and DR_PROJECT (and DR_CHECKOUT, default main).');
  process.exit(2);
}
const base = `${DR_URL}/api/projects/${encodeURIComponent(DR_PROJECT)}/checkouts/${encodeURIComponent(DR_CHECKOUT)}`;
const get = async (url) => {
  const response = await fetch(url, { headers: { Authorization: `Bearer ${DR_TOKEN}` } });
  if (!response.ok) throw new Error(`${url}: ${response.status} ${await response.text()}`);
  return response.json();
};
const [health, model, answer] = await Promise.all([get(`${DR_URL}/health`), get(`${base}/model`), get(`${base}/mappings/c4-deployment`)]);
const out = path.join(import.meta.dirname, '../fixtures/c4-deployment-mapping.json');
writeFileSync(out, `${JSON.stringify({ recordedWith: { cli: process.env.DR_CLI_NOTE ?? health.version ?? null, specVersion: answer.specVersion }, model, answer }, null, 1)}\n`);
console.log(`wrote ${out}`);
