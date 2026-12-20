export function findLongestMatch(
  names: readonly string[],
  matches: (name: string) => boolean,
): number {
  let longest = -1;
  names.forEach((name, index) => {
    if (
      matches(name) &&
      (longest === -1 || name.length > names[longest].length)
    ) {
      longest = index;
    }
  });
  return longest;
}
