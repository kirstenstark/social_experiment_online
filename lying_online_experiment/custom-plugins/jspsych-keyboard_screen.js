/*
 * // ------------------------------------------------------------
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
-->
 */

jsPsych.plugins["keyboard_screen"] = (function() {

  var plugin = {};

  plugin.info = {
    name: "keyboard_screen",
    parameters: {
      text: {
        type: jsPsych.plugins.parameterType.STRING, // BOOL, STRING, INT, FLOAT, FUNCTION, KEY, SELECT, HTML_STRING, IMAGE, AUDIO, VIDEO, OBJECT, COMPLEX
        default: 'Bitte tippen Sie das Wort <b><i>ÄGYPTISCH</i></b>!',
        description: 'Text that instructs participants to type a specific word.'
      },
      wrong_text_message: {
        type: jsPsych.plugins.parameterType.STRING, // BOOL, STRING, INT, FLOAT, FUNCTION, KEY, SELECT, HTML_STRING, IMAGE, AUDIO, VIDEO, OBJECT, COMPLEX
        default: 'Unerwartetes Wort! Versuchen Sie es nochmal.',
        description: 'Text that is shown when participants do not type the expected word ägyptisch.'
      },
      wrong_keyboard_message: {
        type: jsPsych.plugins.parameterType.STRING, // BOOL, STRING, INT, FLOAT, FUNCTION, KEY, SELECT, HTML_STRING, IMAGE, AUDIO, VIDEO, OBJECT, COMPLEX
        default: '<p>Sie scheinen kein QWERTZ-Tastatur zu verwenden.</p><p>'+
                'Leider funktioniert das Experiment nur mit solchen Tastaturen, bei denen die ersten sechs Buchstaben in der oberen Buchstabenreihe Q, W, E, R, T und Z sind.</p>'+
                'Sie können daher leider nicht am Experiment teilnehmen. Wir bedanken uns für Ihre Interesse!</p></br'+
                'Sie können das Browserfenster jetzt schließen.',
        description: 'Text shown when participants does not use QWERTZ keyboard.'
      },
      button_label: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Button label',
        default:  'Zum Experiment!',
        array: false,
        description: 'Label of the button to advance.'
      }
  }
}

  plugin.trial = function(display_element, trial) {

    // CSS for instructions and textbox
    var trial_data = '<center>'+trial.text+'</center>';
    var textbox =  '<tr> <td><center><input id="answer" type="text" style = "text-transform:uppercase;margin: 20px;" spellcheck="false" autocomplete="off" onpaste="return false"> </center></td></tr>';
    // add submit button
    var button = '</br><button id="submit_button">'+trial.button_label+'</button>';
    // display the elements
    html = trial_data+textbox+button;
    display_element.innerHTML=html;

    // set cursor to text input field so participants don't need a mouse
    document.getElementById('answer').focus();

    // define variables
    var codea;
    var codey;
    var codep;
    var i = 0;
    
      document.addEventListener('keydown', logKey);
      function logKey(entry) {
        // console.log(entry.key);
        // save event.codes of characters ä, y, p
        if(entry.key == "ä" | entry.key == "Ä"){codea=entry.code;}
        if(entry.key == "y" | entry.key == "Y"){codey=entry.code;}
        if(entry.key == "p" | entry.key == "P"  ){codep=entry.code;}
      };
    
    document.getElementById("submit_button").addEventListener('click',submit)
    function submit(){submit: {
    //display_element.querySelector('#submit_button').addEventListener('click', function () {
      // console.log(codea);
      // console.log(codey);
      // console.log(codep);

        var answerkey = document.getElementById('answer').value;
        answerkey = answerkey.toLowerCase().trim();
        // console.log(answerkey);

        // check whether the instructed word has been typed
        if(answerkey.includes('ägyptisch')){
        //if(answerkey=='ägyptisch'|| answerkey == 'undefinedägyptisch' || answerkey == 'undefinedäägyptisch' ) {
          // check whether key Codes are as expected for the keyboard
          if(codea=='Quote' && codey=='KeyZ' && codep=='KeyP'){
            jsPsych.pluginAPI.clearAllTimeouts();
            display_element.innerHTML = '';
            // if this is the case, submit plugin
                // data saving
            var trial_data = {keyboard: 'QWERTZ'};
                 // end trial
            jsPsych.finishTrial(trial_data);
            // document.write('<br><center><strong>Correct!</strong> </center><br><br><br>');
          } else {
            answerkey='';
            display_element.innerHTML='<br><center>'+trial.wrong_keyboard_message+'</center><br>';
             // data saving
              var trial_data = {keyboard: 'NO_QWERTZ'};
             // end trial
             // setTimeout(jsPsych.finishTrial(trial_data), 20000);
          };
        } else {
          // show error message and clean textbox if wrong answer is given
          document.getElementById('answer').value = '';
          display_element.innerHTML='<br><center><strong>'+trial.wrong_text_message+'</strong> </center><br>'+html;
          document.getElementById('answer').focus();
          document.getElementById("submit_button").addEventListener('click',submit)
        };
        break submit;
      }};
    };
  return plugin;
})();
