class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const numSet = new Set(nums);
        let longest  = 0;

        for(const num of nums){
            if( !numSet.has(nums - 1)){
                let len = 0;
                while(numSet.has(num + len)){
                    len++;
                }
                longest = Math.max(longest, len)
            }
        }
        return longest
    }
}
