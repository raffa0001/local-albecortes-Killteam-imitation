function loadFactionDataGeneral() {
    var hash = window.location.hash;
    var factionFromURL = null;
    if (hash.startsWith("#factions-tab-pane?faction=")) {
        factionFromURL = hash.split("=")[1];
    }

    if (factionFromURL) {
        var faccion_player = factionFromURL;
        $("#factionFilterSelect").val(faccion_player).change(); // Disparar el evento change
        $("#init-message-datacard").addClass("d-none");
        $(".faccion_player_img").attr("src", "./img/facciones/" + faccion_player + ".png");

        var triggerEl = document.getElementById('factions-tab');
        if (triggerEl) {
            var tabTrigger = new bootstrap.Tab(triggerEl);
            tabTrigger.show();
        }
        mostrarUltimasFaccionesConsultadas(); // Actualiza los badges
    } else if (check_cookie_name("kt3_datacard_faction_choosen")) {
        var faccion_player = getCookie("kt3_datacard_faction_choosen");
        $("#factionFilterSelect").val(faccion_player);
        cargarDatos('faccion', faccion_player);
        cargarDatos('tacops', faccion_player);
        cargarDatos('ploys', faccion_player);
        cargarDatos('equipo', faccion_player);
        cargarDatos('racial', faccion_player);
        $("#init-message-datacard").addClass("d-none");
        $(".faccion_player_img").attr("src", "./img/facciones/" + faccion_player + ".png");

        if (check_cookie_name("datacard_tab_choosen")) {
            var datacard_tab = getCookie("datacard_tab_choosen");
            var triggerEl = document.getElementById(datacard_tab);
            if (triggerEl) {
                var tabTrigger = new bootstrap.Tab(triggerEl);
                tabTrigger.show();
            }
        }
    } else {
        var faccion_player = $("#factionFilterSelect option:first").val();
        $("#factionFilterSelect").val(faccion_player);
        $(".faccion_player_img").attr("src", "./img/facciones/" + faccion_player + ".png");
    }
    
    mostrarUltimasFaccionesConsultadas();
    
    var burguerMenu = $('#burguerOperativeMenu');
    var factionFilterSelect = $("#factionFilterSelect");
    if (factionFilterSelect.length > 0) {
        var factionFilterSelectTop = factionFilterSelect.offset().top;
        burguerMenu.css('top', factionFilterSelectTop + 'px');
    }
}

$(document).ready(function() {
    loadFactionDataGeneral();

    function updateFactionFromURL() {
        var hash = window.location.hash;
        if (hash.startsWith("#factions-tab-pane?faction=")) {
            var factionParam = hash.split("=")[1];
            var factionSelect = $("#factionFilterSelect");
            if (factionSelect.length) {
                factionSelect.val(factionParam).change(); // Disparar el evento change
                var triggerEl = document.getElementById('factions-tab');
                if (triggerEl) {
                    var tabTrigger = new bootstrap.Tab(triggerEl);
                    tabTrigger.show(); // Cambia a la pestaña de facciones
                }
            }
        }
    }

    // Llama a la función al cargar la página
    updateFactionFromURL();

    // Llama a la función cada vez que cambie el hash de la URL
    $(window).on('hashchange', function() {
        updateFactionFromURL();
    });

    $('#operativeMenu').on('show.bs.collapse', function() {
        $(this).css('overflow', 'hidden');
    }).on('shown.bs.collapse', function() {
        $(this).css('overflow', 'auto');
    }).on('hide.bs.collapse', function() {
        $(this).css('overflow', 'hidden');
    }).on('hidden.bs.collapse', function() {
        $(this).css('overflow', 'auto');
    });
});

$(document).on("change", "#factionFilterSelect", function(event) {
    var faccion_player = $("#factionFilterSelect").val();  
    var faccionText = $("#factionFilterSelect option:selected").text();  
    setCookie("kt3_datacard_faction_choosen", faccion_player, 30);
    cargarDatos('faccion', faccion_player);
    cargarDatos('tacops', faccion_player);
    cargarDatos('ploys', faccion_player);
    cargarDatos('equipo', faccion_player);
    cargarDatos('racial', faccion_player);
    $("#init-message-datacard").addClass("d-none");
    $(".faccion_player_img").attr("src","./img/facciones/" + faccion_player + ".png");
    var activaTabId = $('#factionTab button.active[data-bs-toggle="tab"]').attr('id');
    var tipo = activaTabId.split('-')[0];
    generarMenuHamburguesa(tipo);
    registrarAcceso(tipo, faccion_player);
    actualizarUltimasFaccionesConsultadas(faccion_player, faccionText);
});

function actualizarUltimasFaccionesConsultadas(value, text) {
    var facciones = getCookie("ultimasFaccionesConsultadas");
    if (facciones) {
        facciones = JSON.parse(facciones);
    } else {
        facciones = [];
    }
    // Crear un objeto para la nueva facción
    var nuevaFaccion = { value: value, text: text };
    // Buscar si la facción ya estaba en la lista
    var index = facciones.findIndex(faccion => faccion.value === value);
    if (index > -1) {
        // Si ya estaba, eliminarla
        facciones.splice(index, 1);
    }
    // Añadir la nueva facción al principio de la lista
    facciones.unshift(nuevaFaccion);
    // Mantener solo las últimas 3 facciones
    facciones = facciones.slice(0, 3);
    // Actualizar la cookie
    setCookie("ultimasFaccionesConsultadas", JSON.stringify(facciones), 30);
    mostrarUltimasFaccionesConsultadas();
}

function mostrarUltimasFaccionesConsultadas() {
    var facciones = getCookie("ultimasFaccionesConsultadas");
    if (facciones) {
        facciones = JSON.parse(facciones);
    } else {
        return;
    }
    var html = facciones.map(function(faccion) {
        // Buscar el texto en el select basado en el value de la facción
        var textoEnSelect = $("#factionFilterSelect option[value='" + faccion.value + "']").text();
        // Verificar si se encontró el texto; de lo contrario, usar el texto de la cookie
        var textoAMostrar = textoEnSelect ? textoEnSelect : faccion.text;
        // Incluir el valor único de la facción en el atributo data-value
        return `<span class="badge bg-primary" data-value="${faccion.value}">${textoAMostrar}</span>`;
    }).join(' ');
    $("#badgesLasFactionsContainer").html(html);
}

$(document).on("click", "#badgesLasFactionsContainer .badge", function(event) {
    var valorFaccion = $(this).data("value");
    $("#factionFilterSelect").val(valorFaccion).change();
});

$(document).on("click", "#operativeList li", function(event) {
    event.preventDefault();
    var targetSelector = $(this).data('target');
    var targetElement = $(targetSelector);
    if (targetElement.length) {
        var targetOffset = targetElement.offset().top;
        $('html, body').animate({
            scrollTop: targetOffset
        }, 150);
    } else {
        console.error("Target element not found for selector: ", targetSelector);
    }
});

$(document).on('click', '#operativeList .list-group-item', function() {
    $('#operativeMenu').collapse('hide');
});

$(document).click(function(event) {
    var $menu = $("#operativeMenu");
    if (!$menu.is(event.target) 
        && $menu.has(event.target).length === 0 
        && $menu.hasClass('show')) { 
        $menu.collapse('hide');
    }
});

$(window).scroll(function() {
    if ($('#factions-tab-pane').hasClass('active')) {
        var burguerMenu = $('#burguerOperativeMenu');
        var operativeMenu = $('#operativeMenu');
        var goUpButton = $('#goUpButton');
        var factionFilterSelectTop = $("#factionFilterSelect").offset().top;
        var scrollPosition = $(window).scrollTop();
        var desiredPosition = 15;
        var newPosition = factionFilterSelectTop - scrollPosition;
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

$(document).on("shown.bs.tab", "#factionTab button[data-bs-toggle='tab']", function(e) {
    var activaTabId = $(e.target).attr('id');
    setCookie("datacard_tab_choosen", activaTabId, 30);
    generarMenuHamburguesa(activaTabId.replace('-tab', ''));

    // Extraer el tipo de la sección basándose en el ID de la pestaña activa
    var tipo = activaTabId.split('-')[0]; // asumiendo que el ID sigue el formato 'tipo-tab'
    var faccion_player = $("#factionFilterSelect").val();

    // Registrar el acceso a la sección
    registrarAcceso(tipo, faccion_player);
});

function generarMenuHamburguesa(activeTab) {
    var menuHtml = '';
    var containerId = '';

    // Definir el contenedor según la pestaña activa
    switch (activeTab) {
        case 'racial':
            containerId = 'racialContainer';
            break;
        case 'operativos':
            containerId = 'operativesContainer';
            break;
        case 'tacops':
            containerId = 'tacopsContainer';
            break;
        case 'ploys':
            containerId = 'ploysContainer';
            break;
        case 'equipo':
            containerId = 'equipoContainer';
            break;
    }

    // Asegúrate de que el contenedor existe antes de proceder
    if ($("#" + containerId).length > 0) {
        $("#" + containerId).children().each(function () {
            var id, text;

            // Caso para "operativos"
            if (activeTab === 'operativos') {
                id = $(this).attr('id');
                text = $(this).find('.name').first().text() || $(this).find('h1').first().text();
                menuHtml += `<li class="list-group-item list-group-item-action" data-target="#${id}">${text}</li>`;

            // Caso para "tacops"
            } else if (activeTab === 'tacops') {
                $(this).find('.tacop').each(function() {
                    id = $(this).attr('id');
                    text = $(this).find('.name').text();
                    faction = $(this).find('.archetype').text();
                    faction = capitalizeFirstLetter(faction);
                    
                    if (id && text) {
                        menuHtml += `<li class="list-group-item list-group-item-action" data-target="#${id}">${faction} - ${text}</li>`;
                    }
                });

            // Caso para "ploys"
            } else if (activeTab === 'ploys') {
                $(this).find('.ploy').each(function() {
                    id = $(this).attr('id');
                    text = $(this).find('.ploy-name').text();
                    type = $(this).data('type');
                    type = capitalizeFirstLetter(type);
                    if (id && text) {
                        menuHtml += `<li class="list-group-item list-group-item-action" data-target="#${id}">${type} - ${text}</li>`;
                    }
                });

            // Caso para "equipo"
            } else if (activeTab === 'equipo') {
                $(this).find('.ploy').each(function() {
                    id = $(this).attr('id');
                    text = $(this).find('.equipo-name').text();
                    if (id && text) {
                        menuHtml += `<li class="list-group-item list-group-item-action" data-target="#${id}">${text}</li>`;
                    }
                });

            // Caso para "racial"
            } else if (activeTab === 'racial') {
                $(this).find('.tacop').each(function() {
                    let id = $(this).attr('id');
                    let text = $(this).find('.racial-name').text();
                    
                    // Escapar manualmente < y > en el texto
                    let escapedText = text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
                    
                    if (id && text) {
                        menuHtml += `<li class="list-group-item list-group-item-action" data-target="#${id}">${escapedText}</li>`;
                    }
                });
            }
        });

        // Añadir el HTML generado al menú de hamburguesa
        $('#operativeList').html(menuHtml);

        function capitalizeFirstLetter(string) {
            return string.charAt(0).toUpperCase() + string.slice(1);
        }


    }
}


function cargarDatos(tipo, faccion_player, callback) {
    var urlMap = {
        'faccion': './fun/process_datacards.php',
        'tacops': './fun/process_tacops.php',
        'ploys': './fun/process_ploys.php',
        'equipo': './fun/process_equipo.php',
        'racial': './fun/process_racial.php'
    };

    var cacheKey = tipo + 'Data_' + faccion_player;
    var cachedData = getCachedData(cacheKey);

    // Si hay datos en caché, los usamos directamente
    if (cachedData) {
        renderData(tipo, cachedData);
        if (callback) callback(cachedData);
        return; // Terminamos la función sin hacer la petición AJAX
    }

    // Si no hay datos en caché, hacemos la petición AJAX
    $.ajax({
        type: "POST",
        url: urlMap[tipo],
        data: { faccion_player: faccion_player },
        success: function(response) {
            var data = JSON.parse(response);
            if (data.error) {
                console.error(data.error);
            } else {
                setCachedData(cacheKey, data); // Guardamos los datos en caché
                renderData(tipo, data);
                if (callback) callback(data);
            }
        },
        error: function(xhr, status, error) {
            console.error(error);
        }
    });
}


function renderData(tipo, data) {
    switch(tipo) {
        case 'faccion':
            renderOperatives(data);
            checkAndDisableTab(data, '#operativos-tab');
            break;
        case 'tacops':
            renderTacOps(data);
            checkAndDisableTab(data, '#tacops-tab');
            break;
        case 'ploys':
            renderPloys(data);
            checkAndDisableTab(data, '#ploys-tab');
            break;
        case 'equipo':
            renderEquipo(data.equipment, data.gequipment);
            checkAndDisableTab(data, '#equipo-tab');
            break;
        case 'racial':
            renderRacial(data);
            checkAndDisableTab(data, '#racial-tab');
            break;
    }
    var activaTabId = $('#factionTab button.active[data-bs-toggle="tab"]').attr('id');
    if (activaTabId) {
        generarMenuHamburguesa(activaTabId.replace('-tab', ''));
    }
    $('[data-toggle="tooltip"]').tooltip({html: true});
}



function renderOperatives(data) {
    let html = '';
    var container = document.getElementById('operativesContainer');
    if (container) {
        data.forEach(item => {
            const operative = item.operative;
            const weapons = item.weapons;
            const abilities = item.abilities;
            const uniqueActions = item.uniqueActions;
            const psychicPowers = item.psychicPowers;
            const langCodes = item.langCodes;
            const specialRules = item.specialRules;

            html += `
                <div id="operative-${operative.id_operative}" class="card-container col-12 col-lg-9 mt-4 mb-3 mx-auto">
                    <div class="stickytitles">
                        <h1 class="name" style="background-image: url('./img/rosters/${operative.id_operative}.png');">${operative.name}</h1>
                    </div>

                    <div class="larow row g-0"> 
                        <div class="col-12 col-lg-7 card-header position-relative">
                            <img src="./img/rosters/${operative.id_operative}.png" alt="${operative.name}" class="header-image">
                            <div class="card-title">
                                <span>${operative.name}</span>
                            </div>
                        </div>

                        <div class="col-12 col-lg-5 card-stats d-flex flex-wrap"> 
                            <div class="stat-item col-6 col-md-3">
                                <span class="stat-label">APL</span>
                                <div class="stat-icon-value">
                                    <img src="./img/apl.svg" class="stat-icon" alt="APL Icon">
                                    <span class="stat-value">${operative.APL}</span>
                                </div>
                            </div>
                            <div class="stat-item col-6 col-md-3">
                                <span class="stat-label">MOVE</span>
                                <div class="stat-icon-value">
                                    <img src="./img/move.svg" class="stat-icon" alt="Move Icon">
                                    <span class="stat-value">${operative.M}”</span>
                                </div>
                            </div>
                            <div class="stat-item col-6 col-md-3">
                                <span class="stat-label">SAVE</span>
                                <div class="stat-icon-value">
                                    <img src="./img/save.svg" class="stat-icon" alt="Save Icon">
                                    <span class="stat-value">${operative.SV}</span>
                                </div>
                            </div>
                            <div class="stat-item col-6 col-md-3">
                                <span class="stat-label">WOUNDS</span>
                                <div class="stat-icon-value">
                                    <img src="./img/wounds.svg" class="stat-icon" alt="Wounds Icon">
                                    <span class="stat-value">${operative.W}</span>
                                </div>
                            </div>
                        </div>
                    </div>
            `;

            if (weapons.length > 0) {
                html += `
                    <div class="weapons-table">
                        <table>
                            <tr>
                                <th></th>
                                <th>Name</th>
                                <th class="text-center">Atk</th>
                                <th class="text-center">Hit</th>
                                <th class="text-center">Dmg</th>
                                <th class="text-center">Wr</th>
                            </tr>`;

                weapons.forEach((weapon, index) => {
                    const rowClass = (index % 2 === 0) ? 'row-even' : 'row-odd';

                    html += `<tbody class="${rowClass}">`;

                    if (weapon.profiles.length > 1) {
                        html += `
                            <tr class="weapon-profile-row">
                                <td><img src="./img/${weapon.weapon_type}.svg" class="weapon-icon" alt="${weapon.name} Icon"></td>
                                <td colspan="2" class="weapon-name">${weapon.name}</td>
                                <td colspan="3" class="text-start"><span class="small fst-italic">${weapon.description}</span></td>
                            </tr>`;

                        weapon.profiles.forEach(profile => {
                            const tooltipR = getTooltipHtmlForRule(profile.SR, specialRules);
                            html += `
                                <tr class="weapon-profile-row">
                                    <td></td>
                                    <td class="weapon-name">${profile.profile}</td>
                                    <td class="text-center">${profile.A}</td>
                                    <td class="text-center">${profile.BS_WS}</td>
                                    <td class="text-center">${profile.D}</td>
                                    <td class="text-center">${tooltipR}</td>
                                </tr>`;
                        });
                    } else {
                        let profile = weapon.profiles[0];
                        const tooltipR = getTooltipHtmlForRule(profile.SR, specialRules);
                        html += `
                            <tr class="weapon-profile-row">
                                <td><img src="./img/${weapon.weapon_type}.svg" class="weapon-icon" alt="${weapon.name} Icon"></td>
                                <td class="weapon-name">${weapon.name}</td>
                                <td class="text-center">${profile.A}</td>
                                <td class="text-center">${profile.BS_WS}</td>
                                <td class="text-center">${profile.D}</td>
                                <td class="text-center">${tooltipR}</td>
                            </tr>`;
                    }

                    html += `</tbody>`;
                });

                html += `
                        </table>
                    </div>
                `;
            }

            if (abilities.length > 0) {
                const validAbilities = abilities.filter(ability => ability.description !== "-");
                
                if (validAbilities.length > 0) {
                    html += `<div class="row abilities-section m-0 pb-2">`;
                    validAbilities.forEach(ability => {
                        const abilityDesc = getTooltipHtmlForRule(ability.description, specialRules);
                        html += `
                            <div class="mt-3 ${validAbilities.length == 1 ? 'col-12' : 'col-12 col-xl-6'}">
                                ${abilityDesc}
                            </div>
                        `;
                    });
                    html += `</div>`;
                }
            }


            if (psychicPowers.length > 0) {
                const validPsychicPowers = psychicPowers.filter(psychicPower => psychicPower.description !== "-");
                
                if (validPsychicPowers.length > 0) {
                    html += `<div class="row abilities-section m-0 pb-2">`;
                    validPsychicPowers.forEach(psychicPower => {
                        html += `
                            <div class="mt-3 ${validPsychicPowers.length == 1 ? 'col-12' : 'col-12 col-xl-6'}">
                                ${psychicPower.description}
                            </div>
                        `;
                    });
                    html += `</div>`;
                }
            }

            if (uniqueActions.length > 0) {
                const validUniqueActions = uniqueActions.filter(action => action.description !== "-");
                
                if (validUniqueActions.length > 0) {
                    html += `<div class="row unique-actions-section m-0 pb-2">`;
                    validUniqueActions.forEach(action => {
                        const actionDesc = getTooltipHtmlForRule(action.description, specialRules);
                        html += `
                            <div class="mt-3 ${validUniqueActions.length == 1 ? 'col-12' : 'col-12 col-xl-6'}">
                                ${actionDesc}
                            </div>
                        `;
                    });
                    html += `</div>`;
                }
            }


            html += `
                <div class="card-footer mt-2">
                    <span class="footer-text">
                        ${operative.keywords}
                    </span>
                    <div class="footer-number">
                        ${operative.Base} 
                    </div>
                </div>
            `;

            html += `</div>`;
        });

        container.innerHTML = html;

        document.querySelectorAll('.imagenon').forEach(img => {
            loadImageWithRetry(img, 3, 1000);
        });
    }
}

function getTooltipHtmlForRule(text, specialRules) {
    // Función para normalizar y limpiar espacios y caracteres extraños
    function normalizeString(str) {
        return str
            .replace(/\s+/g, ' ')
            .trim();
    }

    // Función auxiliar para procesar y reemplazar los fragmentos del texto.
    function processRule(rule) {
        let descriptionEscaped = rule.description.replace(/"/g, '&quot;');
        // Eliminar la parte 'X' y lo que sigue, dejando solo el término base
        let ruleConceptBase = normalizeString(rule.concept.replace(/X.*$/, ''));
        // Regex para buscar el término base seguido de números y opcional '+'
        let regex = new RegExp(`\\b${ruleConceptBase}(\\d*)(\\+?)\\b`, 'gi');

        // Reemplazar las coincidencias en el texto con el HTML del tooltip
        text = text.replace(regex, (match, number, plus) => {
            let finalConcept = rule.concept.replace(/X\+?/, number + (plus ? '+' : ''));
            return `<span class="link-tooltip" data-toggle="tooltip" title="${descriptionEscaped}">${finalConcept}</span>`;
        });
    }

    if (!text || typeof text !== 'string') {
        text = ''; // Asegura que text sea una cadena vacía si no es una cadena o si es falsy.
    }

    // Normaliza el texto principal para asegurar coincidencias consistentes
    text = normalizeString(text);

    // Iterar sobre cada regla y procesarla en el texto
    Object.keys(specialRules).forEach(key => {
        if (specialRules.hasOwnProperty(key)) {
            processRule(specialRules[key]);
        }
    });

    return text;
}



function renderTacOps(data, specificTacop = null) {
    let html = '';
    const container = document.getElementById('tacopsContainer');

    if (container) {
        html += '<div class="row">';

        // Recorrer el array de TacOps
        for (const tacopName in data) {
            const tacop = data[tacopName];
            const faction = tacop.faction || 'recon'; // Usar 'recon' como valor predeterminado
            const action = tacop.action || 'Sin datos';
            const additionalRules = tacop['additional-rules'] || null;
            const victoryPoints = tacop['victory-points'] || null;
            const mission = tacop.mission || null;
            const missionTitle = tacop['mission-title'] || 'Mission Action';
            const missionAp = tacop['mission-ap'] || '1';
            const tacopNameTranslated = tacop.tacop_name || tacopName; // Nombre traducido

            // Generar el HTML para cada TacOp
            html += `<div class='col-xs-12 col-md-6 col-lg-4 text-center p-2'>`;
            html += `<div id='${tacopName}' class='tacop card ${faction} ${faction}-icon'>`;
            html += `<div class='archetype position-relative'>${faction}</div>`;
            html += `<div class='middle'>`;
            html += `<h2 class='name'>${tacopNameTranslated}</h2>`; // Usar el nombre traducido
            html += `<div class='mission-container pt-0'>`;

            // Sección 1: Action (Reveal)
            html += `<div class='victory-points'>`;
            html += `<div class='sub-header'>Reveal</div>`;
            html += action;
            html += `</div>`;

            // Sección 2: Additional Rules
            if (additionalRules) {
                html += `<div class='victory-points'>`;
                html += `<div class='sub-header'>Additional Rules</div>`;
                html += additionalRules;
                html += `</div>`;
            }

            // Sección 3: Mission Action (si existe)
            if (mission) {
                html += `<div class='sub-header mt-3'>Mission Action</div>`;
                html += `<div class='header'>`;
                html += `<div>${missionTitle}</div>`;
                html += `<div class='ap-box'>${missionAp} APL</div>`;
                html += `</div>`;
                html += `<div class='content'>${mission}</div>`;
            }

            // Sección 4: Victory Points (si existe)
            if (victoryPoints) {
                html += `<div class='victory-points'>`;
                html += `<div class='sub-header'>Victory Points</div>`;
                html += victoryPoints;
                html += `</div>`;
            }

            html += `</div></div></div></div>`; // Cerrar las etiquetas
        }

        html += '</div>';

        container.innerHTML = html; // Renderizar en el contenedor
    }
}




function renderPloys(data, specificPloy = null) {
    let html = '';
    const container = document.getElementById('ploysContainer');
    if (container) {
        html += '<div class="row">';
        const title = specificPloy ? `<div class='col-xs-12 p-2 text-center'>` : `<div class='col-xs-12 col-sm-6 col-lg-4 p-2 text-center'>`;

        const createPloyHtml = (ploy, type) => {
            if (specificPloy && ploy.id_ploy.toString() !== specificPloy) return '';

            return `${title}
                        <div id='${ploy.id_ploy}' class='ploy' data-type='${ploy.type}'>
                            <div class='${type} position-relative d-flex justify-content-between'>
                                <span class='ploy-name'>${ploy.name}</span>
                                <span class='ploy-cps'>${ploy.cps}</span>
                            </div>
                            <div class='middle'>
                                <div class="description py-2 px-1">${ploy.description}</div>
                            </div>
                        </div>
                    </div>`;
        };

        const strategicPloys = data.filter(ploy => ploy.type === 'strategic');
        const tacticalPloys = data.filter(ploy => ploy.type === 'tactical');

        strategicPloys.forEach(ploy => {
            html += createPloyHtml(ploy, 'gambit-title');
        });
        tacticalPloys.forEach(ploy => {
            html += createPloyHtml(ploy, 'firefight-title');
        });

        html += '</div>';

        if (specificPloy) {
            $('#modal-faction-content').html(html);
        } else {
            container.innerHTML = html;
        }
    }
}

function createEquipoHtml(item) {
    // Iniciamos el HTML con un contenedor
    let html = `<div class='col-xs-12 col-sm-6 col-lg-4 p-2 text-center'>
                    <div id='${item.id_equipment}' class='ploy'>
                        <div class='archetype equipos position-relative d-flex justify-content-between'>
                            <span class='equipo-name border fw-semibold border-dark w-100 p-2 text-uppercase'>${item.title || item.name}</span>
                        </div>
                        <div class='middle'>`;

    // Descripción
    if (item.description) {
        html += `<div class="description py-2 px-1">${item.description}</div>`;
    }

    // Ejemplos (si existen)
    if (item.examples && item.examples.length > 0) {
        html += `<div class="examples-section">`;
        html += `<div class="row rules-examples">`;
        item.examples.forEach(example => {
            html += `<div class="col-12 rules-example mb-2">${example}</div>`;
        });
        html += `</div></div>`;  // Cerramos la sección de ejemplos
    }

    // Pasos (si existen)
    if (item.steps && item.steps.length > 0) {
        html += `<div class="steps-section">`;
        html += `<h4>Steps:</h4>`;
        item.steps.forEach(step => {
            html += `<p class="step">${step}</p>`;
        });
        html += `</div>`;  // Cerramos la sección de pasos
    }

    // Cerrar el div de la clase 'middle' y el contenedor principal
    html += `</div></div></div>`;

    return html;
}


// Luego de definir createEquipoHtml, renderEquipo puede llamarla
function renderEquipo(data, extraSection = null) {
    let html = '';
    const container = document.getElementById('equipoContainer');
    if (container) {
        // Renderizamos los equipos originales
        html += '<div class="row">';
        data.forEach(equipo => {
            html += createEquipoHtml(equipo);  // Reutilizamos para los equipos
        });
        html += '</div>';

        // Si existe una sección adicional (como gequipment o universal), la añadimos
        if (extraSection) {
            html += `<div class="row mt-4 basic-rules">
                        <h3 class="col-12 text-center text-uppercase section">${extraSection.section}</h3>
                     </div>`;
            if (extraSection.intro) {
                html += `<div class='col-12 intro mb-3'><p>${extraSection.intro}</p></div>`;
            }

            html += '<div class="row">';
            extraSection.rules.forEach(rule => {
                html += createEquipoHtml(rule);  // Reutilizamos para las reglas adicionales
            });
            html += '</div>';
        }

        container.innerHTML = html;
    }
}


function renderRacial(data) {
    let html = '';
    const container = document.getElementById('racialContainer');
    if (container) {
        const dataRacial = data["racial"];
        const dataArchetype = data["archetype"];

        const racialTeam = dataRacial.filter(racial => racial.type === 'team');
        const racialRacial = dataRacial.filter(racial => racial.type === 'racial');

        const createTeamHtml = (team) => {
            return `<div class='col-xs-12 col-md-9 p-2 mx-auto'>
                        <div id='${team.id_racial}' class='tacop basic-rules' style="position: relative;">
                            <div class='section racial-name'>
                                <span>${team.name}</span>
                            </div>
                            <div class='middle'>
                                <div class="description p-2">${team.description}</div>
                            </div>
                        </div>
                    </div>`;
        };

        const createRacialHtml = (racial) => {
            return `<div class='col-xs-12 col-md-9 p-2 mx-auto'>
                        <div id='${racial.id_racial}' class='tacop card security' style="position: relative;">
                            <div class='archetype equipos position-relative d-flex justify-content-between'>
                                <span class='racial-name'>${racial.name}</span>
                            </div>
                            <div class='middle'>
                                <div class="description py-2">${racial.description}</div>
                            </div>
                        </div>
                    </div>`;
        };

        const createArchetypeHtml = (archetype) => {
            const archetypeIcons = {
                "infiltration": {
                    icon: "./img/infiltration.svg",
                    color: "var(--colour-infiltration)"
                },
                "seek-destroy": {
                    icon: "./img/seek_destroy.svg",
                    color: "var(--colour-seek-destroy)"
                },
                "recon": {
                    icon: "./img/recon.svg",
                    color: "var(--colour-recon)"
                },
                "security": {
                    icon: "./img/security.svg",
                    color: "var(--colour-security)"
                }
            };

            const archetypeElements = archetype.archetypes.map((type, index) => {
                const { icon, color } = archetypeIcons[type] || {};
                const name = archetype.archetypesNames[index]
                    .replace(/([a-z])([A-Z])/g, '$1&shy;$2')
                    .replace(/([aeiou])([^aeiou])/g, '$1&shy;$2');

                return `
                    <div class="archetype-item text-center" style="background-color: ${color}; padding: 10px; width: 100px; margin: 5px;">
                        <img src="${icon}" alt="${name}" style="width: 60px; height: 60px; margin-bottom: 5px; filter: brightness(0) saturate(100%) invert(1);">
                        <span class="archetype-label" style="color: white; font-size: 1em; text-transform: uppercase; display: block; hyphens: auto;">${name}</span>
                    </div>`;
            }).join('');

            return `<div class='col-xs-12 col-md-9 p-2 mx-auto'>
                        <div id='#archetype' class='tacop basic-rules'>
                            <div class='section racial-name mb-2'>
                                <span>${archetype.archetypeLang}</span>
                            </div>
                            <div class='middle d-flex justify-left'>
                                ${archetypeElements}
                            </div>
                        </div>
                    </div>`;
        };

        html += '<div class="row">';
        html += createArchetypeHtml(dataArchetype);
        racialTeam.forEach(team => {
            html += createTeamHtml(team);
        });
        racialRacial.forEach(racial => {
            html += createRacialHtml(racial);
        });
        html += '</div>';
        container.innerHTML = html;

        // Aplicar el fondo dinámicamente SOLO a los bloques creados por createRacialHtml
        racialTeam.forEach(racial => {
            const element = document.getElementById(racial.id_racial);
            if (element) {
                const factionIcon = `../img/faction_icons/${racial.faction}.svg`;
                element.style.position = 'relative';
                
                // Usar un pseudo-elemento o un div adicional para aplicar el icono como fondo con opacidad
                const backgroundOverlay = document.createElement('div');
                backgroundOverlay.style.position = 'absolute';
                backgroundOverlay.style.top = '42px';
                backgroundOverlay.style.left = '0';
                backgroundOverlay.style.width = '100%';
                backgroundOverlay.style.height = '100%';
                backgroundOverlay.style.opacity = '0.08';
                backgroundOverlay.style.backgroundImage = `url(${factionIcon})`;
                backgroundOverlay.style.backgroundSize = '80%';
                backgroundOverlay.style.backgroundPosition = 'top';
                backgroundOverlay.style.backgroundRepeat = 'no-repeat';
                backgroundOverlay.style.filter = 'invert(42%) sepia(96%) saturate(1000%) hue-rotate(-25deg) brightness(100%) contrast(100%)';
                backgroundOverlay.style.pointerEvents = 'none';
                backgroundOverlay.style.zIndex = '0';

                element.appendChild(backgroundOverlay);

                // Asegurarse de que el contenido textual esté por encima del fondo
                const contentElements = element.querySelectorAll('.section, .middle');
                contentElements.forEach(el => {
                    el.style.position = 'relative';
                    el.style.zIndex = '1';
                });
            }
        });
    }
}


// Función para verificar y deshabilitar una pestaña si los datos están vacíos
function checkAndDisableTab(data, tabSelector) {
    if (data.length === 0 || $.isEmptyObject(data)) {
        $(tabSelector).addClass('disabled').attr('disabled', 'disabled');
    } else {
        $(tabSelector).removeClass('disabled').removeAttr('disabled');
    }
}

function getCachedData(key) {
    var cachedData = localStorage.getItem(key);
    if (cachedData) {
        return JSON.parse(cachedData);
    }
    return null;
}

function setCachedData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function registrarAcceso(tipo, faccion_player) {
    $.ajax({
        type: "POST",
        url: "./fun/registrar_acceso_facciones.php",
        data: { 
            seccion: tipo, 
            faccion: faccion_player 
        }
    });
}

$(document).on("click", "#factions-container .draggable", function(event) {
    var factionId = $(this).data("faction");
    window.location.hash = "#factions-tab-pane?faction=" + factionId;

    var triggerEl = document.getElementById('factions-tab');
    if (triggerEl) {
        var tabTrigger = new bootstrap.Tab(triggerEl);
        tabTrigger.show();
    }
});
