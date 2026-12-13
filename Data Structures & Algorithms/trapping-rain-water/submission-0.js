class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let [ left, right] = [0, height.length -1];
        let [ leftMax, rightMax] = [height[left], height[right]];
        let count = 0;

        while(left < right){
            if(leftMax < rightMax){
                left++;
                leftMax = Math.max(leftMax, height[left]);
                count += leftMax - height[left];
            } else {
                right--;
                rightMax = Math.max(rightMax, height[right]);
                count += rightMax - height[right];
            }
        }
        return count;
    }
}
