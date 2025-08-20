let free = false

const validarCLiente = (time)=>{
    let edad = prompt("cual es tu edad?")
    if(edad>=18){
        if(time>=2 && time<7 && free == false){
            alert("Puedes pasar gratis porque es la primera persona despues de las 2AM")
        }else{
            alert(`son las ${time}:00Hs y puedes pasar, pero tienes que pagar`)
        }
    }else{
        alert("Eres menor de edad por ende no vas a pasar ")
    }
}

validarCLiente(23)
validarCLiente(24)
validarCLiente(0.2)
validarCLiente(0.6)
validarCLiente(1)
validarCLiente(2)
validarCLiente(2.4)
validarCLiente(3)
validarCLiente(13)