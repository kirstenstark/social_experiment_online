/**
 * jspsych-survey-image-choice
 * a jspsych plugin for imageple choice survey questions
 *
 * Shane Martin
 *
 * documentation: docs.jspsych.org
 *
 */


jsPsych.plugins['survey-image-choice'] = (function() {
  var plugin = {};

    jsPsych.pluginAPI.registerPreload('survey-image-choice', 'stimuli', 'image')

  plugin.info = {
    name: 'survey-image-choice',
    description: '',
    parameters: {
      questions: {
        type: jsPsych.plugins.parameterType.COMPLEX,
        array: true,
        pretty_name: 'Questions',
        nested: {
          prompt: {
            type: jsPsych.plugins.parameterType.STRING,
            pretty_name: 'Prompt',
            default: '',
            description: 'The strings that will be associated with a group of options.'
          },
          choices:{
            type: jsPsych.plugins.parameterType.COMPLEX,
            array: true,
            pretty_name: 'Questions',
            nested: {
                options:{
                    type: jsPsych.plugins.parameterType.STRING,
                    pretty_name: 'Options',
                    array: true,
                    default: undefined,
                    description: 'Displays options for an individual question.'
                },
                stimuli: {
                    type: jsPsych.plugins.parameterType.IMAGE,
                    pretty_name: 'Stimuli',
                    array: true,
                    default: undefined,
                    description: 'The images to be displayed.'
                }
            }
          },
          required: {
            type: jsPsych.plugins.parameterType.BOOL,
            pretty_name: 'Required',
            default: false,
            description: 'Subject will be required to pick an option for each question.'
          },
          horizontal: {
            type: jsPsych.plugins.parameterType.BOOL,
            pretty_name: 'Horizontal',
            default: false,
            description: 'If true, then questions are centered and options are displayed horizontally.'
          },
          name: {
            type: jsPsych.plugins.parameterType.STRING,
            pretty_name: 'Question Name',
            default: '',
            description: 'Controls the name of data values associated with this question'
          }
        }
      },
      randomize_question_order: {
        type: jsPsych.plugins.parameterType.BOOL,
        pretty_name: 'Randomize Question Order',
        default: false,
        description: 'If true, the order of the questions will be randomized'
      },
      preamble: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Preamble',
        default: null,
        description: 'HTML formatted string to display at the top of the page above all the questions.'
      },
      button_label: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Button label',
        default:  'Weiter',
        description: 'Label of the button.'
      },
      autocomplete: {
        type: jsPsych.plugins.parameterType.BOOL,
        pretty_name: 'Allow autocomplete',
        default: false,
        description: "Setting this to true will enable browser auto-complete or auto-fill for the form."
      }
    }
  }
  plugin.trial = function(display_element, trial) {
    var plugin_id_name = "jspsych-survey-image-choice";

    var html = "";

    // inject CSS for trial
    html += '<style id="jspsych-survey-image-choice-css">';
    html += ".jspsych-survey-image-choice-question {text-align: left; padding-bottom:30px; vertical-align: top; }"+ ///*margin-top: 2em; margin-bottom: 2em;*/ 
      ".jspsych-survey-image-choice-text span.required {color: darkred;}"+
      ".jspsych-survey-image-choice-horizontal .jspsych-survey-image-choice-text {text-align:top  }"+ //text-align: center;
      ".jspsych-survey-image-choice-option { display: grid;line-height: 2; }"+
      ".jspsych-survey-image-choice-option:before { content: '';  }"+
      ".jspsych-survey-image-choice-horizontal .jspsych-survey-image-choice-option {  display: inline-block; margin-right: 1em;  vertical-align: top;}"+
      "label.jspsych-survey-image-choice-text input[type='text'] {margin-right: 1em;}";
    html += '</style>';

    // // show title text
    // if(trial.title !== null){
    //   html += '<div id="jspsych-survey-image-choice-title" style="font-weight:bold; font-size: 26px; padding-top: 60px; padding-bottom: 10px; " class="jspsych-survey-image-choice-title">'+trial.title+'</div>';
    // }
    // // show preamble text
    // if(trial.preamble !== null){
    //   html += '<div id="jspsych-survey-image-choice-preamble" style="text-align:justify; width:70%;padding-left: 15%; padding-right: 15%;" class="jspsych-survey-image-choice-preamble">'+trial.preamble+'</div>';
    // }

    // form element
    if ( trial.autocomplete ) {
    	html += '<form id="jspsych-survey-image-choice-form">';
    } else {
    	html += '<form id="jspsych-survey-image-choice-form" autocomplete="off">';
    }
    // generate question order. this is randomized here as opposed to randomizing the order of trial.questions
    // so that the data are always associated with the same question regardless of order
    var question_order = [];
    for(var i=0; i<trial.questions.length; i++){
      question_order.push(i);
    }
    if(trial.randomize_question_order){
      question_order = jsPsych.randomization.shuffle(question_order);
    }
    
    // add imageple-choice questions
    for (var i = 0; i < trial.questions.length; i++) {
      
      // get question based on question_order
      var question = trial.questions[question_order[i]];
      var choice = question.choices[question_order[i]];
      var question_id = question_order[i];
      
      // create question container
      var question_classes = ['jspsych-survey-image-choice-question'];
      if (question.horizontal) {
        question_classes.push('jspsych-survey-image-choice-horizontal');
      }

      html += '<div id="jspsych-survey-image-choice-'+question_id+'" class="'+question_classes.join(' ')+'"  data-name="'+question.name+'">';

      // add question text
      html += '<p  class="jspsych-survey-image-choice-text survey-image-choice">' + question.prompt 
      // if(question.required){
      //   html += "<span class='required'>*</span>";
      // }
      html += '</p>';

      // create option radio buttons

      var required_attr = question.required ? 'required' : '';

      html += '<table><tr><td><center><img style="margin-top:10px; width: 160px" class="jspsych-survey-image-choice-stimulus" src="'+choice.stimuli[0]+'"></img></center></td>\
          <td><center><img style="margin-top:5px; width: 150px" class="jspsych-survey-image-choice-stimulus" src="'+choice.stimuli[1]+'"></img></center></td>\
          <td><center><img style="margin-top:5px; width: 150px" class="jspsych-survey-image-choice-stimulus" src="'+choice.stimuli[2]+'"></img></center></td>\
          <td><center><img style="margin-top:5px; width: 125px" class="jspsych-survey-image-choice-stimulus" src="'+choice.stimuli[3]+'"></img></center></td></tr>\
          \
          <tr><td><div style = "display:flex; margin-left: 35%;" id="jspsych-survey-image-choice-option-'+question_id+'-'+'0" class="jspsych-survey-image-choice-option">\
                <label style="margin-bottom:10%; margin-right: 5%;" class="jspsych-survey-image-choice-text" for="jspsych-survey-image-choice-response-'+question_id+'-'+'0">'+choice.options[0]+'<input style="" type="radio" name="jspsych-survey-image-choice-response-'+question_id+'" id="jspsych-survey-image-choice-response-'+question_id+'-'+'0" value="'+choice.options[0]+'" '+required_attr+'></input></label>\
          </td>\
          <td><div style = "display:flex; margin-left: 35%;" id="jspsych-survey-image-choice-option-'+question_id+'-'+'1" class="jspsych-survey-image-choice-option">\
          <label style="margin-bottom:10%; margin-right: 5%;" class="jspsych-survey-image-choice-text" for="jspsych-survey-image-choice-response-'+question_id+'-'+'1">'+choice.options[1]+'<input style="" type="radio" name="jspsych-survey-image-choice-response-'+question_id+'" id="jspsych-survey-image-choice-response-'+question_id+'-'+'1" value="'+choice.options[1]+'" '+required_attr+'></input></label>\
          </td>\
          <td><div style = "display:flex; margin-left: 35%;" id="jspsych-survey-image-choice-option-'+question_id+'-'+'2" class="jspsych-survey-image-choice-option">\
          <label style="margin-bottom:10%; margin-right: 5%;" class="jspsych-survey-image-choice-text" for="jspsych-survey-image-choice-response-'+question_id+'-'+'2">'+choice.options[2]+'<input style="" type="radio" name="jspsych-survey-image-choice-response-'+question_id+'" id="jspsych-survey-image-choice-response-'+question_id+'-'+'2" value="'+choice.options[2]+'" '+required_attr+'></input></label>\
          </td>\
          <td><div style = "display:flex; margin-left: 35%;" id="jspsych-survey-image-choice-option-'+question_id+'-'+'3" class="jspsych-survey-image-choice-option">\
          <label style="margin-bottom:10%; margin-right: 5%;" class="jspsych-survey-image-choice-text" for="jspsych-survey-image-choice-response-'+question_id+'-'+'3">'+choice.options[3]+'<input style="" type="radio" name="jspsych-survey-image-choice-response-'+question_id+'" id="jspsych-survey-image-choice-response-'+question_id+'-'+'3" value="'+choice.options[3]+'" '+required_attr+'></input></label>\
          </td>\
          </tr>\
          \
        <tr><td><center><img style="margin-top:2px; width: 125px" class="jspsych-survey-image-choice-stimulus" src="'+choice.stimuli[4]+'"></img></center></td>\
        <td><center><img style="margin-top:2px; width: 110px" class="jspsych-survey-image-choice-stimulus" src="'+choice.stimuli[5]+'"></img></center></td>\
        <td><center><img style="margin-top:2px; width: 135px" class="jspsych-survey-image-choice-stimulus" src="'+choice.stimuli[6]+'"></img></center></td>\
        <td><center><img style="margin-top:2px; width: 150px; visibility:hidden" class="jspsych-survey-image-choice-stimulus" src="'+choice.stimuli[6]+'"></img></center></td></tr>\
        \
        <tr><td><div style = "display:flex; margin-left: 35%;" id="jspsych-survey-image-choice-option-'+question_id+'-'+'4" class="jspsych-survey-image-choice-option">\
          <label style="margin-bottom:1%; margin-right: 5%;" class="jspsych-survey-image-choice-text" for="jspsych-survey-image-choice-response-'+question_id+'-'+'4">'+choice.options[4]+'<input style="" type="radio" name="jspsych-survey-image-choice-response-'+question_id+'" id="jspsych-survey-image-choice-response-'+question_id+'-'+'4" value="'+choice.options[4]+'" '+required_attr+'></input></label>\
        </td>\
        <td><div style = "display:flex; margin-left: 35%;" id="jspsych-survey-image-choice-option-'+question_id+'-'+'5" class="jspsych-survey-image-choice-option">\
          <label style="margin-bottom:1%; margin-right: 5%;" class="jspsych-survey-image-choice-text" for="jspsych-survey-image-choice-response-'+question_id+'-'+'5">'+choice.options[5]+'<input style="" type="radio" name="jspsych-survey-image-choice-response-'+question_id+'" id="jspsych-survey-image-choice-response-'+question_id+'-'+'5" value="'+choice.options[5]+'" '+required_attr+'></input></label>\
        </td>\
        <td><div style = "display:flex; margin-left: 35%;" id="jspsych-survey-image-choice-option-'+question_id+'-'+'6" class="jspsych-survey-image-choice-option">\
          <label style="margin-bottom:1%; margin-right: 5%;" class="jspsych-survey-image-choice-text" for="jspsych-survey-image-choice-response-'+question_id+'-'+'6">'+choice.options[6]+'<input style="" type="radio" name="jspsych-survey-image-choice-response-'+question_id+'" id="jspsych-survey-image-choice-response-'+question_id+'-'+'6" value="'+choice.options[6]+'" '+required_attr+'></input></label>\
        </td></tr></table>';




      // for (var j = 0; j < choice.options.length; j++) {

      //   //for (var h = 0; h < choice.options.length; h++){

        
      //   // add label and question text
      //   var option_id_name = "jspsych-survey-image-choice-option-"+question_id+"-"+j;
      //   var image = '<img class="jspsych-same-different-stimulus" src="'+question.stimuli[0]+'"></img>';
      //   var input_name = 'jspsych-survey-image-choice-response-'+question_id;
      //   var input_id = 'jspsych-survey-image-choice-response-'+question_id+'-'+j;

      //   var required_attr = question.required ? 'required' : '';

      //   // add radio button container
      //   html += '<div style = "display:flex; margin-left: 35%;" id="'+option_id_name+'" class="jspsych-survey-image-choice-option">';
                        
      //   html += '<label style="margin-top:17%; margin-right: 5%;" class="jspsych-survey-image-choice-text" for="'+input_id+'">';

        
      //   html += '<input style="" type="radio" name="'+input_name+'" id="'+input_id+'" value="'+choice.options[j]+'" '+required_attr+'></input>';

      //   html += choice.options[j]+'</label>';
      //   html += '<img style="margin-top:8%; width: 200px" class="jspsych-survey-image-choice-stimulus" src="'+choice.stimuli[j]+'"></img>';
      //   html += '</div>';

      //   //}
      // }

       html += '</div>';
    // }
    
    // add submit button
    // add submit button
    html += '<button id="jspsych-html-slider-response-next" class="jspsych-btn" '+ (trial.require_movement ? "disabled" : "") + '>'+trial.button_label+'</button>';

    // html += '<input style="margin-bottom: 40px;" type="submit" id="'+plugin_id_name+'-next" class="'+plugin_id_name+' jspsych-btn"' + (trial.button_label ? ' value="'+trial.button_label + '"': '') + '></input>';
    // html += '</form>';

    // render
    display_element.innerHTML = html;

    document.querySelector('form').addEventListener('submit', function(event) {
      event.preventDefault();
      // measure response time
      var endTime = performance.now();
      var response_time = endTime - startTime;



      // create object to hold responses
      var question_data = {};
      for(var i=0; i<trial.questions.length; i++){

            var question = trial.questions[question_order[i]];
      var choice = question.choices[question_order[i]];
      var question_id = question_order[i];

      for (var j=0;j<choice.options.length; j++){
        var match = display_element.querySelector('#jspsych-survey-image-choice-'+i);
        var id = "Q" + i;
        if(match.querySelector("input[type=radio]:checked") !== null){
          var val = match.querySelector("input[type=radio]:checked").value;
        } else {
          var val = "";
        }
        var obje = {};
        var name = id;
        if(match.attributes['data-name'].value !== ''){
          name = match.attributes['data-name'].value;
        }
        obje[name] = val;
        Object.assign(question_data, obje);
      }};
      // save data
      var trial_data = {
        rt: response_time,
        response: question_data,
        question_order: question_order
      };
      display_element.innerHTML = '';

      // next trial
     // console.log(trial_data);
      jsPsych.finishTrial(trial_data);
    });

    var startTime = performance.now();
  };
  }
  return plugin;
})();
