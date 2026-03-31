const reuse = require("./util/reuse");


console.log("Wow!, I am a JS code running outside the browser!");



console.log(reuse.addNumbers(10,20));
console.log(reuse.calcSize([1,2,3,4,5]));
reuse.printArray(["apple", "mango", "cherry", "banana"]);
reuse.printJSON({
    "empId": 101,
    "empName": "John Doe",
    "empDept": "IT"
})