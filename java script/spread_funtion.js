let arr = [2, 5, 87, 99, 10, 16, 158];
console.log(...arr);
Math.max(...arr);
let obj = {...arr};

// object creation;
console.log(obj);
let char = "helloWorld";
let obj1={...char};
console.log(obj1);



let odd= [1,5,7,11,19];// array list 
let even = [2,4,6,8,10];
let combine = [...odd,...even];

let data = {
    name:"arjun",
    age:21,

};
let datacopy = {...data,marks:7.7};
console.log(datacopy);

