export function findLongestMatch(
  names: readonly (string | undefined)[],
  matches: (name: string) => boolean,
): number {
  let longest = -1;
  let longestLength = -1;
  names.forEach((name, index) => {
    if (name !== undefined && name.length > longestLength && matches(name)) {
      longest = index;
      longestLength = name.length;
    }
  });
  return longest;
}
