// function savetoDb(data){
//     let db = Math.floor(Math.random()*100)+1;
//     console.log("your data was saved");
//     if (db>4){
//         console.log("your data was saved" ,data);
//     }else{
//         console.log("weak connection , data  not saved");
//     }
// }
// savetoDb("this is my data");

//   function savetoData(data){
//     return new promise((resolve, reject)=>{ 
//     let db = Math.floor(Math.random()*10)+1;
//     if(internetSpeed>4){
//         resolve( "success: Data has saved");
//     } else{
//         reject(" failure: weak connection");
//     }
//     });
// }



 
//  let request =savetoData("this is my data");
//  request.then(()=> {
//     console.log("promise was resolve");
//  })
//  .catch(()=>{
//     console.log("promise was rejected");
//  })



 let h = document.querySelector("h1");

 function changeColor(color , delay){
    return new promise((resolve, reject)=>{
        setTimeout(()=> {
            h.style.color = color;
            resolve("color changed");
        } , delay);
    });
 }
changeColor("red" , 1000)
.then(()=> {
    console.log("red color was completed");
    return changeColor("green", 1000);
})
.then(()=> {
    console.log("orange color");
    return changeColor("orange ", 1000);
});
