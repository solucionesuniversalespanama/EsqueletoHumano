// Coordenadas originales basadas en imagen 782x1000
        const originalAreas = {
            frontal: {
                coords: [349,6,174,62,132,184,195,318,368,392,521,368,584,316,647,332,701,288,744,296,640,130,479,28],
                shape: "poly"
            },
            parietal: {
                coords: [144,343,144,308,168,309,129,204,107,188,132,92,39,205,8,353,40,308],
                shape: "poly"
            },
            occipital: {
                coords: [184,685,192,660,140,579,168,569,241,533,175,408,35,332,14,469,71,596,124,647],
                shape: "poly"
            },
            esfenoides: {
                coords: [279,384,254,453,254,519,203,436,185,383,153,349,155,327,214,334],
                shape: "poly"
            },
            temporal: {
                coords: [292,400,324,408,368,511,372,530,416,546,483,523,436,580,358,622,356,643,261,632,200,597,228,563,264,550,270,444],
                shape: "poly"
            },
            maxilar: {
                coords: [391,523,404,475,456,468,484,494,506,507,539,462,535,374,552,360,602,486,567,572,600,629,636,594,677,542,660,482,702,485,740,497,715,530,688,622,724,667,656,706,534,727,409,697,387,631,496,558,486,507,421,526],
                shape: "poly"
            },
            nasal: {
                coords: [565,344,617,472,641,436,676,447,603,332],
                shape: "poly"
            },
            mandibula: {
                coords: [186,609,318,673,360,781,407,789,415,724,532,751,646,737,729,694,743,738,726,805,701,877,713,930,584,989,536,965,284,823,260,714],
                shape: "poly"
            }
        };

        // Dimensiones originales de la imagen
        const originalWidth = 782;
        const originalHeight = 1000;

        // Datos sobre los huesos del cráneo
        const boneData = {
            frontal: {
                name: "Hueso Frontal",
                description: "El hueso frontal es un hueso del cráneo humano que forma la frente y la parte superior de las órbitas oculares. Es un hueso plano y ancho que protege los lóbulos frontales del cerebro.",
                functions: [
                    "Protege el lóbulo frontal del cerebro",
                    "Forma la estructura de la frente y las cejas",
                    "Contribuye a la formación del techo de las órbitas oculares",
                    "Contiene los senos frontales (cavidades llenas de aire)",
                    "Proporciona inserción a los músculos de la expresión facial"
                ]
            },
            parietal: {
                name: "Hueso Parietal",
                description: "Los huesos parietales son dos huesos pares que forman los lados y el techo (bóveda) del cráneo. Se articulan entre sí en la línea media mediante la sutura sagital y con el hueso frontal mediante la sutura coronal.",
                functions: [
                    "Forman la mayor parte de la bóveda craneal",
                    "Protegen los lóbulos parietales del cerebro",
                    "Proporcionan inserción a los músculos temporales",
                    "Contienen las eminencias parietales (protuberancias)",
                    "Presentan surcos para las arterias meníngeas"
                ]
            },
            temporal: {
                name: "Hueso Temporal",
                description: "Los huesos temporales son huesos pares situados en los laterales y la base del cráneo. Contienen las estructuras del oído interno y medio, y forman parte de la articulación temporomandibular.",
                functions: [
                    "Alberga los órganos de la audición y el equilibrio",
                    "Forma la articulación temporomandibular con la mandíbula",
                    "Protege el lóbulo temporal del cerebro",
                    "Proporciona inserción a músculos de la masticación",
                    "Contiene el canal carotídeo para la arteria carótida"
                ]
            },
            esfenoides: {
                name: "Hueso Esfenoides",
                description: "El hueso esfenoides es un hueso complejo en forma de mariposa situado en la base del cráneo. Articula con casi todos los huesos del cráneo y contiene varias cavidades y estructuras importantes.",
                functions: [
                    "Forma la base de la órbita ocular",
                    "Contiene la silla turca donde se aloja la hipófisis",
                    "Forma parte de las fosas nasales",
                    "Presenta múltiples orificios para nervios craneales",
                    "Alberga los senos esfenoidales"
                ]
            },
            occipital: {
                name: "Hueso Occipital",
                description: "El hueso occipital es un hueso impar que forma la parte posterior e inferior del cráneo. Contiene el foramen magno, un gran orificio que comunica la cavidad craneal con el canal vertebral.",
                functions: [
                    "Protege el lóbulo occipital del cerebro",
                    "Contiene el foramen magno para el paso del bulbo raquídeo",
                    "Proporciona inserción a músculos del cuello",
                    "Articula con el atlas (primera vértebra cervical)",
                    "Presenta los cóndilos occipitales para la articulación con la columna"
                ]
            },
            mandibula: {
                name: "Mandíbula",
                description: "La mandíbula es el hueso más grande y fuerte de la cara. Es el único hueso móvil del cráneo y forma la mandíbula inferior, albergando los dientes inferiores.",
                functions: [
                    "Sostiene los dientes inferiores",
                    "Permite la masticación mediante movimiento articular",
                    "Forma la estructura de la barbilla y la mandíbula inferior",
                    "Proporciona inserción a músculos de la masticación",
                    "Contiene el canal mandibular para nervios y vasos"
                ]
            },
            nasal: {
                name: "Huesos Nasales",
                description: "Los huesos nasales son dos pequeños huesos rectangulares que se unen en la línea media para formar el puente de la nariz. Articulan con el hueso frontal superiormente y con los maxilares lateralmente.",
                functions: [
                    "Forman el puente y el dorso de la nariz",
                    "Proporcionan soporte estructural a la nariz",
                    "Protegen el conducto nasal superior",
                    "Contribuyen a la forma facial",
                    "Articulan con el cartílago nasal inferiormente"
                ]
            },
            maxilar: {
                name: "Hueso Maxilar",
                description: "Los huesos maxilares son dos huesos fusionados que forman la mandíbula superior, la mayor parte del paladar duro, las paredes laterales de las fosas nasales y el suelo de las órbitas.",
                functions: [
                    "Sostiene los dientes superiores",
                    "Forma el paladar duro junto con el palatino",
                    "Contribuye a la formación de las fosas nasales",
                    "Forma el suelo de la órbita ocular",
                    "Contiene el seno maxilar (la cavidad paranasal más grande)"
                ]
            }
        };

        // Elementos del DOM
        const modal = document.getElementById('info-modal');
        const modalBoneName = document.getElementById('modal-bone-name');
        const boneDetails = document.getElementById('bone-details');
        const closeModal = document.getElementById('close-modal');
        const skullImage = document.getElementById('skull-image');
        const imageContainer = document.getElementById('image-container');
        const clickableOverlay = document.getElementById('clickable-overlay');
        const debugInfo = document.getElementById('debug-info');
        
        // Obtener elementos de la lista
        const boneItems = document.querySelectorAll('.bones-list li');
        
        // Función para crear áreas clickeables escaladas
        function createScaledAreas() {
            // Limpiar overlay existente
            clickableOverlay.innerHTML = '';
            
            // Obtener dimensiones actuales de la imagen
            const rect = skullImage.getBoundingClientRect();
            const currentWidth = skullImage.offsetWidth;
            const currentHeight = skullImage.offsetHeight;
            
            // Calcular factores de escala
            const scaleX = currentWidth / originalWidth;
            const scaleY = currentHeight / originalHeight;
            
            // Crear elementos clickeables para cada área
            Object.entries(originalAreas).forEach(([boneId, area]) => {
                if (area.shape === 'poly') {
                    // Escalar coordenadas del polígono
                    const scaledCoords = area.coords.map((coord, index) => {
                        return index % 2 === 0 ? coord * scaleX : coord * scaleY;
                    });
                    
                    // Calcular bounding box del polígono para crear área clickeable rectangular
                    const xCoords = scaledCoords.filter((_, index) => index % 2 === 0);
                    const yCoords = scaledCoords.filter((_, index) => index % 2 !== 0);
                    
                    const minX = Math.min(...xCoords);
                    const maxX = Math.max(...xCoords);
                    const minY = Math.min(...yCoords);
                    const maxY = Math.max(...yCoords);
                    
                    // Crear elemento clickeable
                    const clickableArea = document.createElement('div');
                    clickableArea.className = 'area-highlight';
                    clickableArea.style.left = minX + 'px';
                    clickableArea.style.top = minY + 'px';
                    clickableArea.style.width = (maxX - minX) + 'px';
                    clickableArea.style.height = (maxY - minY) + 'px';
                    clickableArea.dataset.info = boneId;
                    clickableArea.title = boneData[boneId]?.name || boneId;
                    
                    // Crear polígono SVG para forma exacta (invisible por defecto)
                    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
                    svg.style.position = 'absolute';
                    svg.style.top = '0';
                    svg.style.left = '0';
                    svg.style.width = '100%';
                    svg.style.height = '100%';
                    svg.style.pointerEvents = 'none';
                    
                    const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
                    const adjustedCoords = scaledCoords.map((coord, index) => {
                        if (index % 2 === 0) {
                            return coord - minX; // Ajustar X relativo al contenedor
                        } else {
                            return coord - minY; // Ajustar Y relativo al contenedor
                        }
                    });
                    
                    polygon.setAttribute('points', adjustedCoords.join(','));
                    polygon.setAttribute('fill', 'transparent');
                    polygon.setAttribute('stroke', 'transparent');
                    polygon.setAttribute('stroke-width', '0');
                    
                    svg.appendChild(polygon);
                    clickableArea.appendChild(svg);
                    
                    // Añadir evento click
                    clickableArea.addEventListener('click', function(e) {
                        e.preventDefault();
                        const boneId = this.getAttribute('data-info');
                        showBoneInfo(boneId);
                    });
                    
                    clickableOverlay.appendChild(clickableArea);
                }
            });
        }
        
        // Función para mostrar información del hueso
        function showBoneInfo(boneId) {
            const bone = boneData[boneId];
            if (!bone) return;
            
            modalBoneName.textContent = bone.name;
            
            // Construir el contenido del modal
            let content = `
                <p class="bone-details">${bone.description}</p>
                <div class="bone-functions">
                    <h3><i class="fas fa-tasks"></i> Funciones Principales</h3>
                    <ul>
            `;
            
            bone.functions.forEach(func => {
                content += `<li>${func}</li>`;
            });
            
            content += `
                    </ul>
                </div>
                <p style="margin-top: 20px;"><span class="highlight">¡Sabias Qué!:</span> El cráneo humano está formado por 22 huesos, 8 de los cuales forman el neurocráneo (que protege el cerebro) y 14 el viscerocráneo (huesos faciales).</p>
            `;
            
            boneDetails.innerHTML = content;
            modal.style.display = 'flex';
        }
        
        // Añadir eventos a los elementos de la lista
        boneItems.forEach(item => {
            item.addEventListener('click', function() {
                const boneId = this.getAttribute('data-info');
                showBoneInfo(boneId);
            });
        });
        
        // Cerrar modal al hacer clic en la X
        closeModal.addEventListener('click', function() {
            modal.style.display = 'none';
        });
        
        // Cerrar modal al hacer clic fuera del contenido
        window.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
        
        // Cerrar modal con la tecla ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                modal.style.display = 'none';
            }
        });
        
        // Crear áreas clickeables cuando la imagen se carga
        skullImage.addEventListener('load', createScaledAreas);
        
        // Recrear áreas cuando la ventana cambia de tamaño
        window.addEventListener('resize', createScaledAreas);
        
        // Inicializar áreas si la imagen ya está cargada
        if (skullImage.complete) {
            createScaledAreas();
        }
        
        // Función para alternar visibilidad de las áreas (modo desarrollo)
        function toggleAreaVisibility() {
            document.body.classList.toggle('debug-mode');
        }
        
        // Añadir evento de teclado para debug (presiona 'D' para mostrar/ocultar áreas)
        document.addEventListener('keydown', function(e) {
            if (e.key.toLowerCase() === 'd' && e.ctrlKey) {
                e.preventDefault();
                toggleAreaVisibility();
            }
        });
