// convert the json data in js objects

let jsonRes = {"fact": "approximately 1/3 pf cat owmers thinks their pet are a}ble to read their minds" , "length":75}
let validRes = JSON.parse(jsonRes);
console.log(validRes);
console.log(validRes.fact);

// convert the js object data into json 

let student = {
    name :"Arjun Singh",
    marks:95,

};
let jsObject = JSON.stringify(student);
console.log(jsObject);