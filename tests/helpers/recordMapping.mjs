// Reads a mapping payload ({ nodes, links }) on stdin and prints the mapped graph the dr CLI's
// engine makes of it, as `POST /api/projects/.../mappings/{id}` would. Run by `c4Mapped.ts` when
// it records a fixture; never at test time.
//   DR_CLI=<documentation_robotics>/cli  MAPPING=c4  node recordMapping.mjs < payload.json
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const cli = process.env.DR_CLI;
if (!cli) {
  console.error('Set DR_CLI to the cli/ folder of a built documentation_robotics checkout (npm run build in cli/).');
  process.exit(2);
}
const load = (name) => import(pathToFileURL(path.join(cli, 'dist/mapping', name)).href);
const [{ loadMapping }, { applyMapping }, { graphFromDrPayload }] = await Promise.all([load('load.js'), load('engine.js'), load('sources.js')]);

let text = '';
for await (const chunk of process.stdin) text += chunk;
const mapping = await loadMapping(process.env.MAPPING ?? 'c4');
const { graph, issues } = graphFromDrPayload(JSON.parse(text));
process.stdout.write(JSON.stringify({ ...applyMapping(mapping, graph), specVersion: mapping.specVersion ?? null, sourceIssues: issues }));
