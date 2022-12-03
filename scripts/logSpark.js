import fs from 'node:fs';
import { buildSpark } from '../src/randomizer.js';

const logDir = new URL('../logs', import.meta.url);
const logFile = new URL('../logs/sparks.json', import.meta.url);

fs.mkdirSync(logDir, { recursive: true });
const entry = buildSpark();
const previous = fs.existsSync(logFile) ? JSON.parse(fs.readFileSync(logFile, 'utf8')) : [];
previous.push(entry);
fs.writeFileSync(logFile, JSON.stringify(previous, null, 2));
console.log('Logged spark snapshot');
