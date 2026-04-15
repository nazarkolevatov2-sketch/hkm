let age = document.querySelector("#age");
let countdown = document.querySelector("#countdown");
let tardetDate = new Date("2026-04-27T00:00:00");
console.log(tardetDate);
let year = 1;
let mainInterval = setInterval(() => {
  let now = new Date();
  let diff = tardetDate - now;
  if (diff > 0) {
    let days = Math.floor(diff / (1000 * 60 * 60 * 24));
    let hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    let minutes = Math.floor((diff / (1000 * 60)) % 60);
    let seconds = Math.floor((diff / 1000) % 60);
    countdown.innerText = `${days} днів ${hours} години ${minutes} хвилини ${seconds} секунди`;
  }
  if (year <= 23 && diff > 0) {
    age.innerText = year;

    age.style.color = "hsl(" + year * 15 + ", 100%, 60%)";
    age.style.textShadow = "0 0 30px hsl(" + year * 15 + ", 100%, 60%)";

    year++;
  }
    if (diff <= 0) {
      clearInterval(mainInterval);
      countdown.innerText = "З днем народженням!";
      age.innerText = "24";
      age.style.color = "#facc15";
      age.style.textShadow = "0 0 50px #facc15";
      startConfetti();
    }
  
}, 200);

let slideIndex = 0;
let slides = document.querySelectorAll(".slide");
setInterval(() => {
    slides[slideIndex].classList.remove("active");
    slideIndex++;

    if (slideIndex >= slides.length) {
        slideIndex = 0;
    }
    slides[slideIndex].classList.add("active");
}, 2500);

function startConfetti() {
  for (let i = 0; i < 50; i++) {
    let confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.backgroundColor = "hsl(" + Math.random() * 360 + ", 100%, 50%)";
    confetti.style.animationDuration = 2 + Math.random() * 3 + "s";
    document.body.appendChild(confetti);
  }
}