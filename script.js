// =======================
// ELEMENTOS
// =======================
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const music = document.getElementById("bgMusic");
const gif = document.querySelector(".valentine-img");
const messageText = document.getElementById("message");


// =======================
// IMÁGENES
// =======================

// Gif feliz
const yesGif = [
  "images/wink-camila.gif"
];

// Gifs de enojo
const angryGifs = [
  "images/cat-eyebrow-raise.gif",
  "images/taylor-swift-egg.webp",
  "images/cat-holding-head-cat.gif",
  "images/the-simspons-homer-walking-away.gif",
  "images/evil-camila.jfif",
  "images/laugh-bow-lacinho.gif"
];


// =======================
// MENSAJES
// =======================
const messages = [
  "¿Eh? Impactante.",
  "¿Qué te pasa?",
  "Que feo eso, ¿no quieres ser mi San Valentín?",
  "¿Ah si? Pues ¡ya me ofendí!",
  "¿Por qué no intentas otra vez? Si te atreves...",
  "¡Soy Malvada! Ya no puedes decir que no 😈"
];


// =======================
// VARIABLES
// =======================
let noClickCount = 0;
let moveMode = false;


// =======================
// BOTÓN SÍ
// =======================
yesBtn.addEventListener("click", () => {
    music.play();
    gif.src = yesGif[0];
  
    messageText.textContent = "¡Maravilloso! Sabía que dirías que sí 💖";
  
    setTimeout(() => {
      messageText.textContent = "Nos vemos el 14 de febrero 😉";
    }, 2000);
  
    startHearts(); // activa los corazones
  
    // Desactiva botón No
    noBtn.disabled = true;
  });
  

// =======================
// BOTÓN NO
// =======================
noBtn.addEventListener("click", () => {

  if (noClickCount < angryGifs.length) {
    gif.src = angryGifs[noClickCount];
    messageText.textContent = messages[noClickCount];
    noClickCount++;
  }

  // Activar movimiento después del último mensaje
  if (noClickCount >= angryGifs.length) {
    moveMode = true;
  }
});


// =======================
// MOVIMIENTO BOTÓN NO
// =======================
noBtn.addEventListener("mouseover", () => {

  if (moveMode) {

    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = "absolute";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
  }
});


// =======================
// CORAZONES
// =======================
function createHeart() {

  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "💖";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 20 + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 4000);
}

function startHearts() {
    setInterval(() => {
      const heart = document.createElement("div");
      heart.classList.add("heart");
      heart.textContent = "💖";
  
      heart.style.left = Math.random() * window.innerWidth + "px";
      heart.style.fontSize = (15 + Math.random() * 25) + "px";
      heart.style.animationDuration = (2 + Math.random() * 3) + "s";
  
      document.body.appendChild(heart);
  
      setTimeout(() => {
        heart.remove();
      }, 5000);
    }, 200);
  }
  