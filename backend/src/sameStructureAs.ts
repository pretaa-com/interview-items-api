/**
 * Return true if and only if `other` is an array and has the same nesting
 * structure and same lengths of nested arrays as `thisArray`.
 *
 * See README for the full problem statement and examples, e.g.:
 *   [1, [1, 1]] vs [2, [2, 2]] → true
 *   [1, [1, 1]] vs [[2, 2], 2] → false
 */
export function sameStructureAs(thisArray: unknown[], other: unknown): boolean {
    let index = 0;
    while (Array.isArray(thisArray[index]) && Array.isArray(other[index])){
        // if (thisArray.length !== other.length) return false;
        // if (thisArray.length === other.length) return true;
        Array.isArray(thisArray[index]) && Array.isArray(other[index])
        if (thisArray[index].length === other[index].length) return true;
        if (thisArray[index].length !== other[index].length) return false;
        index++;
        sameStructureAs(thisArray, other);
    } return false;


    // if (Array.isArray(thisArray) && Array.isArray(other)) {
    //     if (thisArray.length !== other.length) return false;
    //     if (thisArray.length === other.length) return true;
    //     sameStructureAs(thisArray, other);
    //     return true;
    // }
    // return false;
}
