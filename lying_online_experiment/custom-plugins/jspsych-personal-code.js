/* Custom plugin to get a personal code from participants
*   Author: Kirsten Stark
*   Description: This is a custom plugin that shows the 2 pairs for the next block 
*                 in the familairsation phase. 
*   License (MIT)
*/

jsPsych.plugins['personal-code'] = (function(){

  var plugin = {};

  plugin.info = {
    name: 'personal-code',
    parameters: {}
  }

  plugin.trial = function(display_element, trial){
        // --------- DEFINE DISPLAY ---------//
        // <p id="text"></p>

        var intro = ['<p>Um Ihre Teilnahme an der Studie zu bestätigen, erstellen Sie bitte einen personalisierten Code. Notieren Sie sich diesen und schicken Sie uns nach Abschluss des Experiments Ihren Code, damit wir Sie für Ihre Teilnahme entlohnen können.</p><p>Der Code kann nur von Ihnen mit Ihrer Person in Verbindung gebracht werden. Der Zusammenhang zwischen Code und Zahlungsdaten wird getrennt von den Daten aufbewahrt und nach Abschluss der Datenerhebung umgehend vernichtet.</p>'];
        var task = ['Ihr Code setzt sich folgendermaßen zusammen:', '1. Der 1. Buchstabe des Vornamens Ihrer Mutter', '2. Der 1. Buchstabe des Vornamens Ihrer Großmutter mütterlicherseits', '3. Der letzte Buchstabe des Vornamens Ihres Vaters', '4. Der Geburtsmonat Ihrer Mutter als zweistellige Zahl (also bsp. 06 für Juni)']; 
        var beispiel = ['Beispiel:','1. Vorname Mutter: Sophie --> S', '2. Vorname Großmutter mütterlicherseits: Renate --> R', '3. Vorname Vater: MartiN --> N', '4. Geburtsmonat Mutter: März --> 03', 'Der Code lautet: SRN03'] ;

        new_html = '</br>';
        for (i = 0; i < intro.length; i++) {
        new_html += '<center><span id="intro'+i+'" style= "margin: 20px;unicode-range: U+1E9E-1E9E;charset=utf-8en; font-family: Arial; font-size:18px">'+intro[i]+'</span></center>';
        }
        new_html += '</br>';
        for (i = 0; i < task.length; i++) {
        new_html += '<center><strong><span id="task'+i+'" style= "margin: 20px;unicode-range: U+1E9E-1E9E;charset=utf-8en; font-family: Arial; font-size:18px">'+task[i]+'</span></strong></center>';
        }
        new_html += '</br>';


        // define text input boxes
        new_html += '<center><span style= "margin: 20px;unicode-range: U+1E9E-1E9E;charset=utf-8en; font-family: Arial; font-size:18px">Bitte geben Sie Ihren Code hier ein:</span></center>';
        new_html += '<table style = "margin-left:auto;margin-right:auto;"><tr><td><center><input id="code1" type="text" style = "text-transform:uppercase;margin: 10px;unicode-range: U+1E9E-1E9E;charset=utf-8; width:18px; font-family: Arial; font-size:18px" maxlength="1"></input></center></td>\
        <td><center><input id="code2" type="text" style = "text-transform:uppercase;margin: 10px;unicode-range: U+1E9E-1E9E;charset=utf-8; width:18px; font-family: Arial; font-size:16px" maxlength="1"></input></center></td>\
        <td><center><input id="code3" type="text" style = "text-transform:uppercase;margin: 10px;unicode-range: U+1E9E-1E9E;charset=utf-8; width:18px; font-family: Arial; font-size:16px"  maxlength="1"></input></center></td>\
        <td><center><input id="code4" type="text" style = "text-transform:uppercase;margin: 10px;unicode-range: U+1E9E-1E9E;charset=utf-8; width:25px; font-family: Arial; font-size:16px" maxlength="2"></input></center></td><tr></table>';



        new_html += '</br></br>';
        for (i = 0; i < beispiel.length; i++) {
        new_html += '<center><span id="beispiel'+i+'" style= "margin: 12px;unicode-range: U+1E9E-1E9E;charset=utf-8en; font-size: 14px; font-family: Arial; font-size:18px"">'+beispiel[i]+'</span></center>';
        }
        new_html += '</br>';

        // Weiter button
        new_html += '<p align = "center"><button id="button_continue" style = "; font-family: Arial; font-size:14px""> Weiter </button></p>';

        // draw
        //document.getElementById('text').innerHTML = new_html;
        display_element.innerHTML = new_html;

        // test whether entry makes sense
        function test_continue_to_next(){
            if(document.getElementById('code1').value.length == 1 && document.getElementById('code2').value.length == 1 &&
            document.getElementById('code3').value.length == 1 && document.getElementById('code4').value.length == 2) {
               if (document.getElementById('code1').value.match(/^[a-zA-Z]+$/) && document.getElementById('code2').value.match(/^[a-zA-Z]+$/) && 
                   document.getElementById('code3').value.match(/^[a-zA-Z]+$/) && document.getElementById('code4').value.match(/^[0-9]+$/)) {
                     var code = document.getElementById('code1').value+document.getElementById('code2').value+document.getElementById('code3').value+document.getElementById('code4').value;
                     var trialdata = {
                        "personal_code": code
                      };
                     jsPsych.finishTrial(trialdata);
                     //display_element.innerHTML = "";
                     //return plugin;
                   } else {
                     alert("Das Format Ihrer Eingabe stimmt nicht \n Die ersten drei Zeichen müssen Buchstaben sein \n In die letzte Textbox kommen nur Zahlen");
                   }
            } else {
             alert("Bitte geben Sie Ihren persönlichen Code ein! \n 2. Buchstabe Vornamen Mutter \n 1. Buchstabe Vornamen Großmutter mütterlicherseits \n Letzter Buchstabe Vornamen Vater \n Geburtsmonat Mutter (2-stellige Zahl)");
            }
         };
        
         button_continue.addEventListener("click", test_continue_to_next);


      
  };
return plugin;
})();
