function showMsg(id){

document.querySelectorAll(".message")
.forEach(box=>{
box.style.display="none";
});

document.getElementById(id).style.display="block";
}

const noBtn=document.getElementById("noBtn");

noBtn.addEventListener("mouseover",()=>{

let x=Math.random()*300-150;
let y=Math.random()*200-100;

noBtn.style.transform=
`translate(${x}px,${y}px)`;

});

function createHeart(){

const heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="💖";

heart.style.left=Math.random()*100+"%";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},10000);
}

setInterval(createHeart,500);