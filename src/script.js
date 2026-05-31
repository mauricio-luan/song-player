const player = document.getElementsByTagName("audio").item(0);
const inputFile = document.getElementById("if");
const btnPlay = document.getElementById("btn-play");
const btnPrevious = document.getElementById("btn-previous");
const timer = document.getElementById("timer");
const songTitle = document.getElementById("song-title");

const songs = import.meta.url("/songs.json");

songTitle.innerText = songs[0].title;

inputFile.addEventListener("change", (file) => {
  player.src = URL.createObjectURL(file.target.files[0]);
});

btnPlay.addEventListener("click", () => {
  if (!player.src) {
    console.warn("Audio ainda nao selecionado.");
    return;
  }

  player.play();
  btnPlay.innerText = "pause";
  timer.innerText = player.currentTime;
});

if (player.currentTime > 0) {
  console.log("entrei aqui");
}
