/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */

var findKthPositive = function(arr, k) {
    let arr_missing =[];
    for(let i=0 ; i< arr[arr.length - 1] + k; i++){
        
        let check = arr.find(number => number === i+1);
        
        if(!check){
            arr_missing.push(i+1)
        }
        if(arr_missing.length === k) {
            return arr_missing[k - 1];
        }
    }

};

