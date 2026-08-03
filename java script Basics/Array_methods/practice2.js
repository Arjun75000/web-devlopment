let arr = [2,3,-5,6,8,44,-9,-1,-11,5];
function min(arr){
    let min = arr.reduce((min,el)=>{
        if(min<el){
            return min;    
        } else{
            return el;
        }
        
    });
    return min;

}
console.log(min (arr));

