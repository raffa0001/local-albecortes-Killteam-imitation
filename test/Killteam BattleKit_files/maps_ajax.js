let currentPage = 1;
let isLoading = false;
let lastScrollTop = 0;
let previousScrollTop = 0;
let translations = {}; // Definir el objeto de traducciones

function loadMapsCreator() {
    // Inicializar eventos
    $('#sort-option, #sort-mission-select, #sort-esceno-select').change(function() {
        currentPage = 1;
        $('#maps-container').empty();  // Limpiar contenedor al cambiar filtros
        loadMaps($('#sort-option').val(), currentPage, false);
    });
    
    $('#create-map').click(showCreateMapContainer);
    $('#cancel-create-map').click(showViewMapContainer);
    $('#save-map').click(showSaveMapModal);
    $('#saveMapBtn').click(saveMap);

    // Evento de scroll para cargar más mapas
    $(window).on('scroll', function() {
        var st = $(this).scrollTop();
        if (st > lastScrollTop) {
            // Solo carga más mapas si el usuario se desplaza hacia abajo
            if ($(window).scrollTop() + $(window).height() >= $(document).height() - 100 && !isLoading && $('#create-maps-container').hasClass("d-none")) {
                currentPage++;
                loadMaps($('#sort-option').val(), currentPage, false);
            }
        }
        lastScrollTop = st;
    });

    // Llamar a loadMaps para cargar la primera página al cargar el documento
    loadMaps($('#sort-option').val(), currentPage, false);
    
    // Delegar eventos para elementos dinámicos
    $(document).on('click', '.map-rating .bi', rateMap);
    $(document).on('click', '.dropdown-item:not(.disabled-link)', handleDropdownClick);
}

function loadMaps(sortBy = 'rating', page = 1, restoreScroll = false, limit = 20) {
    var sortMissionSelect = $("#sort-mission-select").val();
    var sortEscenoSelect = $("#sort-esceno-select").val();

    if (isLoading) return; // Evitar cargar mientras ya se está cargando

    isLoading = true;
    showAlert(translations.loading_maps || "Cargando mapas...", "info");

    const initialHeight = $(document).height();

    $.ajax({
        url: './fun/process_maps.php',
        type: 'POST',
        data: { 
            sort: sortBy, 
            mode: 'get',
            sortMissionSelect: sortMissionSelect,
            sortEscenoSelect: sortEscenoSelect,
            page: page,
            limit: limit
        },
        dataType: 'json',
        success: function(response) {
            if(response.success) {
                translations = response.translations; // Actualizar el objeto de traducciones
                if (page === 1) {
                    $('#maps-container').empty(); 
                }
                showAlert(translations.maps_loaded || "Mapas cargados", "info");
                displayMaps(response.maps, translations);

                if (restoreScroll) {
                    const newHeight = $(document).height();
                    const heightDifference = newHeight - initialHeight;
                    window.scrollTo({
                        top: previousScrollTop + heightDifference,
                        behavior: 'auto' // Asegura que el scroll sea instantáneo
                    });
                }
            } else {
                if (page === 1) {
                    displayNoMapsMessage(response.message);
                }
                isLoading = false; // No incrementar currentPage si no hay más mapas
            }
            isLoading = false;
        },
        error: function() {
            if (page === 1) {
                displayNoMapsMessage(translations.ajax_error || "Error al cargar los mapas.");
            }
            isLoading = false;
        }
    });
}

function showCreateMapContainer() {
    $('#view-maps-container').addClass("d-none");
    $('#create-maps-container').removeClass("d-none");
    ajustarTamanio();
    var sortEscenoSelect = $("#esceno-select").val();
    cargarEscenografia(sortEscenoSelect);
    makeMapDroppable();
}

function showViewMapContainer() {
    $('#view-maps-container').removeClass("d-none");
    $('#create-maps-container').addClass("d-none");
}

function showSaveMapModal() {
    $('#mission-select-save').val($('#mission-select').val());
    $('#esceno-select-save').val($('#esceno-select').val());   
    $('#saveCreatedMapModal').modal('show');
}

function saveMap() {
    html2canvas(document.querySelector("#mapa"), {
        scale: window.devicePixelRatio, 
    }).then(canvas => {
        canvas.toBlob(blob => {
            enviarAlServidorConJQuery(blob);
        }, 'image/png');
    });
}

function enviarAlServidorConJQuery(blob) {
    $("#saving-map").removeClass("d-none");
    $("#saveMapBtn").prop("disabled", true);
    $("#mission-select-save").prop("disabled", true);
    $("#esceno-select-save").prop("disabled", true);

    var formData = new FormData();
    formData.append('imagen', blob, 'mapa.png');
    formData.append('mode', 'savemap');
    formData.append('mission', $('#mission-select-save').val());
    formData.append('esceno', $('#esceno-select-save').val());

    $.ajax({
        url: '../fun/process_maps.php',
        type: 'POST',
        data: formData,
        contentType: false,
        processData: false, 
        success: function(data) {
            handleSaveMapSuccess(data);
        },
        error: function(xhr, status, error) {
            showAlert(error, 'danger');
        }
    });
}

function handleSaveMapSuccess(data) {
    $("#mapa").find("img").remove();
    $('#saveCreatedMapModal').modal('hide');
    showViewMapContainer();
    loadMaps($('#sort-option').val(), 1, false);
    $("#saving-map").addClass("d-none");
    $("#saveMapBtn").prop("disabled", false);
    $("#mission-select-save").prop("disabled", false);
    $("#esceno-select-save").prop("disabled", false);
    showAlert(data.message, 'success');
}

function displayMaps(maps, translations) {
    var container = $('#maps-container');

    maps.forEach(function(map) {
        var cardHtml = generateMapCardHtml(map, translations);
        container.append(cardHtml);
        initializeViewer();
        var imgElement = container.find('img').last(); // Seleccionar la última imagen añadida
        loadImageWithRetry(imgElement, 3, 1000);
    });
}

function generateMapCardHtml(map, translations) {
    var isOwner = map.role === 'owner';
    var disabledClass = isOwner ? '' : 'disabled-link';
    var visibility = map.is_public === "1" ? translations.unlocked : translations.locked;
    return `
        <div class="col-xs-12 col-sm-6 col-md-4 col-lg-3 p-0">
            <div class="dashboard-card m-1 p-0">
                <div class="dashboard-card-header ps-3 pe-3 d-flex justify-content-between align-items-center">
                    ${map.mission}
                    <div class="dropdown">
                        <button class="btn btn-link link-light btn-sm p-0" type="button" id="dropdownMenuButton-${map.id}" data-bs-toggle="dropdown" aria-expanded="false">
                            <i class="bi bi-three-dots-vertical"></i>
                        </button>
                        <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton-${map.id}">
                            <li><a class="dropdown-item ${disabledClass}" href="#" data-mapid="${map.id}">${translations.delete}</a></li>
                            <li><a class="dropdown-item ${disabledClass}" href="#" data-mapid="${map.id}" data-visibility="${map.is_public}">${translations.change_visibility}</a></li>
                        </ul>
                    </div>
                </div>
                <div class="dashboard-card-body p-1 position-relative img-viewer-container">
                    <img src="./img/community_maps/${map.image_hash}.png" class="card-img-top" alt="Mapa">
                    <div class="dashboard-card-text ps-2">
                        <p class="card-text mb-0 mt-1 small fw-medium">${parseFloat(map.avg_rating).toFixed(1)}<i class="bi bi-star-fill ms-1 me-1"></i> (${map.num_votes})</p>
                        <p class="card-text mb-0 fst-italic"><i class="bi bi-person-fill-up"></i><span class="small ps-2">${map.nombre_usuario}</span></p>
                    </div>
                    <div id="mapid-${map.id}" class="map-rating">
                        <i class="bi bi-star${(map.user_rating ? (parseInt(map.user_rating)>0 ? '-fill' : '') : '')}"></i>
                        <i class="bi bi-star${(map.user_rating ? (parseInt(map.user_rating)>1 ? '-fill' : '') : '')}"></i>
                        <i class="bi bi-star${(map.user_rating ? (parseInt(map.user_rating)>2 ? '-fill' : '') : '')}"></i>
                        <i class="bi bi-star${(map.user_rating ? (parseInt(map.user_rating)>3 ? '-fill' : '') : '')}"></i>
                        <i class="bi bi-star${(map.user_rating ? (parseInt(map.user_rating)>4 ? '-fill' : '') : '')}"></i>
                    </div>
                    <div class="map-visibility small">${visibility}<i class="bi bi-${map.is_public === "1" ? "unlock" : "lock"}-fill ms-2"></i></div>
                </div>
            </div>
        </div>
    `;
}

function displayNoMapsMessage(message) {
    var container = $('#maps-container');
    container.empty();
    container.append(`<div class="alert alert-warning mt-3" role="alert">${message}</div>`);
}

function handleDropdownClick(e) {
    var mapId = $(this).data('mapid');
    var visibility = $(this).data('visibility');

    if (mapId) {
        previousScrollTop = $(window).scrollTop(); // Guardar la posición de scroll antes de cambiar la visibilidad
        if (visibility !== undefined) {
            changeMapVisibility(mapId, visibility);
        } else {
            requestDeleteMap(mapId);
        }
    }
}

function changeMapVisibility(mapId, currentVisibility) {
    var isPublic = currentVisibility === 1 ? 0 : 1;
    $.ajax({
        url: './fun/process_maps.php',
        type: 'POST',
        data: {
            mode: 'change_visibility',
            map_id: mapId,
            is_public: isPublic
        },
        success: function(response) {
            if(response.success) {
                loadMaps($('#sort-option').val(), 1, true); // Mantener la página actual y el scroll
                showAlert(response.message, 'success');
            } else {
                showAlert(response.message, 'danger');
            }
        },
        error: function() {
            showAlert("Error al cambiar la visibilidad del mapa.", 'danger');
        }
    });
}

function requestDeleteMap(mapId) {
    $('#confirmationModal').modal('show');
    $('#confirmButton').off('click').on('click', function() {
        deleteMap(mapId);
        $('#confirmationModal').modal('hide');
    });
}

function deleteMap(mapId) {
    $.ajax({
        url: './fun/process_maps.php',
        type: 'POST',
        data: {
            mode: 'deletemap',
            map_id: mapId
        },
        success: function(response) {
            if(response.success) {
                loadMaps($('#sort-option').val(), 1, true); // Mantener la página actual y el scroll
                showAlert(response.message, 'success');
            } else {
                showAlert(response.message, 'danger');
            }
        },
        error: function() {
            showAlert("Error al eliminar el mapa.", 'danger');
        }
    });
}

function rateMap() {
    $(this).prevAll().addBack().addClass('selected');
    $(this).nextAll().removeClass('selected');

    let mapId = $(this).parent().attr('id').split('-')[1];
    let rating = $(this).prevAll().length + 1;

    previousScrollTop = $(window).scrollTop(); // Guardar la posición de scroll antes de calificar

    $.ajax({
        url: './fun/process_maps.php',
        type: 'POST',
        data: {
            mode: 'rate_map',
            map_id: mapId,
            rating: rating
        },
        success: function(response) {
            loadMaps($('#sort-option').val(), 1, true); // Mantener la página actual y el scroll
            showAlert(response.message, 'success');
        },
        error: function(xhr, status, error) {
            showAlert(xhr.responseText, 'danger');
        }
    });
}
