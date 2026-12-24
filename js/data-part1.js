/* =========================================================
   PART 1: ลักษณะทั่วไปของทวีปเอเชีย (1.1 - 1.7)
   - Step-by-step progressive lessons
   - Accordions, Tabs, Carousels
   - 2-3 mixed inline questions per step (think, mcq, tf, fill, match)
   - Flashcards for every topic
   - 5-item 4-choice Post-Test per topic
   ========================================================= */
window.ASIA_PART1 = [
  {
    id: '1.1',
    part: 1,
    num: '1.1',
    title: 'ทำเลที่ตั้งและอาณาเขต',
    shortDesc: 'ขนาด พิกัดสุดขั้ว อาณาเขตติดต่อ และ 5 ภูมิภาคของทวีปเอเชีย',
    kpa: {
      K: 'อธิบายทำเลที่ตั้ง อาณาเขตติดต่อ และการแบ่งภูมิภาคของทวีปเอเชียได้ถูกต้อง',
      P: 'ใช้เครื่องมือทางภูมิศาสตร์สืบค้นและระบุตำแหน่งพิกัดทางภูมิศาสตร์ของทวีปเอเชียได้',
      A: 'สนใจใฝ่รู้ในการศึกษาข้อมูลทางภูมิศาสตร์เกี่ยวกับทวีปเอเชีย'
    },
    activityType: 'geo_locator',
    activityTitle: 'Geo-Locator & Boundary Drag-and-Drop',
    steps: [
      {
        title: 'ขั้นที่ 1: ขนาด ทำเลที่ตั้ง และจุดสุดขั้วของทวีปเอเชีย',
        narration: 'ทวีปเอเชียมีเนื้อที่ประมาณสามสิบเอ็ดล้านแปดแสนหนึ่งหมื่นสี่ร้อยหกสิบสองตารางกิโลเมตร เป็นทวีปที่ใหญ่ที่สุดในโลก แผ่นดินต่อเนื่องกับทวีปยุโรปเรียกว่า ยูเรเชีย พื้นที่ส่วนใหญ่อยู่ในซีกโลกเหนือ',
        diagram: 'asia_bounds',
        content: `
          <p><strong>ทวีปเอเชีย</strong> มีเนื้อที่ประมาณ <strong>31,810,462 ตารางกิโลเมตร</strong> ใหญ่ที่สุดในโลก มีแผ่นดินต่อเนื่องกับทวีปยุโรปเรียกรวมกันว่า <strong>"ยูเรเชีย" (Eurasia)</strong> และเชื่อมต่อกับทวีปแอฟริกาที่ <em>คาบสมุทรไซนาย</em></p>
          <p>พื้นที่ส่วนใหญ่อยู่เหนือเส้นศูนย์สูตร (ซีกโลกเหนือ) มีเพียงหมู่เกาะอินโดนีเซียบางส่วนที่อยู่ทางซีกโลกใต้</p>
        `,
        widget: {
          type: 'accordion',
          items: [
            { title: '📍 จุดสุดขั้วทั้ง 4 ทิศของทวีปเอเชีย', body: '• <strong>เหนือสุด:</strong> แหลมเชลยูสกิน (77°45\' N)<br>• <strong>ใต้สุด:</strong> เกาะรอตี ประเทศอินโดนีเซีย (10°30\' S)<br>• <strong>ตะวันออกสุด:</strong> แหลมเดจนอวา (169°40\' W)<br>• <strong>ตะวันตกสุด:</strong> แหลมบาบา ประเทศตุรกี (26°04\' E)' },
            { title: '🧭 อาณาเขตติดต่อ 4 ทิศ', body: '• <strong>ทิศเหนือ:</strong> จดมหาสมุทรอาร์กติก<br>• <strong>ทิศใต้:</strong> จดมหาสมุทรอินเดีย<br>• <strong>ทิศตะวันออก:</strong> จดมหาสมุทรแปซิฟิก<br>• <strong>ทิศตะวันตก:</strong> จดทะเลเมดิเตอร์เรเนียน และทวีปยุโรป (เทือกเขาอูราล)' }
          ]
        },
        questions: [
          {
            type: 'think',
            prompt: 'คำถามชวนคิด: เพราะเหตุใดทวีปเอเชียจึงได้รับสมญานามว่า "ทวีปแห่งความเป็นที่สุดและความตรงกันข้าม"?',
            answerHint: 'เพราะมีทั้งยอดเขาเอเวอเรสต์ที่สูงที่สุดในโลก (8,848 ม.) และทะเลเดดซีที่ต่ำกว่าน้ำทะเล (-432 ม.) รวมถึงมีทั้งจุดที่ร้อนจัด (ติรัตซวี 54°C) และหนาวจัด (เวียร์โคยันสก์ -68°C)'
          },
          {
            type: 'mcq',
            prompt: 'จุดใต้สุดของทวีปเอเชียตั้งอยู่ที่ใด?',
            options: ['แหลมเชลยูสกิน', 'เกาะรอตี', 'แหลมบาบา', 'แหลมเดจนอวา'],
            answer: 1,
            explain: 'เกาะรอตี ประเทศอินโดนีเซีย (10°30\' S) เป็นจุดใต้สุดของทวีปเอเชีย'
          },
          {
            type: 'tf',
            prompt: 'ถูกหรือผิด: แผ่นดินทวีปเอเชียตั้งอยู่ในซีกโลกเหนือทั้งหมด ไม่มีพื้นที่ในซีกโลกใต้เลย',
            answer: false,
            explain: 'ผิด — พื้นที่ส่วนใหญ่อยู่ในซีกโลกเหนือ แต่มีบริเวณหมู่เกาะอินโดนีเซียที่อยู่ใต้เส้นศูนย์สูตร (ซีกโลกใต้)'
          }
        ]
      },
      {
        title: 'ขั้นที่ 2: การแบ่ง 5 ภูมิภาคทางภูมิศาสตร์ของทวีปเอเชีย',
        narration: 'ทวีปเอเชียมีเนื้อที่กว้างใหญ่ จึงแบ่งออกเป็น 5 ภูมิภาค ได้แก่ เอเชียกลาง เอเชียตะวันตกเฉียงใต้ เอเชียใต้ เอเชียตะวันออกเฉียงใต้ และเอเชียตะวันออก ส่วนรัสเซียไม่จัดอยู่ในทวีปเอเชีย',
        diagram: 'asia_regions',
        content: `
          <p>เพื่อความสะดวกในการศึกษาสภาพภูมิประเทศ เศรษฐกิจ และวัฒนธรรม จึงแบ่งทวีปเอเชียออกเป็น <strong>5 ภูมิภาค</strong> ดังนี้</p>
        `,
        widget: {
          type: 'tabs',
          tabs: [
            { label: 'เอเชียกลาง & ตต.ฉียงใต้', body: '<strong>1. เอเชียกลาง (8 ประเทศ):</strong> คาซัคสถาน อุซเบกิสถาน เติร์กเมนิสถาน คีร์กีซสถาน ทาจิกิสถาน จอร์เจีย อาร์เมเนีย อาเซอร์ไบจาน<br><strong>2. เอเชียตะวันตกเฉียงใต้ (15 ประเทศ + 1 รัฐ):</strong> ซาอุดีอาระเบีย ตุรกี อิหร่าน อิรัก สหรัฐอาหรับเอมิเรตส์ ฯลฯ' },
            { label: 'เอเชียใต้ & ตอ.ฉียงใต้', body: '<strong>3. เอเชียใต้ (8 ประเทศ):</strong> อินเดีย ปากีสถาน บังกลาเทศ เนปาล ภูฏาน ศรีลังกา มัลดีฟส์ อัฟกานิสถาน<br><strong>4. เอเชียตะวันออกเฉียงใต้ (11 ประเทศ):</strong> ไทย เมียนมา ลาว กัมพูชา เวียดนาม มาเลเซีย สิงคโปร์ อินโดนีเซีย ฟิลิปปินส์ บรูไน ติมอร์-เลสเต' },
            { label: 'เอเชียตะวันออก & หมายเหตุ', body: '<strong>5. เอเชียตะวันออก (5 ประเทศ + ไต้หวัน):</strong> จีน ญี่ปุ่น เกาหลีใต้ เกาหลีเหนือ มองโกเลีย และดินแดนไต้หวัน<br><em>*หมายเหตุ: ประเทศรัสเซียมีดินแดนทั้งในเอเชียและยุโรป จึงไม่จัดเป็นประเทศใน 5 ภูมิภาคนี้</em>' }
          ]
        },
        questions: [
          {
            type: 'fill',
            prompt: 'เติมคำให้ถูกต้อง: แผ่นดินที่ต่อเนื่องกันระหว่างทวีปเอเชียและทวีปยุโรป เรียกรวมกันว่า ______',
            bank: ['ยูเรเชีย', 'โอเชียเนีย', 'เมโสโปเตเมีย', 'อินโดจีน'],
            answer: 'ยูเรเชีย',
            explain: 'ยูเรเชีย (Eurasia) มาจาก Europe + Asia'
          },
          {
            type: 'match',
            prompt: 'จับคู่ทิศกับอาณาเขตติดต่อของทวีปเอเชียให้ถูกต้อง',
            pairs: [
              { left: 'ทิศเหนือ', right: 'มหาสมุทรอาร์กติก' },
              { left: 'ทิศใต้', right: 'มหาสมุทรอินเดีย' },
              { left: 'ทิศตะวันออก', right: 'มหาสมุทรแปซิฟิก' },
              { left: 'ทิศตะวันตก', right: 'ทะเลเมดิเตอร์เรเนียน' }
            ]
          }
        ]
      }
    ],
    flashcards: [
      { front: 'ขนาดพื้นที่ทวีปเอเชีย', back: 'ประมาณ 31,810,462 ตร.กม. (ใหญ่ที่สุดในโลก)' },
      { front: 'เหนือสุดของเอเชีย', back: 'แหลมเชลยูสกิน (77° 45\' N)' },
      { front: 'ใต้สุดของเอเชีย', back: 'เกาะรอตี ประเทศอินโดนีเซีย (10° 30\' S)' },
      { front: 'ตะวันออกสุด / ตะวันตกสุด', back: 'ตะวันออกสุด: แหลมเดจนอวา (169°40\'W) / ตะวันตกสุด: แหลมบาบา (26°04\'E)' },
      { front: '5 ภูมิภาคของเอเชีย', back: 'เอเชียกลาง, ตะวันตกเฉียงใต้, ใต้, ตะวันออกเฉียงใต้, ตะวันออก (ไม่รวมรัสเซีย)' }
    ],
    postTest: [
      { q: 'ทวีปเอเชียเชื่อมต่อกับทวีปยุโรปจนเรียกรวมกันว่าอะไร?', options: ['ยูเรเชีย', 'แพนเจีย', 'กอนด์วานา', 'ไซบีเรีย'], answer: 0 },
      { q: 'จุดเหนือสุดของทวีปเอเชียคือสถานที่ใด?', options: ['เกาะรอตี', 'แหลมบาบา', 'แหลมเชลยูสกิน', 'แหลมเดจนอวา'], answer: 2 },
      { q: 'ทิศตะวันออกของทวีปเอเชียติดต่อกับน่านน้ำใด?', options: ['มหาสมุทรอาร์กติก', 'มหาสมุทรอินเดีย', 'มหาสมุทรแปซิฟิก', 'ทะเลเมดิเตอร์เรเนียน'], answer: 2 },
      { q: 'ประเทศใดไม่จัดอยู่ใน 5 ภูมิภาคของทวีปเอเชียเนื่องจากมีดินแดนคาบเกี่ยวกับยุโรป?', options: ['ตุรกี', 'คาซัคสถาน', 'รัสเซีย', 'จอร์เจีย'], answer: 2 },
      { q: 'ประเทศไทยตั้งอยู่ในภูมิภาคใดของทวีปเอเชีย?', options: ['เอเชียใต้', 'เอเชียตะวันออก', 'เอเชียกลาง', 'เอเชียตะวันออกเฉียงใต้'], answer: 3 }
    ]
  },

  {
    id: '1.2',
    part: 1,
    num: '1.2',
    title: 'ลักษณะภูมิประเทศ',
    shortDesc: 'ธรณีสัณฐาน 5 แบบ: ที่ราบ ที่ราบสูง เทือกเขาสูง แอ่งแผ่นดิน และหมู่เกาะ',
    kpa: {
      K: 'จำแนกและอธิบายลักษณะภูมิประเทศ 5 แบบของทวีปเอเชียได้',
      P: 'วิเคราะห์ลักษณะทางกายภาพด้านภูมิประเทศของทวีปเอเชียโดยใช้เครื่องมือทางภูมิศาสตร์',
      A: 'ตระหนักถึงความสำคัญของลักษณะภูมิประเทศที่มีต่อการดำรงชีวิตของประชากร'
    },
    activityType: 'landform_3d',
    activityTitle: '3D Landform Explorer & Impact Matcher',
    steps: [
      {
        title: 'ขั้นที่ 1: ที่ราบ และเนินเขา/ที่ราบสูงระดับต่ำ',
        narration: 'ภูมิประเทศแบบที่หนึ่งคือที่ราบ เกิดจากตะกอนแม่น้ำทับถมกันอุดมสมบูรณ์ เช่น ที่ราบจีนตอนเหนือ ที่ราบลุ่มแม่น้ำคงคา ส่วนแบบที่สองคือเนินเขาและที่ราบสูงระดับต่ำ เช่น คาบสมุทรเดกกัน และคาบสมุทรอาหรับ',
        diagram: 'landforms_5',
        content: `
          <p>ลักษณะภูมิประเทศหลักของทวีปเอเชียแบ่งเป็น <strong>5 แบบ</strong> ในขั้นนี้มารู้จัก 2 แบบแรก:</p>
        `,
        widget: {
          type: 'carousel',
          slides: [
            { 
              title: '1) ที่ราบ (Plain)', 
              text: 'เกิดจากตะกอนแม่น้ำพัดพามาทับถม ดินอุดมสมบูรณ์ เหมาะแก่การเพาะปลูกและตั้งถิ่นฐาน เช่น ที่ราบไซบีเรียตะวันตก (ใหญ่สุด), ที่ราบจีนตอนเหนือ, ที่ราบเมโสโปเตเมีย, ที่ราบลุ่มแม่น้ำคงคา-สินธุ และที่ราบลุ่มแม่น้ำโขง' +
                    '<div style="margin-top:14px;display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;">' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk6-1.fna.fbcdn.net/v/t39.30808-6/933398654_29940530865543122_279017035910631881_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeGvBNszbWNL1rUwR2uyM7n8oXGOsyRwfTuhcY6zJHB9OxlBPGApYA2EUUs2TaZx2oUPUFgO_FhRUHy7iHxGRciA&_nc_ohc=wr8sAh3oiy8Q7kNvwG1FD7W&_nc_oc=Adq0I1S06PXTrYTtYfYF6-p3P5Rg83PX_ag_m7LPmUXaJiX3zyUblQQZZj3CuO66keo&_nc_zt=23&_nc_ht=scontent.fbkk6-1.fna&_nc_gid=tNurAI3xNrG9aCipYO0-tw&_nc_ss=7b3a8&oh=00_AQUHrVAdmSqX892r16wB-QCXcvvCrxixyOzUts225v-JgA&oe=6B3273CF" data-caption="ที่ราบไซบีเรียตะวันตก" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk6-1.fna.fbcdn.net/v/t39.30808-6/933398654_29940530865543122_279017035910631881_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeGvBNszbWNL1rUwR2uyM7n8oXGOsyRwfTuhcY6zJHB9OxlBPGApYA2EUUs2TaZx2oUPUFgO_FhRUHy7iHxGRciA&_nc_ohc=wr8sAh3oiy8Q7kNvwG1FD7W&_nc_oc=Adq0I1S06PXTrYTtYfYF6-p3P5Rg83PX_ag_m7LPmUXaJiX3zyUblQQZZj3CuO66keo&_nc_zt=23&_nc_ht=scontent.fbkk6-1.fna&_nc_gid=tNurAI3xNrG9aCipYO0-tw&_nc_ss=7b3a8&oh=00_AQUHrVAdmSqX892r16wB-QCXcvvCrxixyOzUts225v-JgA&oe=6B3273CF" alt="ที่ราบไซบีเรียตะวันตก" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">ที่ราบไซบีเรียตะวันตก</div></div>' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk5-5.fna.fbcdn.net/v/t39.30808-6/936792455_29940584782204397_4142173005057766917_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeG5NdAkzeg-BmZD59_YAqbEK0xDfB3ip3ArTEN8HeKncDyMfXnEfQtUi65Uk1j9PcQro8mvxeq87Bu81oTdu-Rj&_nc_ohc=TTiWRhi0JQ0Q7kNvwFJdato&_nc_oc=AdoOwKZZNSHfFX7msDNLr8CRqjfaKpPAOcLmuBdyzJr5otPa99qnjy5qTIn5joJ-g2U&_nc_zt=23&_nc_ht=scontent.fbkk5-5.fna&_nc_gid=5r73wrHAHwwKuxc2IZUGYQ&_nc_ss=7b3a8&oh=00_AQVX58XXlcYK1XVAxLl8NXCRviClMYHE4ZszyqIr7oNaEQ&oe=6B3258F5" data-caption="ที่ราบจีนตอนเหนือ" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk5-5.fna.fbcdn.net/v/t39.30808-6/936792455_29940584782204397_4142173005057766917_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeG5NdAkzeg-BmZD59_YAqbEK0xDfB3ip3ArTEN8HeKncDyMfXnEfQtUi65Uk1j9PcQro8mvxeq87Bu81oTdu-Rj&_nc_ohc=TTiWRhi0JQ0Q7kNvwFJdato&_nc_oc=AdoOwKZZNSHfFX7msDNLr8CRqjfaKpPAOcLmuBdyzJr5otPa99qnjy5qTIn5joJ-g2U&_nc_zt=23&_nc_ht=scontent.fbkk5-5.fna&_nc_gid=5r73wrHAHwwKuxc2IZUGYQ&_nc_ss=7b3a8&oh=00_AQVX58XXlcYK1XVAxLl8NXCRviClMYHE4ZszyqIr7oNaEQ&oe=6B3258F5" alt="ที่ราบจีนตอนเหนือ" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">ที่ราบจีนตอนเหนือ</div></div>' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk7-3.fna.fbcdn.net/v/t39.30808-6/935043869_29940598768869665_3392405211168349921_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeF4I_K4_jqNqudapY8fePA_po5lsiajGs-mjmWyJqMaz_0ZVVOdrZZP2_CgyeSLh76fwgdHToUcnFiIpH5t7XoJ&_nc_ohc=jTXsW9agI5kQ7kNvwEgdnI9&_nc_oc=Adr4mrp0YPA_vYAEiRczIZxZpGm6SMgzIDNM88kqLtIs0QkXMHOwMAAzn7wYszo1qus&_nc_zt=23&_nc_ht=scontent.fbkk7-3.fna&_nc_gid=fVSsBeWo4LrfFVqjKhNd1Q&_nc_ss=7b3a8&oh=00_AQVtPn3Nhg-In8q9ZIDe5KfZDPNY5PMvSOQEpAxXTuagzA&oe=6B328704" data-caption="ที่ราบเมโสโปเตเมีย" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk7-3.fna.fbcdn.net/v/t39.30808-6/935043869_29940598768869665_3392405211168349921_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeF4I_K4_jqNqudapY8fePA_po5lsiajGs-mjmWyJqMaz_0ZVVOdrZZP2_CgyeSLh76fwgdHToUcnFiIpH5t7XoJ&_nc_ohc=jTXsW9agI5kQ7kNvwEgdnI9&_nc_oc=Adr4mrp0YPA_vYAEiRczIZxZpGm6SMgzIDNM88kqLtIs0QkXMHOwMAAzn7wYszo1qus&_nc_zt=23&_nc_ht=scontent.fbkk7-3.fna&_nc_gid=fVSsBeWo4LrfFVqjKhNd1Q&_nc_ss=7b3a8&oh=00_AQVtPn3Nhg-In8q9ZIDe5KfZDPNY5PMvSOQEpAxXTuagzA&oe=6B328704" alt="ที่ราบเมโสโปเตเมีย" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">ที่ราบเมโสโปเตเมีย</div></div>' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk5-7.fna.fbcdn.net/v/t39.30808-6/935043991_29940610328868509_6563672405427272910_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeHU9vCIabIih2QHv9jYXDZQlb1c3zInWXiVvVzfMidZeAhtBMbX2Ceu5bHng1r0Y1akT0xkT9_MyXU8K8iWAkcR&_nc_ohc=ZsxKe2utbo0Q7kNvwEYUzdT&_nc_oc=Adr2yF6mbMWpl6AYr5D0_KoHghn4r_blm0CBF2HGdb7JVoQ2eCZnBflCwwfrhHZ0y_w&_nc_zt=23&_nc_ht=scontent.fbkk5-7.fna&_nc_gid=cF9qdIBxlZmbTZ518G-oqA&_nc_ss=7b3a8&oh=00_AQVqr9kmjyG-fux4_cXGZ9UZSyyPnBamdkR4UqIGITLIag&oe=6B3286EA" data-caption="ที่ราบลุ่มแม่น้ำคงคา-สินธุ" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk5-7.fna.fbcdn.net/v/t39.30808-6/935043991_29940610328868509_6563672405427272910_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeHU9vCIabIih2QHv9jYXDZQlb1c3zInWXiVvVzfMidZeAhtBMbX2Ceu5bHng1r0Y1akT0xkT9_MyXU8K8iWAkcR&_nc_ohc=ZsxKe2utbo0Q7kNvwEYUzdT&_nc_oc=Adr2yF6mbMWpl6AYr5D0_KoHghn4r_blm0CBF2HGdb7JVoQ2eCZnBflCwwfrhHZ0y_w&_nc_zt=23&_nc_ht=scontent.fbkk5-7.fna&_nc_gid=cF9qdIBxlZmbTZ518G-oqA&_nc_ss=7b3a8&oh=00_AQVqr9kmjyG-fux4_cXGZ9UZSyyPnBamdkR4UqIGITLIag&oe=6B3286EA" alt="ที่ราบลุ่มแม่น้ำคงคา-สินธุ" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">ที่ราบลุ่มแม่น้ำคงคา-สินธุ</div></div>' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk5-7.fna.fbcdn.net/v/t39.30808-6/938279973_29940617358867806_4294361303860873468_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeHLjnyH5f464iuSvqMPvC8V1ahjEMaea3rVqGMQxp5rejSK2lS3PhTgU0N4CtS7EaXllki4aFa3m84frf1ZPQxz&_nc_ohc=AbEdeI3gRA4Q7kNvwHlq_NP&_nc_oc=AdpJHCsCfhtaI-BMsC_sCSOhxiodMGPSFAozmE-HsbVnhDNgIoMJkQmthv8AoadboDs&_nc_zt=23&_nc_ht=scontent.fbkk5-7.fna&_nc_gid=y2HGjKkrlGYnENQIPXBLVQ&_nc_ss=7b3a8&oh=00_AQWNnYOISyxza9rhuDXQWMMls7ZuO3H-pkQN3XOFPNgHBg&oe=6B327AC0" data-caption="ที่ราบลุ่มแม่น้ำโขง" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk5-7.fna.fbcdn.net/v/t39.30808-6/938279973_29940617358867806_4294361303860873468_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeHLjnyH5f464iuSvqMPvC8V1ahjEMaea3rVqGMQxp5rejSK2lS3PhTgU0N4CtS7EaXllki4aFa3m84frf1ZPQxz&_nc_ohc=AbEdeI3gRA4Q7kNvwHlq_NP&_nc_oc=AdpJHCsCfhtaI-BMsC_sCSOhxiodMGPSFAozmE-HsbVnhDNgIoMJkQmthv8AoadboDs&_nc_zt=23&_nc_ht=scontent.fbkk5-7.fna&_nc_gid=y2HGjKkrlGYnENQIPXBLVQ&_nc_ss=7b3a8&oh=00_AQWNnYOISyxza9rhuDXQWMMls7ZuO3H-pkQN3XOFPNgHBg&oe=6B327AC0" alt="ที่ราบลุ่มแม่น้ำโขง" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">ที่ราบลุ่มแม่น้ำโขง</div></div>' +
                    '</div>'
            },
            { 
              title: '2) เนินเขาและที่ราบสูงระดับต่ำ', 
              text: 'ผ่านการกัดกร่อนมาช้านานในมหายุคมีโซโซอิก ได้แก่ คาบสมุทรเดกกัน (อินเดีย), คาบสมุทรอาหรับ, ที่ราบสูงไซบีเรียตอนกลาง และที่ราบสูงอิหร่าน' +
                    '<div style="margin-top:14px;display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;">' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk6-1.fna.fbcdn.net/v/t39.30808-6/936782097_29940734468856095_3916750730399486726_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeGxuQe9zp1iN-juVCeEVT4FmUkZNB7CZL6ZSRk0HsJkvvCbpS3qWW19lhb3e5tKac5u1KBBYgPMXcwS94PePW57&_nc_ohc=-xNnwNwUShYQ7kNvwFQlRMO&_nc_oc=AdokVe3z8L6q4ZYNdB5Lgkbu761oUVzRqolowPozKoyP3pJYUaA32mwL9ZByKaZKomA&_nc_zt=23&_nc_ht=scontent.fbkk6-1.fna&_nc_gid=3PySGQWfMuzeSfzWTfYT0g&_nc_ss=7b3a8&oh=00_AQV2iMFCWRt8FMAgcqngsLHF5wYp4GHHfCyzbztPFFD2kQ&oe=6B327BFE" data-caption="คาบสมุทรเดกกัน" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk6-1.fna.fbcdn.net/v/t39.30808-6/936782097_29940734468856095_3916750730399486726_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeGxuQe9zp1iN-juVCeEVT4FmUkZNB7CZL6ZSRk0HsJkvvCbpS3qWW19lhb3e5tKac5u1KBBYgPMXcwS94PePW57&_nc_ohc=-xNnwNwUShYQ7kNvwFQlRMO&_nc_oc=AdokVe3z8L6q4ZYNdB5Lgkbu761oUVzRqolowPozKoyP3pJYUaA32mwL9ZByKaZKomA&_nc_zt=23&_nc_ht=scontent.fbkk6-1.fna&_nc_gid=3PySGQWfMuzeSfzWTfYT0g&_nc_ss=7b3a8&oh=00_AQV2iMFCWRt8FMAgcqngsLHF5wYp4GHHfCyzbztPFFD2kQ&oe=6B327BFE" alt="คาบสมุทรเดกกัน" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">คาบสมุทรเดกกัน</div></div>' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk7-2.fna.fbcdn.net/v/t39.30808-6/935709710_29940760398853502_2447549354832593091_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeHiGcCERNkj-buEynuLyL4JfnZ-n9OrlNB-dn6f06uU0BU5qcdzuX-IETYeg79CDZnxGrLLllNLmyv-M7M7csMI&_nc_ohc=T8mS5cnrl9kQ7kNvwEXOkQb&_nc_oc=Ador0xXUQBll078eQxWfwg4iFAX9jUVCg6uLlo5m7hffWPnolfrl1ZIGE1RlaYFfJpU&_nc_zt=23&_nc_ht=scontent.fbkk7-2.fna&_nc_gid=ROYbMgud1RvjOtGXt-y-4g&_nc_ss=7b3a8&oh=00_AQWLmnjW62WZWrBCrDc4FQIDt24B6rwln_ZYFWgDSsZtgg&oe=6B325F9A" data-caption="คาบสมุทรอาหรับ" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk7-2.fna.fbcdn.net/v/t39.30808-6/935709710_29940760398853502_2447549354832593091_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeHiGcCERNkj-buEynuLyL4JfnZ-n9OrlNB-dn6f06uU0BU5qcdzuX-IETYeg79CDZnxGrLLllNLmyv-M7M7csMI&_nc_ohc=T8mS5cnrl9kQ7kNvwEXOkQb&_nc_oc=Ador0xXUQBll078eQxWfwg4iFAX9jUVCg6uLlo5m7hffWPnolfrl1ZIGE1RlaYFfJpU&_nc_zt=23&_nc_ht=scontent.fbkk7-2.fna&_nc_gid=ROYbMgud1RvjOtGXt-y-4g&_nc_ss=7b3a8&oh=00_AQWLmnjW62WZWrBCrDc4FQIDt24B6rwln_ZYFWgDSsZtgg&oe=6B325F9A" alt="คาบสมุทรอาหรับ" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">คาบสมุทรอาหรับ</div></div>' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk7-2.fna.fbcdn.net/v/t39.30808-6/935044308_29940817345514474_8495699391739064409_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeH_r01zrxy9XFhbUHfgVaXm5FCtcmp07d3kUK1yanTt3e5ceWV4d9Gs0noB3FK1eew2OM9t6PDsa1cD7tgAb89J&_nc_ohc=uLGI3CP4F5EQ7kNvwEej_Rp&_nc_oc=Ado7NUX29IEdikB1j-WxoRHnMxm3mx_0_YCcq6J4FmRzVPrwX3VPd9fRKYj3Dg98tIo&_nc_zt=23&_nc_ht=scontent.fbkk7-2.fna&_nc_gid=Zkp2lQBZsyjhbyodO0s5yg&_nc_ss=7b3a8&oh=00_AQVlBT4UnBZNLpk29ShmJt0_GAICW2UwTx4ABq4de_l4Vg&oe=6B326B52" data-caption="ที่ราบสูงไซบีเรียตอนกลาง" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk7-2.fna.fbcdn.net/v/t39.30808-6/935044308_29940817345514474_8495699391739064409_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeH_r01zrxy9XFhbUHfgVaXm5FCtcmp07d3kUK1yanTt3e5ceWV4d9Gs0noB3FK1eew2OM9t6PDsa1cD7tgAb89J&_nc_ohc=uLGI3CP4F5EQ7kNvwEej_Rp&_nc_oc=Ado7NUX29IEdikB1j-WxoRHnMxm3mx_0_YCcq6J4FmRzVPrwX3VPd9fRKYj3Dg98tIo&_nc_zt=23&_nc_ht=scontent.fbkk7-2.fna&_nc_gid=Zkp2lQBZsyjhbyodO0s5yg&_nc_ss=7b3a8&oh=00_AQVlBT4UnBZNLpk29ShmJt0_GAICW2UwTx4ABq4de_l4Vg&oe=6B326B52" alt="ที่ราบสูงไซบีเรียตอนกลาง" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">ที่ราบสูงไซบีเรียตอนกลาง</div></div>' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk6-1.fna.fbcdn.net/v/t39.30808-6/933380056_29940843255511883_9145868415671445861_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeHjN7tFBQYUuQBkDI1JkTLxZWWqSg_EseZlZapKD8Sx5iQP6no8clMxvxMtuNfShyzRq3jN0ng2EAliomh5szFC&_nc_ohc=CGau1ZBJyvkQ7kNvwHAAdNT&_nc_oc=AdqiziRoRR0tMg8hOLvJW5IF6yO1ZfEWAPBGWZmlaYTNPsLQQarFpg-uQWWtP8Jg26Q&_nc_zt=23&_nc_ht=scontent.fbkk6-1.fna&_nc_gid=fkrOGYgJaRl9K_XQ6NcI-Q&_nc_ss=7b3a8&oh=00_AQURH5I6qV3M_TVN4wR8x4oZc_J0x3WxsRJLndK6H5wHFQ&oe=6B328D92" data-caption="ที่ราบสูงอิหร่าน" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk6-1.fna.fbcdn.net/v/t39.30808-6/933380056_29940843255511883_9145868415671445861_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeHjN7tFBQYUuQBkDI1JkTLxZWWqSg_EseZlZapKD8Sx5iQP6no8clMxvxMtuNfShyzRq3jN0ng2EAliomh5szFC&_nc_ohc=CGau1ZBJyvkQ7kNvwHAAdNT&_nc_oc=AdqiziRoRR0tMg8hOLvJW5IF6yO1ZfEWAPBGWZmlaYTNPsLQQarFpg-uQWWtP8Jg26Q&_nc_zt=23&_nc_ht=scontent.fbkk6-1.fna&_nc_gid=fkrOGYgJaRl9K_XQ6NcI-Q&_nc_ss=7b3a8&oh=00_AQURH5I6qV3M_TVN4wR8x4oZc_J0x3WxsRJLndK6H5wHFQ&oe=6B328D92" alt="ที่ราบสูงอิหร่าน" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">ที่ราบสูงอิหร่าน</div></div>' +
                    '</div>'
            }
          ]
        },
        questions: [
          {
            type: 'mcq',
            prompt: 'ที่ราบใดมีขนาดพื้นที่กว้างใหญ่ที่สุดในทวีปเอเชีย?',
            options: ['ที่ราบจีนตอนเหนือ', 'ที่ราบไซบีเรียตะวันตก', 'ที่ราบเมโสโปเตเมีย', 'ที่ราบลุ่มแม่น้ำโขง'],
            answer: 1,
            explain: 'ที่ราบไซบีเรียตะวันตกในรัสเซียมีขนาดพื้นที่กว้างใหญ่ที่สุดในทวีปเอเชีย'
          },
          {
            type: 'tf',
            prompt: 'ถูกหรือผิด: ที่ราบลุ่มแม่น้ำคงคาและที่ราบเมโสโปเตเมียเป็นแหล่งอารยธรรมโบราณที่สำคัญของโลก',
            answer: true,
            explain: 'ถูกต้อง เพราะมีดินตะกอนอุดมสมบูรณ์และมีแหล่งน้ำจืดเหมาะแก่การเกษตร'
          }
        ]
      },
      {
        title: 'ขั้นที่ 2: เทือกเขาสูง แอ่งแผ่นดิน และเกาะ/หมู่เกาะ',
        narration: 'แบบที่สามคือเทือกเขาสูง โดยมีชุมเขาปามีร์เป็นจุดรวมเทือกเขาและมีที่ราบสูงทิเบตเป็นหลังคาโลก แบบที่สี่คือแอ่งแผ่นดิน เช่น แอ่งทาริม และแบบที่ห้าคือเกาะและหมู่เกาะในแนววงแหวนแห่งไฟ',
        content: `
          <p>มาต่อกันที่ภูมิประเทศอีก 3 แบบที่เหลือซึ่งมีบทบาทสำคัญต่อภูมิอากาศและธรณีพิบัติภัย:</p>
        `,
        widget: {
          type: 'accordion',
          items: [
            { 
              title: '3) เทือกเขาสูง (Mountain Range)', 
              body: 'เกิดจากการชนกันของแผ่นเปลือกโลกอินเดียและยูเรเชีย มี <strong>ชุมเขาปามีร์ (Pamir Knot)</strong> เป็นจุดรวมเทือกเขาใหญ่ (หิมาลัย, คุนลุน, เทียนซาน) และมี <strong>ที่ราบสูงทิเบต</strong> สูงเฉลี่ย 4,500 ม. ได้สมญาว่า <em>"หลังคาโลก"</em>' +
                    '<div style="margin-top:14px;display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;">' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk7-3.fna.fbcdn.net/v/t39.30808-6/936782154_29940902308839311_7029449246004342653_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeFOe4pMrD54Miw2LmdFLVJtyRTtEol3q3bJFO0SiXerduf163GtoYBksR2-5w8ceWyOM-JUYv7Nnq_Tnn3O5Bzp&_nc_ohc=sdc6LGOP3eUQ7kNvwGllxqk&_nc_oc=AdrBnLVoxBcRRLfAnwbPcxWkv4eJBqPmY_nyBgOx8A0sFxkuzcIRB6WBQW-xCDkS7J8&_nc_zt=23&_nc_ht=scontent.fbkk7-3.fna&_nc_gid=p9I8n1RXiMNOLrwtRSs-ZQ&_nc_ss=7b3a8&oh=00_AQVRxFEWe-0fl7YeKuG207QeW2hVFzXI4aspeA1S8r4mvg&oe=6B326469" data-caption="ชุมเขาปามีร์" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk7-3.fna.fbcdn.net/v/t39.30808-6/936782154_29940902308839311_7029449246004342653_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeFOe4pMrD54Miw2LmdFLVJtyRTtEol3q3bJFO0SiXerduf163GtoYBksR2-5w8ceWyOM-JUYv7Nnq_Tnn3O5Bzp&_nc_ohc=sdc6LGOP3eUQ7kNvwGllxqk&_nc_oc=AdrBnLVoxBcRRLfAnwbPcxWkv4eJBqPmY_nyBgOx8A0sFxkuzcIRB6WBQW-xCDkS7J8&_nc_zt=23&_nc_ht=scontent.fbkk7-3.fna&_nc_gid=p9I8n1RXiMNOLrwtRSs-ZQ&_nc_ss=7b3a8&oh=00_AQVRxFEWe-0fl7YeKuG207QeW2hVFzXI4aspeA1S8r4mvg&oe=6B326469" alt="ชุมเขาปามีร์" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">ชุมเขาปามีร์</div></div>' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk5-3.fna.fbcdn.net/v/t39.30808-6/938104354_29940950068834535_1274392985320595791_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeFxQHibuigNpmw09R1YF14N60Jn-Lrvjj_rQmf4uu-OP54m-Dq6fCJxthTKe_USf95tqBh5A4WsD4Uk5THQmbXL&_nc_ohc=oAPyimRJkHMQ7kNvwEwso2I&_nc_oc=Adq_EXo9vJEwGEyYZ5DDSmswHz9m5i8AlSOKFP3ogiPAo6UTJn8JWNztZm1NXvFoUc4&_nc_zt=23&_nc_ht=scontent.fbkk5-3.fna&_nc_gid=OBbbvVKnJu1xcttSWMEFRA&_nc_ss=7b3a8&oh=00_AQUyY0psd2cikrhvCm6juCNg-9Hg3HXAL3GggBAWv4UK7A&oe=6B326F0F" data-caption="ที่ราบสูงทิเบต" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk5-3.fna.fbcdn.net/v/t39.30808-6/938104354_29940950068834535_1274392985320595791_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeFxQHibuigNpmw09R1YF14N60Jn-Lrvjj_rQmf4uu-OP54m-Dq6fCJxthTKe_USf95tqBh5A4WsD4Uk5THQmbXL&_nc_ohc=oAPyimRJkHMQ7kNvwEwso2I&_nc_oc=Adq_EXo9vJEwGEyYZ5DDSmswHz9m5i8AlSOKFP3ogiPAo6UTJn8JWNztZm1NXvFoUc4&_nc_zt=23&_nc_ht=scontent.fbkk5-3.fna&_nc_gid=OBbbvVKnJu1xcttSWMEFRA&_nc_ss=7b3a8&oh=00_AQUyY0psd2cikrhvCm6juCNg-9Hg3HXAL3GggBAWv4UK7A&oe=6B326F0F" alt="ที่ราบสูงทิเบต" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">ที่ราบสูงทิเบต</div></div>' +
                    '</div>'
            },
            { 
              title: '4) แอ่งแผ่นดิน (Basin)', 
              body: 'พื้นที่ต่ำที่ถูกล้อมรอบด้วยภูเขาหรือเกิดจากการยุบตัว เช่น แอ่งทาริม, แอ่งซุงกาเรีย, แอ่งไฉด้าม, แอ่งเสฉวน และแอ่งมองโกเลีย' +
                    '<div style="margin-top:14px;display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;">' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk6-1.fna.fbcdn.net/v/t39.30808-6/484523873_645208834760158_5644984799517160050_n.jpg?stp=dst-jpg_tt6&cstp=mx1600x1191&ctp=s720x720&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeGkH98JZ9WI5gk2m2rKFKymycLCI_Xgv_DJwsIj9eC_8IyWARCjPIWaz9wwAFTPMBB0VOcE6GuMdmWpUASFEYdf&_nc_ohc=KdfjLS85AJoQ7kNvwEeOY-V&_nc_oc=AdpcqF4cL8ZoafPUHDqlz2jXcSIzgLLQcoMitCR8nxoMzzHTld0dH0DBVZf4gMQZGfo&_nc_zt=23&_nc_ht=scontent.fbkk6-1.fna&_nc_gid=DyZKUJ8CoWfoqV9AKMJjKg&_nc_ss=7b3a8&oh=00_AQUMtMAj-HMluIKC_Im48uPOZbOJ37BYgohYW3TyUSJOmQ&oe=6B325E0F" data-caption="แอ่งทาริม" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk6-1.fna.fbcdn.net/v/t39.30808-6/484523873_645208834760158_5644984799517160050_n.jpg?stp=dst-jpg_tt6&cstp=mx1600x1191&ctp=s720x720&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeGkH98JZ9WI5gk2m2rKFKymycLCI_Xgv_DJwsIj9eC_8IyWARCjPIWaz9wwAFTPMBB0VOcE6GuMdmWpUASFEYdf&_nc_ohc=KdfjLS85AJoQ7kNvwEeOY-V&_nc_oc=AdpcqF4cL8ZoafPUHDqlz2jXcSIzgLLQcoMitCR8nxoMzzHTld0dH0DBVZf4gMQZGfo&_nc_zt=23&_nc_ht=scontent.fbkk6-1.fna&_nc_gid=DyZKUJ8CoWfoqV9AKMJjKg&_nc_ss=7b3a8&oh=00_AQUMtMAj-HMluIKC_Im48uPOZbOJ37BYgohYW3TyUSJOmQ&oe=6B325E0F" alt="แอ่งทาริม" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">แอ่งทาริม</div></div>' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk7-2.fna.fbcdn.net/v/t39.30808-6/935215563_29940975538831988_2313505889282506777_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeH1G2jJOoTKCLF9JoTCWiwHXTgenPT8ghFdOB6c9PyCEU_dSHjyN8f3EtAeQXDbQvtSoQiqM0OghS-0wtEHGal5&_nc_ohc=zYymTR30sEYQ7kNvwF8l1Jz&_nc_oc=AdpUUjwh08rnJs-Z6FlgzOSwzfIv87gzR5cU3oJvz2mEsZzp_SOB9B4ciYCdvmryws0&_nc_zt=23&_nc_ht=scontent.fbkk7-2.fna&_nc_gid=zQ_aEpthK5rY2rimr-KgTQ&_nc_ss=7b3a8&oh=00_AQXHQVMKbjkRGXHL0tpi622EctAk8T4exCi7KeHupoo6OQ&oe=6B328015" data-caption="แอ่งทาริมอยู่ไหน" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk7-2.fna.fbcdn.net/v/t39.30808-6/935215563_29940975538831988_2313505889282506777_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeH1G2jJOoTKCLF9JoTCWiwHXTgenPT8ghFdOB6c9PyCEU_dSHjyN8f3EtAeQXDbQvtSoQiqM0OghS-0wtEHGal5&_nc_ohc=zYymTR30sEYQ7kNvwF8l1Jz&_nc_oc=AdpUUjwh08rnJs-Z6FlgzOSwzfIv87gzR5cU3oJvz2mEsZzp_SOB9B4ciYCdvmryws0&_nc_zt=23&_nc_ht=scontent.fbkk7-2.fna&_nc_gid=zQ_aEpthK5rY2rimr-KgTQ&_nc_ss=7b3a8&oh=00_AQXHQVMKbjkRGXHL0tpi622EctAk8T4exCi7KeHupoo6OQ&oe=6B328015" alt="แอ่งทาริมอยู่ไหน" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">แอ่งทาริมอยู่ไหน</div></div>' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk5-8.fna.fbcdn.net/v/t39.30808-6/514436862_24169375486030459_7129841255843498683_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1789&ctp=s2048x1789&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeGdi7byB3eoVUlTTP0nCCMluVTMOvZ9yHO5VMw69n3Ic5Dw0Vd6aFD7d2o0vrYo8wZh2BuXESf_fkM8H7T55mJP&_nc_ohc=TmBLuWBUT4QQ7kNvwFxX0Gy&_nc_oc=AdrNvFVX-E-hKAh3DfZU2Npa9hUcEwoRP7sbFt6HQwlC4voS7BWJ8XqJXLK_kn1UdNk&_nc_zt=23&_nc_ht=scontent.fbkk5-8.fna&_nc_gid=qDThdKsyTMRpxhYU5pPFqw&_nc_ss=7b3a8&oh=00_AQVyUWx_rHS5WkmlhnurUPqjXHaCP7xEp9tT5PXvyUC0wQ&oe=6B32818A" data-caption="แอ่งซุงกาเรีย" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk5-8.fna.fbcdn.net/v/t39.30808-6/514436862_24169375486030459_7129841255843498683_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1789&ctp=s2048x1789&_nc_cat=104&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeGdi7byB3eoVUlTTP0nCCMluVTMOvZ9yHO5VMw69n3Ic5Dw0Vd6aFD7d2o0vrYo8wZh2BuXESf_fkM8H7T55mJP&_nc_ohc=TmBLuWBUT4QQ7kNvwFxX0Gy&_nc_oc=AdrNvFVX-E-hKAh3DfZU2Npa9hUcEwoRP7sbFt6HQwlC4voS7BWJ8XqJXLK_kn1UdNk&_nc_zt=23&_nc_ht=scontent.fbkk5-8.fna&_nc_gid=qDThdKsyTMRpxhYU5pPFqw&_nc_ss=7b3a8&oh=00_AQVyUWx_rHS5WkmlhnurUPqjXHaCP7xEp9tT5PXvyUC0wQ&oe=6B32818A" alt="แอ่งซุงกาเรีย" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">แอ่งซุงกาเรีย</div></div>' +
                    '<div class="plain-img-card" data-fullsrc="https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Location_of_junggar_basin.svg/960px-Location_of_junggar_basin.svg.png" data-caption="แอ่งซุงกาเรียอยู่ไหน" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Location_of_junggar_basin.svg/960px-Location_of_junggar_basin.svg.png" alt="แอ่งซุงกาเรียอยู่ไหน" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">แอ่งซุงกาเรียอยู่ไหน</div></div>' +
                    '<div class="plain-img-card" data-fullsrc="https://cdn.britannica.com/15/260415-050-84EA4EE2/Qaidam-Basin-china-Locator-map.jpg" data-caption="แอ่งไฉด้าม" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://cdn.britannica.com/15/260415-050-84EA4EE2/Qaidam-Basin-china-Locator-map.jpg" alt="แอ่งไฉด้าม" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">แอ่งไฉด้าม</div></div>' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk6-2.fna.fbcdn.net/v/t1.6435-9/38440173_2162840613957168_1664171257353994240_n.jpg?stp=dst-jpg_tt6&cstp=mx1349x779&ctp=s1349x779&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cf85f3&_nc_eui2=AeEPt_tkfYCyUjrE0p4srOMEfWVW6IkkJe99ZVboiSQl76T0-fIf_uEarGwvuSSG_9sYmKcJk0apG3VRR67yV_PT&_nc_ohc=Pp3tEvcpIX4Q7kNvwExV3qD&_nc_oc=Adq0_Bk7vOg1oRuevGLWcfLeZrjv9gog7eTqTiQ7a2P7k54MJ5Z3t3_38BQz6If6lic&_nc_zt=23&_nc_ht=scontent.fbkk6-2.fna&_nc_gid=cJ0TDAlFdgtm39vSFq_CIQ&_nc_ss=7b3a8&oh=00_AQU8TuqHKcMw8CAbj5DtHtCssLZ4F7YZuIxj1m-eb-VUIA&oe=6B54232D" data-caption="แอ่งเสฉวน" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk6-2.fna.fbcdn.net/v/t1.6435-9/38440173_2162840613957168_1664171257353994240_n.jpg?stp=dst-jpg_tt6&cstp=mx1349x779&ctp=s1349x779&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cf85f3&_nc_eui2=AeEPt_tkfYCyUjrE0p4srOMEfWVW6IkkJe99ZVboiSQl76T0-fIf_uEarGwvuSSG_9sYmKcJk0apG3VRR67yV_PT&_nc_ohc=Pp3tEvcpIX4Q7kNvwExV3qD&_nc_oc=Adq0_Bk7vOg1oRuevGLWcfLeZrjv9gog7eTqTiQ7a2P7k54MJ5Z3t3_38BQz6If6lic&_nc_zt=23&_nc_ht=scontent.fbkk6-2.fna&_nc_gid=cJ0TDAlFdgtm39vSFq_CIQ&_nc_ss=7b3a8&oh=00_AQU8TuqHKcMw8CAbj5DtHtCssLZ4F7YZuIxj1m-eb-VUIA&oe=6B54232D" alt="แอ่งเสฉวน" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">แอ่งเสฉวน</div></div>' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk6-1.fna.fbcdn.net/v/t39.30808-6/972722436_29942119108717631_8699656451102915403_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s960x960&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEuLqv0uTjt3W0WEKole_RO3kCvPz-fOOfeQK8_P58450kqExWDIEeO-wlT1Si4VekIesgFJKbeRQ01fZnuxE-Z&_nc_ohc=r72XSUndbY0Q7kNvwH5dE8G&_nc_oc=AdrLTeqfTaNZnj_ocm4lD9h9kJK8Wx1VtKf9AkIPHORNVlzXJIUrqqj3yZuFKmuRcto&_nc_zt=23&_nc_ht=scontent.fbkk6-1.fna&_nc_gid=UC5_SmqydpycF90ttBL-Mg&_nc_ss=7b3a8&oh=00_AQWTcc7q8NtS1q4aDyLW9sXbHK-UHOpuNKBm6KDMHQy50A&oe=6B32ADF1" data-caption="แอ่งมองโกเลียอยู่ไหน" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk6-1.fna.fbcdn.net/v/t39.30808-6/972722436_29942119108717631_8699656451102915403_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s960x960&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEuLqv0uTjt3W0WEKole_RO3kCvPz-fOOfeQK8_P58450kqExWDIEeO-wlT1Si4VekIesgFJKbeRQ01fZnuxE-Z&_nc_ohc=r72XSUndbY0Q7kNvwH5dE8G&_nc_oc=AdrLTeqfTaNZnj_ocm4lD9h9kJK8Wx1VtKf9AkIPHORNVlzXJIUrqqj3yZuFKmuRcto&_nc_zt=23&_nc_ht=scontent.fbkk6-1.fna&_nc_gid=UC5_SmqydpycF90ttBL-Mg&_nc_ss=7b3a8&oh=00_AQWTcc7q8NtS1q4aDyLW9sXbHK-UHOpuNKBm6KDMHQy50A&oe=6B32ADF1" alt="แอ่งมองโกเลียอยู่ไหน" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">แอ่งมองโกเลียอยู่ไหน</div></div>' +
                    '</div>'
            },
            { 
              title: '5) เกาะและหมู่เกาะ (Islands)', 
              body: 'พบบริเวณชายฝั่งแปซิฟิกและมหาสมุทรอินเดีย ตั้งอยู่บนแนว <strong>วงแหวนแห่งไฟ (Ring of Fire)</strong> เช่น หมู่เกาะญี่ปุ่น, ฟิลิปปินส์, อินโดนีเซีย มีทั้งเกาะภูเขาไฟมีพลังและดับสนิท' +
                    '<div style="margin-top:14px;display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;">' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk5-4.fna.fbcdn.net/v/t39.30808-6/982584047_29942134242049451_4466496877569275228_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeG89f7GzFwAbq-X7xhSk7vXyEyN2uURA3_ITI3a5REDf6tlsZRSPVl6sA4LdCsRX8oEwcY_6iIZ72BQBObH0w0R&_nc_ohc=JhlxduUGCdwQ7kNvwGLGop7&_nc_oc=Ado2iazOsng_qDxmoh1hVH9ZLf08fX2yCnXCE8QOrD8q7WWScVK_G8qjYUaQpkDg7O0&_nc_zt=23&_nc_ht=scontent.fbkk5-4.fna&_nc_gid=WUt0PJaco7begNxD5DBBrg&_nc_ss=7b3a8&oh=00_AQVFbdpIicJr62D9BxbhzTo6gx3ZnYwy0j42YAPZUp4dMA&oe=6B328DD4" data-caption="หมู่เกาะญี่ปุ่น" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk5-4.fna.fbcdn.net/v/t39.30808-6/982584047_29942134242049451_4466496877569275228_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeG89f7GzFwAbq-X7xhSk7vXyEyN2uURA3_ITI3a5REDf6tlsZRSPVl6sA4LdCsRX8oEwcY_6iIZ72BQBObH0w0R&_nc_ohc=JhlxduUGCdwQ7kNvwGLGop7&_nc_oc=Ado2iazOsng_qDxmoh1hVH9ZLf08fX2yCnXCE8QOrD8q7WWScVK_G8qjYUaQpkDg7O0&_nc_zt=23&_nc_ht=scontent.fbkk5-4.fna&_nc_gid=WUt0PJaco7begNxD5DBBrg&_nc_ss=7b3a8&oh=00_AQVFbdpIicJr62D9BxbhzTo6gx3ZnYwy0j42YAPZUp4dMA&oe=6B328DD4" alt="หมู่เกาะญี่ปุ่น" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">หมู่เกาะญี่ปุ่น</div></div>' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk5-1.fna.fbcdn.net/v/t39.30808-6/984500398_29942144405381768_6017494341286038287_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEy0C4JMxH3bStE6k2AVcOwDHGAH_CTiA8McYAf8JOIDwv8L-Fno9N1Ox03OgSfW2B8NqgSL_BUIvpMfG03pFjG&_nc_ohc=KJ-l5BHKwdoQ7kNvwHag0_i&_nc_oc=Adpi8eivPA5p0ILx47aUrm1FbmG3Esf8anL-pfWcj3eUiNauqXi6AwFMvwTGtp2RtaA&_nc_zt=23&_nc_ht=scontent.fbkk5-1.fna&_nc_gid=0Fn_0bNAeyteBCVc0d0-mQ&_nc_ss=7b3a8&oh=00_AQVHDFJ2E66GvnpQl4DW9SSFQASnhDUAtXCD77371GFlZA&oe=6B328B12" data-caption="ฟิลิปปินส์อยู่ไหน" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk5-1.fna.fbcdn.net/v/t39.30808-6/984500398_29942144405381768_6017494341286038287_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEy0C4JMxH3bStE6k2AVcOwDHGAH_CTiA8McYAf8JOIDwv8L-Fno9N1Ox03OgSfW2B8NqgSL_BUIvpMfG03pFjG&_nc_ohc=KJ-l5BHKwdoQ7kNvwHag0_i&_nc_oc=Adpi8eivPA5p0ILx47aUrm1FbmG3Esf8anL-pfWcj3eUiNauqXi6AwFMvwTGtp2RtaA&_nc_zt=23&_nc_ht=scontent.fbkk5-1.fna&_nc_gid=0Fn_0bNAeyteBCVc0d0-mQ&_nc_ss=7b3a8&oh=00_AQVHDFJ2E66GvnpQl4DW9SSFQASnhDUAtXCD77371GFlZA&oe=6B328B12" alt="ฟิลิปปินส์อยู่ไหน" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">ฟิลิปปินส์อยู่ไหน</div></div>' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk5-3.fna.fbcdn.net/v/t39.30808-6/980766557_29942159918713550_6960515216212469961_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeHpoZGqMQhNiu91bcfL3eqyTqmkx6HDBrBOqaTHocMGsPNFbwk_rXZiqDpdk1Av22SxypmQzKaXKzp8esAtTV5N&_nc_ohc=ih4bV-532OoQ7kNvwENxshx&_nc_oc=Ado-kXByOLd_X42x450WMyVB3gAjzTsaJHDMi7HZtSdZ7QB_KaJPNqKTf0F7p_y_3Dg&_nc_zt=23&_nc_ht=scontent.fbkk5-3.fna&_nc_gid=8vRTthv1YD4cQ3Xkc3Up8Q&_nc_ss=7b3a8&oh=00_AQWisNsEtVNNwUwKT2Y-T0dur_kGg0GRYJg63Zgq7TVi2A&oe=6B329845" data-caption="อินโดนีเซียอยู่ไหน" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk5-3.fna.fbcdn.net/v/t39.30808-6/980766557_29942159918713550_6960515216212469961_n.jpg?stp=dst-jpg_tt6&cstp=mx1920x1080&ctp=s1920x1080&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeHpoZGqMQhNiu91bcfL3eqyTqmkx6HDBrBOqaTHocMGsPNFbwk_rXZiqDpdk1Av22SxypmQzKaXKzp8esAtTV5N&_nc_ohc=ih4bV-532OoQ7kNvwENxshx&_nc_oc=Ado-kXByOLd_X42x450WMyVB3gAjzTsaJHDMi7HZtSdZ7QB_KaJPNqKTf0F7p_y_3Dg&_nc_zt=23&_nc_ht=scontent.fbkk5-3.fna&_nc_gid=8vRTthv1YD4cQ3Xkc3Up8Q&_nc_ss=7b3a8&oh=00_AQWisNsEtVNNwUwKT2Y-T0dur_kGg0GRYJg63Zgq7TVi2A&oe=6B329845" alt="อินโดนีเซียอยู่ไหน" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">อินโดนีเซียอยู่ไหน</div></div>' +
                    '<div class="plain-img-card" data-fullsrc="https://scontent.fbkk6-1.fna.fbcdn.net/v/t39.30808-6/475743923_624047866655615_8435913188173483094_n.jpg?stp=dst-jpg_tt6&cstp=mx2000x1414&ctp=s720x720&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEZ5Ej86QtojzxkI9xD5jZLct5CeuJ1tlRy3kJ64nW2VLEsw4YjH3tgNYgvjCfJMC3Mm-XTUrXX9nvu149x_gW3&_nc_ohc=G074vvH_qw8Q7kNvwEtQo4E&_nc_oc=AdpZbMyVusIEBAoWb7RKvEGKpGX9VX7xOIH68q6_KoECI-nGZfWV1bi3MXnRz9aNWD0&_nc_zt=23&_nc_ht=scontent.fbkk6-1.fna&_nc_gid=FYCF8vDJmG0GnKbf_RkgDg&_nc_ss=7b3a8&oh=00_AQXaWQah5tYRjMn4nAk9o2AVliuJ_cWM_-NyMVYkwOAukQ&oe=6B329F3D" data-caption="รู้จักวงแหวนแห่งไฟ" style="cursor:pointer;background:var(--bg-subtle);border-radius:10px;padding:6px;text-align:center;border:1px solid var(--border);transition:transform 0.2s;"><img src="https://scontent.fbkk6-1.fna.fbcdn.net/v/t39.30808-6/475743923_624047866655615_8435913188173483094_n.jpg?stp=dst-jpg_tt6&cstp=mx2000x1414&ctp=s720x720&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeEZ5Ej86QtojzxkI9xD5jZLct5CeuJ1tlRy3kJ64nW2VLEsw4YjH3tgNYgvjCfJMC3Mm-XTUrXX9nvu149x_gW3&_nc_ohc=G074vvH_qw8Q7kNvwEtQo4E&_nc_oc=AdpZbMyVusIEBAoWb7RKvEGKpGX9VX7xOIH68q6_KoECI-nGZfWV1bi3MXnRz9aNWD0&_nc_zt=23&_nc_ht=scontent.fbkk6-1.fna&_nc_gid=FYCF8vDJmG0GnKbf_RkgDg&_nc_ss=7b3a8&oh=00_AQXaWQah5tYRjMn4nAk9o2AVliuJ_cWM_-NyMVYkwOAukQ&oe=6B329F3D" alt="รู้จักวงแหวนแห่งไฟ" style="width:100%;height:85px;object-fit:cover;border-radius:6px;"/><div style="font-size:0.75rem;font-weight:600;margin-top:4px;color:var(--text-primary);">รู้จักวงแหวนแห่งไฟ</div></div>' +
                    '</div>'
            },
          ]
        },
        questions: [
          {
            type: 'think',
            prompt: 'คำถามชวนคิด: การตั้งถิ่นฐานบนเกาะภูเขาไฟ (เช่น เกาะชวา ประเทศอินโดนีเซีย) มีทั้งโอกาสและความเสี่ยงอย่างไร?',
            answerHint: 'โอกาส: ดินภูเขาไฟอุดมสมบูรณ์ด้วยแร่ธาตุ ปลูกพืชได้ผลผลิตสูง / ความเสี่ยง: เสี่ยงต่อภูเขาไฟปะทุและแผ่นดินไหว'
          },
          {
            type: 'fill',
            prompt: 'เติมคำ: ที่ราบสูงที่สูงเฉลี่ย 4,500 เมตรและได้รับฉายาว่า "หลังคาโลก" คือ ______',
            bank: ['ที่ราบสูงทิเบต', 'ที่ราบสูงเดกกัน', 'ที่ราบสูงอิหร่าน', 'ที่ราบสูงโคราช'],
            answer: 'ที่ราบสูงทิเบต',
            explain: 'ที่ราบสูงทิเบตอยู่ระหว่างเทือกเขาหิมาลัยกับเทือกเขาคุนลุน สูงเฉลี่ย 4,500 เมตร'
          }
        ]
      }
    ],
    flashcards: [
      { front: 'ที่ราบใหญ่สุดในเอเชีย', back: 'ที่ราบไซบีเรียตะวันตก (เกิดจากแม่น้ำอ็อบ-เยนิเซย์)' },
      { front: 'ชุมเขาปามีร์ (Pamir Knot)', back: 'จุดรวมเทือกเขาสูงขนาดใหญ่ในเอเชียกลาง-ใต้ สูงกว่า 6,000 เมตร' },
      { front: 'หลังคาโลก', back: 'ที่ราบสูงทิเบต (สูงเฉลี่ย 4,500 เมตรจากระดับทะเล)' },
      { front: 'ตัวอย่างแอ่งแผ่นดิน', back: 'แอ่งทาริม, แอ่งซุงกาเรีย, แอ่งคาซัค, แอ่งไฉด้าม, แอ่งเสฉวน' },
      { front: 'แนววงแหวนแห่งไฟ (Ring of Fire)', back: 'แนวรอยต่อแผ่นเปลือกโลกรอบมหาสมุทรแปซิฟิก ทำให้ญี่ปุ่น ฟิลิปปินส์ อินโดนีเซียมีภูเขาไฟและแผ่นดินไหวบ่อย' }
    ],
    postTest: [
      { q: 'ภูมิประเทศแบบใดเกิดจากการทับถมของตะกอนแม่น้ำและเหมาะแก่การเพาะปลูกมากที่สุด?', options: ['ที่ราบ', 'แอ่งแผ่นดิน', 'เทือกเขาสูง', 'ที่ราบสูง'], answer: 0 },
      { q: 'สถานที่ใดได้รับฉายาว่า "หลังคาโลก"?', options: ['เทือกเขาหิมาลัย', 'ที่ราบสูงเดกกัน', 'ที่ราบสูงทิเบต', 'คาบสมุทรอาหรับ'], answer: 2 },
      { q: 'จุดรวมเทือกเขาสูงขนาดใหญ่ในเอเชียเรียกว่าอะไร?', options: ['ชุมเขาปามีร์', 'วงแหวนแห่งไฟ', 'เทือกเขาอูราล', 'แอ่งทาริม'], answer: 0 },
      { q: 'ข้อใดเป็นตัวอย่างของภูมิประเทศแบบ "แอ่งแผ่นดิน" ทั้งหมด?', options: ['แอ่งทาริม และ แอ่งเสฉวน', 'ที่ราบสูงอิหร่าน และ เดกกัน', 'เกาะสุมาตรา และ เกาะชวา', 'เทือกเขาอัลไต และ เทียนซาน'], answer: 0 },
      { q: 'เหตุใดหมู่เกาะญี่ปุ่น อินโดนีเซีย และฟิลิปปินส์ จึงมีโอกาสเกิดแผ่นดินไหวและภูเขาไฟระเบิดบ่อยครั้ง?', options: ['อยู่ใกล้เส้นศูนย์สูตร', 'ตั้งอยู่บนแนววงแหวนแห่งไฟ', 'มีกระแสน้ำอุ่นไหลผ่าน', 'ถูกลมมรสุมพัดผ่านตลอดปี'], answer: 1 }
    ]
  },

  {
    id: '1.3',
    part: 1,
    num: '1.3',
    title: 'ลักษณะภูมิอากาศและพืชพรรณธรรมชาติ',
    shortDesc: 'ปัจจัยควบคุมภูมิอากาศ และเขตภูมิอากาศ 11 แบบพร้อมพืชพรรณธรรมชาติ',
    kpa: {
      K: 'อธิบายปัจจัยควบคุมภูมิอากาศ และจำแนกเขตภูมิอากาศ 11 แบบพร้อมพืชพรรณธรรมชาติในทวีปเอเชียได้',
      P: 'วิเคราะห์ความสัมพันธ์ระหว่างปัจจัยทางกายภาพกับภูมิอากาศและพืชพรรณธรรมชาติในทวีปเอเชีย',
      A: 'เห็นคุณค่าของการปรับตัวของมนุษย์ให้สอดคล้องกับสภาพภูมิอากาศ'
    },
    activityType: 'climate_sim',
    activityTitle: 'Climate & Vegetation Zone Simulator',
    steps: [
      {
        title: 'ขั้นที่ 1: ปัจจัยควบคุมภูมิอากาศในทวีปเอเชีย',
        narration: 'ภูมิอากาศในทวีปเอเชียแตกต่างกันมากจาก 6 ปัจจัยหลัก ได้แก่ ตำแหน่งละติจูด ความสูงของพื้นที่ ระยะห่างจากทะเล แนวทิวเขาขวางลม ทิศทางลมประจำปี และกระแสน้ำในมหาสมุทร',
        diagram: 'climate_factors',
        content: `
          <p>ความกว้างใหญ่ของทวีปเอเชียทำให้มี <strong>6 ปัจจัยหลัก</strong> ที่กำหนดลักษณะภูมิอากาศ:</p>
          <ul>
            <li><strong>1. ละติจูด:</strong> ใกล้ศูนย์สูตรอากาศร้อน ใกล้ขั้วโลกเหนืออากาศหนาว</li>
            <li><strong>2. ความสูงต่ำของพื้นที่:</strong> ยิ่งสูงอุณหภูมิยิ่งลดลง (เช่น ทิเบต)</li>
            <li><strong>3. ใกล้-ไกลทะเล:</strong> ใกล้ทะเลชุ่มชื้น ใจกลางทวีปแห้งแล้ง</li>
            <li><strong>4. ทิศทางลม &amp; หย่อมความกดอากาศ:</strong> L (ต่ำ) = เกิดเมฆฝน / H (สูง) = แห้งแล้ง</li>
            <li><strong>5. แนวทิวเขา:</strong> หน้าเขารับฝนชุก หลังเขาเป็นเขตอับฝน</li>
            <li><strong>6. กระแสน้ำ &amp; พายุหมุนเขตร้อน:</strong> กระแสน้ำอุ่นนำความชื้น กระแสน้ำเย็นทำให้อากาศแห้ง</li>
          </ul>
        `,
        questions: [
          {
            type: 'tf',
            prompt: 'ถูกหรือผิด: บริเวณใจกลางทวีปที่อยู่ห่างไกลทะเลมักมีความชื้นน้อยและแห้งแล้งกว่าพื้นที่ชายฝั่ง',
            answer: true,
            explain: 'ถูกต้อง เพราะไอน้ำจากมหาสมุทรพัดเข้าไปไม่ถึงใจกลางทวีป'
          },
          {
            type: 'mcq',
            prompt: 'หย่อมความกดอากาศต่ำ (L) มักทำให้เกิดสภาพอากาศแบบใด?',
            options: ['อากาศเย็น แห้งแล้ง ฟ้าใส', 'อากาศร้อนยกตัว เกิดเมฆและฝน', 'หิมะตกหนักตลอดปี', 'พายุทรายในทะเลทราย'],
            answer: 1,
            explain: 'หย่อมความกดอากาศต่ำ (L) อากาศร้อนจะลอยตัวสูงขึ้น เกิดการกลั่นตัวเป็นเมฆและฝน'
          }
        ]
      },
      {
        title: 'ขั้นที่ 2: เขตภูมิอากาศ 11 แบบ และพืชพรรณธรรมชาติ',
        narration: 'ทวีปเอเชียแบ่งเขตภูมิอากาศได้ 11 แบบ ตั้งแต่เขตร้อนแถบศูนย์สูตร มรสุม สะวันนา ทะเลทราย เมดิเตอร์เรเนียน อบอุ่นชื้น ไปจนถึงกึ่งอาร์กติก ทุนดรา และเขตที่สูง',
        content: `<p>สำรวจเขตภูมิอากาศทั้ง 11 แบบและพืชพรรณเด่นในแต่ละเขต:</p>`,
        widget: {
          type: 'tabs',
          tabs: [
            { label: 'เขตร้อน (1-4)', body: '<strong>1. แถบศูนย์สูตร (Af):</strong> อินโดนีเซีย มาเลเซีย สิงคโปร์ — ป่าดิบชื้นไม่ผลัดใบ (27°C, ฝน 3,075 มม.)<br><strong>2. แบบมรสุม (Am):</strong> ภาคใต้ไทย เวียดนามกลาง ตต.เฉียงใต้อินเดีย — ป่าดิบชื้นไม้เนื้อแข็ง<br><strong>3. แบบสะวันนา (Aw):</strong> ไทย ลาว เมียนมา กัมพูชา — ป่าโปร่งสลับทุ่งหญ้า<br><strong>4. ทะเลทรายเขตร้อน (BW):</strong> ซาอุฯ อิรัก คูเวต — ไม้พุ่มหนาม กระบองเพชร อินทผลัมในโอเอซิส' },
            { label: 'เขตอบอุ่น (5-8)', body: '<strong>5. ทะเลทรายเขตอบอุ่น:</strong> มองโกเลีย คาซัคสถาน ตะวันตกของจีน — ทุ่งหญ้าสั้น ป่าแคระ<br><strong>6. เมดิเตอร์เรเนียน (Cs):</strong> ตุรกี ซีเรีย เลบานอน อิสราเอล — ฤดูร้อนแห้ง ฤดูหนาวอุ่น (มะกอก องุ่น ส้ม)<br><strong>7. อบอุ่นชื้น (Cf):</strong> จีนตะวันออก ญี่ปุ่นตอนใต้ — ไม้ใบกว้างและใบแหลม<br><strong>8. ชื้นภาคพื้นทวีป (Df):</strong> จีน ตอ.เฉียงเหนือ ญี่ปุ่นเหนือ เกาหลี — ไม้เนื้ออ่อนสลับทุ่งหญ้า' },
            { label: 'เขตหนาว & ที่สูง (9-11)', body: '<strong>9. กึ่งอาร์กติก:</strong> รัสเซียในเอเชีย — ป่าสน <strong>"ไทกา"</strong> (Taiga)<br><strong>10. ทุนดรา (ET):</strong> ชายฝั่งมหาสมุทรอาร์กติก — หนาว 9-10 เดือน พบมอสส์ ไลเคน<br><strong>11. แบบที่สูง (H):</strong> ทิเบต เนปาล ภูฏาน — พืชเปลี่ยนแปลงตามระดับความสูง' }
          ]
        },
        questions: [
          {
            type: 'match',
            prompt: 'จับคู่เขตภูมิอากาศกับพืชพรรณธรรมชาติให้ถูกต้อง',
            pairs: [
              { left: 'แถบศูนย์สูตร', right: 'ป่าดิบชื้นไม่ผลัดใบ' },
              { left: 'แบบสะวันนา', right: 'ป่าโปร่งและทุ่งหญ้า' },
              { left: 'แบบกึ่งอาร์กติก', right: 'ป่าสนไทกา' },
              { left: 'แบบทุนดรา', right: 'มอสส์และไลเคน' }
            ]
          },
          {
            type: 'think',
            prompt: 'คำถามชวนคิด: เพราะเหตุใดเขตภูมิอากาศแบบเมดิเตอร์เรเนียนจึงปลูกมะกอก องุ่น และพืชเปลือกหนาได้ดี?',
            answerHint: 'เพราะฤดูร้อนแดดจัดและแห้งแล้ง พืชจึงปรับตัวให้มีเปลือกหนา ใบเล็ก ผิวมันเขียวตลอดปีเพื่อลดการคายน้ำ'
          }
        ]
      }
    ],
    flashcards: [
      { front: 'ลมมรสุม & หย่อม L/H', back: 'L (ความกดอากาศต่ำ) = ฝนตก / H (ความกดอากาศสูง) = แห้งแล้ง ฟ้าใส' },
      { front: 'เขตภูมิอากาศแบบศูนย์สูตร', back: 'ฝนชุกตลอดปี ~3,075 มม. พบป่าดิบชื้น (อินโดนีเซีย มาเลเซีย สิงคโปร์)' },
      { front: 'เขตภูมิอากาศแบบเมดิเตอร์เรเนียน', back: 'ฤดูร้อนแห้งแล้ง ฤดูหนาวอบอุ่นและมีฝนตก (ตุรกี ซีเรีย อิสราเอล) ปลูกส้ม องุ่น มะกอก' },
      { front: 'ป่าไทกา (Taiga)', back: 'ป่าสนไม้เนื้ออ่อนในเขตกึ่งอาร์กติกของไซบีเรีย' },
      { front: 'ทุนดรา (Tundra)', back: 'หนาวเย็น 9-10 เดือน/ปี พืชที่ขึ้นได้คือมอสส์และไลเคน' }
    ],
    postTest: [
      { q: 'ปัจจัยใดที่ทำให้ด้านหลังของแนวเทือกเขาสูงเกิด "เขตอับฝน" (Rain Shadow)?', options: ['กระแสน้ำเย็น', 'แนวทิวเขาขวางทิศทางลมชื้น', 'ระยะห่างจากเส้นศูนย์สูตร', 'พายุหมุนเขตร้อน'], answer: 1 },
      { q: 'ประเทศอินโดนีเซีย มาเลเซีย และสิงคโปร์ มีภูมิอากาศแบบใดเป็นหลัก?', options: ['แบบสะวันนา', 'แบบเมดิเตอร์เรเนียน', 'แบบแถบศูนย์สูตร', 'แบบชื้นภาคพื้นทวีป'], answer: 2 },
      { q: 'คำว่า "ไทกา" (Taiga) หมายถึงพืชพรรณในเขตภูมิอากาศใด?', options: ['ป่าสนในเขตกึ่งอาร์กติก', 'ทุ่งหญ้าในเขตสะวันนา', 'มอสส์ในเขตทุนดรา', 'กระบองเพชรในทะเลทราย'], answer: 0 },
      { q: 'พืชพรรณประเภท องุ่น มะกอก ส้ม ที่มีเปลือกหนา ใบเล็กผิวมัน พบมากในเขตภูมิอากาศใด?', options: ['แบบมรสุม', 'แบบเมดิเตอร์เรเนียน', 'แบบอบอุ่นชื้น', 'แบบที่สูง'], answer: 1 },
      { q: 'ภูมิอากาศแบบทุนดรามีพืชพรรณธรรมชาติเด่นคือข้อใด?', options: ['ตะเคียน และหวาย', 'สัก และไม้ไผ่', 'มอสส์ และไลเคน', 'โอ๊ค และสน'], answer: 2 }
    ]
  },

  {
    id: '1.4',
    part: 1,
    num: '1.4',
    title: 'ลักษณะทรัพยากรธรรมชาติ',
    shortDesc: 'ทรัพยากรดิน 7 เขต, น้ำผิวดิน/ใต้ดิน, ป่าไม้สัตว์ป่า และแร่พลังงาน',
    kpa: {
      K: 'ระบุประเภทและการกระจายตัวของทรัพยากรดิน น้ำ พืชพรรณ สัตว์ป่า แร่ และแร่พลังงานในทวีปเอเชียได้',
      P: 'วิเคราะห์ปัจจัยทางกายภาพที่ส่งผลต่อความอุดมสมบูรณ์และการตั้งถิ่นฐานบริเวณแหล่งทรัพยากรธรรมชาติ',
      A: 'ตระหนักถึงความสำคัญของการจัดการและใช้ทรัพยากรธรรมชาติอย่างยั่งยืน'
    },
    activityType: 'settlement_sim',
    activityTitle: 'Settlement & Resource Optimization Challenge',
    steps: [
      {
        title: 'ขั้นที่ 1: ทรัพยากรดิน และทรัพยากรน้ำ',
        narration: 'ทวีปเอเชียมีทรัพยากรดิน 7 เขต ที่อุดมสมบูรณ์ที่สุดคือดินที่ราบลุ่มแม่น้ำและดินภูเขาไฟ ส่วนทรัพยากรน้ำมีทั้งน้ำผิวดินจากธารน้ำแข็งหิมาลัย และน้ำใต้ดินหรือโอเอซิสในเขตทะเลทราย',
        diagram: 'resources_asia',
        content: `
          <p><strong>ดินและน้ำ</strong> เป็นรากฐานของการเกษตรและการตั้งถิ่นฐานของมนุษย์:</p>
        `,
        widget: {
          type: 'accordion',
          items: [
            { title: '🌱 ทรัพยากรดิน 7 เขตในเอเชีย', body: '1) <strong>ดินเขตกึ่งอาร์กติก/ทุนดรา:</strong> สลายตัวช้า สารอาหารต่ำ<br>2) <strong>ดินเขตอบอุ่น:</strong> สีน้ำตาล-ดำ อุดมสมบูรณ์ (จีน ตอ.เฉียงเหนือ — ข้าวสาลี/ถั่วเหลือง)<br>3) <strong>ดินเขตทะเลทราย:</strong> ขาดอินทรียวัตถุ ต้องใช้ชลประทานช่วย<br>4) <strong>ดินเขตร้อนชื้น:</strong> ฝนชะล้างมาก<br>5) <strong>ดินที่ราบลุ่มแม่น้ำ:</strong> อุดมสมบูรณ์มาก (ปลูกข้าว)<br>6) <strong>ดินภูเขาไฟ:</strong> แร่ธาตุสูง (อินโดนีเซีย ญี่ปุ่น ฟิลิปปินส์)<br>7) <strong>ดินเขตที่สูง:</strong> ชั้นดินบาง เสี่ยงพังทลาย' },
            { title: '💧 ทรัพยากรน้ำ (ผิวดิน & ใต้ดิน)', body: '• <strong>น้ำผิวดิน:</strong> ต้นน้ำสำคัญคือธารน้ำแข็งเทือกเขาหิมาลัยและเทียนซาน ก่อเกิดแม่น้ำฉางเจียง คงคา สินธุ โขง ซีร์ดาร์ยา<br>• <strong>น้ำใต้ดิน/โอเอซิส:</strong> สำคัญมากในเขตทะเลทรายเอเชียตะวันตกเฉียงใต้ เช่น ซาอุดีอาระเบีย ส่วนอิสราเอลมีการกลั่นน้ำทะเลเป็นน้ำจืด' }
          ]
        },
        questions: [
          {
            type: 'mcq',
            prompt: 'ดินประเภทใดมีความอุดมสมบูรณ์สูงเหมาะแก่การทำนาข้าวมากที่สุด?',
            options: ['ดินเขตกึ่งอาร์กติก', 'ดินที่ราบลุ่มแม่น้ำ และดินภูเขาไฟ', 'ดินเขตที่สูง', 'ดินเขตทะเลทราย'],
            answer: 1,
            explain: 'ดินที่ราบลุ่มแม่น้ำมีตะกอนธาตุอาหารอุดมสมบูรณ์ และดินภูเขาไฟมีแร่ธาตุสูง'
          },
          {
            type: 'tf',
            prompt: 'ถูกหรือผิด: ในเขตทะเลทรายของเอเชียตะวันตกเฉียงใต้ มีการนำน้ำใต้ดิน (โอเอซิส) และการกลั่นน้ำทะเลมาใช้ประโยชน์',
            answer: true,
            explain: 'ถูกต้อง เช่น อิสราเอลและซาอุดีอาระเบีย'
          }
        ]
      },
      {
        title: 'ขั้นที่ 2: ป่าไม้ สัตว์ป่า และแร่พลังงาน',
        narration: 'ป่าไม้แบ่งเป็นป่าเขตร้อน ป่าเขตอบอุ่น และป่าเขตกึ่งอาร์กติก ส่วนแร่พลังงานสำคัญ ได้แก่ ปิโตรเลียมในอ่าวเปอร์เซีย ยูเรเนียมในคาซัคสถาน ถ่านหินในจีน และอัญมณีในเมียนมา',
        content: `
          <p><strong>ป่าไม้และแร่ธาตุ</strong> สร้างรายได้มหาศาล แต่ต้องใช้อย่างยั่งยืน:</p>
        `,
        widget: {
          type: 'carousel',
          slides: [
            { title: '🌳 ป่าไม้ 3 เขตหลัก', text: '1) ป่าเขตร้อน (เอเชีย ตอ.ฉียงใต้/ใต้): หลากหลายทางชีวภาพ >50%<br>2) ป่าเขตอบอุ่น (จีน ญี่ปุ่น เกาหลี): ผลัดใบ<br>3) ป่ากึ่งอาร์กติก (ไซบีเรีย): ป่าสนไทกา มีการทำอุตสาหกรรมไม้มาก' },
            { title: '⛽ แร่และพลังงานรายภูมิภาค', text: '• เอเชีย ตต.ฉียงใต้ (อ่าวเปอร์เซีย): น้ำมันดิบ-แก๊สธรรมชาติ<br>• เอเชียกลาง (คาซัคสถาน): ยูเรเนียม เหล็ก น้ำมันแคสเปียน<br>• เอเชีย ตอ. (จีน): ถ่านหิน น้ำมัน / ญี่ปุ่นพึ่งพลังงานนิวเคลียร์<br>• เอเชีย ตอ.ฉียงใต้: อัญมณี (เมียนมา) ทองคำ (ฟิลิปปินส์) ปิโตรเลียม (บรูไน)' }
          ]
        },
        questions: [
          {
            type: 'fill',
            prompt: 'เติมคำ: ประเทศในเอเชียกลางที่เป็นแหล่งผลิตแร่เหล็กและแร่ยูเรเนียมสำคัญของโลกคือ ______',
            bank: ['คาซัคสถาน', 'ญี่ปุ่น', 'มัลดีฟส์', 'สิงคโปร์'],
            answer: 'คาซัคสถาน',
            explain: 'คาซัคสถานเป็นแหล่งผลิตยูเรเนียมและเหล็กอันดับต้นๆ ของโลก'
          },
          {
            type: 'think',
            prompt: 'คำถามชวนคิด: เพราะเหตุใดประเทศญี่ปุ่นจึงเลือกใช้เทคโนโลยีโรงไฟฟ้านิวเคลียร์เป็นหลักมากกว่าการใช้น้ำมันดิบหรือถ่านหิน?',
            answerHint: 'เพราะญี่ปุ่นมีทรัพยากรแร่พลังงานในประเทศจำกัด ต้องนำเข้าเชื้อเพลิงจากต่างประเทศ จึงใช้พลังงานนิวเคลียร์เพื่อความมั่นคงทางพลังงาน'
          }
        ]
      }
    ],
    flashcards: [
      { front: 'ดินภูเขาไฟพบมากที่ใด', back: 'หมู่เกาะญี่ปุ่น, อินโดนีเซีย, ฟิลิปปินส์ (แร่ธาตุสูงมาก)' },
      { front: 'ต้นน้ำสำคัญของแม่น้ำในเอเชีย', back: 'ธารน้ำแข็งบนเทือกเขาหิมาลัย (คงคา ฉางเจียง โขง) และเทียนซาน' },
      { front: 'ป่าเขตร้อนมีความสำคัญอย่างไร', back: 'เป็นที่อยู่ของสิ่งมีชีวิตมากกว่าร้อยละ 50 ของโลกและพืชหลากหลายที่สุด' },
      { front: 'แหล่งปิโตรเลียมใหญ่สุด', back: 'บริเวณอ่าวเปอร์เซีย (ซาอุดีอาระเบีย อิรัก อิหร่าน)' },
      { front: 'แร่เด่นในเอเชีย ตอ.ฉียงใต้', back: 'เมียนมา: ทับทิม หยก พลอย / ฟิลิปปินส์: ทองคำอันดับ 2 ของโลก / บรูไน: น้ำมัน-แก๊ส' }
    ],
    postTest: [
      { q: 'ดินในเขตใดเหมาะแก่การปลูกข้าวสาลี ข้าวโพด และถั่วเหลือง ในภาคตะวันออกเฉียงเหนือของจีน?', options: ['ดินเขตกึ่งอาร์กติก', 'ดินเขตอบอุ่น', 'ดินเขตทะเลทราย', 'ดินเขตที่สูง'], answer: 1 },
      { q: 'ประเทศใดในเอเชียตะวันตกเฉียงใต้ที่มีการกลั่นน้ำทะเลมาใช้เป็นน้ำจืดภายในประเทศ?', options: ['คาซัคสถาน', 'อิสราเอล', 'มองโกเลีย', 'เนปาล'], answer: 1 },
      { q: 'ป่าไม้ประเภทใดมีพื้นที่กว้างใหญ่ในไซบีเรียและมีการทำอุตสาหกรรมไม้เนื้ออ่อนมาก?', options: ['ป่าดิบชื้น', 'ป่าชายเลน', 'ป่าสนไทกา (กึ่งอาร์กติก)', 'ป่าเบญจพรรณ'], answer: 2 },
      { q: 'ประเทศใดมีแหล่งแร่ทองคำใหญ่เป็นอันดับ 2 ของโลกรองจากแอฟริกาใต้?', options: ['ฟิลิปปินส์', 'บรูไน', 'ลาว', 'ศรีลังกา'], answer: 0 },
      { q: 'แนวทางใดช่วยอนุรักษ์ทรัพยากรน้ำและดินในเขตแห้งแล้งได้อย่างยั่งยืน?', options: ['ขุดเจาะน้ำบาดาลเกินขนาด', 'ใช้ระบบชลประทานแบบประหยัดน้ำ (น้ำหยด)', 'ถางป่าต้นน้ำทั้งหมด', 'ปล่อยน้ำเสียลงแม่น้ำ'], answer: 1 }
    ]
  },

  {
    id: '1.5',
    part: 1,
    num: '1.5',
    title: 'ลักษณะประชากร',
    shortDesc: 'การตั้งถิ่นฐาน ความหนาแน่น และการเปลี่ยนแปลงโครงสร้างประชากร',
    kpa: {
      K: 'อธิบายรูปแบบการตั้งถิ่นฐาน การกระจายตัว และการเปลี่ยนแปลงโครงสร้างประชากรในทวีปเอเชียได้',
      P: 'สำรวจและวิเคราะห์ปัจจัยทางกายภาพและปัจจัยทางสังคมที่ส่งผลต่อการตั้งถิ่นฐานและความหนาแน่นของประชากร',
      A: 'สนใจและรับรู้ถึงแนวโน้มการเปลี่ยนแปลงทางประชากรศาสตร์ในทวีปเอเชีย'
    },
    activityType: 'pop_pyramid',
    activityTitle: 'Interactive Population Pyramid & Trend Analyzer',
    steps: [
      {
        title: 'ขั้นที่ 1: การตั้งถิ่นฐานและการกระจายตัวของประชากร',
        narration: 'ทวีปเอเชียมีประชากรประมาณ 4,730 ล้านคน คิดเป็นร้อยละ 60 ของประชากรโลก ตั้งถิ่นฐานหนาแน่นบริเวณที่ราบลุ่มแม่น้ำและหมู่เกาะภูเขาไฟ แต่เบาบางในเขตที่สูงและทะเลทราย',
        diagram: 'population_chart',
        content: `
          <p>ทวีปเอเชียมีประชากรมากที่สุดในโลก (~<strong>4,730 ล้านคน</strong> หรือร้อยละ 60 ของโลก ความหนาแน่นเฉลี่ย 148 คน/ตร.กม.)</p>
          <ul>
            <li><strong>หนาแน่นมาก:</strong> ที่ราบลุ่มแม่น้ำ (คงคา, ฉางเจียง, หวางเหอ) และหมู่เกาะภูเขาไฟ (เกาะชวา อินโดนีเซีย)</li>
            <li><strong>เบาบาง:</strong> เขตที่สูงอากาศหนาวจัด (ทิเบต, หิมาลัย) และเขตทะเลทรายแห้งแล้ง (อาหรับ, โกบี) ยกเว้นบริเวณโอเอซิส</li>
          </ul>
        `,
        questions: [
          {
            type: 'mcq',
            prompt: 'ภูมิภาคใดมีจำนวนประชากรมากที่สุดในทวีปเอเชีย?',
            options: ['เอเชียกลาง', 'เอเชียตะวันตกเฉียงใต้', 'เอเชียใต้', 'เอเชียตะวันออกเฉียงใต้'],
            answer: 2,
            explain: 'เอเชียใต้มีประชากรมากที่สุดประมาณ 2,008 ล้านคน รองลงมาคือเอเชียตะวันออก (1,674 ล้านคน)'
          },
          {
            type: 'tf',
            prompt: 'ถูกหรือผิด: บริเวณที่ราบลุ่มแม่น้ำคงคาและเกาะชวามีประชากรอาศัยอยู่เบาบาง',
            answer: false,
            explain: 'ผิด — ทั้งสองแห่งมีดินอุดมสมบูรณ์จึงมีประชากรอาศัยอยู่หนาแน่นที่สุดแห่งหนึ่งของโลก'
          }
        ]
      },
      {
        title: 'ขั้นที่ 2: การเปลี่ยนแปลงโครงสร้างประชากร',
        narration: 'ภูมิภาคเอเชียกลางและเอเชียตะวันตกเฉียงใต้มีอัตราเกิดสูง ส่วนเอเชียตะวันออกมีอัตราเกิดต่ำและเข้าสู่สังคมผู้สูงอายุ โดยเฉพาะญี่ปุ่นที่มีผู้สูงอายุถึงร้อยละ 29',
        content: `
          <p>โครงสร้างประชากร (วัยเด็ก - วัยทำงาน - วัยสูงอายุ) ของแต่ละภูมิภาคแตกต่างกันตามปัจจัยเศรษฐกิจ สังคม และนโยบาย:</p>
        `,
        widget: {
          type: 'accordion',
          items: [
            { title: '👶 ภูมิภาคที่มีอัตราเกิดสูง', body: '<strong>เอเชียกลาง (วัยเด็ก 31%)</strong> และ <strong>เอเชียตะวันตกเฉียงใต้ (วัยเด็ก 28%)</strong> ส่วนหนึ่งมาจากความเชื่อทางศาสนาอิสลามและโครงสร้างครอบครัว' },
            { title: '👴 ภูมิภาคที่เข้าสู่สังคมผู้สูงอายุ', body: '<strong>เอเชียตะวันออก (ผู้สูงอายุ 15%, วัยเด็ก 18.2%)</strong> เช่น จีน (เคยใช้นโยบายลูกคนเดียว), ญี่ปุ่น (ผู้สูงอายุสูงถึง 29%) และเกาหลีใต้ (นิยมเป็นโสด ไม่นิยมมีบุตรเพราะค่าครองชีพสูง)' }
          ]
        },
        questions: [
          {
            type: 'fill',
            prompt: 'เติมคำ: ประเทศในเอเชียที่มีสัดส่วนประชากรวัยสูงอายุมากที่สุดถึงร้อยละ 29 คือ ______',
            bank: ['ญี่ปุ่น', 'อินเดีย', 'คาซัคสถาน', 'อินโดนีเซีย'],
            answer: 'ญี่ปุ่น',
            explain: 'ญี่ปุ่นมีสัดส่วนประชากรวัยสูงอายุสูงที่สุดในเอเชีย (29%)'
          },
          {
            type: 'think',
            prompt: 'คำถามชวนคิด (H.O.T.S.): หากคนเอเชียเป็นโสดมากขึ้นและมีบุตรน้อยลงในอีก 50 ปีข้างหน้า จะส่งผลกระทบต่อเศรษฐกิจอย่างไร?',
            answerHint: 'เกิดภาวะขาดแคลนแรงงานวัยทำงาน ค่าใช้จ่ายในการดูแลผู้สูงอายุเพิ่มขึ้น และต้องพึ่งพาเทคโนโลยี/หุ่นยนต์หรือแรงงานต่างชาติมากขึ้น'
          }
        ]
      }
    ],
    flashcards: [
      { front: 'สัดส่วนประชากรเอเชียเทียบกับโลก', back: 'ประมาณ 4,730 ล้านคน หรือร้อยละ 60 ของประชากรโลก' },
      { front: 'ภูมิภาคที่มีประชากรมากสุด / น้อยสุด', back: 'มากสุด: เอเชียใต้ (2,008 ล้าน) / น้อยสุด: เอเชียกลาง (78 ล้าน)' },
      { front: 'บริเวณตั้งถิ่นฐานหนาแน่น', back: 'ที่ราบลุ่มแม่น้ำ (คงคา ฉางเจียง) และหมู่เกาะภูเขาไฟ (เกาะชวา)' },
      { front: 'สังคมผู้สูงอายุในเอเชีย', back: 'เด่นชัดในเอเชียตะวันออก โดยเฉพาะญี่ปุ่น (ผู้สูงอายุ ~29%) และเกาหลีใต้' }
    ],
    postTest: [
      { q: 'ประชากรทวีปเอเชียคิดเป็นสัดส่วนประมาณร้อยละเท่าใดของประชากรโลก?', options: ['ร้อยละ 25', 'ร้อยละ 40', 'ร้อยละ 60', 'ร้อยละ 80'], answer: 2 },
      { q: 'ปัจจัยใดทำให้บริเวณเกาะชวา ประเทศอินโดนีเซีย มีประชากรอาศัยอยู่หนาแน่น?', options: ['เป็นเขตทะเลทราย', 'มีดินภูเขาไฟอุดมสมบูรณ์และเป็นเมืองท่า', 'มีอากาศหนาวเย็นตลอดปี', 'อยู่สูงกว่าระดับทะเล 4,500 เมตร'], answer: 1 },
      { q: 'ภูมิภาคใดมีจำนวนประชากรน้อยที่สุดในทวีปเอเชีย?', options: ['เอเชียกลาง', 'เอเชียใต้', 'เอเชียตะวันออก', 'เอเชียตะวันออกเฉียงใต้'], answer: 0 },
      { q: 'เหตุใดอัตราเกิดในประเทศญี่ปุ่นและเกาหลีใต้จึงอยู่ในระดับต่ำ?', options: ['ขาดแคลนน้ำจืด', 'ค่าใช้จ่ายเลี้ยงดูบุตรสูงและนิยมเป็นโสด', 'มีนโยบายห้ามมีบุตร', 'เกิดสงครามกลางเมือง'], answer: 1 },
      { q: 'เมื่อสัดส่วนประชากรวัยสูงอายุเพิ่มขึ้นอย่างรวดเร็ว รัฐบาลควรเตรียมรับมืออย่างไร?', options: ['ปิดโรงเรียนทั้งหมด', 'พัฒนาระบบสวัสดิการผู้สูงอายุและเทคโนโลยีทดแทนแรงงาน', 'ลดพื้นที่เกษตรกรรม', 'ห้ามประชาชนเดินทางออกนอกประเทศ'], answer: 1 }
    ]
  },

  {
    id: '1.6',
    part: 1,
    num: '1.6',
    title: 'ลักษณะสังคมและวัฒนธรรม',
    shortDesc: 'เชื้อชาติ 3 กลุ่มใหญ่ ภาษา ศาสนา และการเปลี่ยนแปลงทางสังคม',
    kpa: {
      K: 'ระบุกลุ่มเชื้อชาติ กลุ่มภาษา ศาสนา และการเปลี่ยนแปลงทางสังคมและวัฒนธรรมในทวีปเอเชียได้',
      P: 'สำรวจและระบุทำเลที่ตั้งของกิจกรรมทางสังคมและวัฒนธรรม พร้อมวิเคราะห์ปัจจัยทางกายภาพและสังคมที่เกี่ยวข้อง',
      A: 'ยอมรับและเคารพในความหลากหลายทางวัฒนธรรมและศาสนาของประชากรในทวีปเอเชีย'
    },
    activityType: 'culture_expo',
    activityTitle: 'Cultural Diversity Virtual Exhibition & Case Scenario',
    steps: [
      {
        title: 'ขั้นที่ 1: เชื้อชาติ กลุ่มภาษา และศาสนาในเอเชีย',
        narration: 'ประชากรเอเชียประกอบด้วย 3 กลุ่มเชื้อชาติใหญ่ ได้แก่ มองโกลอยด์ คอเคซอยด์ และนิกรอยด์ มีภาษามากกว่า 1,000 ภาษา โดยภาษาจีนมีผู้ใช้มากที่สุด และเป็นแหล่งกำเนิดศาสนาสำคัญของโลก',
        diagram: 'culture_charts',
        content: `
          <p>ความกว้างใหญ่ของเอเชียก่อให้เกิดความหลากหลายทาง <strong>เชื้อชาติ ภาษา และศาสนา</strong>:</p>
        `,
        widget: {
          type: 'tabs',
          tabs: [
            { label: 'เชื้อชาติ (3 กลุ่ม)', body: '1) <strong>มองโกลอยด์:</strong> เอเชียตะวันออก ตะวันออกเฉียงใต้ และกลาง<br>2) <strong>คอเคซอยด์:</strong> เอเชียตะวันตกเฉียงใต้ และอินเดียตอนเหนือ<br>3) <strong>นิกรอยด์:</strong> อินเดียตอนใต้ ศรีลังกา และหมู่เกาะบางส่วน' },
            { label: 'ภาษา (>1,000 ภาษา)', body: '• ภาษาที่มีผู้ใช้มากที่สุดในเอเชียคือ <strong>ภาษาจีน</strong> รองลงมาคือ <strong>ภาษาฮินดี</strong><br>• กลุ่มประเทศอดีตสหภาพโซเวียตในเอเชียกลางใช้ภาษาประจำชาติตนเองและใช้ <strong>ภาษารัสเซีย</strong> เป็นภาษากลาง' },
            { label: 'ศาสนาสำคัญ', body: '• ต้นกำเนิดในเอเชีย ตต.ฉียงใต้: <strong>ยูดาห์, คริสต์, อิสลาม</strong><br>• ต้นกำเนิดในเอเชียใต้: <strong>ฮินดู, พุทธ</strong><br>• ต้นกำเนิดในเอเชียตะวันออก: <strong>ขงจื๊อ, เต๋า, ชินโต</strong><br>• นับถือมากสุดในเอเชีย: อิสลาม (26.4%) รองลงมา ฮินดู (22.3%)' }
          ]
        },
        questions: [
          {
            type: 'mcq',
            prompt: 'ศาสนาใดมีสัดส่วนผู้นับถือมากที่สุดในทวีปเอเชีย?',
            options: ['พระพุทธศาสนา', 'ศาสนาอิสลาม', 'ศาสนาคริสต์', 'ศาสนาฮินดู'],
            answer: 1,
            explain: 'ศาสนาอิสลามมีผู้นับถือมากที่สุดในเอเชีย (26.4%) รองลงมาคือฮินดู (22.3%)'
          },
          {
            type: 'match',
            prompt: 'จับคู่ศาสนา/ลัทธิกับภูมิภาคต้นกำเนิดให้ถูกต้อง',
            pairs: [
              { left: 'อิสลาม และ คริสต์', right: 'เอเชียตะวันตกเฉียงใต้' },
              { left: 'ฮินดู และ พุทธ', right: 'เอเชียใต้' },
              { left: 'ขงจื๊อ และ เต๋า', right: 'เอเชียตะวันออก (จีน)' },
              { left: 'ลัทธิชินโต', right: 'เอเชียตะวันออก (ญี่ปุ่น)' }
            ]
          }
        ]
      },
      {
        title: 'ขั้นที่ 2: สังคมเมืองและการผสมผสานทางวัฒนธรรม',
        narration: 'ความเจริญทางเทคโนโลยีทำให้เกิดสังคมเมืองเพิ่มขึ้น เช่น ในเอเชียตะวันตกเฉียงใต้ที่มีคนอยู่ในเมืองมากกว่าร้อยละ 70 และเกิดการผสมผสานวัฒนธรรมตะวันตกกับเอเชีย เช่น ดนตรี กีฬา อาหาร และสมาร์ตโฟน',
        content: `
          <p><strong>การเปลี่ยนแปลงทางสังคมและวัฒนธรรม</strong> ในยุคปัจจุบันมี 2 ด้านสำคัญ:</p>
          <ul>
            <li><strong>1) การพัฒนาเป็นสังคมเมือง (Urbanization):</strong> ประชากรย้ายเข้าเมืองใหญ่ที่มีโครงสร้างพื้นฐานและงานบริการ เช่น คูเวตซิตี โตเกียว เซี่ยงไฮ้ กรุงเทพฯ</li>
            <li><strong>2) การผสมผสานทางวัฒนธรรม:</strong> กีฬาสากล (ฟุตบอล ฮอกกี้), อาหารจานด่วนที่ปรับรสชาติให้เข้ากับเอเชีย, ดนตรี K-pop / J-pop และแบรนด์เทคโนโลยีจากเอเชีย</li>
          </ul>
        `,
        questions: [
          {
            type: 'tf',
            prompt: 'ถูกหรือผิด: การแลกเปลี่ยนวัฒนธรรมผ่านสื่อและเทคโนโลยีทำให้เกิดวัฒนธรรมผสมผสาน เช่น K-pop และอาหารฟิวชัน',
            answer: true,
            explain: 'ถูกต้อง เป็นการรับวัฒนธรรมตะวันตกมาประยุกต์เข้ากับเอกลักษณ์ของเอเชีย'
          },
          {
            type: 'think',
            prompt: 'คำถามชวนคิด: เมื่อต้องอยู่ร่วมกับเพื่อนต่างศาสนาและต่างวัฒนธรรม เราควรปฏิบัติตนอย่างไร?',
            answerHint: 'เคารพในความเชื่อ การแต่งกาย ข้อห้ามทางอาหาร และประเพณีของผู้อื่น ไม่ล้อเลียนหรือเลือกปฏิบัติ'
          }
        ]
      }
    ],
    flashcards: [
      { front: '3 กลุ่มเชื้อชาติใหญ่ในเอเชีย', back: 'มองโกลอยด์, คอเคซอยด์, นิกรอยด์' },
      { front: 'ภาษาที่มีผู้ใช้มากที่สุดในเอเชีย', back: 'อันดับ 1 ภาษาจีน / อันดับ 2 ภาษาฮินดี' },
      { front: 'ศาสนาที่มีผู้นับถือมากสุดในเอเชีย', back: 'อิสลาม (26.4%) รองลงมา ฮินดู (22.3%)' },
      { front: 'การพัฒนาเป็นสังคมเมืองในเอเชีย ตต.ฉียงใต้', back: '12 จาก 15 ประเทศมีประชากรในเมืองเกิน 70% เพราะพื้นที่ทั่วไปเป็นทะเลทราย จึงรวมตัวในเมืองท่าและโอเอซิส' }
    ],
    postTest: [
      { q: 'ประชากรส่วนใหญ่ในภูมิภาคเอเชียตะวันออกและเอเชียตะวันออกเฉียงใต้จัดอยู่ในกลุ่มเชื้อชาติใด?', options: ['คอเคซอยด์', 'มองโกลอยด์', 'นิกรอยด์', 'ออสตราลอยด์'], answer: 1 },
      { q: 'ภาษาใดมีผู้พูดมากที่สุดในทวีปเอเชีย?', options: ['ภาษาอาหรับ', 'ภาษาจีน', 'ภาษาฮินดี', 'ภาษาญี่ปุ่น'], answer: 1 },
      { q: 'ศาสนาคู่ใดมีต้นกำเนิดในภูมิภาคเอเชียใต้?', options: ['อิสลาม และ ยูดาห์', 'คริสต์ และ ชินโต', 'ฮินดู และ พระพุทธศาสนา', 'เต๋า และ ขงจื๊อ'], answer: 2 },
      { q: 'เหตุใดประชากรในเอเชียตะวันตกเฉียงใต้ส่วนใหญ่จึงอาศัยอยู่ในเขตเมืองมากกว่าร้อยละ 70?', options: ['พื้นที่รอบนอกเป็นทะเลทรายแห้งแล้ง จึงรวมตัวในเมืองที่มีน้ำและงาน', 'ไม่มีพื้นที่ตั้งหมู่บ้าน', 'กฎหมายบังคับให้อยู่ในเมือง', 'อากาศในเมืองหนาวเย็นกว่า'], answer: 0 },
      { q: 'ข้อใดแสดงถึงการเคารพความหลากหลายทางวัฒนธรรมได้อย่างเหมาะสม?', options: ['บังคับให้เพื่อนรับประทานอาหารเหมือนตนเอง', 'ศึกษาและเคารพข้อปฏิบัติทางศาสนาและประเพณีของเพื่อนต่างวัฒนธรรม', 'ล้อเลียนสำเนียงภาษาของคนต่างชาติ', 'หลีกเลี่ยงการทำงานร่วมกับคนต่างศาสนา'], answer: 1 }
    ]
  },

  {
    id: '1.7',
    part: 1,
    num: '1.7',
    title: 'ลักษณะเศรษฐกิจ',
    shortDesc: 'เกษตรกรรม อุตสาหกรรม พาณิชยกรรม คมนาคม และการพัฒนาสีเขียว',
    kpa: {
      K: 'อธิบายโครงสร้างทางเศรษฐกิจ (เกษตรกรรม อุตสาหกรรม พาณิชยกรรม การคมนาคมขนส่ง) และการเปลี่ยนแปลงทางเศรษฐกิจในทวีปเอเชียได้',
      P: 'สำรวจ ระบุทำเลที่ตั้ง และวิเคราะห์ปัจจัยทางกายภาพและสังคมที่ส่งผลต่อทำเลที่ตั้งกิจกรรมทางเศรษฐกิจ',
      A: 'ตระหนักถึงความสำคัญของการพัฒนาเศรษฐกิจที่สอดคล้องกับศักยภาพทางกายภาพและสังคม'
    },
    activityType: 'econ_locator',
    activityTitle: 'Economic Location Finder & Supply Chain Decision',
    steps: [
      {
        title: 'ขั้นที่ 1: โครงสร้างเศรษฐกิจ — เกษตรกรรม อุตสาหกรรม และพาณิชยกรรม',
        narration: 'เศรษฐกิจของทวีปเอเชียประกอบด้วยภาคเกษตรกรรม อุตสาหกรรม และพาณิชยกรรม โดยทุกภูมิภาคมีแรงงานในภาคพาณิชยกรรมและบริการมากที่สุด รองลงมาคือเกษตรกรรมและอุตสาหกรรม',
        diagram: 'economy_sectors',
        content: `
          <p>ทุกภูมิภาคในเอเชียมีสัดส่วนแรงงานใน <strong>ภาคพาณิชยกรรมและบริการมากที่สุด</strong> แต่จุดเด่นทางเศรษฐกิจต่างกันไปตามทรัพยากร:</p>
        `,
        widget: {
          type: 'tabs',
          tabs: [
            { label: '🌾 เกษตรกรรม', body: '• <strong>เอเชีย ตอ.ฉียงใต้ &amp; ใต้:</strong> ข้าวเจ้า ยางพารา ปาล์มน้ำมัน ชา เครื่องเทศ<br>• <strong>เอเชียตะวันออก:</strong> จีนปลูกข้าว/ข้าวสาลีมาก / ญี่ปุ่นใช้เทคโนโลยีเกษตรแม่นยำ<br>• <strong>เอเชียกลาง &amp; ตต.ฉียงใต้:</strong> ปลูกพืชใช้น้ำน้อย (ข้าวสาลี ข้าวบาร์เลย์ ฝ้าย องุ่น ส้ม) ในเขตชลประทานและเมดิเตอร์เรเนียน' },
            { label: '🏭 อุตสาหกรรม', body: '• <strong>จีน:</strong> "โรงงานของโลก" ผลิตเครื่องจักร เหล็ก สินค้าอุปโภคบริโภค<br>• <strong>ญี่ปุ่น &amp; เกาหลีใต้:</strong> เทคโนโลยีขั้นสูง ยานยนต์ อิเล็กทรอนิกส์<br>• <strong>อ่าวเปอร์เซีย &amp; คาซัคสถาน:</strong> ปิโตรเคมี กลั่นน้ำมัน<br>• <strong>ไทย &amp; มาเลเซีย:</strong> ชิ้นส่วนอิเล็กทรอนิกส์ ยานยนต์ แปรรูปอาหาร' },
            { label: '🛒 พาณิชยกรรม', body: '• <strong>จีน</strong> มีมูลค่าส่งออกและนำเข้าสูงที่สุดในเอเชีย<br>• <strong>สิงคโปร์</strong> เป็นศูนย์กลางการค้าและการเงิน (นำเข้าสินค้าแล้วขายต่อ)<br>• <strong>การท่องเที่ยว</strong> เติบโตสูง โดยเฉพาะในเอเชียตะวันออกเฉียงใต้' }
          ]
        },
        questions: [
          {
            type: 'mcq',
            prompt: 'ในทุกภูมิภาคของทวีปเอเชีย แรงงานส่วนใหญ่อยู่ในภาคการผลิตใดมากที่สุด?',
            options: ['ภาคเกษตรกรรม', 'ภาคอุตสาหกรรม', 'ภาคพาณิชยกรรมและบริการ', 'ภาคเหมืองแร่'],
            answer: 2,
            explain: 'จากสถิติแรงงานในทุกภูมิภาคของเอเชีย ภาคพาณิชยกรรมและการบริการมีสัดส่วนมากที่สุด (39%–65%)'
          },
          {
            type: 'fill',
            prompt: 'เติมคำ: ประเทศที่มีมูลค่าการส่งออกและนำเข้าสินค้าสูงที่สุดในทวีปเอเชียคือ ______',
            bank: ['จีน', 'บรูไน', 'ภูฏาน', 'ลาว'],
            answer: 'จีน',
            explain: 'จีนเป็นโรงงานของโลกและมีมูลค่าการค้าระหว่างประเทศสูงที่สุดในเอเชีย'
          }
        ]
      },
      {
        title: 'ขั้นที่ 2: การคมนาคมขนส่ง และเศรษฐกิจสีเขียว',
        narration: 'การคมนาคมขนส่งในเอเชียมีทั้งทางหลวงสายเอเชีย รถไฟความเร็วสูง ท่าอากาศยานนานาชาติชางงี และท่าเรือเซี่ยงไฮ้ พร้อมทั้งการมุ่งสู่เทคโนโลยีสีเขียวเพื่อลดมลพิษ',
        content: `
          <p><strong>เส้นทางคมนาคมขนส่ง</strong> เป็นหัวใจของห่วงโซ่อุปทานในเอเชีย:</p>
        `,
        widget: {
          type: 'accordion',
          items: [
            { title: '🚆 ทางถนน & ทางราง', body: '• <strong>ทางหลวงสายเอเชีย (Asian Highway):</strong> เชื่อมตั้งแต่ตุรกีถึงเวียดนาม<br>• <strong>ทางราง:</strong> จีนพัฒนารถไฟความเร็วสูง CRH และเส้นทางรถไฟขนส่งสินค้าที่ยาวที่สุดในโลก (เมืองอี้วู จีน – กรุงมาดริด สเปน >13,000 กม.)' },
            { title: '✈️ ทางอากาศ & 🚢 ทางน้ำ', body: '• <strong>ทางอากาศ:</strong> ท่าอากาศยานนานาชาติชางงี (สิงคโปร์) เป็นศูนย์กลางการบินสำคัญ<br>• <strong>ทางน้ำ:</strong> ท่าเรือเซี่ยงไฮ้ (จีน) มีปริมาณขนถ่ายตู้สินค้ามากที่สุดในโลก' },
            { title: '🌿 เศรษฐกิจสีเขียว (Green Economy)', body: 'การเติบโตทางเศรษฐกิจทำให้เกิดปัญหามลพิษ ญี่ปุ่นและธนาคารพัฒนาเอเชีย (ADB) จึงส่งเสริมการลงทุนใน <strong>เทคโนโลยีสีเขียว</strong> ที่เป็นมิตรต่อสิ่งแวดล้อม' }
          ]
        },
        questions: [
          {
            type: 'tf',
            prompt: 'ถูกหรือผิด: ท่าเรือเซี่ยงไฮ้ของจีนเป็นท่าเรือที่มีปริมาณขนถ่ายตู้สินค้ามากที่สุดในโลก',
            answer: true,
            explain: 'ถูกต้อง เพราะตั้งอยู่ปากแม่น้ำฉางเจียงและเป็นศูนย์กลางอุตสาหกรรมและการค้า'
          },
          {
            type: 'think',
            prompt: 'คำถามชวนคิด: หากนักเรียนต้องการตั้งโรงงานประกอบรถยนต์เพื่อส่งออกทางเรือ ควรเลือกทำเลที่ตั้งลักษณะใด?',
            answerHint: 'ควรตั้งใกล้ท่าเรือน้ำลึกและเส้นทางคมนาคมหลัก มีแรงงานและระบบสาธารณูปโภคพร้อม เช่น บริเวณชายฝั่งทะเลหรือเขตเศรษฐกิจพิเศษ'
          }
        ]
      }
    ],
    flashcards: [
      { front: 'ภาคแรงงานที่ใหญ่สุดในเอเชีย', back: 'ภาคพาณิชยกรรมและการบริการ (39%-65% ของแต่ละภูมิภาค)' },
      { front: 'โรงงานของโลก', back: 'ประเทศจีน (มีแรงงาน ทรัพยากร และมูลค่าส่งออก-นำเข้าสูงสุด)' },
      { front: 'ท่าเรือขนถ่ายสินค้าอันดับ 1 ของโลก', back: 'ท่าเรือเซี่ยงไฮ้ ประเทศจีน' },
      { front: 'ทางรถไฟขนส่งสินค้ายาวที่สุดในโลก', back: 'เส้นทางจากเมืองอี้วู (จีน) ไปยังกรุงมาดริด (สเปน) ระยะทางกว่า 13,000 กม.' },
      { front: 'เทคโนโลยีสีเขียว & ADB', back: 'ญี่ปุ่นร่วมกับธนาคารพัฒนาเอเชีย (ADB) สนับสนุนการพัฒนาเศรษฐกิจที่เป็นมิตรต่อสิ่งแวดล้อม' }
    ],
    postTest: [
      { q: 'ประเทศใดได้รับการขนานนามว่าเป็น "โรงงานของโลก" และมีมูลค่าการส่งออกสูงสุดในเอเชีย?', options: ['อินเดีย', 'จีน', 'ไทย', 'ซาอุดีอาระเบีย'], answer: 1 },
      { q: 'ประเทศสิงคโปร์มีพื้นที่เกษตรน้อย แต่มีเศรษฐกิจมั่งคั่งจากกิจกรรมใด?', options: ['เหมืองถ่านหิน', 'ศูนย์กลางการค้า การเงิน และท่าเรือขนถ่ายสินค้า', 'การเลี้ยงสัตว์เร่ร่อน', 'อุตสาหกรรมป่าไม้'], answer: 1 },
      { q: 'เส้นทางรถไฟสายใดมีความยาวที่สุดในโลก (กว่า 13,000 กิโลเมตร)?', options: ['โตเกียว – โอซากา', 'กรุงเทพฯ – เชียงใหม่', 'เมืองอี้วู (จีน) – กรุงมาดริด (สเปน)', 'นิวเดลี – มุมไบ'], answer: 2 },
      { q: 'ท่าเรือใดที่มีปริมาณการขนถ่ายตู้สินค้ามากที่สุดในโลก?', options: ['ท่าเรือเซี่ยงไฮ้', 'ท่าเรือย่างกุ้ง', 'ท่าเรือการาจี', 'ท่าเรือมุมไบ'], answer: 0 },
      { q: 'แนวคิด "เศรษฐกิจสีเขียว" (Green Economy) มุ่งเน้นแก้ปัญหาใดจากการขยายตัวทางอุตสาหกรรม?', options: ['ปัญหาการขาดแคลนแรงงาน', 'ปัญหาสิ่งแวดล้อมและมลพิษ', 'ปัญหาการจราจรทางอากาศ', 'ปัญหาประชากรเกิดมากเกินไป'], answer: 1 }
    ]
  }
];
