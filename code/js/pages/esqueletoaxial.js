// Funciones para los modales
        function openModal(modalId) {
            document.getElementById(modalId).style.display = 'block';
        }

        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
        }

        // Cerrar modal al hacer clic fuera de él
        window.onclick = function(event) {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                if (event.target === modal) {
                    modal.style.display = 'none';
                }
            });
        }

        // Función para mostrar/ocultar áreas interactivas
        function toggleAreas() {
            const container = document.getElementById('imageContainer');
            container.classList.toggle('show-areas');
        }

        // Funciones de navegación
        function navigateToSection(section) {
            // Crear un objeto con las rutas de las páginas
            const pageRoutes = {
                'cabeza': 'cabeza.html',
                'columna': 'columna.html',
                'torax': 'cajatoracica.html',
                'frontal': 'esqueletofrontalaxial.html',
                'trasera': 'esqueletotraseroaxial.html',
            };
            
            // Obtener la ruta correspondiente
            const pagePath = pageRoutes[section];
            
            if (pagePath) {
                // Redirigir a la página específica
                window.location.href = pagePath;
            } else {
                // En caso de sección no reconocida
                console.error(`Sección no reconocida: ${section}`);
                alert('La página solicitada no está disponible');
            }
        }

        function goBack() {
           window.location.href = '../index.html';
        }

        function goToHome() {
            window.location.href = '../index.html';

        }

        // Funciones para ajustar áreas si es necesario
        function adjustAreas() {
            // Esta función podría usarse para ajustes finos si las coordenadas necesitan calibración
            const image = document.getElementById('mainImage');
            const areas = document.querySelectorAll('.clickable-area');
            
            // Aquí podrías implementar ajustes automáticos basados en el tamaño real de la imagen
            console.log('Imagen cargada:', image.naturalWidth, 'x', image.naturalHeight);
            console.log('Imagen mostrada:', image.offsetWidth, 'x', image.offsetHeight);
        }

        // Cargar ajustes cuando la imagen esté lista
        document.getElementById('mainImage').addEventListener('load', adjustAreas);

        // Efectos visuales adicionales
        document.querySelectorAll('.clickable-area').forEach(area => {
            area.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.05)';
            });
            
            area.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
        });

        // Inicialización
        document.addEventListener('DOMContentLoaded', function() {
            // Mostrar áreas brevemente al cargar para que el usuario las vea
            setTimeout(() => {
                document.getElementById('imageContainer').classList.add('show-areas');
                setTimeout(() => {
                    document.getElementById('imageContainer').classList.remove('show-areas');
                }, 2000);
            }, 1000);
        });
