function showTime(){
    myDate = new Date();
    hours = myDate.getHours();
    minutes = myDate.getMinutes();
    if (hours < 10) hours = "0" + hours;
    if (minutes < 10) minutes = "0" + minutes;

    var texto = hours+ ":" +minutes;

    reloj.innerHTML = texto;
    setTimeout("showTime()", 1000);
}

let reloj = document.getElementById('reloj');
showTime();


 