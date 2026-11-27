
/* =========================================
   MEDICARE CONNECT — DOCTORS CATALOGUE
========================================= */


/* ---------- 1. SELECT HTML ELEMENTS ---------- */

const searchInput = document.getElementById("searchDoctor");
const specialtyFilter = document.getElementById("specialtyFilter");
const cityFilter = document.getElementById("cityFilter");
const priceFilter = document.getElementById("priceFilter");
const sortSelect = document.getElementById("sortDoctors");

const doctorsGrid = document.getElementById("doctorsGrid");
const resultsCount = document.getElementById("resultsCount");
const noDoctors = document.getElementById("noDoctors");
const resetButton = document.getElementById("resetFilters");


/* ---------- 2. POPULATE FILTER OPTIONS ---------- */

function populateFilters() {

    // Specialties
    if (specialtyFilter) {
        const currentValue = specialtyFilter.value;

        specialtyFilter.innerHTML =
            '<option value="">Toutes les spécialités</option>';

        specialties.forEach(specialty => {
            specialtyFilter.innerHTML += `
                <option value="${specialty.name}">
                    ${specialty.name}
                </option>
            `;
        });

        specialtyFilter.value = currentValue;
    }

    // Cities
    if (cityFilter) {
        const currentValue = cityFilter.value;

        const cities = [...new Set(doctors.map(doctor => doctor.city))]
            .sort((a, b) => a.localeCompare(b, "fr"));

        cityFilter.innerHTML =
            '<option value="">Toutes les villes</option>';

        cities.forEach(city => {
            cityFilter.innerHTML += `
                <option value="${city}">${city}</option>
            `;
        });

        cityFilter.value = currentValue;
    }
}


/* ---------- 3. CREATE DOCTOR CARD ---------- */

function createDoctorCard(doctor) {

    return `
        <article class="doctor-card">

            <div class="doctor-image">
                <img
                    src="${doctor.image}"
                    alt="Photo de ${doctor.name}"
                    onerror="this.style.display='none'"
                >
            </div>

            <div class="doctor-info">

                <h3>${doctor.name}</h3>

                <p class="doctor-specialty">
                    ${doctor.specialty}
                </p>

                <p class="doctor-location">
                    📍 ${doctor.city}
                </p>

                <p class="doctor-experience">
                    ${doctor.experience} ans d'expérience
                </p>

                <div class="doctor-card-footer">

                    <span class="doctor-price">
                        ${doctor.price} DT
                    </span>

                    <span class="availability-badge ${
                        doctor.available ? "available" : "unavailable"
                    }">
                        ${doctor.available ? "Disponible" : "Indisponible"}
                    </span>

                </div>

                <div class="doctor-actions">

                    <button
                        type="button"
                        class="btn btn-outline btn-full"
                        onclick="showDoctorDetails('${doctor.id}')"
                    >
                        Voir le profil
                    </button>

                    ${
                        doctor.available
                        ? `
                            <a
                                href="rendez-vous.html?doctor=${encodeURIComponent(doctor.id)}"
                                class="btn btn-primary btn-full"
                            >
                                Prendre rendez-vous
                            </a>
                        `
                        : `
                            <button class="btn btn-outline btn-full" disabled>
                                Indisponible
                            </button>
                        `
                    }

                </div>

            </div>

        </article>
    `;
}


/* ---------- 4. DISPLAY DOCTORS ---------- */

function displayDoctors(list) {

    if (!doctorsGrid) return;

    doctorsGrid.innerHTML = list
        .map(doctor => createDoctorCard(doctor))
        .join("");

    if (resultsCount) {
        resultsCount.textContent =
            `${list.length} médecin(s) trouvé(s)`;
    }

    if (noDoctors) {
        noDoctors.hidden = list.length !== 0;
    }

    doctorsGrid.hidden = list.length === 0;
}


/* ---------- 5. FILTER DOCTORS ---------- */

function filterDoctors() {

    let filteredDoctors = [...doctors];

    // Search by doctor name
    const searchValue = searchInput.value
        .trim()
        .toLowerCase();

    if (searchValue) {
        filteredDoctors = filteredDoctors.filter(doctor =>
            doctor.name.toLowerCase().includes(searchValue)
        );
    }

    // Filter by specialty
    const selectedSpecialty = specialtyFilter.value;

    if (selectedSpecialty) {
        filteredDoctors = filteredDoctors.filter(doctor =>
            doctor.specialty === selectedSpecialty
        );
    }

    // Filter by city
    const selectedCity = cityFilter.value;

    if (selectedCity) {
        filteredDoctors = filteredDoctors.filter(doctor =>
            doctor.city === selectedCity
        );
    }

    // Filter by maximum price
    const maximumPrice = priceFilter.value;

    if (maximumPrice) {
        filteredDoctors = filteredDoctors.filter(doctor =>
            doctor.price <= Number(maximumPrice)
        );
    }

    // Sort doctors
    const sortValue = sortSelect.value;

    switch (sortValue) {

        case "price-asc":
            filteredDoctors.sort((a, b) => a.price - b.price);
            break;

        case "price-desc":
            filteredDoctors.sort((a, b) => b.price - a.price);
            break;

        case "name-asc":
            filteredDoctors.sort((a, b) =>
                a.name.localeCompare(b.name, "fr")
            );
            break;

        case "name-desc":
            filteredDoctors.sort((a, b) =>
                b.name.localeCompare(a.name, "fr")
            );
            break;
    }

    displayDoctors(filteredDoctors);
}


/* ---------- 6. RESET FILTERS ---------- */

function resetFilters() {

    searchInput.value = "";
    specialtyFilter.value = "";
    cityFilter.value = "";
    priceFilter.value = "";
    sortSelect.value = "";

    filterDoctors();
}


/* ---------- 7. DOCTOR PROFILE POPUP ---------- */

function showDoctorDetails(doctorId) {

    const doctor = getDoctorById(doctorId);

    if (!doctor) return;

    let dialog = document.getElementById("doctorDialog");

    // Create the dialog if it does not exist
    if (!dialog) {

        dialog = document.createElement("dialog");
        dialog.id = "doctorDialog";
        dialog.className = "doctor-dialog";

        document.body.appendChild(dialog);
    }

    dialog.innerHTML = `
        <div class="doctor-dialog-content">

            <button
                type="button"
                class="dialog-close"
                aria-label="Fermer"
                onclick="document.getElementById('doctorDialog').close()"
            >
                ×
            </button>

            <h2>${doctor.name}</h2>

            <p class="doctor-specialty">
                ${doctor.specialty}
            </p>

            <p><strong>Ville :</strong> ${doctor.city}</p>

            <p><strong>Tarif :</strong> ${doctor.price} DT</p>

            <p><strong>Expérience :</strong> ${doctor.experience} ans</p>

            <p><strong>Présentation :</strong></p>

            <p>${doctor.description}</p>

            <p>
                <strong>Disponibilité :</strong>
                ${doctor.available ? "Disponible" : "Indisponible"}
            </p>

            ${
                doctor.available
                ? `
                    <a
                        href="rendez-vous.html?doctor=${encodeURIComponent(doctor.id)}"
                        class="btn btn-primary btn-full"
                    >
                        Prendre rendez-vous
                    </a>
                `
                : ""
            }

        </div>
    `;

    dialog.showModal();
}


/* ---------- 8. READ URL PARAMETERS ---------- */

function applyURLFilters() {

    const params = new URLSearchParams(window.location.search);

    const specialty = params.get("specialty");
    const doctorId = params.get("doctor");

    if (specialty) {
        const matchingSpecialty = specialties.find(item =>
            item.name.toLowerCase() === specialty.toLowerCase()
        );

        if (matchingSpecialty) {
            specialtyFilter.value = matchingSpecialty.name;
        }
    }

    filterDoctors();

    if (doctorId) {
        showDoctorDetails(doctorId);
    }
}


/* ---------- 9. INITIALIZE PAGE ---------- */

document.addEventListener("DOMContentLoaded", () => {

    if (!doctorsGrid) return;

    populateFilters();

    displayDoctors(doctors);

    // Search
    searchInput.addEventListener("input", filterDoctors);

    // Filters
    specialtyFilter.addEventListener("change", filterDoctors);
    cityFilter.addEventListener("change", filterDoctors);
    priceFilter.addEventListener("change", filterDoctors);
    sortSelect.addEventListener("change", filterDoctors);

    // Reset
    resetButton.addEventListener("click", resetFilters);

    // Apply URL parameters
    applyURLFilters();

});
