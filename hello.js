//let a = 5
//let b = 6

//a=a+b      //a=5+6=11

//b=a-b     //11-6=5

//a=a-b    //11-5=6

//console.log(a,b)




//const x= 1
//console.log(x)


//x=2

//console.log(x)    //printf



//console.log(x)
//x =65
//{
  //   var x=25;
    // console.log(x)   //hosting
//}
//console.log(x)
//x=99


//let x=9
//for (let i=1; i<=20;i++){
//console .log(`9 x ${i}= ${9 * i}`);
//}


//function factorial(n){
  //   let fact = 1;
    // for (let i=1;i<=n;i++){
      //    fact *=i;
     //}
     //return fact;
//}
//console.log (factorial(5));


//for(let i=1;i<=100;i=i+2){
     
  //        console.log(i)
    // }


    
    //console.log(2**18)


    //for(i=1;i<=20;i++)
     //console.log(2**i)


  //  for(i=0;i<=10;i++){
    //  if(i===6){
      //   continue;
      //}
      //console.log(i)
    //}


  //  var a=165 

    //if(a<=1){
    //  console.log("Not a prime")
    //}
    //else{
      //for( let i=2; i<=Math.sqrt(a);i++){
        //if(a%i===0){
          //console.log("Not prime")
        //}
        //else{
          //console.log("Prime Number")
        //}
      //}
    //}

    //const sum = function(a,b){
      //return a+b;
    //};
    //console.log(sum(5,6));



 //   console.log(a)

   // var a=

    //console.log(a)
    //for(a=5;a<9;a++){
      //console.log(a)
    //}



  //  var a=45
    //let b = 65
   // console.log((a,b))
    //const a= function (a,b){
     // {{

       // var kj=89
        //console.log(kj)
      //}
      //console.log(kj)
    //}
    //console.log(a,b,)
      //let d=545648565
  //}



//  function xyz(name){
  //  console.log("hello,"+name+", Good morning!")
  //}
  //xyz ("satya")
  

//function CheckOddEven (number){
  //if(number%2==0){
    //console.log("Even")
  //}else{
    //console.log("Odd")
  //}
//}
//CheckOddEven(56)
//CheckOddEven(784)
//CheckOddEven(999)



//function xyz (a,b,c){
  //if(a>=b && a>=c){
    //console.log("A is greatest")
  //}
  //else if (b>=a && b>=c){
    //console.log("B is greatest")
  //}
  //else{
    //console.log("C is greatest")
  //}
//}
//xyz(45,68,27)
//xyz(36,76,87)
//xyz(12,43,56)


//const xyz= function(name){
  //console.log(name)
//}
//xyz("satybrata")


////const CheckOddEven = function(num){
  //if(num % 2==0){
  //  console.log("Even")       //function expresion
  //}else{
    //console.log("Odd")
  //}
//};
//console.log(10,"is",CheckOddEven(10));



//function calculator (a,b,operator){
  //if(operator ==="+")return "a+b";
  //if(operator  ==="-")return "a-b";
  //if(operator ==="/")return "a/b";      //function decleration 
  //if(operator ==="**")return "a**b";
  //}
//calculator (45,5,"+")
//calculator (45,5,"-")
//calculator (45,5,"/")
//calculator (45,5,"**")



//const square =num=> num*num;

//const subtractArrow = (a,b) => a-b 


// Arrow function to swap two numbers
//const swap = (a, b) => [b, a];

// Example usage
//let x = 5, y = 10;
//[x, y] = swap(x, y);

//console.log("x =", x); // x = 10
//console.log("y =", y);// y = 5


//const sum = function (x){
  //return x**x;
//}
//console.log(sum(3));


//const getPi = () => console.log ("3.14");

//getPi ();


//let a=100;
//{
  //console.log("Found in Outer")
  //{
    //console.log("Found in Inner")
    //{
      //console.log ("Founder in Inner core")///scope chain clouser
    //}
  //}
//}



//console.log()

//function subtract (a,b){
  //return a-b;
//}
//console.log("Subtraction:",subtract(10,5));

//const add = function(a,b){
  //return a+b;
//}
//console.log("Addition:",add(10,5));

//const multiply = (a,b)=>a*b;
//console.log("Multiplication:",multiply(10,5));

//const divide = (a,b)=>{
  //return a/b;
//}
//console.log("Division:",divide(10,5));


//const volume = num => num*num*num;

//let num=5;
//let volume = num **3;
//console.log("volume of clube:",volume);

//const random = {id:"X7g8",
  //name:"satya",
  //roll:2301297070,
  //class:12
//}
//random.id="f4659769326"
//random.name="akash"
//random.collage="gsjfjsg"

//console.log(random)

//const randomtwo={...random,new:"jgjhfgdhgr",newtwo:"ihrieh"}
//console.log(randomtwo)

//const {newtwo, id, name}=randomtwo;
//console.log(newtwo,id)

//function greet(name="Akash",message="Welcome"){
  //console.log(`${message},${name}!`);
//}
//greet("Alice","hello")


//console.log(/js/.test("I love js"))

//const num = 45;
//if (num % 3===0 && num%5===0 && num % 10!==0){  
 // console.log("true");
//}

//let a=10, b=20;
//[a,b]=[b,a];
//console.log(a,b)

//for(let i=1;i<=49;i++){    //print all number 1 to 49 print
  //if(i%1==0){
    //console.log(i);
  //}
//}

//function isPrime(num){   //write a function isPrime which will returns "true" if the number is prime
  //if(num<2)return false;
  //for(let i=2;i<=Math.sqrt(num);i++){
    //if (num%i===0)
      //return false;
    //}
  //return true;
//}
//console.log(isPrime(7));

//function createCounter() {   //write a functio which remembers how many times it has been called
  //let count = 0;

  //return function() {
    //count++;
    //console.log("Called", count, "times");
  //};
//}

// Example:
//const counter = createCounter();

//counter(); // Called 1 times
//counter(); // Called 2 times
//counter(); // Called 3 times


//function check(){
  //let count=0
  //return function(){
    //count++
    //console.log(count)
  //}
//}
//check();
//check();
//check();


//function countVowels(word){  //write a fuction to count vowels in a word
  //let count = 0;
  //const vowels = "aeiouAEIOU";
  //for(let i=0;i<word.length;i++){
    //if(vowels.includes(word[i])){
      //count++;
    //}
  //}
  //return count;
//}
//console.log(countVowels("hello"));
//console.log(countVowels("JAVASCRIPT"));
//console.log(countVowels("akask"));

//function countvowel(str){
  //return str.match(/[aeiou]/gi)?.length || 0;
//}
//console.log(countvowel("NIT COLLAGE");


//function greet(name){
  //return 'HELLO ${name.toupperCase()}';
//}
//console.log(greet("piyush"))





//const any = ["hfhjer","rggehguu","hfthghegu"];
//let a= any[2];
//console.log(any)
//console.log(a)

//export function add(a,b){
  //return a+b;
//}
//export function subtract(a,b){
  // return a-b;
//}
//export function multiply(a,b){
  //return a*b;
//}
//export function divide(a,b){
  //if(b===0){
    //return "Error:Division by zero";
  //}
  //return a/b;
//}
//import{add,subtract,multiply,divide}from"./module.js";
//console.log(add(5,3));
//console.log(subtract(10,4));
//console.log(multiply(2,6));
//console.log(divide(8,2));


//let e = [{id:15,name:"random"},3637467377, "uygfuegsugffyts",[1,2,3,4]]
//console.log(e)

//let n = 766373478

//if(n%e[1]===0){
  //console.log("true")
//}
//else{
 // console.log("false")
//}


//const numbers = Array.from({length:99},(_,i)=> i+1);
//console.log("Array 1..99:",numbers);

//let name = "piyush";
//let consonants = name.match(/[^aeiou\s]/gi);
//console.log(consonants);


// const a =[10.20];
// const b = a;
// b.push(30);
// console.log(a.length);
