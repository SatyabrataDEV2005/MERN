//sum of element in  an array
function  sumofarr()
{
    let arr=[45,55,124,46,58];
    let sum=0;
    for (let i=0; i<arr.length; i++)
    {
        sum += arr[i];
    }
    console.log("sum of elements in an array is", sum);
}
sumofarr();

//recursive
function arraySum(arr,index=0){
    if(index>=arr.length){
        return 0;
    }
    return arr[index] + arraySum(arr,index+1)
}

//Alternative apporach
function arraySum2(arr){
    if (arr.length === 0) return 0;
    return arr[0] + arraySum2(arr.slice(1));
}

const numbers = [1,2,3,4,5];
console.log(arraySum(numbers)); //15
console.log(arraySum2(numbers)); //15