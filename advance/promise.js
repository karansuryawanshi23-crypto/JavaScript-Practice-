
const promise = new Promise(function(resolve,reject) {
    setTimeout(() => {
        let error = false 
        if(!error) {
            resolve({username: "karan"  , password: "123"})
        } else {
            reject("Error: Something went Wrong ")
        }
        
    }, 1000);

})

promise.then((user) => {
    console.log(user);
    return user.username

}).then((username)=>{
    console.log(username)

}).catch((error)=>{
    console.log(error);

}).finally(()=>{
    console.log("promise is Done ")
})
// chainnig then and catch used for databases imp


fetch('https://api.github.com/user/hiteshchoudhary')
.then((response)=> {
    return response.json()
}) 
.then((data)=> {
    console.log(data);
})
.catch((error)=> console.log(error))
 