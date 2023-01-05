const verbs = ['Sketch', 'Frame', 'Trace', 'Draft', 'Polish', 'Outline'];

export const planAction = (spark) => {
  const index = (spark.theme.length + spark.medium.length + spark.tone.length) % verbs.length;
  const verb = verbs[index];
  return `${verb} a ${spark.medium} riff for ${spark.theme.toLowerCase()} in a ${spark.tone} voice.`;
};
