import { buildSpark, formatSpark } from '../src/randomizer.js';
import { planAction } from '../src/logbook.js';
const spark = buildSpark();
if (!spark.theme || !spark.prompt) {
  console.error('Spark missing essentials');
  process.exit(1);
}
const formatted = formatSpark(spark);
if (!formatted.includes(spark.prompt)) {
  console.error('Formatter missed prompt');
  process.exit(1);
}
const action = planAction(spark);
if (!action.includes(spark.theme.toLowerCase())) {
  console.error('Plan action feels off');
  process.exit(1);
}
console.log('Spark tests passed');
