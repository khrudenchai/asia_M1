/* =========================================================
   Main Application Controller
   - Login -> Lesson Hub -> Step-by-step Lesson + Activity -> Post-Test -> Score Card
   - Flashcard Modal on every topic
   - Post-Test Lock until re-studying the topic
   ========================================================= */
(function () {
  const STORAGE_KEY = 'asia_s21103_m1_state_v1';
  const ALL_TOPICS = [...(window.ASIA_PART1 || []), ...(window.ASIA_PART2 || [])];

  let state = loadState();
  let currentTopic = null;
  let currentStepIdx = 0; // 0..steps.length-1 = lesson steps, steps.length = interactive activity
  let activityCompleted = false;
  let sessionPracticeCorrect = 0;
  let sessionPracticeTotal = 0;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!parsed.flashcardMastery) parsed.flashcardMastery = {};
        return parsed;
      }
    } catch (e) {}
    return {
      student: null, // { name, room, number }
      progress: {},  // { [topicId]: { score, total, practiceCorrect, practiceTotal, locked, date } }
      flashcardMastery: {} // { [topicId]: number[] }
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  const appEl = document.getElementById('app');
  const studentPillEl = document.getElementById('topbar-student');
  const soundBtn = document.getElementById('sound-toggle-btn');

  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      window.AsiaAudio.toggleMute();
    });
  }

  function updateTopbar() {
    if (state.student) {
      studentPillEl.textContent = `${state.student.name} (${state.student.room} เลขที่ ${state.student.number})`;
      studentPillEl.classList.remove('hidden');
    } else {
      studentPillEl.classList.add('hidden');
    }
  }

  function ttsButtonHTML(text, label = 'ฟังเสียง') {
    const safeAttr = String(text).replace(/"/g, '&quot;').replace(/</g, '&lt;');
    return `<button type="button" class="tts-btn" data-tts="${safeAttr}" aria-label="${label}">🔊 ${label}</button>`;
  }

  function bindTtsButtons(root = appEl) {
    root.querySelectorAll('.tts-btn[data-tts]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        window.AsiaAudio.speakThai(btn.dataset.tts, btn);
      });
    });
  }

  /* =========================================================
     1. LOGIN SCREEN
     ========================================================= */
  function renderLogin() {
    window.AsiaAudio.stopSpeaking();
    updateTopbar();
    appEl.innerHTML = `
      <section class="login-wrap animate-in">
        <div class="apple-card login-card">
          <div class="login-hero-icon" aria-hidden="true">🌏</div>
          <span class="pill-tag">สื่อการเรียนการสอนเชิงโต้ตอบ</span>
          <h1>หน่วยการเรียนรู้: เรื่อง ทวีปเอเชีย</h1>
          <p style="color:var(--text-secondary);margin-top:4px;">กรอกข้อมูลผู้เรียนเพื่อเข้าสู่บทเรียนและบันทึกคะแนน</p>

          <div class="course-meta-grid">
            <div class="meta-box">
              <span class="meta-label">ชื่อวิชา</span>
              <span class="meta-value">สังคมศึกษาฯ</span>
            </div>
            <div class="meta-box">
              <span class="meta-label">รหัสวิชา</span>
              <span class="meta-value">ส21103</span>
            </div>
            <div class="meta-box">
              <span class="meta-label">หน่วยการเรียนรู้</span>
              <span class="meta-value">เรื่อง ทวีปเอเชีย</span>
            </div>
            <div class="meta-box">
              <span class="meta-label">ระดับชั้น</span>
              <span class="meta-value">มัธยมศึกษาปีที่ 1 (ม.1)</span>
            </div>
          </div>

          <form id="login-form">
            <div class="form-group">
              <label class="form-label" for="inp-name">ชื่อ-นามสกุล</label>
              <input id="inp-name" class="form-input" type="text" placeholder="เช่น ด.ช.ภูริพัฒน์ ใจดี" required value="${state.student ? state.student.name : ''}" />
            </div>
            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label" for="inp-room">ชั้น</label>
                <input id="inp-room" class="form-input" type="text" placeholder="เช่น ม.1/1" required value="${state.student ? state.student.room : ''}" />
              </div>
              <div class="form-group">
                <label class="form-label" for="inp-num">เลขที่</label>
                <input id="inp-num" class="form-input" type="number" min="1" max="60" placeholder="เช่น 12" required value="${state.student ? state.student.number : ''}" />
              </div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;margin-top:8px;">
              เข้าสู่บทเรียน →
            </button>
          </form>

          <div style="margin-top:18px;padding:12px;background:var(--bg-subtle);border-radius:var(--radius-sm);text-align:center;font-size:0.82rem;color:var(--text-secondary);line-height:1.5;">
            <div>พัฒนาบทเรียนเชิงโต้ตอบ โดย ครูเด่นชัย ชายทวีป โรงเรียนหนองขุนศรีวิทยา อ.สนม จ.สุรินทร์</div>
            <div style="margin-top:4px;font-weight:600;color:var(--accent);">Powered by Google AI Studio</div>
          </div>
        </div>
      </section>
    `;

    document.getElementById('login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('inp-name').value.trim();
      const room = document.getElementById('inp-room').value.trim();
      const number = document.getElementById('inp-num').value.trim();
      if (!name || !room || !number) return;
      state.student = { name, room, number };
      saveState();
      window.AsiaAudio.playClickSound();
      renderHub();
    });
  }

  /* =========================================================
     2. MAIN LESSON HUB
     ========================================================= */
  function renderHub() {
    window.AsiaAudio.stopSpeaking();
    updateTopbar();

    const completedCount = ALL_TOPICS.filter((t) => state.progress[t.id]).length;
    const totalScore = ALL_TOPICS.reduce((acc, t) => acc + (state.progress[t.id]?.score || 0), 0);
    const totalMax = ALL_TOPICS.reduce((acc, t) => acc + (state.progress[t.id]?.total || t.postTest.length), 0);

    const renderTopicCard = (t) => {
      const prog = state.progress[t.id];
      const statusBadge = prog
        ? `<span class="topic-status status-done">✓ ${prog.score}/${prog.total} คะแนน</span>`
        : `<span class="topic-status status-pending">ยังไม่เรียน</span>`;

      return `
        <article class="topic-card">
          <div>
            <div class="topic-top">
              <div>
                <span class="topic-num">เรื่องที่ ${t.num}</span>
                <h3 class="topic-title">${t.title}</h3>
              </div>
              ${statusBadge}
            </div>
            <p class="topic-desc">${t.shortDesc}</p>
            <p style="font-size:0.78rem;color:var(--accent);margin:8px 0 0;font-weight:600;">🎯 ${t.activityTitle}</p>
          </div>
          <div class="topic-actions">
            <div class="topic-actions-row">
              <button type="button" class="btn btn-primary btn-sm" data-start="${t.id}">
                ${prog ? '🔄 เรียนซ้ำหัวข้อนี้' : '▶ เริ่มเรียน'}
              </button>
              ${prog ? `<button type="button" class="btn btn-secondary btn-sm" data-summary="${t.id}">🏆 การ์ดคะแนน</button>` : ''}
            </div>
            <button type="button" class="btn btn-outline btn-sm" data-fc="${t.id}" style="width:100%;">
              🃏 flash card-ทบทวนเนื้อหา${(state.flashcardMastery[t.id]?.length || 0) > 0 ? ` (จำได้ ${state.flashcardMastery[t.id].length}/${t.flashcards.length})` : ''}
            </button>
          </div>
        </article>
      `;
    };

    appEl.innerHTML = `
      <div class="animate-in">
        <section class="hub-hero">
          <div>
            <span style="font-size:0.85rem;opacity:0.9;">วิชาสังคมศึกษาฯ (ส21103) • ม.1</span>
            <h1>หน่วยการเรียนรู้: ทวีปเอเชีย</h1>
            <p>ยินดีต้อนรับ <strong>${state.student.name}</strong> (${state.student.room} เลขที่ ${state.student.number})</p>
          </div>
          <div class="hub-stats">
            <div class="stat-chip">
              <strong>${completedCount}/${ALL_TOPICS.length}</strong>
              <span>บทเรียนที่จบแล้ว</span>
            </div>
            <div class="stat-chip">
              <strong>${totalScore}/${totalMax}</strong>
              <span>คะแนนสะสมรวม</span>
            </div>
            <button type="button" id="logout-btn" class="btn btn-sm" style="background:rgba(255,255,255,0.2);color:#fff;padding:10px 18px;white-space:nowrap;">เปลี่ยนผู้เรียน</button>
          </div>
        </section>

        <div class="section-heading">
          <h2>ส่วนที่ 1: ลักษณะทั่วไปของทวีปเอเชีย (สอบท้ายบทเรื่องละ 5 ข้อ)</h2>
        </div>
        <div class="topic-grid">
          ${window.ASIA_PART1.map(renderTopicCard).join('')}
        </div>

        <div class="section-heading">
          <h2>ส่วนที่ 2: ภูมิภาคของทวีปเอเชีย (สอบท้ายบทเรื่องละ 10 ข้อ)</h2>
        </div>
        <div class="topic-grid">
          ${window.ASIA_PART2.map(renderTopicCard).join('')}
        </div>
      </div>
    `;

    document.getElementById('logout-btn').addEventListener('click', () => {
      window.AsiaAudio.playClickSound();
      renderLogin();
    });

    appEl.querySelectorAll('[data-start]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.AsiaAudio.playClickSound();
        startTopic(btn.dataset.start);
      });
    });

    appEl.querySelectorAll('[data-summary]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.AsiaAudio.playClickSound();
        const t = ALL_TOPICS.find((x) => x.id === btn.dataset.summary);
        if (t) renderScoreCard(t);
      });
    });

    appEl.querySelectorAll('[data-fc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.AsiaAudio.playClickSound();
        const t = ALL_TOPICS.find((x) => x.id === btn.dataset.fc);
        if (t) openFlashcardModal(t);
      });
    });
  }

  /* =========================================================
     3. LESSON RUNNER (Steps -> Activity -> Post-Test)
     ========================================================= */
  function startTopic(topicId) {
    currentTopic = ALL_TOPICS.find((t) => t.id === topicId);
    if (!currentTopic) return;
    currentStepIdx = 0;
    activityCompleted = false;
    sessionPracticeCorrect = 0;
    sessionPracticeTotal = 0;

    // Entering the lesson unlocks post-test for this study session
    if (state.progress[currentTopic.id]) {
      state.progress[currentTopic.id].unlockedForRetake = true;
      saveState();
    }
    renderLessonStep();
  }

  function renderLessonStep() {
    window.AsiaAudio.stopSpeaking();
    const totalStages = currentTopic.steps.length + 1; // +1 for interactive activity
    const isActivityStage = currentStepIdx === currentTopic.steps.length;

    const stepperHtml = Array.from({ length: totalStages }, (_, i) => {
      const cls = i < currentStepIdx ? 'completed' : i === currentStepIdx ? 'active' : '';
      return `<div class="step-dot ${cls}"></div>`;
    }).join('');

    appEl.innerHTML = `
      <div class="animate-in">
        <div class="lesson-header-bar">
          <button type="button" id="back-hub-btn" class="btn btn-secondary btn-sm">← หน้าเลือกบทเรียน</button>
          <div style="font-weight:700;color:var(--accent);">${currentTopic.num} ${currentTopic.title}</div>
          <button type="button" id="open-fc-inline" class="btn btn-outline btn-sm">🃏 Flash Card</button>
        </div>

        <div class="stepper-track">${stepperHtml}</div>

        <details class="accordion-item" style="margin-bottom:16px;">
          <summary class="accordion-trigger">🎯 จุดประสงค์การเรียนรู้ (K-P-A) ของเรื่องนี้</summary>
          <div class="accordion-body">
            <div><strong>K (ความรู้):</strong> ${currentTopic.kpa.K}</div>
            <div><strong>P (ทักษะ):</strong> ${currentTopic.kpa.P}</div>
            <div><strong>A (เจตคติ):</strong> ${currentTopic.kpa.A}</div>
          </div>
        </details>

        <div id="stage-host"></div>

        <div class="lesson-nav-footer">
          <button type="button" id="prev-step-btn" class="btn btn-secondary" ${currentStepIdx === 0 ? 'disabled' : ''}>← ย้อนกลับ</button>
          <div id="next-action-wrap"></div>
        </div>
      </div>
    `;

    document.getElementById('back-hub-btn').addEventListener('click', () => {
      window.AsiaAudio.playClickSound();
      renderHub();
    });
    document.getElementById('open-fc-inline').addEventListener('click', () => {
      window.AsiaAudio.playClickSound();
      openFlashcardModal(currentTopic);
    });
    document.getElementById('prev-step-btn').addEventListener('click', () => {
      if (currentStepIdx > 0) {
        window.AsiaAudio.playClickSound();
        currentStepIdx--;
        renderLessonStep();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    const host = document.getElementById('stage-host');
    const nextWrap = document.getElementById('next-action-wrap');

    if (!isActivityStage) {
      const step = currentTopic.steps[currentStepIdx];
      host.innerHTML = `
        <div class="apple-card step-content-card">
          <div class="step-title-row">
            <h2>${step.title}</h2>
            ${ttsButtonHTML(step.narration || step.content, 'ฟังเสียงบรรยาย')}
          </div>
          ${step.diagram ? `<div class="diagram-box">${window.AsiaDiagrams.getDiagram(step.diagram)}</div>` : ''}
          <div>${step.content}</div>
          <div id="widget-host"></div>
          <div class="practice-section">
            <h3 style="margin-bottom:12px;">📝 กิจกรรมฝึกทักษะระหว่างเรียน</h3>
            <div id="questions-host"></div>
          </div>
        </div>
      `;

      const questionsList = step.questions || [];
      const completedQs = new Set();

      function updateNextButtonState() {
        const nextBtn = document.getElementById('next-step-btn');
        if (!nextBtn) return;
        if (questionsList.length === 0 || completedQs.size === questionsList.length) {
          nextBtn.disabled = false;
          nextBtn.style.opacity = '1';
          nextBtn.style.cursor = 'pointer';
          nextBtn.title = '';
        } else {
          nextBtn.disabled = true;
          nextBtn.style.opacity = '0.55';
          nextBtn.style.cursor = 'not-allowed';
          nextBtn.title = `กรุณาทำกิจกรรมฝึกทักษะระหว่างเรียนให้ครบทุกข้อก่อน (${completedQs.size}/${questionsList.length})`;
        }
      }

      if (step.widget) {
        renderWidget(document.getElementById('widget-host'), step.widget);
      }
      renderInlineQuestions(document.getElementById('questions-host'), questionsList, (qIdx) => {
        completedQs.add(qIdx);
        updateNextButtonState();
      });

      nextWrap.innerHTML = `<button type="button" id="next-step-btn" class="btn btn-primary">${currentStepIdx === currentTopic.steps.length - 1 ? 'ไปทำกิจกรรมเชิงโต้ตอบ →' : 'ขั้นตอนถัดไป →'}</button>`;
      
      updateNextButtonState();

      document.getElementById('next-step-btn').addEventListener('click', () => {
        if (completedQs.size < questionsList.length) {
          window.AsiaAudio.playWrongSound();
          alert(`กรุณาตอบคำถามฝึกทักษะระหว่างเรียนให้ครบทุกข้อก่อน (ทำไปแล้ว ${completedQs.size}/${questionsList.length} ข้อ)`);
          return;
        }
        window.AsiaAudio.playClickSound();
        currentStepIdx++;
        renderLessonStep();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    } else {
      window.AsiaActivities.renderActivity(host, currentTopic, () => {
        activityCompleted = true;
        updateNextPostTestBtn();
      });

      function updateNextPostTestBtn() {
        const prog = state.progress[currentTopic.id];
        const locked = prog && prog.locked && !prog.unlockedForRetake;
        if (locked) {
          nextWrap.innerHTML = `<button type="button" class="btn btn-secondary" disabled>🔒 ทำแบบทดสอบแล้ว</button>`;
        } else {
          nextWrap.innerHTML = `<button type="button" id="go-posttest-btn" class="btn btn-success">📝 ทำแบบทดสอบเก็บคะแนน (${currentTopic.postTest.length} ข้อ) →</button>`;
          document.getElementById('go-posttest-btn').addEventListener('click', () => {
            window.AsiaAudio.playClickSound();
            renderPostTest();
          });
        }
      }
      updateNextPostTestBtn();
    }

    bindTtsButtons(appEl);
  }

  /* =========================================================
     WIDGETS: Accordion, Tabs, Carousel
     ========================================================= */
  function renderWidget(container, widget) {
    if (widget.type === 'accordion') {
      container.innerHTML = `
        <div class="accordion-list">
          ${widget.items.map((it, idx) => `
            <div class="accordion-item">
              <button type="button" class="accordion-trigger" data-acc="${idx}">
                <span>${it.title}</span><span>▾</span>
              </button>
              <div class="accordion-body ${idx === 0 ? '' : 'hidden'}">${it.body}</div>
            </div>
          `).join('')}
        </div>
      `;
      container.querySelectorAll('.accordion-trigger').forEach((btn) => {
        btn.addEventListener('click', () => {
          window.AsiaAudio.playClickSound();
          const body = btn.nextElementSibling;
          body.classList.toggle('hidden');
        });
      });
      container.querySelectorAll('.plain-img-card').forEach((card) => {
        card.addEventListener('click', () => {
          window.AsiaAudio.playClickSound();
          const src = card.dataset.fullsrc;
          const caption = card.dataset.caption;
          openImageModal(src, caption);
        });
      });
    } else if (widget.type === 'tabs') {
      let activeIdx = 0;
      const render = () => {
        container.innerHTML = `
          <div class="tabs-wrap">
            <div class="tabs-nav">
              ${widget.tabs.map((tb, i) => `<button type="button" class="tab-btn ${i === activeIdx ? 'active' : ''}" data-tab="${i}">${tb.label}</button>`).join('')}
            </div>
            <div class="tab-panel">${widget.tabs[activeIdx].body}</div>
          </div>
        `;
        container.querySelectorAll('.tab-btn').forEach((b) => {
          b.addEventListener('click', () => {
            window.AsiaAudio.playClickSound();
            activeIdx = Number(b.dataset.tab);
            render();
          });
        });
      };
      render();
    } else if (widget.type === 'carousel') {
      let slideIdx = 0;
      const render = () => {
        const s = widget.slides[slideIdx];
        container.innerHTML = `
          <div class="carousel-wrap">
            <div class="carousel-slide">
              <h4 style="color:var(--accent);">${s.title}</h4>
              <p style="margin:6px 0 0;">${s.text}</p>
            </div>
            <div class="carousel-controls">
              <button type="button" class="btn btn-sm btn-secondary" id="car-prev" ${slideIdx === 0 ? 'disabled' : ''}>← ก่อนหน้า</button>
              <span style="font-size:0.85rem;color:var(--text-muted);">${slideIdx + 1} / ${widget.slides.length}</span>
              <button type="button" class="btn btn-sm btn-secondary" id="car-next" ${slideIdx === widget.slides.length - 1 ? 'disabled' : ''}>ถัดไป →</button>
            </div>
          </div>
        `;
        container.querySelector('#car-prev').addEventListener('click', () => {
          window.AsiaAudio.playClickSound();
          if (slideIdx > 0) { slideIdx--; render(); }
        });
        container.querySelector('#car-next').addEventListener('click', () => {
          window.AsiaAudio.playClickSound();
          if (slideIdx < widget.slides.length - 1) { slideIdx++; render(); }
        });

        container.querySelectorAll('.plain-img-card').forEach((card) => {
          card.addEventListener('click', () => {
            window.AsiaAudio.playClickSound();
            const src = card.dataset.fullsrc;
            const caption = card.dataset.caption;
            openImageModal(src, caption);
          });
        });
      };
      render();
    }
  }

  /* =========================================================
     INLINE MIXED PRACTICE QUESTIONS (with TTS on Q & Options)
     ========================================================= */
  function renderInlineQuestions(container, questions, onAnswered) {
    questions.forEach((q, qIdx) => {
      const box = document.createElement('div');
      box.className = 'question-box';

      if (q.type === 'think') {
        box.innerHTML = `
          <div class="question-header">
            <div>
              <span class="question-type-badge">💡 คำถามชวนคิด</span>
              <div class="question-prompt">${q.prompt}</div>
            </div>
            ${ttsButtonHTML(q.prompt, 'ฟังโจทย์')}
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="think-btn-${qIdx}">ดูแนวคำตอบ</button>
          <div class="feedback-banner ok hidden" id="think-ans-${qIdx}" style="margin-top:10px;">${q.answerHint}</div>
        `;
        box.querySelector(`#think-btn-${qIdx}`).addEventListener('click', () => {
          window.AsiaAudio.playClickSound();
          box.querySelector(`#think-ans-${qIdx}`).classList.remove('hidden');
          if (typeof onAnswered === 'function') onAnswered(qIdx);
        });
      } else if (q.type === 'mcq') {
        sessionPracticeTotal++;
        const shuffledOpts = q.options.map((opt, oi) => ({ text: opt, isCorrect: oi === q.answer }))
          .sort(() => Math.random() - 0.5);

        box.innerHTML = `
          <div class="question-header">
            <div>
              <span class="question-type-badge">ปรนัย</span>
              <div class="question-prompt">${q.prompt}</div>
            </div>
            ${ttsButtonHTML(q.prompt, 'ฟังโจทย์')}
          </div>
          <div class="options-area">
            ${shuffledOpts.map((opt) => `
              <div class="option-row">
                <button type="button" class="option-btn" data-correct="${opt.isCorrect}">${opt.text}</button>
                ${ttsButtonHTML(opt.text, 'ฟัง')}
              </div>
            `).join('')}
          </div>
          <div class="feedback-banner hidden" id="fb-${qIdx}"></div>
        `;
        let answered = false;
        box.querySelectorAll('.option-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (answered) return;
            answered = true;
            const isCorrect = btn.dataset.correct === 'true';
            const fb = box.querySelector(`#fb-${qIdx}`);
            if (isCorrect) {
              btn.classList.add('correct');
              sessionPracticeCorrect++;
              window.AsiaAudio.playCorrectSound(true);
              fb.className = 'feedback-banner ok';
              fb.textContent = `✓ ถูกต้อง! ${q.explain}`;
            } else {
              btn.classList.add('wrong');
              box.querySelectorAll('.option-btn').forEach((b) => {
                if (b.dataset.correct === 'true') b.classList.add('correct');
              });
              window.AsiaAudio.playWrongSound();
              fb.className = 'feedback-banner err';
              fb.textContent = `ยังไม่ถูก — ${q.explain}`;
            }
            fb.classList.remove('hidden');
            if (typeof onAnswered === 'function') onAnswered(qIdx);
          });
        });
      } else if (q.type === 'tf') {
        sessionPracticeTotal++;
        box.innerHTML = `
          <div class="question-header">
            <div>
              <span class="question-type-badge">ถูก / ผิด</span>
              <div class="question-prompt">${q.prompt}</div>
            </div>
            ${ttsButtonHTML(q.prompt, 'ฟังโจทย์')}
          </div>
          <div class="options-area" style="flex-direction:row;">
            <button type="button" class="option-btn" data-tf="true">✓ ถูก</button>
            <button type="button" class="option-btn" data-tf="false">✕ ผิด</button>
          </div>
          <div class="feedback-banner hidden" id="fb-${qIdx}"></div>
        `;
        let answered = false;
        box.querySelectorAll('.option-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (answered) return;
            answered = true;
            const val = btn.dataset.tf === 'true';
            const fb = box.querySelector(`#fb-${qIdx}`);
            if (val === q.answer) {
              btn.classList.add('correct');
              sessionPracticeCorrect++;
              window.AsiaAudio.playCorrectSound(true);
              fb.className = 'feedback-banner ok';
              fb.textContent = `✓ ถูกต้อง! ${q.explain}`;
            } else {
              btn.classList.add('wrong');
              window.AsiaAudio.playWrongSound();
              fb.className = 'feedback-banner err';
              fb.textContent = `ยังไม่ถูก — ${q.explain}`;
            }
            fb.classList.remove('hidden');
            if (typeof onAnswered === 'function') onAnswered(qIdx);
          });
        });
      } else if (q.type === 'fill') {
        sessionPracticeTotal++;
        box.innerHTML = `
          <div class="question-header">
            <div>
              <span class="question-type-badge">เติมคำในช่องว่าง</span>
              <div class="question-prompt">${q.prompt}</div>
            </div>
            ${ttsButtonHTML(q.prompt, 'ฟังโจทย์')}
          </div>
          <div class="word-bank">
            ${q.bank.map((w) => `<button type="button" class="word-chip" data-w="${w}">${w}</button>`).join('')}
          </div>
          <div class="feedback-banner hidden" id="fb-${qIdx}"></div>
        `;
        let answered = false;
        box.querySelectorAll('.word-chip').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (answered) return;
            const fb = box.querySelector(`#fb-${qIdx}`);
            if (btn.dataset.w === q.answer) {
              answered = true;
              btn.style.background = 'var(--success-soft)';
              btn.style.borderColor = 'var(--success)';
              sessionPracticeCorrect++;
              window.AsiaAudio.playCorrectSound(true);
              fb.className = 'feedback-banner ok';
              fb.textContent = `✓ ถูกต้อง! "${q.answer}" — ${q.explain}`;
              if (typeof onAnswered === 'function') onAnswered(qIdx);
            } else {
              btn.classList.add('used');
              window.AsiaAudio.playWrongSound();
              fb.className = 'feedback-banner err';
              fb.textContent = `ยังไม่ถูก ลองเลือกคำอื่นดูอีกครั้ง`;
            }
            fb.classList.remove('hidden');
          });
        });
      } else if (q.type === 'match') {
        sessionPracticeTotal++;
        const rights = [...q.pairs].sort(() => Math.random() - 0.5);
        let selectedLeft = null;
        const matched = {};
        box.innerHTML = `
          <div class="question-header">
            <div>
              <span class="question-type-badge">จับคู่สัมพันธ์</span>
              <div class="question-prompt">${q.prompt}</div>
            </div>
            ${ttsButtonHTML(q.prompt, 'ฟังโจทย์')}
          </div>
          <div class="match-grid">
            <div class="match-col" id="m-left-${qIdx}"></div>
            <div class="match-col" id="m-right-${qIdx}"></div>
          </div>
          <div class="feedback-banner hidden" id="fb-${qIdx}"></div>
        `;
        const leftEl = box.querySelector(`#m-left-${qIdx}`);
        const rightEl = box.querySelector(`#m-right-${qIdx}`);
        const fb = box.querySelector(`#fb-${qIdx}`);

        const redrawMatch = () => {
          leftEl.innerHTML = q.pairs.map((p) => `
            <button type="button" class="option-btn ${matched[p.left] ? 'correct' : selectedLeft === p.left ? 'selected' : ''}" data-l="${p.left}" ${matched[p.left] ? 'disabled' : ''}>${p.left}</button>
          `).join('');
          rightEl.innerHTML = rights.map((p) => {
            const isUsed = Object.values(matched).includes(p.right);
            return `<button type="button" class="option-btn ${isUsed ? 'correct' : ''}" data-r="${p.right}" ${isUsed ? 'disabled' : ''}>${p.right}</button>`;
          }).join('');

          leftEl.querySelectorAll('button').forEach((b) => {
            b.addEventListener('click', () => {
              window.AsiaAudio.playClickSound();
              selectedLeft = b.dataset.l;
              redrawMatch();
            });
          });
          rightEl.querySelectorAll('button').forEach((b) => {
            b.addEventListener('click', () => {
              if (!selectedLeft) return;
              const pair = q.pairs.find((p) => p.left === selectedLeft);
              if (pair && pair.right === b.dataset.r) {
                matched[selectedLeft] = b.dataset.r;
                selectedLeft = null;
                window.AsiaAudio.playCorrectSound(false);
                if (Object.keys(matched).length === q.pairs.length) {
                  sessionPracticeCorrect++;
                  window.AsiaAudio.launchConfetti();
                  fb.className = 'feedback-banner ok';
                  fb.textContent = '✓ จับคู่ถูกต้องครบทุกข้อแล้ว!';
                  fb.classList.remove('hidden');
                  if (typeof onAnswered === 'function') onAnswered(qIdx);
                }
                redrawMatch();
              } else {
                window.AsiaAudio.playWrongSound();
                fb.className = 'feedback-banner err';
                fb.textContent = 'ยังไม่ตรงคู่กัน ลองใหม่อีกครั้ง';
                fb.classList.remove('hidden');
              }
            });
          });
        };
        redrawMatch();
      }

      container.appendChild(box);
    });
  }

  /* =========================================================
     4. POST-TEST RUNNER (Locked after completion until re-study)
     ========================================================= */
  function renderPostTest() {
    window.AsiaAudio.stopSpeaking();
    const prog = state.progress[currentTopic.id];
    if (prog && prog.locked && !prog.unlockedForRetake) {
      appEl.innerHTML = `
        <div class="apple-card animate-in" style="text-align:center;max-width:520px;margin:24px auto;">
          <h2>🔒 แบบทดสอบถูกล็อก</h2>
          <p>คุณได้ทำแบบทดสอบเก็บคะแนนเรื่อง <strong>${currentTopic.num} ${currentTopic.title}</strong> ไปแล้ว</p>
          <p style="color:var(--text-secondary);">ตามกติกา: นักเรียนไม่สามารถทำข้อสอบเก็บคะแนนซ้ำได้ จนกว่าจะกดเข้าเรียนในหัวข้อนี้ซ้ำอีกครั้ง</p>
          <div style="display:flex;gap:10px;justify-content:center;margin-top:16px;">
            <button type="button" class="btn btn-secondary" id="lk-hub">กลับหน้าบทเรียนหลัก</button>
            <button type="button" class="btn btn-primary" id="lk-restudy">🔄 เข้าเรียนซ้ำหัวข้อนี้</button>
          </div>
        </div>
      `;
      document.getElementById('lk-hub').addEventListener('click', renderHub);
      document.getElementById('lk-restudy').addEventListener('click', () => startTopic(currentTopic.id));
      return;
    }

    const questions = [...currentTopic.postTest].sort(() => Math.random() - 0.5);
    let qIdx = 0;
    let score = 0;

    function renderQ() {
      window.AsiaAudio.stopSpeaking();
      if (document.activeElement && typeof document.activeElement.blur === 'function') {
        document.activeElement.blur();
      }
      if (qIdx >= questions.length) {
        // Save & Lock Post-Test
        state.progress[currentTopic.id] = {
          score,
          total: questions.length,
          practiceCorrect: sessionPracticeCorrect,
          practiceTotal: sessionPracticeTotal,
          locked: true,
          unlockedForRetake: false,
          date: new Date().toLocaleString('th-TH')
        };
        saveState();
        renderScoreCard(currentTopic);
        return;
      }

      const item = questions[qIdx];
      const shuffledOpts = item.options.map((opt, oi) => ({ text: opt, isCorrect: oi === item.answer }))
        .sort(() => Math.random() - 0.5);

      appEl.innerHTML = `
        <div class="apple-card animate-in" style="max-width:740px;margin:0 auto;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span class="pill-tag">แบบทดสอบเก็บคะแนน • ${currentTopic.num} ${currentTopic.title}</span>
            <strong>ข้อ ${qIdx + 1} / ${questions.length}</strong>
          </div>
          <div class="stepper-track" style="margin-bottom:18px;">
            ${questions.map((_, i) => `<div class="step-dot ${i < qIdx ? 'completed' : i === qIdx ? 'active' : ''}"></div>`).join('')}
          </div>

          <div class="question-header">
            <h3 style="margin:0;font-size:1.15rem;">${qIdx + 1}. ${item.q}</h3>
            ${ttsButtonHTML(item.q, 'ฟังโจทย์')}
          </div>

          <div class="options-area" id="pt-opts">
            ${shuffledOpts.map((opt, oi) => `
              <div class="option-row">
                <button type="button" class="option-btn" data-correct="${opt.isCorrect}"><strong>${['ก.', 'ข.', 'ค.', 'ง.'][oi]}</strong> ${opt.text}</button>
                ${ttsButtonHTML(opt.text, 'ฟัง')}
              </div>
            `).join('')}
          </div>
          <div id="pt-fb" class="feedback-banner hidden"></div>
        </div>
      `;

      bindTtsButtons(appEl);

      let lockedChoice = false;
      appEl.querySelectorAll('#pt-opts .option-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (lockedChoice) return;
          lockedChoice = true;
          const isCorrect = btn.dataset.correct === 'true';
          const fb = document.getElementById('pt-fb');
          if (isCorrect) {
            score++;
            btn.classList.add('correct');
            window.AsiaAudio.playCorrectSound(true);
            fb.className = 'feedback-banner ok';
            fb.textContent = '✓ ถูกต้อง! เก่งมาก';
          } else {
            btn.classList.add('wrong');
            appEl.querySelectorAll('#pt-opts .option-btn').forEach((b) => {
              if (b.dataset.correct === 'true') b.classList.add('correct');
            });
            window.AsiaAudio.playWrongSound();
            fb.className = 'feedback-banner err';
            const correctBtn = Array.from(appEl.querySelectorAll('#pt-opts .option-btn')).find(b => b.dataset.correct === 'true');
            fb.textContent = `ยังไม่ถูก — คำตอบที่ถูกต้องคือ ${correctBtn ? correctBtn.textContent.slice(0, 3) : ''}`;
          }
          fb.classList.remove('hidden');
          qIdx++;
          setTimeout(renderQ, 1100);
        });
      });
    }

    renderQ();
  }

  /* =========================================================
     5. SCORE SUMMARY CARD (D-Classroom Screenshot Ready)
     ========================================================= */
  function renderScoreCard(topic) {
    window.AsiaAudio.stopSpeaking();
    const prog = state.progress[topic.id] || { score: 0, total: topic.postTest.length, practiceCorrect: 0, practiceTotal: 0, date: '-' };
    const pct = Math.round((prog.score / prog.total) * 100);

    appEl.innerHTML = `
      <div class="score-summary-card animate-in">
        <div class="score-banner">
          <div style="font-size:2.4rem;margin-bottom:6px;">🏆</div>
          <h2>การ์ดสรุปคะแนนผลการเรียนรู้</h2>
          <p style="margin:4px 0 0;opacity:0.9;">วิชาสังคมศึกษาฯ (ส21103) ชั้น ม.1 • หน่วย ทวีปเอเชีย</p>
        </div>

        <div class="score-body">
          <div class="score-info-grid">
            <div><span class="meta-label">ชื่อ-นามสกุล</span><strong>${state.student.name}</strong></div>
            <div><span class="meta-label">ชั้น / เลขที่</span><strong>${state.student.room} เลขที่ ${state.student.number}</strong></div>
            <div style="grid-column:1 / -1;"><span class="meta-label">ชื่อเรื่องที่เรียน</span><strong>${topic.num} ${topic.title}</strong></div>
          </div>

          <div class="score-big-box">
            <div style="font-size:0.9rem;color:var(--text-secondary);font-weight:600;">คะแนนแบบทดสอบเก็บคะแนนท้ายบท</div>
            <div class="score-big-num">${prog.score} / ${prog.total}</div>
            <div style="font-size:0.9rem;color:var(--accent);font-weight:600;">คิดเป็นร้อยละ ${pct}% • บันทึกเมื่อ ${prog.date}</div>
          </div>

          <div class="dclassroom-notice">
            📸 <strong>คำแนะนำในการส่งงาน:</strong> ให้นักเรียน<strong>ถ่ายภาพหน้าจอ (Screenshot) "การ์ดสรุปคะแนน"</strong> หน้านี้ แล้วนำไปอัปโหลดส่งคุณครูในระบบ <strong>D-Classroom</strong><br>
            <span style="font-size:0.84rem;opacity:0.9;">*หมายเหตุ: แบบทดสอบเก็บคะแนนถูกล็อกแล้ว หากต้องการสอบใหม่ต้องเข้าเรียนในหัวข้อนี้อีกครั้ง</span>
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" id="sc-back-hub" class="btn btn-primary" style="flex:1;">
              ← ย้อนกลับไปยังหน้าเลือกบทเรียนหลัก
            </button>
            <button type="button" id="sc-fc" class="btn btn-outline">
              🃏 ทบทวน Flash Card
            </button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('sc-back-hub').addEventListener('click', () => {
      window.AsiaAudio.playClickSound();
      renderHub();
    });
    document.getElementById('sc-fc').addEventListener('click', () => {
      window.AsiaAudio.playClickSound();
      openFlashcardModal(topic);
    });
  }

  /* =========================================================
     6. FLASHCARD MODAL
     ========================================================= */
  const fcModal = document.getElementById('flashcard-modal');
  const fcBody = document.getElementById('fc-body');
  const fcTitle = document.getElementById('fc-modal-title');
  document.getElementById('fc-close-btn').addEventListener('click', () => {
    window.AsiaAudio.stopSpeaking();
    fcModal.classList.add('hidden');
  });

  function openFlashcardModal(topic) {
    const cards = topic.flashcards || [];
    if (!state.flashcardMastery[topic.id]) {
      state.flashcardMastery[topic.id] = [];
    }
    let idx = 0;
    let flipped = false;
    fcTitle.textContent = `${topic.num} ${topic.title}`;
    fcModal.classList.remove('hidden');

    function getMasteredList() {
      return state.flashcardMastery[topic.id] || [];
    }

    function syncHubFcButton() {
      const count = getMasteredList().length;
      const hubBtn = document.querySelector(`[data-fc="${topic.id}"]`);
      if (hubBtn) {
        hubBtn.textContent = `🃏 flash card-ทบทวนเนื้อหา${count > 0 ? ` (จำได้ ${count}/${cards.length})` : ''}`;
      }
    }

    function drawCard() {
      const c = cards[idx];
      const mastered = getMasteredList();
      const isMastered = mastered.includes(idx);
      const pct = cards.length ? Math.round((mastered.length / cards.length) * 100) : 0;
      flipped = false;

      fcBody.innerHTML = `
        <div style="background:var(--bg-subtle);padding:10px 14px;border-radius:var(--radius-sm);margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.86rem;font-weight:600;margin-bottom:6px;">
            <span style="color:var(--success);">✓ จำได้แล้ว/เข้าใจแล้ว: <span id="fc-master-count">${mastered.length}</span> / ${cards.length} ใบ</span>
            <span id="fc-master-pct" style="color:var(--text-muted);">${pct}%</span>
          </div>
          <div style="height:6px;background:#d2d2d7;border-radius:999px;overflow:hidden;">
            <div id="fc-master-bar" style="height:100%;width:${pct}%;background:var(--success);border-radius:999px;transition:width 0.3s ease;"></div>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:0.85rem;color:var(--text-muted);">การ์ดที่ ${idx + 1} / ${cards.length} (แตะที่การ์ดเพื่อพลิกดูคำตอบ)</span>
          ${ttsButtonHTML(c.front, 'ฟังเสียง')}
        </div>
        <div class="fc-scene">
          <div class="fc-card no-transition" id="fc-card-el">
            <div class="fc-face fc-front">
              <span class="pill-tag">คำถาม / หัวข้อ</span>
              <h3 style="font-size:1.25rem;margin-top:8px;">${c.front}</h3>
            </div>
            <div class="fc-face fc-back">
              <span class="pill-tag" style="background:rgba(255,255,255,0.22);color:#fff;">สรุปคำตอบ</span>
              <p style="font-size:1.08rem;font-weight:600;margin-top:8px;">${c.back}</p>
            </div>
          </div>
        </div>

        <div style="margin-bottom:12px;">
          <button type="button" id="fc-master-btn" class="btn ${isMastered ? 'btn-success' : 'btn-outline'} btn-sm" style="width:100%;">
            ${isMastered ? '✓ จำได้แล้ว/เข้าใจแล้ว (คลิกเพื่อยกเลิก)' : '✓ จำได้แล้ว/เข้าใจแล้ว'}
          </button>
        </div>

        <div style="display:flex;justify-content:space-between;gap:10px;">
          <button type="button" class="btn btn-secondary btn-sm" id="fc-prev" ${idx === 0 ? 'disabled' : ''}>← ใบก่อนหน้า</button>
          <button type="button" class="btn btn-primary btn-sm" id="fc-flip">🔄 พลิกการ์ด</button>
          <button type="button" class="btn btn-secondary btn-sm" id="fc-next" ${idx === cards.length - 1 ? 'disabled' : ''}>ใบถัดไป →</button>
        </div>
      `;

      bindTtsButtons(fcBody);
      const cardEl = fcBody.querySelector('#fc-card-el');
      const ttsBtn = fcBody.querySelector('.tts-btn[data-tts]');
      const masterBtn = fcBody.querySelector('#fc-master-btn');
      const countEl = fcBody.querySelector('#fc-master-count');
      const pctEl = fcBody.querySelector('#fc-master-pct');
      const barEl = fcBody.querySelector('#fc-master-bar');

      // Re-enable smooth 3D transition after initial front-face paint
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          cardEl.classList.remove('no-transition');
        });
      });

      function toggleFlip() {
        window.AsiaAudio.playClickSound();
        flipped = !flipped;
        cardEl.classList.toggle('flipped', flipped);
        if (ttsBtn) {
          ttsBtn.dataset.tts = flipped ? c.back : c.front;
        }
      }

      masterBtn.addEventListener('click', () => {
        const list = getMasteredList();
        const pos = list.indexOf(idx);
        let nowMastered;
        if (pos === -1) {
          list.push(idx);
          nowMastered = true;
          const allDone = list.length === cards.length;
          window.AsiaAudio.playCorrectSound(allDone);
        } else {
          list.splice(pos, 1);
          nowMastered = false;
          window.AsiaAudio.playClickSound();
        }
        state.flashcardMastery[topic.id] = list;
        saveState();
        syncHubFcButton();

        const newPct = cards.length ? Math.round((list.length / cards.length) * 100) : 0;
        countEl.textContent = list.length;
        pctEl.textContent = `${newPct}%`;
        barEl.style.width = `${newPct}%`;
        masterBtn.className = `btn ${nowMastered ? 'btn-success' : 'btn-outline'} btn-sm`;
        masterBtn.textContent = nowMastered ? '✓ จำได้แล้ว/เข้าใจแล้ว (คลิกเพื่อยกเลิก)' : '✓ จำได้แล้ว/เข้าใจแล้ว';
      });

      cardEl.addEventListener('click', toggleFlip);
      fcBody.querySelector('#fc-flip').addEventListener('click', toggleFlip);
      fcBody.querySelector('#fc-prev').addEventListener('click', () => {
        if (idx > 0) {
          window.AsiaAudio.playClickSound();
          window.AsiaAudio.stopSpeaking();
          idx--;
          drawCard();
        }
      });
      fcBody.querySelector('#fc-next').addEventListener('click', () => {
        if (idx < cards.length - 1) {
          window.AsiaAudio.playClickSound();
          window.AsiaAudio.stopSpeaking();
          idx++;
          drawCard();
        }
      });
    }

    drawCard();
  }

  /* =========================================================
     7. FULLSCREEN IMAGE LIGHTBOX MODAL
     ========================================================= */
  const imgModal = document.getElementById('img-modal');
  const imgModalSrc = document.getElementById('img-modal-src');
  const imgModalTitle = document.getElementById('img-modal-title');
  const imgCloseBtn = document.getElementById('img-close-btn');

  if (imgCloseBtn) {
    imgCloseBtn.addEventListener('click', () => {
      imgModal.classList.add('hidden');
    });
  }
  if (imgModal) {
    imgModal.addEventListener('click', (e) => {
      if (e.target === imgModal) {
        imgModal.classList.add('hidden');
      }
    });
  }

  function openImageModal(src, caption) {
    if (!imgModal) return;
    imgModalSrc.src = src;
    imgModalTitle.textContent = caption || 'ภาพสถานที่';
    imgModal.classList.remove('hidden');
  }

  // Boot
  renderLogin();
})();
