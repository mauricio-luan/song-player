async function loadSongsFile() {
  const res = await fetch("../songs.json");
  return await res.json();
}

function getElements() {
  return {
    title: document.getElementsByTagName("title").item(0),
    player: document.getElementsByTagName("audio").item(0),
    btnPlay: document.getElementById("btn-play"),
    btnPrevious: document.getElementById("btn-previous"),
    btnNext: document.getElementById("btn-next"),
    songTitle: document.getElementById("song-title"),
    songAlbum: document.getElementById("song-album"),
    songAuthor: document.getElementById("song-author"),
    initalTimer: document.getElementById("initial-timer"),
    endTimer: document.getElementById("end-timer"),
  };
}

function selectSong(el, song) {
  el.player.src = song.src;
  el.songAlbum.src = song.album;
  el.songTitle.innerText = song.title;
  el.songAuthor.innerText = song.author;
  // el.initalTimer.innerText = el.player.currentTime;
  // el.endTimer.innerText = el.player.duration / 60;
}

function toMinutesAndSeconds(time) {
  //ele vem em ms, eu preciso transformar ele em segundos
  // para isso, eu preciso dividir em 60
}

addEventListener("DOMContentLoaded", async () => {
  const songs = await loadSongsFile();
  const el = getElements();

  let songIndex = 1;

  selectSong(el, songs[songIndex]);

  el.btnPlay.addEventListener("click", () => {
    if (!el.player.src) {
      return;
    }

    if (!el.player.paused) {
      el.player.pause();
      return;
    }

    el.player.play();
  });

  el.player.addEventListener("durationchange", (event) => {
    el.endTimer.innerText = event.target.duration;
  });

  el.player.addEventListener("timeupdate", (event) => {
    const time = event.target.currentTime;
    let minutes = parseInt(time / 60)
      .toString()
      .padStart(2, "0");
    let seconds = parseInt(time % 60)
      .toString()
      .padStart(2, "0");

    el.initalTimer.innerText = `${minutes}:${seconds}`;
  });

  el.btnPrevious.addEventListener("click", () => {
    songIndex <= 0 ? (songIndex = songs.length - 1) : (songIndex -= 1);
    selectSong(el, songs[songIndex]);
  });

  el.btnNext.addEventListener("click", () => {
    songIndex < songs.length ? (songIndex += 1) : (songIndex = 0);
    selectSong(el, songs[songIndex]);
  });
});
