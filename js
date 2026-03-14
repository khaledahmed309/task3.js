// task 1 var hoisting
console.log(a);
var a = 10;
// task let hoisting
console.log(b);
let b = 20;
// task 3 function hoisting
sayHello();
function sayHello() {
    console.log("Hello Students");
}
// task 4  function expression hoisting
sayHi();
var sayHi = function () {
console.log("Hi");
};
// task 5  function scope
function testVar() {
  if (true){var x = 10;}
    console.log(x);}
testVar();
// task 6 block scope
function testLet() {
    if (true) {let y = 20;}
    console.log(y);}
testLet();
// task 7  scope with loop
for (var i = 0; i < 3; i++) {}
console.log(i);
// task 8 Block scope with loop
for (let j = 0; j < 3; j++) {}
console.log(j);
// task 9  hoisting inside function scope
var num = 10;
function testHoist() {console.log(num);var num = 5;}
testHoist();
// task bouns
let x = 1;
function testBonus() {
console.log(x);
if (true) {let x = 2;
console.log(x);}
}
testBonus();
