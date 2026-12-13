class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        if(s.length <= 1){
            return s.length;
        }

        let longest = 0;
        const set = new Set();
        let left = 0;

        for(let right = 0; right < s.length; right++){

            while(set.has(s[right])){
                set.delete(s[left]);
                left++;
            }
            set.add(s[right]);
            longest = Math.max(longest, right - left+1);
        }
        return longest;
    }
}
