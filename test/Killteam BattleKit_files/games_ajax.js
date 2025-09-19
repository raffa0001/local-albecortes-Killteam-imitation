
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
function showDeleteModal() {
    var confirmDelete = $('#translation-confirm-delete').text(); // Obtener el texto de confirmación de borrado
    var cancelText = $('#translation-cancel').text();
    var acceptText = $('#translation-accept').text();

    // Actualizar el modal con los textos adecuados
    $('#messageModalLabel').text('Confirmar acción'); // Puedes cambiar esto si lo prefieres
    $('#messageModal .modal-body').text(confirmDelete); // Texto de confirmación de borrado
    $('#cancelButton').text(cancelText);  // Texto del botón cancelar
    $('#confirmButton').text(acceptText); // Texto del botón confirmar

    // Mostrar el modal
    $('#messageModal').modal('show');
}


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
    var idPartida = $(this).data('id'); // ID de la partida

    if ($(this).hasClass('disabled-link')) {
        return;
    }

    // Mostrar el modal directamente ya que no necesitamos cambiar el texto
    $('#messageModal').modal('show');

    // Confirmar borrado cuando se hace clic en el botón de confirmación
    $('#confirmButton').off().on('click', function() {
        $('#messageModal').modal('hide');
        $.ajax({
            url: './fun/process_matchdata.php',
            type: 'POST',
            data: { index: idPartida, mode: "borrarPartida" },
            success: function(response) {
                var data = JSON.parse(response);
                if (data.status === "success") {
                    // Eliminar la fila basándonos en el idPartida
                    $('tr[data-id="' + idPartida + '"]').remove();

                    // Limpiar referencia de partida
                    var partidaId = localStorage.getItem('partidaId');
                    if (partidaId == idPartida) {
                        localStorage.removeItem('partidaId');
                        $('#Match-tab').addClass('d-none');
                    }

                    showAlert(data.message, data.status);
                } else {
                    showAlert(data.message, data.status);
                }
            },
            error: function() {
                showAlert('Error al borrar la partida.', 'danger');
            }
        });
    });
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

$(document).on('click', '#saveGame', function (e) {

    localStorage.removeItem('partidaId');
    var faccion_player_1 = $('#create_match_faccion_player_1').val();
    var faccion_player_2 = $('#create_match_faccion_player_2').val();
    var user_rival = $('#selected-rival-id').val();
    var terrain_type = $('#terrain-type').val();

    // Envía los datos al back-end
    $.ajax({
        url: './fun/process_matchdata.php',
        type: 'POST',
        dataType: 'json',
        data: {
          faccion_player_1: faccion_player_1,
          faccion_player_2: faccion_player_2,
          user_rival: user_rival,
          terrain_type: terrain_type,
          mode: "createMatch"
        },
        success: function(respuesta) {
            if (respuesta.success) {
                TP1 = 0, TP2 = 1, TP3 = 1, TP4 = 1;
                $('#createGameModal').modal('hide');
                localStorage.removeItem('partidaId');
                globalData = createDefaultGlobalData();
                globalData.faccion_player_1 = respuesta.data.faccion_player_1;
                globalData.faccion_player_2 = respuesta.data.faccion_player_2;
                editableGame = ((globalData.editable == 1) ? true : false);
                localStorage.setItem('partidaId', respuesta.data.idPartida);
                getActiveGameData(respuesta.data.idPartida);
                $('#Match-tab').removeClass('d-none').tab('show');

            } else {
                alert(data.error);
            }        
        },
        error: function() {
          // Manejar errores, por ejemplo, mostrando un mensaje al usuario
          alert('Error al crear la partida.');
        }
    });
});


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


$(document).on('click', '#shareGame', function (e) {
    var selectedUserId = $('#selected-share-rival-id').val(); // ID del usuario seleccionado

    // Verificar si ambos ID están presentes
    if (!selectedUserId || !idPartidaParaCompartir) {
        showAlert('Por favor, selecciona un usuario y asegúrate de que la partida es válida', 'warning');
        return;
    }

    // Realizar la petición AJAX
    $.ajax({
        url: './fun/process_matchdata.php', // URL correcta
        type: 'POST',
        data: {
            userId: selectedUserId,
            index: idPartidaParaCompartir,
            mode: 'shareWithUser'
        },
        success: function(response) {
            var data = JSON.parse(response);
            showAlert(data.message, data.status);
            $('#shareGameModal').modal('hide');
            $('#gamesTable').bootstrapTable('refresh');
        },
        error: function() {
            showAlert('Error al compartir la partida', 'danger');
        }
    });
});

$(document).on('click', '#confirmLockModal', function (e) {
    $.ajax({
        type: 'POST',  
        url: './fun/process_matchdata.php',  
        data: { 
            'mode':'changeEditable',
            'index': idPartidaParaCompartir                   
        },
        success: function(response) {
            var data = JSON.parse(response);
            showAlert(data.message, data.status);
            $('#gamesTable').bootstrapTable('refresh');
            $('#modalLockGame').modal('hide');
        },
        error: function() {
            showAlert('Error al enviar la información al servidor', 'danger');
        }            
    });   
});   

function searchUser(inputElement, suggestionsContainer) {
    var searchQuery = $(inputElement).val();

    if (searchQuery.length < 2) {
        $(suggestionsContainer).empty().hide();
        return;
    }

    $.ajax({
        url: './fun/search_user.php',
        type: 'GET',
        dataType: 'json',
        data: { query: searchQuery },
        success: function(data) {
            var container = $(suggestionsContainer);
            container.empty();
            if (data.length > 0) {
                $.each(data, function(index, item) {
                    container.append($('<div>')
                        .addClass('suggestion-item')
                        .text(item.display_name)
                        .attr('data-user-id', item.id)
                    );
                });
                container.show();
            } else {
                container.hide();
            }
        },
        error: function(xhr, status, error) {
            console.error(error);
        }
    });
}

function selectUserSuggestion(suggestionElement, inputElement, hiddenIdElement) {
    var userId = $(suggestionElement).data('user-id');
    var userName = $(suggestionElement).text();
    $(inputElement).val(userName);
    $(hiddenIdElement).val(userId); // Asegúrate de que esta línea está configurada correctamente
    $(suggestionElement).parent().empty().hide();
}

function sendFriendInvite(inviteEmailElement, inviteEmailUrl) {
    var friendInviteEmail = $(inviteEmailElement).val();

    $.ajax({
        url: inviteEmailUrl,
        type: 'POST',
        data: { email: friendInviteEmail },
        success: function(response) {
            var data = JSON.parse(response);
            $(inviteEmailElement).parent().addClass("d-none");
            showAlert(data.message, data.status);
        },
        error: function() {
            showAlert('Error al enviar la información al servidor', 'danger');
        }
    });
}


$(document).on('input', '#messageInput', function (e) {
    this.style.height = 'auto';  // Resetea la altura
    this.style.height = (this.scrollHeight) + 'px';  // Ajusta la altura basada en el contenido
});



$(document).on('click', '#contextMenu .notes', function (event) {
    
    event.stopPropagation(); 

    if ($(this).hasClass('disabled-link')) {
        return; // No hace nada si la opción está deshabilitada
    }

    var idPartida = $(this).data('id');
    $('#notesModal').data('idPartida', idPartida);

    // Realiza la petición AJAX para cargar las notas existentes
    $.ajax({
        url: 'fun/process_matchdata.php',
        type: 'POST',
        data: {
            mode: 'getNotes',
            id_partida: idPartida
        },
        success: function(response) {
            var data = JSON.parse(response);
            console.log("Datos recibidos:", data); // Agrega un log para ver los datos recibidos

            if (data.success) {
                // Limpia el área de mensajes cada vez que se abre el modal para evitar duplicados
                $('#messagesArea').empty();
                console.log("Área de mensajes limpiada");
                data.notas.forEach(function(nota) {
                    addMessageToModal(nota.notas, nota.created_at, nota.image_path, nota.id);
                });
            } else {
                $('#messagesArea').append($('<p/>', { text: data.message }));
            }

            $('#notesModal').modal('show');
        },
        error: function(xhr, status, error) {
            console.error("Error al cargar notas: ", error);
            $('#notesModal').modal('show');
        }
    });
});


$(document).on('click', '#sendMessageBtn', function() {
    // Determinar si estamos en modo de edición comprobando el atributo de datos 'data-editing'
    var isEditing = $(this).data('editing'); 
    var noteId = $(this).data('note-id');
    var message = $('#messageInput').val().trim();

    if (message === '') {
        return;
    }

    var formData = new FormData();
    formData.append('notes', message);
    formData.append('id_partida', $('#notesModal').data('idPartida'));

    // Comprobar si estamos en modo de edición o inserción
    if (isEditing) {
        formData.append('mode', 'updateNote');
        formData.append('noteId', noteId);
    } else {
        formData.append('mode', 'insertNotes');
    }

    $.ajax({
        url: './fun/process_matchdata.php',
        type: 'POST',
        data: formData,
        processData: false,
        contentType: false,
        success: function(response) {
            var data = JSON.parse(response);
            if (data.success) {
                if (isEditing) {
                    var existingMessage = $('div.notes-message[data-note-id="' + noteId + '"]');
                    existingMessage.find('.notes-message-text').text(message); 
                } else {
                    if ($('#messagesArea .notes-message').length === 0) {
                        $('#messagesArea').html('');
                    }
                    addMessageToModal(message, data.created_at, null, data.noteId);
                }
                $('#messageInput').val(''); 
                $('#messageInput').css('height', 'auto');
                $('#sendMessageBtn').removeData('editing').removeData('note-id'); 
            } else {
                alert('Hubo un problema al guardar tu mensaje. Por favor, intenta de nuevo.');
            }
        }
    });
});




function addMessageToModal(message, createdAt, imagePath = null, noteId) {
    var icons = $('<small/>', { text: createdAt }).append(
        $('<i/>', { class: 'bi bi-trash3-fill delete-icon', 'data-note-id': noteId, style: 'margin-left: 5px; cursor: pointer; font-size: 1.1em;' })
    );

    // Solo añadir el ícono de edición si no hay imagePath (es un mensaje de texto)
    if (!imagePath) {
        icons.append($('<i/>', { class: 'bi bi-pencil-fill edit-icon', 'data-note-id': noteId, style: 'margin-left: 5px; cursor: pointer; font-size: 1.1em;' }));
    }

    var noteHtml = $('<div/>', { class: 'notes-message', 'data-note-id': noteId }).append(
        $('<p/>', { class: 'notes-message-text', text: message }).css({'white-space': 'pre-line'}),
        imagePath ? $('<img/>', { class: 'notes-message-image', src: imagePath, style: 'max-width: 100%;' }) : '',
        icons
    );

    $('#messagesArea').append(noteHtml);

    // Asegurarse de inicializar o actualizar Viewer.js para las imágenes
    if (imagePath) {
        if (window.imageViewer) {
            window.imageViewer.update();
        } else {
            initializeViewer();
        }
    }
}

$(document).on('click', '.edit-icon', function() {
    var noteId = $(this).data('note-id');
    var messageText = $(this).closest('.notes-message').find('.notes-message-text').text();

    // Cargar el mensaje en el textarea
    $('#messageInput').val(messageText);
    // Guardar el id del mensaje en el botón de enviar
    $('#sendMessageBtn').data('editing', true).data('note-id', noteId);

    // Desplazar el foco al textarea
    $('#messageInput').focus();
    $('#messageInput').css('height', $('#messageInput')[0].scrollHeight + 'px');

});


$(document).on('click', '.delete-icon', function(event) {
    event.stopPropagation(); // Evitar que el evento clic se propague.
    var noteId = $(this).data('note-id');

    if (confirm('¿Estás seguro de que quieres borrar esta nota?')) {
        // Envía la solicitud de borrado al backend
        $.ajax({
            url: './fun/process_matchdata.php',
            type: 'POST',
            data: { mode: 'deleteNote', noteId: noteId },
            success: function(response) {
                var data = JSON.parse(response);
                if (data.success) {
                    // Borrar visualmente la nota del DOM
                    $('div.notes-message[data-note-id="' + noteId + '"]').remove();
                } else {
                    alert(data.message);
                }
            },
            error: function() {
                alert('Error al comunicarse con el servidor. Por favor, verifica tu conexión.');
            }
        });
    }
});



$(document).on('click', '#imageUpload', function() {
    $('#hiddenImageUpload').click();
});

$('#hiddenImageUpload').change(function(e) {
    var file = e.target.files[0];
    var idPartida = $('#notesModal').data('idPartida');

    if (file) {
        var formData = new FormData();
        formData.append('image', file);
        formData.append('noteId', idPartida); 
        formData.append('mode', 'uploadImage');

        // Sube la imagen
        $.ajax({
            url: './fun/process_matchdata.php',
            type: 'POST',
            data: formData,
            processData: false,
            contentType: false,
            success: function(response) {
                // Manejo de la respuesta del servidor
                var data = JSON.parse(response);
                if(data.success) {
                    addMessageToModal('', data.created_at, data.filePath, data.noteId);
                } else {
                    console.error("Error al subir imagen");
                }
            },
            error: function(xhr, status, error) {
                console.error("Error al subir imagen: ", error);
            }
        });
    }
});

