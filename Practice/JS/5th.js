// callback is a function which is passed as parameter in another function
function greet(name){
    console.log("hey! " + name);
    
}
function next(callback){
    let user = "shiva";
    callback("user")
}
next(greet);