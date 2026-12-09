const startButton = document.getElementById("start-btn");
const typingArea = document.getElementById("typing-area");
const typingInput = document.getElementById("typing-input");

startButton.addEventListener("click", function () {
    typingArea.hidden = false;
    typingInput.focus();
    startButton.textContent = "Test Started";
});