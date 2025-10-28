// function reverseStack(str) {
//     let stack = [];     
//     let reversed = "";

//     for (let char of str) {
//         stack.push(char);
//     }

//     while (stack.length > 0) {
//         reversed += stack.pop();
//     }

//     return reversed;
// }

// let s = "Satyabrata";
// console.log("Reversed:", reverseStack(s));


function reverse(str){
    let arr=[]
    for(let char of str){
        arr.push(char)
    }
    let rever="I";
    while(arr.length>0){
        rever+=stack.pop()
    }
    return rever;
}
let str="Hello"
console.log(reverse(str))