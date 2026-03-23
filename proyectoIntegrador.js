const prompt = require("prompt-sync")({ sigint: true });
//gestor de tareas
let tareas = [];


function agregarTarea(tareaRecibida, fechaLimiteRecibida = null){
    tareas.push({nombre: tareaRecibida, completada: false, fechaLimite : fechaLimiteRecibida});
    console.log("Tarea agregada");
}

//Eliminar una tarea
function eliminarTarea(indice){
    if (indice >= 0 && indice < tareas.length){
        tareas.splice(indice, 1);
        console.log("Tarea eliminada correctamente");
    } else {
        console.log("No se encontro la tarea");
    }
}

function completarTarea(indice){
    if (indice >= 0 && indice < tareas.length){
        tareas[indice].completada = true;
        console.log("Tarea completada");
    } else {
        console.log("No se encontro la tarea");
    }
}

//Funcion para modificar una tarea especifica
function modificarTarea(indice,nuevoNombre,nuevaFechaLimite = null){
    if (indice >= 0 && indice < tareas.length){
        tareas[indice].nombre = nuevoNombre;
        if(nuevaFechaLimite !== null){
            tareas[indice].fechaLimite = nuevaFechaLimite;
        }
        console.log("Tarea modificada correctamente");
    }else{
        console.log("Indice de tarea inválido");
    }
}

//Funcion para mostrar menu de opciones
function mostrarMenu(){
    console.log("1. Agregar tarea");
    console.log("2. Eliminar tarea");
    console.log("3. Completar tarea");
    console.log("4. Modificar tarea");
    console.log("5. Mostrar todas las tareas");
    console.log("0. Salir");
}

//Funcion para interactuar con el usuario
function interactuarConUsuario(){
    let opcion = -1;
    while(opcion !== 0){
        mostrarMenu();
        opcion = parseInt(prompt("Ingrese el numero de la opcion que desea realizar: "));
        switch(opcion){
            case 1:
            let nombreTareaNueva = prompt("Ingrese el nombre de la nueva tarea: ")
            agregarTarea(nombreTareaNueva);
            break;
            case 2:
            let indiceAEliminar = parseInt(prompt("Ingrese el indice de la tarea que desea eliminar: "))
            eliminarTarea(indiceAEliminar);
            break;
            case 3:
            let indiceACompletar = parseInt(prompt("Ingrese el indice de la tarea que desea completar: "))
            completarTarea(indiceACompletar);
            break;
            case 4:
            let nuevoNombre = prompt("Ingrese el nuevo nombre de la tarea: ");
            let indiceAModificar = parseInt(prompt("Ingrese el indice de la tarea que desea modificar: "));
            modificarTarea(indiceAModificar,nuevoNombre);
            break;
            case 5:
            console.log("----Lista de tareas----");
            console.log(tareas);
            break;
            case 0:
            console.log("Saliendo del programa...");
            break;
            default:
            console.log("Opcion invalida");
            break;
        }
    }
    
}

interactuarConUsuario()
