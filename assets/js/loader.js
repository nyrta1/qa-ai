// assets/js/loader.js

const mediaFiles = [
  "conclude.mp4",
  "correct-answer.mp4",
  "hello.mp4",
  "thinking.mp4",
  "wrong-answer.mp4"
];

const mediaPath = "./assets/media/";
const listContainer = document.getElementById("media-list");

let loadedCount = 0;

// Проверка: все ли файлы загружены
function checkAllLoaded() {
  if (loadedCount === mediaFiles.length) {
    document.getElementById("loading-screen").classList.add("hidden");
    document.getElementById("hello-screen").classList.remove("hidden");

    // Авто-start
    const video = document.getElementById("hello-video");
    video.play();
  }
}

// Генерация UI + preload
mediaFiles.forEach(file => {
  const row = document.createElement("div");
  row.className = "flex items-center justify-between border p-4 bg-white rounded shadow-sm";

  row.innerHTML = `
    <div>
      <p class="font-medium">${file}</p>
      <p class="text-sm text-gray-500">${mediaPath + file}</p>
    </div>

    <div class="flex items-center gap-3">
      <label class="text-sm">Загружено</label>
      <input type="checkbox" class="w-5 h-5" id="chk-${file}" disabled>
    </div>
  `;

  listContainer.appendChild(row);

  // Скрытое preload-видео
  const video = document.createElement("video");
  video.src = mediaPath + file;
  video.preload = "auto";
  video.style.display = "none";

  video.addEventListener("canplaythrough", () => {
    document.getElementById(`chk-${file}`).checked = true;
    loadedCount++;
    checkAllLoaded();
  });

  document.body.appendChild(video);
});
