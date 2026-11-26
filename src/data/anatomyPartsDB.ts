import { AnatomyPartData } from './anatomyData';

export const ANATOMY_PARTS_DATABASE: AnatomyPartData[] = [
  // ==========================================
  // 01. 🦴 HỆ XƯƠNG (SKELETAL)
  // ==========================================
  // 1.1 Hộp sọ
  {
    id: 'skele_skull',
    code: 'SKULL',
    name_vi: 'Hộp sọ (Khối sọ & Khối mặt)',
    name_latin: 'Cranium et Ossa Faciei',
    name_en: 'Skull & Craniofacial Bones',
    systemId: 'SKELETAL',
    gender: 'both',
    category: 'head',
    hotspot: { top: '9%', left: '50%' },
    definition: 'Hộp sọ là cấu trúc xương phức tạp gồm 22 xương chính bảo vệ não bộ, tạo hình khuôn mặt, bảo vệ các giác quan và làm chỗ bám cho các cơ vùng đầu mặt.',
    location: 'Nằm ở phần đỉnh cao nhất của trục cơ thể, tiếp khớp với đốt sống cổ C1 (Atlas).',
    illustrationUrl: '/src/assets/images/skull_medical_photo_1791795541044.jpg',
    model3dUrl: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
    structures: [
      { name: 'Xương sọ não', detail: 'Xương trán, xương đỉnh, xương thái dương, xương chẩm, xương bướm, xương sàng.' },
      { name: 'Xương sọ mặt', detail: 'Xương mũi, xương hàm trên, xương hàm dưới, xương gò má, xương khẩu cái, xương lệ.' },
      { name: 'Xương móng (Hyoid)', detail: 'Xương hình móng ngựa ở vùng cổ trước làm điểm tựa cho đáy lưỡi.' }
    ],
    functions: [
      'Bảo vệ bộ não và các dây thần kinh sọ não',
      'Tạo cấu trúc hình thái cho khuôn mặt',
      'Bảo vệ các cơ quan giác quan quan trọng (mắt, tai, mũi, lưỡi)',
      'Là nơi bám của nhiều cơ vùng đầu, cơ nhai và cơ biểu cảm mặt'
    ],
    commonDiseases: ['Chấn thương sọ não', 'Gãy xương sọ', 'Gãy xương hàm', 'Viêm xoang hàm mặt', 'Dị tật hộp sọ', 'U xương vùng sọ'],
    criticalDiseases: ['Chảy máu nội sọ cấp / Xuất huyết dưới màng nhện', 'Gãy lún xương sọ', 'Vỡ nền sọ'],
    commonSymptoms: ['Đau đầu dữ dội sau va đập', 'Chảy dịch trong qua mũi/tai', 'Bầm tím quanh hốc mắt (dấu hiệu mắt kính râm)', 'Đau góc hàm khi nhai'],
    emergencyWarning: 'Đau đầu dữ dội, nôn vọt, mất tri giác hoặc chảy máu tai sau tai nạn cần gọi 115 ngay lập tức!',
    redFlags: ['Hôn mê / lơ mơ', 'Co giật', 'Yếu liệt chi', 'Giãn đồng tử một bên'],
    aiQuestionSuggestions: [
      'Sau khi va đập vùng đầu, những dấu hiệu nào cảnh báo chấn thương sọ não?',
      'Cách phân biệt đau đầu xoang và đau nửa đầu?',
      'Bị trật khớp thái dương hàm có tự nắn lại được không?'
    ],
    relatedHerbs: ['Đinh lăng', 'Hoa tam thất', 'Bạch quả'],
    healthTips: ['Luôn đội mũ bảo hiểm đạt chuẩn khi tham gia giao thông', 'Kiểm tra khớp cắn nếu hay đau khớp thái dương hàm']
  },

  // 1.2 Cột sống
  {
    id: 'skele_spine',
    code: 'SPINE_SYSTEM',
    name_vi: 'Cột sống (33 Đốt sống)',
    name_latin: 'Columna Vertebralis',
    name_en: 'Vertebral Spine Column',
    systemId: 'SKELETAL',
    gender: 'both',
    category: 'spine',
    hotspot: { top: '35%', left: '50%' },
    definition: 'Cột sống là cột trục nâng đỡ cơ thể gồm 33-34 đốt sống xếp chồng lên nhau thành các đoạn uốn cong sinh lý, liên kết qua các đĩa đệm và dây chằng, bảo vệ tủy sống.',
    location: 'Chạy dọc chính giữa lưng từ nền sọ (xương chẩm) xuống đến xương cụt vùng đáy chậu.',
    illustrationUrl: '/src/assets/images/spine_medical_photo_1791795559227.jpg',
    structures: [
      { name: 'Cột sống cổ (C1 - C7)', detail: 'Gồm C1 (Atlas - Đốt đội), C2 (Axis - Đốt trục) và C3-C7 linh hoạt nhất.' },
      { name: 'Cột sống ngực (T1 - T12)', detail: '12 đốt sống ngực gắn với 12 đôi xương sườn bảo vệ tim phổi.' },
      { name: 'Cột sống thắt lưng (L1 - L5)', detail: '5 đốt sống to bản chịu tải trọng nén ép lớn nhất của cơ thể.' },
      { name: 'Xương cùng & Xương cụt', detail: 'Khối xương cùng (S1-S5) và xương cụt neo giữ cơ sàn chậu.' }
    ],
    functions: [
      'Nâng đỡ toàn bộ trọng lượng cơ thể và duy trì tư thế thẳng đứng',
      'Cho phép vận động thân mình linh hoạt (cúi, ngửa, nghiêng, xoay)',
      'Bảo vệ tủy sống và các rễ thần kinh tủy gai'
    ],
    commonDiseases: ['Đau cổ vai gáy', 'Đau thắt lưng', 'Thoái hóa cột sống', 'Thoát vị đĩa đệm', 'Hẹp ống sống', 'Cong vẹo cột sống (Scoliosis)', 'Chèn ép rễ thần kinh / Đau thần kinh tọa'],
    criticalDiseases: ['Gãy vỡ đốt sống chèn ép tủy (Liệt tủy)', 'Lao cột sống (Bệnh Pott)', 'Hội chứng chùm đuôi ngựa'],
    commonSymptoms: ['Đau nhức cột sống lan xuống chân hoặc tay', 'Tê bì, châm chích ngón chân/ngón tay', 'Cứng lưng buổi sáng', 'Gù vẹo cột sống'],
    emergencyWarning: 'Tê bì mất cảm giác vùng đáy chậu quanh hậu môn kèm bí tiểu hoặc mất kiểm soát đại tiểu tiện là cấp cứu ngoại khoa khẩn cấp!',
    redFlags: ['Bí tiểu cấp tính kèm đau lưng', 'Yếu liệt chân đột ngột', 'Đau cột sống kèm sốt cao'],
    aiQuestionSuggestions: [
      'Tôi bị đau thắt lưng lan xuống bắp chân trái, có phải thoát vị đĩa đệm?',
      'Khi nào thoái hóa cột sống cần mổ và khi nào tập vật lý trị liệu?',
      'Tư thế ngồi làm việc đúng cách để tránh cong vẹo cột sống?'
    ],
    relatedHerbs: ['Độc hoạt', 'Đỗ trọng', 'Cốt toái bổ', 'Ngải cứu sao muối'],
    healthTips: ['Bê vác vật nặng bằng cách gập gối, giữ thẳng lưng', 'Tập bơi lội 2-3 buổi mỗi tuần để giảm áp lực đĩa đệm']
  },

  // 1.3 Lồng ngực
  {
    id: 'skele_ribcage',
    code: 'RIBCAGE',
    name_vi: 'Lồng ngực & Xương sườn',
    name_latin: 'Cavea Thoracis',
    name_en: 'Thoracic Cage & Ribs',
    systemId: 'SKELETAL',
    gender: 'both',
    category: 'chest',
    hotspot: { top: '28%', left: '48%' },
    definition: 'Lồng ngực là khung xương hình nón gồm xương ức phía trước, 12 đôi xương sườn hai bên và 12 đốt sống ngực phía sau, có chức năng bảo vệ tim, phổi và các cấu trúc quan trọng.',
    location: 'Nằm ở phần thân trên, ngăn cách với ổ bụng bởi cơ hoành.',
    illustrationUrl: '/src/assets/images/ribcage_medical_photo_1791795575430.jpg',
    structures: [
      { name: 'Xương ức', detail: 'Cán ức, thân ức và mỏm mũi kiếm nằm ở đường giữa ngực.' },
      { name: 'Xương sườn & Sụn sườn', detail: '12 đôi xương sườn (sườn thật, sườn giả, sườn cụt) và các khớp sườn đàn hồi.' },
      { name: 'Đốt sống ngực', detail: 'T1 - T12 làm trụ tựa phía sau cho các cung sườn.' }
    ],
    functions: [
      'Bảo vệ tim, phổi, phế quản và các đại mạch máu lớn',
      'Đóng vai trò cơ học co giãn thể tích lồng ngực hỗ trợ hô hấp',
      'Làm điểm tựa cho các cơ hoành, cơ ngực và cơ lưng'
    ],
    commonDiseases: ['Viêm sụn sườn (Hội chứng Tietze)', 'Rạn / Gãy xương sườn do chấn thương', 'Đau dây thần kinh liên sườn', 'Dị tật ngực lõm / ngực ức gà'],
    criticalDiseases: ['Mảng sườn di động (Gãy nhiều sườn 2 vị trí)', 'Tràn máu / Tràn khí màng phổi áp lực'],
    commonSymptoms: ['Đau nhói ngực khi hít thở sâu', 'Đau tăng khi ho hoặc xoay mình', 'Ấn đau chói tại vị trí sụn sườn'],
    emergencyWarning: 'Khó thở dồn dập, tím tái môi hoặc ngực phập phồng nghịch thường sau va chạm cần gọi 115 cấp cứu!',
    redFlags: ['Khó thở dữ dội', 'Thở nghịch thường (mảng sườn di động)', 'Ho khạc ra máu tươi'],
    aiQuestionSuggestions: [
      'Tôi bị đau nhói một bên sườn khi hít thở sâu, là đau sụn sườn hay bệnh phổi?',
      'Cách phân biệt đau thần kinh liên sườn và đau tim?'
    ],
    relatedHerbs: ['Lá lốt', 'Kinh giới', 'Ngải cứu'],
    healthTips: ['Tránh mang vác vật nặng tì đè lên lồng ngực', 'Tập các bài hít thở sâu mở rộng lồng ngực']
  },

  // 1.4 Chi trên
  {
    id: 'skele_upper_limb',
    code: 'UPPER_LIMBS_BONES',
    name_vi: 'Xương Chi trên (Tay)',
    name_latin: 'Ossa Membri Superioris',
    name_en: 'Bones of Upper Limb',
    systemId: 'SKELETAL',
    gender: 'both',
    category: 'limbs',
    hotspot: { top: '38%', left: '26%' },
    definition: 'Hệ thống xương chi trên gồm đai vai (xương đòn, xương bả vai) và phần tự do (xương cánh tay, xương quay, xương trụ, xương cổ tay, bàn tay, ngón tay) cho phép biên độ vận động tinh vi.',
    location: 'Hai bên thân mình, nối vào thân qua khớp ức đòn.',
    illustrationUrl: '/src/assets/images/upper_limb_photo_1791795731123.jpg',
    structures: [
      { name: 'Đai vai', detail: 'Xương đòn (xương quai xanh) và xương bả vai.' },
      { name: 'Cánh tay & Cẳng tay', detail: 'Xương cánh tay; Xương quay (bên ngón cái) và Xương trụ (bên ngón út).' },
      { name: 'Cổ tay & Bàn ngón tay', detail: '8 xương cổ tay (thuyền, nguyệt, tháp, đậu, thang, thê, cả, móc), 5 xương bàn tay và 14 đốt ngón tay.' }
    ],
    functions: [
      'Thực hiện các thao tác cầm nắm tinh tế và nâng đỡ',
      'Đảm bảo tầm với và sự linh hoạt tối đa trong không gian 3 chiều'
    ],
    commonDiseases: ['Gãy xương (gãy xương đòn, gãy đầu dưới xương quay)', 'Trật khớp vai / trật khớp khuỷu', 'Viêm khớp / Thoái hóa khớp bàn ngón tay', 'Hội chứng ống cổ tay', 'Viêm gân De Quervain'],
    criticalDiseases: ['Gãy xương hở kèm đứt bó mạch cánh tay / thần kinh quay'],
    commonSymptoms: ['Đau buốt sưng nề sau va chạm', 'Tê bì các đầu ngón tay cái, trỏ, giữa', 'Khó cầm nắm đồ vật'],
    emergencyWarning: 'Cẳng tay/cánh tay bị biến dạng góc gập bất thường, mất mạch quay hoặc lạnh đầu ngón tay cần cố định nẹp và đi cấp cứu ngay!',
    redFlags: ['Mất mạch quay ở cổ tay', 'Bàn tay biến dạng bất thường', 'Mất hoàn toàn cảm giác bàn tay'],
    aiQuestionSuggestions: [
      'Tê bì 3 ngón tay cái, trỏ, giữa về đêm có phải hội chứng ống cổ tay?',
      'Cách sơ cứu khi bị trật khớp vai?'
    ],
    relatedHerbs: ['Thiên niên kiện', 'Dây đau xương', 'Lá lốt'],
    healthTips: ['Nghỉ ngơi cổ tay 5 phút sau mỗi 45 phút gõ bàn phím', 'Tập xoay khớp vai nhẹ nhàng hàng ngày']
  },

  // 1.5 Chi dưới
  {
    id: 'skele_lower_limb',
    code: 'LOWER_LIMBS_BONES',
    name_vi: 'Xương Chi dưới (Chân)',
    name_latin: 'Ossa Membri Inferioris',
    name_en: 'Bones of Lower Limb',
    systemId: 'SKELETAL',
    gender: 'both',
    category: 'limbs',
    hotspot: { top: '74%', left: '44%' },
    definition: 'Xương chi dưới là các khối xương to khỏe chịu lực gồm xương đùi, xương bánh chè, xương chày, xương mác, xương cổ chân, bàn chân và ngón chân.',
    location: 'Nối từ khớp háng xuống đến bàn chân hai bên.',
    illustrationUrl: '/src/assets/images/lower_limb_photo_1791795749506.jpg',
    structures: [
      { name: 'Xương đùi & Xương bánh chè', detail: 'Xương đùi dài và khỏe nhất cơ thể; xương bánh chè bảo vệ mặt trước khớp gối.' },
      { name: 'Cẳng chân', detail: 'Xương chày chịu lực chính phía trong và Xương mác hỗ trợ phía ngoài.' },
      { name: 'Cổ chân & Bàn chân', detail: 'Xương gót, xương sên, xương ghe, các xương hộp, xương chêm, xương bàn và ngón chân.' }
    ],
    functions: [
      'Chịu tải và truyền toàn bộ trọng lượng cơ thể xuống mặt đất',
      'Tạo lực đẩy cho việc đi lại, chạy nhảy và giữ thăng bằng'
    ],
    commonDiseases: ['Gãy xương (gãy cổ xương đùi, gãy thân xương chày)', 'Thoái hóa khớp gối', 'Loãng xương', 'Bong gân cổ chân', 'Viêm gân gót Achilles', 'Đau gót chân (Viêm cân gan chân)'],
    criticalDiseases: ['Gãy cổ xương đùi ở người cao tuổi (nguy cơ nằm liệt, tắc mạch)', 'Hội chứng khoang cẳng chân'],
    commonSymptoms: ['Đau khớp gối khi lên xuống cầu thang', 'Tiếng kêu lạo xạo khớp gối', 'Đau thốn gót chân bước chân đầu tiên buổi sáng', 'Sưng bầm tím mắt cá chân'],
    emergencyWarning: 'Người lớn tuổi ngã không đứng dậy được, chân bên đau ngắn hơn và xoay ngoài là dấu hiệu gãy cổ xương đùi cần đi viện ngay!',
    redFlags: ['Không thể chịu lực bước đi sau ngã', 'Cẳng chân căng cứng đau dữ dội (chèn ép khoang)', 'Tím tái đầu ngón chân'],
    aiQuestionSuggestions: [
      'Thoái hóa khớp gối giai đoạn sớm nên tập luyện và bổ sung chất gì?',
      'Bị đau thốn gót chân mỗi sáng thức dậy là bệnh gì?'
    ],
    relatedHerbs: ['Ngưu tất', 'Cẩu tích', 'Đỗ trọng', 'Dây đau xương'],
    healthTips: ['Duy trì cân nặng hợp lý để giảm tải cho khớp gối', 'Đi giày có đệm êm hỗ trợ vòm bàn chân']
  },

  // 1.6 Khung chậu
  {
    id: 'skele_pelvis',
    code: 'PELVIS',
    name_vi: 'Khung chậu',
    name_latin: 'Pelvis',
    name_en: 'Pelvic Girdle',
    systemId: 'SKELETAL',
    gender: 'both',
    category: 'pelvis',
    hotspot: { top: '55%', left: '50%' },
    definition: 'Khung chậu là vòng xương khép kín gồm hai xương chậu (xương cánh chậu, xương mu, xương ngồi) và xương cùng phía sau, làm cầu nối thân trên với hai chân.',
    location: 'Đáy thân mình, giữa thắt lưng và hai đùi.',
    illustrationUrl: '/src/assets/images/pelvis_photo_1791795766927.jpg',
    structures: [
      { name: 'Xương cánh chậu', detail: 'Bản xương rộng tạo mào chậu hai bên hông.' },
      { name: 'Xương mu & Khớp mu', detail: 'Nằm ở phía trước, có thể giãn nhẹ khi phụ nữ sinh nở.' },
      { name: 'Xương ngồi & Ổ cối', detail: 'Ụ ngồi chịu lực khi ngồi; ổ cối tiếp khớp với chỏm xương đùi.' },
      { name: 'Xương cùng (Sacrum)', detail: 'Khóa chặt vòm chậu phía sau qua khớp cùng chậu.' }
    ],
    functions: [
      'Nâng đỡ thân mình và truyền trọng lượng xuống hai chân',
      'Bảo vệ các cơ quan vùng chậu (bàng quang, trực tràng, tử cung, tiền liệt tuyến)',
      'Tham gia vận động bước đi và quá trình sinh nở ở nữ giới'
    ],
    commonDiseases: ['Viêm khớp cùng chậu', 'Thoái hóa khớp háng', 'Đau khớp mu sau sinh', 'Hoại tử vô khuẩn chỏm xương đùi'],
    criticalDiseases: ['Vỡ khung chậu do tai nạn giao thông (chảy máu ồ ạt sau phúc mạc)'],
    commonSymptoms: ['Đau vùng mông thắt lưng lan xuống đùi', 'Đau buốt vùng khớp mu khi đi lại', 'Đi khập khiễng'],
    emergencyWarning: 'Đau dữ dội vùng chậu sau tai nạn kèm tụt huyết áp hoặc tiểu ra máu là vỡ xương chậu nguy kịch cần cấp cứu 115!',
    redFlags: ['Sốc mất máu, mạch nhanh huyết áp tụt', 'Tiểu ra máu tươi sau chấn thương hông', 'Mất vững khung chậu'],
    aiQuestionSuggestions: [
      'Phụ nữ sau sinh bị đau buốt vùng khớp mu thì bao lâu hồi phục?',
      'Dấu hiệu nhận biết sớm hoại tử vô khuẩn chỏm xương đùi?'
    ],
    relatedHerbs: ['Cốt toái bổ', 'Đỗ trọng', 'Đinh lăng'],
    healthTips: ['Bổ sung đầy đủ canxi trong thai kỳ và sau sinh', 'Tập bài tập sàn chậu Kegel để bảo vệ đáy chậu']
  },

  // ==========================================
  // 02. 💪 HỆ CƠ (MUSCULAR)
  // ==========================================
  {
    id: 'musc_system_overview',
    code: 'MUSCULAR_SYSTEM',
    name_vi: 'Hệ thống Cơ bắp toàn thân',
    name_latin: 'Systema Musculare',
    name_en: 'Muscular System',
    systemId: 'MUSCULAR',
    gender: 'both',
    category: 'general',
    hotspot: { top: '30%', left: '38%' },
    definition: 'Hệ cơ gồm hơn 600 cơ vân, cơ tim và cơ trơn, chiếm khoảng 40% trọng lượng cơ thể, có khả năng co giãn tạo lực vận động, duy trì tư thế và sản sinh nhiệt.',
    location: 'Phân bố rộng khắp toàn bộ cơ thể từ đầu mặt đến các ngón chân.',
    illustrationUrl: '/src/assets/images/muscular_photo_1791795784334.jpg',
    structures: [
      { name: 'Cơ đầu mặt & Cơ cổ', detail: 'Cơ thái dương, cơ cắn, cơ ức đòn chũm, cơ bám da mặt.' },
      { name: 'Cơ thân mình (Ngực, Bụng, Lưng)', detail: 'Cơ ngực lớn, cơ thẳng bụng, cơ chéo bụng, cơ lưng rộng, cơ thang, cơ hoành.' },
      { name: 'Cơ chi trên (Vai & Tay)', detail: 'Cơ delta, cơ nhị đầu cánh tay (chuột tay), cơ tam đầu, cơ cẳng tay, cơ bàn tay.' },
      { name: 'Cơ chi dưới (Mông & Chân)', detail: 'Cơ mông lớn, cơ tứ đầu đùi, cơ gân kheo (hamstrings), cơ bụng chân (bắp chuối).' }
    ],
    functions: [
      'Tạo vận động chủ động và các cử động tinh vi',
      'Duy trì tư thế thăng bằng và ổn định khớp',
      'Tạo nhiệt lượng duy trì thân nhiệt (khoảng 85% nhiệt lượng cơ thể)',
      'Hỗ trợ hô hấp (cơ hoành, cơ liên sườn) và lưu thông máu tĩnh mạch'
    ],
    commonDiseases: ['Căng cơ / Rách cơ do quá tải', 'Viêm cơ', 'Teo cơ do ít vận động', 'Chuột rút (vọp bẻ)', 'Viêm gân (viêm gân gót, viêm gân bánh chè)', 'Đau cơ xơ hóa (Fibromyalgia)'],
    criticalDiseases: ['Loạn dưỡng cơ Duchenne', 'Tiêu cơ vân cấp (Rhabdomyolysis gây suy thận)', 'Đứt hoàn toàn gân cơ lớn'],
    commonSymptoms: ['Đau cơ sau vận động nặng (DOMS)', 'Co rút cơ cứng ngắc đột ngột', 'Yếu cơ không nhấc được tay chân', 'Sưng bầm tím vùng cơ tổn thương'],
    emergencyWarning: 'Đau cơ dữ dội sau tập luyện quá mức kèm nước tiểu màu sẫm như nước ngọt coca-cola là Tiêu cơ vân cấp cần cấp cứu truyền dịch ngay!',
    redFlags: ['Nước tiểu màu đỏ sẫm / nâu đen sau tập nặng', 'Yếu liệt cơ tiến triển lan dần từ chân lên ngực', 'Đau cơ kèm sốt cao'],
    aiQuestionSuggestions: [
      'Làm thế nào để xử lý nhanh cơn chuột rút bắp chân ban đêm?',
      'Cách phân biệt đau mỏi cơ thông thường (DOMS) và rách cơ do tập gym?',
      'Thực phẩm nào giúp phục hồi và phát triển cơ bắp hiệu quả?'
    ],
    relatedHerbs: ['Ngải cứu chườm ấm', 'Gừng tươi ngâm rượu', 'Lá lốt xông bóp'],
    healthTips: ['Khởi động làm nóng kỹ 10 phút trước khi chơi thể thao', 'Uống đủ nước và bổ sung điện giải magie, kali khi tập luyện']
  },

  // ------------------------------------------
  // 02.01. CƠ ĐẦU VÀ CƠ MẶT
  // ------------------------------------------
  {
    id: 'musc_01_head_face',
    code: 'MUSC_01_HEAD_FACE',
    name_vi: '02.01. Cơ đầu và cơ mặt',
    name_latin: 'Musculi Capitis et Faciei',
    name_en: 'Head and Facial Muscles',
    systemId: 'MUSCULAR',
    gender: 'both',
    category: 'head',
    hotspot: { top: '10%', left: '50%' },
    definition: 'Nhóm cơ bám da mặt và cơ nhai vùng đầu mặt, có nguyên ủy từ xương sọ và bám tận vào da hoặc xương hàm, điều khiển biểu cảm cảm xúc và vận động nhai.',
    location: 'Bao phủ toàn bộ vùng sọ mặt, quanh mắt, mũi, miệng, má và hai bên thái dương.',
    illustrationUrl: '/src/assets/images/skull_medical_photo_1791795541044.jpg',
    structures: [
      { name: 'Cơ trán (Frontalis)', detail: 'Nâng cung mày, tạo nếp nhăn trán khi ngạc nhiên.' },
      { name: 'Cơ vòng mắt (Orbicularis oculi)', detail: 'Nhắm mắt, bảo vệ nhãn cầu và chớp mắt.' },
      { name: 'Cơ vòng miệng (Orbicularis oris)', detail: 'Khép môi, chu môi khi huýt sáo hoặc hôn.' },
      { name: 'Cơ gò má lớn và bé (Zygomaticus major & minor)', detail: 'Kéo khóe miệng lên trên và ra ngoài khi cười tươi.' },
      { name: 'Cơ mút (Buccinator)', detail: 'Ép má vào răng, giữ thức ăn giữa các cung răng khi nhai và tạo lực thổi.' },
      { name: 'Cơ thái dương (Temporalis)', detail: 'Nâng xương hàm dưới, khép miệng và nghiến răng.' },
      { name: 'Cơ cắn (Masseter)', detail: 'Cơ nhai khỏe nhất cơ thể, nâng hàm dưới nghiền nát thức ăn.' },
      { name: 'Cơ chân bướm trong và ngoài (Pterygoideus medialis & lateralis)', detail: 'Đưa hàm dưới ra trước và sang hai bên để nghiền thức ăn.' }
    ],
    functions: [
      'Biểu cảm khuôn mặt (vui, buồn, ngạc nhiên, giận dữ)',
      'Vận động nhai, nghiền nát thức ăn',
      'Khép và mở miệng, giữ thức ăn trong khoang miệng khi nhai',
      'Hỗ trợ phát âm ngôn ngữ rõ ràng'
    ],
    commonDiseases: [
      'Liệt mặt ngoại biên (Liệt dây thần kinh VII ngoại biên / Liệt Bell)',
      'Co thắt nửa mặt (Hemifacial spasm)',
      'Rối loạn khớp thái dương hàm (TMJ syndrome)',
      'Đau cơ nhai và viêm cơ cắn do tật nghiến răng ban đêm (Bruxism)'
    ],
    criticalDiseases: [
      'Liệt mặt trung ương do tai biến mạch máu não / đột quỵ não',
      'Co cứng cơ hàm trong bệnh uốn ván (Trismus)'
    ],
    commonSymptoms: [
      'Méo miệng lệch về một bên khi cười nói',
      'Mắt nhắm không kín, chảy nước mắt/nước miếng mất kiểm soát',
      'Đau mỏi hàm và vùng thái dương khi nhai vào buổi sáng',
      'Tiếng lục cục ở khớp hàm khi há miệng to'
    ],
    emergencyWarning: 'Méo miệng đột ngột kèm nói ngọng, nói khó hoặc yếu liệt tay chân là dấu hiệu đột quỵ (Stroke) - cần gọi 115 đưa đi cấp cứu ngay!',
    redFlags: [
      'Méo miệng xuất hiện đột ngột trong vài phút',
      'Yếu liệt tay chân cùng bên hoặc đối bên',
      'Đau đầu dữ dội đột ngột, nôn vọt, mất thăng bằng'
    ],
    aiQuestionSuggestions: [
      'Cách phân biệt liệt mặt ngoại biên do lạnh (Bell\'s palsy) và liệt mặt do đột quỵ não?',
      'Bị đau mỏi hàm và khớp thái dương hàm khi nhai nên khám khoa nào?',
      'Các bài tập phục hồi chức năng cơ mặt khi bị liệt dây thần kinh số VII?'
    ],
    relatedHerbs: ['Ngải cứu chườm ấm', 'Cúc hoa', 'Bạch chỉ', 'Gừng gió'],
    healthTips: [
      'Tránh để gió lạnh hoặc quạt điều hòa thổi trực tiếp vào mặt khi ngủ',
      'Không nhai lệch một bên hàm kéo dài để tránh mất cân đối khớp cắn',
      'Massage thư giãn cơ cắn và vùng thái dương trước khi đi ngủ nếu có tật nghiến răng'
    ]
  },

  // ------------------------------------------
  // 02.02. CƠ CỔ
  // ------------------------------------------
  {
    id: 'musc_02_neck',
    code: 'MUSC_02_NECK',
    name_vi: '02.02. Cơ cổ',
    name_latin: 'Musculi Colli',
    name_en: 'Neck Muscles',
    systemId: 'MUSCULAR',
    gender: 'both',
    category: 'head',
    hotspot: { top: '16%', left: '50%' },
    definition: 'Nhóm cơ bao quanh đốt sống cổ nối nền sọ với lồng ngực và đai vai, gồm các cơ nông, cơ trên/dưới móng và các cơ cổ sâu điều khiển cử động đầu.',
    location: 'Nằm ở vùng cổ trước, cổ bên và gáy sau, trải từ nền sọ và xương hàm dưới xuống xương đòn và xương ức.',
    illustrationUrl: '/src/assets/images/spine_medical_photo_1791795559227.jpg',
    structures: [
      { name: 'Cơ ức đòn chũm (Sternocleidomastoid)', detail: 'Bó cơ dày nổi rõ ở bờ bên cổ, gập cổ và xoay mặt sang bên đối diện.' },
      { name: 'Cơ bậc thang (Scalene muscles - trước, giữa, sau)', detail: 'Nâng xương sườn 1 & 2 hỗ trợ hít vào, nghiêng và xoay cột sống cổ.' },
      { name: 'Cơ gối đầu (Splenius capitis)', detail: 'Duỗi đầu, ngửa cổ và xoay mặt sang cùng bên.' },
      { name: 'Nhóm cơ dưới chẩm (Suboccipital muscles)', detail: 'Các cơ nhỏ nằm sâu dưới xương chẩm, tinh chỉnh vận động đầu và định hướng mắt.' },
      { name: 'Nhóm cơ gấp cổ sâu (Longus colli & capitis)', detail: 'Nằm trước thân đốt sống cổ, giữ ổn định đường cong sinh lý cột sống cổ.' },
      { name: 'Nhóm cơ trên móng và dưới móng (Suprahyoid & Infrahyoid)', detail: 'Hạ xương hàm dưới, nâng hạ thanh quản khi nuốt và phát âm.' }
    ],
    functions: [
      'Giữ đầu thăng bằng ở tư thế thẳng đứng',
      'Xoay, gập, duỗi và nghiêng cổ linh hoạt',
      'Hỗ trợ động tác nuốt và phát âm thanh nhạc',
      'Tham gia hô hấp phụ khi gắng sức (cơ bậc thang, cơ ức đòn chũm)'
    ],
    commonDiseases: [
      'Căng cơ cổ và đau mỏi vai gáy cấp do ngồi sai tư thế',
      'Vẹo cổ cấp do co thắt cơ cổ sau ngủ dậy (Torticollis)',
      'Hội chứng cổ rùa (Text Neck) do cúi nhìn điện thoại/máy tính lâu',
      'Co thắt dải cơ dưới chẩm gây đau đầu căng thẳng (Tension headache)'
    ],
    criticalDiseases: [
      'Hội chứng lối thoát ngực (Thoracic Outlet Syndrome) do cơ bậc thang chèn ép đám rối cánh tay',
      'Áp xe khoang sâu vùng cổ đe dọa tắc nghẽn đường thở'
    ],
    commonSymptoms: [
      'Cứng gáy vào buổi sáng, không thể quay đầu sang trái hoặc phải',
      'Đau nhức ê ẩm từ gáy lan lên đỉnh đầu hoặc xuống bả vai',
      'Co rút căng cứng cơ ức đòn chũm một bên',
      'Tê bì châm chích lan xuống cánh tay khi ngửa cổ'
    ],
    emergencyWarning: 'Cứng cổ dữ dội không cúi được cằm chạm ngực kèm sốt cao, sợ ánh sáng và nôn vọt là dấu hiệu viêm màng não cấp cần đi bệnh viện ngay!',
    redFlags: [
      'Cứng cổ kèm sốt cao, lơ mơ',
      'Đau cổ lan dọc cánh tay kèm teo cơ hoặc mất cảm giác ngón tay',
      'Khó nuốt, khó thở, nuốt sặc'
    ],
    aiQuestionSuggestions: [
      'Ngủ dậy bị vẹo cổ cứng ngắc không quay đầu được thì chườm nóng hay chườm lạnh?',
      'Cách tập kéo giãn cơ ức đòn chũm và cơ gối đầu giảm đau mỏi vai gáy?',
      'Hội chứng cổ rùa (Text Neck) gây áp lực lên đốt sống cổ nhiều gấp mấy lần?'
    ],
    relatedHerbs: ['Thiên niên kiện', 'Lá lốt', 'Ngải cứu', 'Quế chi'],
    healthTips: [
      'Nâng cao màn hình máy tính ngang tầm mắt để cổ ở góc thẳng tự nhiên',
      'Không dùng gối ngủ quá cao (nên chọn gối cao khoảng 8 - 10cm có nâng đỡ hõm gáy)',
      'Tập động tác thu cằm (Chin tuck) 10 nhịp sau mỗi giờ ngồi làm việc'
    ]
  },

  // ------------------------------------------
  // 02.03. CƠ NGỰC
  // ------------------------------------------
  {
    id: 'musc_03_chest',
    code: 'MUSC_03_CHEST',
    name_vi: '02.03. Cơ ngực',
    name_latin: 'Musculi Thoracis',
    name_en: 'Chest Muscles',
    systemId: 'MUSCULAR',
    gender: 'both',
    category: 'chest',
    hotspot: { top: '28%', left: '44%' },
    definition: 'Nhóm cơ mặt trước lồng ngực nối khung xương sườn và xương ức với xương cánh tay và xương đai vai, tạo lực đẩy mạnh mẽ cho chi trên.',
    location: 'Bao phủ mặt trước thành ngực từ xương đòn xuống bờ sườn dưới.',
    illustrationUrl: '/src/assets/images/ribcage_medical_photo_1791795575430.jpg',
    structures: [
      { name: 'Cơ ngực lớn (Pectoralis major)', detail: 'Bản cơ hình quạt dày khỏe, khép và xoay trong cánh tay, kéo cánh tay ra trước.' },
      { name: 'Cơ ngực bé (Pectoralis minor)', detail: 'Nằm sâu dưới cơ ngực lớn, kéo xương bả vai xuống dưới và ra trước.' },
      { name: 'Cơ răng trước (Serratus anterior)', detail: 'Cơ hình răng cưa ở thành ngực bên, giữ xương bả vai áp sát lồng ngực khi đẩy tay ra trước.' },
      { name: 'Cơ dưới đòn (Subclavius)', detail: 'Kéo và cố định xương đòn vào xương sườn 1, bảo vệ mạch máu dưới đòn.' }
    ],
    functions: [
      'Vận động cánh tay: khép, xoay trong, gập ngang cánh tay (động tác ôm, đẩy tạ)',
      'Ổn định xương bả vai và thành ngực',
      'Hỗ trợ một số động tác hô hấp (hít vào sâu khi gắng sức)',
      'Bảo vệ khung xương sườn và các tạng quý bên trong lồng ngực'
    ],
    commonDiseases: [
      'Căng cơ ngực do tập luyện quá tải (chống đẩy, đẩy tạ bench press)',
      'Rách cơ ngực lớn ở vận động viên hoặc người tập thể hình',
      'Đau cơ thành ngực lành tính (đau cơ liên sườn - cơ ngực)',
      'Hội chứng cơ ngực bé chèn ép bó mạch thần kinh nách'
    ],
    criticalDiseases: [
      'Đứt hoàn toàn gân cơ ngực lớn tại điểm bám xương cánh tay cần phẫu thuật khâu đính',
      'Chẩn đoán phân biệt quan trọng với cơn đau thắt ngực do thiếu máu cơ tim cấp'
    ],
    commonSymptoms: [
      'Đau nhói vùng ngực trước tăng lên khi ấn vào hoặc khi giang co tay',
      'Sưng bầm tím vùng ngực và hõm nách sau khi đẩy nặng',
      'Yếu lực đẩy tay ra phía trước',
      'Hõm nách bị biến dạng mất nếp gấp nách trước'
    ],
    emergencyWarning: 'Đau thắt ngực đè nặng dữ dội lan lên cằm hoặc cánh tay trái kèm vã mồ hôi, khó thở là dấu hiệu Nhồi máu cơ tim - cần gọi 115 ngay lập tức!',
    redFlags: [
      'Đau ngực cảm giác đè ép nghẹt thở lan ra tay trái/lưng',
      'Khó thở dữ dội, tụt huyết áp, vã mồ hôi lạnh',
      'Biến dạng hõm nách kèm khối máu tụ bầm tím lan rộng'
    ],
    aiQuestionSuggestions: [
      'Làm thế nào để phân biệt đau cơ ngực do tập gym và đau thắt ngực do bệnh tim?',
      'Bị rách cơ ngực lớn khi đẩy tạ có bắt buộc phải mổ không?',
      'Các bài tập kéo giãn cơ ngực lớn giúp mở ngực và chống gù lưng vai cuộn?'
    ],
    relatedHerbs: ['Đan sâm', 'Hồng hoa', 'Tam thất', 'Ngải cứu'],
    healthTips: [
      'Khởi động kỹ khớp vai và cơ ngực với mức tạ nhẹ trước khi tập nặng',
      'Không hạ thanh tạ quá sâu chạm nảy lên ngực khi đẩy tạ đòn',
      'Tập bài tập giãn cơ ngực ở góc tường để giải phóng tư thế vai cuộn về trước'
    ]
  },

  // ------------------------------------------
  // 02.04. CƠ LƯNG
  // ------------------------------------------
  {
    id: 'musc_04_back',
    code: 'MUSC_04_BACK',
    name_vi: '02.04. Cơ lưng',
    name_latin: 'Musculi Dorsi',
    name_en: 'Back Muscles',
    systemId: 'MUSCULAR',
    gender: 'both',
    category: 'spine',
    hotspot: { top: '32%', left: '54%' },
    definition: 'Hệ cơ phức tạp trải dài từ gáy xuống tận mào chậu, gồm các lớp cơ nông (cơ ngoại lai chi trên) và các lớp cơ sâu (cơ nội tại cột sống) giữ cột sống vững chãi.',
    location: 'Toàn bộ mặt sau cơ thể, từ đường cong gáy trên xuống đến mào chậu và xương cùng.',
    illustrationUrl: '/src/assets/images/spine_medical_photo_1791795559227.jpg',
    structures: [
      { name: 'Cơ thang (Trapezius)', detail: 'Cơ hình tam giác lớn ở lưng trên và gáy, nâng hạ và khép xương bả vai, duỗi cổ.' },
      { name: 'Cơ lưng rộng (Latissimus dorsi)', detail: 'Bản cơ rộng nhất cơ thể ở lưng dưới, duỗi, khép và xoay trong cánh tay (kéo xà, bơi lội).' },
      { name: 'Cơ trám lớn và bé (Rhomboids)', detail: 'Nằm sâu dưới cơ thang, kéo xương bả vai lại gần cột sống giữ tư thế thẳng.' },
      { name: 'Cơ dựng sống (Erector spinae)', detail: 'Cột cơ dọc hai bên cột sống (gồm cơ chậu sườn, cơ cực, cơ gai), duỗi và giữ thẳng lưng.' },
      { name: 'Cơ đa liên (Multifidus)', detail: 'Cơ sâu kết nối các mỏm đốt sống, ổn định từng phân đoạn cột sống khi xoay cúi.' },
      { name: 'Cơ vuông thắt lưng (Quadratus lumborum)', detail: 'Nối mào chậu với xương sườn 12 và đốt sống thắt lưng, nghiêng thân mình.' }
    ],
    functions: [
      'Duy trì tư thế thẳng đứng của cột sống chống lại trọng lực',
      'Vận động cột sống (duỗi, nghiêng, xoay thân mình)',
      'Ổn định thân mình và đai vai khi mang vác vật nặng',
      'Bảo vệ tủy sống và các cơ quan sau phúc mạc'
    ],
    commonDiseases: [
      'Căng cơ lưng cấp (Lumbago do bê vật nặng sai tư thế)',
      'Đau thắt lưng cơ năng mạn tính ở người ngồi văn phòng lâu',
      'Co thắt dải cơ dựng sống và cơ vuông thắt lưng',
      'Điểm kích hoạt co cơ (Trigger points) cơ thang gây đau đầu căng thẳng'
    ],
    criticalDiseases: [
      'Thoát vị đĩa đệm chèn ép rễ thần kinh tọa biến chứng teo cơ yếu chân',
      'Rách đứt dây chằng và cơ sâu cột sống thắt lưng'
    ],
    commonSymptoms: [
      'Đau mỏi lưng ê ẩm sau một ngày ngồi làm việc',
      'Đau nhói buốt thắt lưng khi cúi người hoặc đứng dậy',
      'Co cứng các thớ cơ hai bên cột sống sờ thấy gồ cứng',
      'Đau lan từ lưng xuống mông hoặc chân khi ho hắt hơi'
    ],
    emergencyWarning: 'Đau thắt lưng dữ dội kèm tê bì mất cảm giác vùng sinh dục hậu môn (vùng yên ngựa), bí tiểu hoặc mất tự chủ đại tiện là hội chứng chùm đuôi ngựa cần mổ cấp cứu!',
    redFlags: [
      'Đau lưng kèm tê bì mất cảm giác vùng đáy chậu quanh hậu môn',
      'Bí tiểu cấp hoặc tiểu tiện không kiểm soát',
      'Đau lưng kèm sốt cao, sụt cân không rõ nguyên nhân'
    ],
    aiQuestionSuggestions: [
      'Bị đau thắt lưng cấp sau khi bê chậu cây sai tư thế thì nên chườm nóng hay chườm lạnh?',
      'Các bài tập củng cố cơ dựng sống và cơ đa liên giúp giảm đau lưng bền vững?',
      'Tư thế ngồi làm việc chuẩn công thái học để tránh mỏi cơ lưng?'
    ],
    relatedHerbs: ['Đỗ trọng', 'Cốt toái bổ', 'Ngưu tất', 'Độc hoạt', 'Lá lốt'],
    healthTips: [
      'Luôn gập gối hạ thấp trọng tâm khi nâng vật nặng (nâng bằng sức mạnh của đùi, không gập lưng)',
      'Đứng dậy đi lại và vươn vai sau mỗi 45 - 60 phút ngồi làm việc',
      'Tập bài tập Bird-Dog và Deadbug để kích hoạt cơ lưng sâu và cơ lõi'
    ]
  },

  // ------------------------------------------
  // 02.05. CƠ BỤNG
  // ------------------------------------------
  {
    id: 'musc_05_abdomen',
    code: 'MUSC_05_ABDOMEN',
    name_vi: '02.05. Cơ bụng',
    name_latin: 'Musculi Abdominis',
    name_en: 'Abdominal Muscles',
    systemId: 'MUSCULAR',
    gender: 'both',
    category: 'abdomen',
    hotspot: { top: '44%', left: '50%' },
    definition: 'Các bản cơ phẳng nhiều lớp bao bọc thành trước và bên ổ bụng, cùng với cơ hoành và cơ đáy chậu tạo nên khoang bụng kín bảo vệ tạng tiêu hóa.',
    location: 'Nằm ở phần trước dưới thân mình, trải từ mỏm mũi kiếm xương ức và bờ sườn xuống mào chậu và xương mu.',
    illustrationUrl: '/src/assets/images/digestive_medical_photo_1791795656149.jpg',
    structures: [
      { name: 'Cơ thẳng bụng (Rectus abdominis)', detail: 'Bó cơ dọc chính giữa bụng phân chia thành các múi bụng (6 múi), gập thân mình ra trước.' },
      { name: 'Cơ chéo bụng ngoài (External oblique)', detail: 'Thớ cơ chạy chéo xuống dưới và vào trong, gập và xoay thân mình sang bên đối diện.' },
      { name: 'Cơ chéo bụng trong (Internal oblique)', detail: 'Nằm sâu dưới cơ chéo ngoài, chạy hướng ngược lại, hỗ trợ xoay và nén bụng.' },
      { name: 'Cơ ngang bụng (Transversus abdominis)', detail: 'Lớp cơ sâu nhất, như một đai nẹp tự nhiên ôm chặt nén ép nội tạng và ổn định cột sống thắt lưng.' },
      { name: 'Cơ tháp (Pyramidalis)', detail: 'Cơ hình tam giác nhỏ ở đáy cơ thẳng bụng (khoảng 80% người có), căng đường trắng giữa.' }
    ],
    functions: [
      'Gập và xoay thân mình linh hoạt',
      'Ổn định cột sống thắt lưng và khung chậu',
      'Tăng áp lực ổ bụng khi ho, hắt hơi, rặn đại tiện và sinh đẻ',
      'Bảo vệ các tạng tiêu hóa nội tạng trong khoang bụng'
    ],
    commonDiseases: [
      'Căng hoặc rách cơ bụng do gập bụng quá tải hoặc xoay giật mạnh',
      'Đau thành bụng do viêm bao cơ thẳng bụng',
      'Tách cơ thẳng bụng sau sinh (Diastasis recti)',
      'Thoát vị thành bụng (thoát vị rốn, thoát vị bẹn, thoát vị đường trắng giữa)'
    ],
    criticalDiseases: [
      'Thoát vị nghẹt các quai ruột qua lỗ khuyết thành cơ bụng gây hoại tử ruột',
      'Tụ máu lớn bao cơ thẳng bụng sau chấn thương đụng dập'
    ],
    commonSymptoms: [
      'Đau nhói thành bụng khi ho, cười to hoặc ngồi dậy từ tư thế nằm',
      'Sưng phồng một khối ở rốn hoặc vùng bẹn khi ho rặn',
      'Khe rãnh rộng giữa 2 bờ cơ bụng khi gập bụng nhẹ (tách cơ bụng sau sinh)',
      'Cảm giác lỏng lẻo thành bụng, yếu cơ lõi'
    ],
    emergencyWarning: 'Khối phồng ở bẹn hoặc rốn đau dữ dội, không đẩy vào được kèm nôn ói và bí trung đại tiện là thoát vị nghẹt cần mổ cấp cứu ngay!',
    redFlags: [
      'Khối thoát vị đau dữ dội đổi màu bầm tím',
      'Đau bụng dữ dội kèm bụng cứng như gỗ (dấu hiệu viêm phúc mạc)',
      'Chướng bụng nôn ói không đi ngoài được'
    ],
    aiQuestionSuggestions: [
      'Làm thế nào để kiểm tra và khắc phục tình trạng tách cơ bụng (Diastasis recti) sau sinh?',
      'Cơ ngang bụng (Transverse Abdominis) đóng vai trò gì trong việc bảo vệ cột sống?',
      'Đau nhói cơ bụng khi ho hoặc hắt hơi sau tập gym có phải rách cơ?'
    ],
    relatedHerbs: ['Chỉ xác', 'Trần bì', 'Bạch truật', 'Gừng sẻ'],
    healthTips: [
      'Kích hoạt cơ lõi (Core) bằng bài tập Plank và Hollow Body thay vì gập bụng truyền thống',
      'Tập thở cơ hoành kết hợp hóp nhẹ cơ ngang bụng khi nhấc vật nặng',
      'Phụ nữ sau sinh nên kiểm tra độ hở cơ bụng trước khi tập các bài gập bụng nặng'
    ]
  },

  // ------------------------------------------
  // 02.06. CƠ VAI
  // ------------------------------------------
  {
    id: 'musc_06_shoulder',
    code: 'MUSC_06_SHOULDER',
    name_vi: '02.06. Cơ vai',
    name_latin: 'Musculi Humeri',
    name_en: 'Shoulder Muscles',
    systemId: 'MUSCULAR',
    gender: 'both',
    category: 'limbs',
    hotspot: { top: '24%', left: '34%' },
    definition: 'Nhóm cơ bao bọc quanh khớp ổ chảo - cánh tay, đặc biệt là phức hợp chóp xoay (Rotator Cuff) giữ vững chỏm xương cánh tay trong ổ chảo.',
    location: 'Bao quanh chỏm vai, xương bả vai và phần trên xương cánh tay.',
    illustrationUrl: '/src/assets/images/upper_limb_photo_1791795731123.jpg',
    structures: [
      { name: 'Cơ delta (Deltoid)', detail: 'Bản cơ hình tam giác tạo độ tròn đầy của vai, gồm 3 bó (trước, giữa, sau) nâng và dạng cánh tay.' },
      { name: 'Cơ trên gai (Supraspinatus)', detail: 'Thuộc chóp xoay, khởi đầu động tác dạng cánh tay 0 - 15 độ, hay bị viêm rách nhất.' },
      { name: 'Cơ dưới gai (Infraspinatus)', detail: 'Thuộc chóp xoay, xoay ngoài cánh tay và ổn định khớp vai phía sau.' },
      { name: 'Cơ dưới vai (Subscapularis)', detail: 'Thuộc chóp xoay, nằm ở mặt trước xương bả vai, xoay trong cánh tay.' },
      { name: 'Cơ tròn bé (Teres minor)', detail: 'Thuộc chóp xoay, hỗ trợ xoay ngoài và khép cánh tay.' },
      { name: 'Cơ tròn lớn (Teres major)', detail: 'Nằm dưới cơ tròn bé, kéo xương cánh tay vào trong và ra sau.' }
    ],
    functions: [
      'Nâng, dạng, gập, duỗi cánh tay linh hoạt',
      'Xoay trong và xoay ngoài cánh tay',
      'Ổn định chỏm xương cánh tay áp sát ổ chảo khớp vai khi vận động',
      'Cho phép cánh tay đạt tầm vận động lớn nhất trong các khớp cơ thể'
    ],
    commonDiseases: [
      'Viêm hoặc rách gân chóp xoay (Rotator cuff tear)',
      'Viêm gân vai và hội chứng chèn ép khoang dưới mỏm cùng vai (Impingement syndrome)',
      'Đông cứng khớp vai (Frozen shoulder / Viêm quanh khớp vai thể đông cứng)',
      'Viêm túi hoạt dịch dưới cơ delta (Subdeltoid bursitis)'
    ],
    criticalDiseases: [
      'Đứt hoàn toàn gân cơ trên gai mất khả năng chủ động nâng tay',
      'Trật khớp vai tái hồi kèm rách sụn viền khớp vai (Bankart / Hill-Sachs)'
    ],
    commonSymptoms: [
      'Đau buốt nhói ở vai khi giơ tay qua đầu hoặc vòng tay ra sau lưng gãi',
      'Đau vai tăng về đêm, khó ngủ nghiêng đè lên bên vai đau',
      'Cứng khớp vai không nhấc tay chải tóc hoặc mặc áo được',
      'Nghe tiếng lạo xạo cọ xát khi xoay khớp vai'
    ],
    emergencyWarning: 'Ngã chống tay thấy chóp vai vuông biến dạng (dấu hiệu bậc thang), đau dữ dội không cử động được là trật khớp vai cần nắn chỉnh cấp cứu!',
    redFlags: [
      'Không thể chủ động nhấc nổi cánh tay lên (dấu hiệu cánh tay rơi)',
      'Đau vai dữ dội kèm tê liệt mất cảm giác vùng cơ delta',
      'Khớp vai sưng nóng đỏ sốt cao (nghi ngờ viêm khớp nhiễm khuẩn)'
    ],
    aiQuestionSuggestions: [
      'Đau vai khi đưa tay ra sau gãi lưng hoặc chải tóc có phải rách chóp xoay?',
      'Cách điều trị và tập vật lý trị liệu cho bệnh đông cứng khớp vai (Frozen Shoulder)?`',
      'Những bài tập an toàn phục hồi chức năng sau viêm gân cơ trên gai?'
    ],
    relatedHerbs: ['Khương hoạt', 'Quế chi', 'Tang ký sinh', 'Phòng phong'],
    healthTips: [
      'Không mang xách túi quá nặng một bên vai kéo dài',
      'Tập các bài xoay trong/ngoài với dây kháng lực nhẹ để gia cố 4 gân cơ chóp xoay',
      'Chườm ấm và tập bài tập con lắc Codman khi bắt đầu có dấu hiệu đau vai nhẹ'
    ]
  },

  // ------------------------------------------
  // 02.07. CƠ CÁNH TAY
  // ------------------------------------------
  {
    id: 'musc_07_arm',
    code: 'MUSC_07_ARM',
    name_vi: '02.07. Cơ cánh tay',
    name_latin: 'Musculi Brachii',
    name_en: 'Arm Muscles',
    systemId: 'MUSCULAR',
    gender: 'both',
    category: 'limbs',
    hotspot: { top: '34%', left: '28%' },
    definition: 'Các cơ nằm dọc theo xương cánh tay, được chia thành khoang cơ trước (gấp cẳng tay) và khoang cơ sau (duỗi cẳng tay).',
    location: 'Trải từ khớp vai xuống đến khớp khuỷu tay.',
    illustrationUrl: '/src/assets/images/upper_limb_photo_1791795731123.jpg',
    structures: [
      { name: 'Cơ nhị đầu cánh tay (Biceps brachii)', detail: 'Gồm đầu dài và đầu ngắn, cơ gấp khuỷu mạnh mẽ và ngửa cẳng tay (tạo hình chuột tay).' },
      { name: 'Cơ cánh tay (Brachialis)', detail: 'Nằm sâu dưới cơ nhị đầu, là cơ gấp khuỷu thuần túy khỏe nhất ở mọi tư thế cẳng tay.' },
      { name: 'Cơ tam đầu cánh tay (Triceps brachii)', detail: 'Chiếm toàn bộ mặt sau cánh tay gồm 3 đầu (dài, ngoài, trong), duỗi cẳng tay chính.' },
      { name: 'Cơ quạ cánh tay (Coracobrachialis)', detail: 'Cơ nhỏ ở phần trên mặt trong cánh tay, giúp gập và khép cánh tay.' }
    ],
    functions: [
      'Gập và duỗi khuỷu tay linh hoạt',
      'Hỗ trợ vận động cánh tay tại khớp vai (gập, duỗi, khép)',
      'Ngửa cẳng tay mạnh mẽ (vặn tuốc nơ vít, mở nắp lọ)',
      'Tạo lực kéo (nhị đầu) và lực đẩy (tam đầu) cho chi trên'
    ],
    commonDiseases: [
      'Căng cơ cánh tay do mang vác hoặc tập gym quá sức',
      'Rách cơ nhị đầu hoặc rách cơ tam đầu',
      'Viêm gân đầu dài cơ nhị đầu tại rãnh gian củ',
      'Tổn thương gân nhị đầu và đứt gân cơ nhị đầu (Dấu hiệu Popeye)'
    ],
    criticalDiseases: [
      'Đứt hoàn toàn gân cơ nhị đầu tại củ quay hoặc chỏm cánh tay cần phẫu thuật khâu neo sớm',
      'Đứt gân cơ tam đầu tại mỏm khuỷu xương trụ'
    ],
    commonSymptoms: [
      "Nghe tiếng nổ 'bốp' ở cánh tay khi nâng vật nặng kèm đau buốt",
      'Cơ bắp co tròn dồn về một góc như quả bóng (dấu hiệu Popeye)',
      'Sưng bầm tím lan từ cánh tay xuống cẳng tay',
      'Yếu lực gập khuỷu hoặc lực duỗi tay rõ rệt'
    ],
    emergencyWarning: 'Tiếng rách nổ ở cánh tay kèm cơ nổi cục dị thường và bầm tím lan nhanh sau nâng nặng là đứt gân cơ cần khám chuyên khoa chấn thương chỉnh hình ngay!',
    redFlags: [
      'Mất khả năng gập hoặc duỗi khuỷu tay',
      'Khối cơ biến dạng co rút lệch vị trí',
      'Cánh tay sưng căng cứng kèm tê bì bàn tay'
    ],
    aiQuestionSuggestions: [
      'Dấu hiệu Popeye ở cánh tay khi đứt gân cơ nhị đầu có tự lành được không?',
      'Phân biệt đau gân cơ nhị đầu và đau khớp vai như thế nào?',
      'Cách tập luyện phát triển đồng đều cả cơ nhị đầu và cơ tam đầu cánh tay?'
    ],
    relatedHerbs: ['Huyết kiệt', 'Ngũ gia bì', 'Tam thất', 'Rượu gừng hạt gấc'],
    healthTips: [
      'Khởi động kỹ khớp khuỷu và cổ tay trước khi tập tạ tay',
      'Không khóa khớp khuỷu tay (không duỗi thẳng đuột 180 độ) khi mang vác vật nặng',
      'Nghỉ ngơi và chườm lạnh ngay nếu thấy đau nhói gân cơ trước cánh tay'
    ]
  },

  // ------------------------------------------
  // 02.08. CƠ CẲNG TAY VÀ BÀN TAY
  // ------------------------------------------
  {
    id: 'musc_08_forearm_hand',
    code: 'MUSC_08_FOREARM_HAND',
    name_vi: '02.08. Cơ cẳng tay và bàn tay',
    name_latin: 'Musculi Antebrachii et Manus',
    name_en: 'Forearm and Hand Muscles',
    systemId: 'MUSCULAR',
    gender: 'both',
    category: 'limbs',
    hotspot: { top: '44%', left: '22%' },
    definition: 'Hệ thống gồm 20 cơ cẳng tay và 19 cơ nội tại bàn tay giúp bàn tay con người đạt được độ khéo léo tinh xảo tuyệt đỉnh trong lao động và nghệ thuật.',
    location: 'Từ khớp khuỷu chạy dọc cẳng tay qua ống cổ tay xuống tận các đốt ngón tay.',
    illustrationUrl: '/src/assets/images/upper_limb_photo_1791795731123.jpg',
    structures: [
      { name: 'Nhóm cơ gấp cổ tay và ngón tay', detail: 'Nằm ở mặt trước cẳng tay (gấp cổ tay quay, gấp cổ tay trụ, cơ gấp các ngón nông và sâu).' },
      { name: 'Nhóm cơ duỗi cổ tay và ngón tay', detail: 'Nằm ở mặt sau cẳng tay, duỗi cổ tay và xòe các ngón tay.' },
      { name: 'Nhóm cơ sấp và ngửa cẳng tay', detail: 'Gồm cơ sấp tròn, cơ sấp vuông và cơ ngửa, giúp bàn tay úp xuống và ngửa lên.' },
      { name: 'Cơ mô cái (Thenar muscles)', detail: '4 cơ gốc ngón tay cái giúp ngón cái đối chiếu linh hoạt với các ngón khác.' },
      { name: 'Cơ mô út (Hypothenar muscles)', detail: '3 cơ gốc ngón út điều khiển cử động ngón út.' },
      { name: 'Cơ giun (Lumbricals)', detail: 'Gập khớp bàn ngón và duỗi khớp liên ngón tay.' },
      { name: 'Cơ gian cốt bàn tay (Interossei)', detail: 'Dạng và khép các ngón tay, thực hiện các thao tác viết, gõ phím tinh tế.' }
    ],
    functions: [
      'Cầm nắm, bóp chặt đồ vật với lực khỏe',
      'Vận động các ngón tay linh hoạt độc lập',
      'Xoay cẳng tay (sấp và ngửa bàn tay)',
      'Thực hiện các động tác tinh tế: viết chữ, gõ bàn phím, chơi nhạc cụ, khâu vá'
    ],
    commonDiseases: [
      'Viêm lồi cầu ngoài xương cánh tay (Hội chứng Tennis Elbow)',
      'Viêm lồi cầu trong xương cánh tay (Hội chứng Golfer Elbow)',
      'Viêm bao gân cơ dạng dài và duỗi ngắn ngón cái (Hội chứng De Quervain)',
      'Ngón tay lò xo / ngón tay cò súng (Trigger finger)',
      'Co rút bao gân cân gan tay Dupuytren (Dupuytren contracture)',
      'Tổn thương cơ bàn tay do chấn thương hoặc lặp lại động tác quá mức'
    ],
    criticalDiseases: [
      'Hội chứng chèn ép khoang cẳng tay cấp tính gây hoại tử cơ thần kinh',
      'Đứt các gân gấp ngón tay vùng II (No man\'s land) cần phẫu thuật vi phẫu nối gân'
    ],
    commonSymptoms: [
      'Đau rát mặt ngoài khuỷu tay khi vặn nắp chai hoặc xách xô nước',
      'Ngón tay bị kẹt khấc bật cục khi duỗi thẳng',
      'Đau nhức gốc ngón tay cái khi dùng điện thoại',
      'Yếu lực cầm nắm, dễ đánh rơi đồ vật'
    ],
    emergencyWarning: 'Cẳng tay sưng căng cứng như gỗ, đau dữ dội buốt rát kèm ngón tay tê bì mất cảm giác sau gãy xương hoặc chấn thương là hội chứng khoang cấp cần rạch giải áp khẩn!',
    redFlags: [
      'Ngón tay trắng bệch hoặc tím tái lạnh ngắt',
      'Mất hoàn toàn cảm giác ngón tay cái hoặc ngón út',
      'Teo mô cái rõ rệt (bàn tay phẳng)'
    ],
    aiQuestionSuggestions: [
      'Ngón tay bị kẹt cứng bật cục cục (ngón tay lò xo) điều trị như thế nào?',
      'Đau mặt ngoài khuỷu tay Tennis Elbow kéo dài có tiêm corticoid được không?',
      'Cách tập bóp bóng và kéo dãn gân gấp cẳng tay cho người gõ bàn phím nhiều?'
    ],
    relatedHerbs: ['Kê huyết đằng', 'Dây đau xương', 'Hy thiêm', 'Rượu tỏi ngâm'],
    healthTips: [
      'Sử dụng chuột công thái học (Vertical mouse) và đệm kê cổ tay khi làm việc văn phòng',
      'Tập bài tập xoay cổ tay và kéo giãn cơ gấp/duỗi cẳng tay sau mỗi giờ làm việc',
      'Tránh lặp lại động tác bóp ngón cái trên màn hình điện thoại liên tục nhiều giờ'
    ]
  },

  // ------------------------------------------
  // 02.09. CƠ HOÀNH VÀ CƠ HÔ HẤP
  // ------------------------------------------
  {
    id: 'musc_09_respiratory',
    code: 'MUSC_09_RESPIRATORY',
    name_vi: '02.09. Cơ hoành và cơ hô hấp',
    name_latin: 'Musculi Respiratorii et Diaphragma',
    name_en: 'Diaphragm and Respiratory Muscles',
    systemId: 'MUSCULAR',
    gender: 'both',
    category: 'chest',
    hotspot: { top: '35%', left: '50%' },
    definition: 'Vách cơ - gân hình vòm ngăn cách khoang lồng ngực với khoang ổ bụng, là cơ hô hấp chính yếu nhất, phối hợp cùng hệ thống cơ liên sườn duy trì sự sống.',
    location: 'Ngang qua ranh giới giữa đáy lồng ngực và đỉnh ổ bụng, bám vào bờ sườn, mỏm kiếm và các đốt sống thắt lưng L1-L3.',
    illustrationUrl: '/src/assets/images/lungs_medical_photo_1791795624984.jpg',
    structures: [
      { name: 'Cơ hoành (Diaphragm)', detail: 'Cơ vòm đôi có tâm gân ở giữa, đảm nhiệm khoảng 75% lưu lượng thông khí lúc nghỉ ngơi.' },
      { name: 'Cơ liên sườn ngoài (External intercostals)', detail: 'Nâng các xương sườn lên trên và ra ngoài, làm nở lồng ngực khi hít vào.' },
      { name: 'Cơ liên sườn trong (Internal intercostals)', detail: 'Hạ xương sườn xuống dưới, hỗ trợ động tác thở ra chủ động khi gắng sức.' },
      { name: 'Cơ liên sườn trong cùng (Innermost intercostals)', detail: 'Nằm sâu nhất, bảo vệ bó mạch thần kinh liên sườn.' },
      { name: 'Các cơ hô hấp phụ ở cổ và ngực', detail: 'Cơ ức đòn chũm, cơ bậc thang, cơ ngực bé, các cơ thành bụng hỗ trợ thông khí khi gắng sức.' }
    ],
    functions: [
      'Tạo thay đổi áp lực trong lồng ngực để hít vào và thở ra',
      'Hỗ trợ một số động tác hô hấp khi gắng sức',
      'Hỗ trợ tuần hoàn máu tĩnh mạch trở về tim nhờ cơ chế bơm hút ngực - bụng',
      'Ngăn ngừa trào ngược dạ dày qua khe hoành thực quản'
    ],
    commonDiseases: [
      'Co thắt cơ hoành gây nấc cụt (Hiccups)',
      'Thoát vị khe hoành (Hiatal hernia) gây trào ngược dạ dày thực quản',
      'Liệt cơ hoành do tổn thương dây thần kinh hoành (C3-C5)',
      'Đau cơ liên sườn và căng cơ thành ngực khi ho dữ dội'
    ],
    criticalDiseases: [
      'Thoát vị hoành nghẹt các tạng bụng lên lồng ngực gây suy hô hấp cấp',
      'Kiệt cơ hô hấp trong cơn hen phế quản ác tính hoặc đợt cấp COPD'
    ],
    commonSymptoms: [
      'Nấc cụt liên tục kéo dài gây kiệt sức',
      'Khó thở, hụt hơi khi nằm đầu bằng, đỡ khó thở hơn khi ngồi dậy',
      'Đau nhói dọc theo kẽ xương sườn tăng khi hít sâu hoặc ho',
      'Ợ nóng trào ngược dạ dày tăng khi nằm sau ăn'
    ],
    emergencyWarning: 'Thở co kéo hõm ức dữ dội, thở ngực bụng ngược chiều (thở nghịch thường cơ hoành) báo hiệu kiệt sức hô hấp tử vong cần đặt nội khí quản ngay!',
    redFlags: [
      'Khó thở dữ dội, môi và đầu ngón tay tím tái',
      'Thở nghịch thường cơ hoành (bụng xẹp khi hít vào)',
      'Đau ngực khó thở xuất hiện đột ngột sau chấn thương lồng ngực'
    ],
    aiQuestionSuggestions: [
      'Tại sao nấc cụt liên tục không dứt và những mẹo kích thích dây phế vị để cắt cơn nấc?',
      'Thoát vị khe hoành (Hiatal hernia) gây trào ngược dạ dày thực quản điều trị ra sao?',
      'Phương pháp tập thở bụng (thở cơ hoành) giúp tăng dung tích phổi và giảm stress?'
    ],
    relatedHerbs: ['Bách bộ', 'Xuyên bối mẫu', 'Cát cánh', 'Tía tô', 'Gừng tươi'],
    healthTips: [
      'Tập thở sâu bằng cơ hoành (hít vào bụng phình, thở ra bụng xẹp) 15 phút mỗi ngày',
      'Tránh ăn quá no hoặc nằm ngay sau khi ăn để giảm áp lực lên khe hoành',
      'Duy trì cân nặng hợp lý để tránh mỡ nội tạng đẩy cao cơ hoành chèn ép phổi'
    ]
  },

  // ------------------------------------------
  // 02.10. CƠ VÙNG HÔNG VÀ MÔNG
  // ------------------------------------------
  {
    id: 'musc_10_hip_gluteal',
    code: 'MUSC_10_HIP_GLUTEAL',
    name_vi: '02.10. Cơ vùng hông và mông',
    name_latin: 'Musculi Glutei et Pelvis',
    name_en: 'Hip and Gluteal Muscles',
    systemId: 'MUSCULAR',
    gender: 'both',
    category: 'pelvis',
    hotspot: { top: '53%', left: '42%' },
    definition: 'Nhóm cơ khỏe bậc nhất cơ thể bao bọc quanh khớp hông và xương chậu, quyết định tư thế đứng thẳng của con người và bảo vệ khớp háng.',
    location: 'Nằm ở mặt sau và mặt bên vùng khung chậu, kéo dài từ cánh chậu và xương cùng đến mấu chuyển lớn xương đùi.',
    illustrationUrl: '/src/assets/images/pelvis_photo_1791795766927.jpg',
    structures: [
      { name: 'Cơ mông lớn (Gluteus maximus)', detail: 'Cơ to và dày nhất cơ thể, tạo hình mông, duỗi khớp hông mạnh mẽ khi leo dốc, chạy, đứng dậy từ ghế.' },
      { name: 'Cơ mông nhỡ (Gluteus medius)', detail: 'Nằm ở bờ bên hông, dạng khớp hông và giữ vững khung chậu thăng bằng khi đi đứng 1 chân (chống dấu hiệu Trendelenburg).' },
      { name: 'Cơ mông bé (Gluteus minimus)', detail: 'Nằm sâu dưới cơ mông nhỡ, hỗ trợ dạng và xoay trong khớp hông.' },
      { name: 'Cơ thắt lưng chậu (Iliopsoas)', detail: 'Hợp bởi cơ thắt lưng lớn và cơ chậu, cơ gập háng mạnh nhất kéo đùi về phía bụng.' },
      { name: 'Cơ hình lê (Piriformis)', detail: 'Cơ hình quả lê nằm vắt ngang khuyết ngồi lớn, dây thần kinh tọa chạy ngay dưới hoặc xuyên qua cơ này.' },
      { name: 'Nhóm cơ xoay ngoài sâu của hông', detail: 'Cơ bịt trong, bịt ngoài, cơ sinh đôi trên, sinh đôi dưới, cơ vuông đùi tinh chỉnh khớp háng.' }
    ],
    functions: [
      'Duỗi, dạng và xoay khớp hông linh hoạt',
      'Giữ vững khung chậu khi đứng và đi, chống lắc hông',
      'Tạo lực đẩy mạnh mẽ khi đứng dậy, chạy nhảy, leo cầu thang',
      'Duy trì tư thế thẳng đứng vững chắc của cơ thể'
    ],
    commonDiseases: [
      'Căng cơ mông do tập quá tải hoặc ngồi lâu',
      'Đau vùng mông cơ năng',
      'Hội chứng cơ hình lê (Piriformis syndrome) chèn ép dây thần kinh tọa',
      'Viêm gân vùng hông và viêm bao hoạt dịch mấu chuyển lớn xương đùi'
    ],
    criticalDiseases: [
      'Áp xe cơ thắt lưng chậu (Psoas abscess) có thể vỡ vào ổ bụng hoặc khớp háng',
      'Hoại tử vô khuẩn chỏm xương đùi do rối loạn mạch nuôi'
    ],
    commonSymptoms: [
      'Đau buốt sâu trong mông lan dọc xuống mặt sau đùi và bắp chân',
      'Đau chói bờ bên hông khi nằm nghiêng đè lên mấu chuyển lớn',
      'Dáng đi lắc lư tập tễnh lệch khung chậu (dáng đi Trendelenburg)',
      'Đau tăng khi ngồi lâu trên ghế cứng'
    ],
    emergencyWarning: 'Đau dữ dội vùng hông mông kèm sốt cao, co gấp đùi không duỗi thẳng chân được là dấu hiệu áp xe cơ thắt lưng chậu cần cấp cứu!',
    redFlags: [
      'Đau mông kèm sốt sụt cân không rõ nguyên nhân',
      'Teo cơ mông nhanh chóng, mất đối xứng hai bên',
      'Mất kiểm soát cơ thắt bàng quang và đại tràng'
    ],
    aiQuestionSuggestions: [
      'Hội chứng cơ hình lê (Piriformis Syndrome) phân biệt với thoát vị đĩa đệm thắt lưng như thế nào?',
      'Hiện tượng "chết cơ mông" (Gluteal Amnesia) ở người ngồi máy tính nhiều và bài tập kích hoạt cơ mông?',
      'Viêm bao hoạt dịch mấu chuyển lớn gây đau bên hông khi nằm nghiêng xử lý ra sao?'
    ],
    relatedHerbs: ['Cẩu tích', 'Ngưu tất', 'Đỗ trọng', 'Rễ cỏ xước'],
    healthTips: [
      'Không để ví dày hoặc đồ cứng ở túi quần sau khi ngồi làm việc lâu',
      'Tập bài tập cây cầu (Glute Bridge) và bài tập Clamshell để củng cố cơ mông',
      'Đứng dậy đi lại nhẹ nhàng sau mỗi 45 phút ngồi liên tục'
    ]
  },

  // ------------------------------------------
  // 02.11. CƠ ĐÙI
  // ------------------------------------------
  {
    id: 'musc_11_thigh',
    code: 'MUSC_11_THIGH',
    name_vi: '02.11. Cơ đùi',
    name_latin: 'Musculi Femoris',
    name_en: 'Thigh Muscles',
    systemId: 'MUSCULAR',
    gender: 'both',
    category: 'limbs',
    hotspot: { top: '64%', left: '45%' },
    definition: 'Khối cơ đồ sộ bao quanh xương đùi, chia thành ngăn trước (duỗi gối), ngăn sau (gập gối) và ngăn trong (khép đùi), quyết định khả năng vận động chân.',
    location: 'Từ nếp bẹn và đáy chậu xuống đến khớp gối.',
    illustrationUrl: '/src/assets/images/lower_limb_photo_1791795749506.jpg',
    structures: [
      { name: 'Nhóm cơ tứ đầu đùi (Quadriceps)', detail: 'Gồm 4 cơ (thẳng đùi, rộng ngoài, rộng trong, rộng giữa), duỗi khớp gối chính và định vị xương bánh chè.' },
      { name: 'Nhóm cơ gân kheo (Hamstrings)', detail: 'Mặt sau đùi (nhị đầu đùi, bán gân, bán màng), gập gối và duỗi hông khi chạy nước rút.' },
      { name: 'Nhóm cơ khép đùi (Adductor group)', detail: 'Gồm cơ khép dài, cơ khép ngắn, cơ khép lớn, khép đùi vào đường giữa cơ thể.' },
      { name: 'Cơ may (Sartorius)', detail: 'Cơ dài nhất cơ thể, chạy chéo từ gai chậu trước trên xuống mặt trong gối, gập và xoay ngoài đùi (ngồi xếp bằng).' },
      { name: 'Cơ thon (Gracilis)', detail: 'Chạy dọc dải trong đùi, hỗ trợ khép đùi và gập cẳng chân.' },
      { name: 'Cơ căng mạc đùi (Tensor fasciae latae)', detail: 'Căng dải chậu chày (IT band) ở mặt ngoài đùi, ổn định khớp gối khi đứng thẳng.' }
    ],
    functions: [
      'Duỗi và gập gối linh hoạt',
      'Gập và duỗi khớp hông',
      'Hỗ trợ đi lại, chạy nước rút, nhảy cao và leo dốc',
      'Hấp thu lực chấn động bảo vệ khớp gối khi tiếp đất'
    ],
    commonDiseases: [
      'Căng cơ đùi do vận động thể thao quá tải',
      'Rách cơ gân kheo (Hamstring strain) khi chạy bứt tốc đột ngột',
      'Tổn thương cơ khép đùi (đau háng ở cầu thủ bóng đá)',
      'Chấn thương cơ tứ đầu đùi và viêm gân bánh chè (Jumper\'s knee)'
    ],
    criticalDiseases: [
      'Đứt rách hoàn toàn gân cơ tứ đầu đùi làm mất khả năng duỗi cẳng chân',
      'Hội chứng chèn ép khoang đùi cấp tính sau gãy xương đùi hoặc chấn thương dập nát'
    ],
    commonSymptoms: [
      "Nghe tiếng rách 'bực' ở sau đùi khi tăng tốc kèm đau chói buốt",
      'Bầm tím tụ máu loang rộng ở mặt sau đùi hoặc mặt trong háng',
      'Sưng đau đầu gối, không co duỗi gập chân bình thường được',
      'Yếu chân khi bước lên cầu thang'
    ],
    emergencyWarning: 'Không thể duỗi thẳng cẳng chân hoặc xương bánh chè bị kéo tụt lên cao sau cú nhảy tiếp đất là đứt gân duỗi đùi cần phẫu thuật nối gân khẩn!',
    redFlags: [
      'Đùi sưng to căng cứng đau nhức dữ dội',
      'Mất mạch mu chân hoặc đầu ngón chân tím tái',
      'Không thể chịu lực đứng trên chân bị đau'
    ],
    aiQuestionSuggestions: [
      'Bị rách cơ đùi sau (Hamstring) khi đá bóng hoặc chạy nước rút bao lâu thì lành?',
      'Hội chứng dải chậu chày (IT Band Syndrome) gây đau chói mép ngoài gối xử lý thế nào?',
      'Bài tập củng cố cơ rộng trong (VMO) để chống thoái hóa khớp gối?'
    ],
    relatedHerbs: ['Dây đau xương', 'Huyết giác', 'Cẩu tích', 'Ngải cứu'],
    healthTips: [
      'Khởi động kỹ cơ gân kheo và cơ khép đùi 15 phút trước khi chạy bộ hoặc đá bóng',
      'Áp dụng quy tắc R.I.C.E (Nghỉ ngơi, Chườm đá, Băng ép, Kê cao) ngay khi bị căng cơ',
      'Tập bài tập duỗi gối tĩnh và Squat đúng tư thế để củng cố cơ tứ đầu đùi'
    ]
  },

  // ------------------------------------------
  // 02.12. CƠ CẲNG CHÂN VÀ BÀN CHÂN
  // ------------------------------------------
  {
    id: 'musc_12_leg_foot',
    code: 'MUSC_12_LEG_FOOT',
    name_vi: '02.12. Cơ cẳng chân và bàn chân',
    name_latin: 'Musculi Cruris et Pedis',
    name_en: 'Leg and Foot Muscles',
    systemId: 'MUSCULAR',
    gender: 'both',
    category: 'limbs',
    hotspot: { top: '80%', left: '44%' },
    definition: 'Hệ thống các cơ bắp chân mạnh mẽ và cơ bàn chân tinh vi, có nhiệm vụ nâng toàn bộ trọng lượng cơ thể và đóng vai trò như trái tim thứ hai bơm máu tĩnh mạch ngược về tim.',
    location: 'Từ khớp gối chạy xuống cổ chân, gót chân và lòng bàn chân đến các đầu ngón chân.',
    illustrationUrl: '/src/assets/images/lower_limb_photo_1791795749506.jpg',
    structures: [
      { name: 'Cơ chày trước (Tibialis anterior)', detail: 'Mặt trước cẳng chân, gập mu chân (nâng bàn chân lên) và ngửa bàn chân, tránh vấp ngón chân.' },
      { name: 'Cơ bụng chân (Gastrocnemius)', detail: 'Tạo nên hình thể 2 bắp chuối to khỏe, gập lòng bàn chân mạnh mẽ khi nhón gót, chạy nhảy.' },
      { name: 'Cơ dép (Soleus)', detail: 'Nằm sâu dưới cơ bụng chân, cùng cơ bụng chân hợp thành gân gót Achilles, duy trì tư thế đứng thẳng.' },
      { name: 'Cơ mác dài và ngắn (Fibularis longus & brevis)', detail: 'Mặt ngoài cẳng chân, sấp và gập bàn chân, bảo vệ cổ chân chống lật sơ mi.' },
      { name: 'Cơ chày sau (Tibialis posterior)', detail: 'Nằm sâu ở cẳng chân sau, nâng đỡ vòm gan chân chống sụp vòm bàn chân bẹt.' },
      { name: 'Nhóm cơ gấp và duỗi ngón chân', detail: 'Điều khiển cử động các ngón chân bám đất khi đi trên địa hình mấp mô.' },
      { name: 'Các cơ nội tại bàn chân', detail: 'Nhiều lớp cơ ngắn ở gan chân duy trì độ đàn hồi của vòm chân và giảm xóc khi tiếp đất.' }
    ],
    functions: [
      'Gấp và duỗi cổ chân linh hoạt',
      'Giữ thăng bằng cơ thể khi đứng trên 1 chân hoặc trên bề mặt không bằng phẳng',
      'Đẩy cơ thể tiến về phía trước khi đi hoặc chạy',
      'Co bóp tĩnh mạch cẳng chân bơm máu về tim (bơm cơ cẳng chân)'
    ],
    commonDiseases: [
      'Căng cơ bắp chân và rách cơ (Hội chứng Tennis Leg)',
      'Viêm gân Achilles (viêm gân gót chân)',
      'Viêm gân chày sau dẫn đến sụp vòm bàn chân bẹt người lớn',
      'Chuột rút (vọp bẻ) bắp chân ban đêm do thiếu nước hoặc rối loạn điện giải'
    ],
    criticalDiseases: [
      'Đứt hoàn toàn gân gót Achilles làm mất khả năng nhón gót',
      'Huyết khối tĩnh mạch sâu chi dưới (DVT) bắp chân có thể thuyên tắc phổi gây tử vong'
    ],
    commonSymptoms: [
      'Co thắt cứng đơ cơ bắp chân dữ dội khi đang ngủ ban đêm',
      'Đau rát nhức ở sau gót chân khi bước chân đầu tiên buổi sáng',
      'Cảm giác như bị ai dùng gậy đá mạnh vào sau gót chân (dấu hiệu đứt gân Achilles)',
      'Bắp chân sưng to, căng tức và nóng đỏ'
    ],
    emergencyWarning: 'Tiếng bốp ở sau gót chân, không thể nhón gót đứng trên mũi chân là đứt gân Achilles cần đến bệnh viện ngay; Bắp chân sưng to nóng đỏ đau buốt đột ngột nghi ngờ huyết khối tĩnh mạch sâu cần siêu âm cấp cứu!',
    redFlags: [
      'Bắp chân một bên sưng to nóng đỏ đau nhức',
      'Mất hoàn toàn khả năng nhón mũi chân',
      'Đau bắp chân kèm khó thở đau ngực (dấu hiệu thuyên tắc phổi)'
    ],
    aiQuestionSuggestions: [
      'Nguyên nhân bị chuột rút bắp chân dữ dội vào ban đêm và cách phòng tránh hiệu quả?',
      'Đau thốn gót chân mỗi sáng bước xuống giường (viêm cân gan chân) điều trị thế nào?',
      'Cách kiểm tra đứt gân gót Achilles bằng nghiệm pháp Thompson?'
    ],
    relatedHerbs: ['Thổ phục linh', 'Kê huyết đằng', 'Ngải diệp ngâm chân', 'Gừng tươi ngâm muối'],
    healthTips: [
      'Ngâm chân nước ấm với muối thảo dược 15 phút trước khi đi ngủ giúp thư giãn cơ',
      'Chọn giày thể thao có đế êm và độ nâng đỡ vòm bàn chân tốt',
      'Uống đủ nước và bổ sung khoáng chất Canxi, Magie, Kali khi thường xuyên bị chuột rút'
    ]
  },

  // ------------------------------------------
  // 02.13. CƠ SÀN CHẬU
  // ------------------------------------------
  {
    id: 'musc_13_pelvic_floor',
    code: 'MUSC_13_PELVIC_FLOOR',
    name_vi: '02.13. Cơ sàn chậu',
    name_latin: 'Musculi Diaphragmatis Pelvis',
    name_en: 'Pelvic Floor Muscles',
    systemId: 'MUSCULAR',
    gender: 'both',
    category: 'pelvis',
    hotspot: { top: '56%', left: '50%' },
    definition: 'Một mạng lưới cơ và mạc đan kết hình chiếc võng nâng đỡ ở đáy khung chậu, ôm quanh niệu đạo, âm đạo (ở nữ) và trực tràng.',
    location: 'Nằm ở đáy của khung chậu xương, căng từ xương mu ở phía trước đến xương cùng và xương cụt ở phía sau.',
    illustrationUrl: '/src/assets/images/pelvis_photo_1791795766927.jpg',
    structures: [
      { name: 'Cơ nâng hậu môn (Levator ani)', detail: 'Bản cơ rộng nhất sàn chậu gồm cơ mu - trực tràng, cơ mu - cụt và cơ chậu - cụt, nâng đỡ toàn bộ tạng chậu.' },
      { name: 'Cơ mu trực tràng (Puborectalis)', detail: 'Tạo thành một dải quàng quanh góc nối trực tràng - ống hậu môn, thắt giữ phân và mở góc khi đại tiện.' },
      { name: 'Cơ mu cụt (Pubococcygeus - cơ PC)', detail: 'Tâm điểm của các bài tập Kegel, kiểm soát dòng nước tiểu và co thắt khoái cảm tình dục.' },
      { name: 'Cơ cụt (Coccygeus)', detail: 'Nằm sau cơ nâng hậu môn, hỗ trợ ổn định xương cụt và khớp cùng chậu.' },
      { name: 'Các cơ quanh tầng sinh môn (Perineal muscles)', detail: 'Cơ thắt niệu đạo ngoài, cơ thắt hậu môn ngoài, cơ hành xốp, cơ ngồi hang kiểm soát tiểu tiện và cương dương.' }
    ],
    functions: [
      'Nâng đỡ các cơ quan vùng chậu (bàng quang, tử cung, trực tràng)',
      'Hỗ trợ kiểm soát tiểu tiện và đại tiện (chống són tiểu, són phân)',
      'Tham gia vào chức năng sinh dục và khoái cảm tình dục',
      'Hỗ trợ quá trình sinh nở tự nhiên ở phụ nữ'
    ],
    commonDiseases: [
      'Sa tạng chậu (sa tử cung, sa bàng quang, sa trực tràng)',
      'Suy yếu cơ sàn chậu sau mang thai và sinh nở',
      'Tiểu không tự chủ khi gắng sức (són tiểu khi ho, cười to, hắt hơi)',
      'Co thắt cơ sàn chậu gây đau vùng chậu mạn tính (Vaginismus, đau tầng sinh môn)'
    ],
    criticalDiseases: [
      'Sa tạng chậu độ nặng (độ 3, 4) tạng tụt ra ngoài âm hộ gây viêm loét hoại tử',
      'Rách đứt cơ tầng sinh môn độ 3 - 4 sau sinh đẻ không được phục hồi'
    ],
    commonSymptoms: [
      'Cảm giác nặng tức hoặc tụt một khối ở cửa mình khi đứng lâu',
      'Són vài giọt nước tiểu khi ho, cười to, chạy nhảy hoặc bê nặng',
      'Tiểu ngập ngừng, cảm giác đi tiểu không hết bãi',
      'Đau tức sâu vùng đáy chậu hoặc đau khi quan hệ tình dục'
    ],
    emergencyWarning: 'Khối sa tạng chậu đổi màu bầm tím sẫm, chảy máu loét hoặc bí tiểu hoàn toàn không đi tiểu được cần cấp cứu ngoại khoa ngay!',
    redFlags: [
      'Bí tiểu cấp bàng quang căng trướng đau dữ dội',
      'Chảy máu âm đạo bất thường từ khối sa tạng chậu',
      'Mất hoàn toàn tự chủ đại tiểu tiện'
    ],
    aiQuestionSuggestions: [
      'Hướng dẫn cách tập bài tập Kegel đúng kỹ thuật cho phụ nữ sau sinh và nam giới?',
      'Són tiểu khi ho hoặc nhảy dây (Stress Urinary Incontinence) có chữa khỏi được không?',
      'Sa tạng chậu (sa tử cung, sa bàng quang) khi nào cần phẫu thuật đặt lưới nâng sàn chậu?'
    ],
    relatedHerbs: ['Thăng ma', 'Hoàng kỳ', 'Đảng sâm', 'Ích mẫu', 'Bạch truật'],
    healthTips: [
      'Tập bài tập Kegel siết nhả cơ sàn chậu 3 lần mỗi ngày (mỗi lần 10 nhịp)',
      'Tránh táo bón kéo dài để không phải rặn mạnh gây giãn sa sàn chậu',
      'Duy trì cân nặng hợp lý và không mang vác đồ quá nặng'
    ]
  },

  // ==========================================
  // 03. 🧠 HỆ THẦN KINH (NERVOUS - 6 HỆ CON)
  // ==========================================
  {
    id: 'nerv_cns',
    code: '03.01_CNS',
    name_vi: '03.01. Hệ thần kinh trung ương (CNS)',
    name_latin: 'Systema nervosum centrale',
    name_en: 'Central Nervous System (CNS)',
    systemId: 'NERVOUS',
    gender: 'both',
    category: 'head',
    hotspot: { top: '8%', left: '50%' },
    definition: 'Hệ thần kinh trung ương (CNS) là trung tâm điều hành tối cao của cơ thể, gồm Não bộ nằm trong hộp sọ và Tủy sống nằm trong ống sống, được bảo vệ bởi màng não và dịch não tủy.',
    location: 'Nằm trong khoang sọ não và ống sống cột sống từ nền sọ kéo dài đến đốt sống thắt lưng L1-L2.',
    illustrationUrl: '/src/assets/images/brain_medical_photo_1791795608529.jpg',
    structures: [
      { name: 'Não bộ (Encephalon)', detail: 'Gồm Đại não (hai bán cầu não phụ trách tư duy, trí tuệ, cảm giác), Gian não (đồi thị, hạ đồi), Tiểu não (thăng bằng) và Thân não (trung tâm sinh mạng nhịp tim - nhịp thở).' },
      { name: 'Tủy sống (Medulla Spinalis)', detail: 'Trụ dẫn truyền thần kinh trung ương dài khoảng 45cm nằm trong ống sống, phát xuất 31 đôi dây thần kinh tủy.' },
      { name: 'Màng não (Meninges)', detail: '3 lớp màng bảo vệ kiên cố: Màng cứng (Dura mater), Màng nhện (Arachnoid mater) và Màng mềm (Pia mater).' },
      { name: 'Hệ thống não thất & Dịch não tủy (CSF)', detail: '4 não thất sản xuất và lưu thông khoảng 150ml dịch não tủy, giúp giảm xóc, nâng đỡ và dinh dưỡng mô thần kinh.' }
    ],
    functions: [
      'Tiếp nhận, xử lý và phân tích toàn bộ thông tin cảm giác từ môi trường và nội tạng',
      'Phát lệnh điều khiển vận động chủ động và các phản xạ phức tạp của cơ thể',
      'Trung tâm nhận thức, tư duy trừu tượng, trí nhớ, ngôn ngữ và cảm xúc',
      'Duy trì các chức năng sinh tồn tự động (nhịp thở, điều hòa huyết áp, thân nhiệt)'
    ],
    commonDiseases: ['Đau đầu Migraine', 'Đột quỵ não (Nhồi máu / Xuất huyết não)', 'Viêm màng não', 'Động kinh', 'Bệnh Parkinson', 'Sa sút trí tuệ Alzheimer', 'Xơ cứng rải rác (MS)'],
    criticalDiseases: ['Đột quỵ não cấp tính', 'Viêm màng não mủ cấp', 'Chấn thương sọ não - tụ máu nội sọ', 'Hôn mê tăng áp lực nội sọ'],
    commonSymptoms: ['Đau đầu dữ dội đột ngột', 'Méo mặt, yếu liệt nửa người', 'Co giật toàn thân hoặc cục bộ', 'Mất thăng bằng, chóng mặt', 'Lú lẫn, suy giảm trí nhớ'],
    emergencyWarning: 'Nhớ dấu hiệu F.A.S.T: Mặt méo (Face), Tay yếu (Arm), Nói đớ (Speech), Thời gian vàng 4.5h (Time) - gọi cấp cứu 115 khẩn cấp điều trị đột quỵ!',
    redFlags: ['Liệt nửa người khởi phát đột ngột', 'Đau đầu sét đánh dữ dội nhất cuộc đời', 'Hôn mê hoặc lú lẫn cấp tính', 'Cổ cứng gượng kèm sốt cao'],
    aiQuestionSuggestions: [
      'Dấu hiệu nhận biết sớm đột quỵ não theo quy tắc F.A.S.T là gì?',
      'Hệ thống não thất và dịch não tủy có vai trò bảo vệ não bộ như thế nào?',
      'Phương pháp rèn luyện và bảo vệ tế bào thần kinh não bộ giảm sa sút trí tuệ?'
    ],
    relatedHerbs: ['Bạch quả (Ginkgo Biloba)', 'Đinh lăng', 'Hoa tam thất', 'Rau đắng biển (Bacopa)', 'Lạc tiên'],
    healthTips: ['Kiểm soát chặt chẽ huyết áp, đường huyết và mỡ máu', 'Ngủ đủ 7-8 tiếng mỗi đêm để hệ glymphatic thải độc não', 'Học hỏi điều mới mỗi ngày để tăng tính mềm dẻo khớp thần kinh']
  },
  {
    id: 'nerv_pns',
    code: '03.02_PNS',
    name_vi: '03.02. Hệ thần kinh ngoại biên (PNS)',
    name_latin: 'Systema nervosum periphericum',
    name_en: 'Peripheral Nervous System (PNS)',
    systemId: 'NERVOUS',
    gender: 'both',
    category: 'spine',
    hotspot: { top: '23%', left: '50%' },
    definition: 'Hệ thần kinh ngoại biên (PNS) gồm toàn bộ các dây thần kinh, hạch thần kinh và đám rối thần kinh phân bố ngoài não và tủy sống, đóng vai trò mạng lưới thông tin kết nối trung ương với cơ quan ngoại vi.',
    location: 'Tỏa nhánh rộng khắp đầu mặt, cổ, ngực, bụng, lưng và phân nhánh dọc theo tứ chi.',
    illustrationUrl: '/src/assets/images/sensory_photo_1791795811321.jpg',
    structures: [
      { name: '12 Đôi dây thần kinh sọ (Cranial Nerves)', detail: 'Xuất phát từ thân não (dây I khứu giác đến dây XII hạ thiệt), phụ trách cảm giác đặc biệt và vận động vùng đầu mặt cổ.' },
      { name: '31 Đôi dây thần kinh gai sống', detail: '8 đôi cổ, 12 đôi ngực, 5 đôi thắt lưng, 5 đôi cùng, 1 đôi cụt chi phối vận động và cảm giác thân mình và tứ chi.' },
      { name: 'Các đám rối thần kinh (Nerve Plexuses)', detail: 'Đám rối cổ, đám rối cánh tay (dây quay, giữa, trụ), đám rối thắt lưng - cùng (dây thần kinh tọa, thần kinh đùi).' },
      { name: 'Các dây thần kinh ngoại biên', detail: 'Mạng lưới sợi dẫn truyền xung động cảm giác hướng tâm và xung động vận động ly tâm.' },
      { name: 'Hạch thần kinh ngoại biên (Ganglia)', detail: 'Tập hợp thân tế bào neuron nằm ngoài hệ thần kinh trung ương (hạch rễ sau cảm giác, hạch giao cảm).' }
    ],
    functions: [
      'Dẫn truyền tín hiệu cảm giác (đau, nóng, lạnh, xúc giác) từ thụ thể ngoại vi về trung ương',
      'Truyền mệnh lệnh vận động từ não và tủy sống đến cơ vân để thực hiện cử động',
      'Đảm bảo phản hồi thông tin liên tục giúp cơ thể tương tác nhịp nhàng với môi trường xung quanh'
    ],
    commonDiseases: ['Viêm đa dây thần kinh ngoại biên', 'Đau dây thần kinh tọa', 'Liệt mặt ngoại biên (Liệt dây VII Bell)', 'Hội chứng ống cổ tay', 'Đau dây thần kinh liên sườn', 'Bệnh thần kinh do đái tháo đường'],
    criticalDiseases: ['Hội chứng Guillain-Barré (Viêm đa rễ dây thần kinh cấp)', 'Chấn thương đứt đám rối thần kinh cánh tay', 'Nhiễm độc thần kinh botulinum'],
    commonSymptoms: ['Tê bì, châm chích như kiến bò đầu ngón tay chân', 'Đau buốt dọc theo đường đi của dây thần kinh', 'Yếu cơ, teo cơ ở vùng chi phối', 'Giảm phản xạ gân xương'],
    emergencyWarning: 'Tê yếu tay chân tiến triển nhanh từ hai chân lan dần lên thân mình kèm khó thở là dấu hiệu Guillain-Barré cần cấp cứu khẩn cấp!',
    redFlags: ['Liệt tiến triển lan nhanh trong vòng vài giờ', 'Bí tiểu hoặc tiểu không tự chủ kèm tê bì vùng hội âm', 'Đau rát bỏng dữ dội không đáp ứng thuốc thông thường'],
    aiQuestionSuggestions: [
      'Nguyên nhân và cách điều trị đau dây thần kinh tọa lan xuống chân?',
      'Triệu chứng và cách xử trí liệt dây thần kinh số 7 méo miệng do lạnh?',
      'Phân biệt tê bì tay chân do tổn thương thần kinh ngoại biên và do thiếu canxi?'
    ],
    relatedHerbs: ['Ngải cứu', 'Thiên niên kiện', 'Dây đau xương', 'Tang ký sinh', 'Độc hoạt'],
    healthTips: ['Bổ sung đầy đủ vitamin nhóm B (B1, B6, B12)', 'Tránh ngồi bắt chéo chân hoặc gác tì đè ép dây thần kinh kéo dài', 'Kiểm soát đường huyết tốt để phòng ngừa thoái hóa sợi thần kinh']
  },
  {
    id: 'nerv_somatic',
    code: '03.03_SOMATIC',
    name_vi: '03.03. Hệ thần kinh thân thể',
    name_latin: 'Systema nervosum somaticum',
    name_en: 'Somatic Nervous System',
    systemId: 'NERVOUS',
    gender: 'both',
    category: 'limbs',
    hotspot: { top: '38%', left: '50%' },
    definition: 'Hệ thần kinh thân thể (Somatic Nervous System) là phân hệ phụ trách điều khiển các hoạt động có ý thức (vận động cơ vân) và dẫn truyền các cảm giác thân thể (xúc giác, nhiệt độ, đau, bản thể) về não bộ.',
    location: 'Bao gồm vỏ não vận động - cảm giác, đường dẫn truyền bó tháp và các sợi thần kinh đến cơ xương khớp trên toàn thân.',
    illustrationUrl: '/src/assets/images/muscular_photo_1791795784334.jpg',
    structures: [
      { name: 'Đường dẫn truyền cảm giác thân thể', detail: 'Dẫn truyền thông tin xúc giác tinh vi, đau, nhiệt độ và cảm giác sâu bản thể từ da, cơ gân khớp về đồi thị và vỏ não.' },
      { name: 'Đường vận động cơ vân', detail: 'Hệ thống neuron vận động trên (vỏ não) và neuron vận động dưới (sừng trước tủy sống) truyền lệnh co cơ vân theo ý muốn.' },
      { name: 'Phản xạ thân thể (Somatic Reflexes)', detail: 'Cung phản xạ tủy nhanh chóng giúp co rút cơ bảo vệ cơ thể khỏi kích thích gây hại mà không cần chờ não xử lý.' }
    ],
    functions: [
      'Thực hiện các cử động vận động chủ động và phối hợp thao tác khéo léo',
      'Định vị vị trí và tư thế không gian của các bộ phận cơ thể (cảm giác bản thể)',
      'Đáp ứng phản xạ bảo vệ tức thời trước các tác nhân nguy hiểm từ môi trường bên ngoài'
    ],
    commonDiseases: ['Co thắt cơ vân cục bộ', 'Nhược cơ (Myasthenia Gravis)', 'Mất cảm giác sâu bản thể', 'Tổn thương neuron vận động dưới', 'Rối loạn điều hòa động tác (Ataxia)'],
    criticalDiseases: ['Xơ cứng cột bên teo cơ (ALS / Bệnh Lou Gehrig)', 'Cơn nhược cơ hô hấp cấp', 'Liệt cứng toàn thân do chấn thương bó tháp'],
    commonSymptoms: ['Yếu cơ khi vận động nhiều, hồi phục khi nghỉ ngơi', 'Run tay khi thực hiện động tác có chủ đích', 'Mất thăng bằng khi nhắm mắt', 'Chuột rút co cứng cơ liên tục'],
    emergencyWarning: 'Sụp mi mắt kèm khó nuốt và khó thở tiến triển là cơn nhược cơ cấp đe dọa suy hô hấp cần hỗ trợ thở máy khẩn cấp!',
    redFlags: ['Yếu cơ hô hấp không thở được', 'Liệt mềm đột ngột mất hoàn toàn phản xạ gân xương', 'Rung giật bó cơ lan tỏa kèm teo cơ nhanh'],
    aiQuestionSuggestions: [
      'Cơ chế dẫn truyền xung động từ da qua tủy sống lên vỏ não diễn ra thế nào?',
      'Bệnh nhược cơ ảnh hưởng đến synap thần kinh - cơ ra sao và điều trị thế nào?',
      'Làm sao để phục hồi phản xạ và trương lực cơ sau chấn thương?'
    ],
    relatedHerbs: ['Đỗ trọng', 'Ngũ gia bì', 'Cẩu tích', 'Tục đoạn'],
    healthTips: ['Tập luyện các bài tập thăng bằng và cảm nhận bản thể (Yoga, Khí công, Dưỡng sinh)', 'Không tập luyện quá tải gây suy kiệt synap thần kinh - cơ', 'Bổ sung đầy đủ magiê, kali và các khoáng chất dẫn truyền xung điện']
  },
  {
    id: 'nerv_autonomic',
    code: '03.04_ANS',
    name_vi: '03.04. Hệ thần kinh tự chủ',
    name_latin: 'Systema nervosum autonomicum',
    name_en: 'Autonomic Nervous System (ANS)',
    systemId: 'NERVOUS',
    gender: 'both',
    category: 'chest',
    hotspot: { top: '30%', left: '50%' },
    definition: 'Hệ thần kinh tự chủ (hệ thần kinh thực vật) điều hòa tự động các chức năng sống không theo ý muốn: nhịp tim, huyết áp, co thắt phế quản, nhu động ruột, tiết dịch tiêu hóa, bài tiết và thân nhiệt.',
    location: 'Trung khu nằm ở thân não và sừng bên tủy sống; chuỗi hạch giao cảm cạnh sống và các đám rối thần kinh nội tạng trong lồng ngực, ổ bụng.',
    illustrationUrl: '/src/assets/images/spine_medical_photo_1791795559227.jpg',
    structures: [
      { name: 'Phân hệ Giao cảm (Sympathetic)', detail: 'Trung khu ở tủy ngực - thắt lưng; hoạt hóa trạng thái "Chiến đấu hay Bỏ chạy" (Fight or Flight), làm tăng nhịp tim, giãn đồng tử, giãn phế quản, co mạch nâng huyết áp.' },
      { name: 'Phân hệ Đối giao cảm (Parasympathetic)', detail: 'Trung khu ở thân não (dây X phế vị) và tủy cùng; phụ trách "Nghỉ ngơi và Tiêu hóa" (Rest and Digest), làm chậm nhịp tim, tăng tiết dịch và nhu động ruột.' },
      { name: 'Hệ thần kinh ruột (Enteric Nervous System - ENS)', detail: 'Mạng lưới hơn 500 triệu neuron trong thành ống tiêu hóa (đám rối Auerbach & Meissner), được ví như "bộ não thứ hai" điều hòa tiêu hóa độc lập.' }
    ],
    functions: [
      'Duy trì sự hằng định nội môi (Homeostasis) hoàn toàn tự động suốt ngày đêm',
      'Điều hòa nhịp tim, trương lực mạch máu và huyết áp thích ứng với tư thế và stress',
      'Điều khiển hoạt động co bóp tiêu hóa, tiết enzyme, hấp thu và đào thải',
      'Điều hòa tiết mồ hôi, co thắt cơ dựng lông và chức năng tiết niệu - sinh dục'
    ],
    commonDiseases: ['Rối loạn thần kinh thực vật', 'Hội chứng ruột kích thích (IBS)', 'Hạ huyết áp tư thế đứng', 'Rối loạn nhịp tim thực vật', 'Tăng tiết mồ hôi tay chân vô căn', 'Liệt dạ dày do thần kinh'],
    criticalDiseases: ['Cơn bão giao cảm cấp (Sympathetic Storm)', 'Rối loạn phản xạ tự chủ kịch phát (Autonomic Dysreflexia)', 'Ngất ức chế do phản xạ phế vị quá mức'],
    commonSymptoms: ['Hồi hộp, tim đập nhanh dù đang nghỉ ngơi', 'Chóng mặt hoa mắt khi đứng dậy đột ngột', 'Đầy hơi khó tiêu, đau quặn bụng từng cơn', 'Vã mồ hôi lạnh, bàn tay bàn chân lạnh ngắt', 'Khô miệng hoặc tăng tiết nước bọt'],
    emergencyWarning: 'Tụt huyết áp nặng kèm nhịp tim chậm < 45 lần/phút hoặc ngất xỉu tái diễn nhiều lần cần được kiểm tra tim mạch và cấp cứu kịp thời!',
    redFlags: ['Ngất xỉu mất tri giác khi thay đổi tư thế', 'Cơn tăng huyết áp kịch phát kèm đau đầu dữ dội và vã mồ hôi', 'Bí tiểu cấp hoặc tiểu tiện không tự chủ do thần kinh'],
    aiQuestionSuggestions: [
      'Rối loạn thần kinh thực vật có chữa khỏi được không và làm sao để cân bằng giao cảm - đối giao cảm?',
      'Tại sao hệ thần kinh ruột được ví như "Bộ não thứ hai" của con người?',
      'Kỹ thuật thở sâu 4-7-8 kích hoạt dây thần kinh phế vị giúp giảm lo âu như thế nào?'
    ],
    relatedHerbs: ['Lạc tiên', 'Táo nhân (Toan táo nhân)', 'Bình vôi', 'Tâm sen', 'Vông nem'],
    healthTips: ['Thực hành hít thở bụng sâu chậm kích hoạt dây phế vị làm dịu tim', 'Tập thiền định hoặc tắm nước ấm trước khi ngủ để tăng cường đối giao cảm', 'Uống đủ nước và tránh thay đổi tư thế quá đột ngột']
  },
  {
    id: 'nerv_pathways',
    code: '03.05_PATHWAYS',
    name_vi: '03.05. Đường dẫn truyền thần kinh và cảm giác',
    name_latin: 'Tractus neurales et Systemata sensoria',
    name_en: 'Neural Pathways and Sensory Systems',
    systemId: 'NERVOUS',
    gender: 'both',
    category: 'head',
    hotspot: { top: '17%', left: '50%' },
    definition: 'Hệ thống các bó sợi thần kinh tạo thành xa lộ thông tin liên lạc 2 chiều giữa ngoại vi, tủy sống và vỏ não, kết hợp cùng các cơ quan giác quan tinh vi (thị giác, thính giác, tiền đình, khứu giác, vị giác).',
    location: 'Chạy dọc trong chất trắng của tủy sống, thân não, bao trong và tỏa ra khắp vỏ não cũng như các giác quan.',
    illustrationUrl: '/src/assets/images/sensory_photo_1791795811321.jpg',
    structures: [
      { name: 'Đường cảm giác đi lên (Ascending Tracts)', detail: 'Bó gai - thị đồi (dẫn truyền cảm giác đau, nhiệt độ, xúc giác thô sơ); Bó thon và bó chêm (dẫn truyền cảm giác sâu bản thể và xúc giác tinh tế).' },
      { name: 'Đường vận động đi xuống (Descending Tracts)', detail: 'Bó vỏ - gai trước và bó vỏ - gai bên (đường tháp vận động chủ động); Các bó ngoại tháp (bó đỏ - gai, bó tiền đình - gai điều hòa trương lực cơ).' },
      { name: 'Đường thị giác, thính giác và tiền đình', detail: 'Đường thị giác (từ võng mạc qua giao thoa thị đến thùy chẩm); Đường thính giác - tiền đình (từ ốc tai - mê đạo qua dây VIII đến thùy thái dương).' },
      { name: 'Đường khứu giác và vị giác', detail: 'Từ niêm mạc mũi (dây I) và gai lưỡi (dây VII, IX) truyền trực tiếp về hệ viền (Limbic system) gắn liền cảm xúc và thùy đảo.' }
    ],
    functions: [
      'Mã hóa kích thích vật lý, hóa học môi trường thành xung động điện thần kinh',
      'Dẫn truyền tín hiệu thần kinh tốc độ cao (lên tới 120 m/s ở sợi bọc bao myelin dày)',
      'Tích hợp thông tin đa giác quan giúp não bộ nhận diện bức tranh toàn cảnh về môi trường',
      'Định vị chính xác nguồn gốc và cường độ kích thích tác động lên cơ thể'
    ],
    commonDiseases: ['Rối loạn cảm giác phân ly', 'Hội chứng tổn thương nửa tủy Brown-Séquard', 'Viêm dây thần kinh thị giác', 'Hội chứng Meniere (ù tai, chóng mặt tiền đình)', 'Mất khứu giác / vị giác sau virus', 'Đau dây thần kinh sinh ba (dây V)', 'Đau thần kinh hậu zona'],
    criticalDiseases: ['Chèn ép tủy sống cấp tính do u hoặc thoát vị đĩa đệm', 'Tắc mạch động mạch võng mạc trung tâm gây mù đột ngột', 'Tổn thương bắt chéo thị giác do u tuyến yên'],
    commonSymptoms: ['Mất cảm giác đau nhiệt một bên nhưng còn cảm giác xúc giác', 'Chóng mặt quay cuồng dữ dội, mất thăng bằng té ngã', 'Ù tai, nghe kém tiến triển', 'Cơn đau nhói như điện giật vùng mặt khi nhai hoặc chạm nhẹ'],
    emergencyWarning: 'Tê bì mất cảm giác kèm yếu hai chân tăng dần sau đau lưng là dấu hiệu chèn ép tủy cấp cần chụp MRI và can thiệp ngoại khoa khẩn!',
    redFlags: ['Mất thị lực đột ngột không đau', 'Mất thăng bằng nghiêm trọng không thể đứng vững', 'Đau nhức hốc mắt dữ dội kèm nhìn mờ'],
    aiQuestionSuggestions: [
      'Cơ chế dẫn truyền tín hiệu đau từ đầu ngón tay lên não bộ hoạt động như thế nào?',
      'Hệ thống tiền đình ốc tai điều khiển khả năng thăng bằng ra sao?',
      'Hiện tượng "chi ma" (đau ở phần chi đã cắt cụt) xuất phát từ đường dẫn truyền nào?'
    ],
    relatedHerbs: ['Xuyên khung', 'Bạch chỉ', 'Cúc hoa', 'Câu đằng', 'Huyền sâm'],
    healthTips: ['Bảo vệ mắt bằng cách nghỉ ngơi quy tắc 20-20-20 khi làm việc với màn hình', 'Tránh nghe tai nghe âm lượng lớn vượt quá 60% công suất', 'Khám ngay khi có triệu chứng chóng mặt kèm giảm thính lực']
  },
  {
    id: 'nerv_functions',
    code: '03.06_FUNCTIONS',
    name_vi: '03.06. Chức năng thần kinh và phản xạ',
    name_latin: 'Functiones neurologicae et Reflexus',
    name_en: 'Neurological Functions and Reflexes',
    systemId: 'NERVOUS',
    gender: 'both',
    category: 'head',
    hotspot: { top: '12%', left: '50%' },
    definition: 'Hệ thống các hoạt động cấp cao của hệ thần kinh: điều phối vận động nhịp nhàng, phân tích nhận thức, ngôn ngữ, tư duy, trí nhớ, cơ chế phản xạ sinh lý và điều hòa nhịp sinh học cơ thể.',
    location: 'Tích hợp tại vỏ não liên hợp, hồi hải mã, đồi thị, thể vân, tiểu não và vùng hạ đồi (Hypothalamus).',
    illustrationUrl: '/src/assets/images/brain_medical_photo_1791795608529.jpg',
    structures: [
      { name: 'Vận động và phối hợp', detail: 'Vỏ não vận động sơ cấp, tiểu não (phối hợp tầm và hướng) và hạch nền (khởi động và kiểm soát biên độ cử động nhịp nhàng).' },
      { name: 'Cảm giác và nhận thức', detail: 'Vỏ não thùy đỉnh liên hợp tích hợp thông tin thị giác, thính giác, xúc giác tạo nên nhận thức không gian và hình ảnh bản thân.' },
      { name: 'Trí nhớ, ngôn ngữ và tư duy', detail: 'Hồi hải mã (Hippocampus - lưu giữ trí nhớ mới), vùng Broca (phát âm), vùng Wernicke (hiểu ngôn ngữ) và vỏ não tiền trán (ra quyết định).' },
      { name: 'Phản xạ sinh lý và bệnh lý', detail: 'Phản xạ gân xương (gân bánh chè, gân gót), phản xạ nông giác mạc, phản xạ đồng tử với ánh sáng và dấu hiệu phản xạ bệnh lý bó tháp (Babinski).' },
      { name: 'Điều hòa thần kinh các cơ quan', detail: 'Vùng hạ đồi Hypothalamus điều khiển đồng hồ sinh học ngày đêm (nhịp Circadian), cân bằng thân nhiệt, chu kỳ thức - ngủ và cảm giác đói khát.' }
    ],
    functions: [
      'Khởi phát và điều chỉnh độ chính xác của các kỹ năng vận động phức tạp',
      'Hình thành ngôn ngữ nói, viết, đọc hiểu và tư duy logic trừu tượng',
      'Ghi nhận, củng cố và tái hiện ký ức ngắn hạn cũng như dài hạn',
      'Bảo vệ cơ thể tự động thông qua các cung phản xạ thần kinh tủy sống',
      'Đồng bộ hóa nhịp điệu sinh học của cơ thể theo chu kỳ tự nhiên'
    ],
    commonDiseases: ['Sa sút trí tuệ mạch máu', 'Mất ngôn ngữ Broca / Wernicke sau đột quỵ', 'Rối loạn giấc ngủ nhịp sinh học', 'Hội chứng "Sương mù não" (Brain Fog)', 'Tăng / giảm phản xạ gân xương bệnh lý', 'Hội chứng Tourette (rối loạn máy giật)'],
    criticalDiseases: ['Hôn mê sâu mất toàn bộ phản xạ thân não', 'Hội chứng bắt giữ (Locked-in Syndrome)', 'Tình trạng động kinh liên tục gây thoái hóa vỏ não'],
    commonSymptoms: ['Hay quên từ ngữ, khó diễn đạt câu nói', 'Mất khả năng nhận biết đồ vật quen thuộc', 'Mất phản xạ gân xương hoặc giật cơ tự phát', 'Đảo lộn nhịp ngủ ngày đêm, mệt mỏi suy kiệt', 'Khó khăn khi thực hiện các động tác tuần tự'],
    emergencyWarning: 'Đột ngột không nói được, không hiểu lời người khác nói hoặc phản xạ nuốt bị nghẹn sặc là tổn thương vỏ não cấp tính cần nhập viện cấp cứu ngay!',
    redFlags: ['Mất khả năng giao tiếp ngôn ngữ đột ngột', 'Rối loạn tri giác, lú lẫn hoang tưởng cấp tính', 'Mất hoàn toàn phản xạ bảo vệ đường thở'],
    aiQuestionSuggestions: [
      'Cung phản xạ gân bánh chè hoạt động như thế nào và bác sĩ gõ búa để kiểm tra điều gì?',
      'Làm sao để cải thiện tình trạng "sương mù não" và suy giảm trí nhớ sau làm việc căng thẳng?',
      'Vùng hạ đồi (Hypothalamus) điều hòa nhịp sinh học ngày đêm và nhiệt độ cơ thể ra sao?'
    ],
    relatedHerbs: ['Rau đắng biển (Bacopa Monnieri)', 'Bạch quả', 'Đinh lăng', 'Nấm hầu thủ (Lion\'s Mane)', 'Viễn chí'],
    healthTips: ['Duy trì giấc ngủ sâu vào ban đêm để não thanh lọc protein amyloid', 'Tập thể dục nhịp điệu giúp tăng tiết yếu tố dinh dưỡng thần kinh BDNF', 'Ăn chế độ ăn Địa Trung Hải (MIND Diet) giàu acid béo Omega-3 DHA/EPA']
  },

  // ==========================================
  // 04. ❤️ HỆ TUẦN HOÀN (CARDIOVASCULAR - 5 HỆ CON)
  // ==========================================
  {
    id: 'circ_heart',
    code: '04.01_HEART',
    name_vi: '04.01. Trái tim và 4 Buồng tim',
    name_latin: 'Cor et Cavitates cordis',
    name_en: 'Heart and Four Chambers',
    systemId: 'CARDIOVASCULAR',
    gender: 'both',
    category: 'chest',
    hotspot: { top: '32%', left: '52%' },
    definition: 'Trái tim là khối cơ rỗng hình nón đóng vai trò như máy bơm sinh học trung tâm, co bóp không ngừng 100.000 lần mỗi ngày để tống máu qua hai vòng tuần hoàn nuôi dưỡng cơ thể.',
    location: 'Nằm trong trung thất giữa lồng ngực, trên cơ hoành, sau xương ức và giữa hai lá phổi, đỉnh tim hướng xuống dưới sang trái.',
    illustrationUrl: '/src/assets/images/heart_medical_photo_1791795590665.jpg',
    structures: [
      { name: 'Tâm nhĩ phải & Tâm thất phải', detail: 'Tiếp nhận máu nghèo oxy từ tĩnh mạch chủ và bơm lên động mạch phổi để trao đổi khí.' },
      { name: 'Tâm nhĩ trái & Tâm thất trái', detail: 'Tiếp nhận máu giàu oxy từ tĩnh mạch phổi; thất trái có thành cơ dày nhất để bơm máu đi khắp cơ thể qua động mạch chủ.' },
      { name: 'Hệ thống van tim sinh học', detail: 'Van 3 lá, van 2 lá (hai lá), van động mạch chủ và van động mạch phổi đóng mở 1 chiều ngăn dòng máu trào ngược.' },
      { name: 'Hệ thống dẫn truyền điện thế nút xoang', detail: 'Nút xoang (SA), nút nhĩ thất (AV) và bó His phát xung điện tự động tạo nhịp tim sinh học.' }
    ],
    functions: [
      'Bơm máu liên tục cung cấp oxy và dưỡng chất nuôi sống 37 nghìn tỷ tế bào',
      'Tạo áp lực huyết áp duy trì dòng máu lưu thông liên tục trong hệ mạch',
      'Thích ứng linh hoạt cung lượng tim theo nhu cầu vận động và trao đổi chất'
    ],
    commonDiseases: ['Bệnh mạch vành', 'Thiếu máu cơ tim cục bộ', 'Suy tim sung huyết', 'Rối loạn nhịp tim (Rung nhĩ, ngoại tâm thu)', 'Hẹp/hở van tim', 'Viêm cơ tim'],
    criticalDiseases: ['Nhồi máu cơ tim cấp (STEMI/NSTEMI)', 'Rung thất ngừng tim đột ngột', 'Sốc tim cấp tính', 'Chèn ép tim cấp'],
    commonSymptoms: ['Đau thắt ngực đè nặng sau xương ức lan ra cánh tay trái', 'Khó thở khi gắng sức hoặc khi nằm đầu thấp', 'Hồi hộp, tim đập nhanh hoặc lỡ nhịp', 'Phù nhẹ hai mắt cá chân về chiều'],
    emergencyWarning: 'Đau tức ngực dữ dội như bóp nghẹt kéo dài trên 15 phút kèm toát mồ hôi lạnh, khó thở là Nhồi máu cơ tim khẩn cấp - gọi 115 ngay lập tức!',
    redFlags: ['Cơn đau thắt ngực lan lên hàm hoặc cánh tay trái', 'Ngất xỉu mất ý thức đột ngột', 'Khó thở dồn dập kèm ho khạc bọt hồng'],
    aiQuestionSuggestions: [
      'Dấu hiệu phân biệt đau thắt ngực ổn định và nhồi máu cơ tim cấp?',
      'Chỉ số phân suất tống máu EF trong siêu âm tim có ý nghĩa gì?',
      'Cách phòng ngừa xơ vữa mạch vành và phục hồi chức năng tim?'
    ],
    relatedHerbs: ['Hoa tam thất', 'Đan sâm', 'Giảo cổ lam', 'Nấm linh chi đỏ', 'Hoàng kỳ'],
    healthTips: ['Ăn giảm mặn dưới 5g muối/ngày để giảm tải cho tim', 'Tập thể dục aerobic nhẹ nhàng 30 phút mỗi ngày', 'Tránh tuyệt đối khói thuốc lá']
  },
  {
    id: 'circ_arteries',
    code: '04.02_ARTERIES',
    name_vi: '04.02. Hệ thống Động mạch và Động mạch chủ',
    name_latin: 'Arteriae et Aorta systemica',
    name_en: 'Arterial System and Aorta',
    systemId: 'CARDIOVASCULAR',
    gender: 'both',
    category: 'chest',
    hotspot: { top: '26%', left: '50%' },
    definition: 'Mạng lưới các mạch máu đàn hồi có thành dày mang máu giàu oxy và áp lực cao từ tâm thất trái đi nuôi khắp các mô và cơ quan trên toàn cơ thể.',
    location: 'Bắt đầu từ quai động mạch chủ tại lồng ngực, phân nhánh thành động mạch cảnh lên đầu, động mạch dưới đòn ra tay và động mạch chủ bụng xuống chân.',
    illustrationUrl: '/src/assets/images/heart_medical_photo_1791795590665.jpg',
    structures: [
      { name: 'Quai động mạch chủ (Aorta)', detail: 'Mạch máu lớn nhất cơ thể chịu áp lực tâm thu tối đa trực tiếp từ thất trái.' },
      { name: 'Động mạch vành tim', detail: 'Động mạch vành phải và trái xuất phát từ xoang Valsalva nuôi dưỡng chính quả tim.' },
      { name: 'Động mạch cảnh và Động mạch đốt sống', detail: 'Dẫn máu giàu oxy lên nuôi hộp sọ, đại não và tiểu não.' },
      { name: 'Thành động mạch 3 lớp', detail: 'Lớp nội mạc (Endothelium), lớp áo giữa sợi cơ đàn hồi co giãn nhịp nhàng và lớp áo ngoài bảo vệ.' }
    ],
    functions: [
      'Dẫn truyền dòng máu giàu oxy với áp lực cao từ tim tới toàn bộ cơ quan',
      'Co giãn nhịp nhàng (hiệu ứng Windkessel) biến dòng máu ngắt quãng thành dòng chảy liên tục',
      'Điều hòa huyết áp toàn thân thông qua sự co thắt của các tiểu động mạch'
    ],
    commonDiseases: ['Tăng huyết áp nguyên phát', 'Xơ vữa động mạch', 'Hẹp động mạch cảnh', 'Viêm tắc động mạch chi dưới (Buerger)', 'Phình động mạch chủ'],
    criticalDiseases: ['Bóc tách động mạch chủ ngực/bụng', 'Vỡ phình động mạch chủ', 'Tắc động mạch mạc treo ruột cấp tính'],
    commonSymptoms: ['Đau đầu vùng chẩm gáy khi huyết áp tăng vọt', 'Đau cách hồi ở bắp chân khi đi bộ', 'Chi dưới lạnh, mạch mu chân bắt yếu'],
    emergencyWarning: 'Đau nhói xé rách dữ dội sau lưng hoặc giữa ngực lan xuống bụng là dấu hiệu Bóc tách động mạch chủ cực kỳ nguy kịch cần phẫu thuật khẩn cấp!',
    redFlags: ['Cơn tăng huyết áp kịch phát > 180/120 mmHg', 'Đau ngực xé rách lan ra sau lưng', 'Mất mạch đột ngột một bên chi kèm tím tái'],
    aiQuestionSuggestions: [
      'Mảng xơ vữa động mạch hình thành như thế nào và làm sao để ổn định nó?',
      'Huyết áp mục tiêu an toàn cho người cao tuổi là bao nhiêu?',
      'Triệu chứng bóc tách động mạch chủ khác gì nhồi máu cơ tim?'
    ],
    relatedHerbs: ['Giảo cổ lam', 'Hoa hòe (Rutin)', 'Ngưu tất', 'Táo mèo (Sơn tra)'],
    healthTips: ['Kiểm soát huyết áp định kỳ dưới 130/80 mmHg', 'Ăn nhiều thực phẩm giàu kali như chuối, rau xanh', 'Hạn chế mỡ động vật và thực phẩm chiên xào']
  },
  {
    id: 'circ_veins',
    code: '04.03_VEINS',
    name_vi: '04.03. Hệ thống Tĩnh mạch và Tĩnh mạch chủ',
    name_latin: 'Venae et Vena Cava',
    name_en: 'Venous System and Vena Cava',
    systemId: 'CARDIOVASCULAR',
    gender: 'both',
    category: 'limbs',
    hotspot: { top: '64%', left: '46%' },
    definition: 'Mạng lưới các mạch máu thành mỏng mang máu nghèo oxy và chứa chất thải trao đổi chất từ các mô trở về tâm nhĩ phải của tim dưới áp lực thấp.',
    location: 'Phân bố nông dưới da và sâu dọc theo các bó mạch ở toàn bộ thân mình, tứ chi và hệ thống tĩnh mạch cửa gan.',
    illustrationUrl: '/src/assets/images/lower_limb_photo_1791795749506.jpg',
    structures: [
      { name: 'Tĩnh mạch chủ trên và dưới', detail: 'Hai thân tĩnh mạch lớn nhất thu hồi toàn bộ máu từ nửa trên và nửa dưới cơ thể về tâm nhĩ phải.' },
      { name: 'Hệ tĩnh mạch sâu và nông chi dưới', detail: 'Tĩnh mạch hiển lớn, hiển bé và các tĩnh mạch sâu đi kèm động mạch chân.' },
      { name: 'Hệ thống van tĩnh mạch 1 chiều', detail: 'Các nếp gấp nội mạc dạng túi hình chén cho phép máu chảy một chiều về tim chống lại trọng lực.' },
      { name: 'Hệ tuần hoàn tĩnh mạch cửa gan', detail: 'Thu gom toàn bộ máu hấp thu dưỡng chất từ dạ dày ruột đưa qua gan chuyển hóa trước khi về tim.' }
    ],
    functions: [
      'Dẫn lưu máu nghèo oxy và CO2 từ các mô ngoại vi trở lại tim',
      'Đóng vai trò hồ chứa thể tích lớn (chứa 65-70% tổng lượng máu cơ thể)',
      'Tham gia điều hòa thân nhiệt qua mạng lưới tĩnh mạch nông tỏa nhiệt dưới da'
    ],
    commonDiseases: ['Suy giãn tĩnh mạch mạn tính chi dưới', 'Huyết khối tĩnh mạch sâu (DVT)', 'Viêm tắc tĩnh mạch nông', 'Trĩ (giãn tĩnh mạch trực tràng)', 'Tăng áp lực tĩnh mạch cửa'],
    criticalDiseases: ['Thuyên tắc động mạch phổi do huyết khối tĩnh mạch sâu (PE)', 'Huyết khối tĩnh mạch xoang màng cứng', 'Vỡ giãn tĩnh mạch thực quản xuất huyết tiêu hóa'],
    commonSymptoms: ['Nặng chân, tê nhức và mỏi bắp chân về chiều tối', 'Nổi gân xanh ngoằn ngoèo mạng nhện dưới da', 'Phù mu chân, sạm da và loét mắt cá trong'],
    emergencyWarning: 'Đột ngột sưng to đau nhức một bên cẳng chân kèm khó thở đau ngực là cục máu đông tĩnh mạch trôi lên phổi (Thuyên tắc phổi) đe dọa tính mạng!',
    redFlags: ['Khó thở cấp tính sau phẫu thuật hoặc ngồi bất động lâu', 'Một bên chân sưng phù căng bóng đau buốt', 'Nôn ra máu ồ ạt ở bệnh nhân xơ gan'],
    aiQuestionSuggestions: [
      'Cách phân biệt suy giãn tĩnh mạch chân và đau thần kinh tọa?',
      'Bị suy giãn tĩnh mạch chi dưới có nên ngâm chân nước nóng không?',
      'Vớ y khoa chống giãn tĩnh mạch nên mang vào thời điểm nào?'
    ],
    relatedHerbs: ['Hoa hòe (Rutin bền mạch)', 'Rau má', 'Diếp cá', 'Hạt dẻ ngựa (Horse Chestnut)'],
    healthTips: ['Tránh đứng hoặc ngồi một chỗ quá 60 phút', 'Kê cao chân khi nằm nghỉ ngơi', 'Tập nhón gót chân thường xuyên kích hoạt bơm cơ bắp chân']
  },
  {
    id: 'circ_capillaries',
    code: '04.04_CAPILLARIES',
    name_vi: '04.04. Mạng lưới Mao mạch và Vi tuần hoàn',
    name_latin: 'Vasa Capillaria et Microcirculatio',
    name_en: 'Capillaries and Microcirculation',
    systemId: 'CARDIOVASCULAR',
    gender: 'both',
    category: 'limbs',
    hotspot: { top: '42%', left: '26%' },
    definition: 'Hệ thống hàng tỷ vi mạch siêu nhỏ với thành chỉ gồm 1 lớp tế bào nội mô, nơi trực tiếp diễn ra sự khuếch tán oxy, dưỡng chất, nước và chất thải giữa máu và tế bào.',
    location: 'Đan xen dày đặc như tấm lưới trong lòng tất cả các mô sống trong cơ thể.',
    illustrationUrl: '/src/assets/images/upper_limb_photo_1791795731123.jpg',
    structures: [
      { name: 'Mao mạch liên tục (Continuous)', detail: 'Có ở cơ, da, phổi và hệ thần kinh trung ương (tạo hàng rào máu não kiên cố).' },
      { name: 'Mao mạch có cửa sổ (Fenestrated)', detail: 'Thành có các lỗ lọc nhỏ ở thận, tuyến nội tiết và ruột non giúp hấp thu và lọc dịch nhanh.' },
      { name: 'Mao mạch dạng xoang (Sinusoid)', detail: 'Lòng rộng thành gián đoạn ở gan, lách và tủy xương cho phép tế bào máu và protein lớn đi qua.' },
      { name: 'Cơ thắt tiền mao mạch (Precapillary Sphincters)', detail: 'Vòng cơ trơn điều tiết lưu lượng máu vào giường mao mạch theo nhu cầu.' }
    ],
    functions: [
      'Địa điểm trao đổi khí O2 và CO2 giữa hồng cầu và tế bào',
      'Chuyển giao glucose, acid amin, vitamin và kháng thể đến mô',
      'Thu nhận các chất bã chuyển hóa (urê, acid lactic) để chuyển về gan thận đào thải',
      'Duy trì cân bằng dịch kẽ mô qua định luật Starling về áp lực thủy tĩnh và áp lực keo'
    ],
    commonDiseases: ['Viêm mao mạch dị ứng (Henoch-Schönlein)', 'Rối loạn vi tuần hoàn do đái tháo đường', 'Hiện tượng Raynaud (co thắt mạch đầu ngón tay chân do lạnh)', 'Xuất huyết giảm tiểu cầu mao mạch'],
    criticalDiseases: ['Sốc nhiễm khuẩn gây tắc nghẽn vi tuần hoàn lan tỏa', 'Đông máu nội mạch rải rác (DIC)', 'Hội chứng rò rỉ mao mạch hệ thống'],
    commonSymptoms: ['Đầu ngón tay trắng bệch hoặc tím tái khi gặp lạnh', 'Xuất huyết chấm đỏ li ti dưới da không ngứa', 'Vết thương nhỏ ở đầu chi lâu lành'],
    emergencyWarning: 'Các chấm xuất huyết hoại tử lan nhanh dưới da kèm sốt cao rét run và tụt huyết áp là dấu hiệu nhiễm khuẩn huyết tối cấp cần cấp cứu ngay!',
    redFlags: ['Chấm xuất huyết da không biến mất khi căng da', 'Tím tái hoại tử đầu chi đột ngột', 'Tụt huyết áp kéo dài không đáp ứng bù dịch'],
    aiQuestionSuggestions: [
      'Cơ chế trao đổi chất qua màng mao mạch theo định luật Starling hoạt động ra sao?',
      'Bệnh biến chứng mạch máu nhỏ ở người tiểu đường gây nguy hiểm thế nào?',
      'Hiện tượng ngón tay đổi màu trắng xanh khi gặp lạnh (Raynaud) điều trị thế nào?'
    ],
    relatedHerbs: ['Đan sâm', 'Bạch quả (Ginkgo Biloba)', 'Xuyên khung', 'Hồng hoa'],
    healthTips: ['Giữ ấm bàn tay bàn chân khi trời lạnh', 'Bỏ thuốc lá vì nicotine gây co thắt tiểu động mạch cực mạnh', 'Kiểm soát đường huyết chặt chẽ']
  },
  {
    id: 'circ_circulation',
    code: '04.05_CIRCULATION',
    name_vi: '04.05. Vòng Tiểu Tuần Hoàn và Đại Tuần Hoàn',
    name_latin: 'Circulatio sanguinis major et minor',
    name_en: 'Pulmonary and Systemic Circulation',
    systemId: 'CARDIOVASCULAR',
    gender: 'both',
    category: 'chest',
    hotspot: { top: '30%', left: '55%' },
    definition: 'Sự kết hợp đồng bộ khép kín của hai chu trình tuần hoàn: Tiểu tuần hoàn đưa máu nghèo oxy lên phổi tái tạo khí O2 và Đại tuần hoàn phân phối máu giàu oxy đến toàn bộ cơ thể.',
    location: 'Tiểu tuần hoàn kết nối Tim phải với Phổi; Đại tuần hoàn kết nối Tim trái với toàn bộ các cơ quan và đầu mút cơ thể.',
    illustrationUrl: '/src/assets/images/heart_medical_photo_1791795590665.jpg',
    structures: [
      { name: 'Vòng Tiểu tuần hoàn (Tuần hoàn phổi)', detail: 'Tâm thất phải -> Thân động mạch phổi -> Phế nang phổi -> 4 Tĩnh mạch phổi -> Tâm nhĩ trái (huyết áp thấp ~ 15-25 mmHg).' },
      { name: 'Vòng Đại tuần hoàn (Tuần hoàn hệ thống)', detail: 'Tâm thất trái -> Quai động mạch chủ -> Các động mạch cơ quan -> Giường mao mạch -> Tĩnh mạch -> Tâm nhĩ phải (huyết áp cao ~ 120 mmHg).' },
      { name: 'Tuần hoàn vành tim', detail: 'Hệ mạch máu chuyên biệt nuôi dưỡng khối cơ tim hoạt động liên tục.' },
      { name: 'Tuần hoàn thai nhi', detail: 'Hệ thống lỗ bầu dục (Foramen ovale) và ống động mạch (Ductus arteriosus) biến đổi sau sinh.' }
    ],
    functions: [
      'Đảm bảo sự liên tục và ổn định của chu trình cung cấp oxy và đào thải khí độc',
      'Cân bằng thể tích tuần hoàn và áp lực dòng máu giữa hai nửa tim',
      'Vận chuyển nhiệt lượng từ các cơ quan hoạt động mạnh (gan, cơ) phân tán khắp cơ thể'
    ],
    commonDiseases: ['Tăng áp động mạch phổi (PAH)', 'Thông liên nhĩ / Thông liên thất bẩm sinh', 'Còn ống động mạch', 'Tâm phế mạn tính', 'Hội chứng Eisenmenger'],
    criticalDiseases: ['Cơn tăng áp phổi kịch phát gây suy tim phải cấp', 'Thuyên tắc mạch ối', 'Sốc giảm thể tích tuần hoàn'],
    commonSymptoms: ['Khó thở khi leo cầu thang hoặc vận động nhẹ', 'Môi và móng tay tím tái mạn tính', 'Tĩnh mạch cổ nổi to khi ngồi', 'Mệt mỏi suy kiệt kéo dài'],
    emergencyWarning: 'Khó thở cấp tính kèm đau thắt ngực tím tái môi miệng và ngất xỉu là suy tim cấp do biến cố tuần hoàn phổi cần cấp cứu khẩn cấp!',
    redFlags: ['Tím tái môi móng kèm khó thở tiến triển nhanh', 'Phù to toàn thân kèm tĩnh mạch cổ nổi rõ', 'Ngất xỉu gắng sức'],
    aiQuestionSuggestions: [
      'Tại sao huyết áp vòng tiểu tuần hoàn phổi lại thấp hơn nhiều so với đại tuần hoàn?',
      'Bệnh tim bẩm sinh còn ống động mạch hoặc thông liên thất ảnh hưởng tuần hoàn ra sao?',
      'Làm thế nào để phát hiện sớm bệnh tăng áp động mạch phổi?'
    ],
    relatedHerbs: ['Hoa tam thất', 'Đan sâm', 'Bạch truật', 'Ý dĩ'],
    healthTips: ['Khám tầm soát tim mạch định kỳ bằng siêu âm Doppler tim màu', 'Tránh gắng sức quá mức khi có bệnh lý tuần hoàn phổi', 'Tiêm vắc xin phòng ngừa nhiễm khuẩn hô hấp']
  },

  // ==========================================
  // 05. 🫁 HỆ HÔ HẤP (RESPIRATORY - 5 HỆ CON)
  // ==========================================
  {
    id: 'resp_lungs',
    code: '05.01_LUNGS',
    name_vi: '05.01. Hai Lá Phổi và Phế Nang Trao Đổi Khí',
    name_latin: 'Pulmones et Alveoli pulmonis',
    name_en: 'Lungs and Alveoli',
    systemId: 'RESPIRATORY',
    gender: 'both',
    category: 'chest',
    hotspot: { top: '31%', left: '46%' },
    definition: 'Hai lá phổi là cơ quan chính của hệ hô hấp gồm hàng trăm triệu phế nang siêu nhỏ với tổng diện tích tiếp xúc lên tới 100m², nơi diễn ra sự khuếch tán oxy vào máu và giải phóng carbon dioxide ra ngoài.',
    location: 'Nằm trong khoang lồng ngực hai bên trung thất, tựa trên vòm cơ hoành và được khung xương sườn che chở.',
    illustrationUrl: '/src/assets/images/lungs_medical_photo_1791795624984.jpg',
    structures: [
      { name: 'Phổi phải và Phổi trái', detail: 'Phổi phải có 3 thùy (trên, giữa, dưới); Phổi trái có 2 thùy (có khuyết tim để nhường chỗ cho quả tim).' },
      { name: '300 - 500 Triệu Phế nang (Alveoli)', detail: 'Túi khí màng mỏng bao bọc bởi lưới mao mạch dày đặc tạo thành màng hô hấp cực mỏng.' },
      { name: 'Chất hoạt diện Surfactant', detail: 'Dung dịch lipoprotein do tế bào biểu mô phế nang loại II tiết ra giúp giảm sức căng bề mặt, chống xẹp phế nang khi thở ra.' },
      { name: 'Đại thực bào phế nang', detail: 'Đội quân miễn dịch tại chỗ nuốt và tiêu hủy bụi mịn và vi khuẩn xâm nhập.' }
    ],
    functions: [
      'Khuếch tán oxy từ không khí hít vào qua màng phế nang vào máu mao mạch',
      'Đào thải khí thải CO2 từ máu vào phế nang để thở ra ngoài',
      'Tham gia điều hòa độ pH máu thông qua việc đào thải acid bay hơi carbonic'
    ],
    commonDiseases: ['Viêm phổi thùy / Viêm phế quản phổi', 'Bệnh phổi tắc nghẽn mạn tính (COPD)', 'Khí phế thũng', 'Xơ hóa phổi', 'Hen phế quản (Suyễn)', 'Lao phổi'],
    criticalDiseases: ['Hội chứng suy hô hấp cấp tiến triển (ARDS)', 'Xẹp phổi cấp tính diện rộng', 'Áp xe phổi vỡ', 'Ung thư biểu mô phế quản - phổi'],
    commonSymptoms: ['Khó thở khi vận động hoặc khi nằm', 'Ho khan dai dẳng hoặc ho có đờm đục', 'Đau tức ngực khi hít thở sâu', 'Sốt cao rét run kèm thở nhanh'],
    emergencyWarning: 'Khó thở dữ dội, tím tái cánh mũi phập phồng, co kéo cơ cổ và hõm ức, nồng độ SpO2 tụt dưới 92% là suy hô hấp cấp nguy kịch cần thở oxy và gọi 115 ngay!',
    redFlags: ['SpO2 đo đầu ngón tay dưới 92%', 'Thở rít co kéo cơ hô hấp phụ', 'Ho khạc ra máu tươi số lượng nhiều', 'Ý thức lú lẫn do thiếu oxy não'],
    aiQuestionSuggestions: [
      'Chỉ số SpO2 bao nhiêu là bình thường và khi nào cần can thiệp thở oxy?',
      'Cách phân biệt bệnh phổi tắc nghẽn mạn tính (COPD) và Hen phế quản?',
      'Bài tập thở chúm môi và thở cơ hoành giúp phục hồi chức năng phổi ra sao?'
    ],
    relatedHerbs: ['Xuyên tâm liên', 'Bách bộ', 'Cát cánh', 'Tỳ bà diệp', 'Tang bạch bì'],
    healthTips: ['Bỏ hút thuốc lá hoàn toàn và tránh xa khói thuốc thụ động', 'Tập thể dục nhịp điệu và tập hít thở sâu mỗi ngày', 'Tiêm vắc xin phòng cúm và phế cầu hàng năm']
  },
  {
    id: 'resp_upper_tract',
    code: '05.02_UPPER_AIRWAY',
    name_vi: '05.02. Đường Hô Hấp Trên',
    name_latin: 'Tractus respiratorius superior',
    name_en: 'Upper Respiratory Tract',
    systemId: 'RESPIRATORY',
    gender: 'both',
    category: 'head',
    hotspot: { top: '13%', left: '50%' },
    definition: 'Phân hệ dẫn khí cửa ngõ gồm khoang mũi, các xoang cạnh mũi, hầu họng và thanh quản, đảm nhận nhiệm vụ lọc sạch bụi, sưởi ấm, làm ẩm không khí và phát âm.',
    location: 'Nằm ở phần trước mặt và cổ, từ cửa mũi trước đến sụn nhẫn của thanh quản.',
    illustrationUrl: '/src/assets/images/lungs_medical_photo_1791795624984.jpg',
    structures: [
      { name: 'Khoang mũi & Cuốn mũi', detail: 'Hốc mũi có lớp niêm mạc giàu mạch máu và lông mao giúp làm ấm và giữ lại hạt bụi lớn.' },
      { name: '4 Cặp xoang cạnh mũi', detail: 'Xoang hàm trên, xoang trán, xoang sàng và xoang bướm giúp làm nhẹ khối xương sọ và cộng hưởng âm thanh.' },
      { name: 'Hầu họng (Họng mũi, họng miệng, họng thanh quản)', detail: 'Ngã tư đường ăn và đường thở nối thông với vòi nhĩ tai giữa.' },
      { name: 'Thanh quản & Dây thanh âm', detail: 'Hộp sụn (sụn giáp, sụn nhẫn, sụn nắp thanh môn) chứa hai dây thanh rung động tạo tiếng nói.' }
    ],
    functions: [
      'Lọc sạch các hạt bụi, vi khuẩn thô trong không khí nhờ lớp chất nhầy và lông chuyển',
      'Sưởi ấm không khí lên 37°C và làm ẩm đạt độ bão hòa 100% trước khi xuống phổi',
      'Phát âm thanh và điều chỉnh ngữ điệu lời nói',
      'Sụn nắp thanh môn đậy kín đường thở khi nuốt, ngăn thức ăn rơi vào khí quản'
    ],
    commonDiseases: ['Viêm mũi dị ứng', 'Viêm xoang cấp và mạn tính', 'Viêm họng hạt', 'Viêm amidan', 'Viêm thanh quản khàn tiếng', 'Polyp thanh quản'],
    criticalDiseases: ['Phù nề thanh môn cấp do sốc dị ứng (nghẹt thở cấp)', 'Viêm nắp thanh quản cấp (Epiglottitis) đe dọa tắc thở', 'Dị vật đường thở lọt vào thanh quản'],
    commonSymptoms: ['Nghẹt mũi, chảy nước mũi trong hoặc đục', 'Đau nhức vùng mặt tương ứng các xoang', 'Đau rát cổ họng khi nuốt', 'Khàn giọng, mất tiếng hoàn toàn'],
    emergencyWarning: 'Khó thở thì hít vào kèm tiếng thở rít thanh quản (Stridor), nuốt nghẹn và sốt cao ở trẻ nhỏ là Viêm nắp thanh quản cấp cần đi cấp cứu ngay!',
    redFlags: ['Thở rít thì hít vào dữ dội', 'Nuốt nghẹn không uống được ngụm nước nào', 'Chảy máu mũi lượng nhiều không cầm được sau 15 phút ép cánh mũi'],
    aiQuestionSuggestions: [
      'Phân biệt viêm mũi dị ứng thời tiết và viêm xoang do nhiễm trùng?',
      'Tại sao trẻ nhỏ bị sặc dị vật vào thanh quản lại cực kỳ nguy hiểm?',
      'Cách chăm sóc dây thanh âm khi bị khàn giọng kéo dài?'
    ],
    relatedHerbs: ['Tân di hoa', 'Bạch chỉ', 'Kinh giới', 'Kim ngân hoa', 'Xạ can (Rẻ quạt)'],
    healthTips: ['Rửa mũi hằng ngày bằng nước muối sinh lý 0.9%', 'Đeo khẩu trang khi tiếp xúc môi trường khói bụi phấn hoa', 'Giữ ấm cổ họng khi thời tiết chuyển lạnh']
  },
  {
    id: 'resp_trachea',
    code: '05.03_TRACHEA_BRONCHI',
    name_vi: '05.03. Khí Quản và Cây Phế Quản Dẫn Khí',
    name_latin: 'Trachea et Arbor bronchialis',
    name_en: 'Trachea and Bronchial Tree',
    systemId: 'RESPIRATORY',
    gender: 'both',
    category: 'chest',
    hotspot: { top: '23%', left: '50%' },
    definition: 'Đoạn đường dẫn khí trung tâm hình ống được nâng đỡ bởi các vòng sụn hình chữ C, phân nhánh như rễ cây thành phế quản gốc, phế quản phân thùy và các tiểu phế quản.',
    location: 'Nối tiếp từ thanh quản dưới cổ chạy dọc trước thực quản xuống trung thất ngực, chia đôi tại vị trí Carina (ngang đốt sống ngực T4-T5).',
    illustrationUrl: '/src/assets/images/lungs_medical_photo_1791795624984.jpg',
    structures: [
      { name: 'Khí quản (Trachea)', detail: 'Ống sụn dài 10-12cm gồm 16-20 vòng sụn hình chữ C giữ cho lòng khí quản luôn mở thông thoáng.' },
      { name: 'Hai phế quản chính (Phải và Trái)', detail: 'Phế quản phải to hơn, ngắn hơn và dốc hơn phế quản trái (dị vật thường lọt vào phế quản phải).' },
      { name: 'Cây phế quản (Bronchial Tree)', detail: 'Phân nhánh liên tục 23 thế hệ từ phế quản phân thùy đến tiểu phế quản tận và tiểu phế quản hô hấp.' },
      { name: 'Biểu mô trụ giả tầng có lông chuyển', detail: 'Hàng triệu lông chuyển đập nhịp nhàng hướng lên trên đẩy lớp nhầy cuốn bụi ra ngoài hầu họng.' }
    ],
    functions: [
      'Dẫn luồng khí giàu oxy lưu thông tự do từ ngoài vào phế nang và ngược lại',
      'Lọc sạch và tống xuất các dị vật, vi khuẩn thông qua phản xạ ho và cơ chế thang cuốn lông chuyển',
      'Điều hòa lực cản đường thở thông qua sự co giãn của cơ trơn phế quản'
    ],
    commonDiseases: ['Viêm khí phế quản cấp tính', 'Viêm phế quản mạn tính', 'Giãn phế quản', 'Hen phế quản (co thắt cơ trơn phế quản)', 'Dị vật phế quản'],
    criticalDiseases: ['Cơn hen phế quản ác tính co thắt toàn bộ cây thở', 'Xẹp thùy phổi do đờm đặc bít tắc phế quản', 'Hẹp khí quản sau đặt ống nội khí quản'],
    commonSymptoms: ['Ho từng cơn dữ dội rát bỏng sau xương ức', 'Thở khò khè có tiếng rít thì thở ra', 'Khạc đờm nhiều nhầy mủ', 'Cảm giác tức nghẹn ngực'],
    emergencyWarning: 'Khó thở rít dữ dội thì thở ra, nói từng từ ngắt quãng, tím môi và thuốc cắt cơn hen dạng xịt không còn tác dụng là Cơn hen ác tính đe dọa ngừng thở!',
    redFlags: ['Cơn khó thở không đáp ứng với thuốc giãn phế quản', 'Lồng ngực im lặng không nghe thấy rì rào phế nang (Silent chest)', 'Thở nghịch thường bụng - ngực'],
    aiQuestionSuggestions: [
      'Tại sao dị vật đường thở ở trẻ em thường rơi vào phế quản bên phải?',
      'Cơ chế co thắt phế quản trong bệnh hen suyễn hoạt động như thế nào?',
      'Cách sử dụng bình xịt định liều MDI đúng kỹ thuật khi lên cơn khó thở?'
    ],
    relatedHerbs: ['Tía tô (Tô tử)', 'Bách bộ', 'Hạnh nhân', 'Cam thảo', 'La hán quả'],
    healthTips: ['Luôn mang theo bình xịt cắt cơn bên mình nếu có tiền sử hen suyễn', 'Vệ sinh nhà cửa sạch sẽ, tránh nuôi chó mèo nếu có cơ địa dị ứng', 'Uống nhiều nước ấm để làm loãng đờm']
  },
  {
    id: 'resp_pleura',
    code: '05.04_PLEURA',
    name_vi: '05.04. Màng Phổi và Khoang Màng Phổi',
    name_latin: 'Pleura et Cavitas pleuralis',
    name_en: 'Pleura and Pleural Cavity',
    systemId: 'RESPIRATORY',
    gender: 'both',
    category: 'chest',
    hotspot: { top: '33%', left: '54%' },
    definition: 'Màng thanh mạc trơn láng gồm lá tạng dính chặt vào nhu mô phổi và lá thành lót mặt trong lồng ngực, giới hạn nên khoang ảo có áp lực âm tính giúp phổi nở ra dễ dàng.',
    location: 'Bao bọc xung quanh toàn bộ hai lá phổi và lót phía trong khoang lồng ngực.',
    illustrationUrl: '/src/assets/images/lungs_medical_photo_1791795624984.jpg',
    structures: [
      { name: 'Lá tạng màng phổi (Visceral Pleura)', detail: 'Bao phủ mặt ngoài phổi và lách sâu vào các khe gian thùy phổi.' },
      { name: 'Lá thành màng phổi (Parietal Pleura)', detail: 'Lót mặt trong lồng ngực, mặt trên cơ hoành và hai bên trung thất; chứa các đầu mút thần kinh cảm giác đau.' },
      { name: 'Khoang màng phổi (Pleural Cavity)', detail: 'Khoang kín ảo chứa khoảng 10-15ml dịch bôi trơn sinh lý giúp hai lá trượt êm ái lên nhau khi thở.' },
      { name: 'Áp lực âm màng phổi (-5 đến -8 cmH2O)', detail: 'Áp suất chân không giúp hút nở phổi theo chuyển động giãn nở của lồng ngực khi hít vào.' }
    ],
    functions: [
      'Bôi trơn bề mặt giúp phổi co giãn ma sát tối thiểu trong từng nhịp thở',
      'Truyền lực cơ học từ sự giãn nở của lồng ngực sang nhu mô phổi nhờ áp lực âm',
      'Đóng vai trò hàng rào phân cách ngăn chặn nhiễm trùng lây lan giữa các khoang'
    ],
    commonDiseases: ['Tràn dịch màng phổi', 'Viêm màng phổi (Pleuresy)', 'Dày dính màng phổi sau viêm', 'U trung biểu mô màng phổi (Mesothelioma)'],
    criticalDiseases: ['Tràn khí màng phổi áp lực (Tension Pneumothorax)', 'Tràn máu màng phổi lượng nhiều do chấn thương ngực', 'Mủ màng phổi vỡ'],
    commonSymptoms: ['Đau ngực kiểu màng phổi (đau nhói như kim châm tăng vọt khi hít sâu hoặc ho)', 'Khó thở tăng dần khi nằm nghiêng về bên lành', 'Ho khan khi thay đổi tư thế'],
    emergencyWarning: 'Đau nhói ngực đột ngột một bên kèm khó thở dồn dập, tụt huyết áp và tĩnh mạch cổ nổi to là Tràn khí màng phổi áp lực cần chọc kim giải áp cấp cứu 115 ngay!',
    redFlags: ['Tràn khí màng phổi áp lực có tụt huyết áp', 'Khó thở dữ dội sau chấn thương lồng ngực', 'Rì rào phế nang một bên mất hoàn toàn kèm gõ vang trống'],
    aiQuestionSuggestions: [
      'Tại sao đau màng phổi lại đau nhói tăng lên rõ rệt khi hít sâu?',
      'Tràn dịch màng phổi dịch thấm và dịch tiết khác nhau như thế nào?',
      'Phương pháp chọc hút dẫn lưu màng phổi được thực hiện khi nào?'
    ],
    relatedHerbs: ['Ý dĩ', 'Bán chi liên', 'Bạch hoa xà thiệt thảo', 'Tang bạch bì'],
    healthTips: ['Người có thể trạng cao gầy cần tránh các hoạt động gắng sức đột ngột dễ gây vỡ bóng khí màng phổi', 'Điều trị dứt điểm các đợt viêm nhiễm phổi', 'Tránh tiếp xúc bụi amiăng']
  },
  {
    id: 'resp_diaphragm',
    code: '05.05_DIAPHRAGM',
    name_vi: '05.05. Cơ Hoành Hô Hấp và Cử Động Thở',
    name_latin: 'Diaphragma et Motus respiratorius',
    name_en: 'Diaphragm and Respiratory Mechanics',
    systemId: 'RESPIRATORY',
    gender: 'both',
    category: 'chest',
    hotspot: { top: '37%', left: '50%' },
    definition: 'Vòm cơ gân hình cánh quạt lớn nhất ngăn cách giữa khoang ngực và khoang bụng, là động cơ hô hấp chủ lực đảm trách tới 75% công hô hấp lúc nghỉ ngơi.',
    location: 'Bám xung quanh lỗ dưới lồng ngực (xương ức, 6 sụn sườn dưới, đốt sống thắt lưng L1-L3) và hội tụ tại trung tâm gân cơ hoành.',
    illustrationUrl: '/src/assets/images/muscular_photo_1791795784334.jpg',
    structures: [
      { name: 'Vòm hoành phải và Vòm hoành trái', detail: 'Vòm hoành phải nhô cao hơn (ngang sườn 4-5) do nằm ngay phía trên khối gan.' },
      { name: 'Trung tâm gân cơ hoành', detail: 'Phần gân trung tâm màu trắng sáng hình lá chẽ 3 nơi các sợi cơ bám vào.' },
      { name: '3 Lỗ tự nhiên của cơ hoành', detail: 'Lỗ tĩnh mạch chủ (ngực T8), Lỗ thực quản (ngực T10) và Lỗ động mạch chủ (ngực T12).' },
      { name: 'Dây thần kinh hoành (Phrenic Nerve)', detail: 'Xuất phát từ rễ thần kinh cổ C3-C5 điều khiển vận động duy nhất cho cơ hoành.' }
    ],
    functions: [
      'Hạ thấp vòm hoành 1.5 - 7cm khi co, làm tăng thể tích lồng ngực theo chiều đứng để hút không khí vào phổi',
      'Tạo áp lực dương trong ổ bụng hỗ trợ rặn đại tiện, tiểu tiện và sinh con',
      'Ngăn ngừa hiện tượng trào ngược dạ dày thực quản nhờ vòng thắt cơ quanh thực quản'
    ],
    commonDiseases: ['Thoát vị hoành (Dạ dày trượt qua lỗ hoành lên ngực)', 'Nấc cụt kéo dài (co thắt cơ hoành do kích thích dây hoành)', 'Liệt một bên vòm hoành', 'Nhão cơ hoành'],
    criticalDiseases: ['Liệt cơ hoành hai bên gây suy hô hấp cấp (tổn thương tủy cổ cao C3-C5)', 'Vỡ cơ hoành do chấn thương đụng dập ngực - bụng'],
    commonSymptoms: ['Nấc cụt dai dẳng không dứt', 'Ợ nóng rát cổ dữ dội khi nằm cúi người (thoát vị hoành)', 'Khó thở rõ rệt khi nằm ngửa phẳng, dễ thở hơn khi ngồi'],
    emergencyWarning: 'Khó thở nặng sau chấn thương vùng bụng ngực kèm nghe thấy tiếng sôi nhu động ruột trong lồng ngực là Vỡ cơ hoành thoát vị tạng cấp cứu ngoại khoa!',
    redFlags: ['Liệt cơ hoành mất khả năng tự thở sau chấn thương cổ', 'Khó thở kịch phát khi nằm ngửa phẳng (Orthopnea)', 'Đau nhói vùng ngực bụng sau tai nạn giao thông'],
    aiQuestionSuggestions: [
      'Tại sao bài tập thở bụng (thở cơ hoành) lại giúp giảm căng thẳng và tăng dung tích phổi?',
      'Nấc cụt kéo dài nhiều ngày là dấu hiệu của bệnh lý gì?',
      'Thoát vị cơ hoành điều trị bằng thuốc hay cần phẫu thuật?'
    ],
    relatedHerbs: ['Chỉ xác', 'Hậu phác', 'Gừng tươi (Sinh khương chống nấc)', 'Đinh hương'],
    healthTips: ['Tập thở cơ hoành (hít phình bụng, thở thóp bụng) 15 phút mỗi sáng', 'Không nằm ngay sau khi ăn no để tránh đè ép cơ hoành', 'Duy trì cân nặng hợp lý']
  },

  // ==========================================
  // 06. 🥗 HỆ TIÊU HÓA (DIGESTIVE - 6 HỆ CON)
  // ==========================================
  {
    id: 'digest_system',
    code: '06.01_STOMACH',
    name_vi: '06.01. Dạ Dày và Khoang Tiêu Hóa Trung Tâm',
    name_latin: 'Gaster et Cavitas digestoria centralis',
    name_en: 'Stomach and Central Digestive Cavity',
    systemId: 'DIGESTIVE',
    gender: 'both',
    category: 'abdomen',
    hotspot: { top: '40%', left: '52%' },
    definition: 'Cơ quan rỗng phình to nhất của ống tiêu hóa hình chữ J, đóng vai trò nghiền nát cơ học, tiết acid HCl và enzyme pepsin để thủy phân protein trước khi đưa xuống ruột non.',
    location: 'Nằm ở tầng trên mạc treo đại tràng ngang, chiếm vùng thượng vị, hạ sườn trái và một phần rốn.',
    illustrationUrl: '/src/assets/images/digestive_medical_photo_1791795656149.jpg',
    structures: [
      { name: 'Tâm vị và Đáy vị', detail: 'Tâm vị có cơ thắt ngăn trào ngược thức ăn; Đáy vị hình vòm chứa túi hơi dạ dày.' },
      { name: 'Thân vị và Hang vị', detail: 'Thân vị chứa các tuyến tiết acid HCl; Hang vị co bóp nhào trộn và kiểm soát thức ăn.' },
      { name: 'Môn vị và Cơ thắt môn vị', detail: 'Cơ vòng kiểm soát lượng vị trấp thoát từng đợt nhỏ vào tá tràng.' },
      { name: 'Hàng rào chất nhầy bảo vệ niêm mạc', detail: 'Lớp màng nhầy bicarbonate dày chống lại sự ăn mòn của acid dạ dày pH 1.5 - 2.0.' }
    ],
    functions: [
      'Lưu trữ thức ăn tạm thời (dung tích 1.5 - 2.5 lít)',
      'Nhào trộn và nghiền nhuyễn cơ học thức ăn thành dạng vị trấp (Chyme)',
      'Tiết acid dạ dày HCl tiêu diệt vi khuẩn và hoạt hóa enzyme Pepsin tiêu hóa protein',
      'Tiết yếu tố nội tại (Intrinsic Factor) giúp ruột non hấp thu vitamin B12'
    ],
    commonDiseases: ['Viêm dạ dày cấp và mạn tính', 'Loét dạ dày tá tràng', 'Trào ngược dạ dày thực quản (GERD)', 'Nhiễm vi khuẩn Helicobacter pylori (HP)', 'Hẹp môn vị'],
    criticalDiseases: ['Thủng ổ loét dạ dày (Viêm phúc mạc toàn thể)', 'Xuất huyết dạ dày ồ ạt', 'Ung thư dạ dày'],
    commonSymptoms: ['Đau rát bỏng vùng thượng vị khi đói hoặc sau ăn', 'Ợ chua, ợ hơi, đầy trướng khó tiêu', 'Buồn nôn, cảm giác cồn cào ruột gan', 'Chán ăn, sụt cân'],
    emergencyWarning: 'Đau bụng dữ dội như dao đâm đột ngột bụng cứng như gỗ (Thủng dạ dày) hoặc nôn ra máu tươi/phân đen như hắc ín cần gọi 115 cấp cứu lập tức!',
    redFlags: ['Nôn ra máu đỏ tươi hoặc máu cục bầm tím', 'Đi ngoài phân đen hôi tanh như bã cà phê', 'Đau bụng đột ngột dữ dội bụng cứng ngắc'],
    aiQuestionSuggestions: [
      'Vi khuẩn HP dạ dày lây qua đường nào và phác đồ điều trị tiệt trừ ra sao?',
      'Chế độ ăn cho người bị viêm loét dạ dày trào ngược cần kiêng những gì?',
      'Dấu hiệu cảnh báo sớm ung thư dạ dày cần đi nội soi kiểm tra?'
    ],
    relatedHerbs: ['Nghệ vàng (Curcumin)', 'Chè dây', 'Lá khôi tía', 'Bạ chỉ', 'Dạ cẩm'],
    healthTips: ['Ăn đúng giờ, không bỏ bữa và không ăn quá no sát giờ đi ngủ', 'Hạn chế bia rượu, đồ chua cay và cà phê đậm đặc', 'Kiểm tra vi khuẩn HP khi có triệu chứng đau dạ dày']
  },
  {
    id: 'digest_oral',
    code: '06.02_ORAL_CAVITY',
    name_vi: '06.02. Khoang Miệng, Lưỡi và Tuyến Nước Bọt',
    name_latin: 'Cavitas oris, Lingua et Glandulae salivariae',
    name_en: 'Oral Cavity, Tongue and Salivary Glands',
    systemId: 'DIGESTIVE',
    gender: 'both',
    category: 'head',
    hotspot: { top: '14%', left: '50%' },
    definition: 'Cửa ngõ ban đầu của hệ tiêu hóa gồm răng, cung hàm, lưỡi, vòm miệng và 3 cặp tuyến nước bọt, thực hiện việc tiếp nhận thức ăn, nghiền xé cơ học và khởi đầu tiêu hóa tinh bột.',
    location: 'Nằm ở phần dưới của khối xương mặt, dưới hốc mũi và trên vùng cổ.',
    illustrationUrl: '/src/assets/images/digestive_medical_photo_1791795656149.jpg',
    structures: [
      { name: '32 Chiếc răng vĩnh viễn', detail: '8 răng cửa cắn, 4 răng nanh xé, 8 răng tiền hàm và 12 răng hàm lớn nghiền nát thức ăn.' },
      { name: 'Lưỡi (Lingua)', detail: 'Khối cơ vân linh hoạt nhào trộn thức ăn, hỗ trợ phát âm và chứa các nụ vị giác.' },
      { name: '3 Cặp tuyến nước bọt chính', detail: 'Tuyến mang tai, tuyến dưới hàm và tuyến dưới lưỡi sản xuất 1 - 1.5 lít nước bọt mỗi ngày.' },
      { name: 'Enzyme Amylase nước bọt (Ptyalin)', detail: 'Thủy phân tinh bột chín thành đường đôi maltose ngay trong khoang miệng.' }
    ],
    functions: [
      'Nghiền nát cơ học và làm mềm thức ăn thành viên nuốt thuận tiện',
      'Khởi phát quá trình tiêu hóa hóa học tinh bột nhờ men Amylase',
      'Sát khuẩn bảo vệ nhờ enzyme Lysozyme và kháng thể IgA trong nước bọt',
      'Cảm nhận 5 vị cơ bản và kích thích phản xạ tiết dịch vị dạ dày'
    ],
    commonDiseases: ['Sâu răng', 'Viêm nướu răng và viêm nha chu', 'Nhiệt miệng (Loét aphthous miệng)', 'Viêm tuyến nước bọt mang tai (Quai bị)', 'Khô miệng (Hội chứng Sjögren)'],
    criticalDiseases: ['Nhiễm trùng lan tỏa sàn miệng (Viêm tấy Ludwig)', 'Ung thư khoang miệng và ung thư lưỡi', 'Áp xe quanh cuống răng nhiễm khuẩn huyết'],
    commonSymptoms: ['Đau nhức răng ê buốt khi ăn nóng lạnh', 'Chảy máu chân răng khi đánh răng', 'Miệng hôi, vết loét niêm mạc đau xót', 'Sưng đau góc hàm một bên'],
    emergencyWarning: 'Sưng to cứng vùng dưới cằm góc hàm lan nhanh xuống cổ kèm khó thở khó nuốt là Viêm tấy Ludwig chèn ép đường thở cấp cứu khẩn cấp!',
    redFlags: ['Sưng to vùng cổ khó thở nuốt vướng', 'Vết loét lưỡi miệng lâu lành trên 3 tuần không đau', 'Khối u cục cứng chắc ở vùng sàn miệng'],
    aiQuestionSuggestions: [
      'Nguyên nhân gây nhiệt miệng tái đi tái lại và cách điều trị nhanh khỏi?',
      'Viêm nha chu chảy máu chân răng có làm rụng răng hàng loạt không?',
      'Tầm soát ung thư khoang miệng qua các vết loét bất thường như thế nào?'
    ],
    relatedHerbs: ['Lá trầu không', 'Trà xanh', 'Vỏ cau', 'Hoàng liên', 'Đinh hương'],
    healthTips: ['Đánh răng ít nhất 2 lần/ngày và dùng chỉ nha khoa', 'Khám nha khoa và lấy cao răng định kỳ 6 tháng/lần', 'Hạn chế đồ ăn ngọt có đường trước khi ngủ']
  },
  {
    id: 'digest_esophagus',
    code: '06.03_ESOPHAGUS',
    name_vi: '06.03. Thực Quản Dẫn Thức Ăn',
    name_latin: 'Esophagus',
    name_en: 'Esophagus',
    systemId: 'DIGESTIVE',
    gender: 'both',
    category: 'chest',
    hotspot: { top: '24%', left: '50%' },
    definition: 'Ống cơ trơn dài khoảng 25cm nối liền từ họng qua lồng ngực xuống dạ dày, thực hiện các đợt sóng nhu động co bóp chủ động đẩy thức ăn và chất lỏng xuống dạ dày.',
    location: 'Bắt đầu từ sụn nhẫn (đốt sống cổ C6), chạy dọc sau khí quản, qua trung thất sau và chui qua lỗ cơ hoành vào dạ dày.',
    illustrationUrl: '/src/assets/images/digestive_medical_photo_1791795656149.jpg',
    structures: [
      { name: 'Cơ thắt thực quản trên (UES)', detail: 'Bó cơ vòng vùng hầu họng mở ra khi nuốt và đóng lại ngăn không khí vào đường tiêu hóa.' },
      { name: 'Thân thực quản', detail: 'Cấu tạo cơ vân ở 1/3 trên và chuyển dần sang cơ trơn ở 2/3 dưới với lớp niêm mạc biểu mô tầng dày dặn.' },
      { name: 'Cơ thắt thực quản dưới (LES)', detail: 'Vòng cơ van sinh học tại tâm vị đóng vai trò lá chắn then chốt chống trào ngược acid dịch vị.' },
      { name: '3 Đoạn hẹp sinh lý của thực quản', detail: 'Hẹp sụn nhẫn, hẹp quai động mạch chủ đè vào và hẹp khi chui qua lỗ cơ hoành.' }
    ],
    functions: [
      'Vận chuyển thức ăn và nước uống từ miệng vào dạ dày nhờ sóng nhu động nhịp nhàng (mất 4-8 giây cho thức ăn đặc)',
      'Tiết chất nhầy bôi trơn thành ống giúp viên thức ăn di chuyển trơn tru',
      'Đóng kín van cơ thắt dưới ngăn chặn dòng acid và enzyme dịch vị trào ngược lên ngực'
    ],
    commonDiseases: ['Viêm thực quản trào ngược', 'Bệnh Barrett thực quản', 'Co thắt tâm vị (Achalasia)', 'Rách niêm mạc thực quản do nôn (Hội chứng Mallory-Weiss)', 'Dị vật thực quản'],
    criticalDiseases: ['Vỡ thực quản tự phát (Hội chứng Boerhaave)', 'Giãn vỡ tĩnh mạch thực quản ở bệnh nhân xơ gan', 'Ung thư thực quản'],
    commonSymptoms: ['Cảm giác nóng rát cồn cào sau xương ức (Ợ nóng / Heartburn)', 'Nuốt nghẹn, nuốt đau hoặc thức ăn dừng lại ở giữa ngực', 'Cảm giác vướng đờm cổ họng mạn tính'],
    emergencyWarning: 'Nôn dữ dội sau đó nôn ra máu tươi ồ ạt kèm tụt huyết áp là Vỡ giãn tĩnh mạch thực quản cần hồi sức truyền máu và nội soi cầm máu 115 khẩn cấp!',
    redFlags: ['Nuốt nghẹn tăng dần từ thức ăn đặc đến nước lỏng', 'Nôn ra máu tươi ồ ạt', 'Đau ngực dữ dội kèm tràn khí dưới da vùng cổ sau nôn'],
    aiQuestionSuggestions: [
      'Bệnh Barrett thực quản là gì và có nguy cơ tiến triển thành ung thư không?',
      'Trào ngược dạ dày thực quản độ A, B, C khác nhau thế nào?',
      'Tại sao không nên nằm ngửa ngay sau khi ăn no đối với người đau thực quản?'
    ],
    relatedHerbs: ['Lá khôi', 'Nghệ vàng', 'Chè dây', 'Chỉ xác', 'Bán hạ chế'],
    healthTips: ['Không ăn no sát giờ ngủ, nằm gối cao đầu chống trào ngược', 'Tránh đồ uống có gas, socola và bạc hà làm giãn cơ thắt thực quản dưới']
  },
  {
    id: 'digest_liver_gall',
    code: '06.04_LIVER_GALL',
    name_vi: '06.04. Gan, Túi Mật và Đường Dẫn Mật',
    name_latin: 'Hepar, Vesica biliaris et Ductus biliares',
    name_en: 'Liver, Gallbladder and Biliary Tract',
    systemId: 'DIGESTIVE',
    gender: 'both',
    category: 'abdomen',
    hotspot: { top: '42%', left: '44%' },
    definition: 'Gan là cơ quan nội tạng lớn nhất và "nhà máy sinh hóa" kỳ diệu của cơ thể, kết hợp cùng túi mật sản xuất, cô đặc và bài tiết dịch mật phục vụ quá trình tiêu hóa chất béo.',
    location: 'Chiếm trọn vùng hạ sườn phải và lan sang thượng vị dưới vòm hoành phải.',
    illustrationUrl: '/src/assets/images/digestive_medical_photo_1791795656149.jpg',
    structures: [
      { name: '4 Thùy gan (Phải, Trái, Vuông, Đuôi)', detail: 'Được chia thành 8 hạ phân thùy theo giải phẫu Couinaud dựa trên mạng phân nhánh mạch máu.' },
      { name: 'Tiểu thùy gan & Tế bào gan (Hepatocytes)', detail: 'Hàng tỷ tế bào gan sắp xếp dạng nan hoa quanh tĩnh mạch trung tâm tiểu thùy.' },
      { name: 'Túi mật (Gallbladder)', detail: 'Túi hình quả lê chứa khoảng 30-50ml dịch mật được cô đặc gấp 10 lần.' },
      { name: 'Đường mật (Ống gan chung, Ống mật chủ, Cơ vòng Oddi)', detail: 'Dẫn dịch mật từ gan đổ vào đoạn D2 tá tràng khi có thức ăn chứa chất béo.' }
    ],
    functions: [
      'Sản xuất 800 - 1000ml dịch mật mỗi ngày nhũ tương hóa mỡ để hấp thu',
      'Thanh lọc và chuyển hóa độc chất, thuốc, rượu và đào thải bilirubin',
      'Tổng hợp protein huyết tương quan trọng (Albumin, các yếu tố đông máu fibrinogen, prothrombin)',
      'Dự trữ glycogen điều hòa đường huyết và dự trữ vitamin A, D, B12, sắt'
    ],
    commonDiseases: ['Gan nhiễm mỡ (NAFLD)', 'Viêm gan virus B, C', 'Sỏi túi mật / Sỏi ống mật chủ', 'Viêm túi mật cấp tính', 'Xơ gan mạn tính'],
    criticalDiseases: ['Ung thư biểu mô tế bào gan (HCC)', 'Suy gan cấp tính tối cấp', 'Sốc nhiễm trùng đường mật do sỏi kẹt'],
    commonSymptoms: ['Vàng da, vàng củng mạc mắt', 'Nước tiểu sậm màu như nước vối, phân bạc màu', 'Đau tức âm ỉ vùng hạ sườn phải', 'Đầy bụng sợ mỡ, mệt mỏi chán ăn'],
    emergencyWarning: 'Sốt cao rét run, vàng da đậm và đau quặn dữ dội hạ sườn phải (Tam chứng Charcot) là Viêm đường mật cấp do sỏi cần cấp cứu lấy sỏi khẩn!',
    redFlags: ['Vàng da sậm kèm sốt cao rét run', 'Hôn mê lơ mơ lẫn lộn (Bệnh não gan)', 'Bụng chướng căng to dịch cổ trướng'],
    aiQuestionSuggestions: [
      'Viêm gan B mạn tính khi nào cần uống thuốc kháng virus suốt đời?',
      'Sỏi túi mật không có triệu chứng có cần phẫu thuật cắt túi mật không?',
      'Các chỉ số men gan AST, ALT, GGT tăng cao cảnh báo điều gì?'
    ],
    relatedHerbs: ['Diệp hạ châu (Chó đẻ)', 'Atiso', 'Cà gai leo', 'Nhân trần', 'Kế sữa (Silymarin)'],
    healthTips: ['Tiêm vắc xin phòng viêm gan B', 'Kiêng tuyệt đối rượu bia khi đã có bệnh lý về gan', 'Ăn uống vệ sinh phòng ngừa sán lá gan']
  },
  {
    id: 'digest_pancreas',
    code: '06.05_PANCREAS',
    name_vi: '06.05. Tuyến Tụy Ngoại Tiết và Tá Tràng',
    name_latin: 'Pancreas exocrinum et Duodenum',
    name_en: 'Exocrine Pancreas and Duodenum',
    systemId: 'DIGESTIVE',
    gender: 'both',
    category: 'abdomen',
    hotspot: { top: '44%', left: '50%' },
    definition: 'Tuyến tiêu hóa kép vừa tiết dịch tụy chứa các enzyme tiêu hóa mạnh mẽ nhất cơ thể vào tá tràng, vừa đóng vai trò nội tiết sản xuất hormone kiểm soát chuyển hóa năng lượng.',
    location: 'Nằm vắt ngang sau phúc mạc thành bụng sau, đầu tụy được khung tá tràng ôm trọn, đuôi tụy kéo dài sang chạm vào cuống lách.',
    illustrationUrl: '/src/assets/images/digestive_medical_photo_1791795656149.jpg',
    structures: [
      { name: 'Đầu tụy, Thân tụy và Đuôi tụy', detail: 'Đầu tụy nằm trong vòng chữ C tá tràng; Thân tụy vắt qua cột sống và động mạch chủ.' },
      { name: 'Ống tụy chính (Wirsung) & Ống tụy phụ (Santorini)', detail: 'Ống dẫn gom dịch tụy hợp lưu cùng ống mật chủ đổ vào bóng Vater tá tràng.' },
      { name: 'Nang tuyến tụy ngoại tiết (Acinar Cells)', detail: 'Chiếm 98% khối lượng tụy sản xuất enzyme Amylase, Lipase, Trypsinogen dạng bất hoạt.' },
      { name: 'Đoạn tá tràng (Duodenum dài 25cm)', detail: 'Đoạn đầu ruột non nơi hội tụ của dịch vị dạ dày, dịch mật và dịch tụy.' }
    ],
    functions: [
      'Tiết enzyme Lipase phân cắt 100% chất béo triglyceride thành acid béo tự do',
      'Tiết men Trypsin, Chymotrypsin tiêu hóa chuỗi đạm polypeptid',
      'Tiết lượng lớn ion Bicarbonate kiềm hóa nhanh chóng dịch vị acid bảo vệ niêm mạc ruột non',
      'Tạo môi trường pH kiềm tối ưu cho các enzyme tiêu hóa hoạt động'
    ],
    commonDiseases: ['Viêm tụy cấp tính do rượu hoặc sỏi mật', 'Viêm tụy mạn tính gây tiêu chảy mỡ', 'Nang giả tụy', 'Loét hành tá tràng'],
    criticalDiseases: ['Viêm tụy cấp thể hoại tử xuất huyết nặng', 'Ung thư đầu tụy gây tắc mật tiến triển', 'Sốc nhiễm độc tụy'],
    commonSymptoms: ['Đau bụng thượng vị dữ dội xuyên ra sau lưng sau bữa ăn thịnh soạn nhiều rượu mỡ', 'Nôn mửa liên tục nhưng nôn xong không đỡ đau', 'Đi ngoài phân sống nhiều váng mỡ nổi lềnh bềnh'],
    emergencyWarning: 'Đau quặn bụng dữ dội xuyên thẳng ra sau lưng kèm bụng trướng cứng sau bữa tiệc nhậu nhiều rượu thịt là Viêm tụy cấp cần nhập viện cấp cứu ngay!',
    redFlags: ['Cơn đau bụng xuyên lưng dữ dội không đáp ứng thuốc giảm đau', 'Vết bầm tím quanh rốn (Dấu hiệu Cullen) hoặc vùng hông lưng (Grey Turner)', 'Tụt huyết áp trụy mạch sau viêm tụy'],
    aiQuestionSuggestions: [
      'Tại sao uống nhiều rượu bia và sỏi mật lại là hai nguyên nhân hàng đầu gây viêm tụy cấp?',
      'Chỉ số men tụy Amylase và Lipase trong máu bao nhiêu là chẩn đoán viêm tụy?',
      'Ung thư đầu tụy có những dấu hiệu nhận biết sớm nào?'
    ],
    relatedHerbs: ['Nghệ vàng', 'Bồ công anh', 'Kim tiền thảo', 'Trần bì'],
    healthTips: ['Tuyệt đối không uống rượu bia say sưa ăn nhiều dầu mỡ', 'Điều trị sớm sỏi mật để tránh sỏi rơi kẹt vào bóng tụy', 'Kiểm soát mỡ máu triglyceride']
  },
  {
    id: 'digest_intestines',
    code: '06.06_INTESTINES',
    name_vi: '06.06. Ruột Non và Ruột Già, Trực Tràng',
    name_latin: 'Intestinum tenue et Intestinum crassum',
    name_en: 'Small and Large Intestine, Rectum',
    systemId: 'DIGESTIVE',
    gender: 'both',
    category: 'abdomen',
    hotspot: { top: '50%', left: '50%' },
    definition: 'Đoạn ống tiêu hóa dài nhất (ruột non ~6m và ruột già ~1.5m), nơi hoàn tất quá trình hấp thu 95% chất dinh dưỡng, tái hấp thu nước, lên men vi sinh và tạo khuôn phân đào thải.',
    location: 'Chiếm toàn bộ khoang giữa và dưới ổ bụng cũng như hố chậu.',
    illustrationUrl: '/src/assets/images/digestive_medical_photo_1791795656149.jpg',
    structures: [
      { name: 'Hỗng tràng và Hồi tràng (Ruột non)', detail: 'Bề mặt phủ đầy vi nhung mao (Villi) làm tăng diện tích tiếp xúc lên 250m² hấp thu dưỡng chất.' },
      { name: 'Manh tràng và Ruột thừa (Appendix)', detail: 'Nằm ở hố chậu phải; ruột thừa dài 6-8cm chứa nhiều mô lympho miễn dịch đường ruột.' },
      { name: 'Đại tràng (Lên, Ngang, Xuống, Sigma)', detail: 'Khung ruột già hình chữ U ngược hấp thu nước, muối khoáng và chứa hệ vi sinh đường ruột khổng lồ.' },
      { name: 'Trực tràng và Ống hậu môn', detail: 'Đoạn cuối lưu trữ phân và cơ thắt hậu môn điều khiển quá trình đại tiện chủ động.' }
    ],
    functions: [
      'Hấp thu triệt để acid amin, đường đơn, acid béo, vitamin và khoáng chất vào máu và bạch huyết',
      'Tái hấp thu 8-9 lít nước mỗi ngày giúp phân đóng khuôn chắc chắn',
      'Hệ vi sinh vật đường ruột (Microbiome) tổng hợp vitamin K, vitamin nhóm B và ức chế mầm bệnh',
      'Đào thải các chất cặn bã sinh học ra ngoài qua phân'
    ],
    commonDiseases: ['Viêm ruột thừa cấp', 'Hội chứng ruột kích thích (IBS)', 'Viêm loét đại trực tràng chảy máu (UC)', 'Bệnh Crohn', 'Táo bón mạn tính / Tiêu chảy cấp', 'Polyp đại tràng'],
    criticalDiseases: ['Thủng ruột thừa gây viêm phúc mạc ruột', 'Tắc ruột cơ học do xoắn ruột hoặc dính ruột', 'Ung thư đại trực tràng'],
    commonSymptoms: ['Đau âm ỉ quanh rốn sau chuyển xuống khu trú hố chậu phải (viêm ruột thừa)', 'Rối loạn phân (lúc táo lúc lỏng, phân có nhầy máu)', 'Đầy bụng chướng hơi sau khi ăn', 'Mót rặn đại tiện'],
    emergencyWarning: 'Đau dữ dội hố chậu phải kèm sốt và nôn là Viêm ruột thừa cấp cần phẫu thuật cắt bỏ khẩn trong 24h tránh vỡ mủ nguy hiểm tính mạng!',
    redFlags: ['Đau khu trú điểm McBurney hố chậu phải tăng dần', 'Bí trung đại tiện kèm nôn mửa bụng chướng căng (Tắc ruột)', 'Đi ngoài phân lẫn máu tươi hoặc máu sẫm màu liên tục'],
    aiQuestionSuggestions: [
      'Cách phân biệt đau bụng do hội chứng ruột kích thích và viêm ruột thừa?',
      'Tại sao người trên 45 tuổi nên đi nội soi đại tràng tầm soát polyp và ung thư?',
      'Hệ vi sinh đường ruột (Probiotics) có vai trò thế nào với hệ miễn dịch?'
    ],
    relatedHerbs: ['Mơ lông', 'Hoàng đằng', 'Bạch truật', 'Chích thảo', 'Hạt muồng (Thảo quyết minh)'],
    healthTips: ['Ăn đủ 25-30g chất xơ mỗi ngày từ rau xanh, trái cây', 'Uống đủ nước và tạo thói quen đi đại tiện vào một khung giờ cố định', 'Nội soi tầm soát đại tràng định kỳ']
  },

  // ==========================================
  // 07. 💧 HỆ TIẾT NIỆU (URINARY - 4 HỆ CON)
  // ==========================================
  {
    id: 'urin_kidneys',
    code: '07.01_KIDNEYS',
    name_vi: '07.01. Hai Quả Thận và Đơn Vị Lọc Nephron',
    name_latin: 'Renes et Nephron',
    name_en: 'Kidneys and Nephrons',
    systemId: 'URINARY',
    gender: 'both',
    category: 'abdomen',
    hotspot: { top: '44%', left: '44%' },
    definition: 'Hai quả thận hình hạt đậu là nhà máy xử lý chất thải tinh vi của cơ thể, mỗi quả chứa khoảng 1 triệu đơn vị lọc Nephron lọc sạch 180 lít huyết tương mỗi ngày để tạo ra 1.5 lít nước tiểu.',
    location: 'Nằm sau phúc mạc hai bên cột sống thắt lưng (ngang đốt sống T12 - L3), thận phải hơi thấp hơn thận trái do cấn gan.',
    illustrationUrl: '/src/assets/images/kidneys_medical_photo_1791795639254.jpg',
    structures: [
      { name: 'Vỏ thận và Tủy thận', detail: 'Vỏ thận chứa cầu thận và ống lượn; Tủy thận chứa các tháp Malpighi và quai Henle cô đặc nước tiểu.' },
      { name: '1 Triệu Đơn vị Nephron', detail: 'Cầu thận lọc máu qua màng lọc mao mạch và hệ thống ống thận (ống lượn gần, quai Henle, ống lượn xa).' },
      { name: 'Đài bể thận (Renal Pelvis)', detail: 'Hệ thống phễu thu gom toàn bộ nước tiểu từ các tháp thận đổ vào niệu quản.' },
      { name: 'Bộ máy cạnh cầu thận (JGA)', detail: 'Tiết enzyme Renin điều hòa huyết áp và Erythropoietin kích thích tủy xương tạo hồng cầu.' }
    ],
    functions: [
      'Lọc máu liên tục đào thải urê, creatinin, acid uric và độc chất thuốc',
      'Duy trì cân bằng nước, nồng độ điện giải (Natri, Kali, Canxi, Phospho)',
      'Điều hòa độ pH máu thăng bằng toan kiềm',
      'Tiết hormone Renin kiểm soát huyết áp và Erythropoietin tạo hồng cầu'
    ],
    commonDiseases: ['Sỏi thận (Sỏi san hô, sỏi đài bể thận)', 'Viêm cầu thận cấp và mạn tính', 'Hội chứng thận hư', 'Nang thận đơn độc / Thận đa nang', 'Nhiễm trùng thận (Viêm đài bể thận)'],
    criticalDiseases: ['Suy thận cấp tính vô niệu', 'Suy thận mạn tính giai đoạn cuối (ESRD phải chạy thận nhân tạo)', 'Ung thư tế bào thận (RCC)'],
    commonSymptoms: ['Đau mỏi ê ẩm hoặc quặn thắt vùng hông lưng', 'Phù mặt và mi mắt vào buổi sáng, phù hai chân', 'Tiểu bọt lâu tan (protein niệu)', 'Nước tiểu màu đỏ hoặc sậm màu'],
    emergencyWarning: 'Vô niệu hoàn toàn suốt 24 giờ kèm phù to, khó thở hoặc cơn đau quặn thận dữ dội quằn quại là Cấp cứu thận khẩn cấp!',
    redFlags: ['Không tiểu được giọt nào suốt 24h', 'Tiểu ra máu tươi toàn bãi kèm cục máu đông', 'Phù toàn thân khó thở do ứ dịch màng phổi'],
    aiQuestionSuggestions: [
      'Chỉ số xét nghiệm Creatinin máu và mức lọc cầu thận eGFR phản ánh chức năng thận thế nào?',
      'Cách phòng ngừa tái phát sỏi thận bằng chế độ ăn uống và nước khoáng?',
      'Người bị suy thận giai đoạn đầu cần ăn uống kiêng khem những gì?'
    ],
    relatedHerbs: ['Kim tiền thảo', 'Râu ngô', 'Bông mã đề', 'Cỏ tranh', 'Cốt toái bổ'],
    healthTips: ['Uống đủ 2 - 2.5 lít nước mỗi ngày để rửa trôi đài bể thận', 'Không ăn quá mặn và hạn chế lạm dụng thuốc giảm đau NSAID', 'Kiểm tra nước tiểu và Creatinin định kỳ']
  },
  {
    id: 'urin_ureters',
    code: '07.02_URETERS',
    name_vi: '07.02. Hai Niệu Quản (Ống Dẫn Nước Tiểu)',
    name_latin: 'Ureteres',
    name_en: 'Ureters',
    systemId: 'URINARY',
    gender: 'both',
    category: 'abdomen',
    hotspot: { top: '49%', left: '48%' },
    definition: 'Hai ống cơ trơn dài khoảng 25-30cm dẫn nước tiểu liên tục từ bể thận xuống bàng quang nhờ các làn sóng nhu động co bóp chủ động nhịp nhàng 2-6 lần mỗi phút.',
    location: 'Chạy dọc sau phúc mạc hai bên cột sống thắt lưng, bắt chéo qua các mạch máu chậu để đi vào đáy bàng quang.',
    illustrationUrl: '/src/assets/images/kidneys_medical_photo_1791795639254.jpg',
    structures: [
      { name: 'Đoạn bụng và Đoạn chậu', detail: 'Đoạn bụng dài khoảng 12-14cm đi trước cơ thắt lưng chậu; Đoạn chậu chạy áp sát thành chậu hông bé.' },
      { name: '3 Điểm hẹp sinh lý của niệu quản', detail: 'Khúc nối bể thận - niệu quản (2mm), chỗ bắt chéo bó mạch chậu (4mm) và đoạn chui qua thành bàng quang (1-2mm).' },
      { name: 'Lớp cơ trơn nhu động', detail: 'Gồm các thớ cơ dọc và cơ vòng co bóp nhịp nhàng tạo lực tống nước tiểu xuống bàng quang.' },
      { name: 'Van niệu quản - bàng quang', detail: 'Đoạn niệu quản chạy chếch trong thành bàng quang ép dẹp lại khi bàng quang đầy ngăn nước tiểu trào ngược lên thận.' }
    ],
    functions: [
      'Vận chuyển nước tiểu một chiều từ bể thận xuống bàng quang',
      'Lực co bóp nhu động thắng được áp lực nước tiểu trong bàng quang lúc đầy',
      'Ngăn chặn hoàn toàn hiện tượng trào ngược nước tiểu bảo vệ thận khỏi nhiễm trùng ngược dòng'
    ],
    commonDiseases: ['Sỏi niệu quản (nguyên nhân hàng đầu gây cơn đau quặn thận)', 'Hẹp khúc nối bể thận niệu quản bẩm sinh', 'Trào ngược bàng quang - niệu quản (VUR)', 'Viêm niệu quản'],
    criticalDiseases: ['Thận ứ nước ứ mủ cấp do sỏi niệu quản kẹt tắc hoàn toàn', 'Đứt hoặc rách niệu quản do chấn thương/phẫu thuật', 'Vô niệu do sỏi niệu quản hai bên'],
    commonSymptoms: ['Cơn đau quặn thận dữ dội xuất phát từ thắt lưng lan dọc xuống bẹn và cơ quan sinh dục', 'Tiểu buốt, tiểu rắt, tiểu ngắt quãng', 'Buồn nôn và nôn ói do kích thích đám rối tạng'],
    emergencyWarning: 'Cơn đau quặn thắt lưng lan xuống bẹn dữ dội lăn lộn không tư thế giảm đau kèm sốt cao rét run là Nhiễm trùng tắc nghẽn niệu quản cấp cứu ngoại khoa!',
    redFlags: ['Cơn đau quặn dữ dội kèm sốt cao rét run', 'Thận ứ nước độ 3-4 đe dọa teo nhu mô thận', 'Bí tiểu hoặc tiểu ra máu đỏ tươi liên tục'],
    aiQuestionSuggestions: [
      'Sỏi niệu quản kích thước bao nhiêu thì có thể tự trôi và khi nào phải tán sỏi?',
      'Phương pháp tán sỏi niệu quản nội soi ngược dòng bằng laser có ưu điểm gì?',
      'Tại sao sỏi niệu quản kẹt lại gây ra cơn đau quặn thận kinh hoàng?'
    ],
    relatedHerbs: ['Kim tiền thảo', 'Râu mèo', 'Tỳ giải', 'Xa tiền tử (Hạt mã đề)'],
    healthTips: ['Uống nhiều nước chia đều trong ngày', 'Khi có cơn đau quặn thắt lưng lan xuống bộ phận sinh dục cần đi siêu âm ngay', 'Tránh nhịn tiểu']
  },
  {
    id: 'urin_bladder',
    code: '07.03_BLADDER',
    name_vi: '07.03. Bàng Quang (Bọng Đái)',
    name_latin: 'Vesica urinaria',
    name_en: 'Urinary Bladder',
    systemId: 'URINARY',
    gender: 'both',
    category: 'pelvis',
    hotspot: { top: '54%', left: '50%' },
    definition: 'Túi cơ rỗng có tính đàn hồi cao nằm trong hố chậu bé, có khả năng giãn nở chứa đựng từ 300 - 500ml nước tiểu và co bóp mạnh mẽ tống xuất nước tiểu ra ngoài theo ý muốn.',
    location: 'Nằm trong hố chậu bé dưới phúc mạc, phía sau xương mu; ở nam nằm trước trực tràng, ở nữ nằm trước tử cung và âm đạo.',
    illustrationUrl: '/src/assets/images/kidneys_medical_photo_1791795639254.jpg',
    structures: [
      { name: 'Đỉnh, Thân và Đáy bàng quang', detail: 'Đỉnh hướng về phía trước trên xương mu; Thân bàng quang phình rộng khi đầy nước tiểu.' },
      { name: 'Vùng tam giác bàng quang (Trigone)', detail: 'Vùng niêm mạc nhẵn giới hạn bởi 2 lỗ niệu quản và lỗ niệu đạo trong, rất nhạy cảm với kích thích.' },
      { name: 'Cơ bàng quang (Cơ Detrusor)', detail: 'Mạng lưới 3 lớp cơ trơn đan chéo dày đặc co bóp đồng bộ khi đi tiểu.' },
      { name: 'Thụ thể cảm giác căng giãn thành', detail: 'Gửi tín hiệu thần kinh lên tủy sống và vỏ não khi lượng nước tiểu đạt 150-250ml tạo cảm giác buồn tiểu.' }
    ],
    functions: [
      'Lưu trữ nước tiểu an toàn dưới áp lực thấp không gây hại cho thận',
      'Báo hiệu cảm giác buồn tiểu khi bàng quang đạt thể tích nhất định',
      'Co bóp cơ Detrusor đồng bộ kết hợp mở cơ vòng để tống sạch nước tiểu khi đi tiểu'
    ],
    commonDiseases: ['Viêm bàng quang cấp (Nhiễm trùng đường tiểu dưới)', 'Bàng quang tăng hoạt (OAB - buồn tiểu gấp liên tục)', 'Sỏi bàng quang', 'Bàng quang thần kinh do tổn thương tủy sống'],
    criticalDiseases: ['Vỡ bàng quang do chấn thương vỡ khung chậu', 'Ung thư biểu mô đường niệu bàng quang', 'Bí tiểu cấp bàng quang căng trướng đe dọa vỡ'],
    commonSymptoms: ['Tiểu buốt rát như châm chích, tiểu rắt nhiều lần', 'Tiểu gấp không nhịn được', 'Nước tiểu đục có mùi hôi hoặc có vệt máu', 'Đau tức nặng vùng hạ vị trên xương mu'],
    emergencyWarning: 'Bí tiểu hoàn toàn bàng quang căng phồng như quả bóng trên xương mu (Cầu bàng quang) đau tức dữ dội cần đặt ống thông tiểu cấp cứu ngay!',
    redFlags: ['Cầu bàng quang căng to không tiểu được', 'Tiểu ra máu đỏ thắm toàn bãi không đau (nghi ngờ u bàng quang)', 'Đau tức hạ vị dữ dội sau chấn thương vùng chậu'],
    aiQuestionSuggestions: [
      'Tại sao phụ nữ lại dễ bị viêm bàng quang hơn nam giới gấp nhiều lần?',
      'Hội chứng bàng quang tăng hoạt (OAB) điều trị bằng thuốc và tập luyện thế nào?',
      'Dấu hiệu nhận biết ung thư bàng quang giai đoạn sớm?'
    ],
    relatedHerbs: ['Bông mã đề', 'Râu ngô', 'Kim ngân hoa', 'Cỏ tranh', 'Diếp cá'],
    healthTips: ['Không nhịn tiểu khi có cảm giác buồn tiểu', 'Uống đủ nước để bàng quang được thanh lọc vi khuẩn liên tục', 'Vệ sinh vùng kín từ trước ra sau']
  },
  {
    id: 'urin_urethra',
    code: '07.04_URETHRA',
    name_vi: '07.04. Niệu Đạo và Cơ Thắt Niệu Đạo',
    name_latin: 'Urethra et Sphincter urethrae',
    name_en: 'Urethra and Urethral Sphincters',
    systemId: 'URINARY',
    gender: 'both',
    category: 'pelvis',
    hotspot: { top: '58%', left: '50%' },
    definition: 'Đoạn ống dẫn cuối cùng đưa nước tiểu từ bàng quang thoát ra ngoài cơ thể, được kiểm soát bởi hai cơ thắt trong và ngoài đảm bảo sự tự chủ hoàn toàn của phản xạ tiểu tiện.',
    location: 'Bắt đầu từ cổ bàng quang; ở nữ dài khoảng 3-4cm chạy trước âm đạo; ở nam dài 18-20cm đi qua tiền liệt tuyến và dọc dương vật.',
    illustrationUrl: '/src/assets/images/kidneys_medical_photo_1791795639254.jpg',
    structures: [
      { name: 'Niệu đạo nữ (dài 3-4cm)', detail: 'Ngắn, thẳng và rộng, lỗ ngoài mở ra ở tiền đình âm đạo ngay trên lỗ âm đạo.' },
      { name: 'Niệu đạo nam (dài 18-20cm)', detail: 'Gồm 3 đoạn: Niệu đạo tiền liệt tuyến, niệu đạo màng và niệu đạo xốp dương vật.' },
      { name: 'Cơ thắt niệu đạo trong', detail: 'Cơ trơn tự động ở cổ bàng quang ngăn nước tiểu rỉ ra ngoài và chống xuất tinh ngược dòng ở nam.' },
      { name: 'Cơ thắt niệu đạo ngoài', detail: 'Cơ vân thuộc sàn chậu điều khiển chủ động theo ý muốn giúp nín nhịn tiểu khi chưa thuận tiện.' }
    ],
    functions: [
      'Dẫn nước tiểu từ bàng quang ra ngoài môi trường khi đi tiểu',
      'Đảm bảo sự tự chủ hoàn toàn của việc tiểu tiện, ngăn ngừa rỉ tiểu không kiểm soát',
      'Ở nam giới: đóng vai trò đường dẫn chung cho tinh dịch khi xuất tinh'
    ],
    commonDiseases: ['Viêm niệu đạo do lậu hoặc Chlamydia', 'Hẹp niệu đạo sau viêm hoặc chấn thương', 'Són tiểu khi gắng sức ở phụ nữ sau sinh', 'Sỏi kẹt niệu đạo'],
    criticalDiseases: ['Đứt niệu đạo do chấn thương gãy khung chậu', 'Áp xe quanh niệu đạo hoại tử tầng sinh môn (Hội chứng Fournier)'],
    commonSymptoms: ['Tiểu buốt buốt rát dọc đường tiểu', 'Chảy mủ hoặc dịch nhầy bất thường ở lỗ sáo buổi sáng', 'Tia nước tiểu nhỏ, yếu hoặc phân nhánh', 'Són tiểu khi ho, cười to hoặc hắt hơi'],
    emergencyWarning: 'Bí tiểu sau chấn thương vùng đáy chậu kèm chảy máu tươi ở miệng sáo là Dập rách niệu đạo cấm đặt ống thông bừa bãi cần chuyển ngoại khoa khẩn!',
    redFlags: ['Chảy máu miệng sáo sau va đập vùng chậu', 'Bí tiểu cấp kèm sưng nề bầm tím vùng bìu tầng sinh môn', 'Tiểu buốt buốt kèm mủ vàng xanh'],
    aiQuestionSuggestions: [
      'Nguyên nhân gây tiểu buốt có mủ ở miệng sáo và cách điều trị?',
      'Hẹp niệu đạo sau chấn thương được nong hoặc phẫu thuật tạo hình ra sao?',
      'Bài tập Kegel giúp phục hồi cơ thắt niệu đạo chống són tiểu ở phụ nữ thế nào?'
    ],
    relatedHerbs: ['Kim ngân hoa', 'Thược dược', 'Bồ công anh', 'Xa tiền thảo'],
    healthTips: ['Quan hệ tình dục an toàn sử dụng bao cao su', 'Tập bài tập cơ sàn chậu Kegel hàng ngày', 'Uống một ly nước sau khi quan hệ tình dục và đi tiểu ngay']
  },

  // ==========================================
  // 08. 🧬 HỆ NỘI TIẾT (ENDOCRINE - 5 HỆ CON)
  // ==========================================
  {
    id: 'endo_glands',
    code: '08.01_THYROID',
    name_vi: '08.01. Tuyến Giáp và Tuyến Cận Giáp',
    name_latin: 'Glandula thyroidea et parathyroidea',
    name_en: 'Thyroid and Parathyroid Glands',
    systemId: 'ENDOCRINE',
    gender: 'both',
    category: 'chest',
    hotspot: { top: '19%', left: '50%' },
    definition: 'Tuyến nội tiết hình cánh bướm lớn nhất ở cổ tiết hormone T3, T4 điều hòa tốc độ chuyển hóa năng lượng toàn thân, cùng 4 tuyến cận giáp tí hon kiểm soát nồng độ canxi máu sống còn.',
    location: 'Nằm ở phía trước cổ, áp vào mặt trước sụn giáp và các vòng sụn đầu tiên của khí quản.',
    illustrationUrl: '/src/assets/images/endocrine_photo_1791795824015.jpg',
    structures: [
      { name: 'Thùy phải, Thùy trái và Eo tuyến giáp', detail: 'Hai thùy áp hai bên sụn giáp nối nhau qua eo tuyến giáp vắt ngang khí quản.' },
      { name: 'Nang tuyến giáp & Chất keo Colloid', detail: 'Tế bào nang hấp thu iod tổng hợp hormone Thyroxine (T4) và Triiodothyronine (T3).' },
      { name: 'Tế bào C cận nang', detail: 'Tiết hormone Calcitonin giúp hạ canxi máu và đưa canxi vào xương.' },
      { name: '4 Tuyến cận giáp (Parathyroid)', detail: 'Nằm ở mặt sau tuyến giáp, tiết hormone PTH làm tăng canxi máu và kích hoạt vitamin D.' }
    ],
    functions: [
      'Quy định tốc độ chuyển hóa cơ bản, sản sinh nhiệt lượng và tiêu hao calo của mọi tế bào',
      'Thúc đẩy tăng trưởng thể chất và phát triển trí não ở trẻ em',
      'Duy trì nồng độ canxi huyết tương ổn định sống còn cho dẫn truyền thần kinh và co cơ tim'
    ],
    commonDiseases: ['Cường giáp (Bệnh Basedow)', 'Suy giáp (Viêm tuyến giáp Hashimoto)', 'Bướu cổ đơn thuần do thiếu iod', 'Nhân tuyến giáp (TIRADS)', 'Cường tuyến cận giáp gây loãng xương'],
    criticalDiseases: ['Cơn bão giáp trạng (Thyroid Storm) sốt cao suy tim cấp', 'Hôn mê do phù niêm suy giáp nặng', 'Hạ canxi máu cấp tính gây co giật cơ thanh quản (Tetany)'],
    commonSymptoms: ['Cường giáp: Hồi hộp đánh trống ngực, gầy sút nhanh dù ăn nhiều, run tay, mắt lồi, sợ nóng', 'Suy giáp: Mệt mỏi suy kiệt, sợ lạnh, tăng cân, da khô, rụng tóc, táo bón', 'Cổ phình to bất thường'],
    emergencyWarning: 'Sốt cao mê sảng, tim đập loạn nhịp > 140 chu kỳ/phút, kích động vật vã ở bệnh nhân cường giáp là Cơn bão giáp trạng đe dọa tử vong cần cấp cứu 115!',
    redFlags: ['Cơn bão giáp sốt cao loạn nhịp tim', 'Co rút bàn tay bàn chân co giật kiểu Tetany do tụt canxi', 'Khối u giáp to nhanh gây khó thở khàn tiếng'],
    aiQuestionSuggestions: [
      'Nhân tuyến giáp TIRADS 3 hoặc 4 có nguy cơ ung thư cao không và khi nào cần chọc hút tế bào FNA?',
      'Chế độ ăn cho người bị bướu cổ cường giáp cần kiêng iod như thế nào?',
      'Xét nghiệm hormone TSH, FT3, FT4 có ý nghĩa gì trong chẩn đoán tuyến giáp?'
    ],
    relatedHerbs: ['Hải tảo (Rong biển giàu khoáng)', 'Côn bố', 'Hạ khô thảo', 'Bạch thược', 'Tâm sen'],
    healthTips: ['Sử dụng muối iod vừa đủ trong bữa ăn hàng ngày', 'Khám siêu âm tuyến giáp định kỳ hàng năm', 'Tránh thức khuya và căng thẳng thần kinh kéo dài']
  },
  {
    id: 'endo_pituitary',
    code: '08.02_PITUITARY',
    name_vi: '08.02. Tuyến Yên và Vùng Hạ Đồi',
    name_latin: 'Glandula pituitaria et Hypothalamus',
    name_en: 'Pituitary Gland and Hypothalamus',
    systemId: 'ENDOCRINE',
    gender: 'both',
    category: 'head',
    hotspot: { top: '9%', left: '50%' },
    definition: 'Trục điều khiển trung ương tối cao của toàn bộ hệ thống nội tiết, kết hợp tín hiệu thần kinh não bộ với các hormone chỉ huy điều hòa tuyến giáp, tuyến thượng thận và tuyến sinh dục.',
    location: 'Nằm ở nền sọ não trong hố yên của xương bướm, nối với vùng hạ đồi qua cuống tuyến yên.',
    illustrationUrl: '/src/assets/images/endocrine_photo_1791795824015.jpg',
    structures: [
      { name: 'Thùy trước tuyến yên (Tuyến yên tuyến)', detail: 'Tiết các hormone chỉ huy: TSH (tuyến giáp), ACTH (thượng thận), FSH/LH (sinh dục), GH (tăng trưởng), Prolactin (tiết sữa).' },
      { name: 'Thùy sau tuyến yên (Tuyến yên thần kinh)', detail: 'Lưu trữ và giải phóng hormone ADH (chống bài niệu giữ nước) và Oxytocin (co bóp tử cung).' },
      { name: 'Vùng hạ đồi (Hypothalamus)', detail: 'Bộ não điều khiển tiết các hormone giải phóng (CRH, TRH, GnRH, GHRH) điều khiển tuyến yên.' },
      { name: 'Giao thoa thị giác', detail: 'Nằm ngay phía trên tuyến yên, dễ bị khối u tuyến yên chèn ép gây bán manh thị trường.' }
    ],
    functions: [
      'Nhạc trưởng điều phối hoạt động nhịp nhàng của toàn bộ các tuyến nội tiết ngoại vi',
      'Kích thích tăng trưởng xương và phát triển chiều cao cơ thể qua hormone GH',
      'Điều hòa lượng nước tiểu và áp suất thẩm thấu máu qua hormone ADH',
      'Kích hoạt chuyển dạ sinh con và phản xạ tiết sữa nuôi con'
    ],
    commonDiseases: ['U tuyến yên tiết Prolactin (gây vô kinh tiết sữa)', 'Bệnh to đầu chi (Acromegaly do thừa GH sau tuổi dậy thì)', 'Đái tháo nhạt (thiếu ADH đi tiểu 10-15 lít/ngày)', 'Suy tuyến yên toàn bộ'],
    criticalDiseases: ['Đột quỵ tuyến yên (Chảy máu hoặc nhồi máu cấp khối u tuyến yên)', 'Chèn ép giao thoa thị giác gây mù lòa bán manh hai mắt'],
    commonSymptoms: ['Đau đầu kèm giảm thị lực nhìn mờ hai bên thái dương (bán manh)', 'Tiết sữa bất thường ở vú dù không mang thai', 'Mất kinh nguyệt ở nữ hoặc bất lực giảm ham muốn ở nam', 'Uống nhiều tiểu nhiều liên tục'],
    emergencyWarning: 'Đau đầu dữ dội đột ngột kèm mất thị lực mù hai mắt và sụp mi mắt là Đột quỵ tuyến yên cấp cứu ngoại thần kinh khẩn cấp!',
    redFlags: ['Đột ngột mất thị lực thị trường hai bên', 'Đau đầu dữ dội sau chấn thương vùng nền sọ', 'Hôn mê hạ đường huyết do suy tuyến yên cấp'],
    aiQuestionSuggestions: [
      'U tuyến yên có phải là ung thư ác tính không và phương pháp mổ qua xoang bướm ra sao?',
      'Bệnh đái tháo nhạt khác với bệnh đái tháo đường (tiểu đường) như thế nào?',
      'Hormone tăng trưởng GH có vai trò gì với sự phát triển chiều cao ở tuổi dậy thì?'
    ],
    relatedHerbs: ['Đỗ trọng', 'Kỷ tử', 'Thục địa', 'Nhân sâm'],
    healthTips: ['Ngủ đủ giấc trước 23h đêm vì hormone tăng trưởng GH tiết nhiều nhất khi ngủ sâu', 'Khám mắt định kỳ đo thị trường khi có biểu hiện đau đầu kéo dài']
  },
  {
    id: 'endo_adrenal',
    code: '08.03_ADRENAL',
    name_vi: '08.03. Tuyến Thượng Thận',
    name_latin: 'Glandulae suprarenales',
    name_en: 'Adrenal Glands',
    systemId: 'ENDOCRINE',
    gender: 'both',
    category: 'abdomen',
    hotspot: { top: '42%', left: '46%' },
    definition: 'Hai tuyến nội tiết hình tam giác úp trên đỉnh hai quả thận, gồm vỏ thượng thận tiết hormone chống stress và giữ muối nước, cùng tủy thượng thận kích hoạt phản ứng sinh tồn "Chiến đấu hay Bỏ chạy".',
    location: 'Nằm sau phúc mạc, ngay phía trên cực trên của hai quả thận.',
    illustrationUrl: '/src/assets/images/endocrine_photo_1791795824015.jpg',
    structures: [
      { name: 'Vỏ thượng thận - Lớp cung (Zona glomerulosa)', detail: 'Tiết Mineralocorticoid (Aldosterone) tái hấp thu natri giữ nước điều hòa huyết áp.' },
      { name: 'Vỏ thượng thận - Lớp bó (Zona fasciculata)', detail: 'Tiết Glucocorticoid (Cortisol) chống viêm, chống stress và tăng đường huyết sinh năng lượng.' },
      { name: 'Vỏ thượng thận - Lớp lưới (Zona reticularis)', detail: 'Tiết Androgen (DHEA) tiền chất hormone sinh dục nam và nữ.' },
      { name: 'Tủy thượng thận (Adrenal Medulla)', detail: 'Tiết Adrenaline (Epinephrine) và Noradrenaline làm tăng vọt nhịp tim và co mạch khi nguy cấp.' }
    ],
    functions: [
      'Giúp cơ thể thích ứng và vượt qua các tình huống stress tâm lý, chấn thương và nhiễm trùng',
      'Duy trì huyết áp và cân bằng thể tích tuần hoàn muối nước',
      'Điều hòa nồng độ đường huyết khi đói và ức chế các phản ứng viêm quá mức'
    ],
    commonDiseases: ['Hội chứng Cushing (thừa Cortisol do thuốc hoặc u)', 'Suy vỏ thượng thận (Bệnh Addison)', 'U tủy thượng thận (Pheochromocytoma gây tăng huyết áp kịch phát)', 'Cường Aldosterone nguyên phát'],
    criticalDiseases: ['Cơn suy thượng thận cấp (Acute Adrenal Crisis) trụy mạch tụt huyết áp', 'Cơn tăng huyết áp kịch phát ác tính do u tủy thượng thận'],
    commonSymptoms: ['Hội chứng Cushing: Mặt tròn như mặt trăng, béo bụng teo tay chân, vết rạn da đỏ tím, tăng huyết áp', 'Suy thượng thận: Mệt mỏi rã rời, sạm da ở nếp gấp, tụt huyết áp tư thế, thèm ăn muối'],
    emergencyWarning: 'Tụt huyết áp trụy mạch không đo được kèm sốt, nôn mửa dữ dội ở người có tiền sử dùng thuốc giảm đau khớp chứa corticoid là Cơn suy thượng thận cấp cần tiêm Hydrocortisone 115 khẩn cấp!',
    redFlags: ['Tụt huyết áp trụy tim mạch không đáp ứng bù dịch', 'Cơn tăng huyết áp kịch phát kèm đau đầu nổ tung vã mồ hôi run rẩy', 'Mệt lả kiệt sức không thể ngồi dậy'],
    aiQuestionSuggestions: [
      'Tại sao tự ý uống thuốc nam trôi nổi trị đau khớp lại gây suy thượng thận và mặt tròn phù?',
      'Cách cai thuốc corticoid an toàn theo hướng dẫn bác sĩ để tránh suy thượng thận cấp?',
      'U tủy thượng thận gây cơn tăng huyết áp từng cơn nguy hiểm thế nào?'
    ],
    relatedHerbs: ['Nhân sâm', 'Bạch truật', 'Hoàng kỳ', 'Cam thảo (chứa glycyrrhizin hỗ trợ cortisol)'],
    healthTips: ['Tuyệt đối không tự ý mua và dùng thuốc kháng viêm chứa corticoid (Dexamethasone, Prednisolone)', 'Học cách quản lý stress và tập thở sâu để bảo vệ tuyến thượng thận']
  },
  {
    id: 'endo_pancreatic',
    code: '08.04_PANCREAS_ISLETS',
    name_vi: '08.04. Tuyến Tụy Nội Tiết (Tiểu Đảo Langerhans)',
    name_latin: 'Insulae pancreaticae (Langerhans)',
    name_en: 'Endocrine Pancreas (Islets of Langerhans)',
    systemId: 'ENDOCRINE',
    gender: 'both',
    category: 'abdomen',
    hotspot: { top: '44%', left: '52%' },
    definition: 'Khoảng 1 triệu tiểu đảo tế bào nội tiết nằm rải rác trong nhu mô tụy (chủ yếu ở đuôi tụy), chịu trách nhiệm sinh tổng hợp và tiết các hormone sống còn kiểm soát nồng độ đường glucose máu.',
    location: 'Tập trung chủ yếu ở vùng thân và đuôi tụy vắt ngang ổ bụng.',
    illustrationUrl: '/src/assets/images/endocrine_photo_1791795824015.jpg',
    structures: [
      { name: 'Tế bào Beta (chiếm 65-80%)', detail: 'Sản xuất hormone Insulin duy nhất có tác dụng hạ đường huyết và đưa glucose vào tế bào.' },
      { name: 'Tế bào Alpha (chiếm 15-20%)', detail: 'Sản xuất Glucagon kích thích gan phân giải glycogen thành glucose làm tăng đường huyết khi đói.' },
      { name: 'Tế bào Delta (chiếm 3-5%)', detail: 'Tiết Somatostatin ức chế tiết cả insulin lẫn glucagon duy trì sự cân bằng tinh tế.' },
      { name: 'Tế bào PP (Tế bào F)', detail: 'Tiết Polypeptide tụy điều hòa nhu động và tiết dịch tiêu hóa.' }
    ],
    functions: [
      'Duy trì đường huyết ổn định trong giới hạn hẹp 3.9 - 6.4 mmol/L suốt ngày đêm',
      'Mở khóa màng tế bào cho phép glucose đi vào sinh năng lượng ATP',
      'Thúc đẩy tổng hợp glycogen dự trữ ở gan và cơ, ức chế phân giải mô mỡ'
    ],
    commonDiseases: ['Đái tháo đường Type 1 (tự miễn phá hủy tế bào beta)', 'Đái tháo đường Type 2 (kháng insulin tiến triển)', 'Tiểu đường thai kỳ', 'Khối u tiết insulin (Insulinoma gây hạ đường huyết tái diễn)'],
    criticalDiseases: ['Hôn mê nhiễm toan ceton do đái tháo đường (DKA)', 'Hôn mê tăng áp lực thẩm thấu do tăng đường huyết (HHS)', 'Hạ đường huyết cấp tính gây chết não'],
    commonSymptoms: ['Uống nhiều, khát nhiều, đi tiểu nhiều lần trong ngày', 'Ăn nhiều nhưng vẫn sụt cân nhanh chóng', 'Mệt mỏi kiệt sức, mắt nhìn mờ dao động', 'Vết thương hay mụn nhọt ngoài da lâu lành'],
    emergencyWarning: 'Vã mồ hôi lạnh, run rẩy tay chân, tim đập nhanh, lú lẫn lơ mơ do Hạ đường huyết cần cho uống ngay 1 ly nước đường hoặc đưa đi cấp cứu 115 khẩn cấp!',
    redFlags: ['Hôn mê mất ý thức ở người bệnh tiểu đường', 'Hơi thở có mùi táo thối xeton kèm thở sâu dồn dập (thở Kussmaul)', 'Chỉ số đường huyết mao mạch > 25 mmol/L hoặc < 2.8 mmol/L'],
    aiQuestionSuggestions: [
      'Chỉ số HbA1c phản ánh điều gì và mục tiêu điều trị tiểu đường là bao nhiêu?',
      'Cách xử trí cấp cứu tại nhà khi bệnh nhân tiểu đường bị tụt đường huyết?',
      'Chế độ ăn giảm tinh bột và phương pháp tập luyện giúp đảo ngược tiền tiểu đường?'
    ],
    relatedHerbs: ['Dây thìa canh', 'Giảo cổ lam', 'Mướp đắng rừng (Khổ qua)', 'Lá ổi', 'Quế chi'],
    healthTips: ['Hạn chế tối đa đường tinh luyện, nước ngọt có gas và bánh kẹo ngọt', 'Tập thể dục 30 phút mỗi ngày giúp cơ bắp tiêu thụ đường không cần nhiều insulin', 'Đo đường huyết định kỳ']
  },
  {
    id: 'endo_gonads',
    code: '08.05_GONADS_ENDOCRINE',
    name_vi: '08.05. Tuyến Sinh Dục Nội Tiết',
    name_latin: 'Glandulae genitales endocrinae',
    name_en: 'Endocrine Gonads',
    systemId: 'ENDOCRINE',
    gender: 'both',
    category: 'pelvis',
    hotspot: { top: '56%', left: '50%' },
    definition: 'Tuyến sinh dục (Tinh hoàn ở nam và Buồng trứng ở nữ) thực hiện chức năng nội tiết bài tiết các hormone steroid sinh dục quyết định giới tính, duy trì nòi giống và định hình vóc dáng cơ thể.',
    location: 'Nằm ở vùng bìu ở nam giới và trong hố chậu bé hai bên tử cung ở nữ giới.',
    illustrationUrl: '/src/assets/images/endocrine_photo_1791795824015.jpg',
    structures: [
      { name: 'Tế bào Leydig ở Tinh hoàn', detail: 'Nằm giữa các ống sinh tinh, sản xuất 95% lượng Testosterone ở nam giới dưới kích thích của LH.' },
      { name: 'Nang trứng & Tế bào hạt ở Buồng trứng', detail: 'Sản xuất Estrogen (Estradiol) định hình đặc tính nữ và làm dày niêm mạc tử cung.' },
      { name: 'Hoàng thể (Thể vàng)', detail: 'Hình thành sau rụng trứng, tiết lượng lớn Progesterone chuẩn bị nội mạc đón trứng thụ tinh làm tổ.' },
      { name: 'Trục Hạ đồi - Tuyến yên - Tuyến sinh dục (HPG Axis)', detail: 'Vòng điều khiển phản hồi ngược tinh vi duy trì chu kỳ kinh nguyệt và sản sinh tinh trùng.' }
    ],
    functions: [
      'Định hình đặc tính sinh dục thứ phát ở tuổi dậy thì (giọng nói, lông tóc, ngực, cơ bắp)',
      'Điều hòa chu kỳ kinh nguyệt và duy trì khả năng sinh sản',
      'Bảo vệ mật độ khoáng chất của xương và bảo vệ hệ tim mạch (đặc biệt là Estrogen)'
    ],
    commonDiseases: ['Hội chứng buồng trứng đa nang (PCOS)', 'Mãn kinh sớm và hội chứng tiền mãn kinh', 'Suy sinh dục nam (Mãn dục nam do thiếu hụt Testosterone)', 'Rối loạn kinh nguyệt do rối loạn nội tiết'],
    criticalDiseases: ['Ung thư phụ thuộc hormone (Ung thư buồng trứng, ung thư vú, ung thư tiền liệt tuyến)', 'Hội chứng quá kích buồng trứng'],
    commonSymptoms: ['Kinh nguyệt không đều, rong kinh hoặc mất kinh nhiều tháng', 'Bốc hỏa từng cơn, đổ mồ hôi đêm, mất ngủ cáu gắt (tiền mãn kinh)', 'Giảm ham muốn tình dục, rối loạn cương dương ở nam', 'Rụng tóc, mụn trứng cá nội tiết dai dẳng'],
    emergencyWarning: 'Đau bụng dữ dội kèm bụng chướng căng to và khó thở sau khi tiêm thuốc kích trứng làm thụ tinh ống nghiệm là Quá kích buồng trứng nguy hiểm cần cấp cứu ngay!',
    redFlags: ['Chảy máu âm đạo bất thường sau mãn kinh', 'Khối u to nhanh ở tinh hoàn không đau', 'Đau bụng chậu cấp tính kèm nôn mửa'],
    aiQuestionSuggestions: [
      'Liệu pháp hormone thay thế (HRT) cho phụ nữ mãn kinh có an toàn không?',
      'Cách cải thiện nồng độ testosterone tự nhiên ở nam giới sau tuổi 40?',
      'Buồng trứng đa nang gây khó thụ thai điều trị thế nào?'
    ],
    relatedHerbs: ['Ích mẫu', 'Đương quy', 'Trinh nữ hoàng cung', 'Sâm cau', 'Dâm dương hoắc'],
    healthTips: ['Duy trì cân nặng hợp lý vì mô mỡ dư thừa làm rối loạn chuyển hóa estrogen', 'Ngủ đủ giấc và tập luyện thể thao thường xuyên']
  },

  // ==========================================
  // 09. 🛡️ HỆ MIỄN DỊCH – BẠCH HUYẾT (IMMUNE - 5 HỆ CON)
  // ==========================================
  {
    id: 'immune_system',
    code: '09.01_LYMPH_NODES',
    name_vi: '09.01. Hạch Bạch Huyết và Mạng Mạch Bạch Huyết',
    name_latin: 'Nodi lymphoidei et Vasa lymphatica',
    name_en: 'Lymph Nodes and Lymphatic Vessels',
    systemId: 'IMMUNE_LYMPHATIC',
    gender: 'both',
    category: 'general',
    hotspot: { top: '24%', left: '40%' },
    definition: 'Mạng lưới vi mạch dẫn lưu dịch mô và hàng trăm trạm kiểm soát lọc vi sinh vật (hạch bạch huyết) phân bố khắp cơ thể, nơi các tế bào miễn dịch tập hợp để nhận diện và tiêu diệt mầm bệnh.',
    location: 'Hệ mạch bạch huyết trải khắp các mô; các chùm hạch tập trung dày đặc ở vùng cổ, nách, bẹn, trung thất và mạc treo ruột.',
    illustrationUrl: '/src/assets/images/lymphatic_photo_1791795836250.jpg',
    structures: [
      { name: 'Khoảng 500 - 600 Hạch bạch huyết', detail: 'Hạt hình hạt đậu có vỏ bao xơ, xoang bạch huyết và các nang lympho chứa tế bào B, T và đại thực bào.' },
      { name: 'Mao mạch và Mạch bạch huyết', detail: 'Hệ thống vi mạch một chiều có van thu gom 2-3 lít dịch kẽ mô mỗi ngày trả về hệ tuần hoàn tĩnh mạch.' },
      { name: 'Ống ngực (Thoracic Duct)', detail: 'Thân bạch huyết lớn nhất thu nhận dịch bạch huyết từ 3/4 cơ thể đổ vào tĩnh mạch dưới đòn trái.' },
      { name: 'Bạch huyết (Lymph)', detail: 'Chất lỏng trong suốt chứa bạch cầu lympho, protein mô và dịch nhũ trấp hấp thu từ ruột.' }
    ],
    functions: [
      'Lọc sạch dịch bạch huyết, giữ lại và tiêu diệt vi khuẩn, virus và tế bào ung thư trôi dạt',
      'Là nơi khởi phát đáp ứng miễn dịch thích ứng (tạo kháng thể và lympho T cảm ứng)',
      'Dẫn lưu dịch kẽ mô dư thừa trở về tuần hoàn máu, ngăn ngừa ứ trệ gây phù nề voi'
    ],
    commonDiseases: ['Viêm hạch phản ứng do nhiễm trùng lân cận', 'Lao hạch (hạch cổ chuỗi hạt)', 'Phù hạch bạch huyết (Lymphedema sau phẫu thuật ung thư vú)', 'Nhiễm trùng mạch bạch huyết (vệt đỏ nổi dọc chi)'],
    criticalDiseases: ['U lympho ác tính (Lymphoma Hodgkin / Non-Hodgkin)', 'Ung thư di căn hạch bạch huyết di căn xa', 'Nhiễm ấu trùng giun chỉ gây phù chân voi'],
    commonSymptoms: ['Nổi cục hạch sưng to đau ở góc hàm, cổ, nách hoặc bẹn', 'Sưng phù căng cứng một bên cánh tay hoặc cẳng chân', 'Sốt nhẹ về chiều, đổ mồ hôi trộm ban đêm', 'Sụt cân không rõ lý do'],
    emergencyWarning: 'Vết đỏ lan nhanh dọc cánh tay hoặc cẳng chân kèm sốt cao rét run là Viêm mạch bạch huyết cấp tính nhiễm khuẩn cần kháng sinh đường tĩnh mạch khẩn!',
    redFlags: ['Hạch to cứng chắc không đau dính chặt vào mô xung quanh', 'Hạch thượng đòn trái to (Dấu hiệu Virchow nghi ung thư dạ dày)', 'Sốt sụt cân đổ mồ hôi đêm kéo dài'],
    aiQuestionSuggestions: [
      'Hạch viêm lành tính và hạch ung thư ác tính phân biệt trên lâm sàng và siêu âm thế nào?',
      'Cách chăm sóc phòng ngừa phù tay voi sau phẫu thuật nạo vét hạch nách ung thư vú?',
      'Bị viêm họng sưng hạch ở cổ có cần uống thuốc kháng sinh không?'
    ],
    relatedHerbs: ['Xạ đen', 'Kim ngân hoa', 'Bồ công anh', 'Bán chi liên', 'Hạ khô thảo'],
    healthTips: ['Massage dẫn lưu hệ bạch huyết nhẹ nhàng theo chiều hướng về tim', 'Tập thể dục vận động cơ bắp thường xuyên để thúc đẩy dòng chảy bạch huyết', 'Khám ngay khi có hạch to không đau kéo dài']
  },
  {
    id: 'immune_spleen',
    code: '09.02_SPLEEN',
    name_vi: '09.02. Lách (Lá Lách Lọc Máu)',
    name_latin: 'Splen (Lien)',
    name_en: 'Spleen',
    systemId: 'IMMUNE_LYMPHATIC',
    gender: 'both',
    category: 'abdomen',
    hotspot: { top: '42%', left: '57%' },
    definition: 'Cơ quan lympho lớn nhất cơ thể có màu đỏ tía, đóng vai trò như bộ lọc máu chuyên biệt loại bỏ hồng cầu già cỗi và là trung tâm chỉ huy tạo kháng thể chống lại vi khuẩn có vỏ bọc.',
    location: 'Nằm sâu ở hạ sườn trái, nấp dưới vòm hoành trái và được các xương sườn 9, 10, 11 bảo vệ.',
    illustrationUrl: '/src/assets/images/lymphatic_photo_1791795836250.jpg',
    structures: [
      { name: 'Tủy đỏ (Red Pulp - chiếm 75%)', detail: 'Gồm các xoang tĩnh mạch và dây Billroth lọc và tiêu hủy hồng cầu, tiểu cầu già yếu dị dạng.' },
      { name: 'Tủy trắng (White Pulp - chiếm 25%)', detail: 'Các nang lympho (tiểu thể Malpighi) bao quanh tiểu động mạch chứa đầy lympho T và B.' },
      { name: 'Vỏ bao lách (Splenic Capsule)', detail: 'Lớp màng xơ cơ mỏng manh bao bọc lách, rất dễ bị rách vỡ khi có chấn thương bụng kín.' },
      { name: 'Hồ dự trữ máu sinh lý', detail: 'Chứa khoảng 200-300ml máu có thể co bóp bổ sung cho tuần hoàn khi cơ thể mất máu.' }
    ],
    functions: [
      'Lọc sạch dòng máu tuần hoàn, tiêu hủy khoảng 200 tỷ hồng cầu già nua mỗi ngày và tái chế sắt',
      'Sản xuất lượng lớn kháng thể IgM chống lại các vi khuẩn có vỏ bọc như phế cầu, màng não cầu',
      'Lưu trữ và điều động tiểu cầu (chứa 1/3 tổng lượng tiểu cầu cơ thể)'
    ],
    commonDiseases: ['Lách to do sốt rét, tan máu bẩm sinh (Thalassemia) hoặc xơ gan', 'Cường lách (tiêu hủy quá mức hồng cầu, bạch cầu, tiểu cầu)', 'Nhồi máu lách'],
    criticalDiseases: ['Vỡ lách chảy máu ồ ạt trong ổ bụng do chấn thương đụng dập', 'Nhiễm trùng huyết tối cấp sau cắt lách (OPSI)'],
    commonSymptoms: ['Đau tức tức nặng vùng hạ sườn trái', 'Cảm giác mau no khi ăn do lách to đè vào dạ dày', 'Thiếu máu da xanh xao, dễ bầm tím chảy máu dưới da'],
    emergencyWarning: 'Đau dữ dội hạ sườn trái lan lên vai trái (Dấu hiệu Kehr) kèm da tái nhợt, tụt huyết áp sau va chạm vùng ngực bụng là Vỡ lách cấp cứu mổ gấp!',
    redFlags: ['Dấu hiệu sốc mất máu sau va đập hạ sườn trái', 'Lách to vượt rốn gây chèn ép ổ bụng', 'Sốt cao rét run ở người đã từng phẫu thuật cắt lách'],
    aiQuestionSuggestions: [
      'Người bị cắt lách sau tai nạn cần tiêm những loại vắc xin nào suốt đời?',
      'Tại sao bệnh tan máu bẩm sinh Thalassemia lại làm lá lách to khổng lồ?',
      'Chấn thương bụng kín gây vỡ lách thì khi nào cần mổ và khi nào điều trị bảo tồn?'
    ],
    relatedHerbs: ['Nấm linh chi', 'Bạch truật', 'Hoàng kỳ', 'Đẳng sâm'],
    healthTips: ['Người có lách to cần tránh chơi các môn thể thao đối kháng va chạm mạnh', 'Tiêm phòng phế cầu, não mô cầu và Hib trước khi cắt lách']
  },
  {
    id: 'immune_thymus',
    code: '09.03_THYMUS',
    name_vi: '09.03. Tuyến Ức Huấn Luyện Lympho T',
    name_latin: 'Thymus',
    name_en: 'Thymus Gland',
    systemId: 'IMMUNE_LYMPHATIC',
    gender: 'both',
    category: 'chest',
    hotspot: { top: '28%', left: '50%' },
    definition: 'Trường học đào tạo miễn dịch tối quan trọng nằm sau xương ức, nơi các tế bào tiền thân từ tủy xương di chuyển đến để biệt hóa, trưởng thành và được chọn lọc khắt khe thành các tế bào lympho T dung nạp miễn dịch.',
    location: 'Nằm ở trung thất trước trên, phía sau cán xương ức và phía trước tim cùng các mạch máu lớn.',
    illustrationUrl: '/src/assets/images/lymphatic_photo_1791795836250.jpg',
    structures: [
      { name: 'Hai thùy tuyến ức', detail: 'Phát triển cực đại ở tuổi dậy thì (~30-40g), sau đó teo dần và thay thế bởi mô mỡ ở người trưởng thành.' },
      { name: 'Vùng vỏ tuyến ức (Cortex)', detail: 'Nơi diễn ra quá trình chọn lọc dương tính: chỉ giữ lại các tế bào T nhận diện được phân tử MHC của cơ thể.' },
      { name: 'Vùng tủy tuyến ức (Medulla)', detail: 'Nơi diễn ra chọn lọc âm tính: tiêu hủy các tế bào T tự phản ứng chống lại kháng nguyên bản thân.' },
      { name: 'Hormone Tuyến ức (Thymosin, Thymopoietin)', detail: 'Thúc đẩy sự trưởng thành và hoàn thiện chức năng của tế bào T miễn dịch.' }
    ],
    functions: [
      'Biệt hóa tế bào gốc thành hai dòng tế bào chủ lực: T giúp đỡ (CD4+) và T gây độc (CD8+)',
      'Thiết lập tính dung thứ miễn dịch tự nhiên, ngăn ngừa các bệnh tự miễn nguy hiểm',
      'Huấn luyện khả năng nhận diện chính xác các tế bào nhiễm virus và tế bào ung thư'
    ],
    commonDiseases: ['U tuyến ức (Thymoma - liên quan chặt chẽ với bệnh Nhược cơ)', 'Hội chứng DiGeorge (bẩm sinh không có tuyến ức gây suy giảm miễn dịch nặng)', 'Tăng sản tuyến ức'],
    criticalDiseases: ['Ung thư biểu mô tuyến ức xâm lấn trung thất', 'Cơn nhược cơ hô hấp cấp liên quan u tuyến ức'],
    commonSymptoms: ['Sụp mi mắt một hoặc hai bên, nhìn đôi (dấu hiệu bệnh nhược cơ)', 'Yếu cơ tay chân tăng dần về chiều tối', 'Đau tức ngực, khó thở hoặc ho khan do khối u chèn ép khí quản'],
    emergencyWarning: 'Khó nuốt nghẹn, sụp mi mắt kèm khó thở tăng dần ở người có u tuyến ức là Cơn nhược cơ cấp đe dọa suy hô hấp cần thở máy và lọc huyết tương khẩn!',
    redFlags: ['Cơn nhược cơ hô hấp không thở được', 'Khối u trung thất chèn ép tĩnh mạch chủ trên gây phù mặt tím cổ', 'Nhiễm trùng tái phát liên tục ở trẻ nhỏ'],
    aiQuestionSuggestions: [
      'Mối liên hệ giữa u tuyến ức và bệnh nhược cơ (Myasthenia Gravis) là gì?',
      'Tại sao tuyến ức lại teo dần khi trưởng thành và hệ miễn dịch có bị suy giảm không?',
      'Phẫu thuật nội soi cắt u tuyến ức điều trị bệnh nhược cơ được chỉ định khi nào?'
    ],
    relatedHerbs: ['Nấm hầu thủ', 'Hoàng kỳ', 'Nấm linh chi', 'Đông trùng hạ thảo'],
    healthTips: ['Khám chụp CT lồng ngực tầm soát khi có triệu chứng sụp mi mắt hoặc nhìn đôi', 'Duy trì lối sống lành mạnh giảm thiểu lão hóa miễn dịch']
  },
  {
    id: 'immune_bone_marrow',
    code: '09.04_BONE_MARROW',
    name_vi: '09.04. Tủy Xương và Tế Bào Miễn Dịch',
    name_latin: 'Medulla ossium et Cellulae immunes',
    name_en: 'Bone Marrow and Immune Cells',
    systemId: 'IMMUNE_LYMPHATIC',
    gender: 'both',
    category: 'limbs',
    hotspot: { top: '68%', left: '44%' },
    definition: 'Cơ quan tạo máu và miễn dịch nguyên phát nằm trong lòng các xương xốp, nơi cư trú của tế bào gốc tạo máu vạn năng sinh ra toàn bộ hồng cầu, tiểu cầu và các bạch cầu miễn dịch.',
    location: 'Nằm trong các xương dẹt và đầu xương dài: xương chậu, xương ức, xương sườn, đốt sống và đầu xương đùi.',
    illustrationUrl: '/src/assets/images/lower_limb_photo_1791795749506.jpg',
    structures: [
      { name: 'Tủy đỏ (Red Marrow)', detail: 'Mô sinh máu hoạt động chứa tế bào gốc tạo máu (HSC) và tế bào gốc trung mô.' },
      { name: 'Tế bào B lympho', detail: 'Sinh ra và trưởng thành hoàn toàn tại tủy xương trước khi ra máu ngoại vi tiết kháng thể.' },
      { name: 'Bạch cầu đa nhân trung tính (Neutrophils)', detail: 'Chiếm 60-70% bạch cầu, đội quân cảm tử ăn vi khuẩn đầu tiên tại ổ viêm.' },
      { name: 'Đại thực bào và Bạch cầu đơn nhân (Monocytes)', detail: 'Dọn dẹp mảnh vỡ tế bào và trình diện kháng nguyên cho lympho T.' }
    ],
    functions: [
      'Sinh sản liên tục hàng trăm tỷ tế bào máu mới mỗi ngày bù đắp lượng tế bào chết',
      'Sản sinh và hoàn thiện các tế bào lympho B có khả năng tạo kháng thể đặc hiệu',
      'Cung cấp các tế bào miễn dịch bẩm sinh tuần tra bảo vệ toàn bộ mô cơ thể'
    ],
    commonDiseases: ['Suy tủy xương (Aplastic Anemia)', 'Thiếu máu do thiếu sắt hoặc thiếu vitamin B12', 'Đa u tủy xương (Bệnh Kahler)', 'Giảm bạch cầu trung tính do hóa trị'],
    criticalDiseases: ['Bệnh bạch cầu cấp tính (Ung thư máu / Leukemia)', 'Hội chứng suy tủy vô căn tối cấp', 'Nhiễm trùng cơ hội nguy kịch do suy giảm miễn dịch nặng'],
    commonSymptoms: ['Da xanh xao tái nhợt, mệt mỏi hụt hơi khi đi lại', 'Chảy máu chân răng, bầm tím tự phát dưới da', 'Sốt cao liên tục tái phát do thiếu bạch cầu', 'Đau nhức trong xương sâu'],
    emergencyWarning: 'Sốt cao kèm chảy máu chân răng ồ ạt hoặc xuất huyết dưới da diện rộng là dấu hiệu Suy tủy cấp hoặc Bạch cầu cấp cần nhập viện huyết học khẩn cấp!',
    redFlags: ['Sốt cao trên bệnh nhân giảm bạch cầu hạt', 'Chảy máu không cầm được ở nhiều vị trí', 'Đau xương dữ dội kèm gãy xương tự phát'],
    aiQuestionSuggestions: [
      'Phương pháp ghép tủy (ghép tế bào gốc tạo máu) chữa được những bệnh nào?',
      'Xét nghiệm tủy đồ (chọc hút tủy xương) được thực hiện như thế nào và có đau không?',
      'Cách phân biệt ung thư máu (Leukemia) và suy tủy xương?'
    ],
    relatedHerbs: ['Hoàng kỳ', 'Đương quy', 'Thục địa', 'Kỷ tử', 'Cao ban long'],
    healthTips: ['Tránh tiếp xúc với hóa chất độc hại như Benzen và thuốc trừ sâu', 'Bổ sung đầy đủ sắt, vitamin B12 và acid folic trong khẩu phần ăn', 'Thận trọng khi dùng các loại thuốc có nguy cơ ức chế tủy']
  },
  {
    id: 'immune_tonsils',
    code: '09.05_TONSILS',
    name_vi: '09.05. Amidan và Vòng Bạch Huyết Hầu Họng',
    name_latin: 'Tonsillae et Anulus lymphoideus pharyngis (Waldeyer)',
    name_en: 'Tonsils and Waldeyer Ring',
    systemId: 'IMMUNE_LYMPHATIC',
    gender: 'both',
    category: 'head',
    hotspot: { top: '16%', left: '50%' },
    definition: 'Vòng đai phòng ngự miễn dịch hình tròn gồm 6 khối hạch amidan bao quanh cửa ngõ ngã tư hầu họng, trực tiếp chặn đứng và tạo kháng thể chống vi sinh vật xâm nhập qua đường ăn và đường thở.',
    location: 'Bao quanh ngã tư hầu họng ở ranh giới giữa khoang miệng, khoang mũi và họng.',
    illustrationUrl: '/src/assets/images/lymphatic_photo_1791795836250.jpg',
    structures: [
      { name: 'Hai Amidan khẩu cái (Palatine Tonsils)', detail: 'Nằm ở hai bên thành họng miệng giữa hai nếp cung khẩu cái lưỡi và hầu; vị trí hay bị viêm mủ nhất.' },
      { name: 'Amidan họng (V.A - Pharyngeal Tonsil)', detail: 'Nằm ở nóc vòm họng mũi, khi phì đại ở trẻ nhỏ gây nghẹt mũi ngáy ngủ.' },
      { name: 'Amidan lưỡi', detail: 'Khối mô lympho nằm ở đáy 1/3 sau của lưỡi.' },
      { name: 'Hai Amidan vòi (Tubal Tonsils)', detail: 'Nằm quanh lỗ vòi nhĩ Eustache bảo vệ tai giữa khỏi viêm nhiễm ngược dòng.' }
    ],
    functions: [
      'Là trạm phòng ngự tiền tiêu bắt giữ vi khuẩn, virus theo đường mũi miệng',
      'Sản sinh kháng thể tiết IgA tại chỗ bảo vệ niêm mạc đường hô hấp trên',
      'Huấn luyện hệ miễn dịch của trẻ nhỏ nhận diện các mầm bệnh phổ biến trong môi trường'
    ],
    commonDiseases: ['Viêm amidan mủ cấp tính', 'Viêm amidan hốc mủ mạn tính', 'Phì đại V.A gây hội chứng ngưng thở khi ngủ ở trẻ', 'Sỏi amidan (Tonsilloliths gây hôi miệng)'],
    criticalDiseases: ['Áp xe quanh amidan (Quinsy) gây nghẹt họng', 'Nhiễm liên cầu khuẩn tan huyết beta nhóm A gây biến chứng thấp tim và viêm cầu thận cấp', 'Ung thư amidan'],
    commonSymptoms: ['Đau rát họng dữ dội nuốt đau nhói lên tai', 'Sốt cao, amidan sưng đỏ có chấm mủ trắng bẩn', 'Hơi thở hôi nồng nặc, khạc ra hạt sỏi trắng đục mùi thối', 'Trẻ ngủ ngáy, thở bằng miệng'],
    emergencyWarning: 'Khó thở, há miệng đau đớn không được (khít hàm), nuốt nước bọt nghẹn và giọng nói ú ớ là Áp xe quanh amidan cần rạch tháo mủ cấp cứu ngay!',
    redFlags: ['Khít hàm không há được miệng kèm sốt cao', 'Khó thở do amidan sưng to bít nghẽn đường thở', 'Amidan một bên to bất thường cứng chắc'],
    aiQuestionSuggestions: [
      'Khi nào thì có chỉ định phẫu thuật cắt amidan và nạo V.A?',
      'Tại sao viêm amidan do liên cầu khuẩn lại có thể gây biến chứng hở van tim (thấp tim)?',
      'Cách vệ sinh họng miệng loại bỏ sỏi amidan gây hôi miệng?'
    ],
    relatedHerbs: ['Xạ can (Rẻ quạt)', 'Kha tử', 'Cát cánh', 'Kim ngân hoa', 'Cam thảo'],
    healthTips: ['Súc họng nước muối sinh lý ấm mỗi tối trước khi đi ngủ', 'Giữ ấm cổ họng khi giao mùa', 'Điều trị đủ liều kháng sinh khi viêm amidan do liên cầu']
  },

  // ==========================================
  // 10. ⚥ HỆ SINH SẢN (REPRODUCTIVE - NAM & NỮ)
  // ==========================================
  // 10.1 Nam
  {
    id: 'repro_male',
    code: '10.01_TESTES',
    name_vi: '10.01. Tinh Hoàn và Mào Tinh Hoàn',
    name_latin: 'Testis et Epididymis',
    name_en: 'Testes and Epididymis',
    systemId: 'REPRODUCTIVE',
    gender: 'male',
    category: 'pelvis',
    hotspot: { top: '59%', left: '48%' },
    definition: 'Cơ quan sinh dục nam nguyên phát hình trứng nằm trong túi bìu ngoài cơ thể, có nhiệt độ thấp hơn thân nhiệt 2-3°C tạo môi trường lý tưởng để sản xuất hàng triệu tinh trùng và hormone nam tính testosterone.',
    location: 'Nằm trong túi bìu ở vùng đáy chậu nam giới.',
    illustrationUrl: '/src/assets/images/male_repro_photo_1791795963512.jpg',
    structures: [
      { name: 'Ống sinh tinh xoắn (Seminiferous Tubules)', detail: 'Mạng lưới ống dài hàng trăm mét nơi các tế bào mầm nguyên bào liên tục giảm phân tạo tinh trùng.' },
      { name: 'Tế bào Sertoli (Tế bào nâng đỡ)', detail: 'Nuôi dưỡng tinh trùng và tạo hàng rào máu - tinh hoàn bảo vệ tinh trùng khỏi bị hệ miễn dịch tiêu hủy.' },
      { name: 'Mào tinh hoàn (Epididymis)', detail: 'Cấu trúc hình chữ C úp trên bờ sau tinh hoàn, nơi tinh trùng lưu trữ 10-14 ngày để hoàn thiện khả năng bơi lội.' },
      { name: 'Thừng tinh và Đám rối tĩnh mạch hình dây leo', detail: 'Hệ thống mạch máu trao đổi nhiệt ngược dòng giữ bìu luôn mát mẻ ở 34-35°C.' }
    ],
    functions: [
      'Sản sinh liên tục 50 - 100 triệu tinh trùng mỗi ngày duy trì khả năng sinh sản',
      'Sản xuất hormone Testosterone quyết định vóc dáng nam tính, lông râu, cơ bắp và ham muốn',
      'Nuôi dưỡng và giúp tinh trùng trưởng thành đạt khả năng thụ tinh'
    ],
    commonDiseases: ['Viêm tinh hoàn / Mào tinh hoàn (do quai bị hoặc vi khuẩn)', 'Giãn tĩnh mạch thừng tinh (Varicocele)', 'Tràn dịch màng tinh hoàn', 'Tinh hoàn ẩn', 'Vô sinh nam do tinh trùng yếu/ít'],
    criticalDiseases: ['Xoắn tinh hoàn cấp tính (cắt đứt dòng máu nuôi gây hoại tử trong 6 giờ)', 'Ung thư tinh hoàn ở người trẻ tuổi', 'Vỡ dập tinh hoàn do chấn thương thể thao'],
    commonSymptoms: ['Đau sưng tức một hoặc hai bên bìu', 'Bìu xệ nổi búi mạch ngoằn ngoèo như búi giun khi đứng lâu', 'Khối u cục cứng chắc không đau ở tinh hoàn', 'Đau tức bìu lan lên hố chậu'],
    emergencyWarning: 'Đau dữ dội đột ngột một bên tinh hoàn kèm sưng to và nôn mửa là Xoắn tinh hoàn cần phẫu thuật tháo xoắn trong 6 giờ đầu để cứu tinh hoàn!',
    redFlags: ['Cơn đau tinh hoàn khởi phát đột ngột dữ dội', 'Khối cứng chắc phát triển nhanh ở tinh hoàn', 'Sưng to tinh hoàn sau khi mắc bệnh quai bị'],
    aiQuestionSuggestions: [
      'Tại sao giãn tĩnh mạch thừng tinh lại là nguyên nhân hàng đầu gây vô sinh nam?',
      'Xoắn tinh hoàn có thời gian vàng cứu chữa là mấy giờ?',
      'Cách tự sờ nắn khám tinh hoàn tại nhà để phát hiện sớm ung thư tinh hoàn?'
    ],
    relatedHerbs: ['Dâm dương hoắc', 'Ba kích', 'Nấm ngọc cẩu', 'Sâm cau', 'Kỷ tử'],
    healthTips: ['Tránh mặc đồ lót quá chật bó sát gây tăng nhiệt độ bìu', 'Tránh ngâm bồn nước nóng hoặc xông hơi thường xuyên', 'Đeo đồ bảo hộ khi chơi thể thao đối kháng']
  },
  {
    id: 'repro_male_prostate',
    code: '10.02_PROSTATE',
    name_vi: '10.02. Tuyến Tiền Liệt và Dương Vật',
    name_latin: 'Prostata et Penis',
    name_en: 'Prostate Gland and Penis',
    systemId: 'REPRODUCTIVE',
    gender: 'male',
    category: 'pelvis',
    hotspot: { top: '57%', left: '52%' },
    definition: 'Cơ quan sinh dục phụ trợ và cơ quan giao hợp nam giới; tuyến tiền liệt ôm quanh cổ bàng quang tiết tinh dịch nuôi dưỡng tinh trùng, còn dương vật gồm các thể hang cương cứng phục vụ giao hợp.',
    location: 'Nằm ở hố chậu bé dưới bàng quang và phần ngoài đáy chậu trước.',
    illustrationUrl: '/src/assets/images/male_repro_photo_1791795963512.jpg',
    structures: [
      { name: 'Tuyến tiền liệt (Kích thước hạt dẻ ~20g)', detail: 'Bao quanh đoạn đầu niệu đạo nam, chia thành các vùng ngoại vi, vùng chuyển tiếp và vùng trung tâm.' },
      { name: 'Hai thể hang và Một thể xốp dương vật', detail: 'Các khoang mạch máu dạng xoang phình to chứa đầy máu tạo độ cương cứng khi có kích thích.' },
      { name: 'Quy đầu và Bao quy đầu', detail: 'Chứa hàng ngàn thụ thể cảm giác tình dục nhạy cảm bậc nhất cơ thể.' },
      { name: 'Chất tiết tiền liệt tuyến kiềm tính', detail: 'Chiếm 30% thể tích tinh dịch chứa kẽm, acid citric và enzyme PSA giúp làm loãng tinh dịch.' }
    ],
    functions: [
      'Tiết dịch kiềm hóa bảo vệ tinh trùng khỏi môi trường acid âm đạo',
      'Cơ chế cương cứng dẫn truyền máu giúp thực hiện giao hợp và phóng tinh',
      'Ngăn ngừa hiện tượng trào ngược tinh dịch vào bàng quang khi xuất tinh'
    ],
    commonDiseases: ['Phì đại lành tính tuyến tiền liệt (BPH ở nam giới >50 tuổi)', 'Viêm tuyến tiền liệt cấp và mạn', 'Rối loạn cương dương', 'Hẹp bao quy đầu', 'Xuất tinh sớm'],
    criticalDiseases: ['Ung thư tuyến tiền liệt (nguy cơ di căn xương)', 'Cương đau dương vật kéo dài (Priapism gây hoại tử thể hang)', 'Gãy dương vật khi giao hợp sai tư thế'],
    commonSymptoms: ['Tiểu đêm nhiều lần, tiểu ngập ngừng, dòng tiểu yếu', 'Cảm giác tiểu không hết bàng quang', 'Đau buốt khi xuất tinh hoặc có máu trong tinh dịch', 'Khó khăn duy trì độ cương cứng'],
    emergencyWarning: 'Dương vật cương cứng liên tục trên 4 giờ đau đớn không hạ xuống (Priapism) hoặc gãy gập nghe tiếng "rắc" khi quan hệ cần cấp cứu nam khoa khẩn!',
    redFlags: ['Cương đau kéo dài trên 4 giờ', 'Bí tiểu cấp bàng quang căng trướng do u tiền liệt tuyến', 'Chảy máu hoặc dịch mủ bất thường ở miệng sáo'],
    aiQuestionSuggestions: [
      'Chỉ số xét nghiệm PSA bao nhiêu là cảnh báo nguy cơ ung thư tiền liệt tuyến?',
      'Phì đại tiền liệt tuyến điều trị bằng thuốc ức chế Alpha hay mổ nội soi bóc nhân?',
      'Cách khắc phục tình trạng tiểu đêm và dòng tiểu yếu ở nam giới cao tuổi?'
    ],
    relatedHerbs: ['Nấm ngọc cẩu', 'Hạt bí ngô (chứa kẽm và phytosterol)', 'Trinh nữ hoàng cung', 'Nhục thung dung'],
    healthTips: ['Không nhịn tiểu và hạn chế uống nhiều nước sau 20h tối', 'Xét nghiệm định kỳ PSA cho nam giới từ 50 tuổi trở lên', 'Tập thể dục và duy trì hoạt động tình dục điều độ']
  },
  {
    id: 'repro_male_ducts',
    code: '10.03_VAS_DEFERENS',
    name_vi: '10.03. Ống Dẫn Tinh và Túi Tinh',
    name_latin: 'Ductus deferens et Vesiculae seminales',
    name_en: 'Vas Deferens and Seminal Vesicles',
    systemId: 'REPRODUCTIVE',
    gender: 'male',
    category: 'pelvis',
    hotspot: { top: '54%', left: '50%' },
    definition: 'Đường dẫn truyền tinh trùng hình ống có thành cơ dày cùng hai túi tuyến dự trữ tiết dịch nhầy giàu đường fructose, vận chuyển tinh trùng từ mào tinh hoàn đến niệu đạo khi xuất tinh.',
    location: 'Chạy từ đuôi mào tinh hoàn qua ống bẹn vào hố chậu bé áp sát sau bàng quang.',
    illustrationUrl: '/src/assets/images/male_repro_photo_1791795963512.jpg',
    structures: [
      { name: 'Ống dẫn tinh (Vas Deferens dài ~45cm)', detail: 'Thành cơ trơn dày chắc (sờ được như sợi dây thép nhỏ trong bìu), nơi thực hiện thủ thuật triệt sản nam.' },
      { name: 'Bóng ống dẫn tinh (Ampulla)', detail: 'Đoạn phình to cuối ống dẫn tinh lưu trữ tinh trùng trước khi phóng tinh.' },
      { name: 'Hai túi tinh (Seminal Vesicles)', detail: 'Túi tuyến ngoằn ngoèo tiết ra dịch nhầy chiếm 60% thể tích tinh dịch giàu Fructose nuôi dưỡng tinh trùng.' },
      { name: 'Ống phóng tinh (Ejaculatory Duct)', detail: 'Hợp lưu giữa ống dẫn tinh và ống túi tinh xuyên qua tuyến tiền liệt đổ vào niệu đạo.' }
    ],
    functions: [
      'Dẫn truyền nhanh chóng tinh trùng nhờ các đợt co bóp cơ trơn mạnh mẽ khi đạt cực khoái',
      'Cung cấp năng lượng Fructose dồi dào cho tinh trùng vận động bơi lội',
      'Đông đặc tạm thời tinh dịch sau phóng tinh nhờ protein đông vón để giữ tinh trùng trong âm đạo'
    ],
    commonDiseases: ['Viêm túi tinh (nguyên nhân hay gặp gây xuất tinh ra máu)', 'Tắc ống dẫn tinh gây vô sinh không tinh trùng', 'Nang túi tinh', 'Lao đường sinh dục nam'],
    criticalDiseases: ['Nhiễm trùng túi tinh tạo ổ áp xe vùng chậu', 'Chấn thương đứt rách ống dẫn tinh'],
    commonSymptoms: ['Xuất tinh ra máu đỏ tươi hoặc màu rỉ sắt', 'Đau buốt vùng đáy chậu lan ra sau lưng khi phóng tinh', 'Vô sinh nam dù số lượng tinh hoàn bình thường'],
    emergencyWarning: 'Sốt cao rét run kèm đau dữ dội vùng tầng sinh môn và xuất tinh ra mủ lẫn máu là Áp xe túi tinh cấp cần dẫn lưu kháng sinh khẩn!',
    redFlags: ['Xuất tinh ra máu tái diễn nhiều lần', 'Đau buốt dữ dội khi xuất tinh', 'Khối cứng dọc thừng tinh'],
    aiQuestionSuggestions: [
      'Thắt ống dẫn tinh triệt sản nam có ảnh hưởng đến sinh lý và xuất tinh không?',
      'Xuất tinh ra máu (Hematospermia) có nguy hiểm và có phải ung thư không?',
      'Phẫu thuật nối ống dẫn tinh vi phẫu phục hồi khả năng sinh con đạt tỷ lệ bao nhiêu?'
    ],
    relatedHerbs: ['Ba kích', 'Cẩu tích', 'Tục đoạn', 'Thỏ ty tử'],
    healthTips: ['Xuất tinh điều độ tránh nhịn xuất tinh kéo dài gây ứ đọng', 'Khám nam khoa sớm khi phát hiện xuất tinh có màu đỏ hoặc nâu']
  },

  // 10.2 Nữ
  {
    id: 'repro_female',
    code: '10.01_UTERUS',
    name_vi: '10.01. Tử Cung và Cổ Tử Cung',
    name_latin: 'Uterus et Cervix uteri',
    name_en: 'Uterus and Cervix',
    systemId: 'REPRODUCTIVE',
    gender: 'female',
    category: 'pelvis',
    hotspot: { top: '56%', left: '52%' },
    definition: 'Cơ quan sinh sản hình quả lê rỗng có lớp cơ dày co giãn phi thường, nơi phôi thai làm tổ, nhận dinh dưỡng và phát triển suốt 9 tháng thai kỳ, cùng cổ tử cung đóng vai trò chốt chặn bảo vệ.',
    location: 'Nằm trong hố chậu bé nữ giới, giữa bàng quang phía trước và trực tràng phía sau.',
    illustrationUrl: '/src/assets/images/female_repro_photo_1791795981335.jpg',
    structures: [
      { name: 'Đáy và Thân tử cung', detail: 'Thành cơ gồm 3 lớp (cơ dọc, cơ đan chéo, cơ vòng) có khả năng giãn nở gấp hàng trăm lần khi mang thai.' },
      { name: 'Nội mạc tử cung (Endometrium)', detail: 'Lớp niêm mạc giàu mạch máu biến đổi dày lên theo chu kỳ hormone và bong ra tạo thành kinh nguyệt nếu không thụ thai.' },
      { name: 'Cổ tử cung (Cervix)', detail: 'Đoạn hình trụ nối tử cung với âm đạo; có lỗ ngoài phủ biểu mô lát tầng nơi hay phát sinh ung thư do virus HPV.' },
      { name: 'Chất nhầy cổ tử cung', detail: 'Biến đổi loãng và dai vào ngày rụng trứng giúp tinh trùng bơi qua dễ dàng, trở nên đặc quánh các ngày khác để chặn vi khuẩn.' }
    ],
    functions: [
      'Tạo tổ ấm nuôi dưỡng phôi thai và cung cấp máu qua bánh nhau suốt thai kỳ',
      'Tạo các cơn co thắt cơ học mạnh mẽ đẩy thai nhi ra ngoài trong chuyển dạ sinh nở',
      'Tạo hiện tượng kinh nguyệt chu kỳ phản ánh sức khỏe sinh sản phụ nữ'
    ],
    commonDiseases: ['U xơ tử cung (Fibroids)', 'Lạc nội mạc tử cung trong cơ tử cung (Adenomyosis)', 'Viêm lộ tuyến cổ tử cung', 'Polyp nội mạc tử cung', 'Sa tử cung sau sinh nở'],
    criticalDiseases: ['Ung thư cổ tử cung (xâm lấn vùng chậu do virus HPV)', 'Ung thư nội mạc tử cung', 'Vỡ tử cung trong chuyển dạ đẻ khó'],
    commonSymptoms: ['Kinh nguyệt ra nhiều kéo dài (rong kinh, băng kinh)', 'Đau bụng dưới dữ dội quằn quại trong những ngày hành kinh', 'Khí hư ra nhiều bất thường có mùi hôi hoặc lẫn máu', 'Đau tức nặng bụng dưới'],
    emergencyWarning: 'Chảy máu âm đạo ồ ạt ướt đẫm băng vệ sinh trong vòng 1 giờ kèm hoa mắt chóng mặt tụt huyết áp là Băng kinh xuất huyết tử cung cấp cứu khẩn cấp!',
    redFlags: ['Chảy máu âm đạo bất thường sau mãn kinh', 'Ra máu âm đạo sau khi quan hệ tình dục', 'Đau bụng dưới dữ dội kèm sốt cao sau sinh hoặc nạo hút thai'],
    aiQuestionSuggestions: [
      'Tầm soát ung thư cổ tử cung bằng xét nghiệm Pap smear và HPV DNA định kỳ mấy năm 1 lần?',
      'U xơ tử cung kích thước bao nhiêu thì phải mổ bóc tách hoặc cắt tử cung?',
      'Bệnh lạc nội mạc tử cung gây vô sinh và đau bụng kinh điều trị ra sao?'
    ],
    relatedHerbs: ['Ích mẫu', 'Hương phụ (Cỏ gấu)', 'Ngải cứu', 'Trinh nữ hoàng cung', 'Đương quy'],
    healthTips: ['Tiêm vắc xin phòng ngừa virus HPV trước 26 tuổi', 'Khám phụ khoa và làm xét nghiệm tầm soát cổ tử cung định kỳ hàng năm', 'Vệ sinh vùng kín đúng cách']
  },
  {
    id: 'repro_female_ovaries',
    code: '10.02_OVARIES',
    name_vi: '10.02. Hai Buồng Trứng và Vòi Fallop',
    name_latin: 'Ovaria et Tubae uterinae (Fallopii)',
    name_en: 'Ovaries and Fallopian Tubes',
    systemId: 'REPRODUCTIVE',
    gender: 'female',
    category: 'pelvis',
    hotspot: { top: '56%', left: '46%' },
    definition: 'Cơ quan sinh dục nữ nguyên phát hình hạt hạnh nhân sản xuất trứng định kỳ mỗi tháng kết hợp cùng hai vòi dẫn trứng mềm mại có các tua vòi đón trứng và là nơi diễn ra kỳ tích thụ tinh.',
    location: 'Nằm trong hố buồng trứng hai bên thành chậu hông bé, được giữ bởi dây chằng treo buồng trứng.',
    illustrationUrl: '/src/assets/images/female_repro_photo_1791795981335.jpg',
    structures: [
      { name: 'Vỏ và Tủy buồng trứng', detail: 'Vỏ chứa hàng trăm ngàn nang trứng nguyên thủy từ lúc sinh ra; Tủy chứa mạng lưới mạch máu nuôi.' },
      { name: 'Vòi Fallop (Vòi trứng dài 10-12cm)', detail: 'Gồm phễu vòi có tua đón noãn, bóng vòi (nơi tinh trùng gặp trứng thụ tinh), eo vòi và đoạn kẽ tử cung.' },
      { name: 'Nang trứng trưởng thành (Nang De Graaf)', detail: 'Phát triển phình to và vỡ ra phóng thích noãn chín vào ngày rụng trứng giữa chu kỳ.' },
      { name: 'Biểu mô lông chuyển vòi trứng', detail: 'Hàng ngàn lông mao đập nhịp nhàng tạo dòng dịch đưa hợp tử di chuyển về làm tổ trong tử cung.' }
    ],
    functions: [
      'Nuôi dưỡng và phóng thích 1 trứng trưởng thành mỗi tháng sẵn sàng thụ tinh',
      'Sản xuất hormone sinh dục nữ Estrogen và Progesterone duy trì nét thanh xuân',
      'Là địa điểm diễn ra quá trình thụ tinh tạo thành phôi dâu ban đầu'
    ],
    commonDiseases: ['U nang buồng trứng (U nang cơ năng, u nang bì, u lạc nội mạc)', 'Hội chứng buồng trứng đa nang (PCOS)', 'Tắc nghẽn vòi trứng gây vô sinh', 'Viêm ứ dịch vòi trứng'],
    criticalDiseases: ['Chửa ngoài tử cung vỡ (Thai làm tổ ở vòi trứng bị vỡ gây chảy máu ngập ổ bụng)', 'Xoắn cuống u nang buồng trứng cấp tính', 'Ung thư buồng trứng (sát thủ thầm lặng)'],
    commonSymptoms: ['Đau nhói âm ỉ một bên hố chậu vào ngày rụng trứng', 'Kinh nguyệt thưa nhiều tháng mới có một lần hoặc mất kinh', 'Bụng dưới to nhanh bất thường kèm đầy trướng khó tiêu', 'Khó thụ thai tự nhiên'],
    emergencyWarning: 'Phụ nữ chậm kinh bị đau bụng dưới dữ dội một bên kèm hoa mắt chóng mặt vã mồ hôi ngất xỉu là Chửa ngoài tử cung vỡ cấp cứu 115 mổ mở lập tức!',
    redFlags: ['Chậm kinh đau bụng dữ dội kèm tụt huyết áp', 'Cơn đau quặn hố chậu cấp tính kèm nôn mửa (Xoắn u nang)', 'Bụng chướng to nhanh ở phụ nữ trung niên'],
    aiQuestionSuggestions: [
      'Chửa ngoài tử cung vỡ có dấu hiệu cảnh báo sớm nào trước khi vỡ không?',
      'U nang buồng trứng dạng nào cần phẫu thuật và dạng nào tự teo?',
      'Chụp X-quang tử cung vòi trứng (HSG) kiểm tra thông tắc vòi trứng như thế nào?'
    ],
    relatedHerbs: ['Ích mẫu', 'Ngải cứu', 'Đương quy', 'Hương phụ', 'Bạch thược'],
    healthTips: ['Đi khám siêu âm phụ khoa ngay khi phát hiện trễ kinh', 'Khám tầm soát buồng trứng định kỳ bằng siêu âm đầu dò âm đạo', 'Duy trì cân nặng hợp lý']
  },
  {
    id: 'repro_female_vagina',
    code: '10.03_VAGINA',
    name_vi: '10.03. Âm Đạo và Cơ Quan Sinh Dục Ngoài',
    name_latin: 'Vagina et Pudendum femininum (Vulva)',
    name_en: 'Vagina and External Genitalia (Vulva)',
    systemId: 'REPRODUCTIVE',
    gender: 'female',
    category: 'pelvis',
    hotspot: { top: '59%', left: '50%' },
    definition: 'Đoạn ống cơ sợi đàn hồi nối từ cổ tử cung ra ngoài cùng hệ thống âm hộ (môi lớn, môi bé, âm vật, tuyến Bartholin), đảm nhận vai trò giao hợp, đường thoát kinh nguyệt và đường sinh nở tự nhiên.',
    location: 'Nằm ở vùng đáy chậu nữ giới, giữa niệu đạo phía trước và trực tràng phía sau.',
    illustrationUrl: '/src/assets/images/female_repro_photo_1791795981335.jpg',
    structures: [
      { name: 'Ống âm đạo (dài 8-10cm)', detail: 'Thành có nhiều nếp gấp ngang co giãn đàn hồi cao cho phép thai nhi đi qua khi sinh nở.' },
      { name: 'Hệ vi sinh Lactobacillus (Trực khuẩn Döderlein)', detail: 'Lên men glycogen tạo acid lactic duy trì pH âm đạo acid 3.8 - 4.5 bảo vệ chống nấm khuẩn.' },
      { name: 'Âm vật (Clitoris)', detail: 'Chứa hơn 8.000 đầu mút dây thần kinh cảm giác, cơ quan duy nhất chuyên biệt tạo khoái cảm tình dục.' },
      { name: 'Tuyến Bartholin và Tuyến Skene', detail: 'Hai tuyến nhỏ nằm hai bên cửa âm đạo tiết dịch nhầy bôi trơn khi hưng phấn tình dục.' }
    ],
    functions: [
      'Tiếp nhận dương vật và tinh dịch khi quan hệ tình dục',
      'Là ống thoát lưu máu kinh nguyệt hàng tháng ra ngoài',
      'Giãn nở tối đa làm đường ra tự nhiên cho em bé khi chuyển dạ sinh thường',
      'Hàng rào sinh học acid tự nhiên ngăn ngừa nhiễm trùng ngược dòng vào tử cung'
    ],
    commonDiseases: ['Viêm âm đạo do nấm Candida', 'Viêm âm đạo do trùng roi Trichomonas hoặc tạp khuẩn', 'Nang hoặc áp xe tuyến Bartholin', 'Khô âm đạo teo niêm mạc sau mãn kinh', 'Co thắt âm đạo (Vaginismus)'],
    criticalDiseases: ['Áp xe vùng chậu vỡ mủ', 'Ung thư âm hộ và ung thư âm đạo', 'Rách rách tầng sinh môn độ 3-4 khi sinh đẻ khó'],
    commonSymptoms: ['Ngứa ngáy dữ dội vùng kín, cảm giác bỏng rát', 'Khí hư ra nhiều vón cục như bã đậu (nhiễm nấm) hoặc loãng vàng xanh sủi bọt', 'Đau rát khi quan hệ tình dục hoặc khi đi tiểu', 'Sưng cục đau ở một bên mép cửa âm đạo (Bartholin)'],
    emergencyWarning: 'Sốt cao rét run kèm đau hạ vị dữ dội và khí hư mủ tanh hôi nồng nặc sau sinh hoặc sau thủ thuật phụ khoa là Nhiễm trùng hậu sản cấp cần cấp cứu ngay!',
    redFlags: ['Khí hư có máu bất thường', 'Vết loét trợt lâu lành ở vùng âm hộ', 'Khối áp xe tuyến Bartholin sưng to đau nhức không đi lại được'],
    aiQuestionSuggestions: [
      'Nguyên nhân gây viêm âm đạo do nấm tái đi tái lại và cách điều trị dứt điểm?',
      'Cách vệ sinh vùng kín đúng chuẩn để duy trì độ pH sinh lý và bảo vệ vi khuẩn có lợi?',
      'Áp xe tuyến Bartholin khi nào cần rạch dẫn lưu bóc nang?'
    ],
    relatedHerbs: ['Lá trầu không (rửa ngoài kháng nấm)', 'Trà xanh', 'Xà sàng tử', 'Hoàng bá'],
    healthTips: ['Không thụt rửa sâu vào trong âm đạo làm mất cân bằng vi sinh', 'Mặc đồ lót chất liệu cotton thoáng mát, tránh ẩm ướt', 'Khám phụ khoa định kỳ']
  },

  // ==========================================
  // 11. 🧴 HỆ DA (INTEGUMENTARY - 3 HỆ CON)
  // ==========================================
  {
    id: 'skin_system',
    code: '11.01_EPIDERMIS_DERMIS',
    name_vi: '11.01. Biểu Bì và Trung Bì Da',
    name_latin: 'Epidermis et Dermis',
    name_en: 'Epidermis and Dermis Layers',
    systemId: 'INTEGUMENTARY',
    gender: 'both',
    category: 'general',
    hotspot: { top: '25%', left: '60%' },
    definition: 'Hai tầng cấu trúc ngoài cùng của làn da; biểu bì sừng hóa bảo vệ chống thấm nước và vi khuẩn, còn trung bì chứa mạng lưới collagen và elastin dẻo dai nuôi dưỡng toàn bộ làn da.',
    location: 'Bao phủ toàn bộ bề mặt bên ngoài của cơ thể từ đỉnh đầu đến gót chân.',
    illustrationUrl: '/src/assets/images/skin_photo_1791795798085.jpg',
    structures: [
      { name: '5 Lớp của Biểu bì (Epidermis)', detail: 'Lớp sừng ngoài cùng (tế bào chết chứa Keratin), lớp sáng, lớp hạt, lớp gai và lớp đáy sinh sản tế bào mới.' },
      { name: 'Tế bào hắc tố Melanin (Melanocytes)', detail: 'Nằm ở lớp đáy sản sinh sắc tố Melanin hấp thụ tia cực tím UV bảo vệ DNA tế bào.' },
      { name: 'Trung bì (Dermis - dày 1-4mm)', detail: 'Chứa mạng sợi Collagen loại I & III tạo độ săn chắc và Elastin tạo độ co giãn đàn hồi.' },
      { name: 'Mạng lưới mạch máu và Thần kinh da', detail: 'Hệ vi mạch phong phú nuôi dưỡng biểu bì và vô số đầu mút thần kinh xúc giác.' }
    ],
    functions: [
      'Hàng rào vật lý kiên cố ngăn chặn mất nước, hóa chất độc hại và vi sinh vật xâm nhập',
      'Bảo vệ cơ thể khỏi tác hại phá hủy của tia tử ngoại UV mặt trời',
      'Tạo độ săn chắc, dẻo dai và tính thẩm mỹ cho toàn bộ cơ thể'
    ],
    commonDiseases: ['Viêm da cơ địa (Chàm / Eczema)', 'Vảy nến (Psoriasis)', 'Mụn trứng cá', 'Nhiễm nấm da (Hắc lào, lang ben)', 'Nám da, tàn nhang', 'Viêm da tiếp xúc dị ứng'],
    criticalDiseases: ['Ung thư hắc tố da ác tính (Melanoma)', 'Ung thư biểu mô tế bào đáy (BCC) / tế bào vảy (SCC)', 'Hội chứng hoại tử thượng bì nhiễm độc (Lyell)'],
    commonSymptoms: ['Ngứa ngáy châm chích dữ dội', 'Nổi mẩn đỏ, mụn nước li ti hoặc sẩn mề đay', 'Bong tróc vảy da khô nứt nẻ chảy máu', 'Nốt ruồi thay đổi màu sắc hình dạng'],
    emergencyWarning: 'Nổi bóng nước trợt da lan rộng trên 30% diện tích cơ thể kèm loét niêm mạc mắt miệng sau uống thuốc là Hội chứng Lyell tối cấp nguy kịch!',
    redFlags: ['Nốt ruồi biến đổi theo quy tắc ABCDE (bờ nham nhở, màu loang lổ, to nhanh)', 'Vết loét da lâu lành trên 4 tuần rỉ máu', 'Bong trợt da toàn thân sau dị ứng thuốc'],
    aiQuestionSuggestions: [
      'Quy tắc ABCDE nhận diện sớm ung thư hắc tố da nguy hiểm như thế nào?',
      'Cách phục hồi hàng rào bảo vệ da bị tổn thương do lạm dụng kem trộn chứa corticoid?',
      'Bệnh vảy nến có chữa khỏi dứt điểm được không và các liệu pháp sinh học mới?'
    ],
    relatedHerbs: ['Rau má', 'Lá trầu không', 'Trà xanh', 'Nha đam (Lô hội)', 'Ké đầu ngựa'],
    healthTips: ['Bôi kem chống nắng phổ rộng SPF 30+ hàng ngày', 'Dưỡng ẩm da ngay sau khi tắm nước ấm', 'Tránh tắm nước quá nóng làm mất lớp dầu tự nhiên']
  },
  {
    id: 'skin_hypodermis',
    code: '11.02_HYPODERMIS',
    name_vi: '11.02. Hạ Bì và Lớp Mỡ Dưới Da',
    name_latin: 'Hypodermis (Tela subcutanea)',
    name_en: 'Hypodermis and Subcutaneous Tissue',
    systemId: 'INTEGUMENTARY',
    gender: 'both',
    category: 'general',
    hotspot: { top: '48%', left: '62%' },
    definition: 'Lớp mô liên kết lỏng lẻo và tế bào mỡ nằm sâu dưới trung bì, đóng vai trò như lớp đệm chống sốc cơ học, lớp cách nhiệt giữ ấm cơ thể và kho dự trữ năng lượng lipid khổng lồ.',
    location: 'Nằm giữa lớp trung bì da và các lớp mạc cơ bắp, xương sâu bên dưới.',
    illustrationUrl: '/src/assets/images/skin_photo_1791795798085.jpg',
    structures: [
      { name: 'Các tiểu thùy mỡ (Adipose Lobules)', detail: 'Tập hợp các tế bào mỡ chứa giọt lipid lớn, được ngăn cách bởi các vách mô liên kết sợi.' },
      { name: 'Mạch máu và Dây thần kinh lớn', detail: 'Các thân mạch máu chính đi từ sâu lên phân nhánh nuôi trung bì và biểu bì da.' },
      { name: 'Tiểu thể xúc giác Pacini', detail: 'Thụ thể cảm giác áp lực sâu và rung động cơ học.' },
      { name: 'Mạc nông (Superficial Fascia)', detail: 'Lớp màng xơ liên kết gắn kết da lỏng lẻo với các cấu trúc bên dưới cho phép da trượt êm ái.' }
    ],
    functions: [
      'Giảm xóc và đệm đỡ cơ học bảo vệ các mạch máu, dây thần kinh và nội tạng bên trong',
      'Cách nhiệt tuyệt hảo ngăn ngừa mất nhiệt lượng cơ thể ra môi trường lạnh',
      'Kho dự trữ năng lượng hóa thạch lớn nhất cơ thể dưới dạng chất béo triglyceride'
    ],
    commonDiseases: ['Viêm mô tế bào dưới da (Cellulitis do vi khuẩn)', 'U mỡ dưới da (Lipoma lành tính)', 'Viêm mạc hoại tử', 'Xơ hóa mỡ dưới da'],
    criticalDiseases: ['Viêm cân mạc hoại tử (Necrotizing Fasciitis - Vi khuẩn ăn thịt người)', 'Áp xe sâu dưới da lan tỏa nhiễm trùng huyết'],
    commonSymptoms: ['Vùng da sưng đỏ căng bóng, nóng ran và đau nhức dữ dội', 'Sờ thấy khối u mềm di động dưới da không đau (u mỡ)', 'Sốt cao rét run kèm vùng da đỏ lan rộng nhanh chóng'],
    emergencyWarning: 'Vùng da sưng đỏ đau nhức lan nhanh kèm xuất hiện phỏng nước đen tím và sốt rét run là Viêm cân mạc hoại tử cần phẫu thuật cắt lọc khẩn cấp!',
    redFlags: ['Cơn đau dữ dội vượt xa mức độ tổn thương nhìn thấy trên da', 'Da có tiếng lạo xạo khi ấn (có hơi dưới da do vi khuẩn kỵ khí)', 'Sốt cao tụt huyết áp do nhiễm trùng mô mềm'],
    aiQuestionSuggestions: [
      'Viêm mô tế bào dưới da phân biệt với viêm tắc tĩnh mạch nông như thế nào?',
      'U mỡ dưới da (Lipoma) khi nào cần phẫu thuật bóc tách?',
      'Tại sao người tiểu đường lại dễ bị nhiễm trùng viêm mô tế bào chân nặng?'
    ],
    relatedHerbs: ['Kim ngân hoa', 'Bồ công anh', 'Liên kiều', 'Hoàng kỳ'],
    healthTips: ['Sát trùng cẩn thận mọi vết xước vết thương ngoài da', 'Kiểm soát đường huyết tốt để phòng ngừa nhiễm trùng mô dưới da', 'Tránh tì đè kéo dài một vị trí']
  },
  {
    id: 'skin_appendages',
    code: '11.03_APPENDAGES',
    name_vi: '11.03. Tuyến Mồ Hôi, Tuyến Bã Nhờn và Nang Lông',
    name_latin: 'Glandulae cutis, Folliculi pili et Ungues',
    name_en: 'Skin Appendages (Sweat, Sebaceous, Hair, Nails)',
    systemId: 'INTEGUMENTARY',
    gender: 'both',
    category: 'general',
    hotspot: { top: '66%', left: '57%' },
    definition: 'Các cấu trúc phụ thuộc phái sinh từ biểu bì gồm hàng triệu nang lông tóc, móng tay chân, tuyến mồ hôi và tuyến bã nhờn, đảm trách điều hòa thân nhiệt, bài tiết và làm đẹp.',
    location: 'Phân bố rải rác trên khắp bề mặt da toàn thân, đặc biệt dày đặc ở đầu mặt, nách, lòng bàn tay bàn chân.',
    illustrationUrl: '/src/assets/images/skin_photo_1791795798085.jpg',
    structures: [
      { name: 'Tuyến mồ hôi nước (Eccrine Glands - 2-4 triệu tuyến)', detail: 'Tiết mồ hôi loãng chứa nước và muối khoáng bay hơi làm mát cơ thể khi nóng.' },
      { name: 'Tuyến mồ hôi dầu (Apocrine Glands)', detail: 'Tập trung ở nách và vùng sinh dục, tiết dịch giàu protein bị vi khuẩn phân hủy tạo mùi cơ thể.' },
      { name: 'Tuyến bã nhờn (Sebaceous Glands)', detail: 'Tiết chất nhờn Sebum bôi trơn tóc, làm mềm da và ức chế nấm khuẩn phát triển.' },
      { name: 'Nang lông, Thân tóc và Móng (Keratin)', detail: 'Cấu trúc sừng cứng bảo vệ đầu ngón và che chắn da đầu khỏi ánh nắng trực tiếp.' }
    ],
    functions: [
      'Điều hòa thân nhiệt cốt lõi thông qua cơ chế tiết và bay hơi mồ hôi',
      'Tiết bã nhờn giữ ẩm chống thấm và tạo màng acid mantle bảo vệ da',
      'Bảo vệ các đầu ngón tay chân nhạy cảm khi cầm nắm thao tác lao động',
      'Đào thải một phần nhỏ muối khoáng và chất bã chuyển hóa'
    ],
    commonDiseases: ['Viêm nang lông (Mụn mủ chân lông)', 'Mụn bọc, mụn trứng cá viêm do tắc tuyến bã', 'Tăng tiết mồ hôi nách / Hôi nách', 'Rụng tóc từng mảng (Alopecia Areata)', 'Nấm móng tay chân'],
    criticalDiseases: ['Sốc nhiệt (Say nắng ác tính do liệt tuyến mồ hôi không tỏa được nhiệt)', 'Ung thư tế bào biểu mô nang lông'],
    commonSymptoms: ['Nổi các nốt mụn mủ nhỏ li ti ngay lỗ chân lông ngứa rát', 'Đổ mồ hôi đầm đìa ướt sũng áo quần dù không vận động', 'Móng giòn mủn màu vàng đục biến dạng', 'Tóc rụng nhiều thành từng mảng tròn trơn láng'],
    emergencyWarning: 'Sốt cao > 40°C, da nóng bừng khô queo không một giọt mồ hôi kèm lơ mơ mê sảng là Say nắng sốc nhiệt cần hạ thân nhiệt và cấp cứu 115 khẩn cấp!',
    redFlags: ['Sốc nhiệt ngừng tiết mồ hôi hôn mê', 'Nhiễm trùng nang lông tụ thành nhọt cụm ổ gà (Carbuncle)', 'Biến dạng móng có vệt đen dọc móng nghi ung thư dưới móng'],
    aiQuestionSuggestions: [
      'Cách trị dứt điểm viêm nang lông và mụn lưng tái phát mùa hè?',
      'Phương pháp tiêm botox hoặc cắt hạch giao cảm điều trị tăng tiết mồ hôi nách tay chân?',
      'Tại sao rụng tóc nhiều sau sinh hoặc sau khi bị sốt nặng?'
    ],
    relatedHerbs: ['Hà thủ ô đỏ (bổ huyết đen tóc)', 'Cỏ mần trầu', 'Bồ kết', 'Trà xanh', 'Lá chanh'],
    healthTips: ['Tắm rửa sạch sẽ bằng sữa tắm dịu nhẹ sau khi tập luyện ra nhiều mồ hôi', 'Uống đủ nước bù điện giải trong những ngày nắng nóng', 'Tránh thức khuya và kiêng đồ dầu mỡ']
  },

  // ==========================================
  // 12. 👁️ GIÁC QUAN (SPECIAL SENSES - 5 HỆ CON)
  // ==========================================
  {
    id: 'senses_all',
    code: '12.01_VISION',
    name_vi: '12.01. Thị Giác (Hai Mắt và Dây Thần Kinh Thị Giác)',
    name_latin: 'Organum visus et Nervus opticus',
    name_en: 'Visual System and Eyes',
    systemId: 'SPECIAL_SENSES',
    gender: 'both',
    category: 'head',
    hotspot: { top: '9%', left: '48%' },
    definition: 'Cơ quan cảm giác quan trọng nhất thu nhận hơn 80% thông tin thế giới bên ngoài; cầu mắt như một máy ảnh quang học siêu việt hội tụ ánh sáng lên võng mạc và truyền về thùy chẩm đại não.',
    location: 'Nằm trong hai hốc mắt xương sọ mặt, được bao quanh bởi mô mỡ và cơ vận nhãn.',
    illustrationUrl: '/src/assets/images/sensory_photo_1791795811321.jpg',
    structures: [
      { name: 'Giác mạc & Thủy tinh thể', detail: 'Thấu kính hội tụ trong suốt điều tiết độ cong để nhìn rõ vật ở các cự ly khác nhau.' },
      { name: 'Mống mắt & Đồng tử', detail: 'Vòng cơ màu sắc điều chỉnh khẩu độ co giãn kiểm soát lượng ánh sáng đi vào mắt.' },
      { name: 'Võng mạc (Retina) & Hoàng điểm (Macula)', detail: 'Chứa 120 triệu tế bào que (nhìn đêm) và 6 triệu tế bào nón (nhìn màu sắc chi tiết).' },
      { name: 'Dây thần kinh thị giác (Dây thần kinh sọ số II)', detail: 'Bó hơn 1 triệu sợi thần kinh dẫn truyền tín hiệu điện quang từ võng mạc về não.' }
    ],
    functions: [
      'Thu nhận ánh sáng, hình ảnh, màu sắc và chuyển động của không gian 3 chiều',
      'Định vị khoảng cách và chiều sâu trường nhìn',
      'Điều hòa nhịp sinh học ngày đêm thông qua thụ thể nhạy sáng võng mạc kích hoạt tuyến tùng'
    ],
    commonDiseases: ['Tật khúc xạ (Cận thị, viễn thị, loạn thị)', 'Đục thủy tinh thể (Cườm khô ở người già)', 'Glôcôm (Cườm nước / Tăng nhãn áp)', 'Thoái hóa hoàng điểm tuổi già (AMD)', 'Viêm kết mạc (Đau mắt đỏ)'],
    criticalDiseases: ['Bong võng mạc cấp tính', 'Glôcôm góc đóng cấp tính (nguy cơ mù vĩnh viễn trong 24h)', 'Tắc động mạch võng mạc trung tâm gây mù đột ngột'],
    commonSymptoms: ['Mắt nhìn mờ sương, nhìn đôi hoặc thấy quầng hào quang', 'Đau nhức hốc mắt dữ dội lan lên nửa đầu cùng bên', 'Thấy đốm đen ruồi bay kèm chớp sáng nhấp nháy', 'Đỏ mắt, chảy nước mắt cộm xốn'],
    emergencyWarning: 'Mắt mờ đột ngột không đau hoặc đau nhức hốc mắt dữ dội kèm buồn nôn và nhìn thấy cầu vồng quanh bóng đèn là Cấp cứu nhãn khoa khẩn trong 24h để tránh mù lòa!',
    redFlags: ['Mất thị lực đột ngột hoàn toàn một bên mắt', 'Cảm giác có màn đen che khuất một phần tầm nhìn', 'Đau nhức mắt dữ dội kèm đồng tử giãn to mất phản xạ'],
    aiQuestionSuggestions: [
      'Triệu chứng ruồi bay kèm chớp sáng trong mắt cảnh báo bệnh lý rách võng mạc như thế nào?',
      'Phẫu thuật Phaco thay thủy tinh thể nhân tạo điều trị đục thủy tinh thể có an toàn không?',
      'Quy tắc 20-20-20 bảo vệ mắt khi làm việc máy tính điện thoại?'
    ],
    relatedHerbs: ['Cúc hoa vàng', 'Kỷ tử', 'Hạt muồng (Thảo quyết minh)', 'Dầu gấc (giàu Beta-caroten)'],
    healthTips: ['Áp dụng quy tắc 20-20-20: Cứ 20 phút nhìn xa 20 feet (6m) trong 20 giây', 'Đeo kính râm chống tia UV khi ra ngoài trời nắng', 'Khám mắt định kỳ đo nhãn áp']
  },
  {
    id: 'senses_hearing',
    code: '12.02_HEARING_BALANCE',
    name_vi: '12.02. Thính Giác và Tiền Đình Thăng Bằng',
    name_latin: 'Organum auditus et Apparatus vestibularis',
    name_en: 'Auditory and Vestibular System (Ears)',
    systemId: 'SPECIAL_SENSES',
    gender: 'both',
    category: 'head',
    hotspot: { top: '11%', left: '56%' },
    definition: 'Cơ quan kép tinh vi đảm nhận đồng thời hai giác quan sống còn: thu nhận và phân tích sóng âm thanh tiếng nói (tai ngoài, giữa, ốc tai) cùng cảm nhận gia tốc tư thế thăng bằng không gian (tiền đình, ống bán khuyên).',
    location: 'Nằm trong khối xương đá của xương thái dương ở hai bên nền sọ.',
    illustrationUrl: '/src/assets/images/sensory_photo_1791795811321.jpg',
    structures: [
      { name: 'Tai ngoài (Vành tai & Ống tai ngoài)', detail: 'Hứng sóng âm và dẫn truyền đến màng nhĩ rung động.' },
      { name: 'Tai giữa & Chuỗi 3 xương con', detail: 'Xương búa, xương đe, xương bàn đạp khuếch đại lực rung động gấp 20 lần vào tai trong.' },
      { name: 'Ốc tai (Cochlea - Tai trong)', detail: 'Cấu trúc xoắn ốc chứa cơ quan Corti với hàng ngàn tế bào lông chuyển rung động cơ học thành xung thần kinh.' },
      { name: 'Hệ tiền đình (3 Ống bán khuyên & Soan nang, Cầu nang)', detail: 'Chứa nội dịch và sỏi tai cảm nhận gia tốc góc xoay đầu và thăng bằng cơ thể.' }
    ],
    functions: [
      'Thu nhận âm thanh ở dải tần số 20Hz - 20.000Hz phục vụ giao tiếp ngôn ngữ',
      'Định vị nguồn phát âm thanh trong không gian',
      'Cảm nhận vị trí đầu trong không gian và phối hợp cử động mắt - đầu thăng bằng (Phản xạ VOR)'
    ],
    commonDiseases: ['Viêm tai giữa cấp và mạn tính', 'Thủng màng nhĩ', 'Chóng mặt kịch phát lành tính do sỏi tai (BPPV)', 'Hội chứng Meniere (ù tai, ve kêu, chóng mặt)', 'Ù tai cơ năng / Giảm thính lực tuổi già'],
    criticalDiseases: ['Mất thính lực đột ngột (Điếc đột ngột - thời gian vàng 72 giờ)', 'Viêm tai xương chũm biến chứng viêm màng não hoặc áp xe não', 'U dây thần kinh thính giác số VIII'],
    commonSymptoms: ['Chóng mặt quay cuồng nhà cửa nghiêng ngả khi xoay trở đầu', 'Ù tai tiếng ve kêu hoặc tiếng còi rít liên tục trong tai', 'Nghe kém, cảm giác tai bị bít tắc đầy', 'Chảy mủ vàng hôi từ ống tai'],
    emergencyWarning: 'Đột ngột ngủ dậy thấy một bên tai điếc đặc mất hoàn toàn thính lực là Điếc đột ngột cần tiêm truyền corticoid cấp cứu trong 72 giờ đầu để cứu thính lực!',
    redFlags: ['Điếc đột ngột trong vòng vài giờ', 'Chảy mủ tai kèm sốt cao co giật cổ cứng gượng', 'Chóng mặt kèm mất phối hợp động tác yếu liệt mặt'],
    aiQuestionSuggestions: [
      'Cơn chóng mặt quay cuồng khi ngủ dậy đổi tư thế (BPPV) chữa bằng nghiệm pháp Epley ra sao?',
      'Tại sao nghe tai nghe âm lượng lớn lại phá hủy vĩnh viễn tế bào lông ốc tai?',
      'Dấu hiệu cảnh báo thủng màng nhĩ sau viêm tai giữa?'
    ],
    relatedHerbs: ['Câu đằng', 'Bạch quả (Ginkgo Biloba)', 'Cúc hoa', 'Thạch xương bồ'],
    healthTips: ['Áp dụng quy tắc nghe 60-60: Không nghe quá 60% âm lượng tối đa và không quá 60 phút liên tục', 'Không dùng tăm bông ngoáy sâu vào ống tai gây thủng màng nhĩ', 'Khám ngay khi có triệu chứng ù tai đột ngột']
  },
  {
    id: 'senses_nose',
    code: '12.03_OLFACTORY',
    name_vi: '12.03. Khứu Giác (Mũi và Niêm Mạc Khứu Giác)',
    name_latin: 'Organum olfactus et Nervus olfactorius',
    name_en: 'Olfactory System and Nose',
    systemId: 'SPECIAL_SENSES',
    gender: 'both',
    category: 'head',
    hotspot: { top: '11%', left: '50%' },
    definition: 'Giác quan nguyên thủy kết nối trực tiếp với hệ viền cảm xúc não bộ; các thụ thể khứu giác ở trần hốc mũi có khả năng nhận diện và phân biệt hơn 1.000 tỷ mùi hương khác nhau trong không khí.',
    location: 'Nằm ở nóc vòm hốc mũi, ngay dưới mảnh sàng của xương bướm sọ não.',
    illustrationUrl: '/src/assets/images/sensory_photo_1791795811321.jpg',
    structures: [
      { name: 'Vùng niêm mạc khứu giác (Vùng vàng)', detail: 'Diện tích khoảng 5cm² phủ đầy 10-20 triệu tế bào thần kinh thụ cảm khứu giác có lông nhận cảm.' },
      { name: 'Mảnh sàng xương trán - bướm', detail: 'Tấm xương có nhiều lỗ nhỏ cho các sợi thần kinh khứu giác xuyên qua lên não.' },
      { name: 'Hành khứu (Olfactory Bulb)', detail: 'Trạm chuyển tiếp xung động thần kinh đầu tiên nằm ở mặt dưới thùy trán.' },
      { name: 'Đường dẫn truyền về Hệ viền (Limbic System)', detail: 'Truyền thẳng về hạch hạnh nhân và hồi hải mã khơi gợi cảm xúc và ký ức sâu sắc mà không qua đồi thị.' }
    ],
    functions: [
      'Nhận diện các phân tử mùi hương bay hơi trong không khí',
      'Cảnh báo nguy hiểm sinh tồn (ngửi thấy mùi khói cháy, rò rỉ khí gas, thức ăn thiu thối)',
      'Phối hợp cùng vị giác tạo nên cảm nhận hương vị ẩm thực phong phú',
      'Khơi gợi cảm xúc gắn kết và ký ức hoài niệm trong não bộ'
    ],
    commonDiseases: ['Mất khứu giác hoàn toàn (Anosmia sau nhiễm virus cúm, Covid-19)', 'Giảm khứu giác do viêm xoang hoặc polyp mũi', 'Loạn khứu giác (ngửi mùi thơm thành mùi khét thối)', 'Ảo khứu (ngửi thấy mùi không có thật)'],
    criticalDiseases: ['Gãy vỡ mảnh sàng sọ não rò rỉ dịch não tủy qua mũi (kèm mất khứu giác vĩnh viễn)', 'U màng não rãnh khứu giác chèn ép thùy trán'],
    commonSymptoms: ['Mất hoàn toàn khả năng ngửi mùi, ăn uống thấy nhạt nhẽo vô vị', 'Ngạt tắc mũi liên tục kèm chảy nước mũi', 'Chảy nước trong veo nhỏ giọt từ một bên mũi sau va đập đầu'],
    emergencyWarning: 'Sau chấn thương đầu có nước trong veo chảy liên tục từ mũi ra (Rò dịch não tủy) kèm mất khứu giác là nguy cơ Viêm màng não mủ cấp cứu ngoại thần kinh khẩn!',
    redFlags: ['Chảy dịch trong chảy thành giọt ở mũi sau ngã đập đầu', 'Mất khứu giác một bên tiến triển kèm đau đầu thay đổi tính tình', 'Ngửi thấy mùi khét bất thường trước cơn co giật'],
    aiQuestionSuggestions: [
      'Bài tập ngửi 4 mùi hương (hoa hồng, chanh, đinh hương, bạch đàn) phục hồi khứu giác sau virus thế nào?',
      'Phân biệt chảy nước mũi do viêm xoang và rò rỉ dịch não tủy qua mũi?',
      'Tại sao mất khứu giác lại làm mất đi phần lớn cảm giác ngon miệng khi ăn uống?'
    ],
    relatedHerbs: ['Bạc hà', 'Tân di hoa', 'Kinh giới', 'Bạch chỉ'],
    healthTips: ['Kiểm tra lắp đặt chuông báo rò rỉ khí gas trong nhà nếu bị suy giảm khứu giác', 'Tập luyện ngửi các loại tinh dầu tự nhiên để rèn luyện đường dẫn truyền thần kinh khứu giác']
  },
  {
    id: 'senses_tongue',
    code: '12.04_GUSTATORY',
    name_vi: '12.04. Vị Giác (Lưỡi và Gai Vị Giác)',
    name_latin: 'Organum gustus et Papillae linguales',
    name_en: 'Gustatory System and Tongue',
    systemId: 'SPECIAL_SENSES',
    gender: 'both',
    category: 'head',
    hotspot: { top: '14%', left: '50%' },
    definition: 'Hệ thống cảm nhận hóa học tiếp xúc gồm khoảng 10.000 nụ vị giác nằm trên các nhú lưỡi, phân tích và phân biệt 5 vị cơ bản giúp lựa chọn dinh dưỡng an toàn và kích thích tiêu hóa.',
    location: 'Bao phủ mặt lưng lưỡi, vòm khẩu cái mềm và nắp thanh môn.',
    illustrationUrl: '/src/assets/images/sensory_photo_1791795811321.jpg',
    structures: [
      { name: '4 Loại nhú lưỡi (Papillae)', detail: 'Nhú đài (xếp chữ V ở đáy lưỡi), nhú nấm (ở đầu và rìa lưỡi), nhú lá và nhú chỉ (cảm nhận cơ học).' },
      { name: '10.000 Nụ vị giác (Taste Buds)', detail: 'Chứa các tế bào cảm nhận vị giác thay mới chu kỳ 10-14 ngày một lần.' },
      { name: '5 Vị cơ bản', detail: 'Ngọt (năng lượng đường), Mặn (điện giải natri), Chua (acid), Đắng (cảnh báo độc chất), Umami (đạm acid amin glutamate).' },
      { name: 'Dây thần kinh sọ VII, IX và X', detail: 'Dây VII chi phối 2/3 trước lưỡi; Dây IX chi phối 1/3 sau lưỡi; Dây X chi phối vùng nắp thanh quản.' }
    ],
    functions: [
      'Nhận diện các phân tử hòa tan trong nước bọt để xác định phẩm chất thức ăn',
      'Kích hoạt phản xạ tiết nước bọt và dịch vị dạ dày chuẩn bị tiêu hóa',
      'Phản xạ nôn tống xuất thức ăn ôi thiu độc hại có vị đắng gắt'
    ],
    commonDiseases: ['Mất vị giác (Ageusia sau nhiễm virus)', 'Rối loạn vị giác (miệng đắng, miệng chua hoặc vị kim loại)', 'Viêm lưỡi bản đồ', 'Nấm miệng (Tưa lưỡi Candida)', 'Hội chứng bỏng rát miệng'],
    criticalDiseases: ['Ung thư biểu mô tế bào vảy ở lưỡi (hay gặp ở bờ bên lưỡi)', 'Liệt dây thần kinh sọ số VII hoặc IX'],
    commonSymptoms: ['Không cảm nhận được vị mặn ngọt khi ăn', 'Miệng luôn có vị đắng ngắt hoặc tanh kim loại khó chịu', 'Vết loét cứng đau rát bờ bên lưỡi kéo dài', 'Mảng trắng bám chắc trên mặt lưng lưỡi'],
    emergencyWarning: 'Vết loét cứng ở bờ bên lưỡi chảy máu, không đau nhưng to nhanh trên 3 tuần ở người hay hút thuốc uống rượu là Ung thư lưỡi cần sinh thiết ngay!',
    redFlags: ['Khối loét sùi ở lưỡi lâu lành trên 3 tuần', 'Cứng lưỡi khó cử động nuốt nói khó', 'Mất vị giác kèm méo mặt một bên'],
    aiQuestionSuggestions: [
      'Miệng thường xuyên có vị đắng hoặc chua là dấu hiệu của bệnh trào ngược hay bệnh gan mật?',
      'Lưỡi bản đồ có nguy hiểm không và làm sao để giảm rát khi ăn đồ cay nóng?',
      'Dấu hiệu nhận biết sớm ung thư lưỡi qua các tổn thương niêm mạc miệng?'
    ],
    relatedHerbs: ['Cúc hoa', 'Hoàng liên', 'Trà xanh', 'Sinh địa'],
    healthTips: ['Vệ sinh cạo nhẹ mặt lưỡi khi đánh răng hàng ngày', 'Uống đủ nước để miệng không bị khô thiếu nước bọt', 'Hạn chế ăn đồ ăn quá cay nóng làm bỏng tổn thương nụ vị giác']
  },
  {
    id: 'senses_tactile',
    code: '12.05_TACTILE',
    name_vi: '12.05. Xúc Giác và Thụ Thể Da Toàn Thân',
    name_latin: 'Receptores cutanei et Tactus',
    name_en: 'Tactile and Cutaneous Receptors',
    systemId: 'SPECIAL_SENSES',
    gender: 'both',
    category: 'limbs',
    hotspot: { top: '38%', left: '24%' },
    definition: 'Mạng lưới hàng triệu thụ thể thần kinh chuyên biệt phân bố trên khắp bề mặt da toàn thân, tiếp nhận và mã hóa các kích thích va chạm cơ học, rung động, nhiệt độ nóng lạnh và cảm giác đau cảnh báo nguy hiểm.',
    location: 'Rải rác khắp da toàn thân, tập trung với mật độ dày đặc nhất ở đầu ngón tay, môi, lưỡi và lòng bàn chân.',
    illustrationUrl: '/src/assets/images/sensory_photo_1791795811321.jpg',
    structures: [
      { name: 'Tiểu thể Meissner & Đĩa Merkel', detail: 'Nằm nông ở nhú trung bì cảm nhận va chạm tinh tế, bề mặt nhẵn nhụi hoặc thô ráp.' },
      { name: 'Tiểu thể Pacini & Tiểu thể Ruffini', detail: 'Nằm sâu ở hạ bì cảm nhận áp lực đè ép mạnh, độ căng da và rung động tần số cao.' },
      { name: 'Thụ thể nhiệt nóng và lạnh', detail: 'Các đầu mút thần kinh tự do phân biệt nhiệt độ môi trường từ 10°C đến 45°C.' },
      { name: 'Thụ thể cảm giác đau (Nociceptors)', detail: 'Báo động tức thời các tổn thương cơ học, hóa chất hoặc nhiệt độ cực đoan phá hủy mô.' }
    ],
    functions: [
      'Cung cấp thông tin xúc giác tinh vi giúp bàn tay cầm nắm, thao tác khéo léo và đọc chữ nổi Braille',
      'Nhận biết nhiệt độ môi trường kích hoạt phản xạ co giãn mạch máu và run cơ giữ ấm',
      'Phát tín hiệu đau kích hoạt cung phản xạ rút tay tức thời bảo vệ cơ thể khỏi nguy hiểm'
    ],
    commonDiseases: ['Mất cảm giác xúc giác đầu chi do biến chứng thần kinh đái tháo đường', 'Tăng cảm giác đau (Hyperalgesia)', 'Đau thần kinh hậu zona (đau rát bỏng dù chỉ chạm nhẹ vạt áo)', 'Bệnh phong (Cùi làm mất cảm giác đau dẫn đến tàn phế chi)'],
    criticalDiseases: ['Hội chứng bàn chân đái tháo đường mất cảm giác dẫn đến loét hoại tử cắt cụt chi', 'Tổn thương cột sau tủy sống gây mất cảm giác sâu bản thể'],
    commonSymptoms: ['Tê bì mất cảm giác như đi trên đệm bông ở lòng bàn chân', 'Châm chích như kiến bò hoặc kim châm ở đầu ngón tay', 'Đau rát bỏng da dữ dội khi chạm nhẹ (Allodynia)', 'Không cảm nhận được nóng lạnh dẫn đến dễ bị bỏng'],
    emergencyWarning: 'Vết thương hoặc vết loét ở bàn chân người tiểu đường chảy mủ hôi thối do mất cảm giác đau là Hoại tử bàn chân cấp cứu tránh nguy cơ cắt cụt chân!',
    redFlags: ['Mất hoàn toàn cảm giác đau và nóng lạnh ở hai bàn chân', 'Vết loét bàn chân không đau nhưng lan rộng thâm tím', 'Tê bì yếu cơ hai chân lan nhanh lên trên'],
    aiQuestionSuggestions: [
      'Tại sao bệnh nhân tiểu đường cần kiểm tra lòng bàn chân mỗi ngày bằng gương soi?',
      'Cơn đau rát bỏng thần kinh sau zona (Herpes Zoster) điều trị bằng thuốc gì?',
      'Cách massage kích thích phục hồi thụ thể xúc giác sau chấn thương dây thần kinh?'
    ],
    relatedHerbs: ['Ngải cứu', 'Thiên niên kiện', 'Dây đau xương', 'Xuyên khung', 'Gừng tươi'],
    healthTips: ['Bệnh nhân tiểu đường luôn đi giày dép vừa vặn, không đi chân trần trên nền đá', 'Kiểm tra nhiệt độ nước tắm bằng cùi chỏ tay trước khi ngâm mình', 'Bổ sung vitamin nhóm B']
  }
];
