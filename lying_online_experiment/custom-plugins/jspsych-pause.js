/* jspsych-points.js
 * Author: Kirsten Stark
 * Description: New plugin to be displayed during pause in between blocks 
 * in "Lie to me" experiments
 * License (MIT)
 */

jsPsych.plugins["pause"] = (function() {

  var plugin = {};

  plugin.info = {
    name: 'pause',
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
              //camera.srcObject=null;
            }) 
            .catch(function(err0r){
                console.log("Something went wrong!");
            })
            };



    // enable Enter key to proceed to next page
 
  // go to next page after xx ms
  document.addEventListener('keydown', proceed);
  function proceed() {
    if (event.key === 'Enter') {
        display_element.innerHTML = "";
        document.removeEventListener('keydown', proceed);

      //   setTimeout(function(){

      //     // enable header again
      //     role_vp.style.visibility='visible';
      //     avatar_vp.style.visibility='visible';
      //     avatar_vp_text.style.visibiliy='visible'
      //     vp_status.style.visibility='visible';
      //     partner_status.style.visibility='visible';
      //     avatar_partner.style.visibility='visible';
      //     avatar_partner_text.style.visibiliy='visible';
      //     role_partner.style.visibility='visible';

      //     // enable videos again
      //     videoElement.style.visibility='visible';
      //     videoElement2.style.visibility='visible';
      //     var camera = document.querySelector("#videoElement");
      //     if (navigator.mediaDevices.getUserMedia) {
      //         navigator.mediaDevices.getUserMedia({video: true})
      //             .then(function(stream) {
      //             camera.srcObject = stream;
      //             // var change_color = setTimeout(stat_change, 3000);
      //             })
      //             .catch(function(err0r){
      //                 console.log("Something went wrong!");
      //             })
      //             };
      // },700);


        jsPsych.finishTrial();
        return plugin;
      }
  };
}
return plugin;

})();
