/* jspsych-points-memory-task.js
 *
 * Author: Kirsten Stark
 * Description: New plugin to be displayed during pause in between blocks in 
 * "Lie to me" experiments
 * License (MIT)
 */

jsPsych.plugins["pause-memory-task"] = (function() {

  var plugin = {};

  plugin.info = {
    name: 'pause-memory-task',
    description: 'To be displayed in Pause during blocks',
    parameters: {
      text: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Text to be displayed',
        default: 'KURZE PAUSE',
        description: 'The text that should be displayed during the pause.'
      },
      choices: {
        type: jsPsych.plugins.parameterType.KEY,
        array: true,
        pretty_name: 'Choices',
        default: ['Enter'],
        description: 'The keys the subject is allowed to press to respond to the stimulus.'
      }
    }
  }

  plugin.trial = function(display_element, trial) {

    

    // prepare html
    var new_html = '<br><br><center><strong><span id="text" style= "font-size: 32px; unicode-range: U+1E9E-1E9E;charset=utf-8;">'+trial.text+'</span></strong></center>\
      <br><br><br><br><br><center><span id="text2" style= "font-size: 16px; unicode-range: U+1E9E-1E9E;charset=utf-8;">Weiter mit Enter-Taste</span></center>';
    display_element.innerHTML=new_html;


    // enable Enter key to proceed to next page
 
  // go to next page after xx ms
  document.addEventListener('keydown', proceed);
  function proceed() {
    if (event.key === 'Enter') {
        display_element.innerHTML = "";
        document.removeEventListener('keydown', proceed);
        jsPsych.finishTrial();
        return plugin;
      }
  };
}
return plugin;

})();
