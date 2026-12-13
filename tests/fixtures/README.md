# Test fixtures

Real `/api/*` responses captured from a running `dr visualize` backend. These
make the data-transform unit tests deterministic (no live server needed at test
time).

| File | Source endpoint | Captured shape |
|---|---|---|
| `model.json` | `GET /api/model` | `{ nodes (285), links (445) }` |
| `spec.json` | `GET /api/spec` | `schema-collection` (16 layer schemas) |
| `c4-mapping.json` | the dr CLI's `c4` mapping (`POST .../mappings/c4`) | recorded answers of the CLI's own engine, keyed by a hash of the model sent (ids made positional); see below |
| `viewer-navigation.json` | the UX views, sub-views and Navigation routes of this repo's own DR model, with their `maps-to` / `aggregates` / `composes` / `navigates-to` links, in `/api/model` shape (dotted ids as endpoints) | the viewer's own modelled navigation (#731), for the Navigation map's `navMapGraph` tests; regenerate when the model's pages or routes change |
| `viewer-navigation-flow.json` | the flow steps and navigation transitions of the same model, with their `navigates-to` / `triggers` links (nodes and links only; merge with `viewer-navigation.json`) | `navMapTrigger` tests: what triggers a Navigation map edge (#732); regenerate with it |
| `changesets.json` | `GET /api/changesets` | `{ version, changesets: { [id]: … } }` (3 changesets) |
| `changeset-detail.json` | `GET /api/changesets/<first id>` | `{ id, name, stats, changes: [...] }` |

## Refreshing

Start a backend against a known `.dr` model, then re-capture:

```bash
# Terminal 1 — serve the model (do NOT use a developer's working model for
# stable counts; a dedicated fixtures .dr model is ideal).
dr visualize --no-auth --port 8080

# Terminal 2 — re-capture (pretty-printed for readable diffs)
BASE=http://localhost:8080
curl -s $BASE/api/model      | python3 -m json.tool > tests/fixtures/model.json
curl -s $BASE/api/spec       | python3 -m json.tool > tests/fixtures/spec.json
curl -s $BASE/api/changesets | python3 -m json.tool > tests/fixtures/changesets.json

FIRST=$(curl -s $BASE/api/changesets \
  | python3 -c "import sys,json; print(list(json.load(sys.stdin)['changesets'].keys())[0])")
curl -s "$BASE/api/changesets/$FIRST" | python3 -m json.tool > tests/fixtures/changeset-detail.json
```

If counts change (nodes/links/changesets), update the corresponding assertions in
`tests/unit/*.spec.ts` (they intentionally hard-assert the live numbers so a
fixture drift or a transform regression is caught loudly).

## Not captured

`tier1.json` holds `GET /api/tier1` bodies keyed by state (`off`, `on`,
`onNearCap`, `capped`, `noCredentials`, `misconfigured`). `off`, `onNearCap`,
`capped` and `noCredentials` are the response examples in `docs/api-spec.yaml`
(taken from dr PR #1134 at dca7bf0f); `on` and `misconfigured` are written to
the same schema. Credentials name where
a key comes from (an environment variable or `tier1.json`), never its value.

## The C4 mapping (`c4-mapping.json`)

The viewer holds no C4 rule: the C4 reading of a model is the dr CLI's `c4` spec mapping, and the C4 tests
replay recorded answers of the CLI's own engine (`tests/helpers/c4Mapped.ts`; msw serves them on the mapping
routes). A test that builds a model with no recorded answer fails and says how to record it. Record against a
`documentation_robotics` checkout whose `cli/` is built (`npm run build` there), in one worker so the writes
don't race:

```bash
DR_CLI=~/path/to/documentation_robotics/cli RECORD_C4_MAPPING=1 npx vitest run --no-file-parallelism
```

Re-record every answer (delete `c4-mapping.json` first) when the CLI's mapping changes, and read the diff: it is
what the new mapping does to the viewer's diagrams.

## The deployment mapping (`c4-deployment-mapping.json`)

The Deployment level replays the same kind of recorded answer for the CLI's `c4-deployment` mapping
(`tests/helpers/deploymentMapped.ts`). It is recorded by `tests/helpers/recordDeploymentMapping.mjs` from a scratch
`dr serve` of documentation_robotics main (the mapping is unreleased until CLI 0.13.0): a farm with an isolated
`XDG_CONFIG_HOME` and a high port, never your own server. Re-record when the mapping changes and read the diff.

## The dynamic mapping (`c4-dynamic-mapping.json`)

The Dynamic level replays a recorded answer of the CLI's `c4-dynamic` mapping (`tests/helpers/dynamicMapped.ts`),
read from a scratch `dr serve` (`E2E_PORT=8099 bash scripts/e2e-server.sh`, CLI 0.17.0) over this repo's model:
`GET .../mappings/c4-dynamic`, cut to three navigation flows (Explore the Model, Pick a Checkout, Ask DrBot) with the
elements they name and the model nodes those cite (`/api/model`, no links: the answer's `linkIds` are the CLI's own).
Re-record when the mapping or those flows change and read the diff.
