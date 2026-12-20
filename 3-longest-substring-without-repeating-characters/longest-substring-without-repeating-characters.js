/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    let freq = {},l=0,r=0, ans=0;
    while(r < s.length) {
        if(s[r] in freq && freq[s[r]] >= l) {
            l = freq[s[r]] + 1
        }
        freq[s[r]] = r;
        ans = Math.max(ans, r-l+1);
        r++;
    }
    return ans
};