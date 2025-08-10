// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// --- Smooth Scroll sur les liens internes ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// --- Gestion du formulaire ---
document.getElementById('emailForm').addEventListener('submit', function(e) {
    e.preventDefault();
// Cibler le bouton d'envoi
    const button = this.querySelector('button');
    button.disabled = true;
    button.textContent = "Envoi...";

    let formData = new FormData(this);
    
    fetch('https://script.google.com/macros/s/AKfycbwUeRKsgiVnNIb-dHexu_a0So_qlWDehh7KqF2idayUwY35C8PPoi027maFAyxP4v1h/exec', {
        method: 'POST',
        body: formData
    })
    .then(response => response.text())
    .then(data => {
        if (data.trim() === "OK") {
            // Téléchargement du PDF
            window.location.href = "30_Prompts_IA_pour_Jeunes_Afro_Urbains.pdf";
        } else {
            alert("❌ Une erreur est survenue. Merci de réessayer.");
        }
    })
    .catch(error => {
        console.error("Erreur:", error);
        alert("⚠ Impossible de soumettre le formulaire.");
    });
});
const button = this.querySelector('button');
button.disabled = true;
button.textContent = "Envoi...";
