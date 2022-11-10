# Usage notes

SparkTransit is designed for quick evening tinkering, so every command stays concise.

## CLI helpers
- `npm run sketch` prints a single spark. Great for capturing one idea in 30 seconds.
- `npm run sketch -- --count 3` asks for up to three sparks (clamped at four to prevent overload).
- Append details into a journal or log file; the output is safe to redirect.

## Logging tips
1. Keep a dedicated `ideas.md` in the same folder.
2. Copy the formatted spark and timestamp each entry manually.
3. After a sprint, tag the strongest spark with priority keywords.

## Roadmap hints
- Add a `note` subcommand that writes sparks to a JSON ledger.
- Build a scheduler that prompts me over chat apps when a spark is urgent.
