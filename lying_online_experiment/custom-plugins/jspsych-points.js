/* jspsych-points.js
 * Author: Kirsten Stark
 * Description: New plugin to display reachable points in "Lie to me" experiments
 * License (MIT)  
 */

jsPsych.plugins['points'] = (function() {

  var plugin = {};

  plugin.info = {
    name: 'points',
    description: 'The point display at the beginning of each trial.',
    parameters: {
      reward: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'Reachable points',
        default: undefined,
        description: 'Number of possible reachable points.'
      },
      text: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Text displayed after the points',
        default: 'Punkte zu gewinnen!',
        description: 'The text that should be displayed after the number of possible points.'
      },
      duration: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'display time in ms',
        default: 1000,
        description: 'The amount of time the reachable points should be displayed.'
      },
      fixcross: {
        type: jsPsych.plugins.parameterType.BOOL,
        pretty_name: 'fixation cross', 
        default: true,
        description: 'whether a fixation cross should be displayed'
      },
      fixcross_image: {
        type: jsPsych.plugins.parameterType.IMAGE,
        pretty_name: 'fixation cross file', 
        default: 'stims/fix.png',
        description: 'The fixation cross image'
      }, 
      fixcross_duration: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'fixation cross duration', 
        default: 500,
        description: 'For how long the fixcross should be displayed'
      }
    }
  }

  plugin.trial = function(display_element, trial) {
    // prepare html
    var fixcross = '<center><img id="pic" src="'+trial.fixcross_image+'" width=200 height=200 style ="transform: translate(0%, 33%)"></center>';
    var new_html='<br><br><br><br><center><strong><span id="points" style= "font-size:124px; color: red; unicode-range: U+1E9E-1E9E;charset=utf-8; visibility: hidden">'+trial.reward+'</span></strong></center>';
    new_html+='<br><center><strong><span id="text" style= "font-size: 24px; unicode-range: U+1E9E-1E9E;charset=utf-8; visibility: hidden">'+trial.text+'</span></strong></center>';
    
    


  // change visibility to visible and display for xx ms (duration parameter). Then end trial
  if (trial.fixcross === true) {
    display_element.innerHTML=fixcross; 
    setTimeout(function(){
      display_element.innerHTML=new_html;
      document.getElementById('points').style.visibility='visible';
      document.getElementById('text').style.visibility='visible';
    }, 500)
  } else {
    display_element.innerHTML=new_html;
    document.getElementById('points').style.visibility='visible';
    document.getElementById('text').style.visibility='visible';
  }
 
  // go to next page after xx ms
  setTimeout(function() {
    display_element.innerHTML = "";
    jsPsych.finishTrial();
  }, trial.duration);
}

return plugin;
})();
