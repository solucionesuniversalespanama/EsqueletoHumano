// Datos de las regiones vertebrales con imágenes actualizadas
        const regionData = {
            cervicales: {
                title: "Vértebras Cervicales (C1-C7)",
                image: "images/vertebrascervicales.jpeg",
                content: `
                    <h3>Características Principales:</h3>
                    <p>Las vértebras cervicales forman la región superior de la columna vertebral y sostienen la cabeza.</p>
                    <ul>
                        <li><strong>Atlas (C1):</strong> Primera vértebra cervical, permite el movimiento de asentimiento</li>
                        <li><strong>Axis (C2):</strong> Segunda vértebra, permite la rotación de la cabeza</li>
                        <li><strong>C3-C7:</strong> Vértebras cervicales típicas</li>
                        <li><strong>Función:</strong> Soporte de la cabeza y movimientos del cuello</li>
                        <li><strong>Curva:</strong> Lordosis cervical (curvatura hacia adelante)</li>
                    </ul>
                `
            },
            toracicas: {
                title: "Vértebras Torácicas (T1-T12)",
                image: "images/vertebratoraxica.jpeg",
                content: `
                    <h3>Características Principales:</h3>
                    <p>Las vértebras torácicas se articulan con las costillas formando la caja torácica.</p>
                    <ul>
                        <li><strong>Número:</strong> 12 vértebras (T1-T12)</li>
                        <li><strong>Función:</strong> Protección de órganos torácicos</li>
                        <li><strong>Articulación:</strong> Con las costillas mediante facetas articulares</li>
                        <li><strong>Curva:</strong> Cifosis torácica (curvatura hacia atrás)</li>
                        <li><strong>Movilidad:</strong> Limitada por la caja torácica</li>
                    </ul>
                `
            },
            lumbares: {
                title: "Vértebras Lumbares (L1-L5)",
                image: "images/Lumbarvertebrae.jpeg",
                content: `
                    <h3>Características Principales:</h3>
                    <p>Las vértebras lumbares son las más grandes y robustas, soportan la mayor parte del peso corporal.</p>
                    <ul>
                        <li><strong>Número:</strong> 5 vértebras (L1-L5)</li>
                        <li><strong>Tamaño:</strong> Las más grandes del cuerpo vertebral</li>
                        <li><strong>Función:</strong> Soporte del peso corporal superior</li>
                        <li><strong>Curva:</strong> Lordosis lumbar (curvatura hacia adelante)</li>
                        <li><strong>Movilidad:</strong> Flexión, extensión y rotación limitada</li>
                    </ul>
                `
            },
            sacras: {
                title: "Vértebras Sacras",
                image: "images/vertebrasacras1.png",
                content: `
                    <h3>Características Principales:</h3>
                    <p>Las vértebras sacras están fusionadas formando el hueso sacro.</p>
                    <ul>
                        <li><strong>Número:</strong> 5 vértebras fusionadas (S1-S5)</li>
                        <li><strong>Forma:</strong> Triangular, base hacia arriba</li>
                        <li><strong>Función:</strong> Transmisión de peso a la pelvis</li>
                        <li><strong>Articulación:</strong> Con los huesos ilíacos (articulación sacroilíaca)</li>
                        <li><strong>Agujeros:</strong> Forámenes sacros anterior y posterior</li>
                    </ul>
                `
            },
            coccix: {
                title: "Cóccix (Vértebras Coccígeas)",
                image: "images/coccix.jpeg",
                content: `
                    <h3>Características Principales:</h3>
                    <p>El cóccix es la región más inferior de la columna vertebral, formado por la fusión de 3-5 vértebras coccígeas.</p>
                    <ul>
                        <li><strong>Estructura:</strong> 3-5 vértebras fusionadas (Co1-Co5)</li>
                        <li><strong>Ubicación:</strong> Extremo inferior de la columna vertebral</li>
                        <li><strong>Función:</strong> Punto de inserción muscular y ligamentosa</li>
                        <li><strong>Forma:</strong> Triangular pequeño, curvado hacia adelante</li>
                        <li><strong>Importancia:</strong> Soporte para músculos del suelo pélvico</li>
                        <li><strong>Evolución:</strong> Vestigio de la cola ancestral</li>
                    </ul>
                `
            }
        };

        // Coordenadas originales basadas en tu imagen de 1000x2119 píxeles
        // Convertidas a proporciones relativas - CORREGIDAS
        const originalImageDimensions = { width: 1000, height: 2119 };
        
        const originalAreas = {
            cervicales: { 
                x: 341 / originalImageDimensions.width, 
                y: 148 / originalImageDimensions.height, 
                width: (604 - 341) / originalImageDimensions.width, 
                height: (430 - 148) / originalImageDimensions.height 
            },
            toracicas: { 
                x: 338 / originalImageDimensions.width, 
                y: 457 / originalImageDimensions.height, 
                width: (614 - 338) / originalImageDimensions.width, 
                height: (1270 - 457) / originalImageDimensions.height 
            },
            lumbares: { 
                x: 345 / originalImageDimensions.width, 
                y: 1305 / originalImageDimensions.height, 
                width: (621 - 345) / originalImageDimensions.width, 
                height: (1741 - 1305) / originalImageDimensions.height 
            },
            // COORDENADAS CORREGIDAS: intercambiadas sacras y coccix
            sacras: { 
                x: 325 / originalImageDimensions.width, 
                y: 1757 / originalImageDimensions.height, 
                width: (630 - 325) / originalImageDimensions.width, 
                height: (2021 - 1757) / originalImageDimensions.height 
            },
            coccix: { 
                x: 425 / originalImageDimensions.width, 
                y: 2036 / originalImageDimensions.height, 
                width: (528 - 425) / originalImageDimensions.width, 
                height: (2094 - 2036) / originalImageDimensions.height 
            }
        };

        let clickableAreas = [];

        // Crear áreas clickeables
        function createClickableAreas() {
            const wrapper = document.getElementById('imageWrapper');
            const img = document.getElementById('spineImage');
            
            // Limpiar áreas existentes
            clickableAreas.forEach(area => {
                if (area.element && area.element.parentNode) {
                    area.element.parentNode.removeChild(area.element);
                }
            });
            clickableAreas = [];

            if (!img.complete || img.naturalWidth === 0) {
                setTimeout(createClickableAreas, 100);
                return;
            }

            Object.keys(originalAreas).forEach(regionKey => {
                const area = originalAreas[regionKey];
                const areaElement = document.createElement('div');
                
                areaElement.className = 'clickable-area';
                areaElement.setAttribute('data-region', regionKey);
                areaElement.setAttribute('title', getRegionTitle(regionKey));
                
                // Calcular posición y tamaño basado en las dimensiones actuales de la imagen
                const left = area.x * img.clientWidth;
                const top = area.y * img.clientHeight;
                const width = area.width * img.clientWidth;
                const height = area.height * img.clientHeight;
                
                areaElement.style.left = left + 'px';
                areaElement.style.top = top + 'px';
                areaElement.style.width = width + 'px';
                areaElement.style.height = height + 'px';
                
                // Eventos
                areaElement.addEventListener('click', function() {
                    openModal(regionKey);
                });
                
                areaElement.addEventListener('mouseenter', function(e) {
                    const tooltip = document.getElementById('tooltip');
                    tooltip.textContent = getRegionTitle(regionKey);
                    tooltip.style.opacity = '1';
                });
                
                areaElement.addEventListener('mousemove', function(e) {
                    const tooltip = document.getElementById('tooltip');
                    tooltip.style.left = e.pageX + 10 + 'px';
                    tooltip.style.top = e.pageY - 30 + 'px';
                });
                
                areaElement.addEventListener('mouseleave', function() {
                    const tooltip = document.getElementById('tooltip');
                    tooltip.style.opacity = '0';
                });
                
                wrapper.appendChild(areaElement);
                clickableAreas.push({ element: areaElement, region: regionKey });
            });
        }

        function getRegionTitle(regionKey) {
            const titles = {
                cervicales: 'Vértebras Cervicales (C1-C7)',
                toracicas: 'Vértebras Torácicas (T1-T12)',
                lumbares: 'Vértebras Lumbares (L1-L5)',
                sacras: 'Vértebras Sacras',
                coccix: 'Cóccix (Vértebras Coccígeas)'
            };
            return titles[regionKey] || regionKey;
        }

        // Modal functionality
        function openModal(regionKey) {
            const modal = document.getElementById('vertebralModal');
            const data = regionData[regionKey];
            
            if (data) {
                document.getElementById('modalTitle').textContent = data.title;
                document.getElementById('modalImage').src = data.image;
                document.getElementById('modalText').innerHTML = data.content;
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            }
        }

        function closeModal() {
            const modal = document.getElementById('vertebralModal');
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }

        // Back button functionality
        function goBack() {
            if (window.history.length > 1) {
                window.history.back();
            } else {
                window.location.href = '../index.html';
            }
        }

        // Event listeners
        document.getElementById('closeModal').addEventListener('click', closeModal);
        
        window.addEventListener('click', function(event) {
            const modal = document.getElementById('vertebralModal');
            if (event.target === modal) {
                closeModal();
            }
        });

        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                closeModal();
            }
        });

        // Initialize everything when page loads
        window.addEventListener('load', function() {
            createClickableAreas();
        });

        // Recalculate areas on window resize
        let resizeTimer;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(createClickableAreas, 100);
        });

        // Handle image load
        document.getElementById('spineImage').addEventListener('load', createClickableAreas);
