
/* =========================================
   MEDICARE CONNECT — APPOINTMENT BOOKING
========================================= */


/* ---------- 1. SELECT HTML ELEMENTS ---------- */

const appointmentForm = document.getElementById("appointmentForm");

const doctorSelect = document.getElementById("doctorSelect");
const appointmentDate = document.getElementById("appointmentDate");
const appointmentTime = document.getElementById("appointmentTime");

const lastNameInput = document.getElementById("lastName");
const firstNameInput = document.getElementById("firstName");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const reasonInput = document.getElementById("reason");

const bookingSummary = document.getElementById("bookingSummary");
const bookingConfirmation = document.getElementById("bookingConfirmation");


/* ---------- 2. DISPLAY ERROR MESSAGES ---------- */

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);

    if (errorElement) {
        errorElement.textContent = message;
    }
}


function clearErrors() {
    const errorIds = [
        "doctorError",
        "dateError",
        "timeError",
        "lastNameError",
        "firstNameError",
        "emailError",
        "phoneError"
    ];

    errorIds.forEach(id => showError(id, ""));
}


/* ---------- 3. POPULATE DOCTOR SELECT ---------- */

function populateDoctorSelect() {

    doctorSelect.innerHTML =
        '<option value="">Choisir un médecin</option>';

    doctors
        .filter(doctor => doctor.available)
        .forEach(doctor => {

            const option = document.createElement("option");

            option.value = doctor.id;
            option.textContent =
                `${doctor.name} — ${doctor.specialty} (${doctor.price} DT)`;

            doctorSelect.appendChild(option);
        });

}


/* ---------- 4. SET MINIMUM BOOKING DATE ---------- */

function setMinimumDate() {

    const today = getTodayDate();

    appointmentDate.min = today;
    appointmentDate.value = today;

}


/* ---------- 5. GET SELECTED DOCTOR ---------- */

function getSelectedDoctor() {

    return getDoctorById(doctorSelect.value);

}


/* ---------- 6. CHECK IF A SLOT IS RESERVED ---------- */

function isSlotReserved(doctorId, date, time) {

    const appointments = getStoredData(STORAGE_KEYS.appointments);

    return appointments.some(appointment => {

        return (
            appointment.doctorId === doctorId &&
            appointment.date === date &&
            appointment.time === time &&
            appointment.status !== "cancelled"
        );

    });

}


/* ---------- 7. GENERATE AVAILABLE TIME SLOTS ---------- */



function updateAvailableTimes() {

    const doctor = getSelectedDoctor();
    const selectedDate = appointmentDate.value;

    // Reset the time selector
    appointmentTime.innerHTML =
        '<option value="">Choisir un horaire</option>';

    appointmentTime.disabled = true;

    if (!doctor || !selectedDate) {
        updateBookingSummary();
        return;
    }

    if (!doctor.available) {
        appointmentTime.innerHTML =
            '<option value="">Médecin indisponible</option>';

        updateBookingSummary();
        return;
    }

    // Check that the selected date is not in the past
    if (selectedDate < getTodayDate()) {
        showError("dateError", "Veuillez choisir une date valide.");
        updateBookingSummary();
        return;
    }

    const now = new Date();
    const isToday = selectedDate === getTodayDate();

    // Get the doctor's available time slots
    let availableSlots = doctor.slots.filter(time => {

        if (!isToday) return true;

        const [hours, minutes] = time.split(":").map(Number);

        const slotDate = new Date();
        slotDate.setHours(hours, minutes, 0, 0);

        return slotDate > now;
    });

    // Remove already reserved slots
    availableSlots = availableSlots.filter(time =>
        !isSlotReserved(doctor.id, selectedDate, time)
    );

    // No available slots
    if (availableSlots.length === 0) {

        appointmentTime.innerHTML =
            '<option value="">Aucun horaire disponible</option>';

        appointmentTime.disabled = true;

        updateBookingSummary();
        return;
    }

    // Add available options
    availableSlots.forEach(time => {

        const option = document.createElement("option");

        option.value = time;
        option.textContent = time;

        appointmentTime.appendChild(option);

    });

    // IMPORTANT: Enable the selector!
    appointmentTime.disabled = false;

    updateBookingSummary();
}



/* ---------- 8. DISPLAY BOOKING SUMMARY ---------- */

function updateBookingSummary() {

    if (!bookingSummary) return;

    const doctor = getSelectedDoctor();
    const date = appointmentDate.value;
    const time = appointmentTime.value;

    if (!doctor) {

        bookingSummary.innerHTML =
            "<p>Veuillez sélectionner un médecin.</p>";

        return;
    }

    bookingSummary.innerHTML = `
        <h3>Récapitulatif du rendez-vous</h3>

        <p><strong>Médecin :</strong> ${doctor.name}</p>

        <p><strong>Spécialité :</strong> ${doctor.specialty}</p>

        <p><strong>Ville :</strong> ${doctor.city}</p>

        <p><strong>Date :</strong>
            ${date ? formatDate(date) : "Non sélectionnée"}
        </p>

        <p><strong>Heure :</strong>
            ${time || "Non sélectionnée"}
        </p>

        <p><strong>Tarif :</strong> ${doctor.price} DT</p>
    `;

}


/* ---------- 9. VALIDATE FORM ---------- */

function validateAppointmentForm() {

    clearErrors();

    let isValid = true;

    const doctor = getSelectedDoctor();

    const date = appointmentDate.value;
    const time = appointmentTime.value;

    const lastName = lastNameInput.value.trim();
    const firstName = firstNameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();

    if (!doctor) {
        showError("doctorError", "Veuillez choisir un médecin.");
        isValid = false;
    }

    if (!date || date < getTodayDate()) {
        showError("dateError", "Veuillez choisir une date valide.");
        isValid = false;
    }

    if (!time) {
        showError("timeError", "Veuillez choisir un horaire.");
        isValid = false;
    }

    if (time && doctor && date &&
        isSlotReserved(doctor.id, date, time)) {

        showError("timeError", "Cet horaire vient d'être réservé. Choisissez-en un autre.");
        isValid = false;
    }

    if (lastName.length < 2) {
        showError("lastNameError", "Le nom doit contenir au moins 2 caractères.");
        isValid = false;
    }

    if (firstName.length < 2) {
        showError("firstNameError", "Le prénom doit contenir au moins 2 caractères.");
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showError("emailError", "Veuillez saisir une adresse email valide.");
        isValid = false;
    }

    const phonePattern = /^[0-9+\s().-]{8,20}$/;

    if (!phonePattern.test(phone)) {
        showError("phoneError", "Veuillez saisir un numéro de téléphone valide.");
        isValid = false;
    }

    return isValid;

}


/* ---------- 10. GENERATE BOOKING REFERENCE ---------- */

function generateBookingReference() {

    return "MC-" +
        Date.now().toString().slice(-8) +
        "-" +
        Math.floor(Math.random() * 90 + 10);

}


/* ---------- 11. SAVE APPOINTMENT ---------- */

function saveAppointment(event) {

    event.preventDefault();

    if (!validateAppointmentForm()) {
        return;
    }

    const doctor = getSelectedDoctor();

    const appointments = getStoredData(STORAGE_KEYS.appointments);

    const reference = generateBookingReference();

    const appointment = {

        id: reference,
        reference: reference,

        doctorId: doctor.id,
        doctorName: doctor.name,
        specialty: doctor.specialty,

        date: appointmentDate.value,
        time: appointmentTime.value,

        lastName: lastNameInput.value.trim(),
        firstName: firstNameInput.value.trim(),

        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),

        reason: reasonInput.value.trim(),

        price: doctor.price,

        status: "confirmed",

        createdAt: new Date().toISOString()

    };

    appointments.push(appointment);

    const saved = saveStoredData(
        STORAGE_KEYS.appointments,
        appointments
    );

    if (!saved) {

        alert("Impossible d'enregistrer le rendez-vous. Vérifiez le stockage de votre navigateur.");
        return;

    }

    displayBookingConfirmation(appointment);

    appointmentForm.reset();

    setMinimumDate();

    populateDoctorSelect();

    updateAvailableTimes();

}


/* ---------- 12. DISPLAY CONFIRMATION ---------- */

function displayBookingConfirmation(appointment) {

    bookingConfirmation.hidden = false;

    bookingConfirmation.innerHTML = `
        <div class="confirmation-content">

            <h2>Rendez-vous confirmé !</h2>

            <p>Votre réservation a été enregistrée localement.</p>

            <p>
                <strong>Référence :</strong>
                ${appointment.reference}
            </p>

            <p>
                <strong>Médecin :</strong>
                ${appointment.doctorName}
            </p>

            <p>
                <strong>Date :</strong>
                ${formatDate(appointment.date)}
            </p>

            <p>
                <strong>Heure :</strong>
                ${appointment.time}
            </p>

            <p>
                <strong>Tarif :</strong>
                ${appointment.price} DT
            </p>

            <p>
                <strong>Patient :</strong>
                ${appointment.firstName} ${appointment.lastName}
            </p>

            <a href="mes-rendez-vous.html" class="btn btn-primary">
                Voir mes rendez-vous
            </a>

        </div>
    `;

    bookingConfirmation.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* ---------- 13. READ URL PARAMETERS ---------- */

function applyDoctorFromURL() {

    const params = new URLSearchParams(window.location.search);

    const doctorId = params.get("doctor");

    if (doctorId && getDoctorById(doctorId)) {

        doctorSelect.value = doctorId;

        updateAvailableTimes();

    }

}


/* ---------- 14. INITIALIZE BOOKING PAGE ---------- */

document.addEventListener("DOMContentLoaded", () => {

    if (!appointmentForm) return;

    populateDoctorSelect();

    setMinimumDate();

    applyDoctorFromURL();

    updateAvailableTimes();

    doctorSelect.addEventListener("change", () => {

        clearErrors();

        updateAvailableTimes();

    });

    appointmentDate.addEventListener("change", () => {

        showError("dateError", "");

        updateAvailableTimes();

    });

    appointmentTime.addEventListener("change", updateBookingSummary);

    appointmentForm.addEventListener("submit", saveAppointment);

});
