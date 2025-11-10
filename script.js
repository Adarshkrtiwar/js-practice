// function to calculate the even or odd 

// const n = 12;

// function checkEven(){
//     if(n%2==0){
//         console.log("It is even ");
//     }
// }
// checkEven(n);
// let flag = 0 ; 
// function checkEven(){
//     for(let i = 1 ; i <= (n/2); i++){
//         if(i*2 == n){
           
//             flag = 1;
//         }
        
//     }
//     if(flag == 1){
//         console.log("Even")
//     }
// }
// checkEven();




// function to swap two variable with and without third variable 

// let a = 10 ; 
// let b = 20 ; 

// function swapVariable(a , b){
//     let t ; 
//    t=a;
//    a=b;
//    b=t;
// console.log(`a - > ${a} , b -> ${b} `);
// }

// swapVariable(a,b);


// function swapVariable(a , b ){
//     a = a+b;
//     b = a-b;
//     a = a-b;
//     console.log(`a---> ${a} , b----> ${b}`);
// }

// swapVariable( a , b);

// let flag = 0;
// let str = "NaN"
// let i = 0 , j = str.length-1;
// while(i<=j){
//     if(str[i]==str[j]){
//         i++;
//         j++;
//         // flag = 1;
//     }
//     else{
//        // console.log("Not Palimdrome");
//         break;
//     }
// }
// if(flag ===1){
//    // console.log("this is palimdrone ");
// }



// const a = [1,2,3,3,4,4,4,5,5,5,5];

// const frq={};

// for(let i = 0 ; i<a.length ; i++){
//     let elemt = a[i];
//     frq[elemt] = (frq[elemt] || 0 ) + 1
// }


//console.log(frq)

// const b = [...new Set(a)];

// console.log(b);



// const b = [];


// for(let i of a){
//     if(!b.includes(i)){
//         b.push(i);
//     }
// }

// console.log(b)


// everything in javascrpit happens inside the execution context 
//code components and memory components --> thread of executions 

// javascript is a singlw threaded synchonous langauge 
// it execute one command at a time in a specific order 

// console.log(arr)
// console.log(assssd)
// printName();
// var arr = 23;

// function printName(){
//     console.log("Printing the name ");
// }

// var x = 1;


// aa();
// b();
// console.log(x)
// function aa (){
//  var  x = 10 ; 
//  console.log(`we are printing the value of the x in a function ${x}`)
// }

// function b (){
//     var x = 100 ;
//     console.log(`we are loging the value of the variable x inside the function ${x}`)
// }

// console.log(x);


// console.log(this)

// var x = 10 ; 

// console.log(x);
// console.log(this.x)
// console.log(window.x)

// y();
// function y (){
//     console.log(n);
// }
// var  n = 10 ;

// y();

// aa();
// function aa(){
//    function c (){
//     var k = 100 ;
//     console.log(n);
//    }
//    c();
// }

// var n = 100 ; 
// aa();

// console.log(k);



// hoisting 
//  console.log(name);

// var name = "adarsh kumar tiwari "

// console.log(firstName);

// let firstName="Adarsh";




//Event delegation 


// Document.getElementById(parents).addEventListener('click', ()=>{
//     console.log("parent is click");
// })

// Document.getElementById(child).addEventListener('click', ()=>{
//     console.log("parent is click");
// })


// Document.getElementById(grandchild).addEventListener('click', ()=>{
//     console.log("parent is click");
// })


let strr = '12';

let strr2 = 12 ; 


console.log(strr == strr2)

console.log(strr === strr2);

// console.log([] === []);


//debouce and throttling 


console.log([1,2,3] + [ 1,2,3])


console.log(0.1 + 0.2 === 0.3);


let obj = {
    a:1
}
let copy = obj ;
copy.a = 5 ;

console.log(obj.a)

let strrr="Adarsh";

let newStr = "";

for( let i = strrr.length-1 ; i>= 0 ; i--){
    newStr += strrr[i];
}

console.log(newStr);




let str   = "Tiwari" ;

let str1 = " ";

for(let i = str.length -1 ; i >= 0 ; i--){
    str1 += str[i];
}

console.log(str1);




const arr = [ 1 , 2, 3,4,5,6,4,4,4,];

// method one 
// const set = [...new Set(arr)];

// console.log(set);

// second method 

const arr1 = [];

for(let item of arr){
    if(!arr1.includes(item)){
        arr1.push(item);
    }
}

console.log(arr1)


// function and class components 


