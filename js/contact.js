
/* =================================
   MEDICARE CONNECT - CONTACT PAGE
================================= */

// Contact form elements
const contactForm = document.getElementById("contactForm");
const contactName = document.getElementById("contactName");
const contactEmail = document.getElementById("contactEmail");
const contactSubject = document.getElementById("contactSubject");
const contactMessage = document.getElementById("contactMessage");
const contactFeedback = document.getElementById("contactFeedback");

// Display validation errors
function showContactError(errorId, message) {
    const errorElement = document.getElementById(errorId);

    if (errorElement) {
        errorElement.textContent = message;
    }
}

// Clear validation errors
function clearContactErrors() {
    const errorIds = [
        "contactNameError",
        "contactEmailError",
        "contactSubjectError",
        "contactMessageError"
    ];

    errorIds.forEach(id => showContactError(id, ""));
}

// Validate contact form
function validateContactForm() {
    clearContactErrors();

    let isValid = true;

    const name = contactName.value.trim();
    const email = contactEmail.value.trim();
    const subject = contactSubject.value.trim();
    const message = contactMessage.value.trim();

    // Name validation
    if (name.length < 2) {
        showContactError(
            "contactNameError",
            "Veuillez saisir un nom valide (2 caractères minimum)."
        );
        isValid = false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        showContactError(
            "contactEmailError",
            "Veuillez saisir une adresse email valide."
        );
        isValid = false;
    }

    // Subject validation
    if (subject.length < 3) {
        showContactError(
            "contactSubjectError",
            "Veuillez saisir un sujet (3 caractères minimum)."
        );
        isValid = false;
    }

    // Message validation
    if (message.length < 10) {
        showContactError(
            "contactMessageError",
            "Votre message doit contenir au moins 10 caractères."
        );
        isValid = false;
    }

    return isValid;
}

// Display confirmation
function showContactFeedback(message, type) {
    contactFeedback.textContent = message;
    contactFeedback.className = `contact-feedback ${type}`;
    contactFeedback.hidden = false;
}

// Save contact message
function saveContactMessage(event) {
    event.preventDefault();

    contactFeedback.hidden = true;

    if (!validateContactForm()) {
        return;
    }

    const newMessage = {
        id: "MSG-" + Date.now(),
        name: contactName.value.trim(),
        email: contactEmail.value.trim(),
        subject: contactSubject.value.trim(),
        message: contactMessage.value.trim(),
        createdAt: new Date().toISOString()
    };

    const messages = getStoredData(STORAGE_KEYS.contacts);

    messages.push(newMessage);

    const saved = saveStoredData(STORAGE_KEYS.contacts, messages);

    if (!saved) {
        showContactFeedback(
            "Une erreur est survenue. Votre message n'a pas pu être enregistré.",
            "error"
        );
        return;
    }

    contactForm.reset();
    clearContactErrors();

    showContactFeedback(
        "Votre message a été enregistré avec succès ! (Démonstration locale : aucun email n'a été envoyé.)",
        "success"
    );
}

// Interactive FAQ
function initializeFAQ() {
    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach(question => {
        question.addEventListener("click", () => {
            const faqItem = question.closest(".faq-item");
            const answer = faqItem.querySelector(".faq-answer");

            const isExpanded =
                question.getAttribute("aria-expanded") === "true";

            // Close all other FAQ answers
            faqQuestions.forEach(otherQuestion => {
                const otherItem = otherQuestion.closest(".faq-item");
                const otherAnswer = otherItem.querySelector(".faq-answer");

                otherQuestion.setAttribute("aria-expanded", "false");
                otherAnswer.hidden = true;
                otherItem.classList.remove("active");
            });

            // Toggle the selected answer
            if (!isExpanded) {
                question.setAttribute("aria-expanded", "true");
                answer.hidden = false;
                faqItem.classList.add("active");
            }
        });
    });
}

// Initialize contact page
document.addEventListener("DOMContentLoaded", () => {

    if (contactForm) {
        contactForm.addEventListener("submit", saveContactMessage);
    }

    initializeFAQ();

});
