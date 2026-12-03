class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        console.log(strs)
        let cart = ""
        let result = ""
        // if each letter has a length of the array, at the index, add it to the cart
        for(let i = 0; i < strs[0].length; i++) {
            for(let j = 1; j < strs.length; j++) {
                // console.log(strs[i])
                // console.log(strs[j])
                if(strs[0][i] !== strs[j][i]) {
                    return cart

                }   

            }
            cart += strs[0][i]
            console.log(cart)

        }
        console.log(cart)
        return cart
    }
}
