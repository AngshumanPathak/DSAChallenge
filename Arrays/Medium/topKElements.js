class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {


        const frequencyMap = new Map();

        for (const num of nums){

            frequencyMap.set(num,(frequencyMap.get(num) || 0) + 1);
        }

        return [...frequencyMap.entries()]
        .sort((a,b) => b[1] - a[1])
        .slice(0,k)
        .map((num)=> num);
    }
}


    // Example usage
const nums = [1, 2, 2, 3, 3, 3];
const k = 2;

const solution = new Solution();
console.log(solution.topKFrequent(nums, k));
