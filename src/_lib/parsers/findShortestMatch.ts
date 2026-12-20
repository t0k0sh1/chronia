export function findShortestMatch(
  names: readonly (string | undefined)[],
  longerThan: number,
  matches: (name: string) => boolean,
): number {
  let shortest = -1;
  let shortestLength = Infinity;
  names.forEach((name, index) => {
    if (
      name !== undefined &&
      name.length > longerThan &&
      name.length < shortestLength &&
      matches(name)
    ) {
      shortest = index;
      shortestLength = name.length;
    }
  });
  return shortest;
}
