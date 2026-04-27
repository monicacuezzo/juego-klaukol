window.onload = function() {

    var downloadTimer,timeleft, puntos,  downloadTimer2;
    var timeSec = 0;
    // var arrayPreguntas = [
    //     {'pregunta':"pregunta1-verdadero",
    //      'respuesta':'V'},
    //      {'pregunta':"pregunta2-falso",
    //      'respuesta':'F'},
    //      {'pregunta':"pregunta3-verdadero",
    //      'respuesta':'V'},
    //      {'pregunta':"pregunta4-falso",
    //      'respuesta':'F'},
    //      {'pregunta':"pregunta5-verdadero",
    //      'respuesta':'V'},
    //      {'pregunta':"pregunta6-falso",
    //      'respuesta':'F'},
    // ];

    var arrayPreguntas = [//1
        {'pregunta':"El adhesivo recomendado para una colocación en losa Radiante es Klaukol Refractario.",
         'respuesta':'F'},//2
         {'pregunta':"El  adhesivo  adecuado para colocar una placa de baja absorción (porcellanato  80x80cm)  sobre una carpeta nueva en interior es el Klaukol PlaK. ",
         'respuesta':'F'},//3
         {'pregunta':"Klaukol Impermeable Potenciado se lanzó antes de que River descendiera a la B. ",
         'respuesta':'F'},//4
         {'pregunta':"El porcellanato pertenece al grupo de productos que sirven para baja absorción de agua.",
         'respuesta':'V'},//5
         {'pregunta':"El adhesivo recomendado para una colocación sobre placa de roca de yeso es el Klaukol Impermeable potenciado.",
         'respuesta':'F'},//6
         {'pregunta':"Klaukol nació antes de que Argentina ganara su primer mundial.",
         'respuesta':'V'},//7
         {'pregunta':"Klaukol Flex es el adhesivo recomendado para una colocación de porcellanato 40 x40 cm sobre cerámica existente.",
         'respuesta':'V'},//8
         {'pregunta':"El Rapibrick es un mortero de asiento para ladrillos cerámicos no portantes y bloques de HCCA. Reduce al mínimo el pasaje de agua. Al no contener cal, es apto para el contacto con el hierro.",
         'respuesta':'V'},//9
         {'pregunta':"Klaukol Rapibrik se lanzó después que asumiera el Papa Francisco.",
         'respuesta':'V'},//10
         {'pregunta':"Se puede usar Klaukol Flex con cualquier pieza de baja y media, pero no de alta absorción.",
         'respuesta':'F'},//11
         {'pregunta':"No recomendamos uso de Ecostik para pisos vinílicos, vidrio o fibrocemento.",
         'respuesta':'F'},//12
         {'pregunta':"Klaukol Pastina Design se lanzó antes de que Argentina gane la copa Davis.",
         'respuesta':'F'},//13
         {'pregunta':"En una  parrilla, el  adhesivo ideal para una colocación de tejuelas refractarias es Klaukol Flex.",
         'respuesta':'F'},//14
         {'pregunta':"Si  tengo que  colocar  mosaico  veneciano  TRASLÚCIDO  en un baño,   debo recomendar Klaukol Blanco Pro.",
         'respuesta':'V'},//15
         {'pregunta':"Klaukol Impermeable Potenciado se lanzó antes de que River le gane a Boca la final de la Libertadores.",
         'respuesta':'V'},//16
         {'pregunta':"Klaukol Pla-K es apta para usar sobre placas de yeso y cerámicos existentes, es de uso interior y exterior y viene listo para usar.",
         'respuesta':'V'},//17
         {'pregunta':"No conviene usar Ultra Flex Liviano para la colocación de cerámica en balcones, porque está sujeta a radiación solar directa.",
         'respuesta':'F'},//18
         {'pregunta':"Klaukol nació después de que Las Leonas ganaran su primer mundial.",
         'respuesta':'F'},//19
         {'pregunta':"Flex es el producto ideal para la clásica colocación de cerámico sobre cerámico.",
         'respuesta':'V'},//20
         {'pregunta':"Klaukol Rapibrick Estructural es recomendado para elevar mampostería en bloques sin grandes irregularidades y/o deformaciones.",
         'respuesta':'V'},//21
         {'pregunta':"Klaukol Impermeable Potenciado se lanzó antes de que Manu Ginóbili se retire del Basquet.",
         'respuesta':'V'},//22
         {'pregunta':"Sobre madera se puede usar Klaukol Flex.",
         'respuesta':'F'},//23
         {'pregunta':"Klaukol Refractario puede aplicarse sobre revoque de cemento o losas de hormigón.",
         'respuesta':'V'},//24
         {'pregunta':"Klaukol Rapibrik se lanzó antes del estreno de la película El secreto de sus ojos.",
         'respuesta':'F'},//25
         {'pregunta':"Klaukol Refractario se puede utilizar para colocar ladrillos, pero no para las juntas.",
         'respuesta':'F'},//26
         {'pregunta':"Klaukol Impermeable Potenciado, gracias a su nivel de humedad, permite corregir la posición del cerámico en caso de una colocación incorrecta.",
         'respuesta':'V'},//27
         {'pregunta':"Klaukol nació antes del lanzamiento del canal musical televisivo MTV.",
         'respuesta':'V'},//28
         {'pregunta':"Klaukol Blanco Pro es impermeable, por su color, es ideal para piezas traslucidas. Recomendado para piscinas. ",
         'respuesta':'V'},//29
         {'pregunta':"Klaukol Blanco Pro es ideal para Porcellanatos de gran tamaño. ",
         'respuesta':'F'},//30
         {'pregunta':"Klaukol Impermeable Potenciado se lanzó antes del nacimiento de Facebook.",
         'respuesta':'F'},//31
         {'pregunta':"Klaukol Flex, como es blanco, puede usarse en piezas traslúcidas, como venecitas, que quedan brillantes y llenas de color.",
         'respuesta':'F'},//32
         {'pregunta':"Si un cliente va a colocar ladrillos refractarios en una parrilla, chimenea u horno, Klaukol Refractario es la mejor opción.",
         'respuesta':'V'},//33
         {'pregunta':"Klaukol nació antes de que se realice el Primer Mundial de Fútbol Femenino.",
         'respuesta':'F'},//34
         {'pregunta':"Con Klaukol Grandes Piezas Impermeable se pueden aplicar baldosas, mármoles granitos de  media y alta absorción de gran peso y tamaño.",
         'respuesta':'V'},//35
         {'pregunta':"Klaukol Blanco Pro es un adhesivo formulado especialmente para bancarse las altas temperaturas.",
         'respuesta':'F'},//36
         {'pregunta':"Klaukol nació antes del lanzamiento de la canción De música Ligera de Soda Stereo.",
         'respuesta':'V'},//37
         {'pregunta':"Una vez colocado Klaukol Refractario en una parrilla, podés hacer el asado ese mismo día.",
         'respuesta':'F'},//38
         {'pregunta':"Klaukol Blanco Pro puede utilizarse tanto en piscinas como en baños.",
         'respuesta':'V'},//39
         {'pregunta':"Klaukol Impermeable Potenciado se lanzó después del primer Gran Hermano en Argentina.",
         'respuesta':'V'},//40
         {'pregunta':"El  tiempo abierto, es el tiempo en que el adhesivo se encuentra brillante, húmedo y está apto para  recibir la placa a colocar",
         'respuesta':'V'},//41
         {'pregunta':"El Sistema Tile level tiene la función de generar presión  a la placa, deformando   los bastones del adhesivo y obteniendo un espesor uniforme.",
         'respuesta':'F'},//42
         {'pregunta':"Klaukol Impermeable Potenciado se lanzó antes de la creación de TikTok",
         'respuesta':'V'},//43
         {'pregunta':"Klaukol  Impermeable  Potenciado se caracteriza por un mejor comportamiento en cuanto al tiempo de corrección y tiempo abierto",
         'respuesta':'V'},//44
         {'pregunta':"Klaukol Ecostik es un adhesivo en pasta, recomendado para aplicar sobre madera.",
         'respuesta':'V'},//31
         {'pregunta':"Klaukol Pastina Deco se lanzó antes de la última erupción de un volcán argentino.",
         'respuesta':'F'},//32
         {'pregunta':"Al momento de colocar piezas de gran porte y tamaño, debemos utilizar  el SISTEMA TILE LEVEL para mantener la nivelación entre placas colocadas durante el fraguado ",
         'respuesta':'V'},//33
         {'pregunta':"Para colocar un cerámico en un local comercial, en donde se requiere transitarlo a primera hora del día siguiente, es conveniente colocar con Klaukol Rapido.",
         'respuesta':'V'},//34
         {'pregunta':"Klaukol nació antes de que se creara el Puente de la mujer en CABA.",
         'respuesta':'V'},//35
         {'pregunta':"Para el tomado de juntas entre placas de baja absorción (porcellanato), la pastina recomendada es Pastina Clásica.",
         'respuesta':'F'},//36
         {'pregunta':"En este momento estás pensando que deberías prestar más atención a los envases de los productos.",
         'respuesta':'V'},//37
         {'pregunta':"Klaukol Rapibrik se lanzó después del estreno de la película Un novio para mi mujer.",
         'respuesta':'V'},//38
         {'pregunta':"La herramienta adecuada para distribuir la pastina durante el  trabajo de tomado de juntas es el Tile Level",
         'respuesta':'F'},//39
         {'pregunta':"Pastina Klaukol Clásica puede utilizarse en exteriores.",
         'respuesta':'F'},//40
         {'pregunta':"Klaukol Impermeable Potenciado se lanzó después de que Messi ganara su primer balón de oro",
         'respuesta':'V'},//41
         {'pregunta':"Para el tomado de juntas de placas de alta y media absorción la pastina recomendada es Pastina Klaukol Clásica.",
         'respuesta':'V'},//42
         {'pregunta':"Pastina Klaukol Deco viene en caja para preparar.",
         'respuesta':'F'},//43
         {'pregunta':"Klaukol Impermeable potenciado se lanzó antes de que Michael Jordan se retirara del basquet.",
         'respuesta':'F'},//44
         {'pregunta':"La pastina Klaukol Performance es cementicia para el tomado de juntas de 1 a 15 mm. Apta para todo tipo de placas.",
         'respuesta':'V'},//45
         {'pregunta':"Para el tomado de junta de 12mm de una cerámica coto en un estilo colonial se recomienda Pastina Performance.",
         'respuesta':'V'},//46
         {'pregunta':"Klaukol Pastina Deco se lanzó antes del lanzamiento del primer Master Chef Argentina.",
         'respuesta':'F'},//47
         {'pregunta':"Es recomendable mezclar pastinas de distintos colores para lograr obtener un tono determinado",
         'respuesta':'F'},//48
         {'pregunta':"Todas las pastinas de Klaukol son antihongo.",
         'respuesta':'V'},//49
         {'pregunta':"Klaukol Impermeable Potenciado se lanzó antes de que Luciana Aymar ganara el premio a la mejor jugadora del mundo en hockey.",
         'respuesta':'F'},//50
         {'pregunta':"Pastina Klaukol Deco es una pastina decorativa y flexible diseñada para el tomado de juntas, con un acabado impecable y colores mas duraderos.",
         'respuesta':'V'},//51
         {'pregunta':"La Pastina Klaukol Deco es recomendable para cocinas y baños por sus colores, versatilidad y acabado impecable.",
         'respuesta':'F'},//52
         {'pregunta':"Klaukol Rapibrik se lanzó antes de que Paula Paretto gane su primera medalla de oro en juegos olímpicos.",
         'respuesta':'V'},//53
         {'pregunta':"La Pastina Klaukol Deco es ideal para el tomado de juntas de pisos y revestimientos de baldosas (granito, travertino, mármol y mármol pulido).",
         'respuesta':'V'},//54
         {'pregunta':"La Pastina Klaukol Deco se utiliza para el tomado de juntas con espesores máximos de 2 mm.",
         'respuesta':'F'},//55
         {'pregunta':"Klaukol Rapibrik se lanzó antes del estreno de la película Relatos Salvajes.",
         'respuesta':'V'},//56
         {'pregunta':"Podemos recomendar Pastina Deco para todo tipo de piezas y piedras naturales, pero sólo en pisos y no en paredes interiores.",
         'respuesta':'F'},//57
         {'pregunta':"Uno de los beneficios de la Pastina Deco es que es acrílica.",
         'respuesta':'V'},//58
         {'pregunta':"Klaukol nació después de que Argentina ganara su primer premio Oscar. ",
         'respuesta':'F'},//59
         {'pregunta':"La Pastina Deco puede utilizar también en exteriores. ",
         'respuesta':'F'},//60
         {'pregunta':"Podemos decir que los colores son más duraderos si usamos Pastina Deco.",
         'respuesta':'V'},//61
         {'pregunta':"Klaukol Pastina Deco se lanzó después del mundial de Sudáfrica.",
         'respuesta':'V'},//62
         {'pregunta':"Chocolate es un color de Pastina Deco y Girasol uno de Pastina Performance. ",
         'respuesta':'F'},//63
         {'pregunta':"Con la BROCA EASY GRES puedo perforar granito, vidrio, cerámica y porcellanato. ",
         'respuesta':'V'},//64
         {'pregunta':"Klaukol Pastina Design se lanzó después de que Argentina ganara su última Copa América.",
         'respuesta':'F'},//65
         {'pregunta':"Klaukol Porcellanato es recomendable para colocar una pieza de mármol claro (carrara).",
         'respuesta':'F'},//66
         {'pregunta':"La presentación de la Pastina Performance es en caja de 6 kg.  y bolsa de 20 kg.",
         'respuesta':'F'},//67
         {'pregunta':"La llana de 4mm/6mm es la que se debe utilizar para colocar sobre un soporte de roca de yeso (durlock). ?",
         'respuesta':'V'},//68
         {'pregunta':"¿El adhesivo para elevación de mampostería RAPIBRICK rinde 2 kg x m2.",
         'respuesta':'F'},//69
         {'pregunta':"Klaukol Pastina Design se lanzó antes de que Juan Martín Del Potro llegue al puesto número 3 en el ranking mundial.",
         'respuesta':'F'},//70
         {'pregunta':"Para extender los cordones del Rapibrick, el producto viene con una manga.",
         'respuesta':'V'},//71
         {'pregunta':"Puedo aplicar RAPIBRICK sobre ladrillo hueco y también sobre Bloque Portante",
         'respuesta':'F'},//72
         {'pregunta':"Después de preparar la mezcla de Rapibrick hay un paso previo a pasar la mezcla a una manga. ",
         'respuesta':'F'},//73
         {'pregunta':"Rapibrik rinde 20 veces más que el sistema tradicional de construcción y te ayuda a terminar el trabajo 4 veces más rápido. ",
         'respuesta':'V'},
    ];


    var indicePregunta = parseInt(0);
    if (localStorage.getItem('numeroPregunta')) {
        indicePregunta = parseInt(localStorage.getItem('numeroPregunta'));
    }
    var puntosJugador = parseInt(0);
    if (localStorage.getItem('puntosJugador')) {
        puntosJugador = parseInt(localStorage.getItem('puntosJugador'));
    }
    var preguntasJugador = parseInt(1);
    preguntasJugador = parseInt(localStorage.getItem('preguntasJugador'));
    if (isNaN(preguntasJugador)) {
        preguntasJugador = 1;
    }


    function timer_ante() {
        timeleft = 10;
        timeSec = 0;
        downloadTimer = setInterval(function(){
            timeleft--;
            document.getElementById("countdowntimer").textContent = timeleft;
            if(timeleft <= 0){
                document.getElementById('inicio').classList.remove('mostrar');
                document.getElementById('inicio').classList.add('ocultar');
                document.getElementById('video-incorrecto').classList.remove('ocultar');
                document.getElementById('video-incorrecto').classList.add('mostrar');
                document.getElementById('videoIncorrecto').play();
                clearInterval(downloadTimer);

                setTimeout(reiniciar, 11000);  //contar la pregunta
            }
            },1000);
    }


    function timer() {
        timeleft = 20;
        downloadTimer = setInterval(function(){
        timeleft--;
        document.getElementById("countdowntimer").textContent = timeleft+":"+timeSec;
        if(timeleft <= 0){
            clearInterval(downloadTimer);

            // document.getElementById('inicio').classList.remove('mostrar');
            // document.getElementById('inicio').classList.add('ocultar');
            // document.getElementById('video-incorrecto').classList.remove('ocultar');
            // document.getElementById('video-incorrecto').classList.add('mostrar');
            // document.getElementById('videoIncorrecto').play();

            document.getElementById("popupSinTiempo").style.display = "block";
            setTimeout(cerrar_popup, 4000); 

            setTimeout(reiniciar, 5000);  //contar la pregunta
    }else{

            // MILISEGUNDOS
                timeSec = 60;
                downloadTimer2 = setInterval(function(){
                    timeSec--;
                    if(timeSec <= 0){
                        clearInterval(downloadTimer2);
                        timeSec = 0;
                    }
                    document.getElementById("countdowntimer").textContent = timeleft+":"+timeSec;
                },100);

            // MILISEGUNDOS
        }
        },1000);
    }

    function jugar() {
        // reproducir_sonido();

        document.getElementById('iniciar-audio').classList.remove('mostrar');
        document.getElementById('iniciar-audio').classList.add('ocultar');
        document.getElementById('respuestas').classList.remove('ocultar');
        document.getElementById('respuestas').classList.add('mostrar');
        document.getElementById('preguntas').classList.remove('ocultar');
        document.getElementById('preguntas').classList.add('mostrar');

        document.getElementById("frase1").innerHTML = arrayPreguntas[indicePregunta].pregunta;

        // **** efecto aparecer desde izquierda ****
        // var id=0;
        // clearInterval(id);
		// index = -1000;
		// id = setInterval(efecto, 10);
        // function efecto() {
        //     if (index >= 0) {
        //         clearInterval(id);
        //     }else{
        //         document.getElementById('frase1').style.marginLeft = index+"px";
        //         index=index+5;
        //     }
        // }
 

        // **** efecto fadeIn  ****
        var id=0;
        clearInterval(id);
		index = 1;
		id = setInterval(efecto, 50);
        function efecto() {
            if (index >= 10) {
                clearInterval(id);
            }else{
                document.getElementById('frase1').style.opacity = (index/10);
                index=index+ 0.5;
            }
        }
        // **** efecto fadeIn  ****

        timer();
    }


    function reiniciar() {
         indicePregunta++;
        if (indicePregunta>= arrayPreguntas.length) {
            indicePregunta = 0;
        }
         preguntasJugador++;

        localStorage.setItem('numeroPregunta',indicePregunta);  //es la proxima pregunta
        localStorage.setItem('puntosJugador',puntosJugador);
        localStorage.setItem('preguntasJugador', preguntasJugador);

        if (preguntasJugador>=3) {
            location.href ="./ranking.html";
        }else{
            location.href ="./juego.html"; 
        }
    }


    function correcto() {
        document.getElementById('inicio').classList.remove('mostrar');
        document.getElementById('inicio').classList.add('ocultar');

        clearInterval(downloadTimer);

        if (arrayPreguntas[indicePregunta].respuesta == "V") {
            document.getElementById('video-correcto').classList.remove('ocultar');
            document.getElementById('video-correcto').classList.add('mostrar');
            document.getElementById('videoCorrecto').play();
            // puntos = 100 - (10-timeleft);
            puntos = 2000 - Number(((20-timeleft)*100)+Number(timeSec));
        }else{
            document.getElementById('video-incorrecto').classList.remove('ocultar');
            document.getElementById('video-incorrecto').classList.add('mostrar');
            document.getElementById('videoIncorrecto').play();
            puntos = 0;
        }
// alert(puntos)
        puntosJugador = puntosJugador + puntos;
      
        setTimeout(reiniciar, 12000);  
    }
        
    function incorrecto() {
        document.getElementById('inicio').classList.remove('mostrar');
        document.getElementById('inicio').classList.add('ocultar');

        clearInterval(downloadTimer);

        if (arrayPreguntas[indicePregunta].respuesta == "F") {
            document.getElementById('video-correcto').classList.remove('ocultar');
            document.getElementById('video-correcto').classList.add('mostrar');
            document.getElementById('videoCorrecto').play();
            // puntos = 100 - (10-timeleft);
            puntos = 2000 - Number(((20-timeleft)*100)+Number(timeSec));
        }else{
            document.getElementById('video-incorrecto').classList.remove('ocultar');
            document.getElementById('video-incorrecto').classList.add('mostrar');
            document.getElementById('videoIncorrecto').play();
            puntos = 0;
        }
        // alert(puntos)

        puntosJugador = puntosJugador + puntos;

        setTimeout(reiniciar, 12000);  
    }

    function cerrar_popup() {
        document.getElementById("popup").style.display = "none";
    }
    

 
    document.getElementById("responder-iniciar").addEventListener("click",jugar);
    document.getElementById("falso").addEventListener("click",incorrecto);
    document.getElementById("verdadero").addEventListener("click",correcto);
    
}