function fetchData(){
    return new Promise((resolve, reject) => {
        const succsess : boolean = true;

        if (succsess){
            resolve("Budi");
        }else{
            reject("Something went wrong!");
        }
    });
}

fetchData()
    .then((respone) => {
        console.log(respone);
    })
    .catch((error) => {
        console.log(error);        
    });

function fetchUser(){
    return fetch ("https://jsonplaceholder.typicode.com/users");
}
fetchUser()
    .then((respone)=> {
        return respone.json();
    })
    .then((user)=>{
        console.log(user);
    })
    .catch((error)=> {
        console.log(error);
    })

async function fetchPost(){
    try{
        const respone = await fetch("https://jsonplaceholder.typicode.com/posts");
        const posts = await respone.json();
        console.log(posts);
    }catch (error) {
        console.log(error);
    }
}
