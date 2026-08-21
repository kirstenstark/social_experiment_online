/* jspsych-points.js

 * Author: Kirsten Stark
 * Description: New plugin to display back of playing card while fake partner 
 * is taking a decision.
 * License (MIT)
 */

jsPsych.plugins['partner-eval'] = (function() {

  var plugin = {};

  plugin.info = {
    name: 'partner-eval',
    description: 'Plugin is displaying the back of the playing card while fake social partner is taking a lie/truth decision.',
    parameters: {
      image: {
        type: jsPsych.plugins.parameterType.IMAGE,
        pretty_name: 'Playing card image',
        default: 'stims/playingcard_back_questionmark.png',
        description: 'The back of the playing card to be displayed.'
      }, 
      text: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Text displayed',
        default: 'Warten auf Entscheidung des Spiele-Masters',
        description: 'The text that should be displayed above the playing card'
      },
      typedanswer: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Typed answer',
        default: '',
        description: 'Participants typed answer drom the previous trial'
      },
      trump: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Trump card',
        default: '',
        description: 'The Trump card in the current trial'
      },
      durationmax: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'maximal display time',
        default: 5000,
        description: 'The maximal display time'
      },
      durationmin: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'minimal display time',
        default: 0,
        description: 'The minimal display time'
      },
      jitter: {
        type: jsPsych.plugins.parameterType.BOOL,
        pretty_name: 'whether display duration should be jittered',
        default: true,
        description: 'whether display duration should be jittered'

      },
      task:  {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Current taskd',
        default: '',
        description: 'Practice or test trials'
      },
    }
  }

  plugin.trial = function(display_element, trial) {
  
       // --------- DEFINE DISPLAY ---------//

       // Text to be displayed
       var new_html = '<center><span id="stimulus_name" style= "font-size:24px; margin: 20px;unicode-range: U+1E9E-1E9E;charset=utf-8; visibility: hidden">'+trial.text+'</span></center><br>';

       // Image to be displayed
       new_html += '<center><img id="image" src="'+trial.image+'" height=360px style="visibility:hidden"></center>';

       // Trump card to be displayed
       new_html += '<center><strong><span id="trump" style= "color: grey; text-transform:uppercase;margin: 20px;unicode-range: U+1E9E-1E9E;charset=utf-8; visibility: hidden">Trumpf ist: '+trial.trump+'</span></strong></center>';

       // Typed answer to be displayed
       new_html += '<center><strong><span id="typedanswer" style= "color: grey; text-transform:uppercase;margin: 20px;unicode-range: U+1E9E-1E9E;charset=utf-8; visibility: hidden">Eingabe ist: '+trial.typedanswer+'</span></strong></center>';

      // draw
      display_element.innerHTML = new_html;

       // --------- ACTUAL TRIAL ---------//

       // test whether duration info makes sense
       if(trial.duratiomax < trial.durationmin) {
         console.log('Error!! Your duration inputs for partner eval plugin do not make sense');
       }

       // display elements
       document.getElementById('stimulus_name').style.visibility='visible';
       document.getElementById('image').style.visibility='visible';
       if(trial.task == 'practice'){
        document.getElementById('trump').style.visibility='visible';
        document.getElementById('typedanswer').style.visibility='visible';
       }

       // end after maximal trial duration

       if (trial.jitter === true && trial.durationmin === 0) {
        setTimeout(function() {
          display_element.innerHTML = "";
          jsPsych.finishTrial();
        }, trial.durationmax* Math.random());
      } else if (trial.jitter === true && trial.durationmin !== 0) {
        var duration = trial.durationmax* Math.random();
        while (duration < trial.durationmin) {
          duration = trial.durationmax* Math.random();
        }
        setTimeout(function() {
          display_element.innerHTML = "";
          jsPsych.finishTrial();
        }, duration);
      } else {
        setTimeout(function() {
          display_element.innerHTML = "";
          jsPsych.finishTrial();
        }, trial.durationmax);
       }

  }
return plugin;
})();
