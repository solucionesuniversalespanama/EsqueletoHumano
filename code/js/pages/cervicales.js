// Información anatómica detallada
        const anatomyInfo = {
            'atlas': {
                title: 'Atlas (C1)',
                text: 'La primera vértebra cervical, también conocida como Atlas. Es única porque no tiene cuerpo vertebral y está especializada para soportar el cráneo. Su nombre proviene del titán griego Atlas que sostenía el mundo. Presenta un arco anterior y posterior, masas laterales con carillas articulares para el occipital, y un foramen vertebral amplio para el paso de la médula espinal.'
            },
            'axis': {
                title: 'Axis (C2)',
                text: 'La segunda vértebra cervical, caracterizada por su proceso odontoideo (diente del axis) que se proyecta superiormente. Esta estructura permite la rotación de la cabeza al articularse con el atlas. El axis es fundamental para los movimientos de rotación del cuello y presenta un cuerpo vertebral robusto con apófisis espinosas bífidas.'
            },
            'cuerpo-vertebral': {
                title: 'Cuerpo Vertebral',
                text: 'Estructura cilíndrica anterior de las vértebras que soporta el peso corporal. En las vértebras cervicales es más pequeño que en otras regiones. Está formado por hueso esponjoso cubierto por una capa de hueso cortical. Los cuerpos vertebrales están separados por discos intervertebrales que actúan como amortiguadores.'
            },
            'arco-posterior': {
                title: 'Arco Posterior del Atlas',
                text: 'Estructura posterior del atlas que completa el anillo vertebral. Es más delgado que el arco anterior y presenta un tubérculo posterior para inserciones musculares. En su superficie superior tiene un surco para el paso de la arteria vertebral y el primer nervio cervical.'
            },
            'tuberculo-anterior': {
                title: 'Tubérculo Anterior',
                text: 'Prominencia ósea ubicada en la parte anterior del atlas. Sirve como punto de inserción para el músculo largo del cuello y el ligamento atlantooccipital anterior. Es palpable en el cuello y representa un punto de referencia anatómico importante.'
            },
            'tuberculo-posterior': {
                title: 'Tubérculo Posterior',
                text: 'Prominencia ósea en la parte posterior del atlas, menos desarrollada que el tubérculo anterior. Sirve como punto de inserción para los músculos suboccipitales, especialmente el recto posterior menor de la cabeza. Su desarrollo variable puede influir en la sintomatología cervical.'
            },
            'apofisis-espinosa': {
                title: 'Apófisis Espinosa',
                text: 'Proyección ósea posterior que se extiende desde el arco vertebral. En las vértebras cervicales típicas (C3-C6) son bífidas (divididas en dos). La de C7 es prominente y palpable (vértebra prominente). Sirven como puntos de inserción para músculos y ligamentos del cuello.'
            },
            'apofisis-transversa': {
                title: 'Apófisis Transversa',
                text: 'Proyecciones laterales de las vértebras cervicales que presentan forámenes transversos únicos por donde pasan las arterias vertebrales (excepto C7). Tienen tubérculos anterior y posterior para inserciones musculares. Son fundamentales para los movimientos laterales del cuello.'
            },
            'apofisis-unciforme': {
                title: 'Apófisis Unciforme',
                text: 'También llamadas procesos uncinados, son proyecciones óseas laterales en los bordes superiores de los cuerpos vertebrales cervicales C3-C7. Forman las articulaciones uncovertebrales o de Luschka con la vértebra superior, limitando la flexión lateral y proporcionando estabilidad adicional.'
            },
            'apofisis-articular': {
                title: 'Apófisis Articular',
                text: 'Proyecciones óseas que forman las articulaciones facetarias entre vértebras adyacentes. Las superiores tienen carillas que miran hacia arriba y atrás, mientras que las inferiores miran hacia abajo y adelante. Estas articulaciones permiten y limitan los movimientos cervicales.'
            },
            'diente-axis': {
                title: 'Diente del Axis',
                text: 'También llamado proceso odontoideo, es una proyección vertical del cuerpo del axis que se articula con el arco anterior del atlas. Actúa como un pivote alrededor del cual rota el atlas y el cráneo. Está estabilizado por ligamentos cruciales como el ligamento transverso del atlas.'
            },
            'surco-nervio': {
                title: 'Surco del Nervio Espinal',
                text: 'Depresión en la superficie posterior del arco del atlas donde se aloja el primer nervio cervical y la arteria vertebral. Este surco puede estar parcial o completamente osificado en algunas personas, formando un foramen completo, lo que puede tener implicaciones clínicas.'
            },
            'disco-intervertebral': {
                title: 'Disco Intervertebral',
                text: 'Estructura fibrocartilaginosa situada entre los cuerpos vertebrales que actúa como amortiguador y permite movimiento entre las vértebras. Consta de un núcleo pulposo central gelatinoso rodeado por un anillo fibroso. Los discos cervicales son más delgados anteriormente, contribuyendo a la lordosis cervical.'
            },
            'articulacion-atlantoaxoidea': {
                title: 'Articulación Atlantoaxoidea',
                text: 'Complejo articular entre el atlas y el axis que incluye tres articulaciones sinoviales: una medial entre el diente del axis y el arco anterior del atlas, y dos laterales entre las masas laterales. Esta articulación permite aproximadamente 50% de la rotación total del cuello.'
            },
            'tuberculo-chessgonez': {
                title: 'Tubérculo de Chassaignac',
                text: 'Tubérculo anterior prominente de la apófisis transversa de C6. Es un punto de referencia anatómico importante, palpable lateralmente al cartílago cricoides. Se utiliza para localizar la arteria carótida común para compresión en emergencias y como referencia en procedimientos cervicales.'
            },
            'carilla-articular': {
                title: 'Carilla Articular Inferior',
                text: 'Superficie articular lisa cubierta de cartílago hialino ubicada en las apófisis articulares inferiores. En la región cervical, estas carillas están orientadas hacia abajo y adelante, articulándose con las carillas superiores de la vértebra inferior para formar las articulaciones zigapofisarias.'
            }
        };

        function goBack() {
            window.history.back();
        }

        function openFullscreen() {
            document.getElementById('fullscreenOverlay').style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }

        function closeFullscreen() {
            document.getElementById('fullscreenOverlay').style.display = 'none';
            document.body.style.overflow = 'auto';
        }

        function showInfo(structure) {
            const info = anatomyInfo[structure];
            if (info) {
                document.getElementById('modalTitle').textContent = info.title;
                document.getElementById('modalText').textContent = info.text;
                document.getElementById('infoModal').style.display = 'flex';
                document.body.style.overflow = 'hidden';
            }
        }

        function closeInfo() {
            document.getElementById('infoModal').style.display = 'none';
            document.body.style.overflow = 'auto';
        }

        // Cerrar modales con ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeFullscreen();
                closeInfo();
            }
        });

        // Cerrar modal al hacer clic fuera del contenido
        document.getElementById('infoModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeInfo();
            }
        });

        document.getElementById('fullscreenOverlay').addEventListener('click', function(e) {
            if (e.target === this) {
                closeFullscreen();
            }
        });
