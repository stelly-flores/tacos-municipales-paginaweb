document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');

    if(menuBtn && nav) {
        menuBtn.addEventListener('click', () => {
            nav.style.display = nav.style.display === 'block' ? 'none' : 'block';
            menuBtn.classList.toggle('active');
        });
    }

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({ behavior: 'smooth' });
                if(window.innerWidth <= 768) {
                    nav.style.display = 'none';
                }
            }
        });
    });
});

/* --- DATA & CONFIG --- */
const locationsData = {
    'metrocentro': {
        name: 'Metrocentro',
        hours: 'Lun-Dom: 10:00 AM - 9:00 PM',
        address: 'Food Court, Etapa 1',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3876.3687391983!2d-89.2223!3d13.7013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQyJzA1LjAiTiA4OcKwMTMnMjAuMyJX!5e0!3m2!1ses-419!2ssv!4v1600000000000!5m2!1ses-419!2ssv',
        whatsapp: '50311111111', // <--- CAMBIAR POR EL NUMERO REAL DE METROCENTRO
        pdf: 'menus/menu_metrocentro.pdf'
    },
    'zonarosa': {
        name: 'Zona Rosa',
        hours: 'Lun-Dom: 11:00 AM - 11:00 PM',
        address: 'Blvd. del Hipódromo, San Benito',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3876.5!2d-89.24!3d13.69!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQxJzE1LjAiTiA4OcKwMTQnMzAuMCJX!5e0!3m2!1ses-419!2ssv!4v1600000000000!5m2!1ses-419!2ssv',
        whatsapp: '50322222222', // <--- CAMBIAR POR EL NUMERO REAL DE ZONA ROSA
        pdf: 'menus/menu_zonarosa.pdf'
    },
    'piletas': {
        name: 'Las Piletas',
        hours: 'Lun-Dom: 9:00 AM - 10:00 PM',
        address: 'Carretera al Puerto, Km 12',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3877.0!2d-89.26!3d13.67!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQwJzA1LjAiTiA4OcKwMTUnNDAuMCJX!5e0!3m2!1ses-419!2ssv!4v1600000000000!5m2!1ses-419!2ssv',
        whatsapp: '50333333333', // <--- CAMBIAR POR EL NUMERO REAL DE LAS PILETAS
        pdf: 'menus/menu_piletas.pdf'
    }
};

/* --- MODAL FUNCTIONS --- */

// 1. Open Location Details Modal
function openLocationModal(locationId) {
    const data = locationsData[locationId];
    if(!data) return;

    // Populate Modal Info
    document.getElementById('locTitle').innerText = data.name;
    document.getElementById('locHours').innerText = data.hours;
    document.getElementById('locAddress').innerText = data.address;
    
    // Inject Map Iframe
    const mapContainer = document.getElementById('locMap');
    mapContainer.innerHTML = `<iframe src="${data.mapUrl}" allowfullscreen="" loading="lazy"></iframe>`;

    // Setup Actions
    const btnMenu = document.getElementById('btnLocMenu');
    // On click, close this modal and open the Menu Modal for the same location
    btnMenu.onclick = function() {
        closeModal('locationModal');
        openMenuModal(locationId);
    };

    const btnDelivery = document.getElementById('btnLocDelivery');
    // Generates WhatsApp Link
    btnDelivery.href = `https://wa.me/${data.whatsapp}?text=Hola,%20quiero%20pedir%20de%20${data.name}`;

    // Show Modal
    document.getElementById('locationModal').style.display = 'block';
}

// 2. Open Menu Modal (PDF)
function openMenuModal(locationId) {
    const modal = document.getElementById('menuModal');
    const iframe = document.getElementById('menuFrame');
    const title = document.getElementById('menuTitle');
    
    // Get file path or default
    let pdfSource = 'menus/menu_general.pdf';
    let locationName = 'Menú Principal';
    
    if(locationId && locationsData[locationId]) {
        pdfSource = locationsData[locationId].pdf;
        locationName = `Menú: ${locationsData[locationId].name}`;
    } else if(locationId === 'general') {
        locationName = 'Menú Principal';
    }

    title.innerText = locationName;
    iframe.src = pdfSource;
    
    modal.style.display = 'block';
}

function openReservationModal() {
    document.getElementById('reservationModal').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    
    if(modalId === 'menuModal') {
        document.getElementById('menuFrame').src = '';
    }
}

// Close outside click
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
        // Clean iframe if it was menu modal (optional optimization)
        if(event.target.id === 'menuModal') {
             document.getElementById('menuFrame').src = '';
        }
    }
}

/* --- FORM SUBMISSION --- */
function submitReservation(event) {
    event.preventDefault();
    
    const name = document.getElementById('resName').value;
    const location = document.getElementById('resLocation').value;
    const people = document.getElementById('resPeople').value;
    const date = document.getElementById('resDate').value;
    
    const message = `Halo Tacos Municipales, quisiera hacer una reservación.%0A%0A👤 Nombre: ${name}%0A📍 Sucursal: ${location}%0A👥 Personas: ${people}%0A📅 Fecha: ${date}`;
    
    // CAMBIAR POR EL NUMERO REAL PARA RESERVAS GENERALES
    const whatsappNumber = "50312345678"; 
    
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
    closeModal('reservationModal');
}