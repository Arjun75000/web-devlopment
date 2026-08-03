let btn = document.querySelector("button");
btn.addEventListener("dblclick" , function(event){
    console.log(event);
    console.log("button clicked");
});


let form = document.querySelector("form");
form.addEventListener("submit" , function(){
    alert("form submitted");
})