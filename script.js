let modeButton = document.querySelector("#mode-button");
let pageBody = document.querySelector("body");

function toggleMode() {
	pageBody.classList.toggle("dark-mode");

	if (pageBody.classList.contains("dark-mode")) {
		modeButton.textContent = "Light Mode";
	} else {
		modeButton.textContent = "Dark Mode";
	}
}

modeButton.addEventListener("click", toggleMode);