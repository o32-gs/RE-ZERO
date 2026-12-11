
console.log("JavaScript is linked and ready to go!");

// Track whether both sounds have finished
let kneelingFinished = false;
let standingFinished = false;

// Prevent clicking the same Subaru multiple times
let kneelingClicked = false;
let standingClicked = false;

// Store all sounds
let sounds = [];

function playAudio(file) {
  let sound = new Audio(file);
  sounds.push(sound);
  sound.play();
  return sound;
}

// Standing Subaru
function addText() {
  if (standingClicked) {
    return;
  }

  standingClicked = true;

  let barusu = document.getElementById("barusu");
  barusu.style.pointerEvents = "none";
  barusu.style.cursor = "default";

  barusu.src = "images/barusu.png";

  let sound = playAudio("images/sounds/amazing.mp3");

  sound.onended = function () {
    standingFinished = true;
    checkFinished();
  };
}

// Kneeling Subaru
function changePicture() {
  if (kneelingClicked) {
    return;
  }

  kneelingClicked = true;

  let subaru = document.getElementById("subaru");
  subaru.style.pointerEvents = "none";
  subaru.style.cursor = "default";

  subaru.src = "images/bubble.png";
}

function playSound() {
  if (kneelingClicked && kneelingFinished) {
    return;
  }

  let sound = playAudio("images/sounds/idiot.mp3");

  sound.onended = function () {
    kneelingFinished = true;
    checkFinished();
  };
}

// Check if both sounds have finished
function checkFinished() {
  if (kneelingFinished && standingFinished) {
    document.body.classList.add("rui-screen");

    document.body.style.backgroundImage = "url('images/rui.png')";

    document.querySelector(".top").style.display = "none";
    document.querySelector(".bottom").style.display = "none";

    document.body.onclick = function () {
      let video = document.getElementById("rui-video");

      video.style.display = "block";
      video.play();

      document.body.onclick = null;
    };
  } else {
    console.log("Waiting for the other Subaru...");
  }
}

// Rem sound
function playRemSound() {
  playAudio("images/sounds/standup.mp3");
}

// Rem 2 sound
function playHeroSound() {
  playAudio("images/sounds/hero.mp3");
}

// Reset everything
function resetCharacters(playResetSound = true) {

  // Stop all sounds
  for (let i = 0; i < sounds.length; i++) {
    sounds[i].pause();
    sounds[i].currentTime = 0;
    sounds[i].onended = null;
  }

  sounds = [];

  kneelingFinished = false;
  standingFinished = false;

  kneelingClicked = false;
  standingClicked = false;

  document.body.onclick = null;

  document.body.classList.remove("rui-screen");

  document.body.style.backgroundImage = "url('images/corridor.png')";

  document.querySelector(".top").style.display = "block";
  document.querySelector(".bottom").style.display = "flex";

  let video = document.getElementById("rui-video");

  video.pause();
  video.currentTime = 0;
  video.style.display = "none";

  document.getElementById("subaru").src = "images/subaruknee.png";
  document.getElementById("subaru").style.pointerEvents = "auto";

  document.getElementById("barusu").src = "images/standing.png";
  document.getElementById("barusu").style.pointerEvents = "auto";

  // Play reset sound
  if (playResetSound) {
    playAudio("images/sounds/return.mp3");
  }
}

// Reset when the video finishes (without playing return.mp3)
document.getElementById("rui-video").onended = function () {
  resetCharacters(false);
};
