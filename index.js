function minimumTotal(triangle) {
    let dp = [...triangle[triangle.length - 1]];

    for (let i = triangle.length - 2; i >= 0; i--) {
        for (let j = 0; j < triangle[i].length; j++) {
            dp[j] = triangle[i][j] + Math.min(dp[j], dp[j + 1]);
        }
    }
    return dp[0];
}

const triangle1 = [[2],[3,4],[6,5,7],[4,1,8,3]];
const triangle2 = [[-1],[2,3],[1,-1,-3],[4,2,1,3]];

console.log(minimumTotal(triangle2));
console.log(minimumTotal(triangle1));