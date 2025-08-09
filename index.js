let startTime = 90;

function updateTimer() {
    let minutes = Math.floor(startTime / 60);
    let seconds = startTime % 60;

    // Формат з провідними нулями
    let formattedTime =
        String(minutes).padStart(2, '0') + ':' +
        String(seconds).padStart(2, '0');

    document.getElementById('timer').textContent = formattedTime;

    if (startTime > 0) {
        startTime--;
    } else {
        clearInterval(timerInterval);
    }
}

updateTimer();
let timerInterval = setInterval(updateTimer, 1000);