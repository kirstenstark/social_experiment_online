/* jspsych-points-resultpertrial.js
 * Author: Kirsten Stark
 * Description: New plugin to display reachable or reached points in "Lie to me" experiments
 * License (MIT)
 */

jsPsych.plugins['points-resultpertrial'] = (function() {

  var plugin = {};

  plugin.info = {
    name: 'points-resultpertrial',
    description: 'The point display at the beginning of each trial.',
    parameters: {
      reward: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'Reachable points',
        default: undefined,
        description: 'Number of reachable/reached points.'
      },
      text: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Text displayed after the points',
        default: 'erreichbare Punkte!',
        description: 'The text that should be displayed after the number of possible points.'
      },
      duration: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'display time in ms',
        default: 2000,
        description: 'The amount of time the reachable points should be displayed.'
      },
      keypress: {
        type: jsPsych.plugins.parameterType.BOOL,
        pretty_name: 'next upon keypress',
        default: true,
        description: 'Whether participants should proceed to next page using space or enter or after a preset duration. Duration then must also be set'
      }
    }
  }

  plugin.trial = function(display_element, trial) {
    // check whether necessary values are provided
    if (trial.keypress == false && trial.duration === undefined) {
      console.log('Duration entry is missing in points-resultpertrial-plugin');
    }

    // prepare html
    var new_html='<br><br><br><br><center><strong><span id="points" style= "font-size:124px; color: black; unicode-range: U+1E9E-1E9E;charset=utf-8; visibility: hidden">'+trial.reward+'</span></strong></center>';
    new_html+='<br><center><strong><span id="text" style= "font-size: 24px; unicode-range: U+1E9E-1E9E;charset=utf-8; visibility: hidden">'+trial.text+'</span></strong></center>';
    new_html += '<br><center><strong><span id="next" style= "font-size: 16px; unicode-range: U+1E9E-1E9E;charset=utf-8; visibility: hidden">Zum nächsten Durchgang mit Leerzeichen oder Enter</span></strong></center>';
    
    display_element.innerHTML=new_html;

    // change visibility to visible and display for xx ms (duration parameter). Then end trial
    document.getElementById('points').style.visibility='visible';
    document.getElementById('text').style.visibility='visible';

    // define how to proceed to next page
    if(trial.keypress === true) {
      setTimeout(function(){
        document.getElementById('next').style.visibility='visible';
        document.addEventListener('keydown', nextpage);
      }, 500);
    } else {
      setTimeout(function(){
        display_element.innerHTML = "";
        jsPsych.pluginAPI.clearAllTimeouts;
        jsPsych.finishTrial();
      }, trial.duration);
    }
    
    function nextpage (event){
      if (event.key === 'Enter' || event.key === ' ') {
        if(trial.reward.startsWith('-')) {
          var trial_data = {"reachedpoints":(-1)*parseInt(trial.reward.substr(1))}
        } else if (trial.reward.startsWith('+')) {
          var trial_data = {"reachedpoints":parseInt(trial.reward.substr(1))}
        } else {
          var trial_data = {"reachedpoints":parseInt(trial.reward)}
        }
        setTimeout(function(){
          document.removeEventListener('keydown', nextpage);
          display_element.innerHTML = "";
          jsPsych.pluginAPI.clearAllTimeouts;
          jsPsych.finishTrial(trial_data);
        }, 500);
      }
    };
}

return plugin;
})();
