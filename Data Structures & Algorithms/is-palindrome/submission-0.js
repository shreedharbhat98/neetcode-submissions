class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        s = s.toLowerCase();
        let [ left , right] = [0, s.length -1];

        while(left < right){
            while(!this.isValidChar(s[left])){
                left++;
            }
            while(!this.isValidChar(s[right])){
                right--;
            }
            if(s[left] !== s[right]){
                return false;
            }
            left++;
            right--;
        }
        return true;
    }

    isValidChar(char){
        return /[a-z0-9]/.test(char);
    }


}
