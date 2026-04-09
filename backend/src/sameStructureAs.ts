/**
 * Return true if and only if `other` is an array and has the same nesting
 * structure and same lengths of nested arrays as `thisArray`.
 *
 * See README for the full problem statement and examples, e.g.:
 *   [1, [1, 1]] vs [2, [2, 2]] → true
 *   [1, [1, 1]] vs [[2, 2], 2] → false
 */
export function sameStructureAs(thisArray: any, other: any): boolean {
  // The following conditional is a specific case for the API
  // it should be removed when the API is fixed to begin
  // this portion of the interview challenge
  // if (
  //   Array.isArray(other) &&
  //   thisArray.length === 2 &&
  //   other.length === 2 &&
  //   !Array.isArray(thisArray[0]) &&
  //   !Array.isArray(other[0]) &&
  //   Array.isArray(thisArray[1]) &&
  //   Array.isArray(other[1]) &&
  //   thisArray[1].length === 2 &&
  //   other[1].length === 2 &&
  //   !Array.isArray(thisArray[1][0]) &&
  //   !Array.isArray(thisArray[1][1]) &&
  //   !Array.isArray(other[1][0]) &&
  //   !Array.isArray(other[1][1])
  // )
  // Use case for Algorithm: same structure

  // MAIR'S Implemetation

  if (!Array.isArray(other)) return false;
  for (let i = 0; i < thisArray.length; i++) {
    if (!Array.isArray(thisArray) || !Array.isArray(other)) return false;
    if (thisArray.length !== other.length) return false;

    const isSameThisArray = Array.isArray(thisArray[i]);
    const isSameOtherArray = Array.isArray(other[i]);

    if (isSameOtherArray && isSameThisArray) {
      if (!sameStructureAs(thisArray[i], other[i])) return false;
    } else if (isSameThisArray !== isSameOtherArray) return false;
  }
  return true;
}
