let timeLeft = 5;
let timerInterval;

function startCountdown() {
	const countdownDisplay = document.getElementById('countdown'); // Assume you have an HTML element with this ID

	timerInterval = setInterval(() => {
		if (timeLeft > 0) {
			countdownDisplay.textContent = timeLeft;
			timeLeft--;
		} else {
			clearInterval(timerInterval);
			countdownDisplay.textContent = '0';
		}
	}, 1000); // Update every 1000 milliseconds (1 second)
}

// Call the function to start the countdown
startCountdown();
