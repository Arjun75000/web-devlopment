let btn = document.querySelector("button");
btn.addEventListener("click" , function(){
    console.log("generate random color");
    let h1= document.querySelector("h1");
    let randomcolor= getRandomColor();
    h1.innerText = randomcolor;

    console.log("color updated");
});


 function getRandomColor(){
    let red = Math.floor(Math.random()*255);
        let green = Math.floor(Math.random()*255);
        let blue = Math.floor(Math.random()*255);
        let color = `($(red), $(green), $(blue))`;
        return color;


 }