class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let [ left, right] = [0, 1];
        let maxProfit = 0;

        while( right < prices.length){
            if(prices[right] > prices[left]){
                const potentialProfit = prices[right] - prices[left];
                maxProfit = Math.max(maxProfit, potentialProfit);
            } else {
                left = right;
            }
            right++;
        }
        return maxProfit;
    }
}
