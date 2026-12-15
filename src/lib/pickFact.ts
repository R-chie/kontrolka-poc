export const pickFact = (
  pool: readonly string[],
  last: string | null,
  random: () => number = Math.random,
): string => {
  const candidates = pool.length > 1 ? pool.filter((fact) => fact !== last) : pool;
  return candidates[Math.floor(random() * candidates.length)];
};
