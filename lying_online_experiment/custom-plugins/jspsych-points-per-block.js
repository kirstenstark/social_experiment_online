/* jspsych-points-per-block.js
 * Author: Kirsten Stark
 * Description: New plugin to display reachable or reached points in "Lie to me"
 * License (MIT)
 */

jsPsych.plugins['points-per-block'] = (function() {

  var plugin = {};

  plugin.info = {
    name: 'points-per-block',
    description: 'The total amount of points reached in the last block.',
    parameters: {
      reached_points: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'reached points',
        default: undefined,
        description: 'Number of reached points in the last block.'
      },
      max_reachable: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'Maximal number of reachable points',
        default: undefined,
        description: 'The maximal number of points that could be reached in this block'
      },

      text: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Text displayed after the points',
        default: 'möglichen Punkten in diesem Block!',
        description: 'Text displayed after the reached points'
      },
      duration: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'display time in ms',
        default: 2000,
        description: 'The amount of time the reached points should be displayed.'
      }
    }
  }

  plugin.trial = function(display_element, trial) {

    // prepare html
    var new_html='<br><br><br><br><center><strong><span id="points" style= "font-size:48px; color: black; unicode-range: U+1E9E-1E9E;charset=utf-8; visibility: hidden">'+trial.reached_points+' von '+trial.max_reachable+'</span></strong></center>';
    new_html+='<br><center><strong><span id="text" style= "font-size: 24px; unicode-range: U+1E9E-1E9E;charset=utf-8; visibility: hidden">'+trial.text+'</span></strong></center>';
    new_html += '<br><center><strong><span id="next" style= "font-size: 16px; unicode-range: U+1E9E-1E9E;charset=utf-8; visibility: hidden">Zum nächsten Durchgang mit Leerzeichen oder Enter</span></strong></center>';
    
    display_element.innerHTML=new_html;

    // change visibility to visible and display for xx ms (duration parameter). Then end trial
    document.getElementById('points').style.visibility='visible';
    document.getElementById('text').style.visibility='visible';

    // define how to proceed to next page
    setTimeout(function(){
        display_element.innerHTML = "";
        jsPsych.pluginAPI.clearAllTimeouts;
        jsPsych.finishTrial();
      }, trial.duration);
   
}

return plugin;
})();
