
var idPartidaParaCompartir = null;

function loadgame() {

    var $table = $('#gamesTable');

    // Inicializa la tabla de Bootstrap
    $table.bootstrapTable({
        locale: 'es-ES',
        formatNoMatches: function () {
            return noMatchesText;
        }
    });
    setTimeout(function() {
        $('.buttons-toolbar button').addClass('btn-sm');
        $('.buttons-toolbar .search input').addClass('form-control-sm');
    }, 100);

}

function rowAttributes(row, index) {
    return {
        'data-id': row['data-id']  
    };
}

// Función simplificada para mostrar el modal de confirmación de borrado
function showDeleteModal() {}


// Al hacer clic en el botón de tres puntos, mostrar el menú desplegable
$(document).on('click', '.dropdown-toggle', function (event) {
    event.stopPropagation();

    var id = $(this).data('id');
    var opponent = $(this).data('opponent');
    var rol = $(this).data('rol');

    // Guarda la fila actual antes de mostrar el menú desplegable
    currentRow = $(this).closest('tr');

    // Actualiza los enlaces con la información correcta
    $('#contextMenu .editar').data('id', id);
    $('#contextMenu .borrar').data('id', id);
    $('#contextMenu .lock').data('id', id);
    $('#contextMenu .share').data('id', id);
    $('#contextMenu .notes').data('id', id);

    // Resetea las clases por si previamente se modificaron
    $('#contextMenu .dropdown-item').removeClass('disabled-link');

    // Si el rol es 'invitado', deshabilita ciertas opciones
    if (rol === 'invitado') {
        $('#contextMenu .borrar, #contextMenu .lock, #contextMenu .share').addClass('disabled-link');
    }

    // Obtén la posición del botón de los tres puntos
    var buttonPos = $(this).offset();
    var buttonWidth = $(this).outerWidth();
    var buttonHeight = $(this).outerHeight();

    // Obtén las dimensiones del menú
    var menuWidth = $('#contextMenu').outerWidth();

    // Calcula la posición del menú
    var menuPos = {
        top: buttonPos.top + buttonHeight, // Abajo del botón
        left: buttonPos.left - menuWidth + buttonWidth // A la izquierda del botón
    };

    // Posiciona y muestra el menú
    $('#contextMenu').css({
        display: 'block',
        top: menuPos.top + "px",
        left: menuPos.left + "px"
    });
});

// Cerrar el menú desplegable al hacer clic fuera de él
$(document).on('click', function (event) {
    if (!$(event.target).closest('#contextMenu').length) {
        $('#contextMenu').hide();
    }
});

$(document).on('click', '#contextMenu .editar', function (event) {
    event.preventDefault();
    localStorage.removeItem('partidaId');
    var idPartida = $(this).data('id');
    localStorage.setItem('partidaId', idPartida);
    $('#Match-tab').removeClass('d-none').tab('show');
    getActiveGameData(idPartida);
});

// Al hacer clic en el botón borrar
$(document).on('click', '#contextMenu .borrar', function(event) {
    event.preventDefault();
});



$(document).on('click', '#contextMenu .lock', function (event) {
    event.preventDefault();
    if ($(this).hasClass('disabled-link')) {
        return;
    }
    idPartidaParaCompartir = $(this).data('id'); // Guarda el ID de la partida
    var myModal = new bootstrap.Modal(document.getElementById('modalLockGame'), {
    });
    myModal.show();
});

$(document).on('click', '#contextMenu .share', function (event) {
    event.preventDefault();
    if ($(this).hasClass('disabled-link')) {
        return;
    }
    idPartidaParaCompartir = $(this).data('id'); // Guarda el ID de la partida
    var myModal = new bootstrap.Modal(document.getElementById('shareGameModal'), {
    });
    myModal.show();
});


$(document).on('click', '#createGame', function (e) {
  $('#createGameModal').modal('show');
});

$(document).on('click', '#saveGame', function (e) {});


$(document).on("change", "#create_match_faccion_player_1", function(event) {
    globalData.faccion_player_1 = $("#create_match_faccion_player_1").val();
    $(".faccion_player_img_1").attr("src","./img/facciones/" + globalData.faccion_player_1 + ".png");
});

$(document).on("change", "#create_match_faccion_player_2", function(event) {
    globalData.faccion_player_2 = $("#create_match_faccion_player_2").val();
    $(".faccion_player_img_2").attr("src","./img/facciones/" + globalData.faccion_player_2 + ".png");
});



function dateSorter(a, b) {
  var aInt = parseInt(a);
  var bInt = parseInt(b);
  
  if (aInt > bInt) {
    return 1;
  }
  if (aInt < bInt) {
    return -1;
  }
  return 0;
}


$(document).on('click', function(e) {
    // Verifica si el clic no es en el campo de búsqueda de usuario o en una sugerencia
    if (!$(e.target).closest('#user-rival, #share-user, .suggestion-item').length) {
        // Oculta los contenedores de sugerencias de ambos modales
        $('#userSuggestions, #shareUserSuggestions').empty().hide();
    }
});

$(document).on('input', '#user-rival, #share-user', function (event) {
    var suggestionsContainer = $(this).attr('id') === 'user-rival' ? '#userSuggestions' : '#shareUserSuggestions';
    searchUser(this, suggestionsContainer);
});

$(document).on('click', '#invite-user, #share-with-user', function(e) {
    e.preventDefault();
    var target = $(this).attr('id') === 'invite-user' ? '#friendInviteEmail' : '#shareFriendInviteEmail';
    $(target).removeClass('d-none').find('input').focus();
});

$(document).on("click", "#send-friendInviteEmail", function(event) {
    sendFriendInvite("#friendInviteEmail input", './fun/process_invite_email.php');
});

$(document).on('click', '#send-friendInviteEmail, #send-shareFriendInviteEmail', function(event) {
    var containerId = $(this).attr('id') === 'send-friendInviteEmail' ? '#friendInviteEmail' : '#shareFriendInviteEmail';
    var inviteEmailElement = containerId + ' input'; // Selecciona el campo de entrada de correo electrónico
    var inviteEmailUrl = './fun/process_invite_email.php'; // URL para la solicitud AJAX

    sendFriendInvite(inviteEmailElement, inviteEmailUrl); // Llama a la función con los parámetros adecuados
});

$(document).on('click', '.suggestion-item', function() {
    var containerId = $(this).closest('.suggestions-container').attr('id');
    var inputElement = (containerId === 'userSuggestions') ? '#user-rival' : '#share-user';
    var hiddenIdElement = (containerId === 'userSuggestions') ? '#selected-rival-id' : '#selected-share-rival-id';

    selectUserSuggestion(this, inputElement, hiddenIdElement);
});


$(document).on('click', '#shareGame', function (e) {});

$(document).on('click', '#confirmLockModal', function (e) {});   

function searchUser(inputElement, suggestionsContainer) {}

function selectUserSuggestion(suggestionElement, inputElement, hiddenIdElement) {
    var userId = $(suggestionElement).data('user-id');
    var userName = $(suggestionElement).text();
    $(inputElement).val(userName);
    $(hiddenIdElement).val(userId); // Asegúrate de que esta línea está configurada correctamente
    $(suggestionElement).parent().empty().hide();
}

function sendFriendInvite(inviteEmailElement, inviteEmailUrl) {}


$(document).on('input', '#messageInput', function (e) {
    this.style.height = 'auto';  // Resetea la altura
    this.style.height = (this.scrollHeight) + 'px';  // Ajusta la altura basada en el contenido
});





