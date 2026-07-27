function cargarComponente(id, archivo){

    fetch(archivo)
    .then(respuesta => respuesta.text())
    .then(datos => {

        document.getElementById(id).innerHTML = datos;

    });

}


cargarComponente("menu", "../Components/DropDown_Menu.html");

cargarComponente("footer", "../Components/footer.html");