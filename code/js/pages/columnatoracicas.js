// Datos de información para cada estructura
        const infoData = {
            'vertebrasT1-T4': {
                title: 'Vértebras T1-T4 (Torácicas Superiores)',
                text: 'Las vértebras T1-T4 son las vértebras torácicas superiores que se asemejan a las vértebras cervicales. Presentan carillas articulares para las costillas y tienen apófisis espinosas que se proyectan hacia abajo. Estas vértebras forman la parte superior de la curvatura torácica de la columna vertebral.'
            },
            'vertebrasT5-T8': {
                title: 'Vértebras T5-T8 (Torácicas Clásicas)',
                text: 'Las vértebras T5-T8 representan las vértebras torácicas clásicas con características típicas bien definidas. Tienen cuerpos vertebrales de tamaño medio, apófisis espinosas largas y dirigidas hacia abajo, y carillas articulares completas para las costillas correspondientes.'
            },
            'vertebrasT9-T12': {
                title: 'Vértebras T9-T12 (Torácicas Inferiores)',
                text: 'Las vértebras T9-T12 son las vértebras torácicas inferiores que se asemejan a las vértebras lumbares. Presentan características de transición hacia la región lumbar, con cuerpos vertebrales más grandes y apófisis espinosas menos inclinadas.'
            },
            'vertebrasT10-T12': {
                title: 'Vértebras T10-T12 (Carilla Articular Costal Única)',
                text: 'Las vértebras T10-T12 se caracterizan por tener una carilla articular costal única a cada lado para las articulaciones costovertebrales. Estas vértebras marcan la transición hacia la región lumbar y tienen características morfológicas mixtas.'
            },
            'vertebrasT11-T12': {
                title: 'Vértebras T11-T12 (Sin Carillas Costotransversas)',
                text: 'Las vértebras T11-T12 no tienen carillas para las articulaciones costotransversas, ya que las costillas correspondientes son flotantes. Estas vértebras presentan características de transición hacia la región lumbar.'
            },
            'apofisisEspinosa': {
                title: 'Apófisis Espinosa',
                text: 'La apófisis espinosa es una proyección ósea posterior de cada vértebra que se extiende desde el arco vertebral. En las vértebras torácicas, son largas, delgadas y se dirigen hacia abajo y atrás. Sirven como puntos de inserción para músculos y ligamentos de la espalda.'
            },
            'apofisisArticularInferior': {
                title: 'Apófisis Articular Inferior',
                text: 'Las apófisis articulares inferiores son proyecciones óseas que se extienden hacia abajo desde cada vértebra. Estas estructuras se articulan con las apófisis articulares superiores de la vértebra inferior, formando las articulaciones cigapofisarias que permiten el movimiento vertebral.'
            },
            'apofisisArticularSuperior': {
                title: 'Apófisis Articular Superior',
                text: 'Las apófisis articulares superiores son proyecciones óseas que se extienden hacia arriba desde cada vértebra. Se articulan con las apófisis articulares inferiores de la vértebra superior, formando las articulaciones sinoviales que facilitan el movimiento de flexión, extensión y rotación limitada.'
            },
            'apofisisTransversa': {
                title: 'Apófisis Transversa',
                text: 'Las apófisis transversas son proyecciones óseas laterales que se extienden desde cada lado del arco vertebral. En las vértebras torácicas, presentan carillas articulares para las articulaciones costotransversas con las costillas. Sirven como puntos de inserción muscular y ligamentosa.'
            },
            'articulacionCigapofisaria': {
                title: 'Articulación Cigapofisaria',
                text: 'Las articulaciones cigapofisarias son articulaciones sinoviales formadas entre las apófisis articulares superiores e inferiores de vértebras adyacentes. Estas articulaciones permiten movimientos de flexión, extensión y rotación limitada, y están cubiertas por cartílago articular.'
            },
            'escotaduraVertebral': {
                title: 'Escotadura Vertebral',
                text: 'Las escotaduras vertebrales son depresiones o muescas en los bordes superior e inferior de los pedículos vertebrales. Cuando las vértebras se articulan, estas escotaduras forman los forámenes intervertebrales por donde emergen los nervios espinales y pasan los vasos sanguíneos.'
            },
            'fositaCostal': {
                title: 'Fosita Costal',
                text: 'Las fositas costales son pequeñas depresiones articulares ubicadas en los cuerpos vertebrales y apófisis transversas de las vértebras torácicas. Estas fositas se articulan con las cabezas y tubérculos de las costillas, formando las articulaciones costovertebrales y costotransversas.'
            },
            'carillaArticular': {
                title: 'Carilla Articular Inferior',
                text: 'La carilla articular inferior es una superficie articular lisa y plana ubicada en la apófisis articular inferior de cada vértebra. Está cubierta por cartílago articular y se articula con la carilla articular superior de la vértebra inferior en las articulaciones cigapofisarias.'
            },
            'articulacionesCostotransversas': {
                title: 'Articulaciones Costotransversas',
                text: 'Las articulaciones costotransversas son articulaciones sinoviales entre el tubérculo de la costilla y la carilla articular de la apófisis transversa vertebral. Estas articulaciones permiten movimientos respiratorios de elevación y descenso de las costillas durante la respiración.'
            },
            'articulacionesCostovertebrales': {
                title: 'Articulaciones Costovertebrales',
                text: 'Las articulaciones costovertebrales son articulaciones sinoviales entre la cabeza de la costilla y las carillas articulares de los cuerpos vertebrales. Generalmente, cada cabeza costal se articula con dos vértebras adyacentes y el disco intervertebral correspondiente.'
            },
            'carillasArticulares': {
                title: 'Carillas Articulares para Articulaciones Costotransversas',
                text: 'Son superficies articulares específicas ubicadas en las apófisis transversas de las vértebras torácicas (T1-T10) que se articulan con los tubérculos de las costillas. Estas carillas están ausentes en T11 y T12 debido a que las costillas correspondientes son costillas flotantes.'
            },
            'semicarillasArticulares': {
                title: 'Semicarillas Articulares',
                text: 'Las semicarillas articulares son medias superficies articulares ubicadas en los bordes superior e inferior de los cuerpos vertebrales torácicos. Cuando dos vértebras se articulan, las semicarillas forman una carilla completa que se articula con la cabeza de una costilla.'
            }
        };

        function openFullscreen() {
            const modal = document.getElementById('fullscreenModal');
            const fullscreenImg = document.getElementById('fullscreenImage');
            const mainImg = document.getElementById('mainImage');
            
            fullscreenImg.src = mainImg.src;
            modal.style.display = 'flex';
        }

        function closeFullscreen() {
            const modal = document.getElementById('fullscreenModal');
            modal.style.display = 'none';
        }

        function showInfo(key) {
            const modal = document.getElementById('infoModal');
            const title = document.getElementById('modalTitle');
            const text = document.getElementById('modalText');
            
            if (infoData[key]) {
                title.textContent = infoData[key].title;
                text.textContent = infoData[key].text;
                modal.style.display = 'flex';
            }
        }

        function closeInfo() {
            const modal = document.getElementById('infoModal');
            modal.style.display = 'none';
        }

        function goBack() {
            if (window.history.length > 1) {
                window.history.back();
            } else {
                alert('No hay página anterior en el historial');
            }
        }

        // Cerrar modales con tecla Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeFullscreen();
                closeInfo();
            }
        });

        // Cerrar modales al hacer clic fuera del contenido
        document.getElementById('fullscreenModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeFullscreen();
            }
        });

        document.getElementById('infoModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeInfo();
            }
        });

