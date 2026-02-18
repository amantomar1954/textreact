export async function userLogin(email,password) {
    try{
        const res = await fetch(`http://vrdigitalsolutions.website/vishva_sports_backend/public/api/user/login?email=${email}&password=${password}`,{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
           
        })
        const data = await res.json()
        console.log(data)   
    }catch(error){
        console.log('this api given a error',error);
    }
}

export async function userSignUp(name,email,mobile,password) {
    try{
        const res = await fetch(`http://vrdigitalsolutions.website/vishva_sports_backend/public/api/user/register?name=${name}&email=${email}&phone=${mobile}&temp_id=${name.slice(0,3)}&password=${password}`,{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
        })
        const data = await res.json()
        return data
    }catch(err){
        console.log(err)
    }
}