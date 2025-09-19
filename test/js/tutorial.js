let steps;

let currentStep = 0;

function showStep() {

    const step = steps[currentStep];

    if (step.isFinalStep) {
        $('#tutorialSpeechBubble').css({ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' });
        $('#tutorialText').text(step.text);
        $('#tutorialHighlight').hide();
        $('#tutorialOverlay').show();
        $('#nextStep').addClass('d-none');
        $('#skipTutorial').addClass('d-none');
        $('#closeTutorial').removeClass('d-none');
        $('#tutorialDone').removeClass('d-none');
    } else {

        // Restablece el z-index del paso anterior
        if (currentStep > 0) {
            const prevStep = steps[currentStep - 1];
            const prevElement = document.getElementById(prevStep.elementId);
            prevElement.style.zIndex = prevStep.originalZIndex;
        }

        const element = document.getElementById(step.elementId);
        const rect = element.getBoundingClientRect();

        // Guarda el z-index original y establece uno nuevo
        step.originalZIndex = element.style.zIndex;
        element.style.zIndex = 1002;  // Asegúrate de que este z-index esté por encima del de la máscara

        // Posiciona y dimensiona el resaltado
        $('#tutorialHighlight').css({
            top: rect.top + 'px',
            left: rect.left + 'px',
            width: rect.width + 'px',
            height: rect.height + 'px'
        });

        // Actualiza el texto y posiciona el globo de texto
        $('#tutorialText').html(step.text);
        // Ajuste de la posición del globo de información
        const bubble = $('#tutorialSpeechBubble');
        const bubbleWidth = bubble.outerWidth();
        const bubbleHeight = bubble.outerHeight();
        const windowWidth = $(window).width();
        const windowHeight = $(window).height();

        let bubbleTop = rect.bottom + 10; // Posición por defecto: debajo del elemento
        let bubbleLeft = rect.left + 10;

        // Ajustar si el globo se sale de la pantalla
        if (bubbleTop + bubbleHeight > windowHeight) {
            bubbleTop = rect.top - bubbleHeight - 10; // Arriba del elemento
        }

        if (bubbleLeft + bubbleWidth > windowWidth) {
            bubbleLeft = windowWidth - bubbleWidth - 20; // Ajustar a la derecha
        }
        $('#nextStep').removeClass('d-none');
        $('#closeTutorial').addClass('d-none');
        $('#tutorialDone').addClass('d-none');
        bubble.css({ top: bubbleTop + 'px', left: bubbleLeft + 'px' });

    }
    $('#tutorialOverlay').show();
}

$(document).on('click', '#nextStep', function() {
    currentStep++;
    if (currentStep < steps.length) {
        showStep();
    } else {
        // Este bloque solo es necesario si decides no usar un botón "Cerrar" separado
        $('#tutorialOverlay').hide();
        // Restablece o realiza cualquier limpieza necesaria aquí
    }
});

$(document).on('click', '#skipTutorial', function() {
    // Restablece el z-index del elemento actual
    if (currentStep < steps.length) {
        const currentElement = document.getElementById(steps[currentStep].elementId);
        currentElement.style.zIndex = steps[currentStep].originalZIndex;
    }

    $('#tutorialOverlay').hide();
});

$(document).on('click', '#closeTutorial', function() {
    $('#tutorialOverlay').hide();
    // Restablece o realiza cualquier limpieza necesaria aquí
});

function gettutorialdata () {
    
    if ($('#row_player_1').hasClass('d-none')) {
        compressview();
    }    

    $.ajax({
        url: '../fun/getTutorialSteps.php',
        type: 'GET',
        dataType: 'json',
        success: function(data) {
            steps = data; // Aquí tienes tus datos
            showStep();
        },
        error: function(jqXHR, textStatus, errorThrown) {
            console.error('Error en la solicitud AJAX:', textStatus, errorThrown);
        }
    });
}

// Inicializa el tutorial
$('#dropdown_start_tutorial').click(gettutorialdata);