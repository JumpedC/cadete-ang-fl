var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

var lyricsData = [
  { text: "", time: 15 },
  { text: "", time: 18 },
  { text: "", time: 27 },
  { text: "", time: 32 },
  { text: "", time: 33 },
  { text: "", time: 41 },
  { text: "", time: 47 },
  { text: "", time: 54 },
  { text: "", time: 59 },
  { text: "", time: 67 },
  { text: "", time: 72 },
  { text: "", time: 78 },
  { text: "", time: 83 },
  { text: "", time: 91 },
  { text: "", time: 97 },
  { text: "", time: 104 },
  { text: "", time: 108 },
  { text: "", time: 144 },
  { text: "", time: 148 },
  { text: "", time: 153 },
  { text: "", time: 158 },
  { text: "", time: 164 },
  { text: "", time: 169 },
  { text: "", time: 176 },
  { text: "", time: 183 },
  { text: "", time: 188 },
  { text: "", time: 140 },
];

function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    var fadeInDuration = 0.1;
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; 
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); 
}

setTimeout(ocultarTitulo, 216000);

//lol que hago aqui//
//PD tengo mucho tiempo libre//