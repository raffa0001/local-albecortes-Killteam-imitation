// Lógica para cargar las reglas
function loadRulesDataGeneral() {
    const rulesTypes = ['principles', 'actions', 'weapons', 'terrain', 'gequipment'];

    // Cargar cada tipo de regla
    rulesTypes.forEach(tipo => cargarRules(tipo));

    // Recuperar y activar la pestaña seleccionada anteriormente
    var datacard_tab = check_cookie_name("rules_tab_choosen") ? getCookie("rules_tab_choosen") : "actions";
    var triggerEl = document.getElementById(datacard_tab);
    if (triggerEl) {
        var tabTrigger = new bootstrap.Tab(triggerEl);
        tabTrigger.show();
    }
}

$(document).on("shown.bs.tab", "#rulesTab button[data-bs-toggle='tab']", function(e) {
    var activaTabId = $(e.target).attr('id');

    const validTabs = ['gequipment-tab', 'principles-tab', 'actions-tab', 'weapons-tab', 'terrain-tab'];
    if (validTabs.includes(activaTabId)) {
        setCookie("rules_tab_choosen", activaTabId, 30);
        // Generar el menú una vez que se ha cambiado a la pestaña
        generarReglasHamburguesa(activaTabId.replace('-tab', ''));
    } else {
        console.error("ID de pestaña inesperado:", activaTabId);
    }
});

// Cargar reglas desde el caché o el servidor solo si es necesario
function cargarRules(tipo, callback) {
    const urlMap = {
        'gequipment': './fun/process_gequipment.php',
        'principles': './fun/process_principles.php',
        'actions': './fun/process_actions.php',
        'weapons': './fun/process_weapons.php',
        'terrain': './fun/process_terrain.php'
    };

    var cacheKey = tipo + 'Data_';
    var cachedData = getCachedData(cacheKey);

    // Si hay datos en caché, los usamos directamente y evitamos la petición AJAX
    if (cachedData) {
        renderRulesData(tipo, cachedData);
        if (callback) callback(cachedData);
        return; // Terminamos aquí para evitar la llamada al servidor
    }

    // Si no hay datos en caché, hacemos la petición AJAX
    $.ajax({
        type: "POST",
        url: urlMap[tipo],
        success: function(response) {
            var data = JSON.parse(response);
            if (data.error) {
                console.error(data.error);
            } else {
                setCachedData(cacheKey, data); // Guardamos en caché
                renderRulesData(tipo, data);
                if (callback) callback(data);
            }
        },
        error: function(xhr, status, error) {
            console.error(error);
        }
    });
}


function createWeaponHtml(weapon, index) {
    const weaponId = `weapon-${index}`; // Generar un ID único basado en el índice
    // Añadimos un prefijo al ID según el tipo (terrain o movement)
    let html = `<div class="col-12 rules-weapon">`;  // Mantener la clase col-12 para terreno/movimiento

    // Título
    if (weapon.titulo) {
        html += `<h3 id="${weaponId}" class="rules-title mt-3">${weapon.titulo}</h3>`;
    }

    // Descripción
    if (weapon.descripcion) {
        html += `<p class="intro">${weapon.descripcion}</p>`;
    }
    html += `</div>`;  
    return html;    
}

function createActionsHtml(rule) {
    const ap = rule.ap || '1'; // Valor por defecto si no hay ap en los datos

    let examplesHtml = '';
    if (rule.examples && rule.examples.length > 0) {
        examplesHtml += '<div class="row mt-3">';
        rule.examples.forEach(example => {
            examplesHtml += `<div class="col-12 col-md-6"><p>${example}</p></div>`;
        });
        examplesHtml += '</div>';
    }

    let stepsHtml = '';
    if (rule.steps && rule.steps.titles && rule.steps.descriptions) {
        stepsHtml += `<div class='rules-steps'>`;
        rule.steps.titles.forEach((title, index) => {
            const description = rule.steps.descriptions[index] || '';
            stepsHtml += `<div class="victory-points">
                            <div class="sub-header">${index + 1}. ${title}</div>
                            ${description}
                          </div>`;
        });
        stepsHtml += `</div>`;
    }

    return `
        <div class='col-xs-12 basic-rules'>
            <h3 id='${rule.name}' class="rules-title mt-3">${rule.title}</h3>
            <div class='crit-op border border-0' data-type='${rule.type}'>
                <div class='middle'>
                    <div class='header'>
                        <div class="name-action">${rule.title}</div>
                        <div class='ap-box'>${ap}</div>
                    </div>
                    <div class='content'>
                        ${rule.description}
                    </div>
                    ${stepsHtml}
                    ${examplesHtml}
                </div>
            </div>
        </div>`;
}
function createTerrainHtml(rule, index, tipo) {
    // Añadimos un prefijo al ID según el tipo (terrain o movement)
    let html = `<div class="col-12 ${tipo}-rule">`;  // Mantener la clase col-12 para terreno/movimiento

    // Título
    if (rule.title) {
        html += `<h3 id="${tipo}-title-${index}" class="rules-title mt-3">${rule.title}</h3>`;
    }

    // Descripción
    if (rule.description) {
        html += `<p class="intro">${rule.description}</p>`;
    }

    // Ejemplos (usando Bootstrap grid)
    if (rule.examples && rule.examples.length > 0) {
        html += `<div class="row rules-examples">`;
        rule.examples.forEach(example => {
            html += `
                <div class="col-12 col-md-6 col-lg-3 rules-example">
                    ${example}
                </div>`;
        });
        html += `</div>`;
    }

    // Pasos (si se añaden en el futuro)
    if (rule.steps && rule.steps.length > 0) {
        html += `<div class="terrain-steps">`;
        if (rule.steps.titles && rule.steps.titles.length > 0) {
            rule.steps.titles.forEach(title => {
                html += `<h4 class="step-title">${title}</h4>`;
            });
        }
        if (rule.steps.descriptions && rule.steps.descriptions.length > 0) {
            rule.steps.descriptions.forEach(description => {
                html += `<p class="step-description">${description}</p>`;
            });
        }
        html += `</div>`;
    }

    html += `</div>`;  
    return html;
}


function renderSection(tipo, sectionData) {
    let html = `<div id="section-${tipo}" class="row basic-rules">
                    <div class="section">${sectionData.section}</div>`;
    if (sectionData.intro) {
        html += `<div class='col-12 intro'><p>${sectionData.intro}</p></div>`;
    }

    sectionData.rules.forEach((rule, index) => {
        html += createTerrainHtml(rule, index, tipo);  // Pasar el tipo
    });
    html += '</div>';

    return html;
}

function createEquipmentHtml(rule, index) {
    // ID único para cada regla de equipo
    const equipmentId = `equipment-${index}`;

    // Generar el HTML del equipo
    let html = `<div id='${equipmentId}' class="col-12 movement-rule">
                    <h3 class="rules-title mt-3">${rule.title}</h3>`;

    // Descripción del equipo
    if (rule.description) {
        html += `<div>${rule.description}</div>`;
    }

    // Ejemplos (si los hay)
    if (rule.examples && rule.examples.length > 0) {
        html += `<div class="row mt-3">`;
        rule.examples.forEach(example => {
            html += `<div class="col-12 col-md-6"><p>${example}</p></div>`;
        });
        html += `</div>`;
    }

    // Cerrar las etiquetas del contenedor del equipo
    html += `</div>`;

    return html;
}

function renderRulesData(tipo, data) {
    let html = '';
    const containerName = tipo + "Container";
    const container = document.getElementById(containerName);

    if (container) {
        container.innerHTML = '';  // Limpiar el contenedor antes de agregar nuevo contenido

        if (tipo === 'weapons') {
            html += `<div class="row basic-rules">
                        <div id="section-weapons" class="section">${data.section}</div>`;
            if (data.intro) {
                html += `<div class='col-12 intro'><p>${data.intro}</p></div>`;
            }
            data.weapons.forEach((weapon, index) => {
                html += createWeaponHtml(weapon, index); // Pasar el índice para generar el ID único
            });

        } else if (tipo === 'actions') {
            html += `<div class="row basic-rules">
                        <div id="section-actions" class="section">${data.section}</div>`;
            if (data.intro) {
                html += `<div class='col-12 intro'><p>${data.intro}</p></div>`;
            }
            data.rules.forEach(rule => {
                html += createActionsHtml(rule);
            });

        } else if (tipo === 'terrain') {
            // Renderizar la sección de movimiento
            html += renderSection('movement', data.movement);
            html += renderSection('terrain', data.terrain);
            html += renderSection('gallowdark', data.gallowdark);
            html += renderSection('betha', data.betha);
            html += renderSection('volkus', data.volkus);
            html += renderSection('tomb_world', data.tomb_world);

        } else if (tipo === 'gequipment') {

            html += renderSection('gequipment', data);
            
        } else if (tipo === 'principles') {
            // Renderizar la sección de principios
            html += renderSection('strategy', data.strategy);
            html += renderSection('firefight', data.firefight);
            html += renderSection('datacards', data.datacards);
            html += renderSection('principles', data.principles);
        }

        html += '</div>';
        container.innerHTML = html;

        var activaTabId = $('#rulesTab button.active[data-bs-toggle="tab"]').attr('id');
        if (activaTabId) {
            generarReglasHamburguesa(activaTabId.replace('-tab', ''));
        }
    } else {
        console.error("Container not found for", containerName);
    }
}


function generarReglasHamburguesa(activeTab) {
    var menuHtml = '';
    var containerId = '';

    // Definir el ID del contenedor dependiendo de la pestaña activa
    switch (activeTab) {
        case 'principles':
            containerId = 'principlesContainer';
            break;
        case 'actions':
            containerId = 'actionsContainer';
            break;
        case 'weapons':
            containerId = 'weaponsContainer';
            break;
        case 'terrain':
            containerId = 'terrainContainer';
            break;
        case 'gequipment':
            containerId = 'gequipmentContainer';  // Añadir soporte para equipo
            break;
        default:
            console.error('No valid container found for activeTab:', activeTab);
            return; // Salir si no se encuentra una pestaña válida
    }

    const containerElement = $("#" + containerId);
    if (containerElement.length === 0) {
        console.error(`El contenedor con ID '${containerId}' no existe o no está disponible en el DOM.`);
        return;
    }

    // Limpiar el menú anterior
    $('#rulesList').empty();

    // Crear el accordion container
    menuHtml += `<div class="accordion" id="rulesAccordion">`;

    // Generar el contenido del menú en función de la pestaña activa y organizarlo por secciones
    containerElement.children().each(function(index) {
        var sectionTitle = $(this).find('.section').text();  // Título de la sección
        var sectionId = `section-${index}`;  // ID único para la sección

        // Añadir las clases 'show' y 'aria-expanded=true' solo para la primera sección
        var isFirstSection = (index === 0);
        var expandedClass = isFirstSection ? 'show' : '';
        var ariaExpanded = isFirstSection ? 'true' : 'false';
        var collapsedClass = isFirstSection ? '' : 'collapsed';  // La primera no debe tener la clase 'collapsed'

        if (sectionTitle) {
            menuHtml += `
            <div class="accordion-item">
                <h2 class="accordion-header my-0" id="heading-${sectionId}">
                    <button class="accordion-button ${collapsedClass} me-3" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-${sectionId}" aria-expanded="${ariaExpanded}" aria-controls="collapse-${sectionId}">
                        ${sectionTitle}
                    </button>
                </h2>
                <div id="collapse-${sectionId}" class="accordion-collapse collapse ${expandedClass}" aria-labelledby="heading-${sectionId}" data-bs-parent="#rulesAccordion">
                    <div class="accordion-body p-1">
                        <ul class="list-group">`;

            $(this).find('.rules-title').each(function(index) {
                var id = $(this).attr('id');
                var text = $(this).text();
                if (id && text) {
                    menuHtml += `<li class="list-group-item list-group-item-action" data-target="#${id}">${text}</li>`;
                }
            });

            // Cerrar el grupo de reglas dentro de la sección
            menuHtml += `
                        </ul>
                    </div>
                </div>
            </div>`;
        }
    });

    // Cerrar el accordion container
    menuHtml += `</div>`;

    // Añadir el contenido al menú
    $('#rulesList').html(menuHtml);
}


// Interacción con el menú de hamburguesas
$(document).on("click", "#rulesList li", function(event) {
    event.preventDefault();
    var targetSelector = $(this).data('target');
    var targetElement = $(targetSelector);

    if (targetElement.length) {
        var targetOffset = targetElement.offset().top;
        $('html, body').animate({
            scrollTop: targetOffset
        }, 150);
    } else {
        console.error("Elemento objetivo no encontrado para el selector: ", targetSelector);
    }
});

$(document).on('click', '#rulesList .list-group-item', function() {
    $('#rulesMenu').collapse('hide');
});

$(document).click(function(event) {
    var $menu = $("#rulesMenu");
    var $searchResults = $("#searchResults"); // El nuevo elemento

    // Si el clic no es en el menú y tampoco en su contenido, y el menú está visible, lo ocultamos
    if (!$menu.is(event.target) && $menu.has(event.target).length === 0 && $menu.hasClass('show')) { 
        $menu.collapse('hide');
    }

    // Si el clic no es en el searchResults y tampoco en su contenido, y está visible, lo ocultamos
    if (!$searchResults.is(event.target) && $searchResults.has(event.target).length === 0 && $searchResults.is(':visible')) {
        $searchResults.hide(); // Aquí estamos ocultando el searchResults
    }
});

// Manejo del botón de subir
$(window).scroll(function() {
    if ($('#ktrules-tab-pane').hasClass('active')) {
        var burguerMenu = $('#burguerRulesMenu');
        var operativeMenu = $('#rulesMenu');
        var goUpButton = $('#goUpButton');
        var factionFilterSelectTop = $("#rulesTab").offset().top;
        var scrollPosition = $(window).scrollTop();
        var desiredPosition = 15;
        var newPosition = factionFilterSelectTop - scrollPosition + 49;
        newPosition = Math.max(newPosition, desiredPosition);
        burguerMenu.css('top', newPosition + 'px');
        operativeMenu.css('top', (newPosition + 40) + 'px');
        goUpButton.toggleClass('d-none', scrollPosition <= factionFilterSelectTop);
        if (scrollPosition > factionFilterSelectTop) {
            goUpButton.css('top', (newPosition + 43) + 'px');
        }
    }
});

$(document).on('click', '#goUpButton', function() {
    $('html, body').animate({
        scrollTop: 0
    }, 150);
});


$(document).on('click', '.goToTabAndSection', function(e) {
    e.preventDefault(); // Evitar el comportamiento predeterminado del enlace
    var targetTab = $(this).data('tab'); // Obtiene el valor de data-target
    var triggerEl = document.getElementById(targetTab);
    if (triggerEl) {
        var tabTrigger = new bootstrap.Tab(triggerEl);
        var targetSelector = $(this).data('target'); // Obtiene el valor de data-target
        var targetElement = $(targetSelector); // Selecciona el elemento objetivo
        tabTrigger.show();
        setTimeout(function() {
            if (targetElement.length) {
                var targetOffset = targetElement.offset().top; // Obtiene la posición superior del objetivo
                $('html, body').animate({
                    scrollTop: targetOffset
                }, 600); // Desplazamiento suave de 600ms
            } else {
                $('html, body').animate({ scrollTop: 0 }, 'slow');
            }
        }, 300); // Retraso de 300 ms (puedes ajustarlo según sea necesario)
    }
});


$(document).on('click', '.goToSection', function(e) {
    e.preventDefault(); // Evita el comportamiento predeterminado del enlace
    var targetSelector = $(this).data('target'); // Obtiene el valor de data-target
    var targetElement = $(targetSelector); // Selecciona el elemento objetivo
    console.log(targetSelector);
    if (targetElement.length) {
        console.log("Existe!");
        var targetOffset = targetElement.offset().top; // Obtiene la posición superior del objetivo
        $('html, body').animate({
            scrollTop: targetOffset
        }, 600); // Desplazamiento suave de 600ms
    }
});

$(document).on('input', '#rulesSearch', function(e) {
    // Normalizar acentos en el término de búsqueda
    var searchTerm = $(this).val().toLowerCase().trim()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, ""); // Quita acentos

    var results = [];

    if (searchTerm.length > 2) { // Solo buscar si hay más de 2 caracteres
        // Recorrer todas las pestañas y buscar coincidencias en todo el contenido visible
        ['principles', 'gequipment', 'actions', 'weapons', 'terrain'].forEach(function(tipo) {
            // Buscar en todo el contenido dentro del contenedor
            $(`#${tipo}Container`).find('.rules-title, .rules-weapons, .principles-rule, .datacards-rule, .weapon, .section').each(function() {
                var $element = $(this);

                // Obtener el texto del elemento, convertirlo a minúsculas y normalizar acentos
                var text = $element.text().toLowerCase().trim()
                    .normalize('NFD').replace(/[\u0300-\u036f]/g, ""); // Quita acentos

                if (text.includes(searchTerm)) {
                    // Buscar el contenedor principal que podría tener el .rules-title
                    var container = $element.closest('.datacards-rule, .principles-rule, .movement-rule');

                    // Buscar el elemento con la clase .rules-title dentro del contenedor encontrado
                    var closestTitle = container.find('.rules-title').first();

                    // Si no encontramos un .rules-title en el contenedor, usamos el actual
                    var displayText, sectionId;

                    if (closestTitle.length) {
                        displayText = closestTitle.text().trim(); // Solo el título
                        sectionId = closestTitle.attr('id'); // Usar el ID del .rules-title
                    } else {
                        displayText = $element.text().trim();
                        sectionId = $element.closest('[id]').attr('id'); // Usar el ID más cercano del elemento encontrado
                    }

                    // Evitar duplicados: solo añadimos si el sectionId no está ya en los resultados
                    if (sectionId && !results.some(result => result.sectionId === sectionId)) {
                        results.push({
                            text: displayText.substring(0, 75), // Solo el título (máximo 75 caracteres)
                            sectionId: sectionId, // Guardar el ID del elemento del cual se obtuvo el texto
                            tabId: `${tipo}-tab` // Asignar el ID de la pestaña correspondiente
                        });
                    }
                }
            });
        });
    }

    // Mostrar resultados en un dropdown debajo del input
    displaySearchResults(results);
});




function displaySearchResults(results) {
    var resultsContainer = $('#searchResults');  // Un contenedor que debe estar bajo el input de búsqueda
    resultsContainer.empty();

    if (results.length === 0) {
        resultsContainer.hide();
        return;
    }

    results.forEach(function(result) {
        var resultItem = `<li class="list-group-item list-group-item-action" data-section="${result.sectionId}" data-tab="${result.tabId}">
                            ${result.text}
                          </li>`;
        resultsContainer.append(resultItem);
    });

    resultsContainer.show();
}

// Ir a la sección y pestaña cuando el usuario haga clic en un resultado
$(document).on('click', '#searchResults li', function() {
    var targetTab = $(this).data('tab');   // Obtiene el ID de la pestaña objetivo
    var targetSection = $(this).data('section');   // Obtiene el ID de la sección objetivo

    $('#searchResults').hide();     
    $("#rulesSearch").val("");

    // Activar la pestaña correspondiente
    var triggerEl = document.getElementById(targetTab);
    var tabTrigger = new bootstrap.Tab(triggerEl);
    tabTrigger.show();  // Mostrar la pestaña

    // Desplazarse a la sección después de un pequeño retraso para asegurarnos de que la pestaña esté activada
    setTimeout(function() {
        var targetElement = $('#' + targetSection);
        if (targetElement.length) {
            var targetOffset = targetElement.offset().top - 20; // Obtener la posición de la sección
            $('html, body').animate({
                scrollTop: targetOffset
            }, 600); // Desplazamiento suave de 600ms
        }
    }, 300);  // Retraso de 300ms para asegurarnos de que la pestaña está activa
});

