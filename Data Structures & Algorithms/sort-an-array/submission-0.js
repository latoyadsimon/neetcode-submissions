class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    sortArray(nums) {
        // use bubble sort

        let newArr = [...nums]


        for(let i = 0; i < nums.length; i++){
            for(let j = 0; j < nums.length -1 - i; j++){
                if (newArr[j] > newArr[j+1]){
                    [newArr[j], newArr[j+1]] = [newArr[j+1], newArr[j]]
                }


            }
        }
        console.log(newArr)
        return newArr

    }
}
