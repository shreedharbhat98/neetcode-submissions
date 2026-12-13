class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if(s1.length > s2.length){
            return false;
        }
        const map = this.getFrequency(s1);
        let [ left, right]  = [0, 0];
        let window = {};

        while(right < s2.length){
            const char = s2[right];
            window[char] = (window[char] || 0) +1;
            right++;

            if( right - left > s1.length ){
                const leftChar = s2[left];
                window[leftChar]--;
                if(window[leftChar] <= 0){
                    delete window[leftChar];
                }
                left++;
            }

            if(this.isEqual(window, map)){
                return true;
            }
        }
        return false;
    }

    getFrequency(s){
        const map = {};
        for(const char of s){
            map[char] = (map[char] || 0) + 1;
        }
        return map;
    }

    isEqual(window, need){
        if(Object.keys(window).length !== Object.keys(need).length){
            return false;
        }
        for(const key in window){
            if(window[key] !== need[key]){
                return false;
            }
        }
        return true;
    }
}
