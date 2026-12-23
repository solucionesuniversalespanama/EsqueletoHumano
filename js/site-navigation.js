const navigationScript = document.currentScript;
const projectRoot = new URL("../", navigationScript.src);
const homeUrl = new URL("index.html", projectRoot).href;
const relativePage = decodeURIComponent(
    window.location.pathname.slice(projectRoot.pathname.length).replace(/^\/+/, "")
);

const pageRoutes = {
    "code/esqueletoaxial.html": { label: "Esqueleto axial" },
    "code/cabeza.html": { label: "Cráneo", parent: "code/esqueletoaxial.html" },
    "code/cajatoracica.html": { label: "Caja torácica", parent: "code/esqueletoaxial.html" },
    "code/columna.html": { label: "Columna vertebral", parent: "code/esqueletoaxial.html" },
    "code/esqueletofrontalaxial.html": { label: "Vista anterior", parent: "code/esqueletoaxial.html" },
    "code/esqueletotraseroaxial.html": { label: "Vista posterior", parent: "code/esqueletoaxial.html" },
    "code/cervicales.html": { label: "Vértebras cervicales", parent: "code/columna.html" },
    "code/columnatoracicas.html": { label: "Vértebras torácicas", parent: "code/columna.html" },
    "code/huesoscolumnalumbar.html": { label: "Vértebras lumbares", parent: "code/columna.html" },
    "code/huesosacro.html": { label: "Sacro", parent: "code/columna.html" },
    "code/huesococcyx.html": { label: "Cóccix", parent: "code/columna.html" },
    "code/esternon.html": { label: "Esternón", parent: "code/cajatoracica.html" },
    "code/costillas.html": { label: "Costillas", parent: "code/cajatoracica.html" },
    "code/esqueletoapendicular/esqueletoapendicular.html": { label: "Esqueleto apendicular" },
    "code/esqueletoapendicular/cinturaescapular.html": {
        label: "Cintura escapular",
        parent: "code/esqueletoapendicular/esqueletoapendicular.html"
    },
    "code/esqueletoapendicular/clavicula.html": {
        label: "Clavícula",
        parent: "code/esqueletoapendicular/cinturaescapular.html"
    },
    "code/esqueletoapendicular/escapula.html": {
        label: "Escápula",
        parent: "code/esqueletoapendicular/cinturaescapular.html"
    },
    "code/esqueletoapendicular/huesocoxales.html": {
        label: "Huesos coxales",
        parent: "code/esqueletoapendicular/esqueletoapendicular.html"
    },
    "code/esqueletoapendicular/miembrosuperior.html": {
        label: "Miembro superior",
        parent: "code/esqueletoapendicular/esqueletoapendicular.html"
    },
    "code/esqueletoapendicular/brazo.html": {
        label: "Brazo",
        parent: "code/esqueletoapendicular/miembrosuperior.html"
    },
    "code/esqueletoapendicular/antebrazo.html": {
        label: "Antebrazo",
        parent: "code/esqueletoapendicular/miembrosuperior.html"
    },
    "code/esqueletoapendicular/mano.html": {
        label: "Mano",
        parent: "code/esqueletoapendicular/miembrosuperior.html"
    },
    "code/esqueletoapendicular/miembroinferior.html": {
        label: "Miembro inferior",
        parent: "code/esqueletoapendicular/esqueletoapendicular.html"
    },
    "code/esqueletoapendicular/muslo.html": {
        label: "Muslo",
        parent: "code/esqueletoapendicular/miembroinferior.html"
    },
    "code/esqueletoapendicular/pierna.html": {
        label: "Pierna",
        parent: "code/esqueletoapendicular/miembroinferior.html"
    },
    "code/esqueletoapendicular/pie.html": {
        label: "Pie",
        parent: "code/esqueletoapendicular/miembroinferior.html"
    }
};

function createBreadcrumbs() {
    const currentRoute = pageRoutes[relativePage] || {
        label: document.querySelector("h1")?.textContent.trim() || document.title
    };
    const ancestors = [];
    let route = currentRoute;
    let routePath = relativePage;
    const visited = new Set();

    while (route && routePath && !visited.has(routePath)) {
        visited.add(routePath);
        ancestors.unshift({ label: route.label, path: routePath });
        routePath = route.parent;
        route = routePath ? pageRoutes[routePath] : null;
    }

    const navigation = document.createElement("nav");
    navigation.className = "site-navigation";
    navigation.setAttribute("aria-label", "Navegación del sitio");

    const list = document.createElement("ol");
    const homeLink = document.createElement("a");
    homeLink.className = "site-home";
    homeLink.href = homeUrl;
    homeLink.textContent = "Inicio";

    ancestors.forEach((ancestor, index) => {
        const item = document.createElement("li");
        const isCurrent = index === ancestors.length - 1;

        if (isCurrent) {
            const label = document.createElement("span");
            label.setAttribute("aria-current", "page");
            label.textContent = ancestor.label;
            item.append(label);
        } else {
            const link = document.createElement("a");
            link.href = new URL(ancestor.path, projectRoot).href;
            link.textContent = ancestor.label;
            item.append(link);
        }

        list.append(item);
    });

    navigation.append(homeLink, list);
    document.body.prepend(navigation);
    list.scrollLeft = list.scrollWidth;
}

function makeClickHandlersKeyboardAccessible() {
    document.querySelectorAll("[onclick]").forEach((element) => {
        const isPlaceholderLink = element.matches(
            'a[href="#"], area[href="#"], a[href^="javascript:"], area[href^="javascript:"]'
        );
        const isNativeControl = element.matches("button, input, select, textarea, summary");
        if (isNativeControl || ((element.matches("a, area")) && !isPlaceholderLink)) {
            return;
        }

        const handler = element.getAttribute("onclick") || "";
        const navigates = /\b(?:navigateToPage|redirectTo|openWindow)\s*\(|(?:window\.)?location(?:\.href)?\s*=/.test(handler);

        if (!element.hasAttribute("role")) {
            element.setAttribute("role", navigates && !isPlaceholderLink ? "link" : "button");
        }
        if (!element.hasAttribute("tabindex")) {
            element.tabIndex = 0;
        }
        if (!element.hasAttribute("aria-label") && element.dataset.label) {
            element.setAttribute("aria-label", element.dataset.label);
        }

        element.classList.add("site-keyboard-target");
        element.addEventListener("keydown", (event) => {
            const isButton = element.getAttribute("role") === "button";
            if (event.key === "Enter" || (event.key === " " && isButton)) {
                event.preventDefault();
                element.click();
            }
        });
    });
}

let activeModal = null;
let modalOpener = null;
let modalTitleId = 0;

function getModalFocusTargets(modal) {
    return [...modal.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )].filter((element) => {
        const style = window.getComputedStyle(element);
        return style.display !== "none" && style.visibility !== "hidden";
    });
}

function synchronizeModal(opener) {
    const visibleModals = [...document.querySelectorAll(".modal")].filter((modal) => {
        const style = window.getComputedStyle(modal);
        return !modal.hidden && style.display !== "none" && style.visibility !== "hidden";
    });
    const visibleModal = visibleModals[visibleModals.length - 1] || null;

    if (visibleModal) {
        if (visibleModal === activeModal) {
            return;
        }

        if (!activeModal) {
            modalOpener = opener;
        }
        activeModal = visibleModal;
        activeModal.setAttribute("role", "dialog");
        activeModal.setAttribute("aria-modal", "true");
        activeModal.setAttribute("aria-hidden", "false");

        if (!activeModal.hasAttribute("aria-label") && !activeModal.hasAttribute("aria-labelledby")) {
            const title = activeModal.querySelector(".modal-title, h1, h2, h3");
            if (title) {
                if (!title.id) {
                    title.id = `site-modal-title-${++modalTitleId}`;
                }
                activeModal.setAttribute("aria-labelledby", title.id);
            } else {
                activeModal.setAttribute("aria-label", "Ventana de información");
            }
        }

        document.body.classList.add("site-modal-open");
        if (!activeModal.hasAttribute("tabindex")) {
            activeModal.tabIndex = -1;
        }
        (getModalFocusTargets(activeModal)[0] || activeModal).focus();
        return;
    }

    if (activeModal) {
        activeModal.setAttribute("aria-hidden", "true");
        activeModal = null;
        document.body.classList.remove("site-modal-open");
        if (modalOpener instanceof HTMLElement && modalOpener.isConnected) {
            modalOpener.focus();
        }
        modalOpener = null;
    }
}

document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) {
        return;
    }

    const opener = event.target.closest('button, a, area, [role="button"], [onclick]');
    window.setTimeout(() => synchronizeModal(opener), 0);
});

document.addEventListener("keydown", (event) => {
    if (!activeModal) {
        return;
    }

    if (event.key === "Escape") {
        event.preventDefault();
        const closeControl = activeModal.querySelector(
            '[data-close-modal], .close, .close-btn, .close-button, .modal-close, .fullscreen-close'
        );
        if (closeControl) {
            closeControl.click();
        } else {
            activeModal.hidden = true;
            window.setTimeout(() => synchronizeModal(null), 0);
        }
        return;
    }

    if (event.key !== "Tab") {
        return;
    }

    const focusTargets = getModalFocusTargets(activeModal);
    const first = focusTargets[0];
    const last = focusTargets[focusTargets.length - 1];

    if (!first) {
        event.preventDefault();
    } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
    }
});

createBreadcrumbs();
makeClickHandlersKeyboardAccessible();
