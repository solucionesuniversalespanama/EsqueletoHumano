const boneInfo = {
            cocc1: {
                title: "Primera Vértebra Coccígea (Cocc 1)",
                content: `
                    <p><strong>Descripción:</strong> Es la vértebra coccígea más grande y desarrollada del cóccix. Mantiene algunas características de las vértebras típicas.</p>
                    <p><strong>Características anatómicas:</strong></p>
                    <p>• <strong>Cuerpo vertebral:</strong> Más grande que las otras vértebras coccígeas</p>
                    <p>• <strong>Cuernos coccígeos:</strong> Proyecciones hacia arriba que se articulan con los cuernos del sacro</p>
                    <p>• <strong>Procesos transversos:</strong> Pequeños y rudimentarios</p>
                    <p><strong>Función:</strong> Proporciona la principal articulación con el sacro y sirve como punto de anclaje para ligamentos y músculos del suelo pélvico.</p>
                `
            },
            cocc2: {
                title: "Segunda Vértebra Coccígea (Cocc 2)",
                content: `
                    <p><strong>Descripción:</strong> La segunda vértebra coccígea es más pequeña que la primera y presenta características más rudimentarias.</p>
                    <p><strong>Características anatómicas:</strong></p>
                    <p>• <strong>Tamaño:</strong> Considerablemente más pequeña que Cocc 1</p>
                    <p>• <strong>Forma:</strong> Más ovalada y menos definida</p>
                    <p>• <strong>Procesos:</strong> Los procesos vertebrales están más reducidos</p>
                    <p>• <strong>Articulación:</strong> Se fusiona con la primera vértebra coccígea</p>
                    <p><strong>Función:</strong> Contribuye a la estructura general del cóccix y proporciona inserción para tejidos blandos.</p>
                `
            },
            cocc3: {
                title: "Tercera Vértebra Coccígea (Cocc 3)",
                content: `
                    <p><strong>Descripción:</strong> La tercera vértebra coccígea es aún más pequeña y rudimentaria, a menudo fusionada completamente con las adyacentes.</p>
                    <p><strong>Características anatómicas:</strong></p>
                    <p>• <strong>Tamaño:</strong> Muy pequeña, aproximadamente la mitad del tamaño de Cocc 2</p>
                    <p>• <strong>Estructura:</strong> Altamente simplificada, prácticamente sin procesos distinguibles</p>
                    <p>• <strong>Fusión:</strong> Generalmente fusionada con las vértebras adyacentes</p>
                    <p>• <strong>Forma:</strong> Redondeada u ovalada</p>
                    <p><strong>Función:</strong> Contribuye principalmente a la masa ósea del cóccix y proporciona superficie para inserciones ligamentosas.</p>
                `
            },
            cocc4: {
                title: "Cuarta Vértebra Coccígea (Cocc 4)",
                content: `
                    <p><strong>Descripción:</strong> La cuarta vértebra coccígea es la más pequeña y puede estar ausente en algunas personas. Representa el vestigio más distal de la cola.</p>
                    <p><strong>Características anatómicas:</strong></p>
                    <p>• <strong>Tamaño:</strong> La más pequeña de todas las vértebras coccígeas</p>
                    <p>• <strong>Variabilidad:</strong> Puede estar ausente en aproximadamente 30% de la población</p>
                    <p>• <strong>Estructura:</strong> Extremadamente rudimentaria, a menudo solo un pequeño nódulo óseo</p>
                    <p>• <strong>Posición:</strong> Forma la punta del cóccix</p>
                    <p><strong>Función:</strong> Principalmente estructural, completa la forma triangular del cóccix y puede servir como punto de inserción menor para ligamentos.</p>
                `
            },
            cuernos: {
                title: "Cuernos Coccígeos (Cornua Coccygea)",
                content: `
                    <p><strong>Descripción:</strong> Los cuernos coccígeos son proyecciones óseas que se extienden hacia arriba desde la primera vértebra coccígea.</p>
                    <p><strong>Características anatómicas:</strong></p>
                    <p>• <strong>Ubicación:</strong> Se proyectan superiormente desde los bordes laterales de Cocc 1</p>
                    <p>• <strong>Articulación:</strong> Se conectan con los cuernos del sacro (cornua sacralia)</p>
                    <p>• <strong>Forma:</strong> Pequeñas proyecciones cónicas</p>
                    <p>• <strong>Número:</strong> Generalmente dos, uno a cada lado</p>
                    <p><strong>Función importante:</strong></p>
                    <p>• Forman la articulación sacrococcígea</p>
                    <p>• Proporcionan estabilidad al cóccix</p>
                    <p>• Sirven como puntos de inserción para ligamentos sacrococcígeos</p>
                    <p>• Permiten un ligero movimiento durante el parto y la defecación</p>
                `
            }
        };

        function openModal(boneType) {
            const modal = document.getElementById('infoModal');
            const modalContent = document.getElementById('modalContent');
            const info = boneInfo[boneType];
            
            modalContent.innerHTML = `
                <h3>${info.title}</h3>
                ${info.content}
            `;
            
            modal.style.display = 'block';
        }

        function closeModal() {
            document.getElementById('infoModal').style.display = 'none';
        }

        function openFullscreen() {
            document.getElementById('fullscreenModal').style.display = 'block';
        }

        function closeFullscreen() {
            document.getElementById('fullscreenModal').style.display = 'none';
        }

        function goBack() {
            if (window.history.length > 1) {
                window.history.back();
            } else {
                alert('No hay página anterior para regresar');
            }
        }

        // Cerrar modales con Escape
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                closeModal();
                closeFullscreen();
            }
        });

        // Cerrar modal al hacer click fuera del contenido
        window.addEventListener('click', function(event) {
            const modal = document.getElementById('infoModal');
            const fullscreenModal = document.getElementById('fullscreenModal');
            
            if (event.target === modal) {
                closeModal();
            }
            if (event.target === fullscreenModal) {
                closeFullscreen();
            }
        });
