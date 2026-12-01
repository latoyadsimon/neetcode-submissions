class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    // console out the s
    //return true or false if they're in the right order
    //if the first element and the last element match remove them
    
    isValid(s) {
        console.log(s)
        // s = [...s]
        // console.log(s)
        let arr = []
        
        let pairObj = {"{":"}", "[":"]", "(":")" }
        if(s.length % 2 !== 0) {
            console.log("odd number")
            return false
        }
        for(let i = 0; i < s.length; i++) {
            // arr.push(s[i])
            if (s[i] in pairObj) {
                arr.push(pairObj[s[i]])
              
            }  else {
                  if(arr.pop() !== s[i]){
                   
                   
                    return false; 
            }
          

        }
        


        }
        return arr.length === 0;

       
    }
}
