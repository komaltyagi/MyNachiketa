// https://github.com/lichess-org/api.git 


fetch('https://lichess.org/api/user/username')
.then((response) =>{
    return response.json()
})
.then((data)=>{
    console.log(data)
})
.catch((error) =>{
    console.log(error)
})