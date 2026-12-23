// Variables para el manejo responsivo del mapa de imagen
        let originalCoords = {};
        let originalImageSize = { width: 0, height: 0 };

        // Configuración de archivos HTML para abrir
        const htmlFiles = {
            clavicula: 'clavicula.html',
            escapula: 'escapula.html'
        };

        // Inicializar cuando la página carga
        window.addEventListener('load', function() {
            initializeImageMap();
            window.addEventListener('resize', updateImageMap);
        });

        function initializeImageMap() {
            const img = document.getElementById('anatomical-image');
            const areas = document.querySelectorAll('area');
           
            // Esperar a que la imagen cargue completamente
            if (img.complete) {
                setupImageMap();
            } else {
                img.addEventListener('load', setupImageMap);
            }
        }

        function setupImageMap() {
            const img = document.getElementById('anatomical-image');
            const areas = document.querySelectorAll('area');
           
            // Guardar tamaño original de la imagen
            originalImageSize.width = img.naturalWidth;
            originalImageSize.height = img.naturalHeight;
           
            // Guardar coordenadas originales
            areas.forEach((area, index) => {
                originalCoords[index] = area.getAttribute('coords');
            });
           
            // Actualizar coordenadas inicialmente
            updateImageMap();
        }

        function updateImageMap() {
            const img = document.getElementById('anatomical-image');
            const areas = document.querySelectorAll('area');
           
            if (!img || originalImageSize.width === 0) return;
           
            // Calcular factor de escala
            const scaleX = img.offsetWidth / originalImageSize.width;
            const scaleY = img.offsetHeight / originalImageSize.height;
           
            // Actualizar coordenadas de cada área
            areas.forEach((area, index) => {
                if (originalCoords[index]) {
                    const coords = originalCoords[index].split(',');
                    const scaledCoords = coords.map((coord, i) => {
                        const scale = i % 2 === 0 ? scaleX : scaleY;
                        return Math.round(parseFloat(coord) * scale);
                    });
                    area.setAttribute('coords', scaledCoords.join(','));
                }
            });
        }

        // Función para abrir nueva ventana con archivo HTML (para los recuadros laterales)
        function openWindow(htmlFile) {
            // Opciones para la nueva ventana
            const windowFeatures = 'width=800,height=600,scrollbars=yes,resizable=yes,toolbar=no,menubar=no,location=no,status=no';
            
            // Abrir nueva ventana
            const newWindow = window.open(htmlFile, '_blank', windowFeatures);
            
            // Verificar si se pudo abrir la ventana (algunos navegadores bloquean popups)
            if (!newWindow || newWindow.closed || typeof newWindow.closed == 'undefined') {
                alert('Por favor, permite las ventanas emergentes para abrir la información detallada.');
                // Como alternativa, abrir en la misma pestaña
                window.location.href = htmlFile;
            }
        }

        // Función para mostrar modal (para las áreas mapeadas)
        function showModal(type) {
            const modal = document.getElementById('modal-' + type);
            if (modal) {
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            }
        }

        // Función para cerrar modal
        function closeModal(type) {
            const modal = document.getElementById('modal-' + type);
            if (modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        }

        // Cerrar modal al hacer clic fuera del contenido
        window.addEventListener('click', function(event) {
            if (event.target.classList.contains('modal')) {
                event.target.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });

        // Cerrar modal con la tecla Escape
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                const modals = document.querySelectorAll('.modal');
                modals.forEach(modal => {
                    if (modal.style.display === 'block') {
                        modal.style.display = 'none';
                        document.body.style.overflow = 'auto';
                    }
                });
            }
        });

        // Función para el botón de regresar
        function goBack() {
            if (window.history.length > 1) {
                window.history.back();
            } else {
                window.location.href = '/';
            }
        }

        // Efecto hover para las áreas del mapa
        document.addEventListener('DOMContentLoaded', function() {
            const areas = document.querySelectorAll('area');
            areas.forEach(area => {
                area.addEventListener('mouseenter', function() {
                    document.getElementById('anatomical-image').style.transform = 'scale(1.02)';
                    this.style.cursor = 'pointer';
                });
               
                area.addEventListener('mouseleave', function() {
                    document.getElementById('anatomical-image').style.transform = 'scale(1)';
                });
            });

            // Efecto hover para las imágenes de la sidebar
            const infoImages = document.querySelectorAll('.info-image');
            infoImages.forEach(image => {
                image.addEventListener('mouseenter', function() {
                    this.style.cursor = 'pointer';
                });
            });
        });
