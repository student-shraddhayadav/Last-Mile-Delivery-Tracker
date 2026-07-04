let step = 0;

const progress = document.getElementById("progressBar");

const items = document.querySelectorAll("#statusList li");

function nextStep(){

if(step<3){

items[step+1].classList.add("active");

step++;

progress.style.width=((step+1)*25)+"%";

}

if(step==3){

document.getElementById("time").innerHTML="Delivered";

}

}