class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums, k) {
        const res = [];
        let left = 0;

        for(let right = 0; right < nums.length; right++){

            if((right - left + 1) == k){
                const ans = Math.max(...nums.slice(left, right+1));
                res.push(ans);
                left++;
            }
        }
        return res;
    }
}
