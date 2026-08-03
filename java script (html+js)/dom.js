//let btn = document.querySelector('#like');
// console.dir(btn);
// btn.onclick = function(){
//     alert("button was clicked");

// };
// let btn1 = document.querySelectorAll('.like'); // onclick property
// for(btns of btn1){
//     btns.onclick =  sayHello;
//     console.log("button clicked");
//         alert("button was clicked");

//     }
//     function sayHello(){
//         alert("hello");
//     }

// let btn2 = document.querySelector('#like'); // on mouseenter property
// btn2.onmouseenter = sayHello;
// function sayHello(){
//     console.log("mouse over clicked");
//     alert(" over the mouse");
// }
let btn3 = document.querySelector('#listner');
btn3.addEventListener('click', function(){
    console.log("button was clicked");

});
btn3.addEventListener('click', function(){
    alert("not double click");
});