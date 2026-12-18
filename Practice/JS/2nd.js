const email = ""
const pass = 1234567
let IsActive = true

if(!email){
    console.log("Email is required");
    
}
else if(!pass && length(pass)<6){
    console.log("pass is required and must be greater than 6");

}
else if(!IsActive){
    console.log(" admin is Inactive ");

}
else{
        console.log("Registration succesfull");

}
