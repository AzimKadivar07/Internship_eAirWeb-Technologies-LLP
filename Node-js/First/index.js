// 1. Normal Function
function addNum(a, b) {
    var result = a + b;
    console.log(result);
}

addNum(10, 20);


// 2. Anonymous Function
var addNum2 = function(c, d) {
      var result = c + d;
      console.log(result)
}
addNum2(10,20);


// 3. Arrow Function
const addNum3 = (e, f) => {
    var result = e + f;
    console.log(result);
}
addNum3(10,20);


// 4. Arrow Function (Shorthand)
const addNum4 = (g, h) => console.log(g + h);

addNum4(10, 20);


// 5. Callback Function
 const printLine = function(){
    console.log('hello')
}
function addNum5(i,j,printLine){
     var result = i + j;
     console.log(result);
     printLine()
}
addNum5(10,20,printLine);

// Import and Export 
// new way of import Mordern
import { add , sub } from './math.js';

// // old way Import without destructuring
// import math from './math.js';

// console.log(math.add(10, 5));
// console.log(math.sub(10, 5));
console.log(add(2, 3));
console.log(sub(10, 5));

// Old Way Of Import 
// const add = require('./math.js');
// console.log(add(2, 3));