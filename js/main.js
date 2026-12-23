function resizeImageMap() {
    const image = document.getElementById("mainImage");
    const map = document.getElementById("imageMap");

    if (!image || !map || !image.naturalWidth || !image.naturalHeight) {
        return;
    }

    const bounds = image.getBoundingClientRect();
    if (!bounds.width || !bounds.height) {
        return;
    }

    const scaleX = bounds.width / image.naturalWidth;
    const scaleY = bounds.height / image.naturalHeight;

    map.querySelectorAll("area").forEach((area) => {
        if (!area.dataset.originalCoords) {
            area.dataset.originalCoords = area.coords;
        }

        const coordinates = area.dataset.originalCoords.split(",").map(Number);
        const scaledCoordinates = coordinates.map((coordinate, index) => {
            const scale = index % 2 === 0 ? scaleX : scaleY;
            return Math.round(coordinate * scale);
        });

        area.coords = scaledCoordinates.join(",");
    });
}

const mainImage = document.getElementById("mainImage");

if (mainImage) {
    if (mainImage.complete) {
        resizeImageMap();
    } else {
        mainImage.addEventListener("load", resizeImageMap, { once: true });
    }

    if ("ResizeObserver" in window) {
        new ResizeObserver(resizeImageMap).observe(mainImage);
    }

    window.addEventListener("resize", resizeImageMap, { passive: true });
}
