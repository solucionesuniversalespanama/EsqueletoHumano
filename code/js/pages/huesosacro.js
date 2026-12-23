// Información detallada de cada parte del hueso sacro
        const partInfo = {
            'ala': {
                title: 'Ala del Sacro',
                text: 'Las alas del sacro son las porciones laterales anchas del hueso sacro, formadas principalmente por la fusión de las apófisis transversas de la primera vértebra sacra. Estas estructuras proporcionan superficie de inserción para varios músculos y ligamentos, y forman parte de la articulación sacroilíaca con el hueso ilíaco. Son fundamentales para la estabilidad pélvica y la transmisión de fuerzas entre la columna vertebral y las extremidades inferiores.'
            },
            'promontorio': {
                title: 'Promontorio Sacro',
                text: 'El promontorio sacro es el borde anterior prominente de la primera vértebra sacra que se proyecta hacia la cavidad pélvica. Esta estructura anatómica es un punto de referencia importante en obstetricia, ya que reduce el diámetro anteroposterior del estrecho superior de la pelvis. El promontorio sacro forma el ángulo lumbosacro junto con la quinta vértebra lumbar y es crucial para la evaluación de la pelvis durante el parto.'
            },
            'canal': {
                title: 'Canal Sacro',
                text: 'El canal sacro es la continuación del canal vertebral a través del hueso sacro. Contiene las raíces nerviosas sacras, el filum terminale y tejido conectivo. Este canal se estrecha progresivamente desde la base hasta el ápice del sacro, terminando en el hiato sacro. A través de este canal pasan las raíces nerviosas que formarán los nervios sacros, que son fundamentales para la inervación de la pelvis y las extremidades inferiores.'
            },
            'proceso': {
                title: 'Proceso Articular Superior',
                text: 'Los procesos articulares superiores del sacro son las proyecciones óseas que se articulan con los procesos articulares inferiores de la quinta vértebra lumbar (L5). Estas estructuras forman la articulación facetaria L5-S1, que es crucial para la estabilidad de la transición lumbosacra. Están orientados en un plano que permite los movimientos de flexión y extensión, pero limita la rotación en esta región de la columna vertebral.'
            },
            'foramina-anterior': {
                title: 'Forámenes Sacros Anteriores',
                text: 'Los forámenes sacros anteriores son cuatro aberturas en cada lado de la cara anterior del sacro, localizadas entre las líneas transversas. A través de estos forámenes pasan las ramas anteriores de los nervios sacros (S1-S4), que formarán parte del plexo sacro. Estos nervios son responsables de la inervación motora y sensitiva de la región pélvica, los músculos del piso pélvico y parte de las extremidades inferiores.'
            },
            'foramina-posterior': {
                title: 'Forámenes Sacros Posteriores',
                text: 'Los forámenes sacros posteriores son cuatro aberturas en cada lado de la cara posterior del sacro, correspondientes a los forámenes anteriores. Por estos forámenes emergen las ramas posteriores de los nervios sacros, que proporcionan inervación sensitiva a la piel de la región sacra y glútea, así como inervación motora a los músculos erectores de la columna en la región sacra. Son más pequeños que los forámenes anteriores.'
            },
            'hiato': {
                title: 'Hiato Sacro',
                text: 'El hiato sacro es una abertura en forma de V invertida en el extremo inferior del canal sacro, formada por la ausencia de fusión de las láminas de la quinta vértebra sacra. Esta abertura permite el acceso al canal sacro y es utilizada clínicamente para la anestesia epidural caudal. El hiato sacro está flanqueado por los cuernos sacros y es un punto de referencia importante para procedimientos médicos en la región sacra.'
            },
            'cornua': {
                title: 'Cuernos Sacros',
                text: 'Los cuernos sacros (cornua) son las proyecciones óseas pequeñas que flanquean el hiato sacro, representando los procesos articulares inferiores rudimentarios de la quinta vértebra sacra. Estos cuernos se articulan con los cuernos del cóccix, ayudando a estabilizar la articulación sacrococcígea. Son puntos de referencia palpables que los clínicos utilizan para localizar el hiato sacro durante procedimientos de anestesia epidural caudal.'
            }
        };

        function showInfo(part) {
            const modal = document.getElementById('infoModal');
            const title = document.getElementById('modalTitle');
            const text = document.getElementById('modalText');
            
            title.textContent = partInfo[part].title;
            text.textContent = partInfo[part].text;
            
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
                alert('Esta es la función de regresar. Normalmente te llevaría a la página anterior.');
            }
        }

        // Cerrar modal al hacer clic fuera del contenido
        window.onclick = function(event) {
            const infoModal = document.getElementById('infoModal');
            const fullscreenModal = document.getElementById('fullscreenModal');
            
            if (event.target === infoModal) {
                infoModal.style.display = 'none';
            }
            if (event.target === fullscreenModal) {
                fullscreenModal.style.display = 'none';
            }
        }

        // Cerrar modal con tecla Escape
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                closeModal();
                closeFullscreen();
            }
        });
