let arr = ["arjun" ,"mona", "faishal", "shubham", "sachin", "sandeep"];
let [seniour, subseniour, ...others] = arr;
console.log(seniour);
console.log(subseniour);
console.log(others);

let student ={
    name:"arjun",
    username:"arjun@123",
    age:21,
    marks:7.7,
    password:"abcd";
    
}
let {username , password} = student;
console.log(username);
console.log(password);
