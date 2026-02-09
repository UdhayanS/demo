const sections = document.querySelectorAll('.section');
let index = 0;

const introTimer = setInterval(() => {
  if (index < 4) {   // ✅ 4 intro sections
    sections[index].classList.remove('show');
    index++;
    sections[index].classList.add('show');
  } else {
    clearInterval(introTimer); // ✅ stop auto after intro
  }
}, 3000);


function showSection(id) {
  sections.forEach(s => s.classList.remove('show'));
  document.getElementById(id).classList.add('show');
}

function noLove() {
  const slipper = document.getElementById('slipper');
  slipper.style.display = 'block';
  setTimeout(() => slipper.style.display = 'none', 2000);
}

function yesLove() {
  showSection('mailbox');
}

function openMail() {
  document.getElementById('mailbox').innerHTML = `
    <h2>Dear My Love ❤️</h2>
    <p>You turned my ordinary life into magic ✨</p>
    <button onclick="showSection('memories')">Read our story 📖</button>
  `;
}

// Ring drag
const ring = document.getElementById('ring');
ring.onmousedown = () => {
  document.onmousemove = (e) => {
    ring.style.left = e.pageX - 40 + 'px';
    ring.style.top = e.pageY - 40 + 'px';
  };

  document.onmouseup = () => {
    document.onmousemove = null;
    document.onmouseup = null;
    showSection('final');
  };
};

const bgMusic = document.getElementById('bgMusic');

function playMusic() {
  bgMusic.volume = 0.6;
  bgMusic.play().catch(() => {});
}
function yesLove() {
  playMusic();      // 🎵 start music
  showSection('mailbox');
}
function goToMemories() {
  window.location.href = "photos.html";
}
function showSection(id) {
  document.querySelectorAll('.section').forEach(sec => {
    sec.classList.remove('show');
  });
  document.getElementById(id).classList.add('show');
}
const music = document.getElementById("bgMusic");
const dance = document.getElementById("danceContainer");

// Show when music plays
music.addEventListener("play", () => {
  dance.style.display = "flex";
});

// Hide when music pauses (optional)
music.addEventListener("pause", () => {
  dance.style.display = "none";
});
