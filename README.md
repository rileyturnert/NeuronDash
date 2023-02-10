# SparkTransit

SparkTransit is a solo-maintained idea compass that helps me capture random creative sparks and transform them into actionable micro-projects. It mixes curated themes with neat formatting so even a distracted night owl can see a clear next step.

## Core concept
- **Random prompt infusion**: blend theme, medium, and tone to surface fresh outlines.
- **Micro-task tracking**: assign each spark a small, manageable action you can finish between other commitments.
- **Night-owl friendly**: every command is terse and preview-friendly, because I usually code after dinner.

## Getting started
1. Install dependencies (Node.js 16+): `npm install`.
2. Run `npm run sketch` to see a sample spark log.
3. Pipe output into your notes or clipboard for future reference.

## Project roadmap
- [x] CLI that prints themed sparks.
- [ ] Add journaling mode with scheduled nudges.
- [ ] Sync logs with a lightweight JSON store.
- [x] Keep a simple logbook action that turns sparks into concrete verbs.

## CLI reference

- `npm run sketch` produces a fresh spark (calls `src/sketch.js`).
- `npm run sketch -- --count 3` prints up to three sparks, separated by `---` markers.
- `node scripts/logSpark.js` bumps the latest spark into `logs/sparks.json` for manual review later.

## Testing

- Run `npm run test` to execute the lightweight smoke test under `tests/run.js`.

## Notes

- Usage hints live in `docs/usage.md` because I like to keep the CLI summary short.
- Module interactions are explained in `docs/architecture.md`, which keeps the mental map simple for future tweaks.
