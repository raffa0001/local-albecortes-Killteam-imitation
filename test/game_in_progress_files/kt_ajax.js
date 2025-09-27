
$(document).ready(function(){

	$('#Pause_play').hide();

	if (localStorage.getItem('partidaId')) {
		var idPartida = localStorage.getItem('partidaId');
		getActiveGameData(idPartida);
		$('#Match-tab').removeClass('d-none');
	}

});


function getActiveGameData(idPartida){

    $.ajax({
        type: 'POST',  
        url: './fun/process_matchdata.php',  
        data: { 
            'mode':'get',
            'index': idPartida                   
        },
        success: function(response) {
            var data = JSON.parse(response);
		    Object.keys(data).forEach(function(key) {
		        // Suponemos que todos los valores deben ser convertidos a enteros,
		        // excepto aquellos que ya son cadenas
		        globalData[key] = isNaN(data[key]) ? data[key] : parseInt(data[key]);
		    });
		    subscribetopusher(String(idPartida));
            getFactionTacops(1, globalData.faccion_player_1);
			getFactionTacops(2, globalData.faccion_player_2);
			updateactiveplayer();
            updatepoints();
		    if (globalData.init_tp_1 == 0 && $('#match-tab-pane').hasClass('active')) {
			    $('#iniciativaModal').modal('show');
			    $("#player1Iniciativa").text($("#faccion_player_1").find("option:selected").text());
			    $("#player2Iniciativa").text($("#faccion_player_2").find("option:selected").text());
		    }   
        },
        error: function() {
            alert('Error al borrar la partida.');
        }            
    });    
}


$(document).off('click', '.btntp').on("click", ".btntp", function(event) {
    var idTP = this.id.split("radio")[1];
    // Continuar con las operaciones previamente en el evento click de .btntp
    globalData.active_tp = parseInt(idTP);
    $('#Pause_play').trigger('click').hide();
    $('#iniciativaModal').modal('show');
    $("#player1Iniciativa").text($("#faccion_player_1").find("option:selected").text());
    $("#player2Iniciativa").text($("#faccion_player_2").find("option:selected").text());
    updateactivetp();
});


$('#player1Iniciativa, #player2Iniciativa').click(function() {
    var idTP = globalData.active_tp;
    var playerIniciativa = $(this).attr('id') === 'player1Iniciativa' ? 1 : 2;

    globalData.cp_player_1 += parseInt(window["TP" + idTP] * (playerIniciativa == 2 ? 2 : 1) || 0);
    globalData.cp_player_2 += parseInt(window["TP" + idTP] * (playerIniciativa == 1 ? 2 : 1) || 0);
    window["TP" + idTP] = 0;
    globalData[`init_tp_${idTP}`] = playerIniciativa;    

    updatepoints();
    updatematchdata();
    // Cerrar el modal
    $('#iniciativaModal').modal('hide');
});

// Función para actualizar globalData según los checkboxes seleccionados
function updateGlobalDataFromCheckboxes() {
    // Asocia los checkboxes con las variables correspondientes de globalData
    const mapping = [
        { check1: '#tp-2_critop-1_player-1', check2: '#tp-2_critop-2_player-1', variable: 'prim_tp2_player_1' },
        { check1: '#tp-3_critop-1_player-1', check2: '#tp-3_critop-2_player-1', variable: 'prim_tp3_player_1' },
        { check1: '#tp-4_critop-1_player-1', check2: '#tp-4_critop-2_player-1', variable: 'prim_tp4_player_1' },
        { check1: '#tp-2_tacop-1_player-1', check2: '#tp-2_tacop-2_player-1', variable: 'tacops_tp2_player_1' },
        { check1: '#tp-3_tacop-1_player-1', check2: '#tp-3_tacop-2_player-1', variable: 'tacops_tp3_player_1' },
        { check1: '#tp-4_tacop-1_player-1', check2: '#tp-4_tacop-2_player-1', variable: 'tacops_tp4_player_1' },
        { check1: '#tp-2_critop-1_player-2', check2: '#tp-2_critop-2_player-2', variable: 'prim_tp2_player_2' },
        { check1: '#tp-3_critop-1_player-2', check2: '#tp-3_critop-2_player-2', variable: 'prim_tp3_player_2' },
        { check1: '#tp-4_critop-1_player-2', check2: '#tp-4_critop-2_player-2', variable: 'prim_tp4_player_2' },
        { check1: '#tp-2_tacop-1_player-2', check2: '#tp-2_tacop-2_player-2', variable: 'tacops_tp2_player_2' },
        { check1: '#tp-3_tacop-1_player-2', check2: '#tp-3_tacop-2_player-2', variable: 'tacops_tp3_player_2' },
        { check1: '#tp-4_tacop-1_player-2', check2: '#tp-4_tacop-2_player-2', variable: 'tacops_tp4_player_2' },
        { check1: '#killop-1_player-2', check2: '#killop-2_player-2', check3: '#killop-3_player-2', check4: '#killop-4_player-2', check5: '#killop-5_player-2', variable: 'killgrade_player_2' }
    ];

    // Itera sobre el mapeo y actualiza las variables de globalData
    mapping.forEach(({ check1, check2, check3, check4, check5, variable }) => {
        const checkedCount = [check1, check2, check3, check4, check5].filter(check => $(check).prop('checked')).length;
        globalData[variable] = checkedCount;
    });
    updatepoints();
    updatematchdata();
}

// Añade el evento click a todos los checkboxes específicos para los jugadores
$(document).on('click', '.point-check', function() {
    updateGlobalDataFromCheckboxes();
});

$(document).off('click', '.time_counter').on("click", ".time_counter", function(e) {

	globalData.active_player = this.id === "player_1" ? 1 : (this.id === "player_2" ? 2 : globalData.active_player);
	updatematchdata();
	updateactiveplayer();
});

$(document).off('click', '#Pause_play').on("click", "#Pause_play", function(event) {

	globalData.active_player = 0;
	updatematchdata();
	updateactiveplayer();
});

function updateactivetp() {

    // Actualizamos los botones del Turning Point
    for (var j = 1; j <= 5; j++) {

        // Selecciona el botón correcto según el active_tp
        if (globalData.active_tp == j) {
            $("#btnradio" + j).prop("checked", true);
        } else {
            $("#btnradio" + j).prop("checked", false);
        }
    }

    // Activa o desactiva checkboxes según el TP activo
    for (let i = 1; i <= 2; i++) { // Itera sobre los jugadores (1 y 2)
        for (let j = 2; j <= 4; j++) { // Itera sobre los TPs (1 al 4)
            const prefixCrit = `#tp-${j}_critop-1_player-${i}, #tp-${j}_critop-2_player-${i}`;
            const prefixTac = `#tp-${j}_tacop-1_player-${i}, #tp-${j}_tacop-2_player-${i}`;
            const checkboxesCrit = $(prefixCrit);
            const checkboxesTac = $(prefixTac);
        }
    }

    // Actualizamos los rayos
    for (let i = 1; i <= 4; i++) {
        updateRayo(`.panel_player_1 .tp-text[data-tp-number="${i}"]`, globalData[`init_tp_${i}`] === 1);
        updateRayo(`.panel_player_2 .tp-text[data-tp-number="${i}"]`, globalData[`init_tp_${i}`] === 2);
    }
}

function updateRayo(selector, isActive) {

    var element = $(selector);

    if (isActive) {
        element.addClass('illuminated');
    } else {
        element.removeClass('illuminated');
    }
}

function updateactiveplayer() {

	pause_player_1();
	pause_player_2();		
	if (globalData.active_player == 0) {
		printclocks();
		$('#Pause_play').hide();
		$("#player_1").removeClass("loading").removeClass("play").addClass("play");
		$("#player_2").removeClass("loading").removeClass("play").addClass("play");
		$(".faccion_player_img_1").attr("src","./img/facciones/" + globalData.faccion_player_1 + ".png");
		$(".faccion_player_img_2").attr("src","./img/facciones/" + globalData.faccion_player_2 + ".png");		
	}else if (globalData.active_player == 1) {
		start_player_1();
		$('#Pause_play').show();
		$("#Start_play").hide();
		$("#player_1").removeClass("loading").removeClass("play").addClass("loading");
		$("#player_2").removeClass("loading").removeClass("play").addClass("play");
		$(".faccion_player_img_1").attr("src","./img/facciones/" + globalData.faccion_player_1 + ".png");
		$(".faccion_player_img_2").attr("src","./img/facciones/" + globalData.faccion_player_2 + "_off.png");			
	}else if (globalData.active_player == 2) {
		start_player_2();		
		$('#Pause_play').show();
		$("#Start_play").hide();
		$('#Pause_play').show();
		$("#player_2").removeClass("loading").removeClass("play").addClass("loading");
		$("#player_1").removeClass("loading").removeClass("play").addClass("play");
		$(".faccion_player_img_1").attr("src","./img/facciones/" + globalData.faccion_player_1 + "_off.png");
		$(".faccion_player_img_2").attr("src","./img/facciones/" + globalData.faccion_player_2 + ".png");			
	}
	updateGeneralColors();

}

$(document).on('click', '#prim_p1, #prim_p2', function(event) {
    // Determinar el jugador actual según el botón presionado
    const currentPlayer = $(this).attr('id') === 'prim_p1' ? 1 : 2;

    // Comprobar si el valor de primary_player ya es mayor a cero para evitar abrir el modal
    if ((currentPlayer === 1 && globalData.primary_player_1 > 0) || 
        (currentPlayer === 2 && globalData.primary_player_2 > 0)) {
        return; // Salir si ya se ha seleccionado una opción antes
    }

    // Guardar en una variable global para acceder dentro de otros eventos
    window.currentPlayer = currentPlayer;
    $('.alert-info').addClass('d-none');
    
    // Mostrar el modal
    $('#primaryModal').modal('show');
});


$(document).on('change', 'input[name="btnradio"]', function(event) {
    // Ocultar todas las alertas
    $('.alert-info').addClass('d-none');

    // Mostrar la alerta correspondiente al botón seleccionado
    const selectedId = $(this).attr('id');
    $(`#text_${selectedId}`).removeClass('d-none');
});

$(document).on('click', '#saveprimary', function(event) {
    // Obtener el valor seleccionado
    const selectedValue = $('#primaryModal input[name="btnradio"]:checked').attr('id');

    // Verificar si se seleccionó una opción
    if (!selectedValue) {
        return; // No continuar si no hay una opción seleccionada
    }

    // Guardar el valor correspondiente en globalData según el jugador actual
    if (selectedValue === 'primarySelect1') {
        window.currentPlayer === 1 ? globalData.primary_player_1 = 1 : globalData.primary_player_2 = 1;
    } else if (selectedValue === 'primarySelect2') {
        window.currentPlayer === 1 ? globalData.primary_player_1 = 2 : globalData.primary_player_2 = 2;
    } else if (selectedValue === 'primarySelect3') {
        window.currentPlayer === 1 ? globalData.primary_player_1 = 3 : globalData.primary_player_2 = 3;
    }

    // Cerrar el modal
    $('#primaryModal').modal('hide');

    // Actualizar los datos (puedes añadir aquí las funciones que necesites)
    updatepoints();
    updatematchdata();
});

$(document).off('click', '#dropdown_swap_players').on('click', '#dropdown_swap_players', function() {
    // Obtener los contenedores de los jugadores
    var player1 = $('#row_player_1');
    var player2 = $('#row_player_2');

    // Verificar si player1 está antes de player2 y hacer swap usando insertBefore y insertAfter
    if (player1.next().is(player2)) {
        // Mover los contenedores de los jugadores
        player2.insertBefore(player1);
    } else {
        // Mover los contenedores de los jugadores de vuelta
        player1.insertBefore(player2);
    }

    // Cambiar las clases de orden y mover los elementos internos
    if (!player1.hasClass('order-sm-2')) {
        // Cambiar las clases de orden de los contenedores principales
        player1.removeClass('order-sm-1').addClass('order-sm-2');
        player2.removeClass('order-sm-2').addClass('order-sm-1');

        // Mover los elementos internos para Player 1
        $('#row_player_1 .hex-title').insertBefore('#row_player_1 .hex-name');

        // Mover los elementos internos para Player 2
        $('#row_player_2 .hex-title').insertAfter('#row_player_2 .hex-name');

        // Cambiar el margen de .hex-name para Player 2
        $('#row_player_1 .hex-name').css({ 'margin-right': '0px', 'margin-left': '12px' });
        $('#row_player_2 .hex-name').css({ 'margin-left': '0px', 'margin-right': '12px' });

        // Cambiar la posición de las imágenes (start <-> end)
        $('#row_player_1 .faction-img').removeClass('start-0').addClass('end-0');
        $('#row_player_2 .faction-img').removeClass('end-0').addClass('start-0');

        // Cambiar la justificación de texto dentro del select
        $('#faccion_player_1').removeClass('text-end').addClass('text-start');
        $('#faccion_player_2').removeClass('text-start').addClass('text-end');

        // Cambiar la justificación del texto de la hora (text-end <-> text-start)
        $('#row_player_1 .time').removeClass('text-end').addClass('text-start');
        $('#row_player_2 .time').removeClass('text-start').addClass('text-end');

        // Cambiar las clases de padding solo en el último contenedor
        $('#killop_container_player_1').removeClass('pe-2 pe-xs-0').addClass('pe-0');
        $('#killop_container_player_2').removeClass('pe-0').addClass('pe-2 pe-xs-0');

    } else {
        // Revertir el cambio de las clases de orden de los contenedores principales
        player1.removeClass('order-sm-2').addClass('order-sm-1');
        player2.removeClass('order-sm-1').addClass('order-sm-2');

        // Revertir el orden de los elementos internos para Player 1
        $('#row_player_1 .hex-title').insertAfter('#row_player_1 .hex-name');

        // Revertir el orden de los elementos internos para Player 2
        $('#row_player_2 .hex-title').insertBefore('#row_player_2 .hex-name');

        // Revertir el margen de .hex-name para Player 2
        $('#row_player_1 .hex-name').css({ 'margin-left': '0px', 'margin-right': '12px' });
        $('#row_player_2 .hex-name').css({ 'margin-right': '0px', 'margin-left': '12px' });

        // Revertir la posición de las imágenes (start <-> end)
        $('#row_player_1 .faction-img').removeClass('end-0').addClass('start-0');
        $('#row_player_2 .faction-img').removeClass('start-0').addClass('end-0');

        // Revertir la justificación de texto dentro del select
        $('#faccion_player_1').removeClass('text-start').addClass('text-end');
        $('#faccion_player_2').removeClass('text-end').addClass('text-start');

        // Revertir la justificación del texto de la hora (text-start <-> text-end)
        $('#row_player_1 .time').removeClass('text-start').addClass('text-end');
        $('#row_player_2 .time').removeClass('text-end').addClass('text-start');

        // Revertir las clases de padding solo en el último contenedor
        $('#killop_container_player_1').removeClass('pe-0').addClass('pe-2 pe-xs-0');
        $('#killop_container_player_2').removeClass('pe-2 pe-xs-0').addClass('pe-0');
    }
});



function updateChecks(value, ...checks) {
    // Desmarca todos los checks primero
    checks.forEach(check => $(check).prop('checked', false));

    // Marca los checks según el valor proporcionado
    for (let i = 0; i < value && i < checks.length; i++) {
        $(checks[i]).prop('checked', true);
    }
}

function updatepoints() {
    // Actualiza los puntos de los jugadores
    $("#cm_player_1").text(globalData.cp_player_1);
    $("#cm_player_2").text(globalData.cp_player_2);

    // Actualización de checks con la nueva función updateChecks
    updateChecks(globalData.prim_tp2_player_1, "#tp-2_critop-1_player-1", "#tp-2_critop-2_player-1");
    updateChecks(globalData.prim_tp2_player_2, "#tp-2_critop-1_player-2", "#tp-2_critop-2_player-2");
    updateChecks(globalData.prim_tp3_player_1, "#tp-3_critop-1_player-1", "#tp-3_critop-2_player-1");
    updateChecks(globalData.prim_tp3_player_2, "#tp-3_critop-1_player-2", "#tp-3_critop-2_player-2");
    updateChecks(globalData.prim_tp4_player_1, "#tp-4_critop-1_player-1", "#tp-4_critop-2_player-1");
    updateChecks(globalData.prim_tp4_player_2, "#tp-4_critop-1_player-2", "#tp-4_critop-2_player-2");
    updateChecks(globalData.tacops_tp2_player_1, "#tp-2_tacop-1_player-1", "#tp-2_tacop-2_player-1");
    updateChecks(globalData.tacops_tp2_player_2, "#tp-2_tacop-1_player-2", "#tp-2_tacop-2_player-2");
    updateChecks(globalData.tacops_tp3_player_1, "#tp-3_tacop-1_player-1", "#tp-3_tacop-2_player-1");
    updateChecks(globalData.tacops_tp3_player_2, "#tp-3_tacop-1_player-2", "#tp-3_tacop-2_player-2");
    updateChecks(globalData.tacops_tp4_player_1, "#tp-4_tacop-1_player-1", "#tp-4_tacop-2_player-1");
    updateChecks(globalData.tacops_tp4_player_2, "#tp-4_tacop-1_player-2", "#tp-4_tacop-2_player-2");
    updateChecks(globalData.killgrade_player_1, "#killop-1_player-1", "#killop-2_player-1", "#killop-3_player-1", "#killop-4_player-1", "#killop-5_player-1");
    updateChecks(globalData.killgrade_player_2, "#killop-1_player-2", "#killop-2_player-2", "#killop-3_player-2", "#killop-4_player-2", "#killop-5_player-2");
    updateChecks(globalData.endpoints_prim_player_1, "#end_critop-1_player-1", "#end_critop-2_player-1", "#end_critop-3_player-1");
    updateChecks(globalData.endpoints_prim_player_2, "#end_critop-1_player-2", "#end_critop-2_player-2", "#end_critop-3_player-2");
    updateChecks(globalData.endpoints_tac_player_1, "#end_tacop-1_player-1", "#end_tacop-2_player-1", "#end_tacop-3_player-1");
    updateChecks(globalData.endpoints_tac_player_2, "#end_tacop-1_player-2", "#end_tacop-2_player-2", "#end_tacop-3_player-2");
    updateChecks(globalData.endpoints_kill_player_1, "#end_killop-1_player-1", "#end_killop-2_player-1", "#end_killop-3_player-1");
    updateChecks(globalData.endpoints_kill_player_2, "#end_killop-1_player-2", "#end_killop-2_player-2", "#end_killop-3_player-2");
    updateChecks(globalData.killgrade_win_player_1, "#killop-6_player-1");
    updateChecks(globalData.killgrade_win_player_2, "#killop-6_player-2");

    // Actualiza los selects y botones de kills
    $("#kill_target_p1").val(globalData.miniatures_to_kill_player_1);
    $("#kill_done_count_p1").text(globalData.miniatures_killed_player_1);
    $("#kill_target_p2").val(globalData.miniatures_to_kill_player_2);
    $("#kill_done_count_p2").text(globalData.miniatures_killed_player_2);

    // Mostrar u ocultar el título "Miniatures killed" basado en los valores
    if (globalData.miniatures_killed_player_1 > 0) {
        $("#miniatures-title-p1").fadeOut(); // Oculta el título cuando hay kills
    } else {
        $("#miniatures-title-p1").fadeIn(); // Muestra el título cuando no hay kills
    }

    if (globalData.miniatures_killed_player_2 > 0) {
        $("#miniatures-title-p2").fadeOut(); // Oculta el título cuando hay kills
    } else {
        $("#miniatures-title-p2").fadeIn(); // Muestra el título cuando no hay kills
    }

    // Ocultar o mostrar los botones "Primary" basados en los valores de primary_player
    updatePrimaryIcon(1, globalData.primary_player_1);
    updatePrimaryIcon(2, globalData.primary_player_2);

    // Actualiza los valores de facciones
    $("#faccion_player_1").val(globalData.faccion_player_1);
    $("#faccion_player_2").val(globalData.faccion_player_2);

    // Actualizar los textos de las selecciones primarias en los spans correspondientes si se ha hecho clic en "End Game"
    if (globalData.endpoints_prim_player_1 > 0 || globalData.endpoints_tac_player_1 > 0 || globalData.endpoints_kill_player_1 > 0 ||
        globalData.endpoints_prim_player_2 > 0 || globalData.endpoints_tac_player_2 > 0 || globalData.endpoints_kill_player_2 > 0) {
        
        const labelText1 = globalData.primary_player_1 === 1 ? $('#primarySelect1').next('label').text() :
                           globalData.primary_player_1 === 2 ? $('#primarySelect2').next('label').text() :
                           $('#primarySelect3').next('label').text();
        $('#prim_p1_res').text(labelText1).removeClass('d-none'); // Mostrar el resultado
        $('#prim_p1').addClass('d-none'); // Ocultar el elemento original

        const labelText2 = globalData.primary_player_2 === 1 ? $('#primarySelect1').next('label').text() :
                           globalData.primary_player_2 === 2 ? $('#primarySelect2').next('label').text() :
                           $('#primarySelect3').next('label').text();
        $('#prim_p2_res').text(labelText2).removeClass('d-none'); // Mostrar el resultado
        $('#prim_p2').addClass('d-none'); // Ocultar el elemento original

        // Mostrar las secciones END para ambos jugadores
        $('.container-end-points').removeClass('d-none');
        $('.col-tp1').addClass('d-none');

    } else {
        // Revertir los cambios si no se cumplen las condiciones
        $('#prim_p1_res').addClass('d-none').text(''); // Ocultar el resultado y limpiar el texto
        $('#prim_p1').removeClass('d-none'); // Mostrar el elemento original

        $('#prim_p2_res').addClass('d-none').text(''); // Ocultar el resultado y limpiar el texto
        $('#prim_p2').removeClass('d-none'); // Mostrar el elemento original

        $('.container-end-points').addClass('d-none'); // Ocultar la sección END
        $('.col-tp1').removeClass('d-none'); // Mostrar la sección TP1 de nuevo
    }

    // Otros cálculos y actualizaciones de puntos
    var resPlayer1 = parseInt(globalData.prim_tp2_player_1) + parseInt(globalData.prim_tp3_player_1) + parseInt(globalData.prim_tp4_player_1) +
                     parseInt(globalData.tacops_tp2_player_1) + parseInt(globalData.tacops_tp3_player_1) + parseInt(globalData.tacops_tp4_player_1) +
                     parseInt(globalData.endpoints_prim_player_1) + parseInt(globalData.endpoints_tac_player_1) + parseInt(globalData.endpoints_kill_player_1) +
                     parseInt(globalData.killgrade_player_1) + parseInt(globalData.killgrade_win_player_1);
    var resPlayer2 = parseInt(globalData.prim_tp2_player_2) + parseInt(globalData.prim_tp3_player_2) + parseInt(globalData.prim_tp4_player_2) +
                     parseInt(globalData.tacops_tp2_player_2) + parseInt(globalData.tacops_tp3_player_2) + parseInt(globalData.tacops_tp4_player_2) +
                     parseInt(globalData.endpoints_prim_player_2) + parseInt(globalData.endpoints_tac_player_2) + parseInt(globalData.endpoints_kill_player_2) +
                     parseInt(globalData.killgrade_player_2) + parseInt(globalData.killgrade_win_player_2);

    // Configuración del temporizador y otras animaciones
    $('#clock_type').prop('checked', globalData.counting_direction === 'down');
    if (globalData.counting_direction === 'down') {
        $("#count-down-time").closest('.row').removeClass('d-none').addClass('d-block');
    } else {
        $("#count-down-time").closest('.row').addClass('d-none').removeClass('d-block');
    }

    $("#digit-1").addClass('flip');
    $("#digit-2").addClass('flip');
    setTimeout(function() {
        $("#digit-1").html(resPlayer1);
        $("#digit-2").html(resPlayer2);
        $("#digit-1").removeClass('flip');
        $("#digit-2").removeClass('flip');
    }, 250);

    updateactivetp();
}



function updatePrimaryIcon(player, value) {
    const iconElement = player === 1 ? $("#prim_p1").find("i") : $("#prim_p2").find("i");

    // Cambiar las clases según el valor
    if (value !== 0) {
        iconElement.removeClass("bi-shield-fill-exclamation heartbeat-icon")
                   .addClass("bi-shield-fill-check");
    } else {
        iconElement.removeClass("bi-shield-fill-check")
                   .addClass("bi-shield-fill-exclamation heartbeat-icon");
    }
}

// Manejo del evento clic para btn-rest
$(document).off('click', '.btn-rest').on("click", ".btn-rest", function(event) {

    var playerNumber = $(this).attr('data-pm');
    var counterElement = $('#cm_player_' + playerNumber);
    var currentValue = parseInt(counterElement.text());
    if (currentValue > 0) {
        currentValue -= 1;
        globalData['cp_player_' + playerNumber] = currentValue;
    	updatepoints();
    	updatematchdata();
    }
});

// Manejo del evento clic para btn-add
$(document).off('click', '.btn-add').on("click", ".btn-add", function(event) {

    var playerNumber = $(this).attr('data-pm');
    var counterElement = $('#cm_player_' + playerNumber);
    var currentValue = parseInt(counterElement.text());
    currentValue += 1;
    globalData['cp_player_' + playerNumber] = currentValue;
    updatepoints();
    updatematchdata();
});

// Manejo del evento clic para btn-kill-done-rest y btn-kill-done-add
$(document).on('click', '.btn-kill-done-rest, .btn-kill-done-add', function () {
    // Determina el jugador (1 o 2) según el botón presionado
    const isPlayer1 = $(this).data('pm') === 1;
    const targetValue = isPlayer1 ? globalData.miniatures_to_kill_player_1 : globalData.miniatures_to_kill_player_2;
    let doneValue = isPlayer1 ? globalData.miniatures_killed_player_1 : globalData.miniatures_killed_player_2;

    // Incrementa o decrementa el valor según el botón
    if ($(this).hasClass('btn-kill-done-rest') && doneValue > 0) {
        doneValue -= 1;
    } else if ($(this).hasClass('btn-kill-done-add') && doneValue < targetValue) {
        doneValue += 1;
    }

    // Actualiza los valores en globalData
    if (isPlayer1) {
        globalData.miniatures_killed_player_1 = doneValue;
    } else {
        globalData.miniatures_killed_player_2 = doneValue;
    }

    // Calcula el Kill Grade y actualiza globalData
    calculateKillGrade(targetValue, doneValue, isPlayer1);
});

// Función para calcular el Kill Grade y actualizar globalData
function calculateKillGrade(targetValue, doneValue, isPlayer1) {
    const killGrades = {
        5: [1, 2, 3, 4, 5],
        6: [1, 2, 4, 5, 6],
        7: [1, 3, 4, 6, 7],
        8: [2, 3, 5, 6, 8],
        9: [2, 4, 5, 7, 9],
        10: [2, 4, 6, 8, 10],
        11: [2, 4, 7, 9, 11],
        12: [2, 5, 7, 10, 12],
        13: [3, 5, 8, 10, 13],
        14: [3, 6, 8, 11, 14]
    };

    const grades = killGrades[targetValue];
    let killGrade = 0;

    if (grades) {
        if (doneValue < grades[0]) {
            killGrade = 0;
        } else if (doneValue === grades[grades.length - 1]) {
            killGrade = grades.length;
        } else {
            for (let i = 0; i < grades.length - 1; i++) {
                if (doneValue >= grades[i] && doneValue < grades[i + 1]) {
                    killGrade = i + 1;
                    break;
                }
            }
        }

        if (isPlayer1) {
            globalData.killgrade_player_1 = killGrade;
        } else {
            globalData.killgrade_player_2 = killGrade;
        }

        // Comparar Kill Grades para determinar los ganadores
        if (globalData.killgrade_player_1 > globalData.killgrade_player_2) {
            globalData.killgrade_win_player_1 = 1;
            globalData.killgrade_win_player_2 = 0;
        } else if (globalData.killgrade_player_2 > globalData.killgrade_player_1) {
            globalData.killgrade_win_player_1 = 0;
            globalData.killgrade_win_player_2 = 1;
        } else {
            globalData.killgrade_win_player_1 = 0;
            globalData.killgrade_win_player_2 = 0;
        }

        updatepoints();
        updatematchdata();

    } 
}


$(document).on('click', '.btntpEnd', function () {
    $('#endGameModal').modal('show');
    var idTP = this.id.split("radio")[1];
    // Continuar con las operaciones previamente en el evento click de .btntp
    globalData.active_tp = parseInt(idTP);
});



$(document).on('click', '#confirmEndGame', function () {
    // Ocultar el modal al confirmar
    $('#endGameModal').modal('hide');

    // Calcular puntos finales para player 1
    if (globalData.primary_player_1 === 1) {
        globalData.endpoints_prim_player_1 = Math.ceil((globalData.prim_tp2_player_1 + globalData.prim_tp3_player_1 + globalData.prim_tp4_player_1) / 2);
        globalData.endpoints_tac_player_1 = 0;
        globalData.endpoints_kill_player_1 = 0;
    } else if (globalData.primary_player_1 === 2) {
        globalData.endpoints_tac_player_1 = Math.ceil((globalData.tacops_tp2_player_1 + globalData.tacops_tp3_player_1 + globalData.tacops_tp4_player_1) / 2);
        globalData.endpoints_prim_player_1 = 0;
        globalData.endpoints_kill_player_1 = 0;
    } else if (globalData.primary_player_1 === 3) {
        globalData.endpoints_kill_player_1 = Math.ceil((globalData.killgrade_player_1 + globalData.killgrade_win_player_1) / 2);
        globalData.endpoints_prim_player_1 = 0;
        globalData.endpoints_tac_player_1 = 0;
    }

    // Calcular puntos finales para player 2
    if (globalData.primary_player_2 === 1) {
        globalData.endpoints_prim_player_2 = Math.ceil((globalData.prim_tp2_player_2 + globalData.prim_tp3_player_2 + globalData.prim_tp4_player_2) / 2);
        globalData.endpoints_tac_player_2 = 0;
        globalData.endpoints_kill_player_2 = 0;
    } else if (globalData.primary_player_2 === 2) {
        globalData.endpoints_tac_player_2 = Math.ceil((globalData.tacops_tp2_player_2 + globalData.tacops_tp3_player_2 + globalData.tacops_tp4_player_2) / 2);
        globalData.endpoints_prim_player_2 = 0;
        globalData.endpoints_kill_player_2 = 0;
    } else if (globalData.primary_player_2 === 3) {
        globalData.endpoints_kill_player_2 = Math.ceil((globalData.killgrade_player_2 + globalData.killgrade_win_player_2) / 2);
        globalData.endpoints_prim_player_2 = 0;
        globalData.endpoints_tac_player_2 = 0;
    }

    // Actualizar los puntos y el estado visual de la aplicación
    updatepoints();
    updatematchdata();
});


$(document).off('click', '#clock_type').on("change", "#clock_type", function(event) {

	if ($('#clock_type').prop('checked')) {
		$("#count-down-time").closest('.row').removeClass('d-none').addClass('d-block');
	} else {
        $("#count-down-time").closest('.row').addClass('d-none').removeClass('d-block');
	}
});


function print_player_1(txt) {

	const myArray = txt.split(":");
	document.getElementById("clock_1_h").innerHTML = myArray[0];
	document.getElementById("clock_1_m").innerHTML = myArray[1];
	document.getElementById("clock_1_s").innerHTML = myArray[2];
}

function print_player_2(txt) {

	const myArray = txt.split(":");
	document.getElementById("clock_2_h").innerHTML = myArray[0];
	document.getElementById("clock_2_m").innerHTML = myArray[1];
	document.getElementById("clock_2_s").innerHTML = myArray[2];
}


function printclocks() {

	startTime1 = Date.now() - globalData.time_player_1;
	globalData.time_player_1 = Date.now() - startTime1;
	print_player_1(timeToString(globalData.time_player_1));	

	startTime2 = Date.now() - globalData.time_player_2;
	globalData.time_player_2 = Date.now() - startTime2;
	print_player_2(timeToString(globalData.time_player_2));	

}

function start_player_1() {

    pause_player_2();
    let directionMultiplier = $('#clock_type').prop('checked') ? -1 : 1; // -1 for countdown, 1 for count up
    startTime1 = Date.now();

    timerInterval1 = setInterval(function printTime_1() {
        let currentElapsed = Date.now() - startTime1;
        globalData.time_player_1 += currentElapsed * directionMultiplier;
        print_player_1(timeToString(globalData.time_player_1));
        startTime1 = Date.now();  // Reset startTime for next iteration
    }, 10);
}

function start_player_2() {

    pause_player_1();
    let directionMultiplier = $('#clock_type').prop('checked') ? -1 : 1;
    startTime2 = Date.now();

    timerInterval2 = setInterval(function printTime_2() {
        let currentElapsed = Date.now() - startTime2;
        globalData.time_player_2 += currentElapsed * directionMultiplier;
        print_player_2(timeToString(globalData.time_player_2));
        startTime2 = Date.now();  // Reset startTime for next iteration
    }, 10);
}



function pause_player_2() {

    clearInterval(timerInterval2);
    elapsedTime2 += Date.now() - startTime2;
}

function pause_player_1() {

    clearInterval(timerInterval1);
    elapsedTime1 += Date.now() - startTime1;
}


$('#clockModalSave').on('click', function() {

	let isCountingDown = $('#clock_type').prop('checked');
    globalData.counting_direction = (isCountingDown ? 'down' : 'up');
    
    if (isCountingDown) {
        let countdownTime = $("#count-down-time").val();
        let timeInMillis = parseInt(countdownTime) * 60 * 1000;
        globalData.time_player_1 = timeInMillis;
        globalData.time_player_2 = timeInMillis;
        print_player_1(timeToString(globalData.time_player_1));
        print_player_2(timeToString(globalData.time_player_2));
    } else {
        // Si el conteo es hacia adelante, resetear los valores del cronómetro a 0
        globalData.time_player_1 = 0;
        globalData.time_player_2 = 0;
        print_player_1("00:00:00");
        print_player_2("00:00:00");
    }
    updatematchdata();
    // Cerrar el modal
    $('#clockModal').modal('hide');
});



function reset() {

	clearInterval(timerInterval1);
	clearInterval(timerInterval2);
	print_player_1("00:00:00");
	print_player_2("00:00:00");
	globalData.time_player_1 = 0;
	globalData.time_player_2 = 0;
}


// Convert time to a format of hours, minutes, seconds, and milliseconds

function timeToString(time) {
	let diffInHrs = time / 3600000;
	let hh = Math.floor(diffInHrs);

	let diffInMin = (diffInHrs - hh) * 60;
	let mm = Math.floor(diffInMin);

	let diffInSec = (diffInMin - mm) * 60;
	let ss = Math.floor(diffInSec);

	let diffInMs = (diffInSec - ss) * 100;
	let ms = Math.floor(diffInMs);

	let formattedMM = hh.toString().padStart(2, "0");
	let formattedSS = mm.toString().padStart(2, "0");
	let formattedMS = ss.toString().padStart(2, "0");

	return `${formattedMM}:${formattedSS}:${formattedMS}`;
}


function copyModalCheckJoin(){

	var copyText = document.getElementById("codeCheckJoinNew");

	copyText.select();
	copyText.setSelectionRange(0, 99999); // For mobile devices

	navigator.clipboard.writeText(copyText.value);	
}


function updatematchdata() {

    return new Promise((resolve, reject) => {
        if (editableGame) {
        	// Almacenar el ID de la actualización enviada
		    const updateId = generateUniqueId();
		    sentUpdates.push(updateId); 
            // Mantener solo los últimos 15 updateId
            if (sentUpdates.length > 15) {
                sentUpdates = sentUpdates.slice(-15);
            }
            var partidaId = localStorage.getItem('partidaId');
            globalData.mode = 'update';
            globalData.index = partidaId;
            globalData.updateId = updateId;
		    const params = globalData;
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(function() {
                sendAjax(params).then(response => {
                    resolve(response);
                }).catch(error => {
                    reject(error); 
                });
            }, 2000);
        } else {
           $("#lockedGame").removeClass("d-none");
           resolve(true);
        }

        editableGame = ((globalData.editable == 1) ? true : false);
    });
}

function generateUniqueId() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

let debounceTimer;
let isAjaxInProgress = false;
let pendingAjaxParams = null;

function sendAjax(params) {
    return new Promise((resolve, reject) => {
        if (isAjaxInProgress) {
            pendingAjaxParams = params;
            return reject('Ajax is in progress');
        }

        isAjaxInProgress = true;
        $.ajax({
            type: 'POST',
            url: './fun/process_matchdata.php',
            data: params
        }).done(function(response) {
            resolve(response); 
        }).fail(function(jqXHR, textStatus, error) {
            console.error('Error AJAX:', textStatus, error);
            reject(error); 
        }).always(function() {
            isAjaxInProgress = false;
            if (pendingAjaxParams) {
                sendAjax(pendingAjaxParams);
                pendingAjaxParams = null;
            }
        });
    });
}

window.onbeforeunload = function() {
    // Cancela el timeout si está pendiente
    clearTimeout(debounceTimer);
};


$(document).off('change', '#faccion_player_1').on("change", "#faccion_player_1", function(event) {

	globalData.faccion_player_1 = $("#faccion_player_1").val();
	$(".faccion_player_img_1").attr("src","./img/facciones/" + globalData.faccion_player_1 + ".png");
	getFactionTacops(1, globalData.faccion_player_1);
	updatematchdata();
});

$(document).off('change', '#faccion_player_2').on("change", "#faccion_player_2", function(event) {

	globalData.faccion_player_2 = $("#faccion_player_2").val();
	$(".faccion_player_img_2").attr("src","./img/facciones/" + globalData.faccion_player_2 + ".png");
	getFactionTacops(2, globalData.faccion_player_2);
	updatematchdata();
});

function getFactionTacops(player, faccion_player) {

    if (editableGame) {
	    $.ajax({
	        type: 'POST',  
	        url: './fun/getfactiondata.php',  
	        data: { 
	            'faccion_player': faccion_player                   
	        },
	        success: function(response) {
			    var data = JSON.parse(response);
			    updateTacopsSelect($('#tc_' + player), player, data);
			},
	        error: function() {
	            alert('Error al borrar la partida.');
	        }            
	    });    
	}
}

function updateTacopsSelect(selectId, player, data) {

    var tacopsSelect = $(selectId);
    tacopsSelect.empty(); // Limpiar las opciones actuales

    // Agrupar los datos por archetype_name
    var groupedData = data.reduce(function(acc, item) {
        // Si el grupo no existe, inicialízalo
        if (!acc[item.archetype_name]) {
            acc[item.archetype_name] = [];
        }
        // Añade el item al grupo correcto
        acc[item.archetype_name].push(item);
        return acc;
    }, {});

    // Ordenar alfabéticamente las opciones dentro de cada grupo
    for (var group in groupedData) {
        groupedData[group].sort(function(a, b) {
            return a.tacops_name.localeCompare(b.tacops_name);
        });
    }

    // Ahora crea los optgroups y options ordenados
    Object.keys(groupedData).forEach(function(archetype_name) {
        var optgroup = $('<optgroup>').attr('label', archetype_name);
        groupedData[archetype_name].forEach(function(item) {
            var option = $('<option>').val(item.tacops_id).text(item.tacops_name);
            optgroup.append(option);
        });
        tacopsSelect.append(optgroup);
    });

    tacopsSelect.prop('disabled', false); // Habilitar el select si estaba deshabilitado
    tacopsSelect.val(globalData["idtacop_player_" + player]);
}


$(document).on("change", "#tc_2, #tc_1", function(event) {
	var id = $(this).attr('id');
	var attrEle = id.split('tc_');	
	globalData["idtacop_player_" + attrEle[1]] = $(this).val();
	updatematchdata();
});

$(document).off('click', '#confirmSaveButton').on("click", "#confirmSaveButton", function(event) {
	
	globalData.editable = 0;
	updatematchdata().then(response => {
		$('#saveGameModal').modal('hide');
		localStorage.removeItem('partidaId');
		$('#Match-tab').addClass('d-none');
		$('#Games-tab').tab('show');
		if (typeof pusher !== 'undefined' && pusher !== null) {
		    // La instancia de Pusher existe y se puede desconectar
		    pusher.disconnect();
		}
	}).catch(error => {
	    showAlert(error, 'danger');
	});
	
});


function subscribetopusher(index) {
    // Enable pusher logging - don't include this in production
    Pusher.logToConsole = false;

    pusher = new Pusher('474125d683d2138e10ba', {
        cluster: 'eu'
    });

    channel = pusher.subscribe(index);
    channel.bind('data-changed', function(data) {

        if (sentUpdates.includes(data.updateId)) {
            return;
        }

        Object.keys(data).forEach(function(key) {
            // Comprobación especial para time_player_1 y time_player_2
            if (key.startsWith("time_player_") && 
                ((globalData.counting_direction !== "down" && parseInt(data[key]) > globalData[key]) ||
                 (globalData.counting_direction === "down" && parseInt(data[key]) < globalData[key]))) {
                globalData[key] = parseInt(data[key]);
                printclocks();
            } else if (!key.startsWith("time_player_")) {
                // Actualización general para otras claves
                globalData[key] = isNaN(data[key]) ? data[key] : parseInt(data[key]);
            }
        });
        // Llamadas a funciones de actualización
        updateactiveplayer();
        updatepoints();
    });

    pusher.connection.bind("error", function(err) {
        if (err.error.data.code === 4004) {
            alert("we are sorry :(, but we have reached the limit of simultaneous connections for the app in real time. We have too many people connected simultaneously.");
        }
    });
}

$(document).on('change', '#kill_target_p1, #kill_target_p2', function () {
    // Determinar el select correspondiente para "miniatures killed"
    const correspondingDoneSelect = $(this).attr('id') === 'kill_target_p1' ? '#kill_done_p1' : '#kill_done_p2';
    const selectedValue = parseInt($(this).val());

    // Actualiza globalData con los valores seleccionados
    if ($(this).attr('id') === 'kill_target_p1') {
        globalData.miniatures_to_kill_player_1 = selectedValue || 0;
        globalData.miniatures_killed_player_1 = 0; // Reset al cambiar el valor del objetivo
    } else {
        globalData.miniatures_to_kill_player_2 = selectedValue || 0;
        globalData.miniatures_killed_player_2 = 0; // Reset al cambiar el valor del objetivo
    }

    // Actualiza el segundo select con las opciones correspondientes
    if (!isNaN(selectedValue)) {
        $(correspondingDoneSelect).prop('disabled', false);
        // Mantiene la opción por defecto con value="0"
        $(correspondingDoneSelect).find('option[value="0"]').prop('selected', true).text('Miniatures killed');
        $(correspondingDoneSelect).find('option').not('[value="0"]').remove(); // Remueve otras opciones excepto la por defecto

        // Añade las nuevas opciones basadas en el valor seleccionado
        for (let i = 1; i <= selectedValue; i++) {
            $(correspondingDoneSelect).append(`<option value="${i}">${i} kill</option>`);
        }
    } else {
        $(correspondingDoneSelect).prop('disabled', true);
    }
    updatematchdata();
    updatepoints();
});


// Evento para actualizar globalData cuando se selecciona la cantidad de miniaturas eliminadas
$(document).on('change', '#kill_done_p1, #kill_done_p2', function () {
    const selectedValue = parseInt($(this).val());

    // Actualiza globalData con el valor de miniaturas eliminadas
    if ($(this).attr('id') === 'kill_done_p1') {
        globalData.miniatures_killed_player_1 = selectedValue || 0;
    } else {
        globalData.miniatures_killed_player_2 = selectedValue || 0;
    }
    updatematchdata();
    updatepoints();
});


$('#btn_features').on('show.bs.dropdown', function () {
	if (!localStorage.getItem('partidaId')) {
		$('#dropdown_finish_game').hide();
	}else {
		$('#dropdown_finish_game').show();
	}
});


$(document).off('click', '#dropdown_clock_settings').on('click', '#dropdown_clock_settings', function() {
    $('#clockModal').modal('show');
});


$(document).off('click', '#dropdown_finish_game').on('click', '#dropdown_finish_game', function() {
    $('#saveGameModal').modal('show');
});



$(document).on('click', '#share_results', function() {
    // Seleccionamos el contenedor que queremos capturar (ajusta el selector si es necesario)
    var elementToCapture = $('#match-tab-pane')[0];

    // Usamos html2canvas para capturar el contenido
    html2canvas(elementToCapture).then(function(canvas) {
        // Convertimos el canvas a una imagen en formato base64
        var imageBase64 = canvas.toDataURL('image/png');

        // Enviamos la imagen al servidor mediante AJAX
        $.ajax({
            url: './fun/upload_shared_image.php', // Archivo PHP que se encargará de procesar la imagen
            type: 'POST',
            data: {
                image: imageBase64
            },
            success: function(response) {
                // El servidor debe devolver el "game_id" o identificador único de la imagen
                var gameId = response; // Asegúrate de que el backend devuelve el game_id

                // Obtener el dominio actual
                var currentDomain = window.location.origin;

                // Ahora creamos el enlace a la página PHP que genera las etiquetas Open Graph
                var previewUrl = currentDomain + '/public/shared_game_preview.php?game_id=' + gameId;

                // Creamos el mensaje de WhatsApp con el enlace a la página PHP intermedia
                var whatsappMessage = encodeURIComponent(previewUrl);

                // Creamos el enlace de WhatsApp con el mensaje y la página intermedia
                var whatsappURL = 'https://wa.me/?text=' + whatsappMessage;

                // Abrimos el enlace de WhatsApp en una nueva ventana
                window.open(whatsappURL, '_blank');
            },
            error: function() {
                alert('Error al subir la imagen.');
            }
        });
    });
});
