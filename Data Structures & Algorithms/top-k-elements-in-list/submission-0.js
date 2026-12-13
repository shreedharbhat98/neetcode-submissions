class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const freqMap = {};

        for(const num of nums){
            freqMap[num] = (freqMap[num] || 0) +1;
        }

        // const bucket = new Array(nums.length + 1).fill(null).map(()=> []);
        // for(const num in freqMap){
        //     const freq = freqMap[num];
        //     bucket[freq].push(Number(num));
        // }

        // const res = [];
        // for(let i= bucket.length -1; i >=0; i--){
        //     if(bucket[i].length){
        //         res.push(...bucket[i])
        //     }
        // }

        const res = Array.from(Object.keys(freqMap)).sort((a,b)=>{
            return (freqMap[b] || 0) - (freqMap[a] || 0)
        })
        return res.slice(0,k);
    }
}
