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
    timer: document.getElementById("song-timer-dinamyc"),
    initialTimer: document.getElementById("initial-timer"),
    endTimer: document.getElementById("end-timer"),
  };
}

function selectSong(el, song) {
  el.player.src = song.src;
  el.songAlbum.src = song.album;
  el.songTitle.innerText = song.title;
  el.songAuthor.innerText = song.author;
  el.initialTimer.innerText = parseCurrentTime(el.player.currentTime);
  el.timer.style.width = "0%";
}

function parseCurrentTime(time) {
  const minutes = parseInt(time / 60)
    .toString()
    .padStart(2, "0");
  const seconds = parseInt(time % 60)
    .toString()
    .padStart(2, "0");

  return `${minutes}:${seconds}`;
}

addEventListener("DOMContentLoaded", async () => {
  const songs = await loadSongsFile();
  const el = getElements();

  let songIndex = 1;

  selectSong(el, songs[songIndex]);

  el.player.ondurationchange = (event) => {
    el.endTimer.innerText = parseCurrentTime(event.target.duration);
  };

  el.player.ontimeupdate = (event) => {
    const currentTime = event.target.currentTime;
    const progress = (currentTime / event.target.duration) * 100;

    el.initialTimer.innerText = parseCurrentTime(currentTime);
    el.timer.style.width = `${progress}%`;
  };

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

  el.btnPrevious.addEventListener("click", () => {
    if (songIndex <= 0) {
      songIndex = songs.length - 1;
    } else {
      songIndex -= 1;
    }

    selectSong(el, songs[songIndex]);
  });

  el.btnNext.addEventListener("click", () => {
    if (songIndex < songs.length - 1) {
      songIndex += 1;
    } else {
      songIndex = 0;
    }

    selectSong(el, songs[songIndex]);
  });
});
