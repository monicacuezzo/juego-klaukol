window.onload = function() {
    localStorage.setItem('jugadorActual', '');
    localStorage.setItem('puntosJugador', 0);
    localStorage.setItem('preguntasJugador', 0);

    function empezar() {

        var nombre_jugador = document.getElementById('nombre');
        nom_jugador = nombre_jugador.value;
        nom_jugador.trim;
        nom_jugador = nom_jugador.toUpperCase();

        var expreg = /^[A-ZÑa-zñáéíóúÁÉÍÓÚ'° ]+$/;

        if(!expreg.test(nom_jugador)){
            document.getElementById('mensaje').style.display = "block";
            document.getElementById('mensaje').value = "Ingrese un nombre válido por favor"
            nombre_jugador.focus();
            return;
        }

        localStorage.setItem('jugadorActual', nom_jugador);
        
        if (event.keyCode == 13) {
                document.getElementById('jugar').focus();
        }

        document.getElementById('inicio').classList.remove('mostrar');
        document.getElementById('inicio').classList.add('ocultar');
        document.getElementById('countdown').classList.remove('ocultar');
        document.getElementById('countdown').classList.add('mostrar');
        document.getElementById('video').play();

        setTimeout (irAjugar, 13000);
    }

    function irAjugar() {
        location.href ="./juego.html"; 
    }


    document.getElementById("jugar").addEventListener("click",empezar);

}