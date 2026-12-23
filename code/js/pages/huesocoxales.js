// Función para regresar a la página anterior
        function goBack() {
            window.history.back();
        }

        // Funciones para el modal de información
        function openModal(part) {
            const modal = document.getElementById('infoModal');
            const modalContent = document.getElementById('modalContent');
            
            let title = '';
            let description = '';
            
            switch(part) {
                case 'ilion':
                    title = 'Ilion derecho';
                    description = 'Porción superior y más amplia del hueso coxal, forma la parte lateral de la pelvis.';
                    break;
                case 'isquion':
                    title = 'Isquion derecho';
                    description = 'Porción posterior e inferior del hueso coxal, sobre el cual nos sentamos.';
                    break;
                case 'pubis':
                    title = 'Pubis derecho';
                    description = 'Porción anterior e inferior del hueso coxal, se articula con el pubis contralateral.';
                    break;
                case 'borde':
                    title = 'Borde Acetabular';
                    description = 'Margen circular del acetábulo donde se articula la cabeza del fémur.';
                    break;
                case 'fosa':
                    title = 'Fosa Acetabular';
                    description = 'Cavidad central del acetábulo donde se aloja la cabeza del fémur.';
                    break;
            }
            
            modalContent.innerHTML = `
                <h3>${title}</h3>
                <p>${description}</p>
            `;
            
            modal.style.display = 'block';
        }

        function closeModal() {
            document.getElementById('infoModal').style.display = 'none';
        }

        // Funciones para el modal de pantalla completa
        function openFullscreen() {
            const fullscreenModal = document.getElementById('fullscreenModal');
            const fullscreenImage = document.getElementById('fullscreenImage');
            const boneImage = document.getElementById('boneImage');
            
            fullscreenImage.src = boneImage.src;
            fullscreenModal.style.display = 'block';
        }

        function closeFullscreen() {
            document.getElementById('fullscreenModal').style.display = 'none';
        }

        // Cerrar modales al hacer clic fuera del contenido
        window.onclick = function(event) {
            const infoModal = document.getElementById('infoModal');
            const fullscreenModal = document.getElementById('fullscreenModal');
            
            if (event.target == infoModal) {
                closeModal();
            }
            
            if (event.target == fullscreenModal) {
                closeFullscreen();
            }
        }
