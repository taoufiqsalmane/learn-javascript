const welcomeEl = document.getElementById("welcome-el")

// Give the function a parameter, greeting, that replaces "Welcome back"
function greetUser(welcoming) {
    welcomeEl.textContent = welcoming + ", Per Harald Borgen 👋"    
}

greetUser("Hello")