import { buildSpark, formatSpark } from '../src/randomizer.js';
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
console.log('Spark tests passed');
