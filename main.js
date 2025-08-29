// fetch('https://dog.ceo/api/breeds/image/random')
// .then((response)=>response.json())
// .then((data)=>console.log(data.message))
// .catch((error)=>console.error("Erro ao buscar os dados",error))
let isRunning=false;
let intervalId = null;
async function cachorro(){
    try{
        let response = await fetch("https://dog.ceo/api/breeds/image/random")
        data = await response.json()
        document.getElementById("a").src = data.message
    } catch(error){
        console.log("Erro: ",error)
    }
}
document.getElementById("a").addEventListener('click',()=>{

        if(isRunning=true){
            clearInterval(intervalId)
            isRunning = false;
        }
        else{
            intervalId = setInterval(cachorro,2000)
            isRunning = true;
            
        }
})
