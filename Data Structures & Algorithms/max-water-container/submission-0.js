class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let max = Number.MIN_SAFE_INTEGER;
        let [ left, right] = [0, heights.length -1];

        while( left < right){
            const tempHeight = Math.min(heights[left], heights[right]);
            max = Math.max( max , ( right - left) * tempHeight);

            if(heights[left] > heights[right]){
                right--;
            }else {
                left++;
            }
        }
        return max
    }
}
