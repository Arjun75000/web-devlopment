let arr = [ 1,2,3,4,5];
let print  = function(el){
    console.log(el);
}
arr.forEach(print);
let arr1 = [{
    name:"arjun",
    marks:7.7,
},{
    name:"mona",
    marks:8.5,
}]
arr1.forEach((student)=> {
    console.log(student);
    console.log(student.marks);
})