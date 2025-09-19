

var elementoSeleccionado = null;
var shiftPressed = false;


$(window).resize(ajustarTamanio);

// Función para ajustar el tamaño del mapa
function ajustarTamanio() {
    
    if($('#mapa') && $("#mapa-container")) {
        var mapaImg = new Image();
        mapaImg.src = $('#mapa').css('background-image').replace(/url\((['"])?(.*?)\1\)/gi, '$2').split(',')[0];

        mapaImg.onload = function() {
            var anchoContenedor = $("#mapa-container").width();
            var escala = anchoContenedor / mapaImg.width;
            $("#mapa").css({width: mapaImg.width * escala, height: mapaImg.height * escala});
            $("#mapa").data('anchoOriginal', mapaImg.width);
            $("#mapa").data('altoOriginal', mapaImg.height);
        };
    }
}

$(document).off('change', '#esceno-select').on('change', '#esceno-select', function (e) {
    var tipoSeleccionado = $(this).val();
    cargarEscenografia(tipoSeleccionado);
});

$(document).off('change', '#mission-select').on('change', '#mission-select', function (e) {
    var cssValue = "url(../img/esceno_elements/" + $(this).val() + "-min.png)";
    $("#mapa").css({"background-image": cssValue });
});

function makeMapDroppable() {

    // Código para el contenedor droppable
    $('#mapa').droppable({
        accept: '.escenografia-ejemplo',
        drop: function(event, ui) {

            var offsetMapa = $(this).offset();
            var cursorX = event.pageX - offsetMapa.left;
            var cursorY = event.pageY - offsetMapa.top;

            // Calcular la escala actual del mapa
            var escala = $("#mapa-container").width() / $("#mapa").data('anchoOriginal');

            var anchoImagenOriginal = ui.helper[0].naturalWidth;
            var altoImagenOriginal = ui.helper[0].naturalHeight;

            // Calcular el tamaño de la imagen después de aplicar la escala
            var anchoImagenEscala = anchoImagenOriginal * escala;
            var altoImagenEscala = altoImagenOriginal * escala;

            // Ajustar la posición para que el centro de la imagen coincida con la posición del cursor
            var x = cursorX - anchoImagenEscala / 2;
            var y = cursorY - altoImagenEscala / 2;

            var copia = $(ui.helper).clone(false)
                    .removeClass('escenografia-ejemplo dragging')
                    .addClass('escenografia')
                    .css({
                        position: 'absolute',
                        left: x + 'px',
                        top: y + 'px',
                        width: anchoImagenEscala + 'px',
                        height: altoImagenEscala + 'px'
                    })
                    .data('ancho-original', anchoImagenOriginal)
                    .data('alto-original', altoImagenOriginal)
                    .data('escala', escala);
            $(this).append(copia);
            $('#mapa').focus().select();
            seleccionarElemento(copia);
            hacerElementoDraggable(copia);
        }
    });
}

function cargarEscenografia(tipo) {
    $.ajax({
        url: '../fun/get_images_sceno.php', // Asegúrate de que esta URL sea correcta
        type: 'GET',
        data: { tipo: tipo },
        success: function(data) {
            $('#escenografia-container').empty();
            data.forEach(function(imgSrc) {
                var img = $('<img src="../img/esceno_elements/' + imgSrc + '" class="escenografia-ejemplo">');
                $('#escenografia-container').append(img);
                hacerImagenMuestraDraggable(img);
            });
        },
        error: function() {
            console.error('Error al cargar las imágenes de escenografía');
        }
    });
}


// Hacer que la imagen de muestra sea arrastrable
function hacerImagenMuestraDraggable(imagen) {
    $(imagen).draggable({
        helper: 'clone',
        revert: 'invalid',
        start: function(event, ui) {
            $(ui.helper).addClass("dragging");
        }
    });
}

// Seleccionar un elemento
function seleccionarElemento(elemento) {
    if (elementoSeleccionado) {
        $(elementoSeleccionado).removeClass('escenografia-seleccionada');
    }
    elementoSeleccionado = elemento;
    $(elementoSeleccionado).addClass('escenografia-seleccionada');
    // Obtener las transformaciones actuales
    var transformValues = getTransformMatrixValues($(elementoSeleccionado).css('transform'));
    translateX = transformValues.translateX;
    translateY = transformValues.translateY;
    rotateAngle = transformValues.rotate;
}


$(document).off('click', '#left-arrow').on('click', '#left-arrow', function (e) {
    $('#escenografia-container').animate({
        scrollLeft: '-=300'
    }, 'fast');
});

$(document).off('click', '#right-arrow').on('click', '#right-arrow', function (e) {
    $('#escenografia-container').animate({
        scrollLeft: '+=300'
    }, 'fast');
});


function obtenerAnguloRotacion(elemento) {
    var transformacion = $(elemento).css("transform");
    var angulo = 0;
    if (transformacion !== 'none') {
        var valores = transformacion.split('(')[1].split(')')[0].split(',');
        var a = parseFloat(valores[0]);
        var b = parseFloat(valores[1]);
        angulo = Math.round(Math.atan2(b, a) * (180 / Math.PI));
    }
    return angulo;
}

function hacerElementoDraggable(elemento) {
    $(elemento).draggable({
        containment: "#mapa",
        scroll: false,
        start: function(event, ui) {
            var elemento = $(this);
            var matrix = elemento.css('transform');
            var transformValues = getTransformMatrixValues(matrix);
            elemento.data('inicioDrag', {
                mouseX: event.pageX,
                mouseY: event.pageY,
                transform: transformValues
            });
        },
        drag: function(event, ui) {
            var elemento = $(this);
            var inicioDrag = elemento.data('inicioDrag');
            var transform = inicioDrag.transform;

            // Calcular el desplazamiento del ratón
            var dx = event.pageX - inicioDrag.mouseX;
            var dy = event.pageY - inicioDrag.mouseY;

            // Actualizar la traslación sin modificar la rotación
            var nuevaTransform = `translate(${transform.translateX + dx}px, ${transform.translateY + dy}px) ` +
                                 `rotate(${transform.rotate}deg)`; 
            elemento.css('transform', nuevaTransform);

            // Actualizar la posición del ratón
            inicioDrag.mouseX = event.pageX;
            inicioDrag.mouseY = event.pageY;
        }
    });
}


function getTransformMatrixValues(matrix) {
    var match = matrix.match(/matrix.*\((.+)\)/);
    
    if (match && match[1]) {
        var values = match[1].split(', ');
        var a = parseFloat(values[0]);
        var b = parseFloat(values[1]);
        var angle = Math.round(Math.atan2(b, a) * (180 / Math.PI)); // Rotación en grados

        return {
            scaleX: a,
            scaleY: parseFloat(values[3]),
            rotate: angle,
            translateX: parseFloat(values[4]),
            translateY: parseFloat(values[5])
        };
    } else {
        // Retornar valores predeterminados o manejar el error
        return {
            scaleX: 1,
            scaleY: 1,
            rotate: 0,
            translateX: 0,
            translateY: 0
        };
    }
}

// Evento keydown para rotar o eliminar un elemento seleccionado
$(document).keydown(function(e) {
    
    if (e.keyCode === 37 || e.keyCode === 38 || e.keyCode === 39 || e.keyCode === 40) {
        e.preventDefault();
    }

    if (!elementoSeleccionado) return;

    if (e.keyCode === 16) { // Tecla Shift
        shiftPressed = true;
    }

    if (e.keyCode === 38) { // Flecha arriba
        moveElement('up', 5);
    } else if (e.keyCode === 40) { // Flecha abajo
        moveElement('down', 5);
    } else if (e.keyCode === 37) { // Flecha izquierda
        if (shiftPressed) {
            rotateElement(-5);
        } else {
            moveElement('left', 5);
        }
    } else if (e.keyCode === 39) { // Flecha derecha
        if (shiftPressed) {
            rotateElement(5);
        } else {
            moveElement('right', 5);
        }
    } else if (e.keyCode === 46 && $(elementoSeleccionado).hasClass('escenografia-seleccionada')) { // Tecla Suprimir
        $(elementoSeleccionado).remove();
        elementoSeleccionado = null;
        return;
    } else if (e.keyCode === 27 && $(elementoSeleccionado).hasClass('escenografia-seleccionada')) { // Tecla Esc
        $(elementoSeleccionado).removeClass("escenografia-seleccionada");
        elementoSeleccionado = null;
        return;
    }
});

$(document).keyup(function(e) {
    if (e.keyCode === 16) { // Tecla Shift
        shiftPressed = false;
    }
});

// Evento click en elemento de escenografía en el mapa
$(document).on("click", ".escenografia", function(event) {
    seleccionarElemento(this);
});

$(document).on("touchstart", ".escenografia", function(event) {
    seleccionarElemento(this);
});

$(document).click(function(e){
    if (!elementoSeleccionado) return;
    // Si 'elementoSeleccionado' no es el objetivo del clic y no es un ancestro del objetivo
    if (!$(elementoSeleccionado).is(e.target) && 
        $(elementoSeleccionado).has(e.target).length === 0 &&
        !$(e.target).closest('.map-style-button').length &&
        !$(e.target).closest('.escenografia').length) {
        $(elementoSeleccionado).removeClass("escenografia-seleccionada");
        elementoSeleccionado = null;
    }
}); 


// Variables globales
let moveInterval;
let rotateInterval;
// Asumimos que estas propiedades se inicializan en algún momento
let translateX = 0;
let translateY = 0;
let rotateAngle = 0;

// Función ajustada para mover el elemento teniendo en cuenta la rotación
function moveElement(direction, amount) {
    if (!elementoSeleccionado) return;

    switch (direction) {
        case 'up': translateY -= amount; break;
        case 'down': translateY += amount; break;
        case 'left': translateX -= amount; break;
        case 'right': translateX += amount; break;
    }

    applyTransform();
}

function rotateElement(angleIncrement) {
    if (!elementoSeleccionado) return;

    rotateAngle += angleIncrement;
    applyTransform();
}

function applyTransform() {
    let transform = `translate(${translateX}px, ${translateY}px) rotate(${rotateAngle}deg)`;
    $(elementoSeleccionado).css('transform', transform);
}


// Funciones para comenzar y detener el movimiento
function startMoveAction(direction, amount) {
    stopAllActions();
    moveInterval = setInterval(() => moveElement(direction, amount), 100);
}

function stopMoveAction() {
    clearInterval(moveInterval);
}

// Funciones para comenzar y detener la rotación
function startRotateAction(amount) {
    stopAllActions();
    rotateInterval = setInterval(() => rotateElement(amount), 100);
}

function stopRotateAction() {
    clearInterval(rotateInterval);
}

function stopAllActions() {
    clearInterval(moveInterval);
    clearInterval(rotateInterval);
}

// Eventos para botones de movimiento
$(document).on('mousedown touchstart', '#move-up', () => startMoveAction('up', 5))
           .on('mouseup mouseleave touchend', '#move-up', stopMoveAction);

$(document).on('mousedown touchstart', '#move-down', () => startMoveAction('down', 5))
           .on('mouseup mouseleave touchend', '#move-down', stopMoveAction);

$(document).on('mousedown touchstart', '#move-left', () => startMoveAction('left', 5))
           .on('mouseup mouseleave touchend', '#move-left', stopMoveAction);

$(document).on('mousedown touchstart', '#move-right', () => startMoveAction('right', 5))
           .on('mouseup mouseleave touchend', '#move-right', stopMoveAction);

// Eventos para botones de rotación
$(document).on('mousedown touchstart', '#rotate-left', () => startRotateAction(-5))
           .on('mouseup mouseleave touchend', '#rotate-left', stopRotateAction);

$(document).on('mousedown touchstart', '#rotate-right', () => startRotateAction(5))
           .on('mouseup mouseleave touchend', '#rotate-right', stopRotateAction);

$(document).on("click", "#delete-map", function(event) {
    $(elementoSeleccionado).remove();
    elementoSeleccionado = null;
});

