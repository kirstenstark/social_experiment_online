/**
 * jspsych-html-keyboard-response-without-camera
 * Josh de Leeuw, adapted by Kirsten Stark
 *
 * Description: plugin for displaying a stimulus and getting a keyboard response
 *
 * documentation: docs.jspsych.org
 *
 **/


jsPsych.plugins["html-keyboard-response-without-camera"] = (function() {

  var plugin = {};

  plugin.info = {
    name: 'html-keyboard-response-without-camera',
    description: '',
    parameters: {
      stimulus: {
        type: jsPsych.plugins.parameterType.HTML_STRING,
        pretty_name: 'Stimulus',
        default: undefined,
        description: 'The HTML string to be displayed'
      },
      choices: {
        type: jsPsych.plugins.parameterType.KEY,
        array: true,
        pretty_name: 'Choices',
        default: jsPsych.ALL_KEYS,
        description: 'The keys the subject is allowed to press to respond to the stimulus.'
      },
      prompt: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Prompt',
        default: null,
        description: 'Any content here will be displayed below the stimulus.'
      },
      stimulus_duration: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'Stimulus duration',
        default: null,
        description: 'How long to hide the stimulus.'
      },
      trial_duration: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'Trial duration',
        default: null,
        description: 'How long to show trial before it ends.'
      },
      response_ends_trial: {
        type: jsPsych.plugins.parameterType.BOOL,
        pretty_name: 'Response ends trial',
        default: true,
        description: 'If true, trial will end when subject makes a response.'
      },

    }
  }

  plugin.trial = function(display_element, trial) {

    var new_html = '<div id="jspsych-html-keyboard-response-stimulus">'+trial.stimulus+'</div>';
    // hide all video and card game elements
    videoElement.style.visibility='hidden';
    videoElement2.style.visibility='hidden';
    // don't show further header elements
    role_vp.style.visibility='hidden';
    avatar_vp.style.visibility='hidden';
    avatar_vp_text.style.visibiliy='hidden';
    vp_status.style.visibility='hidden';
    partner_status.style.visibility='hidden';
    avatar_partner.style.visibility='hidden';
    avatar_partner_text.style.visibiliy='hidden';
    role_partner.style.visibility='hidden';

    // don't show videos during pause
    var camera = document.querySelector("#videoElement");
    if (navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({video: true})
            .then(function(stream) {
            camera.srcObject = stream;
            camera.srcObject['active'] = false;
            camera.srcObject.getTracks().forEach(function(track) {
              // stopping every track
              track.stop()})
              //console.log(camera.srcObject);
            })
            .catch(function(err0r){
                console.log("Something went wrong!");
            })
            };


    // add prompt
    if(trial.prompt !== null){
      new_html += trial.prompt;
    }

    // draw
    display_element.innerHTML = new_html;

    // store response
    var response = {
      rt: null,
      key: null
    };

    // function to end trial when it is time
    var end_trial = function() {

      // kill any remaining setTimeout handlers
      jsPsych.pluginAPI.clearAllTimeouts();

      // kill keyboard listeners
      if (typeof keyboardListener !== 'undefined') {
        jsPsych.pluginAPI.cancelKeyboardResponse(keyboardListener);
      }

      // gather the data to store for the trial
      var trial_data = {
        rt: response.rt,
        stimulus: trial.stimulus,
        response: response.key
      };

      // // display header again
      function proceed() {
            //setTimeout(function(){
              // enable header again
              role_vp.style.visibility='visible';
              avatar_vp.style.visibility='visible';
              avatar_vp_text.style.visibiliy='visible'
              vp_status.style.visibility='visible';
              partner_status.style.visibility='visible';
              avatar_partner.style.visibility='visible';
              avatar_partner_text.style.visibiliy='visible';
              role_partner.style.visibility='visible';

              // clear the display
              display_element.innerHTML = '';
    
              // enable videos again
              videoElement.style.visibility='visible';
              setTimeout(function(){
                videoElement2.style.visibility='visible';
              },500)
              
              var camera = document.querySelector("#videoElement");
              if (navigator.mediaDevices.getUserMedia) {
                  navigator.mediaDevices.getUserMedia({video: true})
                      .then(function(stream) {
                      camera.srcObject = stream;
                      // var change_color = setTimeout(stat_change, 3000);
                      })
                      .catch(function(err0r){
                          console.log("Something went wrong!");
                      })
                      };
                //}, Math.random() * (3000 + 1));
              }
      proceed();
          

      // move on to the next trial
      setTimeout(function(){
      jsPsych.finishTrial(trial_data);
      },1000);
      };

    // function to handle responses by the subject
    var after_response = function(info) {
      // after a valid response, the stimulus will have the CSS class 'responded'
      // which can be used to provide visual feedback that a response was recorded
      display_element.querySelector('#jspsych-html-keyboard-response-stimulus').className += ' responded';

      // only record the first response
      if (response.key == null) {
        response = info;
      }

      if (trial.response_ends_trial) {
       // end_trial();
       // kill any remaining setTimeout handlers
      jsPsych.pluginAPI.clearAllTimeouts();
      // kill keyboard listeners
      if (typeof keyboardListener !== 'undefined') {
        jsPsych.pluginAPI.cancelKeyboardResponse(keyboardListener);
      }
      // gather the data to store for the trial
      var trial_data = {
        rt: response.rt,
        stimulus: trial.stimulus,
        response: response.key
      };
      // gather the data to store for the trial
      var trial_data = {
        rt: response.rt,
        stimulus: trial.stimulus,
        response: response.key
      };
      jsPsych.finishTrial(trial_data);
      }
    };

    // start the response listener
    if (trial.choices != jsPsych.NO_KEYS) {
      var keyboardListener = jsPsych.pluginAPI.getKeyboardResponse({
        callback_function: after_response,
        valid_responses: trial.choices,
        rt_method: 'performance',
        persist: false,
        allow_held_key: false
      });
    }

    // hide stimulus if stimulus_duration is set
    if (trial.stimulus_duration !== null) {
      jsPsych.pluginAPI.setTimeout(function() {
        display_element.querySelector('#jspsych-html-keyboard-response-stimulus').style.visibility = 'hidden';
      }, trial.stimulus_duration);
    }

    // end trial if trial_duration is set
    if (trial.trial_duration !== null) {
      //jsPsych.pluginAPI.setTimeout(function() {
      setTimeout(function(){
        end_trial();
      }, trial.trial_duration);
    }

  };

  return plugin;
})();
