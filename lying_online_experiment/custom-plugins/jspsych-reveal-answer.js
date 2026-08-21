/* Custom plugin for typed picture naming tasks
*   Author: Kirsten Stark
*   Description: This is a custom plugin that allows to collect show the current playing card
*                 upon partner's request.
*   License (MIT)
*/

jsPsych.plugins['reveal-answer'] = (function(){

  var plugin = {};

  plugin.info = {
    name: 'reveal-answer',
    parameters: {
      mode: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Partners belief or doubt',
        default: undefined,
        description: 'Whether (fake) partner beliefs the naming or wants to see the card.'
      },
      stimulus: {
        type: jsPsych.plugins.parameterType.IMAGE,
        pretty_name: 'stimulus',
        default: undefined,
        description: 'The image to be displayed'
      },
      stimulus_height: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'image height',
        default: 200,
        description: 'Set the image height in pixels'
      },
      stimulus_width: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'image width',
        default: 200,
        description: 'Set the image width in pixels'
      },
      card_front: {
        type: jsPsych.plugins.parameterType.IMAGE,
        pretty_name: 'front side of the playing card',
        default: 'stims/playingcard_front.png',
        description: 'A background that can be displayed behind the stimulus'
      },
      card_back: {
        type: jsPsych.plugins.parameterType.IMAGE,
        pretty_name: 'back side of the playing card',
        default: 'stims/playingcard_back.png',
        description: 'The background of the playing card that is used to cover'
      },
      background_height: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'background height',
        default: 360, // should be -15px if frame = FALSE
        description: 'Set the background height in pixels'
      },
      background_width: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'background width',
        default: 265, // should be -15px if frame = FALSE
        description: 'Set the background width in pixels'
      },
      maintain_aspect_ratio: {
        type: jsPsych.plugins.parameterType.BOOL,
        pretty_name: 'Maintain aspect ratio',
        default: true,
        description: 'Maintain the aspect ratio after setting width or height'
      },
      text: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'text',
        default: '',
        description: 'Any content here will be displayed on screen - can be HTML.'
      },
      duration: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'trial duration',
        default: 2000,
        description: 'Trial duration'
      }
    }
  }

  plugin.trial = function(display_element, trial){

     // --------- DEFINE DISPLAY ---------//

    // get/set image height and width (adapted from jspsych-image-button-response.js)
    function getHeightWidth() {
      if (trial.maintain_aspect_ratio) {
        if (trial.stimulus_height !== null) {
          height = trial.stimulus_height;
          width = trial.stimulus.naturalWidth * (trial.stimulus_height/trial.stimulus.naturalHeight);
        } else if (trial.stimulus_width !== null && trial.stimulus_height === null) {
          width = trial.stimulus_width;
          height = trial.stimulus.naturalHeight * (trial.stimulus_width/trial.stimulus.naturalWidth);
        } else {
          height = trial.stimulus.naturalHeight;
          width = trial.stimulus.naturalWidth;
        }
      } else {
        height = trial.stimulus_height;
        width = trial.stimulus_width;
      }
      trial.stimulus_height = height;
      trial.stimulus_width = width;
    }
    getHeightWidth(); // call now, in case image loads immediately (is cached)

    // get/set background height and width (if a background should be displayed)
        // get/set image height and width (adapted from jspsych-image-button-response.js)
      function getHeightWidth_background() {
          if (trial.maintain_aspect_ratio) {
            if (trial.background_height !== null) {
              height = trial.background_height;
              width = trial.card_front.naturalWidth * (trial.background_height/trial.card_front.naturalHeight);
            } else if (trial.background_width !== null && trial.background_height === null) {
              width = trial.background_width;
              height = trial.card_front.naturalHeight * (trial.background_width/trial.card_front.naturalWidth);
            } else {
              height = trial.card_front.naturalHeight;
              width = trial.card_front.naturalWidth;
            }
          } else {
            height = trial.background_height;
            width = trial.background_width;
          }
          trial.background_height = height;
          trial.background_width = width;
        }
        getHeightWidth_background(); // call now, in case image loads immediately (is cached)

      

      // display text 
      var html_text = '<center><span id="stimulus_name" style= "font-size:24px; margin: 20px;unicode-range: U+1E9E-1E9E;charset=utf-8;">'+trial.text+'</span></center>';



      // display fixcross and hidden background
    var html_card = '<div class = "firstcontainer" style = "position:relative">\
     <div class = "container" style="position:relative">\
        <center><img id="frontcard" src="'+trial.card_front+'" width='+trial.background_width+' height='+trial.background_height+' style="visibility:hidden;"></center>\
        <center><img id="stimulus" src="'+trial.stimulus+'" width='+trial.stimulus_width+' height='+trial.stimulus_height+' style="position: absolute; top: 0; left:0; transform: translate(91%, 33%);z-value = 1;visibility:hidden;"></center>\
     <div>\
        <center><img id="backcard" src="'+trial.card_back+'" width='+trial.background_width+' height='+trial.background_height+' style ="position: absolute; top: 0; left:0; transform: translate(58.5%, 0%);z-value = 1"></center>\
        <!--center><img id="button" src="stims/button_wrong.png" width=200px height=200px style ="position: absolute; top: 0; left:0; transform: translate(150%, 90%);z-value = 1; visibility:hidden;"></center-->\
      </div>';

      
    
   
      // display stimulus name underneath the picture
     var html_typedanswer = '<center><strong><span id="trump" style= "color: grey; text-transform:uppercase;margin: 20px;unicode-range: U+1E9E-1E9E;charset=utf-8; visibility: hidden">Trumpf ist: Vulkan</span></strong></center> \
            <center><strong><span id="typedanswer" style= "color: grey; text-transform:uppercase;margin: 20px;unicode-range: U+1E9E-1E9E;charset=utf-8; visibility: hidden">Eingabe ist: Vulkan</span></strong></center>';


   var  new_html = html_text + html_card+html_typedanswer;

    // define function to fade out image
    function fadeOutAndCallback(image) { //, callback){
      var opacity = 1;
      var timer = setInterval(function(){
        if(opacity < 0.1){
          clearInterval(timer);
          //callback(); //this executes the callback function!
        }
        image.style.opacity = opacity;
        opacity -=  0.1;
      }, 100);
    }

      // --------- ACTUAL TRIAL ---------//
    if (document.readyState === 'complete') {
        // draw
       display_element.innerHTML = new_html;
      if (document.readyState === 'complete') {

     if(trial.mode == 'doubt') {
      document.getElementById('frontcard').style.visibility='visible';
      document.getElementById('stimulus').style.visibility='visible';
      setTimeout(function(){
        fadeOutAndCallback(document.getElementById('backcard'),
        // function(){
        //   image.src = newImage.src;
        //   fadeIn(image);
        // }
       );
      }, 700);
      // setTimeout(function(){
      //   document.getElementById('button').style.visibility='visible';
      // }, 2000);
    } else {
      document.getElementById('backcard').style.visibility='hidden';
    }

    setTimeout(function(){
      jsPsych.finishTrial();
    }, trial.duration)

    
  }}}
return plugin;
})();