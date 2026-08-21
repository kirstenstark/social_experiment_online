/*
jsPsych plugin that records audio clips
Based on a plugin by Guila Bovolenta
Based on Recorder.js by Matt Diamond
*/
/*
License (MIT)
Copyright © 2013 Matt Diamond
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated 
documentation files (the "Software"), to deal in the Software without restriction, including without limitation 
the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and 
to permit persons to whom the Software is furnished to do so, subject to the following conditions:
The above copyright notice and this permission notice shall be included in all copies or substantial portions of 
the Software.
THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO 
THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE 
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF 
CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER 
DEALINGS IN THE SOFTWARE.
*/

jsPsych.plugins["picnaming-voice-record-wav"] = (function () {

  var plugin = {};
  
     jsPsych.pluginAPI.registerPreload('image-button-response','stimulus', 'image');



    // ================ PLUGIN INFO ===========
  
  plugin.info = {
    name: 'picnaming-voice-record-wav',
    description: "",
    parameters: {
	stimulus: {
        type: jsPsych.plugins.parameterType.IMAGE,
        pretty_name: 'Stimulus',
        default: undefined,
        description: 'The image to be displayed'
      },	
      prompt: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Prompt',
        default: '',
        description: 'Any content here will be displayed on screen - can be HTML.'
      },
	  stimulus_duration: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'Stimulus duration',
        default: -1,
        description: 'How long to hide the stimulus.'
      },
      trial_duration: {
        type: jsPsych.plugins.parameterType.INT,
        pretty_name: 'Trial duration',
        default: -1,
        description: 'The duration of recording.'
      },
      stim_num: {
        type: jsPsych.plugins.parameterType.STRING,
        pretty_name: 'Stimulus number',
        default: 'test',
        description: 'Identifier number for trial stimulus'
      }
    }
  }

    
    ///// ============== RUN TRIAL =============== ////
    
  plugin.trial = function(display_element, trial) {
      
    
   // ------ VISUAL FEATURES ------ //
   var new_html = '<img src="'+trial.stimulus+'" id="jspsych-picnaming-voice-record-wav-stimulus"></img>';

    
	
   // show prompt if there is one
   if (trial.prompt !== "") {
      display_element.innerHTML = trial.prompt;
   }
      
	// add prompt
    new_html += trial.prompt;

    // draw
    display_element.innerHTML = new_html;
	  
	 
   // ------ SOUND RECORDER ----- //
        
  
  
      
  var WORKER_PATH = 'scripts/recorder/recorderWorker_kommentiert.js';
	//console.log("New encoder worker created");

  var Recorder = function(source, cfg){ //in Kombination mit Code unten zu lesen (Zeile 305)
    var config = cfg || {};
    var bufferLen = config.bufferLen || 4096;
    var numChannels = config.numChannels || 2; // wenn es numChannels in der "configuration" nicht gibt, ist es defaultmäßig zwei
    this.context = source.context; //this verweist auf Recorder-Objekt, Recorder-Objekt setzt sich selbst einen Wert für Kontext, sample rate wird aus Kontext entnommen (Z. 117), source.context = input.context
    this.node = (this.context.createScriptProcessor || //this method is no longer recommended --> veraltete, nicht mehr unterstützte Technologie in versch. Browsern: https://developer.mozilla.org/en-US/docs/Web/API/BaseAudioContext/createScriptProcessor --> kann bedeuten, dass das Plugin irgendwann nicht mehr geht, man müsste aber vemrutlich viel ändern, um es an die neu geltenden Standards anzupassen, das übersteigt meine Fähigkeiten
                 this.context.createJavaScriptNode).call(this.context,
                 bufferLen, numChannels, numChannels);
      
    var worker = new Worker(config.workerPath || WORKER_PATH); //Worker sind in Browsern implementiert und die können durch JavaScript-Code gestartet werden, Teil der API, der durch Worker unterstützt wird, ist dass man ihnen messages schicken kann.
      
    //console.log("New worker created");
      
    worker.postMessage({
      command: 'init',
      config: {
        sampleRate: this.context.sampleRate, 
        numChannels: numChannels,
		maxRecordTime: config.maxRecordTime
		}
    });
    var recording = false,
      currCallback;

    this.node.onaudioprocess = function(e){ //wenn vom Mik Daten abfallen, dann rufe diese Funktion auf: https://developer.mozilla.org/en-US/docs/Web/API/ScriptProcessorNode/onaudioprocess
      if (!recording) return;
      var buffer = [];
      for (var channel = 0; channel < numChannels; channel++){
          buffer.push(e.inputBuffer.getChannelData(channel));
      }
        
      
      worker.postMessage({
        command: 'record',
        buffer: buffer
      });
    }

    this.configure = function(cfg){
      for (var prop in cfg){
        if (cfg.hasOwnProperty(prop)){
          config[prop] = cfg[prop];
        }
      }
    }

    this.record = function(){
      recording = true;
    }

    this.stop = function(){
      recording = false;
    }

    this.clear = function(){
      worker.postMessage({ command: 'clear' });
    }

    this.getBuffer = function(cb) {
      currCallback = cb || config.callback;
      worker.postMessage({ command: 'getBuffer' }) //mit postMessage kann man Sachen an den Worker schicken, Worker interagiert mit Vordergrundcode durch onMessage
    }

    this.exportWAV = function(type){
      type = type || config.type || 'audio/wav';
      worker.postMessage({
        command: 'exportWAV',
        type: type
      });
    }

    worker.onmessage = function(e){
      var blob = e.data;

	  var fileReader = new FileReader();

	 fileReader.onload = function(){

		//var nameOfFile = encodeURIComponent('Id_' + window.subjectID + '_' + '_'+(trial.object)+('block'+trial.block)+'_'+('000' + trial.stim_num).slice(-3)); //Benennung der Audio-Files kann hier angepasst werde, es wird auf Daten im Trial Array aus dem .html-File zurückgegriffen (stim_num, block...) --> Achtung, wenn Bilder wiederholt werden, dann sollte man die eventuell in versch. Arrays packen und mit der Blocknummer spezifizieren, damit man nicht Gefahr läuft, Files aufgrund des gleichen Namens zu überschreiben 
		var nameOfFile = encodeURIComponent('Id_' + subjectID+'_'+(trial.object)+'_'+('000' + trial.stim_num).slice(-3)); //Benennung der Audio-Files kann hier angepasst werde, es wird auf Daten im Trial Array aus dem .html-File zurückgegriffen (stim_num, block...) --> Achtung, wenn Bilder wiederholt werden, dann sollte man die eventuell in versch. Arrays packen und mit der Blocknummer spezifizieren, damit man nicht Gefahr läuft, Files aufgrund des gleichen Namens zu überschreiben 

		jatos.uploadResultFile(blob, nameOfFile+'.wav'); //direkt in jedem Trial werden die Audio-Files an jatos gesendet


	  };

	  fileReader.readAsArrayBuffer(blob);
    }


    source.connect(this.node);
    this.node.connect(this.context.destination);    //this should not be necessary
  };
      

      
  // --- Recorder functions --- //
      
  function startRecording() {
    recorder && recorder.record();
    //console.log("Start");
  }

  function stopRecording() {
    recorder && recorder.stop();
    //console.log("Stop");
    // create WAV download link using audio data blob
    createDownloadLink();
    recorder.clear();
  }

  function createDownloadLink() {
    recorder && recorder.exportWAV();
  }


      
      
    ////// ------- Execute trial ------ ///////
      
      

    // Create new recorder object
    var recorder;
    recorder = new Recorder(window.input, { //input ist ein "MediaStreamAudioSourceNode", siehe hier: https://developer.mozilla.org/en-US/docs/Web/API/MediaStreamAudioSourceNode, enthält Context Properties, das wiederum enthält Sample Rate
            numChannels: 1,
			maxRecordTime : trial.trial_duration
                 });
    //console.log('Recorder initialised.');


    // Start recording
    $("img").ready(startRecording);

    // Stop recording 
   setTimeout(stopRecording,trial.trial_duration); 
   //ACHTUNG: eventuell mit jitter versehen, weil "setTimeout" nur nacheinander verschiedene Funktionen aufruft
   //hinter stopRecording steckt der Aufruf wieder anderer Funktionen, es gibt keine Garantie, dass diese Sachen wirklich immediate ausgeführt werden
	// vermutlich werden dann die Informationen so in das .wav-File gesteckt, dass bspw. das letzte Sample, was gerade noch in die festgelegte Aufnahmedauer passt, hineingenommen wird, was dann zu einer etwas kürzeren Aufnahme als 3000ms führen kann, weil das nächste Sample dann schon zu einer längeren Aufnahme führen würde
   //als Resultat sind die Audio-Files mitunter nicht genau so lang wie der Trial --> bislang waren sie bei mir aber dann innerhalb einer VP und auch über versch. Browser hinweg trotzdem gleich lang
   //--> das hat mich nicht gestört, weil davon auszugehen ist, dass die Datenpäckchen alle nacheinander ins wav-File geschoben werden und etwaige Dateilängenschwankungen am Ende der Hardware oder dem Browser zuzurechnen,
//   aber eben am Ende der Aufnahme entstehen 
   // ich versuche noch, es hinzubekommen, dass die Aufnahmedauer auch der tatsächlichen trial-Dauer entspricht, aber weiß nicht, ob das gelingen wird
   
   //alternativ kann das stopRecording auch in seinem Timing angepasst werden
      //setTimeout(stopRecording,trial.trial_duration-100); 

   
 

    // data saving
    var trial_data = {
	"stimulus": trial.stimulus,
      trial_duration: trial.trial_duration
    };

 //hide image if timing is set //stellt sicher, dass das Bild nach 2000ms verschwindet
    if (trial.stimulus_duration > 0) {
    jsPsych.pluginAPI.setTimeout(function() {
        display_element.querySelector('#jspsych-picnaming-voice-record-wav-stimulus').style.visibility = 'hidden';
      }, trial.stimulus_duration);
    }    

	
    // end trial if time limit is set
    if (trial.trial_duration > 0) {
      jsPsych.pluginAPI.setTimeout(function() {
        jsPsych.finishTrial(trial_data);
      }, trial.trial_duration);
    }

  };
  return plugin;
})();
