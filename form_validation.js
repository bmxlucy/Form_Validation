
// Get references to error message elements
const nameError = document.getElementById('usernameError');
const phoneError = document.getElementById('phoneError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const submitError = document.getElementById('submitError');


// Validate name
function validateName() {
    let name = document.getElementById('username').value;

    if (name.length == 0) {
        nameError.innerHTML = 'Name is required';
        return false;
    }
    if(!name.match(/^[A-Za-z]*\s{1}[A-Za-z]*$/)) {
        nameError.innerHTML = 'Please enter full name';
        return false;
    }
    nameError.innerHTML = '✅';
    return true;
}


// Validate phone number
function validatePhone() {
    let phone = document.getElementById('phone').value;
    if (phone.length == 0) {
        phoneError.innerHTML = 'Phone number is required';
    }
    if (phone.length !== 10) {
        phoneError.innerHTML = 'Phone number should be 10 digits';
        return false;
    }
    if(!phone.match(/^[0-9]{10}$/)) {
        phoneError.innerHTML = 'Only digits are allowed';
        return false;
    }
    phoneError.innerHTML = '✅';
    return true;
}


// Validate email
function validateEmail() {
    let email = document.getElementById('email').value;

    if (email.length == 0) {
        emailError.innerHTML = 'Email is required';
        return false;
    }
    if(!email.match(/^[A-Za-z\._\-[0-9]*[@][A-Za-z]*[\.][a-z]{2,4}$/)) {
        emailError.innerHTML = 'Invalid email format';
        return false;
    }
    emailError.innerHTML = '✅';
    return true;
}


// Validate message
function validateMessage() {
    let message = document.getElementById('message').value;
    let required = 30;
    let left = required - message.length;
    if (left > 0) {
        messageError.innerHTML = left + ' more characters required';
        return false;
    }
    messageError.innerHTML = '✅';
    return true;
}


// Final validation before form submission
function validateForm() {
    if (!validateName() || !validatePhone() || !validateEmail() || !validateMessage()) {
        submitError.innerHTML = 'Please fix errors to submit';
        return false;
    }
}