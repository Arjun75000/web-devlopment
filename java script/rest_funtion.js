function sum(...args){
    for(let i =0;i<args.length;i++){
        console.log("you gave us" , args[i]);
    }
}
sum(1,2,11,6,9,8,7);



let i = 0;
let add =[];
function combine(...num){
  let add[i] = num;
  i++;
}
combine(1,2,3,4,5,6,7);
console.log(add);



// FIND MAX;
function max(...args){
return args.reduce((max,el)=>{
    if(max<el){
        return el;
    }else{
        return max;
    }

});
console.log(max);
}
max(2,8,41,58,99,101,55,63);

