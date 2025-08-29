async function cachorro(){
    try{
        let response = await fetch("https://dog.ceo/api/breeds/image/random")
        data = await response.json()
        console.log()
        console.log("Executado com sucesso")
    } catch(error){
        console.log("Erro: ",error)
    }
}