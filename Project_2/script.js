time = document.getElementById("time");
timeFormat = document.getElementById("timeFormat");

document.addEventListener("DOMContentLoaded", ()=>{
    setInterval(showTime, 1000);
})

function showTime(){
    let date = new Date();

    let hr = date.getHours();
    let min = date.getMinutes();
    let sec = date.getSeconds();

    hr = hr<10? `0${hr}`: hr;
    min = min<10? `0${min}`: min;
    sec = sec<10? `0${sec}`: sec;
    time.innerText = `${hr}:${min}:${sec}`;
    timeFormat.innerText = hr>12? "PM" : "AM";
}