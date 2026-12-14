/* =========================================================
   Web Audio API Sound Module + Thai TTS + Ribbon Confetti
   Zero external audio files required.
   ========================================================= */
(function (global) {
  let audioCtx = null;
  let isMuted = false;

  function getAudioContext() {
    if (!audioCtx) {
      const Ctx = global.AudioContext || global.webkitAudioContext;
      if (Ctx) {
        audioCtx = new Ctx();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  // Unlock AudioContext on first user interaction (Chrome/Edge/iOS/Android)
  function unlockAudio() {
    const ctx = getAudioContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }
  ['pointerdown', 'touchstart', 'keydown'].forEach((evt) => {
    document.addEventListener(evt, unlockAudio, { once: false, passive: true });
  });

  function setMuted(muted) {
    isMuted = Boolean(muted);
    if (isMuted) {
      stopSpeaking();
    }
    const btn = document.getElementById('sound-toggle-btn');
    const iconOn = document.getElementById('sound-icon-on');
    const iconOff = document.getElementById('sound-icon-off');
    if (btn && iconOn && iconOff) {
      btn.classList.toggle('muted', isMuted);
      iconOn.classList.toggle('hidden', isMuted);
      iconOff.classList.toggle('hidden', !isMuted);
    }
  }

  function toggleMute() {
    setMuted(!isMuted);
    if (!isMuted) {
      playClickSound();
    }
    return isMuted;
  }

  /**
   * เสียงวิงซ์ (sparkle/chime) โทนสูงใสๆ ไล่ระดับเสียงขึ้นแบบสดใส
   * ความยาวประมาณ 0.45–0.55 วินาที พร้อมปล่อย effect พลุริบบิ้น
   */
  function playCorrectSound(withConfetti = true) {
    if (withConfetti) {
      launchConfetti();
    }
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    // Bright rising chime notes: C6 -> E6 -> G6 -> C7
    const notes = [1046.5, 1318.51, 1567.98, 2093.0];
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.085;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === notes.length - 1 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.16, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.24);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.26);
    });
  }

  /**
   * เสียงทุ้มสั้นๆ นุ่มๆ แบบซอฟต์ๆ ความยาวประมาณ 0.25 วินาที
   * ไม่แหลมบาดหูและไม่ฟังดูน่ากลัวหรือกดดันนักเรียน
   */
  function playWrongSound() {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(155, now + 0.24);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.14, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  function playClickSound() {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.05);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  /* =========================================================
     Web Speech API (Thai Narration / Question & Option Reader)
     ========================================================= */
  let activeTtsBtn = null;

  function stopSpeaking() {
    if ('speechSynthesis' in global) {
      global.speechSynthesis.cancel();
    }
    if (activeTtsBtn) {
      activeTtsBtn.classList.remove('speaking');
      activeTtsBtn = null;
    }
  }

  function speakThai(text, btnEl = null) {
    if (isMuted) return;
    if (!('speechSynthesis' in global)) {
      return;
    }
    const wasSame = activeTtsBtn && activeTtsBtn === btnEl;
    stopSpeaking();
    if (wasSame) return; // Toggle off if clicking the same active button

    const cleanText = String(text || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!cleanText) return;

    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = 'th-TH';
    utter.rate = 0.96;
    utter.pitch = 1.02;

    const voices = global.speechSynthesis.getVoices();
    const thaiVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('th'));
    if (thaiVoice) utter.voice = thaiVoice;

    if (btnEl) {
      activeTtsBtn = btnEl;
      btnEl.classList.add('speaking');
    }

    utter.onend = () => {
      if (btnEl) btnEl.classList.remove('speaking');
      if (activeTtsBtn === btnEl) activeTtsBtn = null;
    };
    utter.onerror = () => {
      if (btnEl) btnEl.classList.remove('speaking');
      if (activeTtsBtn === btnEl) activeTtsBtn = null;
    };

    global.speechSynthesis.speak(utter);
  }

  /* =========================================================
     Ribbon Confetti Effect (Canvas)
     ========================================================= */
  let confettiParticles = [];
  let confettiAnimId = null;

  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = global.innerWidth;
    canvas.height = global.innerHeight;

    const colors = ['#0071e3', '#34c759', '#ff9f0a', '#ff375f', '#af52de', '#38bdf8'];
    for (let i = 0; i < 65; i++) {
      confettiParticles.push({
        x: canvas.width * (0.2 + Math.random() * 0.6),
        y: canvas.height * 0.35 + (Math.random() * 40 - 20),
        vx: (Math.random() - 0.5) * 12,
        vy: -Math.random() * 11 - 4,
        w: 6 + Math.random() * 6,
        h: 10 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        life: 1.0
      });
    }

    if (!confettiAnimId) {
      const tick = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiParticles = confettiParticles.filter((p) => p.life > 0.02 && p.y < canvas.height + 30);
        confettiParticles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.36; // gravity
          p.vx *= 0.99;
          p.rot += p.vRot;
          p.life -= 0.012;

          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        });

        if (confettiParticles.length > 0) {
          confettiAnimId = requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          confettiAnimId = null;
        }
      };
      confettiAnimId = requestAnimationFrame(tick);
    }
  }

  global.AsiaAudio = {
    playCorrectSound,
    playWrongSound,
    playClickSound,
    speakThai,
    stopSpeaking,
    toggleMute,
    setMuted,
    isMuted: () => isMuted,
    launchConfetti
  };
})(window);
