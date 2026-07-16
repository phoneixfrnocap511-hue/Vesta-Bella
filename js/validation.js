/**
 * Vesta Bella Restaurant - Form Validations
 * Validates Reservation and Registration forms with user-friendly error messages.
 * Handles the signature canvas signature recording.
 */

document.addEventListener("DOMContentLoaded", () => {
    initFormTabs();
    initReservationValidation();
    initRegistrationValidation();
    initSignatureCanvas();
});

/**
 * Tab switching between Reservation and Registration panels
 */
function initFormTabs() {
    const tabBtns = document.querySelectorAll(".form-tab-btn");
    const panels = document.querySelectorAll(".form-panel");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const target = btn.getAttribute("data-tab");
            
            // Remove active classes
            tabBtns.forEach(b => b.classList.remove("active"));
            panels.forEach(p => p.classList.remove("active"));

            // Add active class to current elements
            btn.classList.add("active");
            document.getElementById(target).classList.add("active");
        });
    });
}

/**
 * Reservation Form Validation Rules & Submission
 */
function initReservationValidation() {
    const form = document.getElementById("reservationForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        let isValid = true;
        
        // Fields to validate
        const name = document.getElementById("resName");
        const email = document.getElementById("resEmail");
        const phone = document.getElementById("resPhone");
        const date = document.getElementById("resDate");
        const time = document.getElementById("resTime");
        const guests = document.getElementById("resGuests");
        
        // 1. Name validation
        if (name.value.trim() === "") {
            showError("resName", "Name is required.");
            isValid = false;
        } else {
            hideError("resName");
        }

        // 2. Email validation
        if (email.value.trim() === "") {
            showError("resEmail", "Email is required.");
            isValid = false;
        } else if (!isValidEmail(email.value)) {
            showError("resEmail", "Please enter a valid email address.");
            isValid = false;
        } else {
            hideError("resEmail");
        }

        // 3. Phone validation
        if (phone.value.trim() === "") {
            showError("resPhone", "Phone number is required.");
            isValid = false;
        } else if (!isValidPhone(phone.value)) {
            showError("resPhone", "Please enter a valid 10-digit phone number.");
            isValid = false;
        } else {
            hideError("resPhone");
        }

        // 4. Date validation
        if (date.value.trim() === "") {
            showError("resDate", "Please select a date.");
            isValid = false;
        } else {
            hideError("resDate");
        }

        // 5. Time validation
        if (time.value.trim() === "") {
            showError("resTime", "Please select a dining time.");
            isValid = false;
        } else {
            hideError("resTime");
        }

        // 6. Guests validation
        if (guests.value === "" || parseInt(guests.value) < 1 || parseInt(guests.value) > 20) {
            showError("resGuests", "Number of guests must be between 1 and 20.");
            isValid = false;
        } else {
            hideError("resGuests");
        }

        // 7. Digital Signature validation (optional but nice)
        const canvas = document.getElementById("signatureCanvas");
        if (canvas && isCanvasBlank(canvas)) {
            showError("signatureCanvas", "Please sign to confirm your reservation request.");
            isValid = false;
        } else {
            hideError("signatureCanvas");
        }

        if (isValid) {
            alert("Success! Your reservation has been submitted. We will contact you shortly to confirm.");
            form.reset();
            clearCanvas();
        }
    });
}

/**
 * Registration Form Validation Rules & Submission
 */
function initRegistrationValidation() {
    const form = document.getElementById("registrationForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        let isValid = true;

        const fullName = document.getElementById("regFullName");
        const username = document.getElementById("regUsername");
        const email = document.getElementById("regEmail");
        const password = document.getElementById("regPassword");
        const confirmPassword = document.getElementById("regConfirmPassword");
        const gender = document.getElementById("regGender");
        const dob = document.getElementById("regDOB");
        const phone = document.getElementById("regPhone");
        const country = document.getElementById("regCountry");
        const acceptTerms = document.getElementById("regTerms");

        // 1. Full Name
        if (fullName.value.trim() === "") {
            showError("regFullName", "Full name is required.");
            isValid = false;
        } else {
            hideError("regFullName");
        }

        // 2. Username
        if (username.value.trim().length < 5) {
            showError("regUsername", "Username must be at least 5 characters long.");
            isValid = false;
        } else {
            hideError("regUsername");
        }

        // 3. Email
        if (email.value.trim() === "") {
            showError("regEmail", "Email is required.");
            isValid = false;
        } else if (!isValidEmail(email.value)) {
            showError("regEmail", "Please enter a valid email address.");
            isValid = false;
        } else {
            hideError("regEmail");
        }

        // 4. Password Strength Check
        const pwdVal = password.value;
        if (pwdVal.length < 8) {
            showError("regPassword", "Password must be at least 8 characters long.");
            isValid = false;
        } else if (!/[A-Z]/.test(pwdVal) || !/[a-z]/.test(pwdVal) || !/[0-9]/.test(pwdVal) || !/[^A-Za-z0-9]/.test(pwdVal)) {
            showError("regPassword", "Password must contain uppercase, lowercase, numbers, and special characters.");
            isValid = false;
        } else {
            hideError("regPassword");
        }

        // 5. Confirm Password
        if (confirmPassword.value === "") {
            showError("regConfirmPassword", "Please confirm your password.");
            isValid = false;
        } else if (confirmPassword.value !== password.value) {
            showError("regConfirmPassword", "Passwords do not match.");
            isValid = false;
        } else {
            hideError("regConfirmPassword");
        }

        // 6. Gender
        if (gender.value === "") {
            showError("regGender", "Please select your gender.");
            isValid = false;
        } else {
            hideError("regGender");
        }

        // 7. Date of Birth
        if (dob.value === "") {
            showError("regDOB", "Please enter your date of birth.");
            isValid = false;
        } else {
            hideError("regDOB");
        }

        // 8. Phone Number
        if (phone.value.trim() === "") {
            showError("regPhone", "Phone number is required.");
            isValid = false;
        } else if (!isValidPhone(phone.value)) {
            showError("regPhone", "Please enter a valid 10-digit phone number.");
            isValid = false;
        } else {
            hideError("regPhone");
        }

        // 9. Country
        if (country.value === "") {
            showError("regCountry", "Please select your country.");
            isValid = false;
        } else {
            hideError("regCountry");
        }

        // 10. Terms and Conditions Checkbox
        if (!acceptTerms.checked) {
            showError("regTerms", "You must accept the terms & conditions.");
            isValid = false;
        } else {
            hideError("regTerms");
        }

        if (isValid) {
            alert("Congratulations! Registration complete. Welcome to the Vesta Bella Loyalty Program.");
            form.reset();
        }
    });
}

/**
 * Validation Helpers
 */
function isValidEmail(email) {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(email);
}

function isValidPhone(phone) {
    // Matches standard 10 digit phone number (can have spaces or dashes)
    const re = /^\d{10}$/;
    return re.test(phone.replace(/[-\s()]/g, ""));
}

function showError(inputId, message) {
    const input = document.getElementById(inputId);
    if (input) {
        let errorSpan = input.parentElement.querySelector(".error-msg");
        if (!errorSpan) {
            // Find in immediate container (like for terms checkbox)
            errorSpan = input.closest(".form-group").querySelector(".error-msg");
        }
        if (errorSpan) {
            errorSpan.textContent = message;
            errorSpan.style.display = "block";
            input.style.borderColor = "var(--error-color)";
        }
    }
}

function hideError(inputId) {
    const input = document.getElementById(inputId);
    if (input) {
        let errorSpan = input.parentElement.querySelector(".error-msg");
        if (!errorSpan) {
            errorSpan = input.closest(".form-group").querySelector(".error-msg");
        }
        if (errorSpan) {
            errorSpan.style.display = "none";
            input.style.borderColor = "#dfd8d0";
        }
    }
}

/**
 * Signature Canvas Drawing Logic
 */
let isDrawing = false;
let sigCtx = null;
let sigCanvas = null;

function initSignatureCanvas() {
    sigCanvas = document.getElementById("signatureCanvas");
    if (!sigCanvas) return;

    sigCtx = sigCanvas.getContext("2d");
    sigCtx.strokeStyle = "#8B0000"; // burgundy ink
    sigCtx.lineWidth = 2.5;
    sigCtx.lineCap = "round";

    // Mouse drawing events
    sigCanvas.addEventListener("mousedown", startDrawing);
    sigCanvas.addEventListener("mousemove", draw);
    sigCanvas.addEventListener("mouseup", stopDrawing);
    sigCanvas.addEventListener("mouseleave", stopDrawing);

    // Touch events for mobile screens
    sigCanvas.addEventListener("touchstart", (e) => {
        const touch = e.touches[0];
        const mouseEvent = new MouseEvent("mousedown", {
            clientX: touch.clientX,
            clientY: touch.clientY
        });
        sigCanvas.dispatchEvent(mouseEvent);
    });
    sigCanvas.addEventListener("touchmove", (e) => {
        const touch = e.touches[0];
        const rect = sigCanvas.getBoundingClientRect();
        const mouseEvent = new MouseEvent("mousemove", {
            clientX: touch.clientX,
            clientY: touch.clientY
        });
        sigCanvas.dispatchEvent(mouseEvent);
        e.preventDefault(); // prevent scrolling while signing
    }, { passive: false });
    sigCanvas.addEventListener("touchend", () => {
        const mouseEvent = new MouseEvent("mouseup", {});
        sigCanvas.dispatchEvent(mouseEvent);
    });

    // Clear signature button
    const clearBtn = document.getElementById("clearSignature");
    if (clearBtn) {
        clearBtn.addEventListener("click", (e) => {
            e.preventDefault();
            clearCanvas();
        });
    }
}

function startDrawing(e) {
    isDrawing = true;
    const rect = sigCanvas.getBoundingClientRect();
    sigCtx.beginPath();
    // Support CSS scaling (bounding client rect size might differ from canvas.width attribute)
    const scaleX = sigCanvas.width / rect.width;
    const scaleY = sigCanvas.height / rect.height;
    sigCtx.moveTo((e.clientX - rect.left) * scaleX, (e.clientY - rect.top) * scaleY);
}

function draw(e) {
    if (!isDrawing) return;
    const rect = sigCanvas.getBoundingClientRect();
    const scaleX = sigCanvas.width / rect.width;
    const scaleY = sigCanvas.height / rect.height;
    sigCtx.lineTo((e.clientX - rect.left) * scaleX, (e.clientY - rect.top) * scaleY);
    sigCtx.stroke();
}

function stopDrawing() {
    isDrawing = false;
}

function clearCanvas() {
    if (sigCanvas && sigCtx) {
        sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
        hideError("signatureCanvas");
    }
}

function isCanvasBlank(canvas) {
    const blank = document.createElement('canvas');
    blank.width = canvas.width;
    blank.height = canvas.height;
    return canvas.toDataURL() === blank.toDataURL();
}
