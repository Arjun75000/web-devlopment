let inp = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul")

btn.addEventListener("click", function () {
    let item = document.createElement("li");
    item.innerText = inp.value;
    ul.appendChild(item);
    inp.value = "";

    let del = document.createElement("button");
    del.innerText = "delete";
    item.appendChild(del);
    del.classList.add("delete");

    // del.addEventListener("click", function () {  // 1. for deleting
    //     let par = this.parentElement;
    //     par.remove();
    // });
});

// 2. for deleting
ul.addEventListener("click" , function(event){
    if(event.target.nodeName=="BUTTON"){               // event funtion = even.targe.______;
        let listitem= event.target.parentElement;
        listitem.remove();
    }
});