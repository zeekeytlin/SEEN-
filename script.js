
const screens = document.querySelectorAll(".screen");

function openScreen(screenId) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    const selectedScreen = document.getElementById(screenId);

    if (selectedScreen) {
        selectedScreen.classList.add("active");
    }

    const phoneContent = document.querySelector(".phone-content");

    if (phoneContent) {
        phoneContent.scrollTop = 0;
    }
}

// INTERACTIVE RESPONSE CHOICES

const responses = {
    support: {
        title: "Supporting your friend matters.",
        text: "Aimee could remind AJ that her creativity and worth are not determined by the number of likes she receives or how closely she fits conventional beauty standards.",
        reflection: "Sometimes, resistance begins with making sure someone knows they are not alone."
    },

    speak: {
        title: "Speaking up challenges the standard.",
        text: "Calling out colorism and appearance-based comparisons can help make harmful attitudes visible instead of allowing them to pass as harmless opinions.",
        reflection: "Digital platforms can also become spaces for challenging the ideas that shape visibility."
    },

    report: {
        title: "Reporting can be part of the response.",
        text: "Platform reporting tools can help flag discriminatory or abusive comments. However, reporting alone cannot remove the deeper beauty standards behind them.",
        reflection: "Online safety requires both platform accountability and changes in the way people treat one another."
    }
};

function chooseResponse(choice) {
    const response = responses[choice];

    if (!response) return;

    document.getElementById("outcome-title").textContent = response.title;
    document.getElementById("outcome-text").textContent = response.text;
    document.getElementById("outcome-reflection").textContent = response.reflection;

    const outcome = document.getElementById("response-outcome");

    outcome.hidden = false;

    outcome.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}

// RESTART EXPERIENCE

function restartExperience() {
    const outcome = document.getElementById("response-outcome");

    if (outcome) {
        outcome.hidden = true;
    }

    openScreen("lock-screen");
}

// PHONE CLOCK

function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
    });

    const clock = document.getElementById("clock");
    const lockTime = document.getElementById("lock-time");

    if (clock) clock.textContent = time;
    if (lockTime) lockTime.textContent = time;
}

updateClock();
setInterval(updateClock, 30000);
