function greet(user){
    console.log("Hello " + user);
    
}

function newfunction(callback){
    const name = "shiva";
    callback(name);
}
newfunction(greet)