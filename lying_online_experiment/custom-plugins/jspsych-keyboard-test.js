/* Custom plugin for keyboard test in lie to me experiment
// The code helps to screen for specific keyboard types, e.g.
// in order to ensure that all participants have direct keys for
// all letters in the language of interest and key positions are
// identical between participants. The code is optimized to
// screen for QWERTZ-keyboards, but can easily be adapted to
// other keyboard types: The idea is to compare event.key and
// event.code of characters which have specific positions on
// the keyboard you are interested in. Here, participants are
// instructed to type the word 'ägyptisch'. The 'ä' has a direct
// key on the QWERTZ keyboard (code 'Quote') and the 'y' has the
// code 'KeyZ'. For different keyboard types, another word with
// characters that have specific positions on that keyboard type
// should be chosen.
// ------------------------------------------------------------
// CITATION: Stark, K. (2021). Typing_RTs_JS. GitHub Repository.
//            https://github.com/kirstenstark/typing_RTs_JS
//    License (MIT)
// ------------------------------------------------------------
*/

jsPsych.plugins['keyboard_test'] = (function(){

  var plugin = {};

  plugin.info = {
    name: 'keyboard_test',
    parameters: {}
  }

  plugin.trial = function(display_element, trial){

    var new_html = '<br><center><strong>Type ÄGYPTISCH:</strong> </center><br><br><br>';
    new_html += '<tr> <td><center><input id="answer" type="text" style = "text-transform:uppercase;margin: 20px;"> </center></td></tr>';
    new_html += '<br><center><strong>Weiter zur nächsten Seite mit Leertaste oder Enter</strong> </center><br><br><br>';

          display_element.innerHTML=new_html;


      // compare answer key and code to check whether participants indeed
          // used a QWERTZ keyboard
        // set cursor to text input field so participants don't need a mouse
        document.getElementById('answer').focus();
        // define variables
        var answerkey;
        var codea;
        var codey;
        var codep;
        var i = 0;

      document.addEventListener('keydown', logKey);

          function logKey(entry) {
            // save event.codes of characters ä, y, p
            if(entry.key == "ä" ){codea=entry.code;}
            if(entry.key == "y" ){codey=entry.code;}
            if(entry.key == "p" ){codep=entry.code;}

            if(event.key === 'Enter' || event.key === ' '){ // if enter or space is pressed
              console.log(answerkey)
              // ckeck whether the instructed word has been typed
              if(answerkey.trim == 'ÄGYPTISCH' || answerkey.trim=='ägyptisch'|| answerkey.trim == 'undefinedägyptisch' || answerkey.trim == 'undefinedäägyptisch' || answerkey.trim == 'undefinedäägyptisch ') {
                
                // check whether keCodes are as expected for the keyboard
                 if(codea=='Quote' && codey=='KeyZ' && codep=='KeyP'){
                //   document.write('<br><center><strong>Correct!</strong> </center><br><br><br>');
                //   // alternatively: proceed to next section of your experiment
                   
                 } else {;
                  var keyboard = 'notQWERTZ';
                  display_element.innerHTML = "";
                  document.removeEventListener('keydown', logKey);
                  jsPsych.finishTrial(keyboard);
                  // end trial
                    return plugin;
                //   answerkey='';
                //   document.write('<br><center><strong>You are not using a QWERTZ keyboard!</strong> </center><br><br><br>');
                //   // alternatively: custom screenout
                 }
              } else{
                // reload page if an incorrect word has been typed
                document.write('<br><center><strong>Bitte tippen Sie <i>ÄGYPTISCH</i>!</strong> </center><br><br><br>');
                answerkey='';
                //setTimeout(window.location.reload.bind(window.location),1000);
              }
            }
          if(entry.key=='ä'){
            answerkey=answerkey+entry.key;
            i = 1;
          }
          if(i >0) {
            answerkey=answerkey+entry.key;
          }
            //console.log(answerkey)

      }
  };
return plugin;
})();
