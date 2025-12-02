// assets/js/hello.js

const helloVideo = document.getElementById("hello-video");
const btnReplay = document.getElementById("btn-replay");
const btnNext   = document.getElementById("btn-next");

// После первого воспроизведения — ставим на стоп
helloVideo.addEventListener("ended", () => {
  helloVideo.pause();
});

// Кнопка "Повторить"
btnReplay.addEventListener("click", () => {
  helloVideo.currentTime = 0;
  helloVideo.play();
});

// Кнопка "Далее"
btnNext.addEventListener("click", () => {
  // Здесь будет переход к экрану квиза
});
