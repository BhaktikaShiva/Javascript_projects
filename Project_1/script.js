const counter = document.getElementById("counter");
const increase = document.getElementById("increase");
const reset = document.getElementById("reset");
const decrease = document.getElementById("decrease");

let count = 0;

increase.addEventListener("click", ()=>{
    count++;
    counter.innerText = count;
    counter.style.color = "green";
})

decrease.addEventListener("click",()=>{
    if(count > 0){
        count--;
        counter.innerText = count;
        counter.style.color = "red";
    }
})

reset.addEventListener("click", ()=>{
    count = 0;
    counter.innerText = count;
        counter.style.color = "black";
})