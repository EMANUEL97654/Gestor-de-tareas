const prompt = require("prompt-sync")({ sigint: true });
//gestor de tareas
let tareas = [];
let categoriasNombre = [
    "Trabajo",
    "Personal",
];

// funcion que muestra todas las categorias
function mostrarCategorias(){
    console.log("Categorias disponibles:");
    categoriasNombre.forEach(function(categoria,indice){
        console.log(indice + " - " + categoria);
    });
}

function agregarNuevasCategoriasPorElUsuario(nombreCategoria){
    categoriasNombre.push(nombreCategoria);
    console.log("Categoria " + nombreCategoria + " agregada");
}


function agregarTarea(tareaRecibida, fechaLimiteRecibida = null){

    mostrarCategorias();
    let categoriaRecibida = parseInt(prompt("Ingrese el numero de la categoria: "));
    if(categoriaRecibida >= 0 && categoriaRecibida < categoriasNombre.length){
        tareas.push({nombre: tareaRecibida, completada: false, fechaLimite : fechaLimiteRecibida, categoria: categoriaRecibida});
        console.log("Tarea agregada");
    } else{
        console.log("Categoria invalida");
    }
    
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
function modificarTarea(indice,nuevoNombre,nuevaFechaLimite = null, nuevoNumeroDeCategoria){
    if (indice >= 0 && indice < tareas.length){
        tareas[indice].nombre = nuevoNombre !== undefined ? nuevoNombre : tareas[indice].nombre;
        tareas[indice].fechaLimite = nuevaFechaLimite !== null ? nuevaFechaLimite : tareas[indice].fechaLimite;
        tareas[indice].categoria = nuevoNumeroDeCategoria !== undefined ? nuevoNumeroDeCategoria : tareas[indice].categoria;
        console.log("Tarea modificada");
    }else{
        console.log("Indice de tarea inválido");
    }
}


//Funcion que filtra tareas por categoria
function filtrarTareasPorCategoria(numeroDeCategoria){
    let tareasFiltradas = tareas.filter(tarea => tarea.categoria === numeroDeCategoria);
    return tareasFiltradas;
}


//Funcion que muestra cantidad de tareas completadas y no completadas
function mostrarCantidadTareas(numeroDeCategoria){
    let tareasCategoria = filtrarTareasPorCategoria(numeroDeCategoria);
    let tareasCompletadas = tareasCategoria.filter(tarea => tarea.completada === true);
    let tareasNoCompletadas = tareasCategoria.filter(tarea => tarea.completada === false);
    console.log("Tareas completadas: " + tareasCompletadas.length);
    console.log("Tareas no completadas: ");
    console.log(tareasNoCompletadas.length);
}


//Funcion para mostrar menu de opciones
function mostrarMenu(){
    console.log("---------MENU---------")
    console.log("1. Agregar tarea");
    console.log("2. Eliminar tarea");
    console.log("3. Completar tarea");
    console.log("4. Modificar tarea");
    console.log("5. Mostrar todas las tareas");
    console.log("6. Mostrar todas las categorias")
    console.log("7. Agregar una nueva categoria");
    console.log("8. Filtrar tareas por categoria");
    console.log("9. Mostrar cantidad de tareas completadas y no completadas");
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
            let indiceAModificar = parseInt(prompt("Ingrese el indice de la tarea que desea modificar: "));
            if(indiceAModificar >= 0 && indiceAModificar < tareas.length){
                let opcion = parseInt(prompt(console.log("Que propiedad desea modificar? 1. Nombre , 2. Fecha limite, 3. Categoria")));
                switch(opcion){
                    case 1:
                    let nuevoNombre = prompt("Ingrese el nuevo nombre de la tarea: ");
                    modificarTarea(indiceAModificar, nuevoNombre);
                    break;
                    case 2:
                    let nuevaFecha = prompt("Ingrese la nueva fecha limite de la tarea: ");
                    modificarTarea(indiceAModificar, undefined, nuevaFecha);
                    break;
                    case 3:
                    let nuevaCategoria = parseInt(prompt("Ingrese la nueva categoria de la tarea: "));
                    if(nuevaCategoria >= 0 && nuevaCategoria < categoriasNombre.length){
                        modificarTarea(indiceAModificar, undefined, undefined, nuevaCategoria);
                    } else{
                        console.log("El numero de categoria ingresado no es valido");
                    }
                    break;
                    default:
                    console.log("La opcion ingresada no es valida");
                }
            }else{
                console.log("El indice ingresado no es valido");
            }

            break;
            case 5:
            console.log("----Lista de tareas----");
            console.log(tareas);
            break;
            case 6:
                mostrarCategorias();
            break;
            case 7:
                let nuevaCategoria = prompt("Ingrese el nombre de la nueva categoria: ");
                agregarNuevasCategoriasPorElUsuario(nuevaCategoria);
            break;
            case 8:
                mostrarCategorias();
                let numeroCategoria = parseInt(prompt("Ingrese el numero de la categoria a filtrar: "));
                let tareasCategoria = filtrarTareasPorCategoria(numeroCategoria);
                console.log("Tareas de la categoria seleccionada: ");
                console.log(tareasCategoria);
            break;
            case 9:
                mostrarCategorias();
                let nroCategoria = parseInt(prompt("Ingrese el numero de categoria a visualizar: "));
                mostrarCantidadTareas(nroCategoria)
                console.log("Tareas completas: ");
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

/* mostrarCategorias(); */