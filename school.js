let cantidad = prompt("cuantos alumnos son? ")
let alumnosTotales = []  //alamcena nombres de los alumnos 

for(let i =0 ; i<cantidad; i++){
    alumnosTotales[i]=[prompt("Nombre del alumno" + (i+1)),0] 
//recorre cada alumno en cuanto el tamano del arreglo
}

// console.log(alumnosTotales);

const tomarAsistencia = (nombre,p)=>{
    let presencia = prompt(nombre)
    if(presencia == "p" || presencia == "P"){ //toma la asistencia en base al arreglo
        alumnosTotales[p][1]++
    }
}

for(i=0;i<30;i++){
    for(alumno in alumnosTotales){
        tomarAsistencia(alumnosTotales[alumno][0],alumno)
    }
} //mide las asistencias totales 

for(alumno in alumnosTotales){
    let resultado = `${alumnosTotales[alumno][0]}:<br>
    ________Presentes: <b>${alumnosTotales[alumno][1]}</b> <br>
    ________Ausencias: <b>${30-alumnosTotales[alumno][1]} </b>

    `
    //recorre para mostrar el nombre 
    //y las asistencias
    if(30-alumnosTotales[alumno][1]>18){
        resultado+= "<b  style='color: red'> REPROBADO POR INASISTENCIA </b><br><br> "
    }else{
        resultado+= "<br><br>"
    }
    document.write(resultado)
}
