function getUses(req , res){
    const user = [
        {id:1 , name:"shiva"},
        {id:2 , name:"ravi"},
    ]

    res.json(user)
}