document.addEventListener('DOMContentLoaded', function() {
    eventListener();
    darkMode();
});

function darkMode() {
    const darkModeBoton = document.querySelector('.dark-mode-boton');
    darkModeBoton.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
    });
}

function eventListener() {

    const mobileMenu = document.querySelector('.mobil-menu');

    mobileMenu.addEventListener('click', navegacionResponsive);

}

function navegacionResponsive() {

    const navegacion = document.querySelector('.navegacion');

    if(navegacion.classList.contains('mostrar')){
        navegacion.classList.remove('mostrar');
    }else{
        navegacion.classList.add('mostrar');
    }
}



