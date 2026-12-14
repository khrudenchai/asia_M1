/* =========================================================
   Educational SVG Diagrams & Visual Models (Zero external images)
   ========================================================= */
(function (global) {
  function getDiagram(key) {
    switch (key) {
      case 'asia_bounds':
        return `
          <svg viewBox="0 0 680 380" width="100%" role="img" aria-label="แผนที่ทำเลที่ตั้งและอาณาเขตทวีปเอเชีย">
            <defs>
              <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#e0f2fe"/>
                <stop offset="100%" stop-color="#bae6fd"/>
              </linearGradient>
            </defs>
            <rect width="680" height="380" rx="16" fill="url(#oceanGrad)"/>
            <!-- Equator & Tropic -->
            <line x1="20" y1="305" x2="660" y2="305" stroke="#0284c7" stroke-dasharray="6,4" stroke-width="1.5"/>
            <text x="30" y="299" font-size="11" fill="#0369a1" font-weight="600">เส้นศูนย์สูตร (0°)</text>
            <line x1="20" y1="226" x2="660" y2="226" stroke="#64748b" stroke-dasharray="4,4" stroke-width="1"/>
            <text x="165" y="220" font-size="10" fill="#475569">เส้นทรอปิกออฟแคนเซอร์ (23.5°N)</text>

            <!-- Simplified Asia Continent Silhouette -->
            <path d="M125,175 L155,135 L210,95 L290,58 L395,52 L495,68 L560,78 L535,120 L515,165 L495,215 L440,255 L395,275 L345,250 L300,268 L265,240 L215,235 L165,245 L130,210 Z"
                  fill="#fde68a" stroke="#d97706" stroke-width="2"/>
            <!-- Islands (SE Asia & Japan) -->
            <ellipse cx="525" cy="180" rx="10" ry="26" transform="rotate(20 525 180)" fill="#fcd34d" stroke="#d97706" stroke-width="1.5"/>
            <ellipse cx="430" cy="318" rx="45" ry="12" fill="#fcd34d" stroke="#d97706" stroke-width="1.5"/>
            <circle cx="472" cy="278" r="10" fill="#fcd34d" stroke="#d97706" stroke-width="1.5"/>

            <!-- Oceans Labels -->
            <text x="340" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0369a1">ทิศเหนือ: มหาสมุทรอาร์กติก</text>
            <text x="340" y="362" text-anchor="middle" font-size="14" font-weight="700" fill="#0369a1">ทิศใต้: มหาสมุทรอินเดีย</text>
            <text x="605" y="195" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1">ทิศตะวันออก</text>
            <text x="605" y="213" text-anchor="middle" font-size="12" fill="#0369a1">ม.แปซิฟิก</text>
            <text x="72" y="188" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1">ทิศตะวันตก</text>
            <text x="72" y="206" text-anchor="middle" font-size="11" fill="#0369a1">ทะเลเมดิเตอร์เรเนียน</text>

            <!-- Extreme Points -->
            <circle cx="345" cy="54" r="6" fill="#e11d48"/>
            <rect x="265" y="65" width="160" height="34" rx="8" fill="#fff" stroke="#e11d48"/>
            <text x="345" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">เหนือสุด: แหลมเชลยูสกิน</text>
            <text x="345" y="93" text-anchor="middle" font-size="10" fill="#475569">77° 45' N</text>

            <circle cx="445" cy="326" r="6" fill="#e11d48"/>
            <rect x="375" y="305" width="140" height="34" rx="8" fill="#fff" stroke="#e11d48"/>
            <text x="445" y="320" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">ใต้สุด: เกาะรอตี</text>
            <text x="445" y="333" text-anchor="middle" font-size="10" fill="#475569">10° 30' S (อินโดนีเซีย)</text>

            <circle cx="560" cy="78" r="6" fill="#e11d48"/>
            <rect x="488" y="90" width="150" height="34" rx="8" fill="#fff" stroke="#e11d48"/>
            <text x="563" y="105" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">ตะวันออกสุด: แหลมเดจนอวา</text>
            <text x="563" y="118" text-anchor="middle" font-size="10" fill="#475569">169° 40' W</text>

            <circle cx="128" cy="175" r="6" fill="#e11d48"/>
            <rect x="36" y="122" width="144" height="34" rx="8" fill="#fff" stroke="#e11d48"/>
            <text x="108" y="137" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">ตะวันตกสุด: แหลมบาบา</text>
            <text x="108" y="150" text-anchor="middle" font-size="10" fill="#475569">26° 04' E (ตุรกี)</text>
          </svg>
        `;

      case 'asia_regions':
        return `
          <svg viewBox="0 0 680 360" width="100%" role="img" aria-label="แผนที่ 5 ภูมิภาคของทวีปเอเชีย">
            <rect width="680" height="360" rx="16" fill="#e0f2fe"/>
            <!-- Russia / North Note -->
            <path d="M160,60 L540,45 L560,95 L220,115 Z" fill="#e2e8f0" stroke="#94a3b8" stroke-dasharray="4,3"/>
            <text x="365" y="84" text-anchor="middle" font-size="12" fill="#475569" font-weight="600">รัสเซีย (ดินแดนคาบเกี่ยวทวีปยุโรป-เอเชีย ไม่จัดใน 5 ภูมิภาค)</text>

            <!-- Central Asia -->
            <path d="M190,115 L310,110 L325,165 L210,175 Z" fill="#f9a8d4" stroke="#be185d" stroke-width="1.8"/>
            <text x="255" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="#831843">1. เอเชียกลาง</text>
            <text x="255" y="160" text-anchor="middle" font-size="10" fill="#831843">(8 ประเทศ)</text>

            <!-- West / SW Asia -->
            <path d="M85,155 L210,175 L225,245 L130,255 L80,200 Z" fill="#fdba74" stroke="#c2410c" stroke-width="1.8"/>
            <text x="152" y="205" text-anchor="middle" font-size="12" font-weight="700" fill="#7c2d12">2. เอเชียตะวันตก</text>
            <text x="152" y="220" text-anchor="middle" font-size="12" font-weight="700" fill="#7c2d12">เฉียงใต้ (15+1)</text>

            <!-- South Asia -->
            <path d="M225,175 L335,175 L340,245 L285,285 L235,235 Z" fill="#c4b5fd" stroke="#6d28d9" stroke-width="1.8"/>
            <text x="285" y="220" text-anchor="middle" font-size="12" font-weight="700" fill="#4c1d95">3. เอเชียใต้</text>
            <text x="285" y="235" text-anchor="middle" font-size="10" fill="#4c1d95">(8 ประเทศ)</text>

            <!-- East Asia -->
            <path d="M315,110 L515,105 L535,195 L385,205 L335,175 Z" fill="#86efac" stroke="#15803d" stroke-width="1.8"/>
            <text x="425" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">5. เอเชียตะวันออก</text>
            <text x="425" y="169" text-anchor="middle" font-size="10" fill="#14532d">(5 ประเทศ + ไต้หวัน)</text>

            <!-- SE Asia -->
            <path d="M342,208 L458,210 L475,305 L350,315 L335,255 Z" fill="#fde047" stroke="#a16207" stroke-width="1.8"/>
            <text x="405" y="253" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">4. เอเชียตะวันออก</text>
            <text x="405" y="268" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">เฉียงใต้ (11 ประเทศ)</text>
          </svg>
        `;

      case 'landforms_5':
        return `
          <svg viewBox="0 0 680 250" width="100%" role="img" aria-label="แบบจำลองลักษณะภูมิประเทศ 5 แบบของทวีปเอเชีย">
            <rect width="680" height="250" rx="16" fill="#f8fafc"/>
            <!-- Sky & Sea -->
            <rect x="16" y="175" width="648" height="55" rx="8" fill="#bae6fd"/>
            <!-- 1. Plain -->
            <path d="M20,175 L125,175 L125,190 L20,190 Z" fill="#4ade80" stroke="#16a34a" stroke-width="1.5"/>
            <text x="72" y="155" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">1. ที่ราบ</text>
            <text x="72" y="168" text-anchor="middle" font-size="9.5" fill="#475569">ลุ่มน้ำคงคา/ฉางเจียง</text>

            <!-- 2. Hill & Low Plateau -->
            <path d="M125,175 L155,142 L245,142 L265,175 Z" fill="#fbbf24" stroke="#d97706" stroke-width="1.5"/>
            <text x="195" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">2. ที่ราบสูงระดับต่ำ</text>
            <text x="195" y="133" text-anchor="middle" font-size="9.5" fill="#475569">เดกกัน / อาหรับ</text>

            <!-- 3. High Mountains & Pamir/Tibet -->
            <path d="M265,175 L310,68 L345,105 L385,52 L425,105 L445,175 Z" fill="#a8a29e" stroke="#57534e" stroke-width="1.5"/>
            <polygon points="385,52 370,82 400,82" fill="#ffffff"/>
            <polygon points="310,68 298,94 322,94" fill="#ffffff"/>
            <text x="355" y="34" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">3. เทือกเขาสูง &amp; ที่ราบสูงทิเบต</text>
            <text x="355" y="47" text-anchor="middle" font-size="9.5" fill="#475569">หิมาลัย / ชุมเขาปามีร์</text>

            <!-- 4. Basin -->
            <path d="M445,175 L465,135 L495,165 L525,165 L550,135 L565,175 Z" fill="#fdba74" stroke="#ea580c" stroke-width="1.5"/>
            <text x="508" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">4. แอ่งแผ่นดิน</text>
            <text x="508" y="129" text-anchor="middle" font-size="9.5" fill="#475569">แอ่งทาริม / เสฉวน</text>

            <!-- 5. Islands / Volcanoes -->
            <path d="M585,185 L605,130 L625,185 Z" fill="#6ee7b7" stroke="#059669" stroke-width="1.5"/>
            <path d="M630,185 L646,145 L660,185 Z" fill="#6ee7b7" stroke="#059669" stroke-width="1.5"/>
            <circle cx="605" cy="126" r="4" fill="#ef4444"/>
            <text x="622" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">5. เกาะ/หมู่เกาะ</text>
            <text x="622" y="119" text-anchor="middle" font-size="9.5" fill="#475569">วงแหวนแห่งไฟ</text>
          </svg>
        `;

      case 'climate_factors':
        return `
          <svg viewBox="0 0 680 230" width="100%" role="img" aria-label="ปัจจัยควบคุมภูมิอากาศของทวีปเอเชีย">
            <rect width="680" height="230" rx="16" fill="#eff6ff"/>
            <g font-family="Noto Sans Thai, sans-serif">
              <rect x="20" y="20" width="150" height="86" rx="12" fill="#fff" stroke="#bfdbfe"/>
              <text x="95" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">1. ละติจูด</text>
              <text x="95" y="66" text-anchor="middle" font-size="10.5" fill="#475569">ใกล้ศูนย์สูตร = ร้อนชื้น</text>
              <text x="95" y="83" text-anchor="middle" font-size="10.5" fill="#475569">ใกล้ขั้วโลก = หนาวเย็น</text>

              <rect x="185" y="20" width="150" height="86" rx="12" fill="#fff" stroke="#bfdbfe"/>
              <text x="260" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">2. ความสูงพื้นที่</text>
              <text x="260" y="66" text-anchor="middle" font-size="10.5" fill="#475569">ยิ่งสูง ยิ่งหนาว</text>
              <text x="260" y="83" text-anchor="middle" font-size="10.5" fill="#475569">ทิเบต-หิมาลัยหนาวตลอดปี</text>

              <rect x="350" y="20" width="150" height="86" rx="12" fill="#fff" stroke="#bfdbfe"/>
              <text x="425" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">3. ใกล้-ไกลทะเล</text>
              <text x="425" y="66" text-anchor="middle" font-size="10.5" fill="#475569">ใกล้ทะเล = ชุ่มชื้น</text>
              <text x="425" y="83" text-anchor="middle" font-size="10.5" fill="#475569">ใจกลางทวีป = แห้งแล้ง</text>

              <rect x="515" y="20" width="145" height="86" rx="12" fill="#fff" stroke="#bfdbfe"/>
              <text x="587" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">4. ทิศทางลมประจำ</text>
              <text x="587" y="66" text-anchor="middle" font-size="10.5" fill="#475569">L (ต่ำ) = ยกตัวเกิดฝน</text>
              <text x="587" y="83" text-anchor="middle" font-size="10.5" fill="#475569">H (สูง) = แห้งแล้งฟ้าใส</text>

              <rect x="95" y="124" width="235" height="84" rx="12" fill="#fff" stroke="#bfdbfe"/>
              <text x="212" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">5. แนวทิวเขาขวางลม</text>
              <text x="212" y="170" text-anchor="middle" font-size="10.5" fill="#475569">ด้านหน้าเขารับฝนชุก (Windward)</text>
              <text x="212" y="187" text-anchor="middle" font-size="10.5" fill="#475569">ด้านหลังเขาเป็นเขตอับฝน (Rain shadow)</text>

              <rect x="350" y="124" width="235" height="84" rx="12" fill="#fff" stroke="#bfdbfe"/>
              <text x="467" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">6. กระแสน้ำ &amp; พายุหมุน</text>
              <text x="467" y="170" text-anchor="middle" font-size="10.5" fill="#475569">กระแสน้ำอุ่น = ชื้น / น้ำเย็น = แห้ง</text>
              <text x="467" y="187" text-anchor="middle" font-size="10.5" fill="#475569">ไต้ฝุ่น/ไซโคลน เพิ่มปริมาณฝน</text>
            </g>
          </svg>
        `;

      case 'resources_asia':
        return `
          <svg viewBox="0 0 680 220" width="100%" role="img" aria-label="ทรัพยากรธรรมชาติ 4 ประเภทหลักของทวีปเอเชีย">
            <rect width="680" height="220" rx="16" fill="#f0fdf4"/>
            <rect x="18" y="20" width="152" height="180" rx="14" fill="#fff" stroke="#86efac"/>
            <text x="94" y="50" text-anchor="middle" font-size="22">🌱</text>
            <text x="94" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">ทรัพยากรดิน (7 เขต)</text>
            <text x="94" y="98" text-anchor="middle" font-size="10.5" fill="#475569">• ดินลุ่มน้ำ (ปลูกข้าว)</text>
            <text x="94" y="116" text-anchor="middle" font-size="10.5" fill="#475569">• ดินภูเขาไฟ (แร่ธาตุสูง)</text>
            <text x="94" y="134" text-anchor="middle" font-size="10.5" fill="#475569">• ดินเขตอบอุ่น (ข้าวสาลี)</text>
            <text x="94" y="152" text-anchor="middle" font-size="10.5" fill="#475569">• ดินทะเลทราย/ที่สูง</text>

            <rect x="182" y="20" width="152" height="180" rx="14" fill="#fff" stroke="#7dd3fc"/>
            <text x="258" y="50" text-anchor="middle" font-size="22">💧</text>
            <text x="258" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1">ทรัพยากรน้ำ</text>
            <text x="258" y="98" text-anchor="middle" font-size="10.5" fill="#475569">• น้ำผิวดิน: ธารน้ำแข็ง</text>
            <text x="258" y="116" text-anchor="middle" font-size="10.5" fill="#475569">หิมาลัย/เทียนซาน</text>
            <text x="258" y="134" text-anchor="middle" font-size="10.5" fill="#475569">• น้ำใต้ดิน: โอเอซิส</text>
            <text x="258" y="152" text-anchor="middle" font-size="10.5" fill="#475569">• การกลั่นน้ำทะเล</text>

            <rect x="346" y="20" width="152" height="180" rx="14" fill="#fff" stroke="#a7f3d0"/>
            <text x="422" y="50" text-anchor="middle" font-size="22">🌲</text>
            <text x="422" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">ป่าไม้และสัตว์ป่า</text>
            <text x="422" y="98" text-anchor="middle" font-size="10.5" fill="#475569">1. ป่าเขตร้อน (>50% สัตว์)</text>
            <text x="422" y="116" text-anchor="middle" font-size="10.5" fill="#475569">2. ป่าเขตอบอุ่น (ผลัดใบ)</text>
            <text x="422" y="134" text-anchor="middle" font-size="10.5" fill="#475569">3. ป่าเขตกึ่งอาร์กติก</text>
            <text x="422" y="152" text-anchor="middle" font-size="10.5" fill="#475569">(ป่าสนไทกาในไซบีเรีย)</text>

            <rect x="510" y="20" width="152" height="180" rx="14" fill="#fff" stroke="#fcd34d"/>
            <text x="586" y="50" text-anchor="middle" font-size="22">⛽</text>
            <text x="586" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">แร่และพลังงาน</text>
            <text x="586" y="98" text-anchor="middle" font-size="10.5" fill="#475569">• ปิโตรเลียม: อ่าวเปอร์เซีย</text>
            <text x="586" y="116" text-anchor="middle" font-size="10.5" fill="#475569">• ยูเรเนียม: คาซัคสถาน</text>
            <text x="586" y="134" text-anchor="middle" font-size="10.5" fill="#475569">• ถ่านหิน/เหล็ก: จีน, อินเดีย</text>
            <text x="586" y="152" text-anchor="middle" font-size="10.5" fill="#475569">• อัญมณี/ทอง: เมียนมา, ฟิลิปปินส์</text>
          </svg>
        `;

      case 'population_chart':
        return `
          <svg viewBox="0 0 680 230" width="100%" role="img" aria-label="สัดส่วนประชากรวัยเด็ก วัยทำงาน วัยสูงอายุในทวีปเอเชีย">
            <rect width="680" height="230" rx="16" fill="#f8fafc"/>
            <text x="340" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">ร้อยละโครงสร้างประชากรแยกตามภูมิภาค (PRB 2022)</text>
            <!-- Legend -->
            <rect x="190" y="42" width="12" height="12" rx="3" fill="#38bdf8"/><text x="207" y="52" font-size="11" fill="#334155">วัยเด็ก</text>
            <rect x="275" y="42" width="12" height="12" rx="3" fill="#34d399"/><text x="292" y="52" font-size="11" fill="#334155">วัยทำงาน</text>
            <rect x="375" y="42" width="12" height="12" rx="3" fill="#a78bfa"/><text x="392" y="52" font-size="11" fill="#334155">วัยสูงอายุ</text>

            <!-- Bars -->
            ${[
              { name: 'เอเชียกลาง (78 ล้าน)', c: 31, w: 64, o: 5, y: 72 },
              { name: 'เอเชียตะวันตกเฉียงใต้ (294 ล้าน)', c: 28, w: 66, o: 6, y: 102 },
              { name: 'เอเชียใต้ (2,008 ล้าน)', c: 27, w: 67, o: 6, y: 132 },
              { name: 'เอเชียตะวันออกเฉียงใต้ (676 ล้าน)', c: 25, w: 67, o: 8, y: 162 },
              { name: 'เอเชียตะวันออก (1,674 ล้าน)', c: 18, w: 67, o: 15, y: 192 }
            ].map((r) => {
              const x0 = 230;
              const scale = 4.1;
              const wc = r.c * scale;
              const ww = r.w * scale;
              const wo = r.o * scale;
              return `
                <text x="220" y="${r.y + 15}" text-anchor="end" font-size="11" font-weight="600" fill="#334155">${r.name}</text>
                <rect x="${x0}" y="${r.y}" width="${wc}" height="20" rx="4" fill="#38bdf8"/>
                <text x="${x0 + wc / 2}" y="${r.y + 14}" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">${r.c}%</text>
                <rect x="${x0 + wc + 2}" y="${r.y}" width="${ww}" height="20" rx="4" fill="#34d399"/>
                <text x="${x0 + wc + 2 + ww / 2}" y="${r.y + 14}" text-anchor="middle" font-size="10" font-weight="700" fill="#064e3b">${r.w}%</text>
                <rect x="${x0 + wc + ww + 4}" y="${r.y}" width="${wo}" height="20" rx="4" fill="#a78bfa"/>
                <text x="${x0 + wc + ww + 4 + wo / 2}" y="${r.y + 14}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">${r.o}%</text>
              `;
            }).join('')}
          </svg>
        `;

      case 'culture_charts':
        return `
          <svg viewBox="0 0 680 220" width="100%" role="img" aria-label="สัดส่วนศาสนาและกลุ่มเชื้อชาติในทวีปเอเชีย">
            <rect width="680" height="220" rx="16" fill="#fff7ed"/>
            <text x="175" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#9a3412">สัดส่วนการนับถือศาสนาในเอเชีย</text>
            <!-- Horizontal Stacked Bar for Religions -->
            <g transform="translate(28, 46)">
              <rect x="0" y="0" width="79" height="32" rx="4" fill="#f59e0b"/><text x="39" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">อิสลาม 26.4%</text>
              <rect x="81" y="0" width="67" height="32" rx="4" fill="#10b981"/><text x="114" y="20" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">ฮินดู 22.3%</text>
              <rect x="150" y="0" width="43" height="32" rx="4" fill="#94a3b8"/><text x="171" y="20" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">14.4%</text>
              <rect x="195" y="0" width="35" height="32" rx="4" fill="#eab308"/><text x="212" y="20" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">พุทธ</text>
              <rect x="232" y="0" width="26" height="32" rx="4" fill="#3b82f6"/><text x="245" y="20" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">8.6</text>
              <rect x="260" y="0" width="50" height="32" rx="4" fill="#f43f5e"/><text x="285" y="20" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">อื่นๆ 16.6%</text>
            </g>
            <text x="175" y="106" text-anchor="middle" font-size="11" fill="#475569">• พุทธ 11.7% • คริสต์ 8.6% • ไม่นับถือศาสนา 14.4%</text>
            <text x="175" y="128" text-anchor="middle" font-size="11" fill="#7c2d12" font-weight="600">เอเชียเป็นแหล่งกำเนิดศาสนาสำคัญของโลก</text>
            <text x="175" y="148" text-anchor="middle" font-size="10.5" fill="#475569">(ยูดาห์ คริสต์ อิสลาม ฮินดู พุทธ ขงจื๊อ เต๋า ชินโต)</text>

            <!-- 3 Ethnic Groups -->
            <line x1="360" y1="22" x2="360" y2="200" stroke="#fed7aa" stroke-width="2"/>
            <text x="520" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#9a3412">3 กลุ่มเชื้อชาติใหญ่ในเอเชีย</text>
            <rect x="380" y="45" width="275" height="44" rx="10" fill="#fff" stroke="#fdba74"/>
            <text x="394" y="65" font-size="12" font-weight="700" fill="#b45309">1. มองโกลอยด์</text>
            <text x="394" y="81" font-size="10.5" fill="#475569">เอเชียตะวันออก ตะวันออกเฉียงใต้ และกลาง</text>

            <rect x="380" y="98" width="275" height="44" rx="10" fill="#fff" stroke="#fdba74"/>
            <text x="394" y="118" font-size="12" font-weight="700" fill="#b45309">2. คอเคซอยด์</text>
            <text x="394" y="134" font-size="10.5" fill="#475569">เอเชียตะวันตกเฉียงใต้ และอินเดียตอนเหนือ</text>

            <rect x="380" y="151" width="275" height="44" rx="10" fill="#fff" stroke="#fdba74"/>
            <text x="394" y="171" font-size="12" font-weight="700" fill="#b45309">3. นิกรอยด์</text>
            <text x="394" y="187" font-size="10.5" fill="#475569">เอเชียใต้ตอนใต้ และหมู่เกาะบางส่วน</text>
          </svg>
        `;

      case 'economy_sectors':
        return `
          <svg viewBox="0 0 680 210" width="100%" role="img" aria-label="สัดส่วนแรงงานภาคการผลิตในทวีปเอเชีย">
            <rect width="680" height="210" rx="16" fill="#f0fdf4"/>
            <text x="340" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#14532d">โครงสร้างแรงงานภาคการผลิต: เกษตรกรรม • อุตสาหกรรม • พาณิชยกรรม</text>
            ${[
              { name: 'เอเชียตะวันตกเฉียงใต้', ag: 8, ind: 27, com: 65, x: 30 },
              { name: 'เอเชียตะวันออก', ag: 16, ind: 26, com: 58, x: 190 },
              { name: 'เอเชียตะวันออกเฉียงใต้', ag: 28, ind: 21, com: 51, x: 350 },
              { name: 'เอเชียใต้', ag: 40, ind: 21, com: 39, x: 510 }
            ].map((d) => `
              <rect x="${d.x}" y="46" width="140" height="145" rx="12" fill="#fff" stroke="#bbf7d0"/>
              <text x="${d.x + 70}" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">${d.name}</text>
              <text x="${d.x + 14}" y="96" font-size="11" fill="#15803d" font-weight="600">🌾 เกษตร: ${d.ag}%</text>
              <text x="${d.x + 14}" y="122" font-size="11" fill="#7e22ce" font-weight="600">🏭 อุตสาหกรรม: ${d.ind}%</text>
              <text x="${d.x + 14}" y="148" font-size="11" fill="#ea580c" font-weight="600">🛒 พาณิชย์/บริการ: ${d.com}%</text>
              <rect x="${d.x + 12}" y="164" width="${d.ag * 1.16}" height="10" fill="#22c55e"/>
              <rect x="${d.x + 12 + d.ag * 1.16}" y="164" width="${d.ind * 1.16}" height="10" fill="#a855f7"/>
              <rect x="${d.x + 12 + (d.ag + d.ind) * 1.16}" y="164" width="${d.com * 1.16}" height="10" fill="#f97316"/>
            `).join('')}
          </svg>
        `;

      case 'central_asia':
      case 'west_asia':
      case 'south_asia':
      case 'se_asia':
      case 'east_asia': {
        const meta = {
          central_asia: { title: 'ภูมิภาคเอเชียกลาง (8 ประเทศ)', bg: '#fdf2f8', stroke: '#db2777', items: ['เทือกเขาเทียนซาน & ชุมเขาปามีร์', 'ทะเลแคสเปียน (ทะเลสาบน้ำเค็มใหญ่สุด)', 'ทะเลอารัล (ลดลงจากการชลประทาน)', 'แร่ยูเรเนียม โครเมียม น้ำมัน แก๊ส', 'ประชากร 78 ล้าน • อิสลาม (>85%)'] },
          west_asia: { title: 'ภูมิภาคเอเชียตะวันตกเฉียงใต้ (15 ประเทศ + 1 รัฐ)', bg: '#fff7ed', stroke: '#ea580c', items: ['ที่ราบลุ่มน้ำไทกริส-ยูเฟรทีส (เมโสโปเตเมีย)', 'ทะเลทรายอาหรับ & รูบัลคอลี', 'แหล่งน้ำมันสำรอง 48.3% ของโลก (อ่าวเปอร์เซีย)', 'ถิ่นกำเนิดศาสนา ยูดาห์ คริสต์ อิสลาม', 'ชาวอาหรับเป็นส่วนใหญ่ • นครมักกะฮ์'] },
          south_asia: { title: 'ภูมิภาคเอเชียใต้ (8 ประเทศ)', bg: '#f5f3ff', stroke: '#7c3aed', items: ['เทือกเขาหิมาลัยเป็นพรมแดนธรรมชาติ', 'ที่ราบลุ่มแม่น้ำสินธุ คงคา และพรหมบุตร', 'ที่ราบสูงเดกกัน & อิทธิพลลมมรสุม', 'ผลิตเครื่องเทศ-ชามากสุด • บอลลีวูด • รถยนต์เจนไน', 'ประชากรมากที่สุดในโลก (~2,008 ล้านคน)'] },
          se_asia: { title: 'ภูมิภาคเอเชียตะวันออกเฉียงใต้ (11 ประเทศ)', bg: '#fefce8', stroke: '#ca8a04', items: ['คาบสมุทรอินโดจีน & หมู่เกาะอินโดนีเซีย-ฟิลิปปินส์', 'แม่น้ำโขง & แนววงแหวนแห่งไฟ (ดินภูเขาไฟอุดม)', 'ช่องแคบมะละกา & ระเบียงเศรษฐกิจ GMS', 'ปลูกข้าวเจ้า ยางพารา ปาล์มน้ำมัน การท่องเที่ยว', 'รับอิทธิพลวัฒนธรรมอินเดียและจีน • พุทธ/อิสลาม/คริสต์'] },
          east_asia: { title: 'ภูมิภาคเอเชียตะวันออก (5 ประเทศ + ไต้หวัน)', bg: '#f0fdf4', stroke: '#16a34a', items: ['ที่ราบสูงทิเบต (หลังคาโลก) & ทะเลทรายโกบี', 'ที่ราบใหญ่จีน (ลุ่มน้ำฉางเจียง-หวางเหอ)', 'ศูนย์กลางเศรษฐกิจ: โตเกียว โซล เซี่ยงไฮ้', 'เทคโนโลยีขั้นสูง & โครงการสายแถบและเส้นทาง (BRI)', 'วัฒนธรรมจีน ญี่ปุ่น เกาหลี (K-pop, แอนิเมชัน)'] }
        }[key];
        return `
          <svg viewBox="0 0 680 210" width="100%" role="img" aria-label="${meta.title}">
            <rect width="680" height="210" rx="16" fill="${meta.bg}" stroke="${meta.stroke}" stroke-width="1.5"/>
            <text x="340" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="${meta.stroke}">${meta.title}</text>
            ${meta.items.map((txt, idx) => `
              <rect x="44" y="${50 + idx * 30}" width="592" height="24" rx="8" fill="#ffffff"/>
              <text x="60" y="${66 + idx * 30}" font-size="12" font-weight="600" fill="#1e293b">✓ ${txt}</text>
            `).join('')}
          </svg>
        `;
      }

      default:
        return '';
    }
  }

  global.AsiaDiagrams = { getDiagram };
})(window);
