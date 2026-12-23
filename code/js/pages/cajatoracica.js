// Función para las tarjetas laterales (mantiene la funcionalidad original)
        function navigateToPage(htmlFile) {
            window.location.href = htmlFile;
        }

        function goBack() {
            if (window.history.length > 1) {
                window.history.back();
            } else {
                alert('No hay página anterior para regresar');
            }
        }

        // Funciones para los modales
        function openModal(type) {
            document.getElementById('modal-' + type).style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevenir scroll del body
        }

        function closeModal(type) {
            document.getElementById('modal-' + type).style.display = 'none';
            document.body.style.overflow = 'auto'; // Restaurar scroll del body
        }

        // Cerrar modal al hacer clic fuera de él
        window.onclick = function(event) {
            if (event.target.classList.contains('modal')) {
                event.target.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        }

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

        // Efecto de hover mejorado para las áreas clicables
        document.querySelectorAll('.clickable-area').forEach(area => {
            area.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.05)';
                this.style.zIndex = '10';
                
                // Mostrar tooltip con el nombre del área
                const tooltip = document.createElement('div');
                tooltip.className = 'tooltip';
                tooltip.textContent = this.getAttribute('data-label');
                tooltip.style.cssText = `
                    position: absolute;
                    background: rgba(0,0,0,0.8);
                    color: white;
                    padding: 8px 12px;
                    border-radius: 4px;
                    font-size: 12px;
                    pointer-events: none;
                    z-index: 1000;
                    top: -30px;
                    left: 50%;
                    transform: translateX(-50%);
                    white-space: nowrap;
                `;
                this.appendChild(tooltip);
            });
            
            area.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
                this.style.zIndex = '2';
                
                // Remover tooltip
                const tooltip = this.querySelector('.tooltip');
                if (tooltip) {
                    tooltip.remove();
                }
            });
        });

        // Efecto de click visual
        document.querySelectorAll('.clickable-area, .anatomy-card').forEach(element => {
            element.addEventListener('click', function(e) {
                // Crear efecto de ondas al hacer click
                const ripple = document.createElement('div');
                ripple.style.position = 'absolute';
                ripple.style.borderRadius = '50%';
                ripple.style.background = 'rgba(52, 152, 219, 0.6)';
                ripple.style.transform = 'scale(0)';
                ripple.style.animation = 'ripple 0.6s linear';
                ripple.style.left = (e.offsetX - 10) + 'px';
                ripple.style.top = (e.offsetY - 10) + 'px';
                ripple.style.width = '20px';
                ripple.style.height = '20px';
                ripple.style.pointerEvents = 'none';
                
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });

        // Añadir la animación de ripple al CSS dinámicamente
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        // Verificar cuando la imagen esté completamente cargada
        document.getElementById('main-anatomy-image').addEventListener('load', function() {
            console.log('Imagen cargada correctamente');
        });

        // Debugging: mostrar las coordenadas al hacer click
        document.getElementById('main-anatomy-image').addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const percentX = (x / rect.width * 100).toFixed(2);
            const percentY = (y / rect.height * 100).toFixed(2);
            console.log(`Click en: ${x.toFixed(0)}, ${y.toFixed(0)} (${percentX}%, ${percentY}%)`);
        });
