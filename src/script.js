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
    timer: document.getElementById("timer"),
    songTitle: document.getElementById("song-title"),
    songAlbum: document.getElementById("song-album"),
    songAuthor: document.getElementById("song-author"),
  };
}

function selectSong(el, song) {
  el.player.src = song.src;
  el.songAlbum.src = song.album;
  el.songTitle.innerText = song.title;
  el.songAuthor.innerText = song.author;
}

addEventListener("DOMContentLoaded", async () => {
  const songs = await loadSongsFile();
  const el = getElements();

  let songIndex = 1;

  selectSong(el, songs[songIndex]);

  el.btnPlay.addEventListener("click", () => {
    if (!el.player.src) {
      console.warn("Audio ainda nao selecionado.");
      return;
    }

    el.player.play();
    el.btnPlay.innerText = "pause";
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
