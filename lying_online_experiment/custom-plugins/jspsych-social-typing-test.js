/* Custom plugin for fake social context typing test
*   Author: Kirsten Stark
*   Description: This is a custom plugin that performs a typing test in a 
*                 fake social context, i.e. both the participant and their
*                 partner need to type four words/picture names.
*   License (MIT)
*/

jsPsych.plugins['social-typing-test'] = (function(){

  var plugin = {};

  plugin.info = {
    name: 'social-typing-test',
    parameters: {
      stimulus: {
        type: jsPsych.plugins.parameterType.IMAGE,
        pretty_name: 'stimulus',
        default: undefined,
        description: 'The four images to be displayed'
      },
      stimulus_height: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'image height',
        default: 100,
        description: 'Set the image height in pixels'
      },
      stimulus_width: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'image width',
        default: 100,
        description: 'Set the image width in pixels'
      },
      maintain_aspect_ratio: {
        type: jsPsych.plugins.parameterType.BOOL,
        pretty_name: 'Maintain aspect ratio',
        default: true,
        description: 'Maintain the aspect ratio after setting width or height'
      },
      participant_name: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'participant_name',
        default: 'VP',
        description: 'Participant name as in the header.'
      },
      partner_name: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'partner_name',
        default: 'Partner',
        description: 'Partner name as in the header.'
      },
      display_name: {
        type: jsPsych.plugins.parameterType.BOOL,
        pretty_name: 'stimulus name displayed above picture',
        default: true,
        description: 'Should the stimulus name be displayed above the picture?'
      },
      choices: {
        type: jsPsych.plugins.parameterType.KEY,
        array: true,
        pretty_name: 'Choices',
        default: jsPsych.ALL_KEYS,
        description: 'The keys the subject is allowed to press to respond to the stimulus.'
      }
    }
  }

  plugin.trial = function(display_element, trial){

     // --------- DEFINE DISPLAY ---------//

   // set up three divisions: typing boxes for participant - pictures - typing boxes for partner
    // plus an instruction division above

    // define divisions
    new_html = '<div class="instructions" style="margin:0; padding:0; width:100%; height:20%></div>\
      <div class="column" style="margin:0; padding:0; border:0; width:100%; height: 80%;top: 20%;>\
        <div class="left" style = "margin:0; padding:0;width:25%;height:100%; align:left;"> </div> \
        <div class="middle" style = "margin:0; padding:0;width:50%;height:100%;align:middle;"> </div> \
        <div class="right" style = "margin:0; padding:0;width:25%;height:100%;align:right;"> </div> \
      </div>';

    // Participant textbox
    var html_textbox_ppt = '<div class="column left" ><tr> <td><br><br><br><br><center><input id="answer" type="text" style = "text-transform:uppercase;margin: 20px;unicode-range: U+1E9E-1E9E;charset=utf-8; \
    border-color: #6EA2DE; box-shadow: 0px 0px 10px #C0C0C0;"  spellcheck="false" autocomplete="off"> </center></td></tr></div>';


    // Picture size (adapted from jspsych-image-button-response.js) Will be the same for all images.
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

    // Picture arrangement
    if(trial.display_name) {
        picture_display = '<div class="column middle"><center><table>\
          <tr><td><center><strong><span id="stimulus_name1" style= "text-transform:uppercase;margin: 20px;unicode-range: U+1E9E-1E9E;charset=utf-8;">'+trial.stim_name[0]+'</span></strong></center></td>\
          <td><center><strong><span id="stimulus_name2" style= "text-transform:uppercase;margin: 20px;unicode-range: U+1E9E-1E9E;charset=utf-8;">'+trial.stim_name[1]+'</span></strong></center></td></tr>\
          <tr><td><img id="stimulus1" src="'+trial.stimulus[0]+'" width='+trial.stimulus_width+' height='+trial.stimulus_height+'></td>\
          <td><img id="stimulus2" src="'+trial.stimulus[1]+'" width='+trial.stimulus_width+' height='+trial.stimulus_height+'></td></tr>\
          <tr><td><br><span id="break_between_pairs" style= "text-transform:uppercase;margin: 40px; visibility: hidden">'+'      '+'</span></td>\
          <td><br><span id="break_between_pairs" style= "text-transform:uppercase;margin: 40px; visibility: hidden">'+'    '+'</span></td></tr>\
          <tr><td><center><strong><span id="stimulus_name3" style= "text-transform:uppercase;margin: 20px;unicode-range: U+1E9E-1E9E;charset=utf-8;">'+trial.stim_name[2]+'</span></strong></center></td>\
          <td><center><strong><span id="stimulus_name4" style= "text-transform:uppercase;margin: 20px;unicode-range: U+1E9E-1E9E;charset=utf-8;">'+trial.stim_name[3]+'</span></strong></center></td></tr>\
          <tr><td><img id="stimulus3" src="'+trial.stimulus[2]+'" width='+trial.stimulus_width+' height='+trial.stimulus_height+'></td>\
          <td><img id="stimulus4" src="'+trial.stimulus[3]+'" width='+trial.stimulus_width+' height='+trial.stimulus_height+'></td></tr>\
          </table></center><br><br><br></div>';
    } else {
        picture_display = '<div class="column middle; display:table#,"><center><table>\
          <tr><td><img id="stimulus1" src="'+trial.stimulus[0]+'" width='+trial.stimulus_width+' height='+trial.stimulus_height+'></td>\
          <td><img id="stimulus2" src="'+trial.stimulus[1]+'" width='+trial.stimulus_width+' height='+trial.stimulus_height+'></td></tr>\
          <tr><td><br><span id="break_between_pairs" style= "text-transform:uppercase;margin: 40px; visibility: hidden">'+'      '+'</span></td>\
          <td><br><span id="break_between_pairs" style= "text-transform:uppercase;margin: 40px; visibility: hidden">'+'    '+'</span></td></tr>\
          <td><img id="stimulus3" src="'+trial.stimulus[2]+'" width='+trial.stimulus_width+' height='+trial.stimulus_height+'></td>\
          <td><img id="stimulus4" src="'+trial.stimulus[3]+'" width='+trial.stimulus_width+' height='+trial.stimulus_height+'></td></tr>\
          </table></center><br><br><br></div>';
    }
    // partner textbox
    var html_textbox_partner = '<div class="column right" ><tr> <td><br><br><br><br><center><input id="partner" type="text" style = "text-transform:uppercase;margin: 20px;unicode-range: U+1E9E-1E9E;charset=utf-8; \
    border-color: #6EA2DE; box-shadow: 0px 0px 10px #C0C0C0;"  spellcheck="false" autocomplete="off"> </center></td></tr></div>';

    // instructions
    var html_instructions = '<div class="textgoeshere"><center><span id="instruction" style= "margin: 20px;unicode-range: U+1E9E-1E9E;charset=utf-8;">'+trial.partner_name+', tippen Sie bitte den ersten Objektnamen:</br>    </span></center></div>';

    
    // display all these elements and disable partner textbox
    new_html += html_instructions+html_textbox_ppt+picture_display+html_textbox_partner;
    display_element.innerHTML = new_html;
    document.getElementById("partner").disabled = true;
    document.getElementById("answer").disabled = true;
    document.getElementById("answer").style = "text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;border-color: #6EA2DE; box-shadow: 0px 0px 10px #ffffff;";

  
    // --------- ACTUAL TRIAL ---------//

    // function for trial 1: "Partner types first word"
    var answersum;
    function firsttrial(firstword, time, callback) {
      const input = document.getElementById("partner");

      input.select(); 
      
      const textMessage = firstword; //" AUTO";
      let currentIndex = 0;
      const delay = time; // 800;

      // change textbox border when partner is clicking on it
      input.style="border-color: #6EA2DE; box-shadow: 0px 0px 10px #6EA2DE;";
      input.focus();
    
      const writeText = function() {
        input.value += textMessage[currentIndex];
        if (currentIndex < textMessage.length-1) {
          currentIndex++;
          setTimeout(function() {
            writeText()
          }, delay * Math.random());
        } else {
            setTimeout(function(){
            input.style="border-color: #1E1; box-shadow: 0px 0px 10px #1E1"
            input.value='';
            setTimeout(function(){
              input.style="border-color: #6EA2DE; box-shadow: 0px 0px 10px #ffffff";
            }, 700);
            setTimeout(callback(),700);
          },1000)
        }
        }
        setTimeout(function(){
          writeText();
        }, 7000);      
      } 

      function secondtrial(callback) {
        document.getElementById("instruction").innerHTML="Super! "+trial.participant_name+", jetzt sind Sie dran.</br>Tippen Sie einen noch nicht genannten Objektnamen";//secondinstruction;
        // set cursor to participant text input field
        document.getElementById("answer").disabled = false;
        document.getElementById('answer').focus();
        vpinput = '';
        document.addEventListener('keydown', function(event) {    
          if (event.key === 'Enter' || event.key === ' ') {
            vpinput = document.getElementById("answer");
            if (vpinput.value.toUpperCase()  === "ELEFANT" || vpinput.value.toUpperCase()  ==="HAUS" || vpinput.value.toUpperCase()  ==="BLUME") {
              vpanswer1 = vpinput.value.toUpperCase();
              vpinput.style="text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;border-color: #1E1; box-shadow: 0px 0px 10px #1E1;";
              setTimeout(function(){
                vpinput.style="text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;border-color: #6EA2DE; box-shadow: 0px 0px 10px #ffffff;"
                // set cursor to participant text input field
                if(answersum==undefined){
                  vpinput.blur();
                  vpinput.disabled = true;
                  vpinput.value='';
                  document.getElementById('partner').focus();
                  document.getElementById("partner").style="text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;border-color: #6EA2DE; box-shadow: 0px 0px 10px #6EA2DE"
                }
                setTimeout(
                  callback(vpanswer1)
                , 1000, vpanswer1);
              }, 700)  
              }  else if (answersum== undefined) {
                vpinput.style="text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;border-color: #FF0000; box-shadow: 0px 0px 10px #FF0000;";
                setTimeout(function(){
                  vpinput.value = '';
                  document.getElementById("instruction").innerHTML="Versuchen Sie es nochmal!</br>   ";
                  setTimeout(function() {
                    vpinput.style="text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;border-color: #6EA2DE; box-shadow: 0px 0px 10px #ffffff;";
                  }, 500);
                },700);
             }
        }});
      }

      function thirdtrial(vpanswer1, time, callback){
        if(answersum== undefined){
          var input = document.getElementById("partner");
          document.getElementById("instruction").innerHTML="Korrekt! "+trial.partner_name+", welches Objekt wurde noch nicht genannt?</br>   "
          input.select(); 
          // change textbox border when partner is "clicking" on it
          input.style="border-color: #6EA2DE; box-shadow: 0px 0px 10px #6EA2DE;";
          input.focus();
          if (vpanswer1 !== "HAUS" && answersum== undefined){
            setTimeout(function() {
              var textMessage = " HUAS"
              let currentIndex = 0;
              var delay = time; // 800;
              const writeText = function() {
                input.value += textMessage[currentIndex];
                if (currentIndex < textMessage.length-1) {
                  currentIndex++;
                  setTimeout(function() {
                    writeText()
                  }, delay * Math.random());
                } else if (answersum== undefined) {
                  input.style="text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;border-color: #FF0000; box-shadow: 0px 0px 10px #FF0000;";
                    input.value='';
                    document.getElementById("instruction").innerHTML="Versuchen Sie es nochmal!</br>   ";
                    setTimeout(function(){
                      input.style="border-color: #6EA2DE; box-shadow: 0px 0px 10px #6EA2DE;";
                    }, 700);
                    setTimeout(function(){
                      var textMessage = " HAUS ";
                      var typedword = "HAUS";
                      let currentIndex = 0;
                      var delay = 500; // 800;
                      const writeText2 = function() {
                        input.value += textMessage[currentIndex];
                        if (currentIndex < textMessage.length-1) {
                          currentIndex++;
                          setTimeout(function() {
                            writeText2()
                            },  delay * Math.random());
                        } else {
                            input.style="text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;border-color: #1E1; box-shadow: 0px 0px 10px #1E1;";
                            setTimeout(function(){
                              input.value = '';
                            },700);
                              setTimeout(function() {
                                clearTimeout();
                                input.style="text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;border-color: #6EA2DE; box-shadow: 0px 0px 10px #ffffff;";
                                answersum = ["AUTO", vpanswer1, typedword];
                                callback(answersum);
                              }, 500);}}
                             writeText2();}, 1400);}}
                            writeText();
                          },1105);
            } else {
              setTimeout(function() {
              if (vpanswer1 === "HAUS" && answersum== undefined ){
                var textMessage = " BULME"
                let currentIndex = 0;
                var delay = time; // 800;
                const writeText = function() {
                  input.value += textMessage[currentIndex];
                  if (currentIndex < textMessage.length-1) {
                    currentIndex++;
                    setTimeout(function() {
                      writeText()
                    }, delay * Math.random());
                  } else if (answersum== undefined) {
                    input.style="text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;border-color: #FF0000; box-shadow: 0px 0px 10px #FF0000;";
                      input.value='';
                      document.getElementById("instruction").innerHTML="Versuchen Sie es nochmal!</br>   ";
                      setTimeout(function(){
                        input.style="border-color: #6EA2DE; box-shadow: 0px 0px 10px #6EA2DE;";
                      }, 700);
                      setTimeout(function(){
                        var textMessage = " BLUME ";
                        var typedword = "BLUME";
                        let currentIndex = 0;
                        var delay = 500; // 800;
                        const writeText2 = function() {
                          input.value += textMessage[currentIndex];
                          if (currentIndex < textMessage.length-1) {
                            currentIndex++;
                            setTimeout(function() {
                              writeText2()
                              },  delay * Math.random());
                          } else {
                              input.style="text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;border-color: #1E1; box-shadow: 0px 0px 10px #1E1;";
                              setTimeout(function(){
                                input.value = '';
                              },700);
                                setTimeout(function() {
                                  clearTimeout();
                                  input.style="text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;border-color: #6EA2DE; box-shadow: 0px 0px 10px #ffffff;";
                                  answersum = ["AUTO", vpanswer1, typedword];
                                  callback(answersum);
                                }, 500);} }
                                writeText2();}, 1400); }}
                                writeText();} },1105); }}
              }
  

      function fourthtrial(answersum, fourthinstruction=trial.participant_name+', welches ist das letzte fehlende Wort?'){
        document.getElementById("instruction").innerHTML=fourthinstruction;//s "VP, welches ist das letzte fehlende Wort?";//fourthinstruction;
        // set cursor to participant text input field
        vpinput = document.getElementById("answer")
        vpinput.style="text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;border-color: #6EA2DE; box-shadow: 0px 0px 10px #ffffff;";
        vpinput.disabled = false;
        vpinput.focus();
        vpinput = '';
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
        document.addEventListener('keydown', lastword);
      }
      

      var lastword = function(event) {    
        if (event.key === 'Enter' || event.key === ' ') {
          if ((vpinput.value.toUpperCase()  === "ELEFANT" || vpinput.value.toUpperCase()  ==="HAUS" || vpinput.value.toUpperCase()  ==="BLUME") && vpinput.value.toUpperCase()  !== "HAUS" && vpinput.value.toUpperCase() !== answersum[0] && vpinput.value.toUpperCase() !== answersum[1] && vpinput.value.toUpperCase() !== answersum[2] ) {
            vpanswer1 = vpinput.value.toUpperCase();
            vpinput.style="text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;border-color: #1E1; box-shadow: 0px 0px 10px #1E1;";
            setTimeout(function(){
              trial_data = 'completed';
              // send data
               jsPsych.finishTrial(trial_data);
               // end trial
             return plugin;
            }, 700)  
           }  else {
              document.getElementById("instruction").innerHTML='<p>Versuchen Sie es nochmal!</br>Welches ist das letzte fehlende Wort?</p>';
              vpinput.style="text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;border-color: #FF0000; box-shadow: 0px 0px 10px #FF0000;";
              vpinput.value = '';
              setTimeout(function(){
                vpinput.style="border-color: #6EA2DE; box-shadow: 0px 0px 10px #6EA2DE;";
                vpinput.focus();
                fourthtrial(answersum, '<p>Versuchen Sie es nochmal!</br>Welches ist das letzte fehlende Wort?</p>')
              }, 700);
       };}; };

  // ----------- START ACTUAL TRIAL ---------------
  setTimeout(function(){
    firsttrial(text=" AUTO", time=800, function(){
      secondtrial(function(){
        thirdtrial(vpanswer1, 600, function(){
          fourthtrial(answersum, fourthinstruction=trial.participant_name+', welches ist das letzte fehlende Wort?</br>   ')
        });
      });
    });
  }, 2000);
  
  var duration=setTimeout(function(){
    alert(trial.participant_name+', sind Sie noch da?');
    setTimeout(function() {
      trial_data = 'not_completed';
    // send data
     jsPsych.finishTrial(trial_data);
     // end trial
      return plugin;
    }, 200000);
  }, 30000);
  document.addEventListener('keydown', function(event) {
    clearTimeout(duration);
    duration=setTimeout(function(){
      alert(trial.participant_name+', sind Sie noch da?');
      setTimeout(function() {
        trial_data = 'not_completed';
      // send data
       jsPsych.finishTrial(trial_data);
       // end trial
        return plugin;
      }, 20000);
    }, 30000);
  });

 //end trial
 setTimeout(function() {
            trial_data = 'not_completed';
          // send data
           jsPsych.finishTrial(trial_data);
           // end trial
         return plugin;
       }, 1000000);
  };
return plugin;
})();
