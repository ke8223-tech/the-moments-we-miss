
/* =====================================
   THE MOMENTS WE MISS
   INTERACTIVE MOVIE
   Build: 2026-12-07.1
===================================== */

const titleScreen = document.getElementById("title-screen");
const movieScreen = document.getElementById("movie-screen");
const creditsScreen = document.getElementById("credits-screen");

const startButton = document.getElementById("start-button");
const nextButton = document.getElementById("next-button");
const restartButton = document.getElementById("restart-button");

const dialogueText = document.getElementById("dialogue-text");
const speaker = document.getElementById("speaker");
const locationText = document.getElementById("scene-location");

const choiceBox = document.getElementById("choice-box");
const choiceQuestion = document.getElementById("choice-question");
const choiceButtons = document.getElementById("choice-buttons");

const sceneCounter = document.getElementById("scene-counter");
const camera = document.getElementById("camera");
const sceneBackground = document.getElementById("scene-background");
const maya = document.getElementById("maya");

let currentScene = 0;
let currentLine = 0;

let firstChoice = "";
let secondChoice = "";

let ending = "";

let movieStarted = false;

// SOUND EFFECTS
let audioContext = null;

function playSound(frequency = 440, duration = 0.15) {
  try {
    if (!audioContext) {
      audioContext = new (
        window.AudioContext ||
        window.webkitAudioContext
      )();
    }

    if (audioContext.state === "suspended") {
      audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = "sine";

    gain.gain.setValueAtTime(0.08, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.currentTime + duration
    );

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);

  } catch (error) {
    console.log("Audio is unavailable.");
  }
}

// MOVIE SCENES

const scenes = [

  // SCENE 1
  {
    name: "MAYA'S BEDROOM",
    background: "linear-gradient(#34475d, #c18d78)",
    camera: "camera-wide",

    lines: [
      {
        speaker: "Narrator",
        text: "Maya was always the person everyone could count on."
      },
      {
        speaker: "Narrator",
        text: "She helped her family, supported her friends, and worked hard at school."
      },
      {
        speaker: "Maya",
        text: "I just have to get everything done. Everyone needs me."
      },
      {
        speaker: "Narrator",
        text: "But nobody seemed to notice how tired she was becoming."
      }
    ]
  },

  // SCENE 2
  {
    name: "SCHOOL HALLWAY",
    background: "linear-gradient(#667b8c, #c4a7a0)",
    camera: "camera-zoom",

    lines: [
      {
        speaker: "Friend",
        text: "Maya, can you help me with something after school?"
      },
      {
        speaker: "Maya",
        text: "Sure. I can help."
      },
      {
        speaker: "Narrator",
        text: "Even when she had her own problems, Maya always said yes."
      },
      {
        speaker: "Maya",
        text: "I wish someone would ask if I was okay for once."
      }
    ]
  },

  // SCENE 3
  {
    name: "THE GOODBYE",
    background: "linear-gradient(#51404d, #1d2639)",
    camera: "camera-close",

    lines: [
      {
        speaker: "Friend",
        text: "Maya, I think it's time for me to move on. I can't stay here anymore."
      },
      {
        speaker: "Maya",
        text: "Wait. Are you really leaving?"
      },
      {
        speaker: "Friend",
        text: "I'm sorry. I think this is what I need."
      },
      {
        speaker: "Narrator",
        text: "For the first time, Maya realized how much she had been keeping inside."
      },
      {
        speaker: "Maya",
        text: "I don't even know who I can talk to anymore."
      }
    ]
  },

  // SCENE 4
  {
    name: "A MOMENT TO CHOOSE",
    background: "linear-gradient(#384b63, #b58a87)",
    camera: "camera-wide",

    lines: [
      {
        speaker: "Narrator",
        text: "Maya had a choice. She could finally tell someone how she felt, or continue pretending everything was fine."
      }
    ],

    choice: {
      question: "What should Maya do?",
      options: [
        {
          text: "Open up about her feelings",
          value: "open"
        },
        {
          text: "Pretend everything is okay",
          value: "hide"
        }
      ],
      action: saveFirstChoice
    }
  }

];

// SECOND DECISION

function showSecondChoice() {

  choiceBox.classList.remove("hidden");

  choiceQuestion.textContent =
    "Someone gives Maya a chance to reconnect. What should she do?";

  choiceButtons.innerHTML = "";

  const options = [
    {
      text: "Give the relationship another chance",
      value: "reconnect"
    },
    {
      text: "Move forward and focus on herself",
      value: "forward"
    }
  ];

  options.forEach(option => {

    const button = document.createElement("button");

    button.textContent = option.text;

    button.addEventListener("click", () => {

      secondChoice = option.value;

      choiceBox.classList.add("hidden");

      playSound(600);

      showEnding();

    });

    choiceButtons.appendChild(button);

  });

}

// FIRST DECISION

function saveFirstChoice(value) {

  firstChoice = value;

  if (value === "open") {

    scenes[4].lines = [
      {
        speaker: "Narrator",
        text: "Maya decided that hiding her feelings was no longer helping her."
      },
      {
        speaker: "Maya",
        text: "I haven't been okay. I just didn't know how to say it."
      },
      {
        speaker: "Friend",
        text: "You don't have to pretend with me."
      },
      {
        speaker: "Narrator",
        text: "For the first time in a long time, Maya felt heard."
      }
    ];

  } else {

    scenes[4].lines = [
      {
        speaker: "Narrator",
        text: "Maya decided to keep her feelings to herself."
      },
      {
        speaker: "Maya",
        text: "It's fine. I'll figure everything out on my own."
      },
      {
        speaker: "Narrator",
        text: "But deep down, she knew that pretending was not making things easier."
      }
    ];

  }

  currentScene = 4;
  currentLine = 0;

  updateScene();

}

// DISPLAY SCENE

function updateScene() {

  const scene = scenes[currentScene];

  locationText.textContent = scene.name;

  sceneBackground.style.background = scene.background;

  camera.className = scene.camera;

  sceneCounter.textContent =
    "Scene " + (currentScene + 1) + " / 5";

  maya.style.animation = "none";

  void maya.offsetWidth;

  maya.style.animation =
    "characterEnter 1.5s ease, breathing 3s ease-in-out infinite";

  showLine();

}

// DISPLAY DIALOGUE

function showLine() {

  const scene = scenes[currentScene];

  const line = scene.lines[currentLine];

  if (!line) {

    if (currentScene === 3) {

      showFirstChoice();

      return;

    }

    if (currentScene === 4) {

      showSecondChoice();

      return;

    }

    currentScene++;

    if (currentScene >= scenes.length) {

      showEnding();

      return;

    }

    currentLine = 0;

    updateScene();

    return;

  }

  speaker.textContent = line.speaker;

  dialogueText.textContent = line.text;

  playSound(350, 0.08);

}

// FIRST CHOICE SCREEN

function showFirstChoice() {

  choiceBox.classList.remove("hidden");

  choiceQuestion.textContent =
    scenes[3].choice.question;

  choiceButtons.innerHTML = "";

  scenes[3].choice.options.forEach(option => {

    const button = document.createElement("button");

    button.textContent = option.text;

    button.addEventListener("click", () => {

      choiceBox.classList.add("hidden");

      scenes[3].choice.action(option.value);

    });

    choiceButtons.appendChild(button);

  });

}

// ENDINGS

function showEnding() {

  movieScreen.classList.remove("active");

  creditsScreen.classList.add("active");

  const heading = creditsScreen.querySelector("h1");
  const message = creditsScreen.querySelector("p");

  if (
    firstChoice === "open" &&
    secondChoice === "reconnect"
  ) {

    ending = "second-chance";

    heading.textContent = "A Second Chance";

    message.textContent =
      "Maya learned that she deserves love, support, and people who listen. Sometimes the most important thing is allowing others to be there for you.";

  } else {

    ending = "new-beginning";

    heading.textContent = "A New Beginning";

    message.textContent =
      "Maya learned that she can move forward, set boundaries, and take care of herself. Her story is not over. It is only beginning.";

  }

  playSound(500, 0.6);

}

// START MOVIE

function startMovie() {

  currentScene = 0;
  currentLine = 0;

  firstChoice = "";
  secondChoice = "";

  ending = "";

  movieStarted = true;

  titleScreen.classList.remove("active");
  creditsScreen.classList.remove("active");

  movieScreen.classList.add("active");

  choiceBox.classList.add("hidden");

  updateScene();

}

// NEXT DIALOGUE

function nextLine() {

  if (!movieStarted) return;

  currentLine++;

  showLine();

}

// RESTART

function restartMovie() {

  movieStarted = false;

  creditsScreen.classList.remove("active");

  choiceBox.classList.add("hidden");

  titleScreen.classList.add("active");

  currentScene = 0;
  currentLine = 0;

  firstChoice = "";
  secondChoice = "";

  ending = "";

  scenes[4].lines = [];

}

// BUTTON EVENTS

startButton.addEventListener("click", startMovie);

nextButton.addEventListener("click", nextLine);

restartButton.addEventListener("click", restartMovie);

