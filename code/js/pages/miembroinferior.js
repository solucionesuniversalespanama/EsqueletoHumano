// Información para el modal
        const areaInfo = {
            muslo: {
                title: "Muslo",
                content: `
                    <p><strong>El muslo</strong> es la porción del miembro inferior que se extiende desde la cadera hasta la rodilla.</p>
                    <p><strong>Hueso principal:</strong> Fémur (el hueso más largo del cuerpo)</p>
                    <p><strong>Músculos principales:</strong></p>
                    <p>• Cuádriceps femoral - extensión de la rodilla</p>
                    <p>• Isquiotibiales - flexión de la rodilla</p>
                    <p>• Músculos aductores - aproximación del muslo</p>
                    <p>• Glúteos - extensión y abducción de la cadera</p>
                    <p><strong>Función:</strong> Soporta el peso corporal y permite los movimientos de la cadera y rodilla.</p>
                `
            },
            pierna: {
                title: "Pierna",
                content: `
                    <p><strong>La pierna</strong> se encuentra entre la rodilla y el tobillo, formada por dos huesos.</p>
                    <p><strong>Huesos:</strong> Tibia (medial) y Peroné (lateral)</p>
                    <p><strong>Músculos principales:</strong></p>
                    <p>• Músculos anteriores - dorsiflexión del pie</p>
                    <p>• Músculos posteriores - flexión plantar</p>
                    <p>• Músculos laterales - eversión del pie</p>
                    <p>• Tríceps sural (gemelos y sóleo) - impulso en la marcha</p>
                    <p><strong>Función:</strong> Transmite el peso hacia el pie y permite la locomoción.</p>
                `
            },
            pie: {
                title: "Pie",
                content: `
                    <p><strong>El pie</strong> es la estructura terminal del miembro inferior, especializada en el soporte y la locomoción.</p>
                    <p><strong>Huesos:</strong></p>
                    <p>• 7 huesos del tarso (incluyendo calcáneo y astrágalo)</p>
                    <p>• 5 metatarsianos</p>
                    <p>• 14 falanges (dedos del pie)</p>
                    <p><strong>Arcos:</strong> Arco longitudinal y transversal para absorber impactos</p>
                    <p><strong>Función:</strong> Soporte del peso corporal, propulsión en la marcha y mantenimiento del equilibrio.</p>
                `
            }
        };

        const originalCoords = {
            muslo: [38,12,561,629],
            pierna: [44,650,560,1230],
            pie: [45,1250,559,1470]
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
                    
                    // Para rectángulos, las coordenadas son: x1, y1, x2, y2
                    scaledCoords.push(Math.round(coords[0] * scaleX)); // x1
                    scaledCoords.push(Math.round(coords[1] * scaleY)); // y1
                    scaledCoords.push(Math.round(coords[2] * scaleX)); // x2
                    scaledCoords.push(Math.round(coords[3] * scaleY)); // y2
                    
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
