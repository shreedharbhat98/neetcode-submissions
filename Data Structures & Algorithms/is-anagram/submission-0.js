class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length){
            return false;
        }

        const sMap = this.getMap(s);
        const tMap = this.getMap(t);

        if(Object.keys(sMap).length !== Object.keys(tMap).length){
            return false;
        }

        for(const key in sMap){
            if(sMap[key] !== tMap[key]){
                return false;
            }
        }
        return true;
    }

    getMap(str){
        const map = {};
        for(const char of str){
            map[char] = (map[char] || 0) + 1;
        }
        return map;
    }
}
