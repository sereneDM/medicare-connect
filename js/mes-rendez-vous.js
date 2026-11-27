
/* =========================================
   MEDICARE CONNECT
   MY APPOINTMENTS MANAGEMENT
========================================= */


/* ---------- 1. SELECT HTML ELEMENTS ---------- */

const appointmentsList = document.getElementById("appointmentsList");

const emptyAppointments = document.getElementById("emptyAppointments");

const statusFilter = document.getElementById("statusFilter");

const dateFilter = document.getElementById("dateFilter");

const resetAppointmentFilters =
    document.getElementById("resetAppointmentFilters");

const totalAppointments =
    document.getElementById("totalAppointments");

const upcomingAppointments =
    document.getElementById("upcomingAppointments");

const completedAppointments =
    document.getElementById("completedAppointments");

const cancelledAppointments =
    document.getElementById("cancelledAppointments");


/* ---------- 2. GET APPOINTMENTS ---------- */

function getAppointments() {

    return getStoredData(STORAGE_KEYS.appointments);

}


/* ---------- 3. DETERMINE APPOINTMENT STATUS ---------- */

function getAppointmentStatus(appointment) {

    // Cancelled appointments
    if (appointment.status === "cancelled") {
        return "cancelled";
    }

    // Compare appointment date and time with current date
    const appointmentDateTime = new Date(
        `${appointment.date}T${appointment.time}:00`
    );

    const currentDateTime = new Date();

    if (appointmentDateTime < currentDateTime) {
        return "completed";
    }

    return "upcoming";

}


/* ---------- 4. UPDATE STATISTICS ---------- */

function updateAppointmentStatistics() {

    const appointments = getAppointments();

    const upcoming = appointments.filter(appointment =>
        getAppointmentStatus(appointment) === "upcoming"
    );

    const completed = appointments.filter(appointment =>
        getAppointmentStatus(appointment) === "completed"
    );

    const cancelled = appointments.filter(appointment =>
        getAppointmentStatus(appointment) === "cancelled"
    );

    totalAppointments.textContent = appointments.length;

    upcomingAppointments.textContent = upcoming.length;

    completedAppointments.textContent = completed.length;

    cancelledAppointments.textContent = cancelled.length;

}


/* ---------- 5. CREATE APPOINTMENT CARD ---------- */

function createAppointmentCard(appointment) {

    const status = getAppointmentStatus(appointment);

    const statusLabels = {

        upcoming: "À venir",

        completed: "Terminé",

        cancelled: "Annulé"

    };

    const canCancel = status === "upcoming";

    return `

        <article class="appointment-card">

            <div class="appointment-card-header">

                <div>

                    <h3>${appointment.doctorName}</h3>

                    <p>${appointment.specialty}</p>

                </div>

                <span class="appointment-status ${status}">
                    ${statusLabels[status]}
                </span>

            </div>


            <div class="appointment-details">

                <p>
                    <strong>Date :</strong>
                    ${formatDate(appointment.date)}
                </p>

                <p>
                    <strong>Heure :</strong>
                    ${appointment.time}
                </p>

                <p>
                    <strong>Patient :</strong>
                    ${appointment.firstName} ${appointment.lastName}
                </p>

                <p>
                    <strong>Tarif :</strong>
                    ${appointment.price} DT
                </p>

                <p>
                    <strong>Référence :</strong>
                    ${appointment.reference}
                </p>

            </div>


            ${
                canCancel
                ? `

                    <button
                        type="button"
                        class="btn btn-outline cancel-appointment"
                        data-id="${appointment.id}"
                    >
                        Annuler le rendez-vous
                    </button>

                `
                : ""
            }

        </article>

    `;

}


/* ---------- 6. FILTER BY STATUS ---------- */

function filterByStatus(appointments) {

    const selectedStatus = statusFilter.value;

    if (selectedStatus === "all") {
        return appointments;
    }

    return appointments.filter(appointment =>
        getAppointmentStatus(appointment) === selectedStatus
    );

}


/* ---------- 7. FILTER BY EXACT DATE ---------- */

function filterByDate(appointments) {

    const selectedDate = dateFilter.value;

    // No date selected: show every appointment
    if (!selectedDate) {
        return appointments;
    }

    return appointments.filter(appointment =>
        appointment.date === selectedDate
    );

}


/* ---------- 8. DISPLAY APPOINTMENTS ---------- */

function displayAppointments() {

    let appointments = getAppointments();

    // Apply status filter
    appointments = filterByStatus(appointments);

    // Apply exact date filter
    appointments = filterByDate(appointments);


    // Sort appointments by date and time
    appointments.sort((a, b) => {

        const dateA = new Date(
            `${a.date}T${a.time}:00`
        );

        const dateB = new Date(
            `${b.date}T${b.time}:00`
        );

        return dateA - dateB;

    });


    // Generate appointment cards
    appointmentsList.innerHTML = appointments
        .map(appointment => createAppointmentCard(appointment))
        .join("");


    // Display empty state when no results exist
    const hasAppointments = appointments.length > 0;

    appointmentsList.hidden = !hasAppointments;

    emptyAppointments.hidden = hasAppointments;

}


/* ---------- 9. CANCEL APPOINTMENT ---------- */

function cancelAppointment(appointmentId) {

    const confirmed = confirm(
        "Voulez-vous vraiment annuler ce rendez-vous ?"
    );

    if (!confirmed) {
        return;
    }


    const appointments = getAppointments();

    const appointment = appointments.find(item =>
        item.id === appointmentId
    );


    if (!appointment) {
        return;
    }


    // Only upcoming appointments can be cancelled
    if (getAppointmentStatus(appointment) !== "upcoming") {

        alert("Ce rendez-vous ne peut plus être annulé.");

        return;

    }


    // Change appointment status
    appointment.status = "cancelled";


    // Save updated appointments
    const saved = saveStoredData(
        STORAGE_KEYS.appointments,
        appointments
    );


    if (!saved) {

        alert("Impossible d'enregistrer l'annulation.");

        return;

    }


    // Refresh page information
    updateAppointmentStatistics();

    displayAppointments();

}


/* ---------- 10. RESET FILTERS ---------- */

function resetAppointmentFiltersFunction() {

    statusFilter.value = "all";

    dateFilter.value = "";

    displayAppointments();

}


/* ---------- 11. INITIALIZE PAGE ---------- */

document.addEventListener("DOMContentLoaded", () => {

    if (!appointmentsList) {
        return;
    }


    // Initial display
    updateAppointmentStatistics();

    displayAppointments();


    // Status filter
    statusFilter.addEventListener(
        "change",
        displayAppointments
    );


    // Exact date filter
    dateFilter.addEventListener(
        "change",
        displayAppointments
    );


    // Reset filters
    resetAppointmentFilters.addEventListener(
        "click",
        resetAppointmentFiltersFunction
    );


    // Event delegation for cancellation buttons
    appointmentsList.addEventListener("click", event => {

        const cancelButton = event.target.closest(
            ".cancel-appointment"
        );

        if (!cancelButton) {
            return;
        }

        cancelAppointment(cancelButton.dataset.id);

    });

});
