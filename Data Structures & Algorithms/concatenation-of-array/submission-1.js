class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        let result = [...nums, ...nums]
        console.log(result)
        return result
    }
}
