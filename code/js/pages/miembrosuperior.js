// Información para el modal
        const areaInfo = {
            brazo: {
                title: "Brazo",
                content: `
                    <p><strong>El brazo</strong> es la porción del miembro superior que se extiende desde el hombro hasta el codo.</p>
                    <p><strong>Hueso principal:</strong> Húmero</p>
                    <p><strong>Músculos principales:</strong></p>
                    <p>• Bíceps braquial - flexión del codo</p>
                    <p>• Tríceps braquial - extensión del codo</p>
                    <p>• Deltoides - abducción del brazo</p>
                    <p><strong>Función:</strong> Permite los movimientos de flexión y extensión del codo, así como la rotación del brazo.</p>
                `
            },
            antebrazo: {
                title: "Antebrazo",
                content: `
                    <p><strong>El antebrazo</strong> se encuentra entre el codo y la muñeca, formado por dos huesos paralelos.</p>
                    <p><strong>Huesos:</strong> Radio (lateral) y Cúbito (medial)</p>
                    <p><strong>Músculos principales:</strong></p>
                    <p>• Músculos flexores - flexión de muñeca y dedos</p>
                    <p>• Músculos extensores - extensión de muñeca y dedos</p>
                    <p>• Músculos pronadores y supinadores - rotación del antebrazo</p>
                    <p><strong>Función:</strong> Control fino de los movimientos de la mano y dedos.</p>
                `
            },
            mano: {
                title: "Mano",
                content: `
                    <p><strong>La mano</strong> es la estructura más compleja y versátil del miembro superior.</p>
                    <p><strong>Huesos:</strong></p>
                    <p>• 8 huesos carpianos (muñeca)</p>
                    <p>• 5 metacarpianos (palma)</p>
                    <p>• 14 falanges (dedos)</p>
                    <p><strong>Músculos:</strong> Músculos intrínsecos para movimientos finos y precisos</p>
                    <p><strong>Función:</strong> Prensión, manipulación de objetos, escritura y gestos complejos.</p>
                `
            }
        };

        const originalCoords = {
            brazo: [232,85,285,530,139,552,138,84],
            antebrazo: [147,568,283,551,306,880,193,910],
            mano: [194,921,307,891,374,1128,277,1176,190,1110]
        };

        // Función para mostrar el modal
        function showModal(area) {
            const modal = document.getElementById('infoModal');
            const title = document.getElementById('modalTitle');
            const content = document.getElementById('modalContent');
            
            title.textContent = areaInfo[area].title;
            content.innerHTML = areaInfo[area].content;
            
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }

        // Función para cerrar el modal
        function closeModal() {
            const modal = document.getElementById('infoModal');
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }

        // Cerrar modal al hacer clic fuera de él
        window.onclick = function(event) {
            const modal = document.getElementById('infoModal');
            if (event.target === modal) {
                closeModal();
            }
        }

        // Función para redireccionar a páginas específicas
        function redirectTo(page) {
            window.location.href = page;
        }

        // Función para el botón regresar
        function goBack() {
            window.history.back();
        }

        // Función para hacer el mapa de imagen responsivo
        function resizeImageMap() {
            const img = document.getElementById('anatomyImage');
            const map = document.getElementById('anatomyMap');
            if (!img || !map || !img.naturalWidth || !img.naturalHeight) return;

            const bounds = img.getBoundingClientRect();
            if (!bounds.width || !bounds.height) return;

            const areas = map.getElementsByTagName('area');
            const scaleX = bounds.width / img.naturalWidth;
            const scaleY = bounds.height / img.naturalHeight;
            
            // Actualizar las coordenadas de cada área
            for (let i = 0; i < areas.length; i++) {
                const area = areas[i];
                const areaName = area.getAttribute('data-area');
                
                if (originalCoords[areaName]) {
                    const coords = originalCoords[areaName];
                    const scaledCoords = [];
                    
                    // Escalar cada coordenada
                    for (let j = 0; j < coords.length; j += 2) {
                        scaledCoords.push(Math.round(coords[j] * scaleX));
                        scaledCoords.push(Math.round(coords[j + 1] * scaleY));
                    }
                    
                    area.setAttribute('coords', scaledCoords.join(','));
                }
            }
        }

        // Ejecutar el redimensionamiento cuando sea necesario
        function initializeImageMap() {
            const img = document.getElementById('anatomyImage');
            
            if (img.complete) {
                resizeImageMap();
            } else {
                img.addEventListener('load', resizeImageMap);
            }
        }

        // Event listeners
        window.addEventListener('load', initializeImageMap);
        window.addEventListener('resize', resizeImageMap);
        if ('ResizeObserver' in window) {
            new ResizeObserver(resizeImageMap).observe(document.getElementById('anatomyImage'));
        }

        // Cerrar modal con tecla Escape
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                closeModal();
            }
        });
