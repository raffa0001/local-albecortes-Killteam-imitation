var oldNumberDice = [];
var numberDices = 0;
var logText = "";
var singleRoll = true;
var min = 1;
var max = 6;


function rand(min, max){
    return (Math.floor(Math.pow(10,14)*Math.random()*Math.random())%(max-min+1))+min;
}

$(document).on("click", ".cube", function(event) {

  var xRand = 0;
  var yRand = 0;
  var idDice = this.id.split("cube")[1];
  var numberDice = rand(min, max);
  var rollDiceX = rand(0, 2);
  var rollDiceY = rand(0, 2);

  if (numberDice == oldNumberDice[idDice - 1]) {
    xRand = rollDiceY * 360;
    yRand = rollDiceX * 360;
  }

  if (numberDice == 1) {
    xRand = xRand + 0 + rollDiceX * 360;
    yRand = yRand + 0 + rollDiceY * 360;
  }else if(numberDice == 2) {
    xRand = xRand + 180 + rollDiceX * 360;
    yRand = yRand + 0 + rollDiceY * 360;
  }else if(numberDice == 3) {
    xRand = xRand + 0 + rollDiceX * 360;
    yRand = yRand + 270 + rollDiceY * 360;
  }else if(numberDice == 4) {
    xRand = xRand + 0 + rollDiceX * 360;
    yRand = yRand + 90 + rollDiceY * 360;
  }else if(numberDice == 5) {
    xRand = xRand + 270 + rollDiceX * 360;
    yRand = yRand + 90 + rollDiceY * 360;
  }else {
    xRand = xRand + 90 + rollDiceX * 360;
    yRand = yRand + 90 + rollDiceY * 360;
  }

  this.style.webkitTransform = 'rotateX('+xRand+'deg) rotateY('+yRand+'deg)';
  this.style.transform = 'rotateX('+xRand+'deg) rotateY('+yRand+'deg)';
  oldNumberDice[idDice - 1] = numberDice;
  

  if (singleRoll) {
    $("#diceLog").append("<p>Single roll - " + numberDice + "</p>");
    $('#diceLog').animate({scrollTop: $('#diceLog').height()}, 400);
    $(document).queue(function() {
      setTimeout(movedices, 4000);
      $(this).dequeue();
    }).delay(0);    
  }else {
    if (parseInt(idDice) == 1) {
      logText = "<p>Roll: " + numberDice;
    }else{
      logText = logText + " - " + numberDice;
    }
    if (parseInt(numberDices) == parseInt(idDice)) {
      logText = logText + "</p>";
      $("#diceLog").append(logText);
      $('#diceLog').animate({scrollTop: $('#diceLog').height()}, 400);
      logText = "";
    }    
  }
  
});


$(document).on("click", ".btndice", function(event) {
  numberDices = this.id.split("dice")[1];
  $("#diceLog").append("<p>Added " + numberDices + " dices</p>");
  $('#diceLog').animate({scrollTop: $('#diceLog').height()}, 400);

  if ($(".btnroll").hasClass('disabled')) {
      $(".btnroll").removeClass('disabled');
  }    
  $('.btnroll').show();
  $('.btnrollreset').hide();

  var diceContainer = '<div id="dice-container" class="col-12 d-flex flex-wrap justify-content-center"></div>';
  if (!$("#dice-container").length) {
      $("#dice-main-container").append(diceContainer);
  }
  $(".cube").each(function() {
      $(this).parent().detach();

  }); 

  for (var i = 1; i <= numberDices; i++) {
    var newDiceText = '<section class="container-dices">' +
                        '<div class="cube" id="cube' + i + '">' +
                            '<div class="front">' +
                              '<span class="dot dot1"></span>' +
                            '</div>' +
                            '<div class="back">' +
                              '<span class="dot dot1"></span>' +
                              '<span class="dot dot2"></span>' +
                            '</div>' +
                            '<div class="right">' +
                              '<span class="dot dot1"></span>' +
                              '<span class="dot dot2"></span>' +
                              '<span class="dot dot3"></span>' +
                            '</div>' +
                            '<div class="left">' +
                              '<span class="dot dot1"></span>' +
                              '<span class="dot dot2"></span>' +
                              '<span class="dot dot3"></span>' +
                              '<span class="dot dot4"></span>' +
                            '</div>' +
                            '<div class="top">' +
                              '<span class="dot dot1"></span>' +
                              '<span class="dot dot2"></span>' +
                              '<span class="dot dot3"></span>' +
                              '<span class="dot dot4"></span>' +
                              '<span class="dot dot5"></span>' +
                            '</div>' +
                            '<div class="bottom">' +
                              '<span class="dot dot1"></span>' +
                              '<span class="dot dot2"></span>' +
                              '<span class="dot dot3"></span>' +
                              '<span class="dot dot4"></span>' +
                              '<span class="dot dot5"></span>' +
                              '<span class="dot dot6"></span>' +
                            '</div>' +
                        '</div>' +   
                    '</section>';

    $("#dice-container").append(newDiceText);
  }


});

$(document).on("click", ".btnroll", function(event) {

    singleRoll = false;
    $('.btnroll').hide();
    $('.btnrollreset').show();

    $(".cube").each(function() {
        $(this).trigger('click');
    }); 

    $(document).queue(function() {
      setTimeout(movedices, 4000);
      $(this).dequeue();
    }).delay(0);

    singleRoll = true;
    
});


$(document).on("click", ".btnrollreset", function(event) {

    $('.btnroll').show();
    $('.btnrollreset').hide();
    $(".cube").each(function() {
        $(this).parent().detach();
    }); 
    $('.btndice').prop('checked', false);
    if (!$(".btnroll").hasClass('disabled')) {
        $(".btnroll").addClass('disabled');
    }    
    
});

$(document).on("click", "#close-dice-modal", function(event) {

  $(".modal-dices").hide();
    
});


$(document).off('click', '#dropdown_dice_generator').on("click", "#dropdown_dice_generator", function(event) {
    $(".modal-dices").show();
});


$(document).on("click", ".badge-primary", function(event) {

  testrandom(10000);

});


function movedices(){

    $(".cube").each(function() {
        var idDice = this.id.split("cube")[1];
        var container = "#diceNumber" + (oldNumberDice[parseInt(idDice) - 1]);
        $(this).parent().detach().appendTo(container);
    });
    $("#dice-container").detach();
}


$(document).ready(function(){

    $('.btnroll').show();
    $('.btnrollreset').hide();
    
});


function testrandom(number) {
  var numbers = [0,0,0,0,0,0];
  for (var i = 0; i <= number; i++) {
    numberDice = rand(min, max);
    numbers[numberDice - 1] = numbers[numberDice - 1] + 1;
  }
  $("#diceLog").append("<p>Calculando simulación con " + number + " tiradas...</p>");
  $("#diceLog").append("<p>Los resultados en probabilidad son:</p>");
  $("#diceLog").append("<p>1: " + 100 * numbers[0]/number + "%, 2: " + 100*numbers[1]/number + "%, 3: " + 100*numbers[2]/number + "%, 4: " + 100*numbers[3]/number + "%, 5: " + 100*numbers[4]/number + "%, 6: " + 100*numbers[5]/number + "%");
  $('#diceLog').animate({scrollTop: $('#diceLog').height()}, 400);
}
