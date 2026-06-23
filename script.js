const text =
"Life took us in different directions, but I’ll always be grateful for the memories we shared. Wishing u happiness, success, and that all ur dreams come true. Have a great birthday 🤍";

const typing = document.getElementById("typing");
let i = 0;
function typeWriter(){
    if(i < text.length){
        typing.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 40);
    }
}

typeWriter();
const musicBtn = document.getElementById("musicBtn");
const music = document.getElementById("music");
musicBtn.addEventListener("click", () => {
    music.play();
});

/* Floating Hearts */

function createHeart(){

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";
    heart.classList.add("heart");

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 3 + 3 + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 300);