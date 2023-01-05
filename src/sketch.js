import { buildSpark, formatSpark } from './randomizer.js';
import { planAction } from './logbook.js';

const argv = process.argv.slice(2);
const countFlagIndex = argv.findIndex((token) => token === '--count' || token === '-c');
const requestedCount = countFlagIndex >= 0 ? Number(argv[countFlagIndex + 1] ?? 1) : 1;
const sparkCount = Number.isNaN(requestedCount) || requestedCount < 1 ? 1 : Math.min(requestedCount, 4);

for (let i = 0; i < sparkCount; i += 1) {
  const spark = buildSpark();
  console.log(formatSpark(spark));
  console.log(`Action: ${planAction(spark)}`);
  if (i < sparkCount - 1) {
    console.log('\n---\n');
  }
}
