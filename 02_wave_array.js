// problem : https://www.geeksforgeeks.org/problems/wave-array-1587115621/1
// Video link for explanation: https://www.facebook.com/reel/3347432712128107

var sortInWave = function (arr) {
    // code here
    for (let i = 0; i < arr.length; i = i + 2) {
        let temp = null;

        if (arr[i] < arr[i + 1]) {
            temp = arr[i + 1]
            arr[i + 1] = arr[i]
            arr[i] = temp
        }
    }

    return arr;
}