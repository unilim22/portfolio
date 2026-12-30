document.addEventListener("DOMContentLoaded", () => {
    lucide.createIcons();

    const navToggle = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");

    function setMenu(open) {
        navLinks.classList.toggle("is-open", open);
        navToggle.setAttribute("aria-expanded", String(open));
    }

    navToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("is-open")));
    navLinks.addEventListener("click", (event) => {
        if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("click", (event) => {
        if (!event.target.closest(".nav-shell")) setMenu(false);
    });

    const modal = document.getElementById("project-modal");
    const closeButton = document.getElementById("modal-close");
    const details = document.querySelectorAll(".project-detail");

    function closeModal() {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
        details.forEach((detail) => detail.classList.add("hidden"));
    }

    document.querySelectorAll("[data-project-open]").forEach((button) => {
        button.addEventListener("click", () => {
            details.forEach((detail) => detail.classList.add("hidden"));
            document.getElementById(button.dataset.projectOpen + "-detail").classList.remove("hidden");
            modal.classList.remove("hidden");
            modal.classList.add("flex");
            closeButton.focus();
        });
    });

    closeButton.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {if (event.target === modal) closeModal();});
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !modal.classList.contains("hidden")) closeModal();
    });
});
