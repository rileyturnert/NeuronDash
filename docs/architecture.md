# Architecture notes

SparkTransit currently contains three main pieces:

1. `src/randomizer.js` chooses a theme, tone, and prompt from `data/themes.json` and formats the payload.
2. `src/logbook.js` translates the spark into a micro-action verb so I can keep iterating faster.
3. `src/sketch.js` glues the modules together for the `npm run sketch` command.

Adding new modules should stay lightweight because this is just a personal night owl script. I keep the dependencies to built-in Node APIs deliberately.
