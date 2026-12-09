
// InstaWorld - Main application

const InstaWorld = {
  name: "InstaWorld",
  version: "1.0.0",

  init() {
    console.log("Welcome to InstaWorld!");

    // Connect Telegram Mini App
    if (window.Telegram && window.Telegram.WebApp) {
      const telegram = window.Telegram.WebApp;
      telegram.ready();
      telegram.expand();
      console.log("Telegram Mini App connected.");
    }
  },

  like(button) {
    const liked = button.dataset.liked === "true";

    button.dataset.liked = String(!liked);
    button.textContent = liked ? "♡" : "♥";
    button.style.color = liked ? "white" : "#f43f5e";
  },

  comment() {
    alert("Comments are coming soon!");
  },

  share() {
    if (navigator.share) {
      navigator.share({
        title: "InstaWorld",
        text: "Join me on InstaWorld!"
      }).catch(() => {});
    } else {
      alert("Welcome to InstaWorld!");
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  InstaWorld.init();
});

// Make features available to the website
window.InstaWorld = InstaWorld;
