//let arr = [10,20,4,556,4891,1,12,46];
//let largest = arr[0];
//for(let i=1;i<arr.length;i++){
  //  if (arr[i]>largest){
    //    largest = arr[i];
    ///}
//}
//console.log("Largest element is:",largest);

//function largest(arr){
  //  let max=arr[0]; let smaller=arr[0];
    
    //for(let i=1;i<arr.length;i++){
      //  if(arr[i]>max){
        //    max=arr[i];
        //}
    //}
    //return max;
//}
//const arr=[10,20,4,556,4891,1,12,46];
//console.log(largest(arr));

// function smaller(arr){
//     let smaller=arr[0];
//     for(let i=1;i<arr.length;i++){
//         if(arr[i]<smaller){
//             smaller=arr[i];
//         }
//     }
//     return smaller;
// }
// const arr=[10,20,4,556,4891,1,12,46];
// console.log(smaller(arr));



//let arr = [12,35,1,10,34,1];

// function  getSecondlargest(arr){
//     let largest=-1,secondlargest=-1;
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]>largest)
//             largest=arr[i];
//     }
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]>secondlargest&& arr[i] !==largest)
//             secondlargest=arr[i];
//     }
//     return secondlargest;
// }
// console.log( getSecondlargest([12,35,1,10,34,1]));


//second largest method method2
//arr=[1,2,3,4,5,6,7]
//output=[7,6,5,4,3,2,1]

// const arr =[1,2,3,4,5,6,7]
// for(let i=arr.length;i>=arr[0];i--){
//     console.log(i);
// }

// function reverseArray(arr0){
//     let left=0;right=arr0.length-1;
//     while(left<right){
//         [arr[left],arr[right]]=[arr[right],arr[left]]
//     }
//     left ++;
//     right--;
// }
// let arr=[1,2,3,4,5,6,7]
// reverseArray(arr)
// console.log(arr.join(""))


// function reverseArray(arr){
//     let n=arr.length;
//     for(let i=0;i<arr.length/2;i++){
//         let temp=arr[i];
//         arr[i]=arr[n-i-1];
//         arr[n-i-1]=temp;
//     }
// }
// const arr=[1,2,3,4,5,6,7];
// reverseArray(arr);
// console.log(arr.join(""))/


// function reverseArray(arr){
//     arr.reverse();
// }
// const arr=[1,2,3,4,5,6]
// reverseArray(arr);
// console.log(arr.join(" "))


// function majorityElement(arr){
//     let n=arr.length;
//     for(let i=0;i<n;i++){
//         let count=0;
//         for(j=0;j<n;j++){
//             if (arr[i]===arr[j])
//                 count++;
//         }
//         if(count>n/2){
//             return arr[i];
//         }
//     }
//     return -1;
// }
// let arr=[1,2,1,3,1,4]
// console.log(majorityElement(arr))




 function majorityElement(arr){
     let n=arr.length;
     for(let i=0;i<n;i++){
         let count=0;
         for(j=0;j<n;j++){
             if (arr[i]===arr[j])
                 count++;
         }
         if(count>n/2){
             return arr[i];
         }
     }
     return -1;
 }
 let arr=[1,2,1,3,1,]
 console.log(majorityElement(arr))





