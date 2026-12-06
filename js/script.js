
// Menampilkan tahun otomatis pada footer
document.getElementById("year").textContent =
    new Date().getFullYear();

// Menutup navbar setelah menu dipilih
document.querySelectorAll(".navbar-nav .nav-link").forEach(function(link) {
    link.addEventListener("click", function() {
        const navbar = document.getElementById("navbarNav");

        if (navbar.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(navbar).hide();
        }
    });
});

// Validasi dan proses formulir kontak
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    if (!contactForm.checkValidity()) {
        event.preventDefault();
        contactForm.reportValidity();
        return;
    }

    const button = document.getElementById("sendButton");
    const message = document.getElementById("formMessage");

    button.disabled = true;
    button.innerHTML = '<i class="bi bi-hourglass-split"></i> Mengirim...';

    message.textContent = "Formulir sedang dikirim. Mohon tunggu.";

    // FormSubmit akan memproses pengiriman formulir.
});
