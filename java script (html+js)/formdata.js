let  form = document.querySelector("form");
form.addEventListener("submit" , function(){
    let user = document.querySelector("#user");
    let pass = document.querySelector("#pass");
    console.log(user.value);
    console.log(pass.value); // input ki value innertext main nhi value mai aati hai
    alert(`Hi ${user.value}, your password is ${pass.value}`); 
    // alert("Hi" +user.value+ ", your password is" +pass.value);
      
});