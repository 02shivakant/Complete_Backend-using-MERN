const users = [
    {name:"shiva" , active:true},
    {name:"raman" , active:false},
    {name:"shyam" , active:true}
]

for(const user of users){
    if(user.active){
        console.log(user.name); 
    }
}

function isEven(num){
    if(num % 2 == 0){
        console.log(`${num} is even`); 
    }
    else{
        console.log(`${num} is odd`);
    }
}
isEven(10)

function isMax(n1 , n2){
    if(n1>n2){
        return n1;
    }
    else{
        return n2;
    }
}
console.log(isMax(10 , 20));
 

