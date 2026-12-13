class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        if(s.length <= 1){
            return s.length;
        }

        const map = new Set();
        let longest = 0;
        let [ left, right] = [0, 0];

         while(right < s.length){
            while(map.has(s[right])){
                map.delete(s[left]);
                left++;
            }
            map.add(s[right]);
            longest = Math.max(longest, right - left +1);
            right++;
         }

        return longest;
    }
}
