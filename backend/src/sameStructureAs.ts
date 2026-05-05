/**
 * Return true if and only if `other` is an array and has the same nesting
 * structure and same lengths of nested arrays as `thisArray`.
 *
 * See README for the full problem statement and examples, e.g.:
 *   [1, [1, 1]] vs [2, [2, 2]] → true
 *   [1, [1, 1]] vs [[2, 2], 2] → false
 */
export function sameStructureAs(thisArray: unknown[], other: unknown): boolean {
  if (!Array.isArray(other)) return false;
  if (thisArray.length !== other.length) return false;
  if (thisArray.length < 1) return true;

  // iterate over thisArray and compare to items in other, recurse if nested object

  thisArray.forEach((item, idx) => {
    const o = other[idx];
    return compareValues(item, o);
  });

  return false;
}

export function sameObjectAs(thisObject: object, other: object): boolean {
  if (thisObject === undefined || other === undefined) return false; // equal?
  if (Object.keys(thisObject).length !== Object.keys(other).length) return false;

  Object.entries(thisObject).forEach(((k, v) => {
    const o:any = other[k];
    return compareValues(v, o);
  }));
  return true; //
}

function compareValues(thisValue: unknown, otherValue: unknown): boolean {
  if (Array.isArray(thisValue) && Array.isArray(otherValue)) {
    return sameStructureAs(thisValue, otherValue);
  } else if (thisValue instanceof Object && otherValue instanceof Object) {
    return sameObjectAs(thisValue, otherValue);
  } else {
    return typeof thisValue === typeof otherValue;
  }
}
