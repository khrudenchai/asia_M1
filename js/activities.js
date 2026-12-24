/* =========================================================
   12 Interactive Activities (Part 1: 7 topics + Part 2: 5 regions)
   Supports Desktop Drag-and-Drop & Mobile Tap-to-Place
   ========================================================= */
(function (global) {
  function renderActivity(container, topic, onComplete) {
    const type = topic.activityType;
    container.innerHTML = `
      <div class="activity-card animate-in">
        <span class="activity-badge">🎯 กิจกรรมเชิงโต้ตอบ: ${topic.activityTitle}</span>
        <h3>${topic.num} ${topic.title}</h3>
        <div id="act-stage"></div>
      </div>
    `;
    const stage = container.querySelector('#act-stage');

    switch (type) {
      case 'geo_locator':
        return renderGeoLocator(stage, onComplete);
      case 'landform_3d':
        return renderLandform3D(stage, onComplete);
      case 'climate_sim':
        return renderClimateSim(stage, onComplete);
      case 'settlement_sim':
        return renderSettlementSim(stage, onComplete);
      case 'pop_pyramid':
        return renderPopPyramid(stage, onComplete);
      case 'culture_expo':
        return renderCultureExpo(stage, onComplete);
      case 'econ_locator':
        return renderEconLocator(stage, onComplete);
      case 'central_sim':
        return renderDecisionSim(stage, {
          intro: 'จำลองการวางแผนเศรษฐกิจและการคมนาคมในเขตแห้งแล้งและที่ราบสูงของ <strong>เอเชียกลาง</strong>',
          scenarios: [
            { q: 'พื้นที่รอบทะเลอารัลประสบปัญหาตื้นเขินจากการผันน้ำไปปลูกฝ้าย นักเรียนจะเสนอทางออกทางเศรษฐกิจใดที่ยั่งยืนที่สุด?', opts: ['ผันน้ำเพิ่มอีกเพื่อให้ปลูกฝ้ายได้มากขึ้น', 'ปรับระบบชลประทานน้ำหยด ลดพืชใช้น้ำมาก และพัฒนาพลังงาน/ท่องเที่ยวเชิงนิเวศ', 'ปล่อยทิ้งร้างทั้งหมด'], ok: 1, hint: 'การชลประทานประหยัดน้ำและการกระจายรายได้ทางเศรษฐกิจช่วยฟื้นฟูทะเลอารัล' },
            { q: 'ประเทศคาซัคสถานต้องการลดการพึ่งพารายได้จากน้ำมันเพียงอย่างเดียว ควรพัฒนาอุตสาหกรรมใดจากทรัพยากรที่มี?', opts: ['เหมืองแร่ยูเรเนียม โครเมียม และเกษตรข้าวสาลีครบวงจร', 'การประมงน้ำลึกในมหาสมุทรอินเดีย', 'การทำสวนยางพารา'], ok: 0, hint: 'คาซัคสถานมีแร่ยูเรเนียมและโครเมียมอันดับต้นๆ ของโลกและมีทุ่งข้าวสาลีขนาดใหญ่' }
          ]
        }, onComplete);
      case 'west_asia_map':
        return renderDecisionSim(stage, {
          intro: 'วิเคราะห์ภูมิรัฐศาสตร์ <strong>น้ำมันและโอเอซิส</strong> ในภูมิภาคเอเชียตะวันตกเฉียงใต้',
          scenarios: [
            { q: 'เมืองคูเวตซิตีและริยาดตั้งอยู่ในเขตทะเลทรายอาหรับ แต่สามารถพัฒนาเป็นเมืองสมัยใหม่ได้เพราะปัจจัยใด?', opts: ['รายได้จากแหล่งปิโตรเลียมอ่าวเปอร์เซีย + เทคโนโลยีน้ำใต้ดินและการกลั่นน้ำทะเล', 'มีฝนตกชุกตลอดทั้งปีจากลมมรสุม', 'มีแม่น้ำคงคาไหลผ่าน'], ok: 0, hint: 'รายได้จากปิโตรเลียมและการจัดการน้ำ (โอเอซิส/กลั่นน้ำทะเล) ทำให้เกิดสังคมเมือง >70%' },
            { q: 'บริเวณใดเป็นอู่ข้าวอู่น้ำเก่าแก่ที่มีแม่น้ำไทกริส-ยูเฟรทีสไหลผ่าน?', opts: ['ที่ราบเมโสโปเตเมีย', 'ทะเลทรายรูบัลคอลี', 'เทือกเขาซากรอส'], ok: 0, hint: 'เมโสโปเตเมีย (ในอิรัก) เป็นที่ราบลุ่มน้ำอุดมสมบูรณ์รูปพระจันทร์เสี้ยว' }
          ]
        }, onComplete);
      case 'monsoon_planner':
        return renderMonsoonPlanner(stage, onComplete);
      case 'asean_hub':
        return renderDecisionSim(stage, {
          intro: 'สำรวจจุดยุทธศาสตร์ทางทะเล <strong>ช่องแคบมะละกา</strong> และ <strong>ระเบียงเศรษฐกิจ GMS</strong> ในเอเชียตะวันออกเฉียงใต้',
          scenarios: [
            { q: 'สิงคโปร์มีพื้นที่เกษตรน้อยแต่มีเศรษฐกิจมั่งคั่งมากที่สุดแห่งหนึ่งในเอเชีย เพราะใช้ประโยชน์จากทำเลใด?', opts: ['จุดยุทธศาสตร์ช่องแคบมะละกา เชื่อมการค้าทางเรือระหว่างมหาสมุทรอินเดียกับแปซิฟิก', 'มีแหล่งน้ำมันดิบมากที่สุดในโลก', 'เป็นประเทศเดียวที่ไม่มีทางออกทะเล'], ok: 0, hint: 'ช่องแคบมะละกาเป็นเส้นทางเดินเรือขนส่งสินค้าที่สำคัญที่สุดของโลกสายหนึ่ง' },
            { q: 'หากต้องการขนส่งสินค้าจากเมืองดานัง (เวียดนาม) ผ่านลาวและไทยไปยังทะเลอันดามัน (เมาะละแหม่ง เมียนมา) ควรใช้เส้นทางใด?', opts: ['ระเบียงเศรษฐกิจตะวันออก-ตะวันตก (East-West Economic Corridor)', 'เส้นทางสายไหมทางทะเล', 'ทางรถไฟสายทรานส์ไซบีเรีย'], ok: 0, hint: 'ระเบียงเศรษฐกิจตะวันออก-ตะวันตกในกรอบ GMS เชื่อมสองมหาสมุทร' }
          ]
        }, onComplete);
      case 'megacity_analyzer':
        return renderDecisionSim(stage, {
          intro: 'วิเคราะห์ปัจจัยการเกิดมหานครเศรษฐกิจ (<strong>โตเกียว โซล เซี่ยงไฮ้</strong>) ในภูมิภาคเอเชียตะวันออก',
          scenarios: [
            { q: 'เหตุใดเมืองเซี่ยงไฮ้ (28.5 ล้านคน) จึงเติบโตเป็นศูนย์กลางพาณิชยกรรมและท่าเรือตู้สินค้าอันดับ 1 ของโลก?', opts: ['ตั้งอยู่ปากแม่น้ำฉางเจียง เชื่อมการขนส่งทางน้ำภายในประเทศจีนกับมหาสมุทรแปซิฟิก', 'ตั้งอยู่บนยอดเขาสูง 4,500 เมตร', 'อยู่กลางทะเลทรายโกบี'], ok: 0, hint: 'ทำเลปากแม่น้ำฉางเจียงเอื้อต่อท่าเรือน้ำลึกและการกระจายสินค้าสู่พื้นที่ตอนใน' },
            { q: 'ญี่ปุ่นและเกาหลีใต้ชดเชยข้อจำกัดด้านพื้นที่และทรัพยากรแร่ธรรมชาติด้วยปัจจัยใด?', opts: ['การพัฒนาแรงงานคุณภาพสูง เทคโนโลยีขั้นสูง และส่งออกวัฒนธรรม (Soft Power)', 'การขยายพื้นที่ทะเลทราย', 'การพึ่งพาการส่งออกข้าวเจ้าเป็นหลัก'], ok: 0, hint: 'นวัตกรรมยานยนต์ไฟฟ้า อิเล็กทรอนิกส์ และสื่อบันเทิงสร้างมูลค่าเพิ่มสูง' }
          ]
        }, onComplete);
    }
  }

  /* ---------------------------------------------------------
     1.1 Geo-Locator & Boundary Drag-and-Drop (+ Tap fallback)
     --------------------------------------------------------- */
  function renderGeoLocator(stage, onComplete) {
    const targets = [
      { id: 'north', label: 'ทิศเหนือ (77°45\' N)', expected: 'แหลมเชลยูสกิน / ม.อาร์กติก', hint: 'ทิศเหนือสุดของเอเชียอยู่ที่ 77°45\' N ติดมหาสมุทรอาร์กติก' },
      { id: 'south', label: 'ทิศใต้ (10°30\' S)', expected: 'เกาะรอตี / ม.อินเดีย', hint: 'ทิศใต้สุดอยู่ที่ละติจูดใต้ 10°30\' S ในหมู่เกาะอินโดนีเซีย' },
      { id: 'east', label: 'ทิศตะวันออก (169°40\' W)', expected: 'แหลมเดจนอวา / ม.แปซิฟิก', hint: 'ทิศตะวันออกสุดอยู่ที่ลองจิจูด 169°40\' W ติดมหาสมุทรแปซิฟิก' },
      { id: 'west', label: 'ทิศตะวันตก (26°04\' E)', expected: 'แหลมบาบา / ทะเลเมดิเตอร์เรเนียน', hint: 'ทิศตะวันตกสุดอยู่ที่ 26°04\' E ในประเทศตุรกี' },
      { id: 'region', label: 'ภูมิภาคของประเทศไทย', expected: 'เอเชียตะวันออกเฉียงใต้', hint: 'ไทยอยู่ในภูมิภาคที่มี 11 ประเทศทั้งภาคพื้นทวีปและหมู่เกาะ' }
    ];
    const chips = [
      'แหลมบาบา / ทะเลเมดิเตอร์เรเนียน',
      'เอเชียตะวันออกเฉียงใต้',
      'แหลมเชลยูสกิน / ม.อาร์กติก',
      'แหลมเดจนอวา / ม.แปซิฟิก',
      'เกาะรอตี / ม.อินเดีย'
    ];

    let selectedChip = null;
    const placed = {};

    stage.innerHTML = `
      <p>ลากป้ายพิกัดและอาณาเขต (หรือ<strong>แตะป้ายแล้วแตะช่องเป้าหมาย</strong>) ไปวางให้ถูกต้อง:</p>
      <div class="geo-drop-board">
        <div id="geo-zones" style="display:flex;flex-direction:column;gap:8px;"></div>
        <div>
          <div style="font-size:0.85rem;font-weight:700;margin-bottom:8px;color:var(--text-secondary);">ป้ายพิกัดและอาณาเขต:</div>
          <div id="geo-chips" style="display:flex;flex-wrap:wrap;gap:8px;"></div>
        </div>
      </div>
      <div id="geo-hint" class="feedback-banner hidden"></div>
    `;

    const zonesEl = stage.querySelector('#geo-zones');
    const chipsEl = stage.querySelector('#geo-chips');
    const hintEl = stage.querySelector('#geo-hint');

    function showHint(ok, msg) {
      hintEl.className = `feedback-banner ${ok ? 'ok' : 'err'}`;
      hintEl.textContent = msg;
      hintEl.classList.remove('hidden');
    }

    function tryPlace(zoneId, chipValue) {
      const target = targets.find((t) => t.id === zoneId);
      if (!target || placed[zoneId]) return;
      if (chipValue === target.expected) {
        placed[zoneId] = chipValue;
        selectedChip = null;
        AsiaAudio.playCorrectSound(true);
        showHint(true, `ถูกต้อง! ${target.label} คือ ${chipValue}`);
        renderBoard();
        if (Object.keys(placed).length === targets.length) {
          showHint(true, 'ยอดเยี่ยม! คุณระบุพิกัด อาณาเขต และภูมิภาคครบทั้ง 5 จุดแล้ว');
          onComplete();
        }
      } else {
        AsiaAudio.playWrongSound();
        showHint(false, `คำบอกใบ้ AI: "${chipValue}" ยังไม่ตรงกับ ${target.label} — ${target.hint}`);
      }
    }

    function renderBoard() {
      zonesEl.innerHTML = '';
      targets.forEach((t) => {
        const z = document.createElement('div');
        z.className = `drop-zone ${placed[t.id] ? 'filled' : ''}`;
        z.innerHTML = `<span><strong>${t.label}</strong></span><span>${placed[t.id] ? '✓ ' + placed[t.id] : 'วางที่นี่'}</span>`;
        z.addEventListener('dragover', (e) => e.preventDefault());
        z.addEventListener('drop', (e) => {
          e.preventDefault();
          const val = e.dataTransfer.getData('text/plain');
          tryPlace(t.id, val);
        });
        z.addEventListener('click', () => {
          if (selectedChip) tryPlace(t.id, selectedChip);
        });
        zonesEl.appendChild(z);
      });

      chipsEl.innerHTML = '';
      const usedVals = Object.values(placed);
      chips.forEach((c) => {
        if (usedVals.includes(c)) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `draggable-chip ${selectedChip === c ? 'selected-chip' : ''}`;
        btn.draggable = true;
        btn.textContent = c;
        btn.addEventListener('dragstart', (e) => e.dataTransfer.setData('text/plain', c));
        btn.addEventListener('click', () => {
          AsiaAudio.playClickSound();
          selectedChip = selectedChip === c ? null : c;
          renderBoard();
        });
        chipsEl.appendChild(btn);
      });
    }
    renderBoard();
  }

  /* ---------------------------------------------------------
     1.2 3D Landform Explorer & Impact Matcher
     --------------------------------------------------------- */
  function renderLandform3D(stage, onComplete) {
    const models = [
      { id: 'plain', name: '1. ที่ราบ (Plain)', ex: 'ลุ่มน้ำคงคา, ฉางเจียง, โขง', color: '#4ade80', h: [10, 10, 12, 10, 10], impact: 'ดินตะกอนอุดมสมบูรณ์ คมนาคมสะดวก เหมาะตั้งเมืองและปลูกข้าว (โอกาสสูง)' },
      { id: 'plateau', name: '2. ที่ราบสูงระดับต่ำ', ex: 'เดกกัน, อาหรับ, อิหร่าน', color: '#fbbf24', h: [10, 38, 40, 38, 12], impact: 'เป็นที่สูงลาดเอียง มักแห้งแล้งในเขตอับฝน ต้องใช้น้ำใต้ดิน/ชลประทาน' },
      { id: 'mountain', name: '3. เทือกเขาสูง', ex: 'หิมาลัย, ชุมเขาปามีร์, ทิเบต', color: '#94a3b8', h: [15, 65, 95, 70, 20], impact: 'เป็นต้นน้ำสำคัญแต่เดินทางลำบาก อากาศหนาวจัด ประชากรเบาบาง' },
      { id: 'basin', name: '4. แอ่งแผ่นดิน', ex: 'แอ่งทาริม, แอ่งเสฉวน', color: '#fdba74', h: [55, 22, 16, 22, 58], impact: 'มีเขาล้อมรอบ หากมีแม่น้ำไหลผ่านจะเป็นแหล่งเกษตร (แอ่งเสฉวน) แต่หากอับลมจะเป็นทะเลทราย (แอ่งทาริม)' },
      { id: 'island', name: '5. เกาะและหมู่เกาะ', ex: 'ญี่ปุ่น, อินโดนีเซีย, ฟิลิปปินส์', color: '#34d399', h: [4, 52, 8, 46, 4], impact: 'ดินภูเขาไฟอุดมสมบูรณ์ การเดินเรือสะดวก แต่เสี่ยงภูเขาไฟและแผ่นดินไหว' }
    ];
    let current = models[0];
    let angle = 25;
    let matchedCount = 0;

    stage.innerHTML = `
      <p>เลือกแบบจำลองภูมิประเทศ 3D และจับคู่ผลกระทบต่อการดำรงชีวิตของมนุษย์:</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;" id="lf-btns"></div>
      <div class="diagram-box" style="background:linear-gradient(180deg,#e0f2fe,#f8fafc);">
        <canvas id="lf-canvas" width="520" height="200" style="max-width:100%;"></canvas>
        <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-top:8px;">
          <label style="font-size:0.85rem;font-weight:600;">หมุนมุมมอง 3D:
            <input type="range" id="lf-rot" min="10" max="75" value="25" />
          </label>
        </div>
        <p id="lf-info" style="margin:8px 0 0;font-size:0.9rem;font-weight:600;"></p>
      </div>
      <div id="lf-quiz" style="margin-top:12px;"></div>
    `;

    const btnsEl = stage.querySelector('#lf-btns');
    const canvas = stage.querySelector('#lf-canvas');
    const ctx = canvas.getContext('2d');
    const infoEl = stage.querySelector('#lf-info');
    const rotEl = stage.querySelector('#lf-rot');
    const quizEl = stage.querySelector('#lf-quiz');

    function draw3D() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const baseY = 165;
      const tilt = angle / 100;
      const cols = current.h;
      const w = 74;
      const startX = 70;

      cols.forEach((val, i) => {
        const x = startX + i * w;
        const h = val * 1.15;
        const dx = 32 * tilt;
        const dy = -26 * tilt;

        // Front face
        ctx.fillStyle = current.color;
        ctx.beginPath();
        ctx.moveTo(x, baseY);
        ctx.lineTo(x, baseY - h);
        ctx.lineTo(x + w - 4, baseY - h);
        ctx.lineTo(x + w - 4, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.18)';
        ctx.stroke();

        // Top 3D face
        ctx.fillStyle = '#ffffff55';
        ctx.beginPath();
        ctx.moveTo(x, baseY - h);
        ctx.lineTo(x + dx, baseY - h + dy);
        ctx.lineTo(x + w - 4 + dx, baseY - h + dy);
        ctx.lineTo(x + w - 4, baseY - h);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Side 3D face
        ctx.fillStyle = 'rgba(0,0,0,0.12)';
        ctx.beginPath();
        ctx.moveTo(x + w - 4, baseY - h);
        ctx.lineTo(x + w - 4 + dx, baseY - h + dy);
        ctx.lineTo(x + w - 4 + dx, baseY + dy);
        ctx.lineTo(x + w - 4, baseY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
      infoEl.textContent = `${current.name} (${current.ex}) — ${current.impact}`;
    }

    models.forEach((m) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn btn-sm btn-secondary';
      b.textContent = m.name;
      b.addEventListener('click', () => {
        AsiaAudio.playClickSound();
        current = m;
        draw3D();
      });
      btnsEl.appendChild(b);
    });

    rotEl.addEventListener('input', (e) => {
      angle = Number(e.target.value);
      draw3D();
    });
    draw3D();

    // Quick Impact Matcher mission
    const tasks = [
      { prompt: 'ภารกิจวิเคราะห์: ลักษณะภูมิประเทศใดมีดินภูเขาไฟอุดมสมบูรณ์แต่เสี่ยงต่อแผ่นดินไหวและภูเขาไฟปะทุ?', ans: '5. เกาะและหมู่เกาะ' },
      { prompt: 'ภารกิจวิเคราะห์: ลักษณะภูมิประเทศใดเป็นต้นกำเนิดแม่น้ำสายใหญ่ แต่การคมนาคมลำบากและอากาศหนาวเย็น?', ans: '3. เทือกเขาสูง' }
    ];
    let stepIdx = 0;
    function renderTask() {
      if (stepIdx >= tasks.length) {
        quizEl.innerHTML = `<div class="feedback-banner ok">✓ ผ่านภารกิจวิเคราะห์ผลกระทบภูมิประเทศครบถ้วนแล้ว!</div>`;
        onComplete();
        return;
      }
      const t = tasks[stepIdx];
      quizEl.innerHTML = `
        <div class="question-box">
          <div class="question-prompt">${t.prompt}</div>
          <div class="word-bank" style="margin-top:10px;">
            ${models.map((m) => `<button type="button" class="word-chip" data-ans="${m.name}">${m.name}</button>`).join('')}
          </div>
          <div id="lf-fb" class="feedback-banner hidden"></div>
        </div>
      `;
      quizEl.querySelectorAll('.word-chip').forEach((btn) => {
        btn.addEventListener('click', () => {
          const fb = quizEl.querySelector('#lf-fb');
          if (btn.dataset.ans === t.ans) {
            AsiaAudio.playCorrectSound(true);
            stepIdx++;
            matchedCount++;
            setTimeout(renderTask, 650);
          } else {
            AsiaAudio.playWrongSound();
            fb.className = 'feedback-banner err';
            fb.textContent = 'ยังไม่ตรง ลองกดดูแบบจำลอง 3D ด้านบนแล้ววิเคราะห์อีกครั้ง';
            fb.classList.remove('hidden');
          }
        });
      });
    }
    renderTask();
  }

  /* ---------------------------------------------------------
     1.3 Climate & Vegetation Zone Simulator (11 Zones)
     --------------------------------------------------------- */
  function renderClimateSim(stage, onComplete) {
    stage.innerHTML = `
      <p>ปรับแถบสไลเดอร์ทั้ง 4 ปัจจัยเพื่อจำลองเขตภูมิอากาศจาก <strong>11 เขต</strong> และพืชพรรณธรรมชาติ:</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;margin-bottom:16px;">
        <div class="meta-box">
          <label class="form-label">อุณหภูมิ / ละติจูด (<span id="val-lat">27</span>°C)</label>
          <input type="range" id="sl-lat" min="-10" max="34" value="27" style="width:100%" />
        </div>
        <div class="meta-box">
          <label class="form-label">ระยะใกล้ทะเล / ความชื้น (<span id="val-sea">90</span>%)</label>
          <input type="range" id="sl-sea" min="5" max="100" value="90" style="width:100%" />
        </div>
        <div class="meta-box">
          <label class="form-label">ความสูงพื้นที่ (<span id="val-alt">100</span> ม.)</label>
          <input type="range" id="sl-alt" min="0" max="5000" step="100" value="100" style="width:100%" />
        </div>
        <div class="meta-box">
          <label class="form-label">อิทธิพลลมมรสุม (<span id="val-mon">80</span>%)</label>
          <input type="range" id="sl-mon" min="0" max="100" value="80" style="width:100%" />
        </div>
      </div>
      <div id="clim-result" class="apple-card" style="background:#f8fafc;padding:18px;"></div>
      <div style="margin-top:14px;text-align:right;">
        <button type="button" id="clim-done-btn" class="btn btn-primary btn-sm">✓ บันทึกผลการทดลองจำลองภูมิอากาศ</button>
      </div>
    `;

    const slLat = stage.querySelector('#sl-lat');
    const slSea = stage.querySelector('#sl-sea');
    const slAlt = stage.querySelector('#sl-alt');
    const slMon = stage.querySelector('#sl-mon');
    const resEl = stage.querySelector('#clim-result');

    function computeZone() {
      const t = Number(slLat.value);
      const sea = Number(slSea.value);
      const alt = Number(slAlt.value);
      const mon = Number(slMon.value);

      stage.querySelector('#val-lat').textContent = t;
      stage.querySelector('#val-sea').textContent = sea;
      stage.querySelector('#val-alt').textContent = alt;
      stage.querySelector('#val-mon').textContent = mon;

      let zone = '';
      let veg = '';
      let place = '';
      let icon = '🌿';

      if (alt >= 2500) {
        zone = '11. เขตภูมิอากาศแบบที่สูง (Highland: H)';
        veg = 'พืชเปลี่ยนตามระดับความสูง (ป่าละเมาะ -> ป่าสน -> ทุ่งหญ้าบนเขาสูง)';
        place = 'ทิเบต เนปาล ภูฏาน';
        icon = '🏔️';
      } else if (t <= -2) {
        zone = '10. เขตภูมิอากาศแบบทุนดรา (Tundra: ET)';
        veg = 'มอสส์ และไลเคน (ฤดูหนาวยาว 9-10 เดือน)';
        place = 'ชายฝั่งมหาสมุทรอาร์กติกของรัสเซีย';
        icon = '❄️';
      } else if (t <= 4) {
        zone = '9. เขตภูมิอากาศแบบกึ่งอาร์กติก (Subarctic: Df)';
        veg = 'ป่าสนไทกา (Taiga) ไม้เนื้ออ่อน';
        place = 'ไซบีเรีย ประเทศรัสเซีย';
        icon = '🌲';
      } else if (sea < 25 && t >= 22) {
        zone = '4. เขตภูมิอากาศแบบทะเลทรายเขตร้อน (BW)';
        veg = 'ไม้พุ่มหนาม กระบองเพชร อินทผลัมในโอเอซิส';
        place = 'ซาอุดีอาระเบีย อิรัก คูเวต';
        icon = '🏜️';
      } else if (sea < 25) {
        zone = '5. เขตภูมิอากาศแบบทะเลทรายเขตอบอุ่น';
        veg = 'ทุ่งหญ้าสั้น (สเตปป์) ป่าแคระ กระบองเพชร';
        place = 'มองโกเลีย คาซัคสถาน ตะวันตกของจีน';
        icon = '🐪';
      } else if (t >= 25 && sea >= 75 && mon < 50) {
        zone = '1. เขตภูมิอากาศแบบแถบศูนย์สูตร (Af)';
        veg = 'ป่าดิบชื้นไม่ผลัดใบ ไม้สูงเรือนยอดเกิน 20 ม. เช่น ตะเคียน หวาย';
        place = 'อินโดนีเซีย มาเลเซีย สิงคโปร์ บรูไน';
        icon = '🌴';
      } else if (t >= 24 && mon >= 60) {
        zone = '2. เขตภูมิอากาศแบบมรสุม (Am)';
        veg = 'ป่าดิบชื้นไม้เนื้อแข็ง (ยาง มะค่า ประดู่ ตะเคียน)';
        place = 'ภาคใต้ไทย เวียดนามกลาง ตต.เฉียงใต้อินเดีย';
        icon = '🌧️';
      } else if (t >= 23 && mon >= 30) {
        zone = '3. เขตภูมิอากาศแบบสะวันนา (Aw)';
        veg = 'ป่าโปร่งสลับทุ่งหญ้าเขตร้อน (สัก ประดู่ แดง ไผ่)';
        place = 'ไทย ลาว เมียนมา กัมพูชา';
        icon = '🌾';
      } else if (t >= 15 && sea >= 40 && mon < 35) {
        zone = '6. เขตภูมิอากาศแบบเมดิเตอร์เรเนียน (Cs)';
        veg = 'พืชเปลือกหนา ใบเล็กผิวมัน (มะกอก องุ่น ส้ม ซีดาร์)';
        place = 'ตุรกี ซีเรีย เลบานอน อิสราเอล';
        icon = '🫒';
      } else if (t >= 13) {
        zone = '7. เขตภูมิอากาศแบบอบอุ่นชื้น (Cf)';
        veg = 'ป่าไม้ใบกว้างและใบแหลม (โอ๊ค สน)';
        place = 'จีนตะวันออก ญี่ปุ่นตอนใต้ ไต้หวันเหนือ';
        icon = '🍁';
      } else {
        zone = '8. เขตภูมิอากาศแบบชื้นภาคพื้นทวีป (Dw)';
        veg = 'ไม้เนื้ออ่อน โอ๊ค สปรูซ สลับทุ่งหญ้า';
        place = 'จีน ตอ.เฉียงเหนือ เกาหลี ญี่ปุ่นตอนเหนือ';
        icon = '🍂';
      }

      resEl.innerHTML = `
        <div style="display:flex;align-items:center;gap:14px;">
          <div style="font-size:2.6rem;">${icon}</div>
          <div>
            <h4 style="margin:0;color:var(--accent);">${zone}</h4>
            <p style="margin:4px 0;"><strong>พืชพรรณธรรมชาติ:</strong> ${veg}</p>
            <p style="margin:0;font-size:0.88rem;color:var(--text-secondary);"><strong>บริเวณที่พบ:</strong> ${place}</p>
          </div>
        </div>
      `;
    }

    [slLat, slSea, slAlt, slMon].forEach((s) => s.addEventListener('input', computeZone));
    computeZone();

    stage.querySelector('#clim-done-btn').addEventListener('click', () => {
      AsiaAudio.playCorrectSound(true);
      onComplete();
    });
  }

  /* ---------------------------------------------------------
     1.4 Settlement & Resource Optimization Challenge
     --------------------------------------------------------- */
  function renderSettlementSim(stage, onComplete) {
    const sites = [
      { id: 'river', name: 'ที่ราบลุ่มแม่น้ำ (ดินตะกอน + น้ำจืด)', score: 95, ok: true, advice: 'ดีเยี่ยม! ดินอุดมสมบูรณ์และมีน้ำใช้เกษตรกรรมและคมนาคม ควรอนุรักษ์พื้นที่ต้นน้ำและควบคุมน้ำเสียจากชุมชน' },
      { id: 'volcano', name: 'ลาดเชิงเขาภูเขาไฟ (ดินภูเขาไฟแร่ธาตุสูง)', score: 80, ok: true, advice: 'ดีมากด้านเกษตรกรรม! แต่ต้องวางแผนเตือนภัยแผ่นดินไหว-ภูเขาไฟ และสร้างอาคารต้านแรงสั่นสะเทือน' },
      { id: 'desert', name: 'ทะเลทรายลึกห่างไกลโอเอซิส', score: 35, ok: false, advice: 'ไม่เหมาะสม! ขาดแคลนน้ำและดินขาดอินทรียวัตถุ หากจำเป็นต้องตั้งชุมชน ต้องใช้ระบบชลประทานน้ำหยดหรือกลั่นน้ำทะเล' },
      { id: 'highland', name: 'ยอดเขาสูง > 4,500 ม. (ชั้นดินบาง)', score: 40, ok: false, advice: 'ไม่เหมาะสม! อากาศหนาวจัด ออกซิเจนเบาบาง ชั้นดินบางเสี่ยงพังทลาย ควรอนุรักษ์เป็นพื้นที่ป่าต้นน้ำ' }
    ];

    stage.innerHTML = `
      <p>สวมบทบาทนักวางผังเมือง เลือกทำเลตั้งถิ่นฐานที่เหมาะสมและยั่งยืนที่สุดบนแผนที่ทรัพยากร:</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:12px 0;" id="settle-grid"></div>
      <div id="settle-fb" class="feedback-banner hidden"></div>
    `;
    const grid = stage.querySelector('#settle-grid');
    const fb = stage.querySelector('#settle-fb');

    sites.forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.innerHTML = `📍 ${s.name}`;
      btn.addEventListener('click', () => {
        if (s.ok) {
          AsiaAudio.playCorrectSound(true);
          fb.className = 'feedback-banner ok';
          fb.innerHTML = `<strong>คะแนนความยั่งยืน: ${s.score}/100</strong><br>${s.advice}`;
          fb.classList.remove('hidden');
          onComplete();
        } else {
          AsiaAudio.playWrongSound();
          fb.className = 'feedback-banner err';
          fb.innerHTML = `<strong>คะแนนความยั่งยืน: ${s.score}/100</strong><br>${s.advice} (ลองเลือกทำเลที่อุดมสมบูรณ์กว่านี้)`;
          fb.classList.remove('hidden');
        }
      });
      grid.appendChild(btn);
    });
  }

  /* ---------------------------------------------------------
     1.5 Interactive Population Pyramid & Trend Analyzer
     --------------------------------------------------------- */
  function renderPopPyramid(stage, onComplete) {
    stage.innerHTML = `
      <p>ทดลองปรับสัดส่วนประชากร 3 ช่วงวัย เพื่อวิเคราะห์ผลกระทบทางสังคมและเศรษฐกิจในอนาคต:</p>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:14px;">
        <div class="meta-box">
          <label class="form-label">วัยเด็ก (<span id="p-c">25</span>%)</label>
          <input type="range" id="sl-pc" min="10" max="45" value="25" style="width:100%" />
        </div>
        <div class="meta-box">
          <label class="form-label">วัยทำงาน (<span id="p-w">65</span>%)</label>
          <input type="range" id="sl-pw" min="35" max="75" value="65" style="width:100%" />
        </div>
        <div class="meta-box">
          <label class="form-label">ผู้สูงอายุ (<span id="p-o">10</span>%)</label>
          <input type="range" id="sl-po" min="4" max="35" value="10" style="width:100%" />
        </div>
      </div>
      <div class="diagram-box" id="pyr-bars"></div>
      <div id="pyr-analysis" class="feedback-banner ok"></div>
      <div style="margin-top:12px;text-align:right;">
        <button type="button" id="pyr-done" class="btn btn-primary btn-sm">✓ ยืนยันการวิเคราะห์โครงสร้างประชากร</button>
      </div>
    `;

    const cEl = stage.querySelector('#sl-pc');
    const wEl = stage.querySelector('#sl-pw');
    const oEl = stage.querySelector('#sl-po');
    const barsEl = stage.querySelector('#pyr-bars');
    const anaEl = stage.querySelector('#pyr-analysis');

    function update() {
      const c = Number(cEl.value);
      const w = Number(wEl.value);
      const o = Number(oEl.value);
      stage.querySelector('#p-c').textContent = c;
      stage.querySelector('#p-w').textContent = w;
      stage.querySelector('#p-o').textContent = o;

      barsEl.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:8px;align-items:center;">
          <div style="width:${o * 7}px;max-width:90%;background:#a78bfa;color:#fff;padding:6px 10px;border-radius:8px;font-size:0.85rem;font-weight:700;">ผู้สูงอายุ (${o}%)</div>
          <div style="width:${w * 4.5}px;max-width:95%;background:#34d399;color:#064e3b;padding:8px 10px;border-radius:8px;font-size:0.88rem;font-weight:700;">วัยทำงาน (${w}%)</div>
          <div style="width:${c * 6}px;max-width:90%;background:#38bdf8;color:#0c4a6e;padding:6px 10px;border-radius:8px;font-size:0.85rem;font-weight:700;">วัยเด็ก (${c}%)</div>
        </div>
      `;

      if (o >= 20) {
        anaEl.innerHTML = '<strong>ผลกระทบ (สังคมผู้สูงอายุ เช่น ญี่ปุ่น):</strong> ขาดแคลนแรงงานวัยทำงาน รัฐต้องเพิ่มงบสวัสดิการและสาธารณสุขผู้สูงอายุ และนำหุ่นยนต์/AI มาช่วยผลิต';
      } else if (c >= 30) {
        anaEl.innerHTML = '<strong>ผลกระทบ (ประชากรวัยเด็กสูง เช่น เอเชียกลาง):</strong> ต้องเร่งลงทุนด้านการศึกษา โรงเรียน และสร้างงานรองรับคลื่นแรงงานรุ่นใหม่ในอีก 10-15 ปี';
      } else {
        anaEl.innerHTML = '<strong>ผลกระทบ (วัยทำงานเป็นกำลังหลัก):</strong> เป็นช่วงโอกาสทองทางเศรษฐกิจ (Demographic Dividend) ควรส่งเสริมทักษะแรงงานและการออม';
      }
    }
    [cEl, wEl, oEl].forEach((el) => el.addEventListener('input', update));
    update();

    stage.querySelector('#pyr-done').addEventListener('click', () => {
      AsiaAudio.playCorrectSound(true);
      onComplete();
    });
  }

  /* ---------------------------------------------------------
     1.6 Cultural Diversity Virtual Exhibition & Roleplay
     --------------------------------------------------------- */
  function renderCultureExpo(stage, onComplete) {
    const rawOpts = [
      { text: 'ก. สั่งข้าวขาหมูและสเต๊กเนื้อวัวชุดเดียวกันให้ทุกคนรับประทาน', ok: false },
      { text: 'ข. จัดอาหารฮาลาลสำหรับเพื่อนมุสลิม อาหารมังสวิรัติ/ไม่มีเนื้อวัวสำหรับเพื่อนฮินดู และพูดคุยแลกเปลี่ยนวัฒนธรรมด้วยความเคารพ', ok: true },
      { text: 'ค. แยกเพื่อนต่างศาสนาไปนั่งรับประทานอีกห้องหนึ่งเพื่อไม่ต้องปรับตัว', ok: false }
    ];
    const shuffledOpts = [...rawOpts].sort(() => Math.random() - 0.5);

    stage.innerHTML = `
      <p><strong>บทบาทสมมติ (Roleplay Scenario):</strong> โรงเรียนจัดงานสัปดาห์วัฒนธรรมเอเชีย มีเพื่อนนักเรียนแลกเปลี่ยนจากอินโดนีเซีย (มุสลิม) อินเดีย (ฮินดู) และญี่ปุ่น (พุทธ-ชินโต) มาร่วมรับประทานอาหารกลางวัน นักเรียนควรจัดเตรียมเมนูและปฏิบัติตนอย่างไร?</p>
      <div class="options-area" id="cult-opts">
        ${shuffledOpts.map((o) => `<button type="button" class="option-btn" data-ok="${o.ok}">${o.text}</button>`).join('')}
      </div>
      <div id="cult-fb" class="feedback-banner hidden"></div>
    `;
    const fb = stage.querySelector('#cult-fb');
    stage.querySelectorAll('#cult-opts .option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.ok === 'true') {
          btn.classList.add('correct');
          AsiaAudio.playCorrectSound(true);
          fb.className = 'feedback-banner ok';
          fb.textContent = 'ยอดเยี่ยม! การคำนึงถึงข้อห้ามทางอาหารและเคารพความแตกต่างคือกุญแจของการอยู่ร่วมกันในสังคมพหุวัฒนธรรม';
          fb.classList.remove('hidden');
          onComplete();
        } else {
          btn.classList.add('wrong');
          stage.querySelectorAll('#cult-opts .option-btn').forEach((b) => {
            if (b.dataset.ok === 'true') b.classList.add('correct');
          });
          AsiaAudio.playWrongSound();
          fb.className = 'feedback-banner err';
          fb.textContent = 'ลองคิดใหม่นะ: ชาวมุสลิมงดเนื้อหมู (ทานอาหารฮาลาล) และชาวฮินดูเคารพโคจึงงดเนื้อวัว การใส่ใจความแตกต่างจะช่วยสร้างมิตรภาพที่ดี';
          fb.classList.remove('hidden');
        }
      });
    });
  }

  /* ---------------------------------------------------------
     1.7 Economic Location Finder & Supply Chain Decision
     --------------------------------------------------------- */
  function renderEconLocator(stage, onComplete) {
    renderDecisionSim(stage, {
      intro: 'สวมบทบาทนักลงทุน เลือกทำเลที่ตั้งกิจกรรมทางเศรษฐกิจให้เหมาะสมกับปัจจัยกายภาพและสังคม:',
      scenarios: [
        { q: 'โจทย์ 1: ต้องการตั้ง "โรงงานกลั่นน้ำมันและปิโตรเคมี" ควรเลือกทำเลใด?', opts: ['บริเวณรอบอ่าวเปอร์เซีย (เอเชียตะวันตกเฉียงใต้)', 'บนที่ราบสูงทิเบต', 'กลางทะเลทรายโกบี'], ok: 0, hint: 'อ่าวเปอร์เซียมีน้ำมันดิบสำรองมากที่สุดและติดทะเลสะดวกต่อการส่งออก' },
        { q: 'โจทย์ 2: ต้องการตั้ง "ศูนย์กระจายสินค้าและท่าเรือขนส่งทางทะเล" เชื่อมเอเชียกับโลก ควรเลือกทำเลใด?', opts: ['ปากแม่น้ำฉางเจียง (เซี่ยงไฮ้) หรือ ช่องแคบมะละกา (สิงคโปร์)', 'ประเทศลาวที่ไม่มีทางออกทะเล', 'เขตทุนดราในไซบีเรีย'], ok: 0, hint: 'ทำเลริมฝั่งทะเล/ปากแม่น้ำสายใหญ่ที่มีเส้นทางเดินเรือผ่านคือหัวใจของโลจิสติกส์' }
      ]
    }, onComplete);
  }

  /* ---------------------------------------------------------
     Shared Multi-Step Decision Simulator (used for Part 2 & 1.7)
     --------------------------------------------------------- */
  function renderDecisionSim(stage, cfg, onComplete) {
    let idx = 0;
    function renderStep() {
      if (idx >= cfg.scenarios.length) {
        stage.innerHTML = `<div class="feedback-banner ok">✓ เสร็จสิ้นกิจกรรมจำลองการตัดสินใจครบทุกสถานการณ์แล้ว!</div>`;
        onComplete();
        return;
      }
      const sc = cfg.scenarios[idx];
      const shuffledOpts = sc.opts.map((o, i) => ({ text: o, isCorrect: i === sc.ok }))
        .sort(() => Math.random() - 0.5);

      stage.innerHTML = `
        <p>${cfg.intro}</p>
        <div class="question-box">
          <div class="question-prompt">${sc.q}</div>
          <div class="options-area" style="margin-top:10px;">
            ${shuffledOpts.map((o) => `<button type="button" class="option-btn" data-correct="${o.isCorrect}">${o.text}</button>`).join('')}
          </div>
          <div id="sim-fb" class="feedback-banner hidden"></div>
        </div>
      `;
      const fb = stage.querySelector('#sim-fb');
      stage.querySelectorAll('.option-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const isCorrect = btn.dataset.correct === 'true';
          if (isCorrect) {
            btn.classList.add('correct');
            AsiaAudio.playCorrectSound(true);
            fb.className = 'feedback-banner ok';
            fb.textContent = `ถูกต้อง! ${sc.hint}`;
            fb.classList.remove('hidden');
            idx++;
            setTimeout(renderStep, 900);
          } else {
            btn.classList.add('wrong');
            stage.querySelectorAll('.option-btn').forEach((b) => {
              if (b.dataset.correct === 'true') b.classList.add('correct');
            });
            AsiaAudio.playWrongSound();
            fb.className = 'feedback-banner err';
            fb.textContent = `ยังไม่เหมาะสม — คำแนะนำ: ${sc.hint}`;
            fb.classList.remove('hidden');
          }
        });
      });
    }
    renderStep();
  }

  /* ---------------------------------------------------------
     2.3 Monsoon & Agricultural Calendar Planner (South Asia)
     --------------------------------------------------------- */
  function renderMonsoonPlanner(stage, onComplete) {
    const rawOpts = [
      { text: 'ลมมรสุมตะวันตกเฉียงใต้ (พัดความชื้นจากมหาสมุทรอินเดีย ฝนตกชุก)', ok: true },
      { text: 'ลมมรสุมตะวันออกเฉียงเหนือ (ลมพัดจากแผ่นดิน อากาศแห้งแล้ง)', ok: false }
    ];
    const shuffledOpts = [...rawOpts].sort(() => Math.random() - 0.5);

    stage.innerHTML = `
      <p>วางแผนปฏิทินการเพาะปลูกในลุ่มน้ำคงคา (เอเชียใต้) ตามฤดูกาลลมมรสุม:</p>
      <div class="tabs-nav" style="margin-bottom:12px;">
        <button type="button" class="tab-btn active" id="mon-sw">🌧️ มรสุมตะวันตกเฉียงใต้ (มิ.ย.–ก.ย.)</button>
        <button type="button" class="tab-btn" id="mon-ne">☀️ มรสุมตะวันออกเฉียงเหนือ (พ.ย.–ก.พ.)</button>
      </div>
      <div id="mon-info" class="tab-panel" style="margin-bottom:14px;"></div>
      <div class="question-box">
        <div class="question-prompt">ภารกิจ: เกษตรกรในลุ่มน้ำคงคาควรเลือกปลูก "ข้าวเจ้าและปอกระเจา" (พืชต้องการน้ำมาก) ในช่วงลมมรสุมใด?</div>
        <div class="options-area" style="margin-top:10px;">
          ${shuffledOpts.map((o) => `<button type="button" class="option-btn" data-ok="${o.ok}">${o.text}</button>`).join('')}
        </div>
        <div id="mon-fb" class="feedback-banner hidden"></div>
      </div>
    `;
    const infoEl = stage.querySelector('#mon-info');
    const swBtn = stage.querySelector('#mon-sw');
    const neBtn = stage.querySelector('#mon-ne');

    function setTab(isSw) {
      swBtn.classList.toggle('active', isSw);
      neBtn.classList.toggle('active', !isSw);
      infoEl.innerHTML = isSw
        ? '<strong>มรสุมตะวันตกเฉียงใต้:</strong> พัดจากมหาสมุทรอินเดียเข้าสู่ฝั่ง นำฝนตกชุกมาก เหมาะแก่การปลูกข้าว ปอกระเจา ชา และต้องระวังอุทกภัยในบังกลาเทศ'
        : '<strong>มรสุมตะวันออกเฉียงเหนือ:</strong> พัดจากแผ่นดินเอเชียลงสู่มหาสมุทร อากาศแห้งและเย็น เหมาะเก็บเกี่ยวหรือปลูกพืชใช้น้ำน้อยและเตรียมรับมือภัยแล้ง';
    }
    setTab(true);
    swBtn.addEventListener('click', () => { AsiaAudio.playClickSound(); setTab(true); });
    neBtn.addEventListener('click', () => { AsiaAudio.playClickSound(); setTab(false); });

    const fb = stage.querySelector('#mon-fb');
    stage.querySelectorAll('.option-btn').forEach((b) => {
      b.addEventListener('click', () => {
        if (b.dataset.ok === 'true') {
          b.classList.add('correct');
          AsiaAudio.playCorrectSound(true);
          fb.className = 'feedback-banner ok';
          fb.textContent = 'ถูกต้อง! ลมมรสุมตะวันตกเฉียงใต้นำความชื้นและฝนชุกมาหล่อเลี้ยงลุ่มน้ำคงคา';
          fb.classList.remove('hidden');
          onComplete();
        } else {
          b.classList.add('wrong');
          stage.querySelectorAll('.option-btn').forEach((btn) => {
            if (btn.dataset.ok === 'true') btn.classList.add('correct');
          });
          AsiaAudio.playWrongSound();
          fb.className = 'feedback-banner err';
          fb.textContent = 'ยังไม่ถูก ลมมรสุมตะวันออกเฉียงเหนือพัดออกจากแผ่นดินจึงแห้งแล้ง';
          fb.classList.remove('hidden');
        }
      });
    });
  }

  global.AsiaActivities = { renderActivity };
})(window);
