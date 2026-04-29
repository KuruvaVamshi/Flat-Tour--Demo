function openNav() {
    document.getElementById("mySiideNav").style.width = "250px";
  }
  
  function closeNav() {
    document.getElementById("mySideNav").style.width = "0";
  }
  var currentAudio = null;
    function playAudio(audioId) {
        var audio = document.getElementById(audioId);
        if (audio !== currentAudio) {
        // Stop the current audio if playing
        stopAudio();
        // Play the new audio
        audio.play();
        currentAudio = audio;
        }
        else {
        // Pause the current audio if playing
        if (!audio.paused) {
        audio.pause();
        }
        // Clear the current audio
        currentAudio = null;
        }
        }

        function stopAudio() {
        if (currentAudio !== null) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
        }
    }

    var playBtn = document.getElementById('play'),
    playoneBtn = document.getElementById('playone'),
    playtwoBtn = document.getElementById('playtwo'),
    playthreeBtn = document.getElementById('playthree'),
    playfourBtn = document.getElementById('playfour'),
    playfiveBtn = document.getElementById('playfive'),
    playsixBtn = document.getElementById('playsix'),
    playsevenBtn = document.getElementById('playseven'),
    playeightBtn = document.getElementById('playeight'),
    playnineBtn = document.getElementById('playnine'),
    playtenBtn = document.getElementById('playten'),
    stiltBtn = document.getElementById('stilt'),
    stiltoneBtn = document.getElementById('stiltone'),
    basementBtn = document.getElementById('basement'),
    hearbeat = document.getElementById('heartbeat')
    audios = document.querySelectorAll('audio');
    console.log(audios);


    playBtn.addEventListener('mouseover', function() {
        heartbeat.play();
    }, false);
    playBtn.addEventListener('mouseleave', function() {
        heartbeat.pause();
        heartbeat.currentTime = 0;
    }, false);

    playoneBtn.addEventListener('mouseover', function() {
        heartbeat.play();
    }, false);
    playoneBtn.addEventListener('mouseleave', function() {
        heartbeat.pause();
        heartbeat.currentTime = 0;
    }, false);

    playtwoBtn.addEventListener('mouseover', function() {
        heartbeat.play();
    }, false);
    playtwoBtn.addEventListener('mouseleave', function() {
        heartbeat.pause();
        heartbeat.currentTime = 0;
    }, false);

    playthreeBtn.addEventListener('mouseover', function() {
        heartbeat.play();
    }, false);
    playthreeBtn.addEventListener('mouseleave', function() {
        heartbeat.pause();
        heartbeat.currentTime = 0;
    }, false);

    playfourBtn.addEventListener('mouseover', function() {
        heartbeat.play();
    }, false);
    playfourBtn.addEventListener('mouseleave', function() {
      heartbeat.pause();
      heartbeat.currentTime = 0;
    }, false);

    playfiveBtn.addEventListener('mouseover', function() {
        heartbeat.play();
    }, false);
    playfiveBtn.addEventListener('mouseleave', function() {
      heartbeat.pause();
      heartbeat.currentTime = 0;
    }, false);

    playsixBtn.addEventListener('mouseover', function() {
        heartbeat.play();
    }, false);
    playsixBtn.addEventListener('mouseleave', function() {
      heartbeat.pause();
      heartbeat.currentTime = 0;
    }, false);

    playsevenBtn.addEventListener('mouseover', function() {
        heartbeat.play();
    }, false);
    playsevenBtn.addEventListener('mouseleave', function() {
      heartbeat.pause();
      heartbeat.currentTime = 0;
    }, false);

    playeightBtn.addEventListener('mouseover', function() {
        heartbeat.play();
    }, false);
    playeightBtn.addEventListener('mouseleave', function() {
      heartbeat.pause();
      heartbeat.currentTime = 0;
    }, false);

    playnineBtn.addEventListener('mouseover', function() {
        heartbeat.play();
    }, false);
    playnineBtn.addEventListener('mouseleave', function() {
      heartbeat.pause();
      heartbeat.currentTime = 0;
    }, false);

    playtenBtn.addEventListener('mouseover', function() {
        heartbeat.play();
    }, false);
    playtenBtn.addEventListener('mouseleave', function() {
      heartbeat.pause();
      heartbeat.currentTime = 0;
    }, false);

    stiltBtn.addEventListener('mouseover', function() {
        heartbeat.play();
    }, false);
    stiltBtn.addEventListener('mouseleave', function() {
      heartbeat.pause();
      heartbeat.currentTime = 0;
    }, false);

    stiltoneBtn.addEventListener('mouseover', function() {
        heartbeat.play();
    }, false);
    stiltoneBtn.addEventListener('mouseleave', function() {
      heartbeat.pause();
      heartbeat.currentTime = 0;
    }, false);

    basementBtn.addEventListener('mouseover', function() {
        heartbeat.play();
    }, false);
    basementBtn.addEventListener('mouseleave', function() {
      heartbeat.pause();
      heartbeat.currentTime = 0;
    }, false);
    

    