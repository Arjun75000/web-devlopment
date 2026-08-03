let p = document.querySelector("p");
p.addEventListener("click" , function(){
    console.log("paragraph was clicked");
})


let para = document.createElement("div");
para.innerText = " thi is div";
document.querySelector("body").append(para);

para.classList.add("para");
para.setAttribute("id", "text");

let box = document.querySelector(".para");
box.addEventListener("mouseenter" , function(){
    console.log(" mouse inside the div");
    box.style.backgroundColor = "blue";
});



