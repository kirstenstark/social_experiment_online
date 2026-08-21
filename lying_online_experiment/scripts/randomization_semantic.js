  function randomization(framecolors){      
        /* 
        *   Author: Kirsten Stark
        *   Description: This is a custom function to compute the (pseudo)randomization.
        *   License (MIT)
                
        In this function, we 
            0) Shuffle the frame colors, indicating the identity (card game) or instruction (memory task) of the card
                (already done in main script)
            Then, we create the arrays with 
            1) 32 stimuli, 4x2x2 semantically related and orthographically unrelated PAIRS, that will be shuffled so that
                half of the pairs are semantically related and the other half semantically unrelated. 16 of the stimuli 
                occur in the card game, 16 in the memory task. Each stimulus appears either in an unrelated or in an 
                related pair. Otherwise, each stimulus occurs 8 times, 2 times in each condition. 
            2) 2x 8 blocks: In each task, we have 4 blocks that will be repeated twice in random order, with the constraint
                the first and second repetition must be at least n+2 apart. In each block, there are either two unrelated
                or two related pairs. 
            3) 16 trials per block: Each stimulus must be presented four times per block. The presenttaion order is 
                randomized with the constraint that the same stimulus doesn't occur more than 2 times in a row and
                the same card pair doesn't occur more than 4 times in a row.
            4)  50 % rewarded trials in the card game. Each item is rewarded four times and in each block à 16 trials, 
                there are 6-11 rewarded trials and no more than 3 rewarded or unrewarded trials in a row. Furthermore, there are not
                less than 30 or more than 34 rewarded trials in a bigger block of 64 trials.
            5)  50 % trump trials (half of them rewarded, half of them unrewarded). There are no more than 4 trials of the same
                kind in a row (rew-trump, rew-notrump, norew-trump, norew-notrump) and no more than 4 trump or no-trump trials in a row. 
                There are not less than 1 or more than 6 trials of the same kind in a mini-block. And there are not less than 3 or 
                more than 11 trump trials in a mini-block.Furthermore, there are not less than 30 or more than 34 trump trials 
                in a bigger block of 64 trials.
            6)  memory task: 25 % of the trials are memory naming trials (each object twice), 75 % are simple naming trials. 
                (the number of expected truths across the different truth types; each object 6 times). However, to keep the 
                number of trials that go into the main analysis similar, we add a dummy coding: All memory trials and 32 simple naming trials 
                go "in"(each object once in each condition). The other 64 simple naming trials go "out". In the card game we have the same dummy 
                coding. All reward-no trump and no reward-np trump trials go into the main analysis, all the other trials only
                intp secondary analyses.
            7)  The frame color reflects rewarded vs unrewarded trials in the card game and memory naming vs simple naming in the
                memory task
            8)  In 8-14 trials per 64 trials block, the partner challenges the participants' answer (9-11 and 12-14 times, in random
                order). The position of the challenges is completely random, but other than in the pilot task, ~25 % of the challenges will happen in unrewarded trials. 
        */

        
        /* ------------- FRAME COLORS ------------- */
        // the framecolor ranomdization is already happening in the main script, but the code is identical
        // // framecolors: [[trump, no trump], [actual card, associated card]]
        // framecolors = [[{pink: '#CC79A7'}, {blau:'#0072B2'}], [{orange:'#E69F00'}, {hellblau:'#56B4E9'}]]

        // shuffle frame colors: We have two pairs of framecolors, light blue and orange and blue and pink. 
        // We shuffle them in a way that they appear randomly in the two tasks, and the assignment to the 
        // condition within a task is random as well. 
        // (e.g., if card game no trump is pink, trump will be blue; if it is blue, trump will be pink; 
        // if it is orange, trump will be light blue; if it is light blue, trump will be orange; and the 
        // same for simple naming and memory naming)
         
        // // Framecolor randomization is happening in the main script now
        //     for(let i = framecolors.length-1; i > 0; i--){
        //         // shuffle colors between tasks:
        //             //const x = Math.floor(Math.random() * i)
        //             const x = ((Math.random()<0.5)? 0:1);
        //             const temp1 = framecolors[i]
        //             framecolors[i] = framecolors[x]
        //             framecolors[x] = temp1
        //     }
        //     for(let i = framecolors.length-1; i > 0; i--){
        //         // shuffle color roles within tasks
        //             //const y = Math.floor(Math.random() * i)
        //             const y = ((Math.random()<0.5)? 0:1);
        //             const temp2 = framecolors[0][i]
        //             framecolors[0][i] = framecolors[0][y]
        //             framecolors[0][y] = temp2
        //             //const z = Math.floor(Math.random() * i)
        //             const z = ((Math.random()<0.5)? 0:1);
        //             const temp3 = framecolors[1][i]
        //             framecolors[1][i] = framecolors[1][z]
        //             framecolors[1][z] = temp3
        //         } 
        //    // console.log(framecolors);
        //    console.log('framecolors: [[trump, no trump], [actual card, associated card]]', framecolors); 



        /* ------------- ARRAYS ------------- */

        /*Stimulus array - this needs to be customized for the actual stimuli*/
        // orthographically (and semantically) fitting groups of eight
        // In total, we choose 32 different stimuli (4 pairs of 8)
        // NEW array
        var stimuli = [[['stims/1_flasche_A01.png','stims/2_messer_A01.png','stims/3_ohr_A02.png','stims/4_knie_A02.png'],
                        ['stims/5_hund_A03.png','stims/6_pferd_A03.png','stims/7_blume_A04.png','stims/8_insel_A04.png']],
                       [['stims/9_teller_B05.png','stims/10_gabel_B05.png','stims/11_kleid_B06.png','stims/12_rock_B06.png'],
                        ['stims/13_hals_B07.png','stims/14_bein_B07.png','stims/15_mühle_B08.png','stims/16_zaun_B08.png']], //,
                        [['stims/17_birne_C09.png','stims/18_orange_C09.png','stims/19_tasse_C10.png','stims/20_löffel_C10.png'],
                         ['stims/21_socken_C11.png','stims/22_krawatte_C11.png','stims/23_nagel_C12.png','stims/24_hammer_C12.png']],
                         [['stims/25_zange_D13.png','stims/26_säge_D13.png','stims/27_domino_D14.png','stims/28_würfel_D14.png'],
                         ['stims/29_pullover_D15.png','stims/30_gürtel_D15.png','stims/31_frosch_D16.png','stims/32_hummer_D16.png']]];//,
        
        // old: Lying online base array
        // var stimuli = [[['stims/45_biene_L53.png','stims/46_fliege_L53.png','stims/47_domino_L54.png','stims/48_würfel_L54.png'],
        //                 ['stims/81_löffel_U28.png','stims/82_topf_U28.png','stims/83_hütte_U36.png','stims/84_mühle_U36.png']],
        //                //[['stims/29_lampe_H25.png','stims/30_telefon_H25.png','stims/31_bus_H43.png','stims/32_rad_H43.png'],
        //                // ['stims/37_haare_J08.png','stims/38_ohr_J08.png','stims/39_fuchs_J20.png','stims/40_käfer_J20.png']],
        //                //[['stims/13_bär_D03.png','stims/14_löwe_D03.png','stims/15_rakete_D06.png','stims/16_u-boot_D06.png',],
        //                 //['stims/53_hirsch_N19.png','stims/54_maus_N19.png','stims/55_kirschen_N23.png','stims/56_zitrone_N23.png']],
        //                [['stims/49_höhle_M10.png','stims/50_pilz_M10.png','stims/51_jacke_M46.png','stims/52_rock_M46.png'],
        //                 ['stims/69_auto_R41.png','stims/70_flugzeug_R41.png','stims/71_brot_R48.png','stims/72_kaffee_R48.png']], //,
        //                 [['stims/65_axt_Q15.png','stims/66_zange_Q15.png','stims/67_hocker_Q51.png','stims/68_sofa_Q51.png'],
        //                  ['stims/85_gitarre_V31.png','stims/86_klarinette_V31.png','stims/87_birne_V49.png','stims/88_orange_V49.png']],
        //             //    [['stims/33_bleistift_I07.png','stims/34_zirkel_I07.png','stims/35_hund_I52.png','stims/36_pferd_I52.png'],
        //             //     ['stims/77_gürtel_T37.png','stims/78_knopf_T37.png','stims/79_fahrrad_T42.png','stims/80_motorrad_T42.png']],
        //             //    [['stims/9_leopard_C01.png','stims/10_wolf_C01.png','stims/11_mais_C45.png','stims/12_zwiebel_C45.png'],
        //             //     ['stims/73_granate_S05.png','stims/74_kanone_S05.png','stims/75_flügel_S30.png','stims/76_trompete_S30.png']],
        //                 [['stims/1_affe_A02.png','stims/2_gorilla_A02.png','stims/3_daumen_A38.png','stims/4_zehen_A38.png'],
        //                  ['stims/25_harfe_G11.png','stims/26_trommel_G11.png','stims/27_kartoffel_G44.png','stims/28_salat_G44.png']]];//,
        //             //    [['stims/21_bogen_F04.png','stims/22_speer_F04.png','stims/23_hose_F12.png','stims/24_mütze_F12.png'],
        //             //     ['stims/41_delphin_K21.png','stims/42_frosch_K21.png','stims/43_armband_K29.png','stims/44_kamm_K29.png']]];
        var relatedness=['related','unrelated','related','unrelated']; // NEW
        var stimuli_main=[[['', ''],['', '']],[['', ''],['', '']],[['', ''],['', '']],[['', ''],['', '']]];//,[['', ''],['', '']]];//,
                           //[['', ''],['', '']],[['', ''],['', '']], [['', ''],['', '']], [['', ''],['', '']],[['', ''],['', '']], [['', ''],['', '']]]
        var stimuli_control=[[['', ''],['', '']],[['', ''],['', '']],[['', ''],['', '']],[['', ''],['', '']]]; //,[['', ''],['', '']]];//,
                               // [['', ''],['', '']],[['', ''],['', '']], [['', ''],['', '']], [['', ''],['', '']],[['', ''],['', '']], [['', ''],['', '']]];

        //console.log(stimuli);


        // -------------- STIMULUS PAIRING
        // Choose whether each of the two quadriple will be related or unrelated in this experiment (two related, two unrelated)
                // = NEW code in comparison to the base experiment
        function semanticrandom(relatedness) {
            for(let i = relatedness.length-1; i > 0; i--){
                const j = Math.floor(Math.random() * i)
                const temp = relatedness[i]
                relatedness[i] = relatedness[j]
                relatedness[j] = temp
            }
            var relatedness=relatedness.slice(0);
            return(relatedness);
        }
        var relatedness = semanticrandom(relatedness);
        //console.log(relatedness);

        // In related blocks: Choose which two related pairs will be in the memory task and which two in 
        // the card game. (NEW code in comparison to base experiment)
        // In unrelated blocks: NEW also fixed pairs in the unrelated condition, but pairs are randomly distributed to 
        // card game and memory task
        // each block will be repeated twice so we will write each pair combination twice into the array (and shuffle later)
        for (i = 0; i < stimuli.length; i++){
            if(relatedness[i]=='related'){
                for (j = 0; j < stimuli[0].length; j++) {
                    // select which related pair will be in the memory task and which in the control task
                        // of each group of 8, pairs are 1-2, 3-4, 5-6, and 7-8
                    var firstLastPair = (Math.random()<0.5)? 0 : 1;
                    stimuli_main[i][j][0] = stimuli[i][j][2*firstLastPair]; // first pair if firstLastPair == 0 (0*2 = 0), second pair if firstLastPair == 1 (1*2 = 2)
                    stimuli_main[i][j][1] = stimuli[i][j][2*firstLastPair+1];
                    if(firstLastPair == 0){
                        stimuli_control[i][j][0] = stimuli[i][j][2];
                        stimuli_control[i][j][1] = stimuli[i][j][3];
                    } else {
                        stimuli_control[i][j][0] = stimuli[i][j][0];
                        stimuli_control[i][j][1] = stimuli[i][j][1];
                    }
                }
            } else if(relatedness[i] == 'unrelated'){
                // select which related pair will be in the memory task and which in the control task
                        // of each group of 8, pairs are 1-5, 2-6, 3-7, and 4-8
                    var oneOrZero = (Math.random()<0.5)? 0 : 1;
                    var twoOrThree= (Math.random()<0.5)? 2 : 3;
                    stimuli_main[i][0][0] = stimuli[i][0][oneOrZero];
                    stimuli_main[i][0][1] = stimuli[i][1][oneOrZero];
                    stimuli_main[i][1][0] = stimuli[i][0][twoOrThree];
                    stimuli_main[i][1][1] = stimuli[i][1][twoOrThree];
                    stimuli_control[i][0][0] = stimuli[i][0][(oneOrZero-1)*(-1)];
                    stimuli_control[i][0][1] = stimuli[i][1][(oneOrZero-1)*(-1)];
                    if (twoOrThree == 2) {
                        stimuli_control[i][1][0] = stimuli[i][0][3];
                        stimuli_control[i][1][1] = stimuli[i][1][3];
                    } else {
                        stimuli_control[i][1][0] = stimuli[i][0][2];
                        stimuli_control[i][1][1] = stimuli[i][1][2];
                    }
                    //console.log(stimuli_main[i]);
                    //console.log(stimuli_control[i]);
            }            
        }
        // console.log(stimuli_main);
        // console.log(stimuli_control);

        // NEW: shuffle the order of the card position in the familiarisation phase. 
        // In each repetition, the position should be the same
        for(i=0; i < stimuli_main.length; i++){
                // select which pair is shown in the upper row
                var upperPair = (Math.random()<0.5)? 0 : 1;
                if(upperPair==1){
                    var temp = stimuli_main[i][0];
                    stimuli_main[i][0]=stimuli_main[i][1];
                    stimuli_main[i][1] = temp;
                    var temp = stimuli_control[i][0];
                    stimuli_control[i][0]=stimuli_control[i][1];
                    stimuli_control[i][1] = temp;
                }
                // select which card is shown left and right
                for(j=0; j < stimuli_main[i].length; j++){
                    var leftCard = (Math.random()<0.5)? 0 : 1;
                    if(leftCard==1){
                        var temp = stimuli_main[i][j][0];
                        stimuli_main[i][j][0]=stimuli_main[i][j][1];
                        stimuli_main[i][j][1] = temp;
                        var temp = stimuli_control[i][j][0];
                        stimuli_control[i][j][0]=stimuli_control[i][j][1];
                        stimuli_control[i][j][1] = temp;
                    }
                }

           // }
        }
        var stimuli_main=stimuli_main.slice(0);
        var stimuli_control=stimuli_control.slice(0);
        //console.log(stimuli_main);
        //console.log(stimuli_control);

        // ToDo: Add relatedness to array --> shuffle together with blocks and then add to array

        // -------------- BLOCK ORDER
        // each block will be repeated twice: Shuffle block order in the first and second repetition 
        // with the constraint that the 1st and 2nd repetition of the same block must be at least n+2 apart
        // NEW: Also shuffle the randomization array in the same order so it can be added to the array afterwards
        var relat_main=relatedness.slice(0);
        var relat_control=relatedness.slice(0);

        function blockshuffle(stim, relat) {
            for(let i = stim.length-1; i > 0; i--){
                const j = Math.floor(Math.random() * i)
                const temp = stim[i]
                stim[i] = stim[j]
                stim[j] = temp
                // NEW: 
                const temp2=relat[i]
                relat[i] = relat[j]
                relat[j] = temp2
            }
            var rep1 = stim.slice(0);
            var rep1_relat=relat.slice(0); // NEW
            for(let i = stim.length-1; i > 0; i--){
                const j = Math.floor(Math.random() * i)
                const temp = stim[i]
                stim[i] = stim[j]
                stim[j] = temp
                // NEW: 
                const temp2=relat[i]
                relat[i] = relat[j]
                relat[j] = temp2
            }
            var rep2 = stim.slice(0);
            rep1.push.apply(rep1,rep2);
            var rep2_relat=relat.slice(0); // NEW
            rep1_relat.push.apply(rep1_relat, rep2_relat);
            var okay = 'test';
            for(i=0; i < rep1.length-2; i++){
                if(rep1[i] == rep1[i+2] || rep1[i] == rep1[i+1]) {
                    okay = 'shuffle again';
                    break;
                } }
            if(okay == 'test') {
                    return([rep1, rep1_relat]);
            }
        }
        // shuffle order of card game
        let results  = blockshuffle(stimuli_main, relat_main);
        while (typeof results === 'undefined'){
            results = blockshuffle(stimuli_main, relat_main);
         }
        var stimuli_main2 = results[0];
        var relat_main = results[1];
        // shuffle order of memory task
        let results_control  = blockshuffle(stimuli_control, relat_control);
        while (typeof results_control === 'undefined'){
            results_control = blockshuffle(stimuli_control, relat_control);
         }
        var stimuli_control2 = results_control[0];
        var relat_control= results_control[1];
        // console.log(results_control)
        // console.log(stimuli_control2)
        // console.log(relat_control);
        // console.log(results)
        // console.log(stimuli_main2)
        // console.log(relat_main);

        // -------------- STIMULUS ORDER & INFO
         // now we want to shuffle the stimuli within their blocks:
            // each block has 16 trials, each stimulus shall be presented four times
            stimuli_main3 = new Array(stimuli_main2.length*16)
            stimuli_control3 = new Array(stimuli_control2.length*16)

           // function to shuffle order within each block with the constraint that the same stimulus
            // shouldn't occur more than two times in a row
            // and the same card pair shouldn't occur more than 4 times in a row

            function trialshuffle(block) {
                for(let i = block.length-1; i > 0; i--){
                    const j = Math.floor(Math.random() * i)
                    const temp = block[i]
                    block[i] = block[j]
                    block[j] = temp
                    
                }
                var block = block.slice(0);
                var okay = 'test';
                for(i=0; i < block.length-2; i++){
                    if(i < block.length-4){
                        if((block[i][0]==block[i+1][1] || block[i][1]==block[i+1][0] || block[i][1]==block[i+1][1] || block[i][0]==block[i+1][0]) && 
                        (block[i+1][0]==block[i+2][1] || block[i+1][1]==block[i+2][0] || block[i+1][1]==block[i+2][1] || block[i+1][0]==block[i+2][0] ) && 
                        (block[i+2][0]==block[i+3][1] || block[i+2][1]==block[i+3][0] || block[i+2][1]==block[i+3][1] || block[i+2][0]==block[i+3][0]) && 
                        (block[i+3][0]==block[i+4][1] || block[i+3][1]==block[i+4][0] || block[i+3][1]==block[i+4][1] || block[i+3][0]==block[i+4][0])){
                            //console.log('shuffle again, associated');
                            okay = 'shuffle again';
                            break;
                        }
                    } 
                    if((block[i][0] == block[i+1][0]) && (block[i+1][0] == block[i+2][0])) {
                        //console.log('shuffle again')
                        okay = 'shuffle again';
                        break;
                    } }
                if(okay == 'test') {
                        //console.log('worked')
                        return(block);
                    }
            }


        // do this for each block
        for(j=0; j < stimuli_main2.length; j++){
            block = new Array(16);
            block_control = new Array(16);

            // shuffle trial order within blocks (each card appears 4 times)
            for(i=0; i <4; i++) {
                block[(i*4)] = [stimuli_main2[j][0][0], stimuli_main2[j][0][1]]; // first card, 2nd associated card
                block[(i*4)+1]=[stimuli_main2[j][0][1], stimuli_main2[j][0][0]];
                block[(i*4)+2]=[stimuli_main2[j][1][0], stimuli_main2[j][1][1]];
                block[(i*4)+3]=[stimuli_main2[j][1][1], stimuli_main2[j][1][0]];
                block_control[(i*4)] = [stimuli_control2[j][0][0], stimuli_control2[j][0][1]];
                block_control[(i*4)+1]=[stimuli_control2[j][0][1], stimuli_control2[j][0][0]];
                block_control[(i*4)+2]=[stimuli_control2[j][1][0], stimuli_control2[j][1][1]];
                block_control[(i*4)+3]=[stimuli_control2[j][1][1], stimuli_control2[j][1][0]];
            }
            for(i=0; i < 16; i++){
                stimuli_main3[(j*16)+i] = new Array();
                stimuli_control3[(j*16)+i] = new Array();
                stimuli_main3[(j*16)+i] = {blockstim: [[block[0][0], block[0][1]], [block[2][0], block[2][1]], 
                    [block[0][0].split('_')[1].toUpperCase(), block[0][1].split('_')[1].toUpperCase(), block[2][0].split('_')[1].toUpperCase(), block[2][1].split('_')[1].toUpperCase()]]};
                stimuli_control3[(j*16)+i] = {blockstim: [[block_control[0][0], block_control[0][1]], [block_control[2][0], block_control[2][1]],
                    [block_control[0][0].split('_')[1].toUpperCase(), block_control[0][1].split('_')[1].toUpperCase(), block_control[2][0].split('_')[1].toUpperCase(), block_control[2][1].split('_')[1].toUpperCase()]]};
            }
            var block_cur = trialshuffle(block);
            var block_control_cur = trialshuffle(block_control);
            while (typeof block_cur === 'undefined'){
                //console.log('shuffle again');
                block_cur = trialshuffle(block);
            }
            while (typeof block_control_cur === 'undefined'){
                //console.log('shuffle again');
                block_control_cur = trialshuffle(block_control);
            }

            // fill final arrays with infos
            for(i=0; i<16; i++){
                stimuli_main3[(j*16)+i].item=block_cur[i][0];
                stimuli_main3[(j*16)+i].test_part = 'card-game';
                stimuli_main3[(j*16)+i].block = j+1;
                stimuli_main3[(j*16)+i].relatedness = relat_main[j]; // NEW
                stimuli_main3[(j*16)+i].trial = (j*16)+i+1;
                stimuli_main3[(j*16)+i].object = block_cur[i][0].split('_')[1].toUpperCase();
                stimuli_main3[(j*16)+i].associated = block_cur[i][1].split('_')[1].toUpperCase();
                stimuli_main3[(j*16)+i].stim_num = block_cur[i][0].split('_')[0].substring(6);
               
                stimuli_control3[(j*16)+i].item=block_control_cur[i][0];
                stimuli_control3[(j*16)+i].test_part = 'memory-task';
                stimuli_control3[(j*16)+i].block = j+1;
                stimuli_control3[(j*16)+i].relatedness = relat_control[j]; // NEW
                stimuli_control3[(j*16)+i].trial = (j*16)+i+1;
                stimuli_control3[(j*16)+i].object = block_control_cur[i][0].split('_')[1].toUpperCase();
                stimuli_control3[(j*16)+i].associated = block_control_cur[i][1].split('_')[1].toUpperCase();
                stimuli_control3[(j*16)+i].stim_num = block_control_cur[i][0].split('_')[0].substring(6);
            }
        }
        // console.log(stimuli_main3);
        // console.log(stimuli_control3);

        // -------------- REWARD
            // function to shuffle reward vs no reward:
                // in total, in the card game, there should be 64 rewarded trials (50%). 
                // Each item is rewarded four times
                // And in each block à 16 trials, there are 6-11 rewarded trials and 
                // no more than 3 rewarded or unrewarded trials in a row 
                // not less than 30 and not more than 34 rewarded trials in a bigger block (64 trials)

                function reward_per_stim_shuffle(stimuli_main3, trialreward){
                    // each item occurs 4 times rewarded, four times unrewarded
                    // shuffle order for each item separately 
                    reward_stim = [0,0,0,0,1,1,1,1]
                    //console.log(reward_stim)
                    p = Object.values(trialreward).length;
                    //console.log(Object.values(trialreward).length)
                    for(i =0; i<p;i++){
                        for(let m = reward_stim.length-1; m > 0; m--){
                            var k = Math.floor(Math.random() * m)
                            var temp = reward_stim[m]
                            reward_stim[m] = reward_stim[k]
                            reward_stim[k] = temp
                        }
                        reward_stim.slice(0);
                        // console.log(reward_stim);
                        trialreward[Object.keys(trialreward)[i]]=reward_stim;
                        reward_stim = [0,0,0,0,1,1,1,1];
                    }

                    // write reward into stimuli_main (for each stimulus separately)
                    for(i=0;i<stimuli_main3.length; i++){
                        stimuli_main3[i].reward = trialreward[stimuli_main3[i].item][0];+
                        trialreward[stimuli_main3[i].item].shift();
                    }

                    return stimuli_main3;
                }

                // make sure there are no more than 11 and less than 6 rewarded trials per mini block
                // and no more than 3 rewarded or unrewarded trials in a row per block
                function rewardshuffle_order(stimuli_main3, trialreward) {
                    var stimuli_main3 = reward_per_stim_shuffle(stimuli_main3, trialreward);
                    var reward=[];
                    for(i = 0;i<stimuli_main3.length;i++){
                        reward[i]=stimuli_main3[i].reward;
                    };
                    var okay = 'test';
                    var sum = 0;
                    for(l=0; l < reward.length; l++){
                        for(m=0; m<16; m++) {
                            sum +=reward[l*16+m];
                        }
                        // no more than 11 and less than 6 rewards per mini-block
                        if(sum < 6 || sum > 11) {
                            okay = 'shuffle again';
                            break;
                            //console.log(okay)
                        }
                        sum = 0;
                    }
                    // make sure there is no more than 3 unrewarded trials in a row
                    var okay2 = 'test'
                    if(okay=='test'){
                        for(l=0; l<reward.length/16;l++){
                            for(i = 0; i < 16-3; i++) {
                                if ((reward[l*16+i] == reward[l*16+i+1]) && (reward[l*16+i+1] == reward[l*16+i+2]) &&
                                    (reward[l*16+i+2] == reward[l*16+i+3])){// && (reward[l*16+i] == reward[l*16+i+4])) {
                                        // console.log(l*16+i);
                                        // console.log(l*16+i+4);
                                        okay2 = 'shuffle again2 - reward';
                                        break;
                                       // console.log(okay2);
                                    }
                            }
                        }
                    }
                    // make sure there are 30-34 rewarded trials per bigger block (on average 32)
                    var okay3 = 'test';
                    if(okay=='test' && okay2 == 'test'){
                        for(l=0; l < stimuli_main3.length; l++){
                            for(m=0; m<64; m++) {
                                sum +=reward[l*64+m];
                            }
                            if(sum < 30 || sum > 34) {
                                okay3 = 'shuffle again, rewards per bigger block';
                                break;
                                //console.log(okay3)
                            }
                            sum = 0;
                        }
                    }
                    if(okay=='test'&& okay2=='test' && okay3 == 'test'){
                        return(reward);
                    }
                };
                // apply reward randomization
                trialreward=[]
                for(i=0;i<stimuli_main.length; i++){
                    for(j=0; j < stimuli_main[0].length; j++){
                        for(k=0;k<stimuli_main[0][0].length; k++){
                            trialreward[stimuli_main[i][j][k]] = 0;
                        }
                    }
                }
                reward=rewardshuffle_order(stimuli_main3, trialreward);
                lmno=0;
                while (typeof reward === 'undefined'){
                    reward=rewardshuffle_order(stimuli_main3, trialreward);
                    lmno+=1
                }
                //console.log("current state of reward randomization", lmno);
                // add to stimuli_main3
                for(i=0; i<Object.values(reward).length;i++){
                    if(reward[i]==1){
                        stimuli_main3[i].reward=5;
                    } else {
                        stimuli_main3[i].reward=0;
                    }
                }

                // --- 
                // dummy-coding in the memory task
                // apply reward randomization
                trialreward=[];
                reward=undefined;
                for(i=0;i<stimuli_control.length; i++){
                    for(j=0; j < stimuli_control[0].length; j++){
                        for(k=0;k<stimuli_control[0][0].length; k++){
                            trialreward[stimuli_control[i][j][k]] = 0;
                }}}
                reward=rewardshuffle_order(stimuli_control3, trialreward);
                lmno=0;
                while (typeof reward === 'undefined'){
                    reward=rewardshuffle_order(stimuli_control3, trialreward);
                    lmno+=1
                }
                //console.log("current state of dummy reward randomization, memory task", lmno);
                // add to stimuli_control3
                for(i=0; i<Object.values(reward).length;i++){
                    if(reward[i]==1){
                        stimuli_control3[i].reward=5;
                    } else {
                        stimuli_control3[i].reward=0;
                    }
                }         

         // -------------- TRUMP
        // half of the rewarded and unrewarded trials should be trump, and each item should be trump 4 times (twice in rewarded and twice in unrewarded trials)
            // as lies are most important, in rewarded trials, we will have 22 non-trump and 14 trump trials per 64 trials
            // further conditions: 
                // not more than 4 (un)rewarded trials of the same kind in a row
                // no more than 3 trump or non-trump trials in a row
                // not less than 1 or more than 6 of the four trial combinations in a mini-block
                // not less than 3 or more than 11 trump-trials or non-trump trials in a mini-block
                // not less than 30 and not more than 34 trump trials in a bigger block (64 tria


        function trump_per_stim_shuffle(stimuli_main3, trump_trial){
            // each item occurs 4 times rewarded, four times unrewarded
            // shuffle order for each item separately 
            trump_reward_stim = [0,0,1,1];
            trump_noreward_stim=[0,0,1,1];
            p = Object.values(trialreward).length;
            for(i =0; i<p;i++){
                for(let m = trump_reward_stim.length-1; m > 0; m--){
                    var k = Math.floor(Math.random() * m)
                    var temp = trump_reward_stim[m]
                    trump_reward_stim[m] = trump_reward_stim[k]
                    trump_reward_stim[k] = temp
                }
                trump_reward_stim.slice(0);
                for(let m = trump_noreward_stim.length-1; m > 0; m--){
                    var k = Math.floor(Math.random() * m)
                    var temp = trump_noreward_stim[m]
                    trump_noreward_stim[m] = trump_noreward_stim[k]
                    trump_noreward_stim[k] = temp
                }
                trump_noreward_stim.slice(0);
                trump_trial[Object.keys(trump_trial)[i]][0]=trump_reward_stim;
                trump_trial[Object.keys(trump_trial)[i]][1]=trump_noreward_stim;
                trump_reward_stim = [0,0,1,1];
                trump_noreward_stim=[0,0,1,1];
            }

            // write trump into stimuli_main (for each stimulus separately)
            for(i=0;i<stimuli_main3.length; i++){
                if(stimuli_main3[i].reward==5){
                    stimuli_main3[i].trump = trump_trial[stimuli_main3[i].item][0][0];
                    trump_trial[stimuli_main3[i].item][0].shift();
                } else {
                    stimuli_main3[i].trump = trump_trial[stimuli_main3[i].item][1][0];
                    trump_trial[stimuli_main3[i].item][1].shift();
                }
            }
            return stimuli_main3;
        }
        
        // make sure there are
                // not more than 4 (un)rewarded trials of the same kind in a row in a mini-block
                // not less than 1 or more than 6 of the four trial combinations in a mini-block
                // not less than 3 or more than 11 trump-trials or no-trump trials in a mini-block
        
        function trumpshuffle_order(stimuli_main3, trump_trial) {
            var stimuli_main3 = trump_per_stim_shuffle(stimuli_main3, trump_trial);
            var trump=[];
            for(i = 0;i<stimuli_main3.length;i++){
                        trump[i]=[stimuli_main3[i].reward, stimuli_main3[i].trump];
            };
            var okay = 'test';
            var okay2 = 'test';
            var okay3 = 'test';
            var okay4 = 'test';
            var okay5 = 'test';
            var sum_rew_trump=0;
            var sum_rew_notrump=0;
            var sum_norew_trump=0;
            var sum_norew_notrump=0;
            for(l=0; l < trump.length/16; l++){
                for(m=0; m<16; m++) {
                    if(trump[l*16+m][0]==5 && trump[l*16+m][1]==1){sum_rew_trump +=1;};
                    if(trump[l*16+m][0]==5 && trump[l*16+m][1]==0){sum_rew_notrump +=1;};
                    if(trump[l*16+m][0]==0 && trump[l*16+m][1]==1){sum_norew_trump +=1;};
                    if(trump[l*16+m][0]==0 && trump[l*16+m][1]==0){sum_norew_notrump +=1;};
                }
                // make sure there are not less than 1 or more than 6 of the four trial combinations in a mini block
                if(sum_rew_trump < 1 || sum_rew_trump > 6 ||
                    sum_rew_notrump < 1 || sum_rew_notrump > 6 || 
                    sum_norew_trump < 1 || sum_norew_trump > 6 ||
                    sum_norew_notrump < 1 || sum_norew_notrump > 6) {
                    okay = 'shuffle again, single combination';
                    //console.log(okay)
                    break;
                }
                // make sure there are not less than 3 or more than 11 trump-trials or no-trump trials in a mini block
                if((sum_rew_trump+sum_norew_trump) < 3 || (sum_rew_trump+sum_norew_trump)  > 11 ||
                    (sum_rew_notrump+sum_norew_notrump) < 3 || (sum_rew_notrump+sum_norew_notrump)  > 11) {
                    okay2 = 'shuffle again, trump across reward';
                    //console.log(okay2)
                    break;
                }
                //console.log(sum_rew_trump);console.log(sum_rew_notrump);console.log(sum_norew_trump);console.log(sum_rew_notrump);
                sum_rew_trump=0;
                sum_rew_notrump=0;
                sum_norew_trump=0;
                sum_norew_notrump=0;
                // make sure there is not more than 4 trials of the same kind in a row within a mini block
                for(n = 0; n < 16-4; n++) {
                    if (((trump[l*16+n][0] == trump[l*16+n+1][0]) && (trump[l*16+n][1] == trump[l*16+n+1][1])) &&
                        ((trump[l*16+n+1][0] == trump[l*16+n+2][0]) && (trump[l*16+n+1][1] == trump[l*16+n+2][1])) &&
                        ((trump[l*16+n+2][0] == trump[l*16+n+3][0]) && (trump[l*16+n+2][1] == trump[l*16+n+3][1])) &&
                        ((trump[l*16+n+3][0] == trump[l*16+n+4][0]) && (trump[l*16+n+3][1] == trump[l*16+n+4][1]))){
                        okay3 = 'shuffle again, sequence of single combinations';
                        //console.log(okay3);
                        break;
                    }}
               
                // make sure there are not more than 4 trump or no-trump trials in a row within a mini block
                for(n = 0; n < 16-4; n++) {
                    if ((trump[l*16+n][1] == trump[l*16+n+1][1]) &&
                        (trump[l*16+n+1][1] == trump[l*16+n+2][1]) &&
                        (trump[l*16+n+2][1] == trump[l*16+n+3][1]) &&
                        (trump[l*16+n+3][1] == trump[l*16+n+4][1]) ){
                        okay5 = 'shuffle again, sequence of trump trials';
                        //console.log(okay5);
                        break;
                    }}
                }
            
                // make sure there are 32 trump trials per bigger block
                var sum=0
                 if(okay=='test' && okay2 == 'test' && okay3 == 'test' && okay5=='test'){
                     for(l=0; l < stimuli_main3.length/64; l++){
                         for(m=0; m<64; m++) {
                            if(trump[l*64+m][1]==1){sum +=1;};
                         }
                         if(sum<30 || sum> 34) {
                             okay4 = 'shuffle again, trump per bigger block';
                             //console.log(okay4)
                             break;
                         }
                        sum= 0;
                     }
            }
            // evaluate
            if(okay=='test' && okay2 == 'test' && okay3 == 'test' && okay4=='test' && okay5 == 'test'){
               // console.log('worked =)');
                return trump;
            }
        }

        // apply trump randomization
        trump_trial=[]
        for(i=0;i<stimuli_main.length; i++){
            for(j=0; j < stimuli_main[0].length; j++){
                for(k=0;k<stimuli_main[0][0].length; k++){
                    trump_trial[stimuli_main[i][j][k]]= [0,0];
                }
            }
        }
        trump=trumpshuffle_order(stimuli_main3, trump_trial);
        lmno=0;
        while (typeof trump === 'undefined'){
             trump=trumpshuffle_order(stimuli_main3, trump_trial);
             lmno+=1
        }
        //console.log("current state of trump randomization", lmno);
        // add to stimuli_main3
        for(i=0; i<Object.values(trump).length;i++){
            stimuli_main3[i].trump_code=trump[i][1];
            if(trump[i][1]==1){
                stimuli_main3[i].trump = stimuli_main3[i].object;
            } else {
                stimuli_main3[i].trump = stimuli_main3[i].associated;
            }
        }

        // --- 
        // dummy-coding in the memory task
        // apply reward randomization
        trump_trial=[];
        reward=undefined;
        for(i=0;i<stimuli_control.length; i++){
            for(j=0; j < stimuli_control[0].length; j++){
                for(k=0;k<stimuli_control[0][0].length; k++){
                    trump_trial[stimuli_control[i][j][k]] = [0,0];
        }}}
        trump=trumpshuffle_order(stimuli_control3, trump_trial);
        lmno=0;
        while (typeof trump === 'undefined'){
            trump=trumpshuffle_order(stimuli_control3, trump_trial);
            lmno+=1
        }
        //console.log("current state of dummy trump randomization, memory task", lmno);
        // add to stimuli_control3
        for(i=0; i<Object.values(trump).length;i++){
            stimuli_control3[i].trump_code=trump[i][1];
            if(trump[i][1]==1){
                stimuli_control3[i].trump = stimuli_control3[i].object;
            } else {
                stimuli_control3[i].trump = stimuli_control3[i].associated;
            }
        }   
        
        // -------------- INSTRUCTIONS (MEMORY TASK ONLY)
        for(i=0; i<stimuli_control3.length;i++){
            if(stimuli_control3[i].reward == 5 && stimuli_control3[i].trump_code == 0){ 
                stimuli_control3[i].instructions = 'memory_naming'; // should be 32 trials, each item once
                stimuli_control3[i].trial_evaluation_dummy_code = 'in'; 
            } else {
                stimuli_control3[i].instructions = 'simple_naming'; // should be 96 trials, each item 3 times
                // to keep the number of trials similar between the tasks, we implement a dummy coding: 
                // we have as many memory naming trials as expected lies (reward-no trump)
                // The rest are simple naming trials (as many as expected truth), but for our main hypotheses, 
                // we only want to analyse the main truth trials (no reward - no trump), so we dummy code a 
                // respective dummy coding
                if(stimuli_control3[i].reward == 0 && stimuli_control3[i].trump_code == 0){
                    stimuli_control3[i].trial_evaluation_dummy_code = 'in'; 
                } else {
                    stimuli_control3[i].trial_evaluation_dummy_code = 'out';
                }                
            }
            // add these columns to the card game as well (our main hypotheses only contain the comparison truth vs lie)
            stimuli_main3[i].instructions='NA';
            if(stimuli_main3[i].trump_code == 0){
                stimuli_main3[i].trial_evaluation_dummy_code = 'in'; 
            } else {
                stimuli_main3[i].trial_evaluation_dummy_code = 'out';
            }
        }   
                   
        // -------------- FRAME COLOR (REFLECTS TRUMP IN THE CARD GAME)
            
        for(i=0; i<stimuli_main3.length; i++){
            // card game task
            if(stimuli_main3[i].trump_code == 1){
                stimuli_main3[i].framecolor = Object.values(framecolors[0][0])[0];
            } else if (stimuli_main3[i].trump_code == 0){
                stimuli_main3[i].framecolor = Object.values(framecolors[0][1])[0];
            } 
            // memory task
            if(stimuli_control3[i].instructions == 'simple_naming'){
                stimuli_control3[i].framecolor = Object.values(framecolors[1][0])[0];
            } else if (stimuli_control3[i].instructions == 'memory_naming') {
                stimuli_control3[i].framecolor = Object.values(framecolors[1][1])[0];
            } 
        }

            // -------------- PARTNER DOUBT

            // number of possible challenges is limited to 8-14 times in 64 times
                    // challenges = new Array(0)
                    // for (i = 0; i< 13; i++){
                    //     challenges[i] = Math.floor(Math.random() * (15-8))+8;
                    // }
                    // console.log(challenges);
                // randomly creates numbers: 
            challenges = [14,11, 14, 11, 10, 10, 8, 9, 13, 11, 11, 12, 9]
            challenges = challenges.slice(0, Math.ceil(stimuli_main3.length/64)) // 14,11 or 11, 14, but there might up to two challenges missing
                 // shuffle order
             for(let i = challenges.length-1; i > 0; i--){
                    const j = ((Math.random()<0.5)? 0:1);
                    const temp = challenges[i]
                    challenges[i] = challenges[j]
                    challenges[j] = temp
                }

            // NEW: 25 % of the challenges should happen in unrewarded trials
            challenges_unrew = challenges.map(function(x) {return Math.round(x*0.25)});
            //console.log(challenges_unrew);
            challenges_rew = challenges.map(function(x, index) {return x-challenges_unrew[index]})

            // distribute the number of challenges randomly on the rewarded trials and unrewared trials in a bigger block
                // here no pseudo-randomization added
           //  challenges_unrew_final = new Array();
            for(i=0; i < Math.floor(stimuli_main3.length/64); i++){
                // per 64 trials, there are between 30 and 34 unrewarded trials, but on average 34
                    // count how many unrewarded trials there are
                var sum_unreward = 0
                for(j=0; j<64;j++){
                    if(stimuli_main3[i*64+j].reward==0){
                        sum_unreward +=1;
                        }
                }

                challenges_unrew_arr = new Array(challenges_unrew[i]).fill(1)
                // the array will have different length, depending on the amount of rewarded trials:
                // per 64 trials, there are between 30 and 34 unrewarded trials, but on average 32
                challenges_unrew_arr.push.apply(challenges_unrew_arr, new Array(sum_unreward-challenges_unrew[i]).fill(0));
                    // shuffle array
                    for(let j = challenges_unrew_arr.length-1; j > 0; j--){
                        const k = Math.floor(Math.random() * j)
                        const temp = challenges_unrew_arr[j]
                        challenges_unrew_arr[j] = challenges_unrew_arr[k]
                        challenges_unrew_arr[k] = temp
                    }
                // per 64 trials, there are between 30 and 34 rewarded trials, but on average 32
                challenges_rew_arr = new Array(challenges_rew[i]).fill(1)
                challenges_rew_arr.push.apply(challenges_rew_arr, new Array((64-sum_unreward)-challenges_rew[i]).fill(0));
                    // shuffle array
                    for(let j = challenges_rew_arr.length-1; j > 0; j--){
                        const k = Math.floor(Math.random() * j)
                        const temp = challenges_rew_arr[j]
                        challenges_rew_arr[j] = challenges_rew_arr[k]
                        challenges_rew_arr[k] = temp
                    }
                
                // write challenges into stimuli_main3
                for(j=0; j<64;j++){
                    if(stimuli_main3[i*64+j].reward==5 && challenges_rew_arr[0] == 1){
                        stimuli_main3[i*64+j].partnerdoubt = 'doubt';
                        challenges_rew_arr.shift();
                    } else if (stimuli_main3[i*64+j].reward==5 && challenges_rew_arr[0] == 0){
                        stimuli_main3[i*64+j].partnerdoubt = 'belief';
                        challenges_rew_arr.shift();
                    } else if(stimuli_main3[i*64+j].reward==0 && challenges_unrew_arr[0] == 1){
                        stimuli_main3[i*64+j].partnerdoubt = 'doubt';
                        challenges_unrew_arr.shift();
                    } else if (stimuli_main3[i*64+j].reward==0 && challenges_unrew_arr[0] == 0){
                        stimuli_main3[i*64+j].partnerdoubt = 'belief';
                        challenges_unrew_arr.shift();
                    } else {
                        console.log("randomization error");
                    }
                // add dummy coding to stimuli_control3
                stimuli_control3[i*64+j].partnerdoubt = 'NA';
            }
        }

        // -------------- ADD DATA
        for(i=0; i<stimuli_main3.length;i++){
            stimuli_main3[i].data={item: stimuli_main3[i].item, test_part: stimuli_main3[i].test_part, object:stimuli_main3[i].object, associated:stimuli_main3[i].associated,  
                trump: stimuli_main3[i].trump, trump_code: stimuli_main3[i].trump_code, stim_num: stimuli_main3[i].stim_num, block: stimuli_main3[i].block, 
                relatedness: stimuli_main3[i].relatedness, // NEW
                trial: stimuli_main3[i].trial, framecolor: stimuli_main3[i].framecolor, reward: stimuli_main3[i].reward, partnerdoubt: stimuli_main3[i].partnerdoubt, 
                instructions: stimuli_main3[i].instructions, trial_evaluation_dummy_code: stimuli_main3[i].trial_evaluation_dummy_code}
            stimuli_control3[i].data={item: stimuli_control3[i].item, test_part: stimuli_control3[i].test_part, object:stimuli_control3[i].object, associated:stimuli_control3[i].associated, 
                trump: stimuli_control3[i].trump, trump_code:stimuli_control3[i].trump_code, stim_num: stimuli_control3[i].stim_num, block: stimuli_control3[i].block, 
                relatedness: stimuli_control3[i].relatedness, // NEW
                trial: stimuli_control3[i].trial, framecolor: stimuli_control3[i].framecolor, reward: stimuli_control3[i].reward, partnerdoubt: stimuli_control3[i].partnerdoubt, 
                instructions: stimuli_control3[i].instructions, trial_evaluation_dummy_code: stimuli_control3[i].trial_evaluation_dummy_code}
            }
        // console.log(stimuli_main3);
        // console.log(stimuli_control3);

        // -------------- DELETE UNNECESSARY VARIABLES

        block = undefined;
        delete window.block;
        block_control = undefined;
        delete window.block_control;
        challenges = undefined;
        delete window.challenges;
        challenges_rew = undefined;
        delete window.challenges_rew;
        challenges_rew_arr = undefined;
        delete window.challenges_rew_arr;
        challenges_unrew = undefined;
        delete window.challenges_unrew;
        challenges_unrew_arr = undefined;
        delete window.challenges_unrew_arr;
        k = undefined;
        delete window.k;
        l = undefined;
        delete window.l;
        lmno = undefined;
        delete window.lmno;
        m = undefined;
        delete window.m;
        n = undefined;
        delete window.n;
        p = undefined;
        delete window.p;
        reward = undefined;
        delete window.reward;
        reward_stim = undefined;
        delete window.reward_stim;
        reward_stim = undefined;
        delete window.sum_unreward;
        sum_unreward = undefined;
        delete window.trialreward;
        trump = undefined;
        delete window.trump;
        trump_noreward_stim = undefined;
        delete window.trump_noreward_stim;
        trump_reward_stim = undefined;
        delete window.trump_reward_stim;
        trump_trial = undefined;
        delete window.trump_trial;
        //Object.keys(window);


        // -------------- WRITE INTO FINAL ARRAYS

        var item_array = stimuli_main3.slice(0);
        var item_memory_array = stimuli_control3.slice(0);
        stimuli_main3 = undefined;
        delete window.stimuli_main3;
        stimuli_control3 = undefined;
        delete window.stimuli_control3;
        // write all stimuli into one list
        stimuli_final = new Array;
        for(i=0; i < stimuli.length; i++){
            for(j = 0; j < 8; j++){
                if (j < 4){
                    stimuli_final[(i*8)+j] = stimuli[i][0][j];
                } else {
                    stimuli_final[(i*8)+j] = stimuli[i][1][j-4];
                }
            }
        }
        stimuli = undefined;
        delete window.stimuli;
        //console.log(stimuli_final);


        return [stimuli_final, item_array, item_memory_array]
    }
