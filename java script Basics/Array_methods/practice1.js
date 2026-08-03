let arr= [2,5,87,99,10,16,158,56,94,20];
let ans = arr.reduce((max,el)=>{
    if(max<el){
        return el;
    }else{
        return max;
    }

});
console.log(ans);
