
/* =========================================
   MEDICARE CONNECT — MAIN JAVASCRIPT
   Homepage functionality
========================================= */

/* ---------- 1. DISPLAY SPECIALTIES ---------- */

function displaySpecialties() {
    const specialtyGrid = document.getElementById("specialtyGrid");

    if (!specialtyGrid) return;

    specialtyGrid.innerHTML = specialties.map(specialty => `
        <a
            href="medecins.html?specialty=${encodeURIComponent(specialty.name)}"
            class="specialty-card"
        >
            <div class="specialty-icon">${specialty.icon}</div>

            <h3>${specialty.name}</h3>

            <p>${specialty.description}</p>

            <span class="specialty-link">Voir les médecins →</span>
        </a>
    `).join("");
}


/* ---------- 2. DISPLAY DOCTOR CARDS ---------- */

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

                <a
                    href="medecins.html?doctor=${doctor.id}"
                    class="btn btn-outline btn-full"
                >
                    Voir le profil
                </a>

            </div>

        </article>
    `;
}


/* ---------- 3. FEATURED DOCTORS CAROUSEL ---------- */

let currentDoctorIndex = 0;
const doctorsPerPage = 3;

function displayFeaturedDoctors() {
    const featuredDoctors = document.getElementById("featuredDoctors");

    if (!featuredDoctors) return;

    const availableDoctors = doctors.filter(doctor => doctor.available);

    if (availableDoctors.length === 0) {
        featuredDoctors.innerHTML = "<p>Aucun médecin disponible actuellement.</p>";
        return;
    }

    const visibleDoctors = [];

    for (let i = 0; i < Math.min(doctorsPerPage, availableDoctors.length); i++) {
        const index = (currentDoctorIndex + i) % availableDoctors.length;
        visibleDoctors.push(availableDoctors[index]);
    }

    featuredDoctors.innerHTML = visibleDoctors
        .map(doctor => createDoctorCard(doctor))
        .join("");
}


/* ---------- 4. CAROUSEL CONTROLS ---------- */

function createCarouselControls() {
    const featuredDoctors = document.getElementById("featuredDoctors");

    if (!featuredDoctors) return;

    // Avoid creating the controls more than once
    if (document.getElementById("carouselControls")) return;

    const controls = document.createElement("div");

    controls.id = "carouselControls";
    controls.className = "carousel-controls";

    controls.innerHTML = `
        <button
            type="button"
            id="previousDoctors"
            class="btn btn-outline"
            aria-label="Médecins précédents"
        >
            ← Précédent
        </button>

        <button
            type="button"
            id="nextDoctors"
            class="btn btn-primary"
            aria-label="Médecins suivants"
        >
            Suivant →
        </button>
    `;

    featuredDoctors.insertAdjacentElement("afterend", controls);

    document.getElementById("previousDoctors").addEventListener("click", () => {
        const availableDoctors = doctors.filter(doctor => doctor.available);

        if (availableDoctors.length === 0) return;

        currentDoctorIndex =
            (currentDoctorIndex - 1 + availableDoctors.length)
            % availableDoctors.length;

        displayFeaturedDoctors();
    });

    document.getElementById("nextDoctors").addEventListener("click", () => {
        const availableDoctors = doctors.filter(doctor => doctor.available);

        if (availableDoctors.length === 0) return;

        currentDoctorIndex =
            (currentDoctorIndex + 1) % availableDoctors.length;

        displayFeaturedDoctors();
    });
}


/* ---------- 5. ACTIVE NAVIGATION LINK ---------- */

function highlightCurrentPage() {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("active");
            link.removeAttribute("aria-current");
        }
    });
}


/* ---------- 6. UPDATE FOOTER YEAR ---------- */

function updateFooterYear() {
    const footerYear = document.getElementById("footerYear");

    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }
}


/* ---------- 7. INITIALIZE HOMEPAGE ---------- */

document.addEventListener("DOMContentLoaded", () => {

    displaySpecialties();

    displayFeaturedDoctors();

    createCarouselControls();

    highlightCurrentPage();

    updateFooterYear();

});
