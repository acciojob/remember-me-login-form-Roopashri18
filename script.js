//your JS code here. If required.
// Create the heading
const heading = document.createElement("h1");
heading.textContent = "Login Form";
document.body.appendChild(heading);

// Create form
const form = document.createElement("form");

// Username input
const username = document.createElement("input");
username.type = "text";
username.placeholder = "Username";
username.id = "username";
form.appendChild(username);

form.appendChild(document.createElement("br"));
form.appendChild(document.createElement("br"));

// Password input
const password = document.createElement("input");
password.type = "password";
password.placeholder = "Password";
password.id = "password";
form.appendChild(password);

form.appendChild(document.createElement("br"));
form.appendChild(document.createElement("br"));

// Remember Me checkbox
const checkbox = document.createElement("input");
checkbox.type = "checkbox";
checkbox.id = "checkbox";

const label = document.createElement("label");
label.htmlFor = "checkbox";
label.textContent = "Remember me.";

form.appendChild(checkbox);
form.appendChild(label);

form.appendChild(document.createElement("br"));
form.appendChild(document.createElement("br"));

// Submit button
const submit = document.createElement("input");
submit.type = "submit";
submit.id = "submit";
submit.value = "Submit";

form.appendChild(submit);

document.body.appendChild(form);

// Existing user button
const existing = document.createElement("button");
existing.id = "existing";
existing.textContent = "Login as existing user";
existing.style.display = "none";

document.body.appendChild(existing);

// Check localStorage when page loads
const savedUsername = localStorage.getItem("username");
const savedPassword = localStorage.getItem("password");

if (savedUsername && savedPassword) {
    existing.style.display = "block";
}

// Form submission
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const enteredUsername = username.value;
    const enteredPassword = password.value;

    alert("Logged in as " + enteredUsername);

    if (checkbox.checked) {
        localStorage.setItem("username", enteredUsername);
        localStorage.setItem("password", enteredPassword);

        existing.style.display = "block";
    } else {
        localStorage.removeItem("username");
        localStorage.removeItem("password");

        existing.style.display = "none";
    }
});

// Existing user login
existing.addEventListener("click", function() {
    const savedUsername = localStorage.getItem("username");

    alert("Logged in as " + savedUsername);
});