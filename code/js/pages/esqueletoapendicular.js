// Responsive image map
        function resizeImageMap() {
            const img = document.getElementById('mappedImage');
            const map = document.getElementById('imageMap');
            const areas = map.getElementsByTagName('area');
            
            // Get original image dimensions (you should replace these with your actual image dimensions)
            const originalWidth = 1200; // Replace with your image's original width
            const originalHeight = 2000; // Replace with your image's original height
            
            const currentWidth = img.clientWidth;
            const currentHeight = img.clientHeight;
            
            const scaleX = currentWidth / originalWidth;
            const scaleY = currentHeight / originalHeight;
            
            for (let i = 0; i < areas.length; i++) {
                const coords = areas[i].dataset.originalCoords || areas[i].getAttribute('coords');
                if (!areas[i].dataset.originalCoords) {
                    areas[i].dataset.originalCoords = coords;
                }
                
                const coordsArray = coords.split(',');
                const newCoords = [];
                
                for (let j = 0; j < coordsArray.length; j += 2) {
                    newCoords.push(Math.round(coordsArray[j] * scaleX));
                    newCoords.push(Math.round(coordsArray[j + 1] * scaleY));
                }
                
                areas[i].setAttribute('coords', newCoords.join(','));
            }
        }

        // Modal functionality
        function showModal(modalId) {
            document.getElementById('modal-' + modalId).style.display = 'block';
        }

        function closeModal(modal) {
            modal.style.display = 'none';
        }

        // Back button functionality
        function goBack() {
            if (window.history.length > 1) {
                window.history.back();
            } else {
                alert('No hay página anterior para regresar');
            }
        }

        // Event listeners
        window.addEventListener('load', function() {
            resizeImageMap();
        });

        window.addEventListener('resize', function() {
            resizeImageMap();
        });

        // Close modal when clicking on close button or outside modal
        window.addEventListener('click', function(event) {
            const modals = document.getElementsByClassName('modal');
            for (let modal of modals) {
                if (event.target === modal || event.target.classList.contains('close')) {
                    closeModal(modal);
                }
            }
        });

        // Close modal with Escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                const modals = document.getElementsByClassName('modal');
                for (let modal of modals) {
                    if (modal.style.display === 'block') {
                        closeModal(modal);
                    }
                }
            }
        });
