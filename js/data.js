
/* =========================================
   MEDICARE CONNECT
   Central application data
========================================= */


/* 1. MEDICAL SPECIALTIES */

const specialties = [
    {
        id: 1,
        name: "Cardiologie",
        icon: "❤️",
        description: "Santé du cœur"
    },
    {
        id: 2,
        name: "Dermatologie",
        icon: "🩺",
        description: "Soins de la peau"
    },
    {
        id: 3,
        name: "Pédiatrie",
        icon: "👶",
        description: "Santé des enfants"
    },
    {
        id: 4,
        name: "Ophtalmologie",
        icon: "👁️",
        description: "Santé des yeux"
    },
    {
        id: 5,
        name: "Neurologie",
        icon: "🧠",
        description: "Système nerveux"
    },
    {
        id: 6,
        name: "Gynécologie",
        icon: "⚕️",
        description: "Santé féminine"
    },
    {
        id: 7,
        name: "Dentisterie",
        icon: "🦷",
        description: "Santé dentaire"
    },
    {
        id: 8,
        name: "Médecine générale",
        icon: "➕",
        description: "Soins généraux"
    }
];


/* 2. DOCTORS DATABASE */

const doctors = [
    {
        id: 1,
        name: "Dr Amine Ben Salem",
        specialty: "Cardiologie",
        city: "Sousse",
        price: 80,
        available: true,
        experience: 12,
        image: "assets/images/doctors/doctor-1.jpg",
        description: "Spécialiste en cardiologie, avec une expérience dans le suivi de la santé cardiovasculaire.",
        slots: ["09:00", "10:00", "11:00", "14:00", "15:00"]
    },
    {
        id: 2,
        name: "Dr Sarah Trabelsi",
        specialty: "Dermatologie",
        city: "Monastir",
        price: 70,
        available: true,
        experience: 9,
        image: "assets/images/doctors/doctor-2.jpg",
        description: "Dermatologue spécialisée dans les soins et le suivi des maladies de la peau.",
        slots: ["09:00", "10:30", "12:00", "14:30"]
    },
    {
        id: 3,
        name: "Dr Youssef Gharbi",
        specialty: "Pédiatrie",
        city: "Tunis",
        price: 60,
        available: true,
        experience: 15,
        image: "assets/images/doctors/doctor-3.jpg",
        description: "Pédiatre proposant un suivi médical adapté aux enfants et aux adolescents.",
        slots: ["08:30", "09:30", "11:00", "13:30"]
    },
    {
        id: 4,
        name: "Dr Mariem Khelifi",
        specialty: "Ophtalmologie",
        city: "Sfax",
        price: 90,
        available: true,
        experience: 10,
        image: "assets/images/doctors/doctor-4.jpg",
        description: "Ophtalmologue spécialisée dans les examens et le suivi de la vision.",
        slots: ["09:00", "10:00", "11:30", "15:00"]
    },
    {
        id: 5,
        name: "Dr Ahmed Mansouri",
        specialty: "Neurologie",
        city: "Sousse",
        price: 100,
        available: false,
        experience: 18,
        image: "assets/images/doctors/doctor-5.jpg",
        description: "Neurologue spécialisé dans le diagnostic et le suivi des troubles neurologiques.",
        slots: ["09:00", "10:00", "14:00"]
    },
    {
        id: 6,
        name: "Dr Lina Bouaziz",
        specialty: "Gynécologie",
        city: "Nabeul",
        price: 85,
        available: true,
        experience: 11,
        image: "assets/images/doctors/doctor-6.jpg",
        description: "Gynécologue proposant des consultations et un accompagnement médical.",
        slots: ["08:30", "10:00", "11:00", "14:30"]
    },
    {
        id: 7,
        name: "Dr Karim Haddad",
        specialty: "Dentisterie",
        city: "Monastir",
        price: 50,
        available: true,
        experience: 7,
        image: "assets/images/doctors/doctor-7.jpg",
        description: "Dentiste spécialisé dans les soins et la prévention bucco-dentaire.",
        slots: ["09:00", "10:00", "11:00", "13:00"]
    },
    {
        id: 8,
        name: "Dr Nour Ben Youssef",
        specialty: "Médecine générale",
        city: "Sfax",
        price: 40,
        available: true,
        experience: 6,
        image: "assets/images/doctors/doctor-8.jpg",
        description: "Médecin généraliste proposant des consultations et un suivi médical général.",
        slots: ["08:00", "09:00", "10:00", "14:00"]
    },
    {
        id: 9,
        name: "Dr Sami Jaziri",
        specialty: "Cardiologie",
        city: "Tunis",
        price: 120,
        available: true,
        experience: 20,
        image: "assets/images/doctors/doctor-9.jpg",
        description: "Cardiologue expérimenté dans le suivi cardiovasculaire.",
        slots: ["09:00", "11:00", "14:00", "16:00"]
    },
    {
        id: 10,
        name: "Dr Rania Cherif",
        specialty: "Dermatologie",
        city: "Sousse",
        price: 65,
        available: true,
        experience: 8,
        image: "assets/images/doctors/doctor-10.jpg",
        description: "Dermatologue spécialisée dans les consultations dermatologiques.",
        slots: ["09:30", "10:30", "13:00", "15:00"]
    },
    {
        id: 11,
        name: "Dr Walid Saidi",
        specialty: "Pédiatrie",
        city: "Nabeul",
        price: 55,
        available: true,
        experience: 13,
        image: "assets/images/doctors/doctor-11.jpg",
        description: "Pédiatre assurant le suivi médical des enfants.",
        slots: ["08:30", "10:00", "11:30", "14:00"]
    },
    {
        id: 12,
        name: "Dr Ines Marzouki",
        specialty: "Médecine générale",
        city: "Monastir",
        price: 45,
        available: true,
        experience: 5,
        image: "assets/images/doctors/doctor-12.jpg",
        description: "Médecin généraliste proposant des consultations de médecine générale.",
        slots: ["09:00", "10:00", "12:00", "15:00"]
    }
];


/* 3. STORAGE KEYS */

const STORAGE_KEYS = {
    appointments: "medicare_appointments",
    contacts: "medicare_contacts"
};


/* 4. LOCAL STORAGE HELPERS */

function getStoredData(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error("Erreur de lecture LocalStorage :", error);
        return [];
    }
}


function saveStoredData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error("Erreur de sauvegarde :", error);
        return false;
    }
}


/* 5. DOCTOR HELPER */

function getDoctorById(id) {
    return doctors.find(doctor => doctor.id === Number(id));
}


/* 6. DATE HELPER */

function getTodayDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


/* 7. DATE FORMATTING */

function formatDate(dateString) {
    const date = new Date(dateString + "T00:00:00");

    return date.toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}
