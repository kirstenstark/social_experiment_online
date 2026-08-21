/* Custom plugin for familarisation in lie to me experiment
*   Author: Kirsten Stark
*   Description: This is a custom plugin that shows the 2 pairs for the next block 
*                 in the familairsation phase. 
*   License (MIT)
*/

jsPsych.plugins['familiarisation'] = (function(){

  var plugin = {};

  plugin.info = {
    name: 'familarisation',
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
      },
      minduration: {
        type: jsPsych.plugins.parameterType.INT,
        default: 10000,
        description: 'Minimal duration participants need to spend with the familiarisation.'
      },
      minpartnertyping: {
        type: jsPsych.plugins.parameterType.INT,
        default: 4000,
        description: 'Minimal duration participants need to spend with the familiarisation.'
      },
      maxpartnertyping: {
        type: jsPsych.plugins.parameterType.INT,
      default: 19000,
      description: 'Maximal duration partner spends typing the words.'
      },
      task: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'card game or memory task',
        default: 'card_game',
        description: 'Whether we are in the card game or in the memory task. Fake partner only in card game.'
      }
    }
  }

  plugin.trial = function(display_element, trial){

   // --------- DEFINE DISPLAY ---------//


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
        picture_display ='<div style="top:-20px;width=100%"><div id="upperpair" style="border:1px solid black; ">\
            <table><tr><td><center><strong><span id="stimulus_name1" style= "text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;color: #333333">'+trial.stimulus[2][0]+'</span></strong></center></td>\
              <td><center><strong><span id="stimulus_name2" style= "text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;color: #333333">'+trial.stimulus[2][1]+'</span></strong></center></td></tr>\
            <tr><td><div class = "container" style="position:relative"><div class = "container" style="width:150px;height:160px;";></div>\
                  <center><img id="background" src="stims/playingcard_front.png" width=115 style="position: absolute; top: 0; left:0; transform: translate(25%, 0%);z-value = 1 ">\
                  <img id="stimulus1" src="'+trial.stimulus[0][0]+'" width='+trial.stimulus_width+' height='+trial.stimulus_height+' style ="position: absolute; top:0; left:0; transform:translate(37%, 30%);z-value = 1"></center></div></td>\
            <td><div class = "container" style="position:relative"><div class = "container" style="width:150px;height:160px;";></div>\
                  <center><img id="background" src="stims/playingcard_front.png" width=115 style="position: absolute; top: 0; left:0; transform: translate(25%, 0%);z-value = 1 ">\
                  <img id="stimulus2" src="'+trial.stimulus[0][1]+'" width='+trial.stimulus_width+' height='+trial.stimulus_height+' style ="position: absolute; top:0; left:0; transform:translate(37%, 30%);z-value = 1"></center></div></td></tr>\
              <tr><td><center><input id="answer1" type="text" style = "text-transform:uppercase;margin: 5px;unicode-range: U+1E9E-1E9E;charset=utf-8;" spellcheck="false" autocomplete="off"></center></td>\
              <td><center><input id="answer2" type="text" style = "text-transform:uppercase;margin: 5px;unicode-range: U+1E9E-1E9E;charset=utf-8;" spellcheck="false" autocomplete="off"></center></td></tr>\
            </table></div>\
            \
          <div><table><tr><td><br><span id="break_between_pairs" style= "text-transform:uppercase;margin: 0px; visibility: hidden">'+'      '+'</span></td>\
               <td><br><span id="break_between_pairs" style= "text-transform:uppercase;margin: 0 px; visibility: hidden">'+'    '+'</span></td></tr></table></div>\
          \
          <div id="lowerpair"style="border:1px solid black">\
              <table><tr><td><center><strong><span id="stimulus_name3" style= "text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;color: #333333">'+trial.stimulus[2][2]+'</span></strong></center></td>\
              <td><center><strong><span id="stimulus_name4" style= "text-transform:uppercase;unicode-range: U+1E9E-1E9E;charset=utf-8;color: #333333">'+trial.stimulus[2][3]+'</span></strong></center></td></tr>\
                <tr><td><div class = "container" style="position:relative"><div class = "container" style="width:150px;height:160px;";></div>\
                <center><img id="background" src="stims/playingcard_front.png" width=115 style="position: absolute; top: 0; left:0; transform: translate(25%, 0%);z-value = 1 ">\
                <img id="stimulus3" src="'+trial.stimulus[1][0]+'" width='+trial.stimulus_width+' height='+trial.stimulus_height+'  style ="position: absolute; top:0; left:0; transform:translate(37%, 30%);z-value = 1"></center></div></td>\
              <td><div class = "container" style="position:relative"><div class = "container" style="width:150px;height:160px;";></div>\
                <center><img id="background" src="stims/playingcard_front.png" width=115 style="position: absolute; top: 0; left:0; transform: translate(25%, 0%);z-value = 1 ">\
                <img id="stimulus4" src="'+trial.stimulus[1][1]+'" width='+trial.stimulus_width+' height='+trial.stimulus_height+' style ="position: absolute; top:0; left:0; transform:translate(37%, 30%);z-value = 1"></center></div></td></tr>\
            <tr><td><center><input id="answer3" type="text" style = "text-transform:uppercase;margin: 5px;unicode-range: U+1E9E-1E9E;charset=utf-8;" spellcheck="false" autocomplete="off"></center></td>\
                <td><center><input id="answer4" type="text" style = "text-transform:uppercase;margin: 5px;unicode-range: U+1E9E-1E9E;charset=utf-8;" spellcheck="false" autocomplete="off"></center></td></tr>\
            </table></div>\
            <div><table><tr><span id="info" style="font-size:14px"><p>Prägen Sie sich die Paare gut ein, tippen Sie die</p><p>Namen der Objekte und bestätigen Sie jeweils mit Enter</p></span></tr></table>\
            <br><br><br></div></div>';


      // Partner's typing response
      partnerstyping = '<div class = "container" style="position:absolute; top:-8%; right:5%; margin:0; padding:0; width:100%; height:20%>\
              <div class="text"><span class="partner" id="partnertyping" style="float:right; color: #777672" >\xa0\xa0\xa0\xa0\xa0\xa0\xa0\xa0</span></div></div>';
  

      // mini-code to unfocus all
      var unfocus = '<input id="blur-hack" type="text" style="position: absolute; opacity: 0;"></input>';

      // Display both elements: Partner's typing and the stimuli
      display_element.innerHTML=partnerstyping+picture_display+ unfocus;

      // Set timeout for minimal trial duration
      var duration = 'not completed';
      setTimeout(function() {
        duration = 'completed'; 
        if (no_correct1 == 1 & no_correct2 == 1 & no_correct3 == 1 & no_correct4 == 1) {
          document.getElementById("info").innerHTML="<p>Wenn Sie sich die Paare gut eingeprägt haben,</p><p>können Sie fortfahren. Drücken Sie dazu Enter</p>";
        }
      }, trial.minduration);


      // --------- CONTROL PARTICIPANT BEHAVIOR ---------//

      // Control participant's answers: 
      var no_correct1 = 0; 
      var no_correct2 = 0;
      var no_correct3 = 0;
      var no_correct4 = 0; 

      document.addEventListener('keydown', typing);
      function typing() {
        if (event.key === 'Enter') {
          //console.log(document.getElementById('answer1').value.toUpperCase());
          //console.log(trial.stimulus[2][0].toUpperCase()+'ENTER');
          if (document.getElementById('answer1').value.toUpperCase() == trial.stimulus[2][0].toUpperCase()+'ENTER' || document.getElementById('answer1').value.toUpperCase() == trial.stimulus[2][0].toUpperCase() ||
              document.getElementById('answer1').value.toUpperCase() == trial.stimulus[2][0].toUpperCase()+' ENTER' || document.getElementById('answer1').value.toUpperCase() == trial.stimulus[2][0].toUpperCase()+' '){
             document.getElementById('answer1').disabled = true;
             document.getElementById('answer1').style = "text-transform:uppercase;margin: 5px;unicode-range: U+1E9E-1E9E;charset=utf-8;"
             no_correct1 = 1;
          } else {
            document.getElementById('answer1').value = '';
            document.getElementById('answer1').style="text-transform:uppercase;margin: 5px;unicode-range: U+1E9E-1E9E;charset=utf-8; border-color: #FF0000; box-shadow: 0px 0px 5px #FF0000;";
            document.getElementById("info").innerHTML="<p>Tippen Sie alle Objektnamen wie vorgegeben ein.</p><p>Drücken Sie dann die Enter-Taste</p>";
          }
          if (document.getElementById('answer2').value.toUpperCase() == trial.stimulus[2][1].toUpperCase()+'ENTER' || document.getElementById('answer2').value.toUpperCase() == trial.stimulus[2][1].toUpperCase() ||
             document.getElementById('answer2').value.toUpperCase() == trial.stimulus[2][1].toUpperCase()+' ENTER' || document.getElementById('answer2').value.toUpperCase() == trial.stimulus[2][1].toUpperCase()+' '){
            document.getElementById('answer2').disabled = true;
            document.getElementById('answer2').style = "text-transform:uppercase;margin: 5px;unicode-range: U+1E9E-1E9E;charset=utf-8;"
            no_correct2 = 1;
          } else {
              document.getElementById('answer2').value = '';
              document.getElementById('answer2').style="text-transform:uppercase;margin: 5px;unicode-range: U+1E9E-1E9E;charset=utf-8; border-color: #FF0000; box-shadow: 0px 0px 5px #FF0000;";
              document.getElementById("info").innerHTML="<p>Tippen Sie alle Objektnamen wie vorgegeben ein.</p><p>Drücken Sie dann die Enter-Taste</p>";
          }
          if (document.getElementById('answer3').value.toUpperCase() == trial.stimulus[2][2].toUpperCase()+'ENTER' || document.getElementById('answer3').value.toUpperCase() == trial.stimulus[2][2].toUpperCase() ||
          document.getElementById('answer3').value.toUpperCase() == trial.stimulus[2][2].toUpperCase()+' ENTER' || document.getElementById('answer3').value.toUpperCase() == trial.stimulus[2][2].toUpperCase()+' '){
            document.getElementById('answer3').disabled = true;
            document.getElementById('answer3').style = "text-transform:uppercase;margin: 5px;unicode-range: U+1E9E-1E9E;charset=utf-8;"
            no_correct3 = 1;
          } else {
            document.getElementById('answer3').value = '';
            document.getElementById('answer3').style="text-transform:uppercase;margin: 5px;unicode-range: U+1E9E-1E9E;charset=utf-8; border-color: #FF0000; box-shadow: 0px 0px 5px #FF0000;";
            document.getElementById("info").innerHTML="<p>Tippen Sie alle Objektnamen wie vorgegeben ein.</p><p>Drücken Sie dann die Enter-Taste</p>";
          }
          if (document.getElementById('answer4').value.toUpperCase() == trial.stimulus[2][3].toUpperCase()+'ENTER' || document.getElementById('answer4').value.toUpperCase() == trial.stimulus[2][3].toUpperCase() ||
              document.getElementById('answer4').value.toUpperCase() == trial.stimulus[2][3].toUpperCase()+' ENTER' || document.getElementById('answer4').value.toUpperCase() == trial.stimulus[2][3].toUpperCase()+' '){
            document.getElementById('answer4').disabled = true;
            document.getElementById('answer4').style = "text-transform:uppercase;margin: 5px;unicode-range: U+1E9E-1E9E;charset=utf-8;"
            no_correct4 = 1;
          } else {
            document.getElementById('answer4').value = '';
            document.getElementById('answer4').style="text-transform:uppercase;margin: 5px;unicode-range: U+1E9E-1E9E;charset=utf-8; border-color: #FF0000; box-shadow: 0px 0px 5px #FF0000;";
            document.getElementById("info").innerHTML="<p>Tippen Sie alle Objektnamen wie vorgegeben ein.</p><p>Drücken Sie dann die Enter-Taste</p>";
          }
          // Change participant info once all names have been typed
          if (no_correct1 == 1 && no_correct2 == 1 && no_correct3 == 1 && 
            no_correct4 == 1) {
               document.getElementById("blur-hack").focus();
            if(duration == 'completed') {
              delete(no_correct1, no_correct2, no_correct3, no_correct4, duration);
              display_element.innerHTML = "";
              document.removeEventListener('keydown', typing);
              jsPsych.finishTrial();
            // end trial
              return plugin;
            }
          }
        }
      }
     
      // --------- DEFINE FAKE PARTNER'S BEHAVIOR ---------//
      // ------------ BUT: DO THIS ONLY IN CARD GAME ------//

      if(trial.task == 'card_game') {

        // Write Text function for displaying "Tippt..." animation
        var partner = document.getElementById('partnertyping');
              //input.style["font-size"] = "36pt";
              //console.log(partner);

        // Function that animates the Tippt... display
        const writeText = function(end, start_animation){
            //take current time to compare to start of animation
            var t = Date.now();

            // the four instances for the three dots are set 250 ms apart to define the "rhythm" or speed of the aimation
            setTimeout(function() {
              partner.textContent="Tippt.\xa0\xa0";
            }, 250);
            setTimeout(function() {
              partner.textContent="Tippt..\xa0";
            }, 500);
            setTimeout(function() {
              partner.textContent="Tippt...";
            }, 750);
            // restart function while typing duration is below end time
            setTimeout(function(){
              partner.textContent="Tippt\xa0\xa0\xa0";
              if(t-start_animation < end) {
                writeText();
              } else {
                partner.textContent="\xa0\xa0\xa0\xa0\xa0\xa0\xa0\xa0";
              }
            }, 1000);
          }


        // get random number between 4 and 7 indicating how many typing attempts the partner makes. 
            // We mostly want 4s so we first check whether 4 or more (three times) than get the random number
              // this should lead to 87.5 % of fours on average
        if(Math.random()<0.5?0:1) { // 50 %
          if(Math.random()<0.5?0:1) { // - 25 % 
            if(Math.random()<0.5?0:1) { // - 12.5 % --> only in 12.5% of the cases a number greater than 4 should be chosen 
              var no_attempts = Math.floor(Math.random() * (7 - 5 + 1)) + 5;
            } else { var no_attempts = 4;  }
          } else { var no_attempts = 4;  } 
        } else {
          var no_attempts = 4; 
        }
        //console.log(no_attempts);

          // array with possible typing durations (from start to end) - these RTs are taken from the CSI online experiment (Stark et al., 2022) and are the RTs of the partner in the card game. The RTs are in ms and are rounded to the nearest ms.
          array2 = [505,1169,1187,1831,567,790,1858,546,911,1224,511,1805,1235,927,1064,1336,1982,
            213,136,351,370,994,1329,1169,567,912,794,395,1171,492,1499,477,619,1089,2010,341,733,
            585,358,415,509,1152,310,2215,217,304,491,687,553,1399,666,840,537,483,893,1009,899,890,
            682,698,848,1134,474,543,728,464,981,1173,1804,636,777,495,1700,1652,899,1027,1090,1868,
            712,436,1561,497,533,1866,898,649,1065,1007,464,645,861,1269,824,1182,514,641,428,592,
            1434,643,715,510,422,971,1102,469,523,682,1040,806,841,2037,1057,807,945,414,801,2875,
            429,696,794,738,939,416,629,668,487,586,1007,912,824,582,615,2144,1272,614,703,1800,
            704,598,1303,1320,815,1231,761,768,830,585,576,1776,1088,815,472,415,271,1137,592,
            944,1271,1302,1463,406,1184,687,1022,576,848,823,1031,1561,576,481,649,728,1088,695,
            296,663,190,336,1248,391,759,999,1503,1528,599,769,1263,1223,1024,753,464,1631,2232,
            2425,935,1072,1199,456,1776,807,592,975,1016,1200,1217,833,663,678,569,712,1608,831,
            368,832,702,911,415,951,368,680,376,784,239,839,584,1223,1615,351,1046,704,1103,1080,
            1120,384,936,520,968,1064,383,711,487,1054,640,784,1616,1111,912,869,495,916,512,590,
            813,711,1031,641,421,1342,665,1630,916,620,418,1105,563,1020,217,1654,518,1855,409,875,
            689,659,315,148,1166,267,300,243,447,532,300,530,1054,475,219,512,165,235,1172,996,629,
            346,530,1136,698,389,516,1211,364,737,560,565,539,766,1039,693,328,971,1285,509,574,
            1895,1881,811,380,719,1280,621,384,1203,577,491,874,447,180,494,1008,561,345,877,747,
            838,204,835,1015,358,769,399,709,1208,462,811,703,1048,474,775,866,1301,800,1125,811,
            797,1018,841,851,1092,433,377,573,579,1205,389,891,2726,356,670,899,1707,284,718,2367,
            1159,496,839,1199,968,1783,664,1679,905,824,679,816,1160,617,880,127,367,599,328,649,
            1904,575,1407,606,471,679,296,455,960,1047,407,823,1208,823,1087,768,775,2064,2624,1407,
            728,590,936,536,928,639,712,622,937,607,695,671,1359,824,560,904,1616,1367,968,1039,
            1224,1023,694,1479,520,967,840,743,1984,1607,343,879,271,1583,1536,318,504,1457,1328,
            959,992,672,1935,823,1542,1327,1679,752,792,991,1055,736,823,911,1007,519,855,695,823,
            1118,1871,783,528,863,880,591,583,527,1116,1016,2207,1088,487,903,1511,1558,855,1631,
            903,439,848,1207,680,665,1144,552,682,511,597,460,2019,1754,762,919,1381,1790,947,233,
            1277,988,1255,357,1297,359,974,632,626,1255,1462,669,903,832,668,1192,574,551,726,464,
            1221,526,661,1090,666,772,639,993,1707,626,561,426,1042,405,369,1008,207,1318,432,923,
            340,1318,592,686,1072,708,1403,1383,640,1734,793,1082,1785,1104,932,875,742,1129,1234,
            1465,1287,984,585,1456,563,576,1073,2414,1098,1785,1485,699,738,922,492,2141,781,359,
            773,286,552,1237,1171,1894,159,2329,1398,717,505,438,1645,680,936,1670,1195,1699,1120,
            676,1165,2370,1503,993,551,1308,579,1017,418,806,511,1238,830,1141,2188,1826,1284,903,
            823,806,103,1061,1098,680,881,614,1366,1194,561,940,618,1715,916,175,863,653,580,1115,
            451,1219,601,449,1467,1569,350,1453,1589,950,644,409,824,535,733,872,802,547,1112,917,
            1024,939,1479,565,374,469,581,1134,510,989,733,1654,1365,272,1116,1086,627,420,512,994,
            1529,1375,1526,922,538,1426,524,828,1857,1660,1588,1900,885,835,755,702,464,652,513,938,
            552,616,1785,788,1025,1530,577,2359,791,1109,1257,1890,544,1884,830,693,571,350,571,386,
            839,969,366,485,633,780,849,723,527,523,799,2477,2096,1368,1011,1904,1366,852,1587,577,
            849,785,491,943,563,437,552,385,824,1280,167,241,591,689,551,384,376,249,248,576,495,881,
            728,560,1263,575,1143,544,344,297,793,944,864,279,489,335,343,136,312,1063,423,248,679,
            201,313,808,1241,495,552,616,912,1472,2216,336,352,544,232,368,271,1832,888,432,416,321,
            312,1023,577,545,752,424,568,207,1233,1224,273,544,208,336,896,129,656,401,1992,1015,232,
            441,200,152,1192,400,823,408,536,447,671,881,1359,455,456,352,657,304,511,279,223,488,288,
            1039,321,336,200,968,824,464,369,1912,384,448,624,328,904,1592,592,1080,560,591,375,440,
            1032,735,839,584,1367,184,344,768,672,280,224,456,191,879,255,1480,247,1559,1072,207,631,
            511,703,799,1271,528,792,1136,464,544,880,288,1064,832,296,736,848,352,392,512,288,1088,
            720,600,776,616,456,1072,568,784,480,648,616,376,1343,464,1376,544,1047,1215,1127,591,895,
            719,375,215,520,352,280,344,304,648,984,976,511,216,607,887,384,1136,512,1096,1136,408,656,
            1496,408,624,768,1256,520,560,472,472,456,472,815,1351,1448,816,816,504,648,440,2072,1512,
            1488,936,1512,999,960,472,608,896,440,1072,248,1488,879,719,832,1128,361,426,634,490,371,
            257,444,1040,660,483,454,541,380,934,476,952,416,406,917,685,910,532,615,1268,852,317,616,
            3164,600,638,677,899,1065,573,631,325,432,379,612,1209,479,659,1184,889,859,238,399,667,
            655,557,607,417,437,591,216,582,564,379,812,447,425,684,758,285,793,1027,691,171,1006,256,
            834,73,606,259,270,276,380,292,435,476,573,601,515,441,565,387,171,469,188,541,173,361,605,
            1242,801,299,231,354,869,887,264,349,723,1484,424,394,917,273,1125,313,313,945,435,575,701,
            250,608,450,734,635,512,993,603,359,380,694,666,1259,410,392,1670,658,1030,1203,521,513,973,
            921,1236,1173,473,1091,945,389,331,2914,740,563,931,952,1541,615,853,1147,525,542,747,364,
            1448,708,1883,425,1178,976,633,529,1129,830,533,1475,1962,462,1738,478,324,833,422,1152,
            367,740,478,1921,158,866,900,2074,587,658,1254,415,1272,915,299,991,586,1454,379,425,
            570,1521,821,892,861,1201,305,1241,693,531,772,519,1454,400,1233,605,1126,1194,1836,1798,
            1001,549,779,1284,391,1544,1315,411,341,1815,523,379,692,526,195,597,1707,758,271,2101,
            929,338,682,700,913,783,481,1060,836,400,1473,358,1497,704,1634,399,1048,1141,0,1762,279,
            595,371,829,1082,937,1569,574,812,485,1112,519,451,662,1173,300,887,844,580,367,212,525,
            450,758,843,280,365,1258,611,371,447,541,1284,613,1504,483,874,998,955,461,692,1406,790,
            734,509,528,981,681,1802,777,598,610,736,1626,838,524,526,540,1030,1122,1112,1365,1098,
            727,353,1180,770,489,1603,473,938,1328,1201,400,1918,1179,1565,2413,268,517,780,1948,679];


        // Generate random durations between minimal partner typing durations and maximal partner typing durations
            // create empty array
            var start_arr = new Array(no_attempts);
            var end_arr = new Array(no_attempts);
            // now fill it, but always make sure the numbers are at least the end time apart
            for(var i = 0; i < no_attempts; i++) {
              var start = Math.random() * (trial.maxpartnertyping - trial.minpartnertyping + 1) + trial.minpartnertyping;
              start_arr[i]=start;
              start_arr = start_arr.sort();
              // words should have a realtisic length: choose one of the durations from the previous CSI typing experiment
              var end = array2[Math.floor(Math.random() * ((array2.length-1) - 0 + 1)) + 0];
              end_arr[i] = end; 

              // check whether new word starts after old word 
              for(var j = i-1; j == i; j++) {
              if(i > 0 && start_arr[i-1]+ end_arr[i-1] + 400 >= start_arr[i]) {
                  var start = Math.random() * (trial.maxpartnertyping - trial.minpartnertyping + 1) + trial.minpartnertyping;
                  start_arr[i]=start;
                  j = j-1; 
                } 
              }
              if (i == no_attempts-1) {
                //console.log("Randomization succeeded");
              }
            }
            //console.log(start_arr); console.log(end_arr);
          
        for (var i = 0; i < no_attempts; i++) {
          setTimeout(function() {
            // before first call of the function get current time
          var start_animation = Date.now();
          writeText(end = end_arr[i], start_animation);
          }, start_arr[i]);
        };
      };
  };
return plugin;
})();
