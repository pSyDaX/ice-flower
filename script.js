const video = document.querySelector("#ice-video");
const soundtrack = document.querySelector("#soundtrack");
const musicToggle = document.querySelector("#music-toggle");
const experience = document.querySelector(".experience");

function setMusicPlaying(playing) {
  musicToggle.setAttribute("aria-pressed", String(playing));
  musicToggle.setAttribute(
    "aria-label",
    playing ? "Pause background music" : "Play background music"
  );
  if (playing) {
    experience.classList.remove("show-music-prompt");
  }
}

video.play().catch((error) => {
  if (error.name !== "NotAllowedError") {
    console.error("The ice flower video could not start.", error);
  }
});

video.addEventListener("click", () => {
  if (video.paused) {
    video.play().catch((error) => {
      console.error("The ice flower video could not start.", error);
    });
  }
});

soundtrack.volume = 0.42;
soundtrack.play().then(() => {
  setMusicPlaying(true);
}).catch((error) => {
  if (!soundtrack.paused) {
    setMusicPlaying(true);
    return;
  }
  setMusicPlaying(false);
  if (error.name === "NotAllowedError") {
    experience.classList.add("show-music-prompt");
  } else {
    console.error("The background music could not start.", error);
  }
});

soundtrack.addEventListener("playing", () => {
  setMusicPlaying(true);
});

experience.addEventListener("click", (event) => {
  if (musicToggle.contains(event.target) || !soundtrack.paused) {
    return;
  }

  soundtrack.play().then(() => {
    setMusicPlaying(true);
  }).catch((error) => {
    setMusicPlaying(false);
    if (error.name !== "NotAllowedError") {
      console.error("The background music could not start.", error);
    }
  });
}, { once: true });

soundtrack.addEventListener("error", () => {
  experience.classList.remove("show-music-prompt");
  setMusicPlaying(false);
  musicToggle.setAttribute("aria-label", "Background music could not load");
  console.error("The background music file could not be loaded.");
});

musicToggle.addEventListener("click", async () => {
  if (soundtrack.paused) {
    try {
      await soundtrack.play();
      setMusicPlaying(true);
    } catch (error) {
      setMusicPlaying(false);
      musicToggle.setAttribute("aria-label", "Background music could not start");
      console.error("The background music could not start.", error);
    }
    if (video.paused) {
      video.play().catch((error) => {
        console.error("The ice flower video could not start.", error);
      });
    }
  } else {
    soundtrack.pause();
    setMusicPlaying(false);
  }
});
