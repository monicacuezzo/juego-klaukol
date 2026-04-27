window.onload = function() {

    var array_ranking= [];
    let posicion_jugador = 11;

    function calcular_ranking() {

        let objeto = {'jugador': localStorage.getItem("jugador1"), 'puntos':parseInt(localStorage.getItem("puntos1"))}
        array_ranking.push(objeto);
        objeto = {'jugador': localStorage.getItem("jugador2"), 'puntos':parseInt(localStorage.getItem("puntos2"))}
        array_ranking.push(objeto);
        objeto = {'jugador': localStorage.getItem("jugador3"), 'puntos':parseInt(localStorage.getItem("puntos3"))}
        array_ranking.push(objeto);
        objeto = {'jugador': localStorage.getItem("jugador4"), 'puntos':parseInt(localStorage.getItem("puntos4"))}
        array_ranking.push(objeto);
        objeto = {'jugador': localStorage.getItem("jugador5"), 'puntos':parseInt(localStorage.getItem("puntos5"))}
        array_ranking.push(objeto);
        objeto = {'jugador': localStorage.getItem("jugador6"), 'puntos':parseInt(localStorage.getItem("puntos6"))}
        array_ranking.push(objeto);
        objeto = {'jugador': localStorage.getItem("jugador7"), 'puntos':parseInt(localStorage.getItem("puntos7"))}
        array_ranking.push(objeto);
        objeto = {'jugador': localStorage.getItem("jugador8"), 'puntos':parseInt(localStorage.getItem("puntos8"))}
        array_ranking.push(objeto);
        objeto = {'jugador': localStorage.getItem("jugador9"), 'puntos':parseInt(localStorage.getItem("puntos9"))}
        array_ranking.push(objeto);
        objeto = {'jugador': localStorage.getItem("jugador10"), 'puntos':parseInt(localStorage.getItem("puntos10"))}
        array_ranking.push(objeto);

        objeto = {'jugador': localStorage.getItem("jugadorActual"), 'puntos':parseInt(localStorage.getItem("puntosJugador"))}

        posicion_jugador = 11;

        for (let index = 0; index < array_ranking.length; index++) {
            if (parseInt(localStorage.getItem("puntosJugador")) > array_ranking[index].puntos) {
                array_ranking.splice(index, 0, objeto);
                posicion_jugador = index+1;
                index = 100;
            }
            if (parseInt(localStorage.getItem("puntosJugador")) == 0 && array_ranking[index].jugador == '') {
                array_ranking.splice(index, 0, objeto);
                posicion_jugador = index+1;
                index = 100;
            }
        }
        if (array_ranking.length>10) {
            array_ranking.splice(10, 1); 
        }

        localStorage.setItem("jugador1",array_ranking[0].jugador);
        localStorage.setItem("puntos1",parseInt(array_ranking[0].puntos));
        localStorage.setItem("jugador2",array_ranking[1].jugador);
        localStorage.setItem("puntos2",parseInt(array_ranking[1].puntos));
        localStorage.setItem("jugador3",array_ranking[2].jugador);
        localStorage.setItem("puntos3",parseInt(array_ranking[2].puntos));
        localStorage.setItem("jugador4",array_ranking[3].jugador);
        localStorage.setItem("puntos4",parseInt(array_ranking[3].puntos));
        localStorage.setItem("jugador5",array_ranking[4].jugador);
        localStorage.setItem("puntos5",parseInt(array_ranking[4].puntos));
        localStorage.setItem("jugador6",array_ranking[5].jugador);
        localStorage.setItem("puntos6",parseInt(array_ranking[5].puntos));
        localStorage.setItem("jugador7",array_ranking[6].jugador);
        localStorage.setItem("puntos7",parseInt(array_ranking[6].puntos));
        localStorage.setItem("jugador8",array_ranking[7].jugador);
        localStorage.setItem("puntos8",parseInt(array_ranking[7].puntos));
        localStorage.setItem("jugador9",array_ranking[8].jugador);
        localStorage.setItem("puntos9",parseInt(array_ranking[8].puntos));
        localStorage.setItem("jugador10",array_ranking[9].jugador);
        localStorage.setItem("puntos10",parseInt(array_ranking[9].puntos));

        jugador1 = localStorage.getItem("jugador1");
        puntos1 = parseInt(localStorage.getItem("puntos1"));
        jugador2 = localStorage.getItem("jugador2");
        puntos2 = parseInt(localStorage.getItem("puntos2"));
        jugador3 = localStorage.getItem("jugador3");
        puntos3 = parseInt(localStorage.getItem("puntos3"));
        jugador4 = localStorage.getItem("jugador4");
        puntos4 = parseInt(localStorage.getItem("puntos4"));
        jugador5 = localStorage.getItem("jugador5");
        puntos5 = parseInt(localStorage.getItem("puntos5"));
        jugador6 = localStorage.getItem("jugador6");
        puntos6 = parseInt(localStorage.getItem("puntos6"));
        jugador7 = localStorage.getItem("jugador7");
        puntos7 = parseInt(localStorage.getItem("puntos7"));
        jugador8 = localStorage.getItem("jugador8");
        puntos8 = parseInt(localStorage.getItem("puntos8"));
        jugador9 = localStorage.getItem("jugador9");
        puntos9 = parseInt(localStorage.getItem("puntos9"));
        jugador10 = localStorage.getItem("jugador10");
        puntos10 = parseInt(localStorage.getItem("puntos10"));
   }

   function mostrar_ranking() {
        var texto = "";
        for (let index = 0; index < array_ranking.length; index++) {
            let losPuntos= '';
            if (array_ranking[index].jugador != '') {
                losPuntos =  String(array_ranking[index].puntos);
            }
            let numero = String(index+1); 
            if ((index+1) < 10) {
                numero = "&nbsp"+"&nbsp"+"&nbsp"+numero;
            };

            let fila3 = "<div class='fila3'>"
            if ((posicion_jugador)-1 == index){
                fila3 = "<div class='fila3 jugador_actual'>"
            }
            texto= texto +
            "<div class='fila1'>"+
                "<div class='fila2'>"+
                    fila3+
                        "<div class='col-posicion'>"+
                            "<span id='puesto1'>"+
                            numero+
                            "</span>"+
                            "<img src='img/triangulo.png'/>"+
                       " </div>"+
                        "<div id='jugador1' class='col-nombre'>"+
                        array_ranking[index].jugador +
                        "</div>"+
                        "<div id='puntos1' class='col-puntos'>"+
                        losPuntos+
                        "</div>"+
                   "</div>"+
                "</div>"+
             "</div>"
            ;

        }
        document.getElementById("tabla").innerHTML = texto; 

        if (posicion_jugador==11) {
            document.getElementById("popup").style.display = "block";
            let mensaje_afuera = "Tus puntos: "+localStorage.getItem("puntosJugador");
            document.getElementById("tuspuntos").innerHTML = mensaje_afuera;
            setTimeout(sacar_popup, 5000); 
        }
   }

   function sacar_popup() {
    document.getElementById("popup").style.display = "none";
   }

   function volver_inicio() {
    location.href ="./index.html";
   }

  

   calcular_ranking();
   mostrar_ranking();
   document.getElementById("volver").addEventListener("click",volver_inicio);
}
