class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        let most = 0
        let res = 0
        let cart = {}
        for (let num in nums) {
            console.log(num)
            if(nums[num] in cart){
                cart[nums[num]] += 1
            }else{
                cart[nums[num]] = 1
            }
            if (most < cart[nums[num]]) {
                most = cart[nums[num]]
                res = nums[num]
            
            }

        }
        console.log("this is the most: ", most)
        console.log("this is the cart: ", cart)
        console.log("this is res: ", res)
        return res


    }
}
