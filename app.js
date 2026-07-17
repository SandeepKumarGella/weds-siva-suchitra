// --- Configuration Settings ---
const RSVP_PHONE_NUMBER = "919999999999"; // Replace with actual WhatsApp number (include country code, e.g., 91 for India)
const WEDDING_TARGET_DATE = new Date("Aug 23, 2026 03:46:00").getTime();

// --- Initialization ---
function init() {
  console.log("Initializing invitation scripts...");
  initCountdown();
  initPetalGenerator();
  initRSVPForm();
  initSharing();
  initScrollReveal();
  initMusicPlayer();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

// --- 1. Countdown Timer ---
function initCountdown() {
  const daysVal = document.getElementById("days-val");
  const hoursVal = document.getElementById("hours-val");
  const minutesVal = document.getElementById("minutes-val");
  const secondsVal = document.getElementById("seconds-val");
  const statusMsg = document.getElementById("countdown-status-msg");

  function updateTimer() {
    const now = new Date().getTime();
    const distance = WEDDING_TARGET_DATE - now;

    if (distance < 0) {
      // Event has passed
      if (daysVal) daysVal.innerText = "00";
      if (hoursVal) hoursVal.innerText = "00";
      if (minutesVal) minutesVal.innerText = "00";
      if (secondsVal) secondsVal.innerText = "00";
      if (statusMsg) {
        statusMsg.innerText = "🌸 The Wait Is Over — Welcome to Our Wedding! 🌸";
        statusMsg.style.display = "block";
      }
      clearInterval(timerInterval);
      return;
    }

    // Time calculations
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update DOM
    if (daysVal) daysVal.innerText = String(days).padStart(2, "0");
    if (hoursVal) hoursVal.innerText = String(hours).padStart(2, "0");
    if (minutesVal) minutesVal.innerText = String(minutes).padStart(2, "0");
    if (secondsVal) secondsVal.innerText = String(seconds).padStart(2, "0");
    if (statusMsg) {
      statusMsg.innerText = "Countdown to the auspicious moment...";
      statusMsg.style.display = "block";
    }
  }

  // Initial call and set interval
  updateTimer();
  const timerInterval = setInterval(updateTimer, 1000);
}

// --- 2. Floating Gold Petals Particle Generator ---
function initPetalGenerator() {
  const container = document.getElementById("leaves-container");
  if (!container) return;

  const maxPetals = 25; // Limit active particles to avoid performance lag
  let activePetals = 0;

  function createPetal() {
    if (activePetals >= maxPetals) return;

    const petal = document.createElement("div");
    petal.classList.add("petal");

    // Randomize properties
    const size = Math.random() * 8 + 6; // between 6px and 14px
    const startLeft = Math.random() * 100; // 0 to 100% of viewport width
    const duration = Math.random() * 6 + 6; // 6 to 12s
    const delay = Math.random() * 4; // 0 to 4s
    const opacity = Math.random() * 0.4 + 0.2; // 0.2 to 0.6 opacity

    // Apply inline styles
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 1.5}px`; // oval petal proportions
    petal.style.left = `${startLeft}%`;
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `${delay}s`;
    petal.style.opacity = opacity;

    // Slight variance in shape
    if (Math.random() > 0.5) {
      petal.style.borderRadius = "100% 0 100% 0";
    }

    container.appendChild(petal);
    activePetals++;

    // Remove particle after its animation ends
    setTimeout(() => {
      petal.remove();
      activePetals--;
    }, (duration + delay) * 1000);
  }

  // Seed initial batch of particles
  for (let i = 0; i < 12; i++) {
    createPetal();
  }

  // Continuously spawn petals
  setInterval(createPetal, 600);
}

// --- 3. RSVP Form & WhatsApp Submissions ---
function initRSVPForm() {
  const form = document.getElementById("rsvp-wedding-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log("RSVP form submit event triggered!");

    // Fetch form field values
    const guestName = document.getElementById("rsvp-guest-name").value.trim();
    const willAttend = document.getElementById("rsvp-will-attend").value;
    const numGuests = document.getElementById("rsvp-num-guests").value;
    const notes = document.getElementById("rsvp-notes").value.trim();

    console.log("Form values collected:", { guestName, willAttend, numGuests, notes });

    if (!guestName) {
      alert("Please enter your name.");
      return;
    }

    // Format custom WhatsApp text template
    let messageText = `✨ *Wedding RSVP Confirmation* ✨\n\n`;
    messageText += `*Name:* ${guestName}\n`;
    messageText += `*Will Attend:* ${willAttend}\n`;
    messageText += `*Number of Guests:* ${numGuests}\n`;
    if (notes) {
      messageText += `*Special Notes:* ${notes}\n`;
    }
    messageText += `\nLooking forward to celebrating together!`;

    // Encode URL parameter
    const encodedMessage = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/${RSVP_PHONE_NUMBER}?text=${encodedMessage}`;

    console.log("Generated WhatsApp RSVP URL:", whatsappUrl);

    // Open link in a new window/tab
    try {
      window.open(whatsappUrl, "_blank");
      console.log("Successfully called window.open to redirect to WhatsApp.");
    } catch (err) {
      console.error("Error attempting window.open:", err);
    }
  });
}

// --- 4. Web Share API & Copy Fallback ---
function initSharing() {
  const shareBtn = document.getElementById("btn-share-invitation");
  const toast = document.getElementById("toast-msg");

  if (!shareBtn) return;

  shareBtn.addEventListener("click", () => {
    const inviteUrl = window.location.href;
    const inviteTitle = "Wedding Invitation: Siva Rajesh & Suchitra";
    const inviteText = "You are cordially invited to join us for our wedding celebration on 22 August 2026. View the full details here:";

    if (navigator.share) {
      // Use mobile native share panel
      navigator.share({
        title: inviteTitle,
        text: inviteText,
        url: inviteUrl
      })
      .then(() => console.log("Successful share"))
      .catch((error) => console.log("Error sharing", error));
    } else {
      // Clipboard copy fallback
      navigator.clipboard.writeText(`${inviteText} ${inviteUrl}`)
        .then(() => {
          showToast();
        })
        .catch(err => {
          console.error("Failed to copy link: ", err);
          // Alert fallback
          alert(`Copy & Share this link: ${inviteUrl}`);
        });
    }
  });

  function showToast() {
    if (!toast) return;
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }
}

// --- 5. Scroll Reveal Effect ---
function initScrollReveal() {
  const scrollElements = document.querySelectorAll(".reveal-on-scroll");

  const elementInViewport = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
      elementTop <=
      (window.innerHeight || document.documentElement.clientHeight) / dividend
    );
  };

  const displayScrollElement = (element) => {
    element.classList.add("active");
  };

  const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
      if (elementInViewport(el, 1.15)) {
        displayScrollElement(el);
      }
    });
  };

  // Add scroll listener and initial check
  window.addEventListener("scroll", () => {
    handleScrollAnimation();
  });

  // Initial trigger for visible components on load
  handleScrollAnimation();
}

// --- 6. Hidden YouTube Music Player & Autoplay Handler ---
let ytPlayer = null;
let isMusicPlaying = false;

function initMusicPlayer() {
  const musicBtn = document.getElementById("btn-music-toggle");
  const openBtn = document.getElementById("btn-open-invitation");
  const overlay = document.getElementById("welcome-overlay");
  if (!musicBtn) return;

  // 1. Inject YouTube IFrame API script dynamically
  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  const firstScriptTag = document.getElementsByTagName("script")[0];
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

  // 2. Global callback for YouTube API
  window.onYouTubeIframeAPIReady = () => {
    ytPlayer = new YT.Player("youtube-player", {
      height: "0",
      width: "0",
      videoId: "DYcBV9OoAag",
      playerVars: {
        autoplay: 1,
        loop: 1,
        playlist: "DYcBV9OoAag",
        controls: 0,
        showinfo: 0,
        rel: 0,
        enablejsapi: 1,
        start: 60, // Start the background song at 01:00 (60 seconds)
        mute: 1 // Start muted to bypass browser autoplay policies
      },
      events: {
        onReady: (event) => {
          console.log("YouTube Player is ready.");
          // If the user already clicked "Open" before API was ready, play unmuted
          if (overlay && overlay.classList.contains("fade-out")) {
            event.target.unMute();
            event.target.playVideo();
            setMusicState(true);
          } else {
            // Otherwise, play muted in the background (waiting for click)
            event.target.mute();
            event.target.playVideo();
            setMusicState(true);
          }
        },
        onStateChange: (event) => {
          // If video starts playing, sync button state
          if (event.data === YT.PlayerState.PLAYING) {
            setMusicState(true);
          }
        }
      }
    });
  };

  // 3. User interaction unmute (autoplay bypass)
  const removeInteractionListeners = () => {
    const events = ["click", "touchend"];
    const targets = [window, document, document.querySelector(".invite-wrapper")];
    targets.forEach(target => {
      if (!target) return;
      events.forEach(evt => {
        target.removeEventListener(evt, unmuteOnInteraction);
      });
    });
  };

  const unmuteOnInteraction = () => {
    if (ytPlayer && typeof ytPlayer.unMute === "function") {
      ytPlayer.unMute();
      ytPlayer.playVideo(); // Ensure it's active
      setMusicState(true);
      console.log("Audio unmuted via user interaction.");
      removeInteractionListeners();
    }
  };

  // Bind interaction listeners on multiple levels for iOS compatibility
  const events = ["click", "touchend"];
  const targets = [window, document, document.querySelector(".invite-wrapper")];
  targets.forEach(target => {
    if (!target) return;
    events.forEach(evt => {
      target.addEventListener(evt, unmuteOnInteraction);
    });
  });

  // 4. Music toggle button click listener
  musicBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // Avoid triggering document click
    if (!ytPlayer || typeof ytPlayer.playVideo !== "function") return;

    // Remove interaction listeners since user has manually engaged
    removeInteractionListeners();

    if (isMusicPlaying) {
      if (ytPlayer.isMuted && ytPlayer.isMuted()) {
        // If it is playing but muted, unmute it instead of pausing
        ytPlayer.unMute();
        setMusicState(true);
      } else {
        // If it is playing audibly, pause it
        ytPlayer.pauseVideo();
        setMusicState(false);
      }
    } else {
      // If it is paused, unmute and play
      if (ytPlayer.unMute) ytPlayer.unMute();
      ytPlayer.playVideo();
      setMusicState(true);
    }
  });

  // 5. Welcome cover overlay "OPEN INVITATION" button listener
  if (openBtn && overlay) {
    openBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      console.log("Open Invitation clicked - fading welcome cover overlay");

      // Unmute and play the music out loud
      if (ytPlayer && typeof ytPlayer.unMute === "function") {
        ytPlayer.unMute();
        ytPlayer.playVideo();
        setMusicState(true);
      }

      // Add fade-out class to start the transition
      overlay.classList.add("fade-out");

      // Remove general body-level click/touchend listeners
      removeInteractionListeners();
    });
  }

  function setMusicState(playing) {
    isMusicPlaying = playing;
    if (playing) {
      musicBtn.classList.remove("paused");
      musicBtn.classList.add("playing");
      musicBtn.innerHTML = '<span class="music-icon">🎵</span>';
    } else {
      musicBtn.classList.remove("playing");
      musicBtn.classList.add("paused");
      musicBtn.innerHTML = '<span class="music-icon">🔇</span>';
    }
  }
}
