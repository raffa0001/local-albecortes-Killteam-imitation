var TP1 = 0;
var TP2 = 1;
var TP3 = 1;
var TP4 = 1;
var favTacops;

var pusher;
var channel;
let sentUpdates = [];

var editableGame = true;

function createDefaultGlobalData() {
	return {
		ext_codigo:"",
		index:"",
		faccion_player_1:"blank",
		faccion_player_2:"blank",
		cp_player_1:3,
		cp_player_2:3,
		primary_player_1:0,
		prim_tp2_player_1: 0,
		prim_tp3_player_1: 0,
		prim_tp4_player_1: 0,
		primary_player_2:0,
		prim_tp2_player_2: 0,
		prim_tp3_player_2: 0,
		prim_tp4_player_2: 0,
		tacops_tp2_player_1:0,
		tacops_tp3_player_1:0,
        tacops_tp4_player_1:0,
		tacops_tp2_player_2:0,
		tacops_tp3_player_2:0,
        tacops_tp4_player_2:0,
		idtacop_player_1: 0,
		idtacop_player_2: 0,
        primary_player_1: 0,
        primary_player_2: 0,
        endpoints_prim_player_1: 0,
        endpoints_tac_player_1: 0,
        endpoints_kill_player_1: 0,
        endpoints_prim_player_2: 0,
        endpoints_tac_player_2: 0,
        endpoints_kill_player_2: 0,
        miniatures_to_kill_player_1: 0,
        miniatures_killed_player_1: 0,
        miniatures_to_kill_player_2: 0,
        miniatures_killed_player_2: 0,
        killgrade_player_1: 0,
        killgrade_win_player_1: 0,
        killgrade_player_2: 0,
        killgrade_win_player_2: 0,
        init_tp_1: 0,
		init_tp_2: 0,
		init_tp_3: 0,
		init_tp_4: 0,
		time_player_1:0,
		time_player_2:0,
		active_player:0,
		counting_direction: "up",
		terrain_type: "open-terrain",
		active_tp:1,
		editable:1
	};
}

function createDefaultGlobalColors() {
	return {
        defaultPrimaryPlayer1: "#ae0707",
        defaultPrimaryPlayer2: "#103252",
        defaultSecondaryPlayer1: "#dea9a9",
        defaultSecondaryPlayer2: "#bacad8",
        defaultPlatformPrimary: "#0b6be1",
        defaultChromaColor: "#ffffff"
	};
}

var globalData = createDefaultGlobalData();
var globalColors = createDefaultGlobalColors();

var tacops1_player_1 = 0;
var tacops2_player_1 = 0;
var tacops3_player_1 = 0;
var tacops1_player_2 = 0;
var tacops2_player_2 = 0;
var tacops3_player_2 = 0;

let startTime1, startTime2;
let elapsedTime1 = 0, elapsedTime2 = 0;
let timerInterval1, timerInterval2;
let root = document.documentElement;

let usersData = [];
var currentRow;


$(document).ready(function() {
    // Configuración del idioma basado en la cookie
    if (check_cookie_name("killteam_language")) {
        var lang = getCookie("killteam_language");
        $(".lang-flags").val(lang);
    }

    // Configuración de la pestaña activa basada en la cookie
    if (check_cookie_name("killteam_tab")) {
        var killteam_tab = getCookie("killteam_tab");
        var triggerEl = document.getElementById(killteam_tab + "-tab");

        // Comprobamos si triggerEl existe
        if (triggerEl) {
            var tabTrigger = new bootstrap.Tab(triggerEl);
            bootstrap.Tab.getInstance(triggerEl).show();
        } else {
            // Si no, usamos el tab por defecto
            triggerEl = document.getElementById("Planner-tab");
            if (triggerEl) {
                var tabTrigger = new bootstrap.Tab(triggerEl);
                bootstrap.Tab.getInstance(triggerEl).show();
            }
        }
    } else {
        var triggerEl = document.getElementById("Planner-tab");
        if (triggerEl) {
            var tabTrigger = new bootstrap.Tab(triggerEl);
            bootstrap.Tab.getInstance(triggerEl).show();
        }
    }

    // Detectar la pestaña activa al cargar la página
    const activeTab = $('#ktToolkitMainTab .nav-link.active').attr('id'); // Obtiene el ID de la pestaña activa
    if (activeTab) {
        const initialTabName = activeTab.split('-')[0]; // Extrae el nombre de la pestaña desde el ID
        cargarContenido(initialTabName); // Carga el contenido de la pestaña activa
    }

    // Evento que se activa al cambiar de pestaña
    $('#ktToolkitMainTab button[data-bs-toggle="tab"]').on('shown.bs.tab', function (e) {
        const currentTab = e.target.id.split("-")[0]; // Extrae el nombre de la pestaña desde el ID
        setCookie("killteam_tab", currentTab, 30);
        cargarContenido(currentTab); // Carga el contenido solo de la pestaña activa
        adjustHeaderForOrientation(); // Ajusta el encabezado en función de la orientación
    });

    // Otras configuraciones iniciales
    updateMissions();
    aplicarColoresPersonalizados();

    // Configuración del modo oscuro
    if (localStorage.getItem('darkMode') === 'true') {
        $('body').addClass('dark-mode');
    }
    updateButtonIcon();

    $('#toggleDarkMode').click(function() {
        $('body').toggleClass('dark-mode');
        localStorage.setItem('darkMode', $('body').hasClass('dark-mode'));
        updateButtonIcon();
    });

    // Comprobación de la versión del servidor
    $.get('./fun/version.php', function(response) {
        try {
            const serverVersion = response.version.trim();
            const alertMessage = response.message;
            const localVersion = localStorage.getItem('appVersion');

            if (serverVersion !== localVersion) {
                console.log('Nueva versión detectada. Limpiando caché ...');
                limpiarDatosDeTodasLasFacciones();
                localStorage.setItem('appVersion', serverVersion);
                showAlert(alertMessage, 'success');
            } else {
                console.log('No se detectaron cambios de versión.');
            }
        } catch (error) {
            console.error('Error processing response:', error);
            console.error('Response text:', response);
        }
    }).fail(function(jqXHR, textStatus, errorThrown) {
        console.error('Error al obtener la versión desde el servidor:', textStatus, errorThrown);
        console.error('Response text:', jqXHR.responseText);
    });

    // Ajuste inicial del encabezado
    adjustHeaderForOrientation();

    // Ajustar en el cambio de orientación del dispositivo y en el cambio de tamaño de la ventana
    $(window).on('orientationchange resize', function() {
        adjustHeaderForOrientation();
    });
});

// Función para actualizar el ícono del botón de acuerdo al modo
function updateButtonIcon() {
    if ($('body').hasClass('dark-mode')) {
        // Modo oscuro activado, cambia al ícono de la luna
        $('#toggleDarkMode').html('<i class="bi bi-moon-stars-fill"></i>');
    } else {
        // Modo claro activado, cambia al ícono del sol
        $('#toggleDarkMode').html('<i class="bi bi-brightness-high-fill"></i>');
    }
}


function ajustarAlturaMatchTabPane() {
    var alturaVentana = window.innerHeight;
    var header = document.getElementById('app-header');
    var alturaHeader = header.offsetHeight;

    // Comprobar si el header está visible
    var esHeaderVisible = window.getComputedStyle(header).display !== 'none';

    var alturaDisponible = esHeaderVisible ? alturaVentana - alturaHeader : alturaVentana;

    var matchTabPane = document.getElementById('match-tab-pane');
    matchTabPane.style.height = alturaDisponible + 'px';
}

function limpiarDatosDeTodasLasFacciones() {
    const tipos = ['faccion', 'tacops', 'ploys', 'equipo', 'racial', 'principles', 'actions', 'weapons', 'terrain', 'gequipment'];
    for (let i = 0; i < localStorage.length; i++) {
        const clave = localStorage.key(i);
        const esDatoFaccion = tipos.some(tipo => clave.startsWith(tipo + 'Data_'));
        if (esDatoFaccion) {
            localStorage.removeItem(clave);
            i--;
        }
    }
}

function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

function isMatchTabVisible() {
    return $('#match-tab-pane').is(':visible');
}

function adjustHeaderForOrientation() {
    if (isMobileDevice() && isMatchTabVisible()) {
        // Verifica si el dispositivo está en orientación horizontal
        if (window.matchMedia("(orientation: landscape)").matches) {
            $('#app-header').hide();
        } else {
            $('#app-header').show();
        }
    } else {
        $('#app-header').show();
    }

    var alturaVentana = window.innerHeight;
    var header = document.getElementById('app-header');
    if (header) { // Comprobar si el elemento header existe
        var alturaHeader = header.offsetHeight;
        // Comprobar si el header está visible
        var esHeaderVisible = window.getComputedStyle(header).display !== 'none';
        var alturaDisponible = esHeaderVisible ? alturaVentana - alturaHeader : alturaVentana;
    } else {
        var alturaDisponible = alturaVentana; // Si no hay header, usa la altura completa de la ventana
    }
    
    var matchTabPane = document.getElementById('match-tab-pane');
    if (matchTabPane) { // Asegúrate también de que matchTabPane exista
        matchTabPane.style.height = alturaDisponible + 'px';
    }
}


// Ajustar en el cambio de orientación del dispositivo y en el cambio de tamaño de la ventana
$(window).on('orientationchange resize', function() {
    adjustHeaderForOrientation();
});

function gotoAppTab (tabName) {
	var triggerEl = $(tabName);
    if (triggerEl) {
        var tabTrigger = new bootstrap.Tab(triggerEl);
        bootstrap.Tab.getInstance(triggerEl).show();
    }	
}

$(window).scroll(function() {
    var header = $('#app-header'); // Asegúrate de que este es el ID correcto de tu header
    var headerHeight = header.outerHeight(); // Altura del header
    var scrollPosition = $(window).scrollTop();
    var startHidingPosition = 50; // Ajusta este valor según sea necesario
    if (scrollPosition > startHidingPosition) {
        var newPosition = startHidingPosition - scrollPosition;
        newPosition = Math.max(newPosition, -headerHeight);
        header.css('transform', 'translateY(' + newPosition + 'px)');
    } else {
        header.css('transform', 'translateY(0px)');
    }
});


$(document).on("change", ".gametype-radio-input", function(e) {
    updateGameType();
    updateMissions(true);
});

$(document).off('click', '#Generate_mission').on("click", "#Generate_mission", function(e) {
    updateMissions(true);
});

function updateGameType() {
    $('.gametype-radio-input').each(function() {
        var isChecked = $(this).is(':checked');
        var colorImage = $(this).next('label').find('.color');
        var bwImage = $(this).next('label').find('.bw');

        // Si el radio está seleccionado, mostrar la imagen a color y ocultar la de blanco y negro
        if(isChecked) {
            colorImage.removeClass('d-none');
            bwImage.addClass('d-none');
        } else {
            colorImage.addClass('d-none');
            bwImage.removeClass('d-none');
        }
    });
    var gametype = $('input[name="game_type"]:checked').val();
    if (gametype == "open") {
        $("#esceno-select").show();
    }else {
        $("#esceno-select").hide();
    }

}

function updateMissions(force = false) {
    var mission, map, esceno, gametype;

    if (check_cookie_name("killteam_missions_v4") && !force) {
        var missionsData = JSON.parse(getCookie("killteam_missions_v4"));
        gametype = missionsData[0];
        mission = missionsData[1];
        map = missionsData[2];
        esceno = missionsData[3];

        $("#esceno-select").val(esceno);
        $('input[name="game_type"][value="' + gametype + '"]').prop("checked", true);

    } else {
        mission = getRndInteger(1, 10);
        gametype = $('input[name="game_type"]:checked').val();
        esceno = $("#esceno-select").val() || "volkus";

        if (gametype == "open") {
            map = getRndInteger(1, 13);
        } else if (gametype == "close" || gametype == "tw") {
            map = getRndInteger(1, 7);
        } else {
            map = getRndInteger(1, 13);
        }

        var arrMissions = [gametype, mission, map, esceno];
        var json_str = JSON.stringify(arrMissions);
        setCookie("killteam_missions_v4", json_str, 30);
    }

    $('.crit-op').each(function(i, obj) {
        if ((i + 1) != mission) {
            if (obj.id && obj.id.trim() !== "") {
                $("#" + obj.id).hide();
            } else {
                console.error("ID inválido o vacío:", obj.id);
            }
        } else {
            $("#" + obj.id).show();
        }
    });

    updateGameType();
    
    $(".volkus-play, .open-play, .tw-play, .itd-play, .bd-play, .map-legend-volkus").hide();
    if (gametype == "open") {
        var missionSelect = $('.open-play:not(:hidden)').data('mission');
        if (esceno == "volkus") {
            updateMapDisplay('.volkus-play', map); 
            $(".map-legend-volkus").show();
        }else {
            updateMapDisplay('.open-play', map); 
        }

    } else if (gametype == "close") {
        $("#esceno-card, #esceno-select").hide();
        updateMapDisplay('.itd-play', map); 
    }else if (gametype == "tw") {
        $("#esceno-card, #esceno-select").hide();
        updateMapDisplay('.tw-play', map); 
    } else {
        $("#esceno-card, #esceno-select").hide();
        updateMapDisplay('.bd-play', map); 
    }

    // Implementa esta función si necesitas actualizar dinámicamente el contenido basado en la selección de mapas
    function updateMapDisplay(selector, selectedMap) {
        $(selector).each(function(i, obj) {
            if (i + 1 != selectedMap) {
                $("#" + obj.id).hide();
            } else {
                $("#" + obj.id).show();
            }
        });
    }
    // Inicializar viewer.js
    initializeViewer();
}

function updateCarousel(maps) {
    var carouselInner = $('.carousel-inner');
    carouselInner.find('.carousel-item').remove(); // Elimina los elementos antiguos

    maps.slice(0, 10).forEach(function(map, index) { 
        var itemClass = (index === 0) ? 'carousel-item active' : 'carousel-item';
        var imageUrl = 'https://kt3.albecortes.com/img/community_maps/' + map.image_hash + '.png';
        var isOwner = map.role === 'owner';
        var disabledClass = isOwner ? '' : 'disabled-link';
        var visibility = map.is_public === "1" ? 'Unlocked' : 'Locked';
        var userRating = parseInt(map.user_rating) || 0;

        var carouselItem = $(`
            <div class="${itemClass}">
                <div class="dashboard-card m-1 p-0">
                    <div class="dashboard-card-header ps-3 pe-3 d-flex justify-content-between align-items-center">
                        ${map.mission}
                        <div class="dropdown">
                            <button class="btn btn-link link-light btn-sm p-0" type="button" id="dropdownMenuButton-${map.id}" data-bs-toggle="dropdown" aria-expanded="false">
                                <i class="bi bi-three-dots-vertical"></i>
                            </button>
                            <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton-${map.id}">
                                <li><a class="dropdown-item ${disabledClass}" href="#" data-mapid="${map.id}">Delete</a></li>
                                <li><a class="dropdown-item ${disabledClass}" href="#" data-mapid="${map.id}" data-visibility="${map.is_public}">Change Visibility</a></li>
                            </ul>
                        </div>
                    </div>
                    <div class="dashboard-card-body p-1 position-relative img-viewer-container">
                        <img src="${imageUrl}" class="card-img-top" alt="Mapa">
                        <div class="dashboard-card-text ps-2">
                            <p class="card-text mb-0 mt-1 small fw-medium">${parseFloat(map.avg_rating).toFixed(1)}<i class="bi bi-star-fill ms-1 me-1"></i> (${map.num_votes})</p>
                            <p class="card-text mb-0 fst-italic"><i class="bi bi-person-fill-up"></i><span class="small ps-2">${map.nombre_usuario}</span></p>
                        </div>
                        <div id="mapid-${map.id}" class="map-rating">
                            ${[...Array(5)].map((_, i) => `<i class="bi bi-star${i < userRating ? '-fill' : ''}"></i>`).join('')}
                        </div>
                        <div class="map-visibility small">${visibility}<i class="bi bi-${map.is_public === "1" ? "unlock" : "lock"}-fill ms-2"></i></div>
                    </div>
                </div>
            </div>
        `);
        carouselInner.append(carouselItem);

        loadImageWithRetry(carouselItem.find('img'), 3, 2000); 
    });
}



function handleCarouselArrows(show) {
    if (show) {
        $('.carousel-control-prev, .carousel-control-next').show();
    } else {
        $('.carousel-control-prev, .carousel-control-next').hide();
    }
}


$(document).off('click', '#Reset').on("click", "#Reset", function(e) {
	$(".open-play, .itd-play, .itd-as-play, .card, .crit-op").show();
	$("#esceno-card").hide();
});

$(document).off('click', '.gotomission').on("click", ".gotomission", function(e) {
	var someTabTriggerEl = document.querySelector('#Mission-tab');
	var tab = new bootstrap.Tab(someTabTriggerEl);
	tab.show();
});

$(document).off('click', '.gototacops').on("click", ".gototacops", function(e) {
	var someTabTriggerEl = document.querySelector('#Tacops-tab');
	var tab = new bootstrap.Tab(someTabTriggerEl);
	tab.show();
});

$(document).off('click', '.gotoplay').on("click", ".gotoplay", function(e) {
	var someTabTriggerEl = document.querySelector('#Partida-tab');
	var tab = new bootstrap.Tab(someTabTriggerEl);
	tab.show();
});

$('#ktToolkitMainTab button[data-bs-toggle="tab"]').on('shown.bs.tab', function (e) {
    var current_tab = e.target.id.split("-")[0];
    setCookie("killteam_tab", current_tab, 30);
    cargarContenido(current_tab); 
    adjustHeaderForOrientation();
});


$(document).off('click', '#shareModalCheckJoin').on("click", "#shareModalCheckJoin", function(event) {
	conectwithfriend();
});

$(document).off('click', '#copyModalCheckJoin').on("click", "#copyModalCheckJoin", function(event) {
	copyModalCheckJoin();
});


$(document).off('click', '#menu-close').on("click", "#menu-close", function(event) {
    var tabs = $("#myTab");
    tabs.addClass("d-none");
    tabs.removeClass("d-flex");
});

// Función para ocultar el menú
function hideMenu() {
    var tabs = $("#myTab");
    tabs.addClass("d-none");
    tabs.removeClass("d-flex");
}

$(document).off('click', '#menu-toggle').on("click", "#menu-toggle", function(event) {
    var tabs = $("#myTab");
    if (tabs.hasClass("d-none")) {
        tabs.removeClass("d-none");
        tabs.addClass("d-flex");
    } else {
        tabs.addClass("d-none");
        tabs.removeClass("d-flex");
    }
});

// Evento al seleccionar una opción del menú
$('.nav-link').on('click', function(){
    var offCanvas = bootstrap.Offcanvas.getInstance(document.getElementById('bdSidebar'));
    if(offCanvas) {
        offCanvas.hide();
    }
});


function updateFavTacops () {
	if (check_cookie_name("killteam_fav_tacop")) {
		var cookieFavTacops = getCookie("killteam_fav_tacop");
		var arrFavTacops = JSON.parse(cookieFavTacops);	
	    $(".tacop.card").each(function() {
			for (var i = 0; i < arrFavTacops.length; i++) {
	       		if($(this).attr('id') == arrFavTacops[i]) {
	       			$(this).find(".gototacops").removeClass("bi-heart").addClass("bi-heart-fill");
	       		}
			}	
	    });	
	}
}

$(document).off('click', '#tacopsFilterSelect').on("change", "#tacopsFilterSelect", function(event) {
	updateTacopsFilter();
});

$(document).off('click', '.tacop i').on("click", ".tacop i", function(event) {
	
	var arrFavTacops = [];

	if (check_cookie_name("killteam_fav_tacop")) {
		var cookieFavTacops = getCookie("killteam_fav_tacop");
		arrFavTacops = JSON.parse(cookieFavTacops);
	}
	var tacopName = $(this).parent().parent().attr('id');

	if($(this).hasClass("bi-heart")){
		$(this).removeClass("bi-heart").addClass("bi-heart-fill");
		arrFavTacops.push(tacopName);
	}else {
		$(this).removeClass("bi-heart-fill").addClass("bi-heart");
		var arrFavTacopsAux = [];
		for (var i = 0; i < arrFavTacops.length; i++) {
			if(arrFavTacops[i] != tacopName){
				arrFavTacopsAux.push(tacopName);
			}
		}
		arrFavTacops = arrFavTacopsAux;
	}
	var json_str = JSON.stringify(arrFavTacops);
	setCookie("killteam_fav_tacop",json_str, 30);

});

$(document).off('click', '#FavTacops-switch').on("click", "#FavTacops-switch", function(event) {

	if ($('#FavTacops-switch').is(":checked")) {
		$('#tacopsFilter').hide();
	    $(".tacop .archetype .bi-heart").each(function() {
	    	$(this).parent().parent().parent().addClass("d-none");
	    });			
	    $(".tacop .archetype .bi-heart-fill").each(function() {
	    	$(this).parent().parent().parent().removeClass("d-none");
	    });	
	   	setCookie("killteam_fav_tacop_switch","false", 30);
	}else {
		setCookie("killteam_fav_tacop_switch","true", 30);
		$('#tacopsFilter').show();
		updateTacopsFilter();
	}
});


function updateTacopsFilter() {
	var varToFilter = $("#tacopsFilterSelect").val();
    $(".tacop").each(function() {
    	$(this).parent().addClass("d-none");
    });	
    var varToFilterClass = "";
    if(varToFilter != ""){
    	varToFilterClass = varToFilterClass + "." + varToFilter;
    }
    $(".tacop" + varToFilterClass).each(function() {
    	$(this).parent().removeClass("d-none");
    });			
}


window.getCookie = function(name) {
		var match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
		if (match) return match[2];
}

function check_cookie_name(name) {
	var match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
	if (match) {
		return true;
	}
	else{
		return false;
	}
}

function setCookie(cname, cvalue, exdays) {
    var d = new Date();
    d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
    var expires = "expires=" + d.toUTCString();
    document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}


// hide url bar

(function() {
				
		var win = window, doc = win.document;

		// If there's a hash, or addEventListener is undefined, stop here
		if ( !location.hash || !win.addEventListener ) {

				//scroll to 1
				window.scrollTo( 0, 1 );
				var scrollTop = 1,

				//reset to 0 on bodyready, if needed
				bodycheck = setInterval(function(){
						if( doc.body ){
								clearInterval( bodycheck );
								scrollTop = "scrollTop" in doc.body ? doc.body.scrollTop : 1;
								win.scrollTo( 0, scrollTop === 1 ? 0 : 1 );
						} 
				}, 15 );

				if (win.addEventListener) {
						win.addEventListener("load", function(){
								setTimeout(function(){
										//reset to hide addr bar at onload
										win.scrollTo( 0, scrollTop === 1 ? 0 : 1 );
								}, 0);
						}, false );
				}
		}

})();

function showAlert(message, type) {
    var alertHtml = '<div class="alert alert-' + type + ' alert-dismissible fade show" role="alert">' + 
                    message + 
                    '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button></div>';

    var $alertsContainer = $('#alertsContainer');
    $alertsContainer.html(alertHtml);

    // Muestra el alert deslizándolo hacia arriba
    $alertsContainer.css('transform', 'translateY(0)');

    // Espera 5 segundos, luego oculta el alert deslizándolo hacia abajo
    setTimeout(function() {
        $alertsContainer.css('transform', 'translateY(100%)');
    }, 2000);
}


// Función para cargar el contenido de cualquier pestaña
function cargarContenido(tabName) {
    $.ajax({
        type: 'POST',
        url: './blocks/' + tabName.toLowerCase() + '.php',
        datatype: 'html',
        data: {ajaxType: 'html'}
    }).done(function(data) {
  		$('#small-results-panel').removeClass("d-none");       
        if(data != "") {
            var tabContentId = "#" + tabName.toLowerCase() + "-tab-pane";
            $(tabContentId).html(data);
            $('#small-results-panel').addClass("d-none");

            // Llama a una función de actualización específica si es necesario
            var updateFunction = "update" + tabName.charAt(0).toUpperCase() + tabName.slice(1);
            if (typeof window[updateFunction] === "function") {
                window[updateFunction]();
            }

            // Código específico para Tacops
            if (tabName.toLowerCase() === 'tacops') {
				updateFavTacops();
            }

            // Código específico para Tacops
            if (tabName.toLowerCase() === 'games') {
                loadgame();
            }

            // Código específico para Tacops
            if (tabName.toLowerCase() === 'maps') {
                loadMapsCreator();
            }

            // Código específico para Tacops
            if (tabName.toLowerCase() === 'mission') {
                updateMissions();
            }

            // Si el contenido cargado es bcp, entonces ejecuta el script bcp_ajax.js
            if (tabName.toLowerCase() === 'settings') {
                $.getScript('./js/settings_ajax.js?v3.99', function() {
                    loadUserProfile();
                });
            }        

			if (tabName.toLowerCase() === 'factions') {
				loadFactionDataGeneral();
			}

            if (tabName.toLowerCase() === 'ktrules') {
                loadRulesDataGeneral();
            }

            if (tabName.toLowerCase() === 'tierlist') {
                loadIcons();
            }            

        }
    }).fail(function(jqXHR, textStatus, errorThrown) {
        // Manejo de errores
    });
}


$(document).off('click', '#loginButton').on("click", "#loginButton", function(e) {
    e.preventDefault();

    $.ajax({
        type: "POST",
        url: "fun/process_login.php",
        data: $(this).closest("form").serialize(),
        dataType: "json",
        success: function(response) {
            if (response.status === 'success') {
                // Construye la URL base de manera dinámica
                let baseUrl = `https://${window.location.hostname}/`;
                window.location.href = baseUrl;
            } else {
                showAlert(response.message, 'danger');
            }
        }
    });
});


$(document).off('click', '#registerButton').on("click", "#registerButton", function(e) {
    e.preventDefault();

    $.ajax({
        type: "POST",
        url: "fun/process_register.php",
        data: $(this).closest("form").serialize(),
        dataType: "json",
		    success: function(response) {
		        if (response.status === 'success') {
		            // Mostrar el mensaje de éxito
		            $("#registerSuccessMsg").html(response.message).show();
		            $("#registerErrorMsg").hide();
		        } else {
		            // Mostrar el mensaje de error
		            $("#registerErrorMsg").html(response.message).show();
		            $("#registerSuccessMsg").hide();
		        }
		    }
    });
});

$(document).off('click', '#resetPasswordButton').on("click", "#resetPasswordButton", function(e) {
    e.preventDefault();

    $.ajax({
        type: "POST",
        url: "fun/password_reset_request.php",
        data: $(this).closest("form").serialize(),
        dataType: "json",
		    success: function(response) {
		        if (response.status === 'success') {
		            // Mostrar el mensaje de éxito
		            $("#recoverSuccessMsg").html(response.message).show();
		            $("#recoverErrorMsg").hide();
		        } else {
		            // Mostrar el mensaje de error
		            $("#recoverErrorMsg").html(response.message).show();
		            $("#recoverSuccessMsg").hide();
		        }
		    }
    });
});

$(document).off('click', '#updatePasswordButton').on("click", "#updatePasswordButton", function(e) {
    e.preventDefault();
    
    $.ajax({
        type: "POST",
        url: "fun/process_update_password.php",
        data: $(this).closest("form").serialize(),
        dataType: "json",
        success: function(response) {
            if (response.status === 'success') {
                // Mostrar el mensaje de éxito
                $("#recoverSuccessMsg").html(response.message).show();
                $("#recoverErrorMsg").hide();

                // Construir la URL base de manera dinámica
                let baseUrl = `https://${window.location.hostname}/`;

                // Redirigir después de 1 segundo (1000 milisegundos)
                setTimeout(function() {
                    window.location.href = baseUrl;
                }, 1000);

            } else {
                // Mostrar el mensaje de error
                $("#recoverErrorMsg").html(response.message).show();
                $("#recoverSuccessMsg").hide();
            }
        }
    });
});


function getRndInteger(min, max) {
	return Math.floor(Math.random() * (max - min) ) + min;
}

$(document).off('change', '.lang-flags').on("change", ".lang-flags", function(event) {
    var lang = $(".lang-flags").val();
    $.ajax({
        type: 'POST',  
        url: './fun/getLang.php',
        dataType: "json",
        data: { lang: lang, mode: "updateLanSession" },
        success: function(response) {
            if (response.status === "success") {
                // Recarga la página para que todo el contenido se actualice en el idioma seleccionado
                setCookie("killteam_language", lang, 30);
                limpiarDatosDeTodasLasFacciones();
                showAlert(response.message, 'success');

                // Retrasar la recarga de la página por 1 segundos
                setTimeout(function() {
                    window.location.href = window.location.pathname;
                }, 1000);

            } else {
                showAlert(response.message, 'danger');
            }
        },
        error: function() {
            showAlert("Error en la llamada AJAX.", 'danger');
        }
    });
});


$(document).off('click', '#first-game').on("click", "#first-game", function(event) {
	var triggerEl = document.getElementById("Games-tab");
	var tabTrigger = bootstrap.Tab.getOrCreateInstance(triggerEl);
	tabTrigger.show();
});

$(document).off('click', '#see-more-maps').on("click", "#see-more-maps", function(event) {
	var triggerEl = document.getElementById("Maps-tab");
	var tabTrigger = bootstrap.Tab.getOrCreateInstance(triggerEl);
	tabTrigger.show();
});



$(document).ready(function() {

var alertFieldsContact = "";

    $('#btn-contact').click(function() {
        // Aquí puedes hacer una solicitud AJAX para obtener los textos del modal
        // Por ejemplo, podrías cargar el asunto y el cuerpo del mensaje desde el servidor
        $.ajax({
            url: './fun/process_contact.php', // URL del servidor para obtener textos
            type: 'POST',
            data: { mode: "getTexts" },
            success: function(response) {
                // Suponiendo que la respuesta es un objeto JSON con asunto y mensaje
                var data = JSON.parse(response);
                alertFieldsContact = data.alertFieldsContact;
                $('#contactModal').modal('show');
			    var tabs = $("#myTab");
			    tabs.addClass("d-none");
			    tabs.removeClass("d-flex");
            }
        });
    });

	$('#sendEmail').click(function() {
	    var subject = $('#subject').val().trim();
	    var message = $('#message-text').val().trim();
	    var isValid = true;

	    // Limpiar estados previos
	    $('#subject, #message-text').removeClass('is-invalid');

	    // Validación de campos vacíos
	    if (subject === '') {
	        $('#subject').addClass('is-invalid');
	        isValid = false;
	    }
	    if (message === '') {
	        $('#message-text').addClass('is-invalid');
	        isValid = false;
	    }

	    if (!isValid) {
	        showAlert(alertFieldsContact, 'warning');
	        return; // Detiene la función si hay campos vacíos
	    }

        // Enviar datos al servidor para enviar el email
        $.ajax({
            url: './fun/process_contact.php', // URL del servidor para enviar email
            type: 'POST',
            data: { mode: "sendEmail", subject: subject, message: message },
            success: function(response) {
                var res = JSON.parse(response);
                if (res.status === 'success') {
                    showAlert(res.message, res.status);
                    $('#contactModal').modal('hide');
                } else {
                    showAlert(res.message, res.status);
                }
            },
            error: function() {
                showAlert('Error al enviar la solicitud.', 'danger');
            }
        });
    });
});

$(document).ready(function() {
    $(document).keydown(function(event) {

        if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA' || event.target.isContentEditable) {
            return; // Simplemente sal de la función y permite la acción predeterminada
        }

        // Manejar el caso especial de la tecla Escape
        if (event.key === 'Escape') {
            $('#modalFactionData').removeClass('show');
            return; // Evitar ejecutar el resto del código si se presiona Escape
        }

        // Determinar si se presionó Shift o Alt
        if (event.shiftKey || event.altKey) {
            let modifierKey = event.shiftKey ? 'Shift' : 'Alt';
            let actionCode = event.code; // Usar event.code para identificar la tecla física presionada

            // Filtrar eventos que no deseamos manejar (p.ej., solo Shift o Alt, sin otra tecla)
            if (!['ShiftLeft', 'ShiftRight', 'AltLeft', 'AltRight'].includes(actionCode)) {
                event.preventDefault(); // Prevenir acciones predeterminadas para estas combinaciones
                handleKeyCombination(modifierKey, actionCode);
            }
        }
    });
});

function handleKeyCombination(modifierKey, actionCode) {
    let playerNumber;
    if (modifierKey === 'Shift') {
        playerNumber = 1;
    } else if (modifierKey === 'Alt') {
        playerNumber = 2;
    } else {
        return; // Salir si no es Shift ni Alt
    }

    let tacopNumber, ployNumber;

    // Ajustar los casos para utilizar event.code
    switch (actionCode) {
        case 'KeyQ': tacopNumber = 1; break;
        case 'KeyW': tacopNumber = 2; break;
        case 'KeyE': tacopNumber = 3; break;
        case 'Digit0':
            // Limpiar el contenido para 'Digit0'
            $('#modal-faction-content').html("");
            $('#modalFactionData').addClass('show');
            return; // Salir de la función para evitar procesamiento adicional
        case 'Digit1': case 'Digit2': case 'Digit3': case 'Digit4': 
        case 'Digit5': case 'Digit6': case 'Digit7': case 'Digit8':
            // Convertir el código de la tecla a un número, extrayendo la última parte del código
            ployNumber = parseInt(actionCode.replace('Digit', ''));
            break;
        default: return; // Salir de la función para teclas no mapeadas
    }

    if (tacopNumber) {
        showTacop(playerNumber, tacopNumber);
    } else if (ployNumber) {
        showPloy(playerNumber, ployNumber);
    }
}

function showTacop(playerNumber, tacopNumber) {
    let tacopValue = $(`#${playerNumber}_tc_${tacopNumber}`).val();
    if (tacopValue !== '0') {
        var faccion_player = $("#faccion_player_" + playerNumber).val();
        var cacheKey = 'tacopsData_' + faccion_player;
        var cachedData = getCachedData(cacheKey);

        // Si hay datos en caché, úsalos
        if (cachedData) {
            renderTacOps(cachedData, tacopValue);
            $('#modalFactionData').addClass('show');
            return;
        }

        // Si no hay datos en caché, haz la petición al servidor
        cargarDatos('tacops', faccion_player, function(data) {
            renderTacOps(data, tacopValue);
            $('#modalFactionData').addClass('show');
        });
    }
}

function showPloy(playerNumber, ployNumber) {
    if (ployNumber !== '0') {
        var faccion_player = $("#faccion_player_" + playerNumber).val();
        var ployIndex = ployNumber - 1; // Ajustar el índice
        var cacheKey = 'ploysData_' + faccion_player;
        var cachedData = getCachedData(cacheKey);

        // Si hay datos en caché, úsalos
        if (cachedData && cachedData.length >= ployNumber) {
            var ployId = cachedData[ployIndex].id_ploy;
            renderPloys(cachedData, ployId.toString());
            $('#modalFactionData').addClass('show');
            return;
        }

        // Si no hay datos en caché, haz la petición al servidor
        cargarDatos('ploys', faccion_player, function(data) {
            if (data.length >= ployNumber) {
                var ployId = data[ployIndex].id_ploy;
                renderPloys(data, ployId.toString());
                $('#modalFactionData').addClass('show');
            } else {
                console.error("Ploy number exceeds the available data length.");
            }
        });
    }
}


function initializeViewer() {
    // Selecciona cada contenedor designado para Viewer
    $('.img-viewer-container').each(function() {
        // Destruye cualquier instancia de Viewer que pueda existir en este contenedor
        if ($(this).data('viewer')) {
            $(this).data('viewer').destroy();
        }

        // Crea una nueva instancia de Viewer para este contenedor
        var viewer = new Viewer(this, {
            url: function(image) {
                return image.src;
            },
            toolbar: true,
            viewed: function() {
                this.viewer.zoomTo(1); // Ajusta el zoom inicial si es necesario
            }
        });

        // Almacena la instancia de Viewer en el contenedor usando jQuery data
        $(this).data('viewer', viewer);
    });
}

function loadImageWithRetry(imgElement, maxRetries, retryInterval) {
    let retries = 0;

    function attemptLoad() {
        // Asegúrate de que imgElement sea un objeto jQuery
        if (!(imgElement instanceof jQuery)) {
            imgElement = $(imgElement);
        }

        imgElement.off('error').on('error', function() {
            if (retries < maxRetries) {
                // Verificar si la imagen realmente existe en el servidor
                $.ajax({
                    url: imgElement.attr('src'),
                    type: 'HEAD',
                    success: function() {
                        // La imagen existe en el servidor, reintentar cargarla
                        setTimeout(() => {
                            imgElement.attr('src', imgElement.attr('src') + '?' + new Date().getTime()); // Cambiar la URL para evitar el cache
                            retries++;
                            attemptLoad();
                        }, retryInterval);
                    },
                    error: function() {
                        // La imagen no existe en el servidor, no reintentar
                        console.error("La imagen no se encontró en el servidor: " + imgElement.attr('src'));
                    }
                });
            } else {
                console.error("Error al cargar la imagen después de múltiples intentos: " + imgElement.attr('src'));
            }
        }).attr('src', imgElement.attr('src')); // Intentar cargar la imagen
    }

    attemptLoad(); // Primer intento de carga
}



function aplicarColoresPersonalizados () {
    $.ajax({
        url: './fun/process_settings.php',
        type: 'POST',
        data: { mode: 'getColors' },
        success: function(response) {

            if (response.status === 'success') {
                globalColors.defaultPrimaryPlayer1 = response.colors.primary_color_player1;
                globalColors.defaultPrimaryPlayer2 = response.colors.primary_color_player2;
                globalColors.defaultSecondaryPlayer1 = response.colors.secondary_color_player1;
                globalColors.defaultSecondaryPlayer2 = response.colors.secondary_color_player2;
                globalColors.defaultPlatformPrimary = response.colors.platform_primary_color;
                globalColors.defaultChromaColor = response.colors.chroma_color || "#ffffff";
                updateGeneralColors();

            } 
        },
        error: function(xhr, status, error) {
            console.error('Error en la petición AJAX:', error);
        }
    });
}

function updateGeneralColors() {
    // Selectores y colores para el jugador 1
    let selectoresPrimariosPlayer1 = {
        background: ['.bg-player1', '#player1Iniciativa'],
        text: ['.tc-player1'], 
        border: ['.border-player1']
    };
    let selectoresSecundariosPlayer1 = {
        background: ['.bg-player1-off']
    };

    // Selectores y colores para el jugador 2
    let selectoresPrimariosPlayer2 = {
        background: ['.bg-player2', '#player2Iniciativa'],
        text: ['.tc-player2'], 
        border: ['.border-player2']
    };
    let selectoresSecundariosPlayer2 = {
        background: ['.bg-player2-off'] 
    };

    // Selectores y colores la plataforma
    let selectoresPrimariosPlatform = {
        text: ['.btn-primary-platform-outline','.tourning-point .label'], 
        background: ['.btn-primary-platform'], 
        border: ['.tourning-point', '.btn-primary-platform-outline', '.btn-primary-platform']
    };

    let selectoresChroma = {
        background: ['#match-tab-pane', '#modalFactionData']
    };

    var colorPlayer1 = (globalData.active_player == 2) ? globalColors.defaultSecondaryPlayer1 : globalColors.defaultPrimaryPlayer1;
    var colorPlayer2 = (globalData.active_player == 1) ? globalColors.defaultSecondaryPlayer2 : globalColors.defaultPrimaryPlayer2;

    // Aplicar estilos
    aplicarEstilo(colorPlayer1, selectoresPrimariosPlayer1);
    aplicarEstilo(colorPlayer2, selectoresPrimariosPlayer2);
    aplicarEstilo(globalColors.defaultSecondaryPlayer1, selectoresSecundariosPlayer1);
    aplicarEstilo(globalColors.defaultSecondaryPlayer2, selectoresSecundariosPlayer2);
    aplicarEstilo(globalColors.defaultPlatformPrimary, selectoresPrimariosPlatform);
    aplicarEstilo(globalColors.defaultChromaColor, selectoresChroma);

    // Actualizar variables CSS
    document.documentElement.style.setProperty('--colour-player1', colorPlayer1);
    document.documentElement.style.setProperty('--colour-player2', colorPlayer2);
    document.documentElement.style.setProperty('--colour-player1-off', globalColors.defaultSecondaryPlayer1);
    document.documentElement.style.setProperty('--colour-player2-off', globalColors.defaultSecondaryPlayer2);
    document.documentElement.style.setProperty('--colour-platform-primary', globalColors.defaultPlatformPrimary);

}


function aplicarEstilo(color, selectores) {
    if (selectores.background) {
        selectores.background.forEach(selector => {
            $(selector).css('background-color', color);
        });
    }
    if (selectores.text) {
        selectores.text.forEach(selector => {
            $(selector).css('color', color);
        });
    }
    if (selectores.border) {
        selectores.border.forEach(selector => {
            $(selector).css('border', "1px solid " + color);
        });
    }
    if (selectores.boxShadow) {
        selectores.boxShadow.forEach(selector => {
            let shadowColor = hexToRgb(color);
            let nuevaBoxShadow = "rgb(0 0 0 / 20%) 0 -1px 7px 1px, inset #000000 0 -1px 9px, " + shadowColor + " 0 2px 12px";
            $(selector).css("box-shadow", nuevaBoxShadow);
        });
    }
}


function hexToRgb(hex) {
    // Expandir el formato corto (#03f) al formato completo (#0033ff)
    let fullHex = hex.length === 4 ? '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3] : hex;

    // Extraer los valores de color
    let r = parseInt(fullHex.substring(1, 3), 16);
    let g = parseInt(fullHex.substring(3, 5), 16);
    let b = parseInt(fullHex.substring(5, 7), 16);

    // Retornar el color en formato rgb
    return "rgb(" + r + ", " + g + ", " + b + ")";
}



$(document).on('click', '#show_killops_card', function() {
    $('#killopsModal').modal('show');
});


$(document).on('click', '.clickable-cell', function() {
    // Obtener el atributo data-row de la celda que se clicó
    var rowId = $(this).data('row');

    // Quitar el color de todas las filas (para reiniciar)
    $('tr').removeClass('selected-row');

    // Añadir el color de fondo a la fila correspondiente
    $('tr[data-row="' + rowId + '"]').addClass('selected-row');
});

