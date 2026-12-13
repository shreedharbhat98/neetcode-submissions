class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        const map = {};
        let left = 0;
        let res = 0;

        for(let right = 0; right < s.length; right++){
            map[s[right]] = (map[s[right]] || 0) + 1;

            while( (right - left + 1) - Math.max(...Object.values(map)) > k ){
                map[s[left]] -= 1;
                left++;
            }

            res = Math.max(res, right - left + 1);
        }
        return res;
    }
}
