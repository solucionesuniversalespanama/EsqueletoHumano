const vertebrae = {
    l1: {
        title: "Vértebra L1 — Primera vértebra lumbar",
        image: "images/l1.jpg",
        description: "Es la vértebra lumbar más superior y marca la transición entre las regiones torácica y lumbar. En la mayoría de los adultos, el cono medular termina cerca del nivel L1-L2; por debajo, las raíces nerviosas continúan como la cauda equina."
    },
    l2: {
        title: "Vértebra L2 — Segunda vértebra lumbar",
        image: "images/L2.jpg",
        description: "Forma parte de la región lumbar superior y contribuye a soportar y distribuir las cargas del tronco. Las raíces nerviosas lumbares que emergen en esta región participan en la formación del plexo lumbar."
    },
    l3: {
        title: "Vértebra L3 — Tercera vértebra lumbar",
        image: "images/L3.jpg",
        description: "Situada en el centro de la región lumbar, L3 contribuye a la estabilidad y al movimiento de la columna. Las raíces nerviosas de esta zona participan en la inervación de músculos de la extremidad inferior."
    },
    l4: {
        title: "Vértebra L4 — Cuarta vértebra lumbar",
        image: "images/L4.jpg",
        description: "Su cuerpo vertebral robusto ayuda a soportar las cargas de la parte superior del cuerpo. El segmento L4-L5 es una zona de alta movilidad y carga; las raíces nerviosas L4 también contribuyen a la función del cuádriceps."
    },
    l5: {
        title: "Vértebra L5 — Quinta vértebra lumbar",
        image: "images/L5.jpg",
        description: "Es la vértebra lumbar más inferior y se articula con el sacro en la unión lumbosacra. Su forma ayuda a adaptarse a la transición entre la columna lumbar y la pelvis; la raíz nerviosa L5 contribuye al movimiento del pie."
    }
};

const boneModal = document.getElementById("boneModal");
const fullscreenModal = document.getElementById("fullscreenModal");
const mainImage = document.querySelector(".main-image");
const modalTitle = document.getElementById("modalTitle");
const modalImage = document.getElementById("modalImage");
const modalDescription = document.getElementById("modalDescription");
let activeDialog = null;
let returnFocus = null;

function openDialog(dialog) {
    if (!dialog) {
        return;
    }

    returnFocus = document.activeElement;
    activeDialog = dialog;
    dialog.hidden = false;
    dialog.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    dialog.querySelector("[data-close-modal]")?.focus();
}

function closeDialog(dialog = activeDialog) {
    if (!dialog) {
        return;
    }

    dialog.hidden = true;
    dialog.setAttribute("aria-hidden", "true");

    if (dialog === activeDialog) {
        activeDialog = null;
        document.body.classList.remove("modal-open");

        if (returnFocus instanceof HTMLElement && returnFocus.isConnected) {
            returnFocus.focus();
        }
    }
}

function showVertebra(key) {
    const vertebra = vertebrae[key];
    if (!vertebra) {
        return;
    }

    modalTitle.textContent = vertebra.title;
    modalImage.src = vertebra.image;
    modalImage.alt = `Ilustración de ${vertebra.title}.`;
    modalDescription.textContent = vertebra.description;
    openDialog(boneModal);
}

function showFullscreen() {
    const fullscreenImage = document.getElementById("fullscreenImage");
    fullscreenImage.src = mainImage.currentSrc || mainImage.src;
    fullscreenImage.alt = mainImage.alt;
    openDialog(fullscreenModal);
}

document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
        return;
    }

    const vertebraButton = event.target.closest("[data-vertebra]");
    if (vertebraButton) {
        showVertebra(vertebraButton.dataset.vertebra);
        return;
    }

    if (event.target.closest("[data-open-fullscreen]")) {
        showFullscreen();
        return;
    }

    const closeButton = event.target.closest("[data-close-modal]");
    if (closeButton) {
        closeDialog(closeButton.closest(".modal"));
        return;
    }

    if (event.target === activeDialog) {
        closeDialog(activeDialog);
    }
});

document.addEventListener("keydown", (event) => {
    if (!activeDialog) {
        return;
    }

    if (event.key === "Escape") {
        closeDialog();
        return;
    }

    if (event.key !== "Tab") {
        return;
    }

    const focusableElements = activeDialog.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (!firstElement) {
        event.preventDefault();
    } else if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
    }
});
