/* ==========================================================
   main.js : 4 petites fonctions, indépendantes les unes des autres
   ========================================================== */

/* ---------- 1. Bouton « retour en haut » ----------
   On le crée ici : pas besoin de l'écrire dans chaque page. */
const boutonHaut = document.createElement("button");
boutonHaut.type = "button";
boutonHaut.className = "haut";
boutonHaut.textContent = "↑";
boutonHaut.setAttribute("aria-label", "Retour en haut de la page");
document.body.appendChild(boutonHaut);

// Il apparaît quand on a défilé de plus de 400 px
window.addEventListener("scroll", function () {
    boutonHaut.classList.toggle("haut--visible", window.scrollY > 400);
});

boutonHaut.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---------- 2. Agrandir une capture au clic ---------- */
const captures = document.querySelectorAll(".galerie img");

captures.forEach(function (capture) {
    capture.addEventListener("click", function () {
        const fond = document.createElement("div");
        fond.className = "lightbox";

        const grande = document.createElement("img");
        grande.src = capture.src;
        grande.alt = capture.alt;

        fond.appendChild(grande);
        document.body.appendChild(fond);

        // Un clic n'importe où referme
        fond.addEventListener("click", function () {
            fond.remove();
        });
    });
});

// La touche Échap referme aussi
document.addEventListener("keydown", function (evenement) {
    if (evenement.key === "Escape") {
        const fond = document.querySelector(".lightbox");
        if (fond) {
            fond.remove();
        }
    }
});

/* ---------- 4. Année automatique dans le pied de page ---------- */
const annee = document.getElementById("annee");
if (annee) {
    annee.textContent = new Date().getFullYear();
}

/* ---------- 5. Fermer le menu mobile après un clic sur un lien ---------- */
const caseMenu = document.getElementById("menu-case");
const liensMenu = document.querySelectorAll(".navigation__lien");

liensMenu.forEach(function (lien) {
    lien.addEventListener("click", function () {
        if (caseMenu) {
            caseMenu.checked = false;
        }
    });
});