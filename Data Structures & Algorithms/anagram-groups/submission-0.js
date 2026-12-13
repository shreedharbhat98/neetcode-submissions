class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = {};

        for(const word of strs){
            const arr = new Array(26).fill(0);

            for(const char of word){
                arr[ char.charCodeAt(0) - 'a'.charCodeAt(0)] += 1;
            }
            const key = arr.join('#');
            if(!map[key]){
                map[key] = [];
            }

            map[key].push(word);
        }
        return [...Object.values(map)]
    }
}
