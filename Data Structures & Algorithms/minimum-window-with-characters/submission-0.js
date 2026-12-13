class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
        if(!t.length) return "";

        const countT = {};
        for(const char of t){
            countT[char] = (countT[char] || 0)+1;
        }

        const window = {};
        let [have, need] = [0, Object.keys(countT).length];
        let resLen = Infinity;
        let res = [-1, -1];
        let left = 0;

        for(let r = 0 ; r < s.length; r++){
            const c = s[r];
             window[c] =  (window[c] || 0) +1;

             if(window[c] === countT[c]){
                have++;
             }
             while(have === need){
                if( (r - left + 1) < resLen){
                    res = [left, r];
                    resLen = r - left + 1
                }
                window[s[left]]--;
                if(s[left] in countT && window[s[left]] < countT[s[left]]){
                    have--;
                }
                left++;
             }
        }

        if(resLen !== Infinity){
            return s.slice(res[0], res[1]+1); 
        }
        return "";
    }
}
