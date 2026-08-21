# social_context_online: Running experimental code for socially embedded language production online
Experimental code from the experiments presented in Stark & Abdel Rahman (2026). Lying and truth-telling social interaction: Basic mechanisms. *Cognition* COGNIT_106690

## The experiment
In the experiment, a participant enters the study via a link in their web browser. The participant is informed that they will complete two experimental tasks, a card game and a control memory task. For the card game, they will be connected with another player who, in fact, is simulated via a pre-recorded video and computer-simulated actions. See below for the study flow. A detailed description of the experimental flow can be found in our paper.  

*Abstract*    
Although deception mostly occurs in the spoken or written language, verbal deception––lying–– has received
comparably little attention from both deception and language production research. Here we present three pre-
registered online experiments (total *N* = 118, aged 18–35) using a novel paradigm to investigate lying and truth-
telling in a socially interactive setting. Participants engaged in a picture-naming card game with a simulated task
partner, sometimes choosing to lie strategically by producing the name of a card associated with their current
card. Across experiments, they were slower to initiate lying than truth-telling, as shown by linear mixed-effects
regression models. Interestingly though, response times (RT) and typing durations (analyzed across experiments)
of truth-responses were relatively more affected by the social lying context than lie-responses, as shown by a
comparison to a control task. In Experiments 2 and 3, we additionally manipulated memory load by displaying
the potential lie underneath the current card (Experiment 2) and by comparing semantically related and unre-
lated truths and lies (e.g., skirt-pants vs. skirt-fork; Experiment 3). Here, lying was more strongly affected by task-
associated memory load than truth-telling, but to a similar degree as non-deceptive responses in the control task.
Taken together, while underscoring the robustness of RT-slowing in lying, these results hint at a special role of
the truth and limited specificity for the effects observed in lying. Indicating influences of planning, control, and
monitoring processes, the results can inform and integrate theories of deception and language production. Study-
ing (verbal) lying offers novel perspectives to both research fields.

## Software, background, and acknowledgements 
The experiment is programmed in JavaScript-based framework **jsPsych** ([de Leeuw, 2015](https://doi.org/10.3758/s13428-014-0458-y); [de Leeuw et al., 2023](https://doi.org/10.21105/joss.05351)) and hosted on a **JATOS** server ([Lange et al., 2015](https://doi.org/10.1371/journal.pone.0134073)). The experiment was built using mostly JsPsych version jspsych-6.3.1 and partly jspsych-7.2.1. Code to collect [Prolific](https://www.prolific.com)-IDs and to redirect to Prolific can be enabled.  


Parts of this code (especially the waiting room and the header with the video tiles during the card game) are built upon a previous pilot study by Annika Just, Roger Hauber und Anna K. Kuhlen (Just, A., Kuhlen, A. K., & Abdel Rahman, R. (2022). Social relevance in word production: picture-word interference in an online setting. 12th International Workshop of Language Production [Poster]; https://github.com/roger-hauber/social_context_online).  
The initial idea of the social setup was inspired by [Tufft & Richardson, 2020](https://escholarship.org/uc/item/45q355sm).  
The audio recording was built using Recorder.js by Matt Diamond (2013) ([https://github.com/mattdiamond/recorderjs](https://github.com/mattdiamond/recorderjs)).  
Copy-pasted code or components are highlighted.

## Installation
To make the experiment running, 
1. Set up and open a local JATOS installation: [https://www.jatos.org/Installation.html](https://www.jatos.org/Installation.html)
2. Create a new study on JATOS. This will create a subfolder on your local computer in the folder study_assets_root
   ![Create a new study by clicking on 'New Study' in your local jatos installation](screenshots_readme/creating_jatos_study.png)
   (Create a new study by clicking on 'New Study' in your local jatos installation)
3. Download the folder 'lying_online_experiment' from this repository and copy the entire content into your study_assets_root/your_experiment folder
4. Install JsPsych 6.3.1 and 7.2.1 into the corresponding subfolders ([https://www.jspsych.org/6.3/](https://www.jspsych.org/6.3/)).
5. Upload each component (see below) by clicking on Components -> New and indicating the name of the corresponding html file
    ![Start creating new component](/screenshots_readme/create_component1.png)
    ![Upload component html](/screenshots_readme/create_component2.png)
   Check 'Study flow' below for the order of components
7. This is the intended order of components:
   ![Order of components](/screenshots_readme/component_order.png)
8. Add partner info into study properties as JSON input
   {
     "partner_info": {
       "Marie": [
         28,
         "Biologiestudentin",
         "videos/marie_hi.mp4",
         "audio/marie_audio.m4a"
       ]
   }
   ![Partner info in study properties](/screenshots_readme/partner_info.png)
10. Before being able to run the study, you need to add the task order to the Batch Session Data: Worker & Batch Manager > Batch Session Data, both when you run the study locally and on the server:
    ![Add task order into batch session data](/screenshots_readme/batch_session_data_taskorder.png)
12. Remember to add the necessary additional information (see below)
13. Once you have implemented any necessary changes, you can export the study via the export button and upload it to a Jatos server.

## What needs to be added
Due to privacy concerns and licensing, not all materials can be uploaded but most of them may be sharable upon request. Please contact us if you need access to specific materials or the exported study.      
What needs to be added such that the study can run?  
- Subfolder **audio**: marie_audio.m4a -> this is the partner's audio file in which she is presenting herself within the audio test (name can be changed in component *card_game_audio_test.html*)  
- Subfolder **documents**: consent_form_Kartenspiel-mit-Partner-online.pdf -> replace by your consent form. The name can be changed in component *intro_consent.html*
- jspsych-6.3.1 and jspsych-7.2.1 and libs as described above (jatos installation
- Subfolder **stims**: All experimental stimuli as mentioned in the randomization_semantic.js script. In our experiment, we used stimuli from the IMABASE database ([Bonin et al., 2020](https://doi.org/10.1177/1747021820932822); [https://leadserv.u-bourgogne.fr/~lead/imabase/main.php](https://leadserv.u-bourgogne.fr/~lead/imabase/main.php)), cropped to 300 x 300 pixels on a transparent background. Instruction stimuli as mentioned in the card_game_instructions.html/memory_task_instructions.html components.
- Subfolder **videos**: The partner videos for the waiting room (videos/marie_hi.mp4; component *card_game_wainting_room.html*), the practice task (marie_card_game_practice.mp4; component *card_game_practice.html*), the card game (marie_card_game.mp4; component *card_game.html*) and the goodbye scene (marie_goodbye.mp4; component *card_game_partnergoodbye.html*)

## Study flow
This is the intended order of components:
   ![Order of components](/screenshots_readme/component_order.png)

## Sample
Check out this video to see how the final experiment looks like: [Exemplary video](https://jatos.psychologie.hu-berlin.de/publix/DOsCMsIKxxO) 

## Further information
Further information can be found in our paper: Stark & Abdel Rahman (2026). Lying and truth-telling in social interaction: Basic mechanisms 
and on the corresponding OSF repository: [https://osf.io/jx3yh/overview](https://osf.io/jx3yh/overview)

## Any comments, suggestions, extensions?

... please let me know!

## License
This work was created by Kirsten Stark at the Humboldt-Universität zu Berlin and is subject to the [MIT License](LICENSE).
