const startTimer = document.getElementById("startTimer");
const stopTimer = document.getElementById("stopTimer");
const restartTimer = document.getElementById("restartTimer");
const timeDisplay = document.getElementById("time");

let intervalId = null;

function updateDisplay(totalSeconds) {

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    timeDisplay.textContent =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function startUpdatingDisplay() {

    if (intervalId !== null) {
        return;
    }

    intervalId = setInterval(() => {

        chrome.storage.local.get(
            ["elapsedSeconds", "startTime", "isRunning"],
            (result) => {

                if (!result.isRunning) {
                    return;
                }

                const totalSeconds =
                    (result.elapsedSeconds || 0) +
                    Math.floor(
                        (Date.now() - result.startTime) / 1000
                    );

                updateDisplay(totalSeconds);
            }
        );

    }, 1000);
}

startTimer.addEventListener("click", () => {

    chrome.storage.local.get(
        ["elapsedSeconds", "isRunning"],
        (result) => {

            if (result.isRunning) {
                return;
            }

            chrome.storage.local.set({
                elapsedSeconds: result.elapsedSeconds || 0,
                startTime: Date.now(),
                isRunning: true
            });

            startUpdatingDisplay();
        }
    );

});

stopTimer.addEventListener("click", () => {

    chrome.storage.local.get(
        ["elapsedSeconds", "startTime", "isRunning"],
        (result) => {

            if (!result.isRunning) {
                return;
            }

            const sessionSeconds = Math.floor(
                (Date.now() - result.startTime) / 1000
            );

            chrome.storage.local.set({
                elapsedSeconds:
                    (result.elapsedSeconds || 0) +
                    sessionSeconds,
                isRunning: false
            });

            clearInterval(intervalId);
            intervalId = null;
        }
    );

});

restartTimer.addEventListener("click", () => {

    clearInterval(intervalId);
    intervalId = null;

    chrome.storage.local.set({
        elapsedSeconds: 0,
        startTime: null,
        isRunning: false
    });

    updateDisplay(0);
});

chrome.storage.local.get(
    ["elapsedSeconds", "startTime", "isRunning"],
    (result) => {

        const elapsed = result.elapsedSeconds || 0;

        if (result.isRunning) {

            const totalSeconds =
                elapsed +
                Math.floor(
                    (Date.now() - result.startTime) / 1000
                );

            updateDisplay(totalSeconds);

            startUpdatingDisplay();

        } else {

            updateDisplay(elapsed);

        }
    }
);