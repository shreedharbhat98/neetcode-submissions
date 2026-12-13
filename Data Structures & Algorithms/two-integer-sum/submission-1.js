class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const map = {};
        for(let i=0; i < nums.length; i++){
            const x = target - nums[i];
            if(map[x] !== undefined){
                return [ i, map[x]]
            }
            map[nums[i]] = i;
        }
    }
}
