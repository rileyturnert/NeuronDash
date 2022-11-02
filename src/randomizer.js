import fs from 'node:fs';

const dataPath = new URL('../data/themes.json', import.meta.url);
const themes = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

const randomFrom = (list) => list[Math.floor(Math.random() * list.length)];

export const buildSpark = () => {
  const { theme, tone, medium, prompt } = randomFrom(themes);
  const catalyst = randomFrom(['a coffee-fueled sketch', 'a quick voice memo', 'an indexed journal card']);
  return {
    theme,
    tone,
    medium,
    prompt,
    catalyst,
    timestamp: new Date().toISOString()
  };
};

export const formatSpark = (spark) => {
  return `> ${spark.theme} (${spark.medium}) [${spark.tone}]\nPrompt: ${spark.prompt}\nCatalyst: ${spark.catalyst}\nCaptured: ${spark.timestamp}`;
};
