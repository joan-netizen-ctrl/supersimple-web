document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    let isValid = true;
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');

    // Simple validation
    if (name.value.trim() === "") {
        document.getElementById('nameError').innerText = "Name is required";
        isValid = false;
    } else {
        document.getElementById('nameError').innerText = "";
    }

    if (!email.value.includes('@')) {
        document.getElementById('emailError').innerText = "Enter a valid email";
        isValid = false;
    } else {
        document.getElementById('emailError').innerText = "";
    }

    if (message.value.trim().length < 10) {
        document.getElementById('messageError').innerText = "Message must be at least 10 characters";
        isValid = false;
    } else {
        document.getElementById('messageError').innerText = "";
    }

    if (isValid) {
        alert("Success! Your message has been sent.");
        this.reset();
    }
});