let links = document.querySelectorAll('li');
for(let i =0; i<links.length; i++){
    links[i].style.color = "red";
}

let heading = document.querySelector('h1');
heading.classList.add('red');
heading.classList.add('underline');