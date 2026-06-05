// Select elements
const pads = document.querySelectorAll(".pad");
const playButton = document.querySelector(".btn-play");
const stopButton = document.querySelector(".btn-stop");
const clearButton = document.querySelector(".btn-clear");
const bpmSlider = document.querySelector(".bpm-box input");
const bpmValue = document.querySelector(".bpm-value");
const playheadBars = document.querySelectorAll(".ph");

let currentStep = 0;
let isPlaying = false;
let intervalId;

pads.forEach((pad) => {
  pad.addEventListener("click", () => {
    pad.classList.toggle("active");
  });
});

bpmSlider.addEventListener("input", () => {
  bpmValue.textContent = bpmSlider.value;

  if (isPlaying) {
    stopSequencer();
    startSequencer();
  }
});

playButton.addEventListener("click", () => {
  if (!isPlaying) {
    startSequencer();
  }
});

stopButton.addEventListener("click", stopSequencer);

clearButton.addEventListener("click", () => {
  pads.forEach((pad) => pad.classList.remove("active"));
});


function startSequencer() {
  isPlaying = true;

  const bpm = Number(bpmSlider.value);
  const stepTime = (60 / bpm / 4) * 1000; // 16th notes

  intervalId = setInterval(() => {
    advanceStep();
  }, stepTime);
}


function stopSequencer() {
  isPlaying = false;
  clearInterval(intervalId);

  playheadBars.forEach((bar) => {
    bar.classList.remove("active");
  });

  currentStep = 0;
}

function advanceStep() {
  playheadBars.forEach((bar) => {
    bar.classList.remove("active");
  });

  playheadBars[currentStep].classList.add("active");

  document.querySelectorAll(".row").forEach((row) => {
    const stepPad = row.querySelectorAll(".pad")[currentStep];

    if (stepPad.classList.contains("active")) {
      stepPad.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.15)" },
          { transform: "scale(1)" }
        ],
        {
          duration: 150
        }
      );

      console.log(
        `${row.querySelector(".row-label").textContent} - Step ${currentStep + 1}`
      );
    }
  });

  currentStep = (currentStep + 1) % 16;
}