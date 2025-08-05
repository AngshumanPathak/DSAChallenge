class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    static groupAnagrams(strs) {

       const anagrams = {};

       strs.forEach((word) => {

        const charCount = new Array(26).fill(0);

        for(let char of word){
            charCount[char.charCodeAt(0) - 'a'.charCodeAt(0) ] ++;
        }
         
         const key = charCount.join('#');


         if(anagrams[key]){

            anagrams[key].push(word);
         }

         else{
            anagrams[key] = [word];
         }
       })
         
         return Object.values(anagrams);
    }
}


    const strs = ["x"]

    const output = Solution.groupAnagrams(strs);

    console.log(output);