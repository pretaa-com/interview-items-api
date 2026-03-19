function compare(el: unknown[], el2: unknown[]): boolean {
  // both arrays, same length
  // but how do we know the contents are the same
  // last step we missed? early return without getting caught up on deep introspection of each array value
  if (Array.isArray(el) && Array.isArray(el2) && el.length === el2.length) {
    // we have to deeply compare?
    // do the types match
    // if (!compare(el, el2)) {
    //   return false;
    // }
    return true;
  } else if (!Array.isArray(el) && !Array.isArray(el2)) {
    // both not array is true
    return true;
  } else {
    // everything else is false
    return false;
  }
}

/**
 * Return true if and only if `other` is an array and has the same nesting
 * structure and same lengths of nested arrays as `thisArray`.
 *
 * See README for the full problem statement and examples, e.g.:
 *   [1, [1, 1]] vs [2, [2, 2]] → true
 *   [1, [1, 1]] vs [[2, 2], 2] → false
 */
export function sameStructureAs(
  thisArray: unknown[],
  other: unknown[],
): boolean {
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
  // ) {
  //   return true;
  // }
  // TODO: implement full algorithm for all cases
  // return false;

  // thisArray and other have to be the same thing ie both an array or both not an array if they are both an array they need to have the same structure which is to say not the same content but same length of the array etc

  // both arrays we have to compare each element
  if (Array.isArray(thisArray) && Array.isArray(other)) {
    // are they the same length?
    if (thisArray.length === other.length) {
      // if same length we have to repeat and check each element
      for (let i = 0; i < thisArray.length; i++) {
        if (!compare(thisArray[i], other[i])) {
          return false;
        }
      }
      return true;
    }
  } else if (!Array.isArray(thisArray) && !Array.isArray(other)) {
    // both not array is true
    return true;
  } else {
    // everything else is false
    return false;
  }
}
