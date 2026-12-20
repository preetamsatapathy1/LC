/**
 * @param {number[]} height
 * @return {number}
 */
var trap = function(height) {
    let prefix = [height[0]], postfix=[]; postfix[height.length-1] = height.at(-1);
    let ans = 0;
    for(let i=1; i<height.length; i++) {
        prefix[i] = Math.max(prefix[i-1], height[i]);
        postfix[height.length-i-1] = Math.max(height[height.length-i-1], postfix[height.length-i])
    }

    for(let i=0; i<height.length; i++) {
        ans += Math.min(prefix[i], postfix[i]) - height[i]
    }
    return ans



};