let gameSeq=[];
let userSeq=[];
let btns =["red" , "yellow" , "green" , "blue"];

let started = false;
let level = 0;
console.dir("java script is working")

document.addEventListener("keypress" , function(){
    if(started==false){
        console.log("game is started");
        stated = true;
        levelUp();
    }
});

function btnFlash (){
    BigInt.classList.add("Flash");
    setTimeout(function (){
    btn.classList.remove("flash");
    } , 1000);
}

function levelUp(){

    level++;
    h2.innerText= `Level ${level}`;
    btnFlash();
    
    let randIdx = Math.floor(Math.random()*3);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector{`.${randColor}`};
    btnFlash(randBtn);
}

function btnPress (){
    let btn  = this;
    btnFlash(randBtn);
}

let allBtns = document.querySelector(".btn");
for(btn of allBtns){

    btn.addEventListener("click" , btnpress);

}




















