class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const freqMap = {};

        for(const num of nums){
            freqMap[num] = ( freqMap[num] || 0 )+1;
        }
        
        const bucket = Array.from({ length: nums.length + 1}, ()=>[]);

        for(const key in freqMap){
            const freq = freqMap[key];
            bucket[freq].push(Number(key));
        }
        let result = [];

        for(let i = bucket.length -1; i >=1 && result.length < k ; i--){
            if(bucket[i]?.length){
                result.push(...bucket[i])
            }
        }
        return result;
    }
}
