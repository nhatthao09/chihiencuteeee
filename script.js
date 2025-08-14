let musicPlayed = false;

function nextPage(pageNumber) {
  // Phát nhạc nếu chưa phát
  if (!musicPlayed) {
    const audio = document.getElementById("bgMusic");
    audio.play().catch(err => console.log("Không thể phát nhạc ngay:", err));
    musicPlayed = true;
  }

  const pages = document.querySelectorAll(".page");
  pages.forEach(p => p.classList.remove("active"));
  document.getElementById("page" + pageNumber).classList.add("active");
}
// Nhạc tự phát khi vào web
window.addEventListener('load', function () {
  const audio = document.getElementById("bgMusic");
  const playPromise = audio.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      // Nếu trình duyệt không tự phát được, thì đợi user tương tác
      document.body.addEventListener("click", () => {
        audio.play();
      }, { once: true });
    });
  }
});

// Hiệu ứng chuyển trang
let currentPage = 1;
function nextPage(pageNumber) {
  document.getElementById(`page${currentPage}`).classList.remove("active");
  document.getElementById(`page${pageNumber}`).classList.add("active");
  currentPage = pageNumber;
}

// Thêm emoji rơi
const emojis = ["🐯", "🏋️‍♀️", "💖", "💪", "❤️", "✨"];
function createEmoji() {
  const emoji = document.createElement("div");
  emoji.classList.add("falling-emoji");
  emoji.style.left = Math.random() * 100 + "vw";
  emoji.style.animationDuration = 2 + Math.random() * 3 + "s";
  emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  document.body.appendChild(emoji);

  // Xoá sau khi rơi xong
  setTimeout(() => {
    emoji.remove();
  }, 5000);
}

// Tạo emoji mỗi 300ms
setInterval(createEmoji, 300);

