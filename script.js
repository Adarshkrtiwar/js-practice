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

let flag = 0;
let str = "NaN"
let i = 0 , j = str.length-1;
while(i<=j){
    if(str[i]==str[j]){
        i++;
        j++;
        // flag = 1;
    }
    else{
        console.log("Not Palimdrome");
        break;
    }
}
if(flag ===1){
    console.log("this is palimdrone ");
}



const a = [1,2,3,3,4,4,4,5,5,5,5];

const frq={};

for(let i = 0 ; i<a.length ; i++){
    let elemt = a[i];
    frq[elemt] = (frq[elemt] || 0 ) + 1
}


console.log(frq)

// const b = [...new Set(a)];

// console.log(b);



// const b = [];


// for(let i of a){
//     if(!b.includes(i)){
//         b.push(i);
//     }
// }

// console.log(b)