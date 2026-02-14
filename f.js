function checkIdentity() {
    const input = document.getElementById('nameInput').value.trim();
    const message = document.getElementById('message');
    
    // List of allowed names
    const allowedNames = ["Adarsh Chaudhary","Adarsh","satyendra", "Satyendra Gupta", "Sattu", "Addu"];
    
    // Check if the typed name exists in our list (case-insensitive)
    const isFound = allowedNames.some(name => name.toLowerCase() === input.toLowerCase());

    if (isFound) {
        message.innerText = "Welcome!";
        message.className = "welcome";
    } else if (input === "") {
        message.innerText = "Please enter a name.";
        message.style.color = "white";
    } else {
        message.innerText = "You are a GAY";
        message.className = "denied";
    }
}