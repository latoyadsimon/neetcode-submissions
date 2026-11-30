class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations) {
        let score = 0
        let sum = []
        console.log("this is the array", operations)
        for(let i = 0; i < operations.length; i++) {



            if(operations[i] === "5") {
                sum.push(5)
                console.log("We added 5", sum)
            }
            else if(operations[i] == Number(operations[i])) {
                console.log("this is a number: ", operations[i])
                sum.push(Number(operations[i]))

            }
            else if(operations[i] === "+"){
                console.log(Number(sum[sum.length - 1]) + Number(sum[sum.length - 2]), " was added")
                sum.push(Number(sum[sum.length - 1]) + Number(sum[sum.length - 2]) )
            }
            else if(operations[i]=== "C") {
                console.log("We are going to take away the last number added", sum)
                sum.pop()
                console.log(sum)
            }

            else if(operations[i] === "D") {
                console.log(Number(sum[sum.length - 1]) * 2, "last number doubled")
                sum.push(Number(sum[sum.length-1]) * 2)
            }
        }
        console.log("this is sum:", sum)
        console.log("this score: ", score)
        score = Number(score)
        for (let num of sum) {
 
            score = Number(score) + Number(num)
        }
        console.log("this is the score: ", score)
        return score
    }
}
