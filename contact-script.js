// Email validation regex pattern
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Get form elements
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');
const submitBtn = contactForm.querySelector('.submit-btn');
const successMessage = document.getElementById('successMessage');

// Validation icons
const emailValid = document.getElementById('emailValid');
const emailInvalid = document.getElementById('emailInvalid');

// Error message elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const subjectError = document.getElementById('subjectError');
const messageError = document.getElementById('messageError');

// Character counter
const charCount = document.getElementById('charCount');
const maxChars = 500;

// Real-time email validation
emailInput.addEventListener('input', function() {
    const email = this.value.trim();
    
    if (email === '') {
        emailValid.style.display = 'none';
        emailInvalid.style.display = 'none';
        emailError.style.display = 'none';
        this.style.borderColor = '#e0e0e0';
    } else if (validateEmail(email)) {
        emailValid.style.display = 'block';
        emailInvalid.style.display = 'none';
        emailError.style.display = 'none';
        this.style.borderColor = '#4caf50';
    } else {
        emailValid.style.display = 'none';
        emailInvalid.style.display = 'block';
        emailError.textContent = 'Please enter a valid email address';
        emailError.style.display = 'block';
        this.style.borderColor = '#f44336';
    }
});

// Character counter for message
messageInput.addEventListener('input', function() {
    const length = this.value.length;
    charCount.textContent = length;
    
    if (length > maxChars) {
        charCount.style.color = '#f44336';
        messageError.textContent = `Message exceeds ${maxChars} characters`;
        messageError.style.display = 'block';
    } else {
        charCount.style.color = '#999';
        messageError.style.display = 'none';
    }
});

// Email validation function
function validateEmail(email) {
    return emailRegex.test(email);
}

// Validate name
function validateName(name) {
    return name.trim().length >= 2;
}

// Validate subject
function validateSubject(subject) {
    return subject.trim().length >= 3;
}

// Validate message
function validateMessage(message) {
    return message.trim().length >= 10 && message.trim().length <= maxChars;
}

// Clear all error messages
function clearErrors() {
    nameError.style.display = 'none';
    emailError.style.display = 'none';
    subjectError.style.display = 'none';
    messageError.style.display = 'none';
}

// Show error message
function showError(element, message) {
    element.textContent = message;
    element.style.display = 'block';
}

// Form submission handler
contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Clear previous errors
    clearErrors();
    
    // Get form values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();
    
    let isValid = true;
    
    // Validate name
    if (!validateName(name)) {
        showError(nameError, 'Name must be at least 2 characters long');
        nameInput.style.borderColor = '#f44336';
        isValid = false;
    } else {
        nameInput.style.borderColor = '#4caf50';
    }
    
    // Validate email
    if (!validateEmail(email)) {
        showError(emailError, 'Please enter a valid email address');
        emailInput.style.borderColor = '#f44336';
        isValid = false;
    } else {
        emailInput.style.borderColor = '#4caf50';
    }
    
    // Validate subject
    if (!validateSubject(subject)) {
        showError(subjectError, 'Subject must be at least 3 characters long');
        subjectInput.style.borderColor = '#f44336';
        isValid = false;
    } else {
        subjectInput.style.borderColor = '#4caf50';
    }
    
    // Validate message
    if (!validateMessage(message)) {
        if (message.length < 10) {
            showError(messageError, 'Message must be at least 10 characters long');
        } else {
            showError(messageError, `Message must not exceed ${maxChars} characters`);
        }
        messageInput.style.borderColor = '#f44336';
        isValid = false;
    } else {
        messageInput.style.borderColor = '#4caf50';
    }
    
    // If form is valid: form is DEACTIVATED — no message is sent anywhere.
    // The submission backend (and its API key) has been removed because this
    // portfolio is no longer in use. The structure below is kept intact so the
    // form can be re-wired to a backend later if needed.
    if (isValid) {
        // This contact form is no longer active. Notify the user instead of sending.
        alert('This contact form is currently inactive and messages are not being sent.');

        /*
        // ── Submission disabled ──────────────────────────────────────────────
        // To reactivate, plug in your own form backend below (e.g. Web3Forms,
        // Formspree, or your own server) and add the access key/endpoint there.
        //
        // submitBtn.classList.add('loading');
        // submitBtn.disabled = true;
        //
        // const formData = new FormData();
        // formData.append('name', name);
        // formData.append('email', email);
        // formData.append('subject', subject);
        // formData.append('message', message);
        //
        // const response = await fetch('YOUR_FORM_ENDPOINT', {
        //     method: 'POST',
        //     body: formData
        // });
        // const result = await response.json();
        // ... handle success / error ...
        // ─────────────────────────────────────────────────────────────────────
        */
    }
});

// Add input event listeners to clear error styling when user starts typing
[nameInput, emailInput, subjectInput, messageInput].forEach(input => {
    input.addEventListener('input', function() {
        if (this.value.trim() !== '') {
            const errorId = this.id + 'Error';
            const errorElement = document.getElementById(errorId);
            if (errorElement) {
                errorElement.style.display = 'none';
            }
        }
    });
});

// Prevent form submission on Enter key in input fields (except textarea)
[nameInput, emailInput, subjectInput].forEach(input => {
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
        }
    });
});
