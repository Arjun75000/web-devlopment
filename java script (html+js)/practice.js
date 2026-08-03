let para1 = document.createElement("p");
para1.innerText="Hey! my name is mona";
document.querySelector("body").append(para1);

para1.classList.add("red");

let para2 = document.createElement("div");

let h1= document.createElement("h1")
h1.innerText="Hey I am in div";
document.querySelector("body").append(para2);
let p = document.createElement("p");
p.innerText = "ME TOO!";
document.querySelector("body").append(para2);
para2.append(h1);
para2.append(p);

h1.classList.add("blue");

let button = document.createElement("button");
button.innerText= "save me";
document.querySelector("body").append(button);
let input = document.createElement("input");
button.append(input);

button.setAttribute("id" , "btn");
input.setAttribute("placeholder" , "username");

button.addEventListener("click" , function(){
    this.style.backgroundColor = "red";
})



let intro = document.createElement("p");
intro.innerHTML= "<span> my name is-<h3> Arjun singh </h3>, and i am from <b> UP <u> Bulandshahr </u> </b>  :etc </span>";
document.querySelector("body").append(intro);





