import React, { useEffect, useRef } from 'react';

export type HumanPoseType =
  | 'cat_cow'
  | 'child_pose'
  | 'bridge'
  | 'cobra'
  | 'knee_hug'
  | 'savasana'
  | 'seated_meditation'
  | 'neck_shoulder'
  | 'standing_reach'
  | 'standing_qigong'
  | 'walking'
  | 'squat'
  | 'calf_raise'
  | 'wall_pushup'
  | 'downward_dog'
  | 'forward_fold'
  | 'leg_rehab'
  | 'wrist_hand'
  | 'lying_side'
  | 'default';

interface HumanPoseIllustrationProps {
  type: HumanPoseType | string;
  isTimerRunning: boolean;
}

const SKIN = '#f6cfb2';
const SKIN_STROKE = '#c58863';
const HAIR = '#134e4a';
const TOP = '#0d9488';
const TOP_LIGHT = '#14b8a6';
const PANTS = '#065f46';
const PANTS_BACK = '#044e3b';
const ACCENT = '#f59e0b';

export function inferPoseTypeFromStep(
  stepText: string,
  exerciseId?: string,
  category?: string
): HumanPoseType {
  const s = (stepText || '').toLowerCase();

  if (s.includes('mèo') || s.includes('cat-cow') || s.includes('cat cow') || s.includes('luồn kim')) {
    return 'cat_cow';
  }
  if (s.includes('em bé') || s.includes('child pose') || s.includes('balasana')) {
    return 'child_pose';
  }
  if (s.includes('cây cầu') || s.includes('bridge') || s.includes('nâng hông')) {
    return 'bridge';
  }
  if (s.includes('rắn hổ mang') || s.includes('cobra') || s.includes('tấm ván')) {
    return 'cobra';
  }
  if (s.includes('chó úp mặt') || s.includes('downward dog')) {
    return 'downward_dog';
  }
  if (
    s.includes('ôm gối') ||
    s.includes('ép gối') ||
    s.includes('knee-to-chest') ||
    s.includes('apanasana') ||
    s.includes('hình lê') ||
    s.includes('bồ câu')
  ) {
    return 'knee_hug';
  }
  if (s.includes('cúi gập') || s.includes('cánh bướm') || s.includes('padahastasana') || s.includes('butterfly')) {
    return 'forward_fold';
  }
  if (s.includes('savasana')) {
    return 'savasana';
  }
  if (s.includes('brandt') || s.includes('nằm nghiêng') || s.includes('mép giường')) {
    return 'lying_side';
  }
  if (s.includes('squat') || s.includes('đứng lên ngồi xuống')) {
    return 'squat';
  }
  if (s.includes('chống đẩy tường') || s.includes('wall push')) {
    return 'wall_pushup';
  }
  if (s.includes('nhón gót') || s.includes('calf raise') || s.includes('gót - mũi') || s.includes('thăng bằng đứng')) {
    return 'calf_raise';
  }
  if (s.includes('đi bộ') || s.includes('walk') || s.includes('nâng cao đùi')) {
    return 'walking';
  }
  if (
    s.includes('cổ tay') ||
    s.includes('bàn tay') ||
    s.includes('ngón tay') ||
    s.includes('đại lăng') ||
    s.includes('nội quan')
  ) {
    return 'wrist_hand';
  }
  if (
    s.includes('gối') ||
    s.includes('nâng chân') ||
    s.includes('cơ đùi') ||
    s.includes('cổ chân') ||
    s.includes('gác chân') ||
    s.includes('bắp chân')
  ) {
    return 'leg_rehab';
  }
  if (
    s.includes('nghiêng đầu') ||
    s.includes('khớp vai') ||
    s.includes('cổ') ||
    s.includes('gáy') ||
    s.includes('đảo mắt') ||
    s.includes('hốc mắt') ||
    s.includes('chớp mắt') ||
    s.includes('mặt bò') ||
    s.includes('ngắm trăng') ||
    s.includes('xoay đầu')
  ) {
    return 'neck_shoulder';
  }
  if (
    s.includes('vươn tay') ||
    s.includes('kình thiên') ||
    s.includes('thác thiên') ||
    s.includes('mở rộng lồng ngực') ||
    s.includes('giãn cơ') ||
    s.includes('liên sườn') ||
    s.includes('điều lý tỳ vị')
  ) {
    return 'standing_reach';
  }
  if (
    s.includes('bát đoạn cẩm') ||
    s.includes('khai cung') ||
    s.includes('đứng tấn') ||
    s.includes('chiến binh') ||
    s.includes('cầu nguyện') ||
    s.includes('vỗ tay') ||
    s.includes('xoay khớp')
  ) {
    return 'standing_qigong';
  }
  if (s.includes('xoa bụng') || s.includes('trung quản') || s.includes('nằm ngửa co gối') || s.includes('sàn chậu')) {
    return 'savasana';
  }
  if (
    s.includes('ngồi') ||
    s.includes('thiền') ||
    s.includes('thở') ||
    s.includes('hít') ||
    s.includes('thu thế') ||
    s.includes('quán chiếu') ||
    s.includes('cơ hoành') ||
    s.includes('chúm môi')
  ) {
    return 'seated_meditation';
  }

  if (exerciseId === 'ex-hand-wrist') return 'wrist_hand';
  if (exerciseId === 'ex-knee-joints') return 'leg_rehab';
  if (exerciseId === 'ex-neck-shoulder' || exerciseId === 'ex-eye-relaxation') return 'neck_shoulder';
  if (exerciseId === 'ex-brisk-walking') return 'walking';
  if (exerciseId === 'ex-digestive-massage' || exerciseId === 'ex-pelvic-kegel') return 'savasana';
  if (category === 'thothieng') return 'seated_meditation';
  if (category === 'timmach') return 'standing_qigong';
  if (category === 'dotcalo') return 'standing_reach';

  return 'seated_meditation';
}

function MatFloor() {
  return (
    <g>
      <rect x="20" y="88" width="180" height="4.5" rx="2.25" fill="#a7f3d0" opacity="0.85" />
      <line x1="20" y1="88" x2="200" y2="88" stroke="#059669" strokeWidth="1" opacity="0.45" />
    </g>
  );
}

/**
 * Reusable anatomical head with hair cap so head direction is always unmistakable.
 */
function HumanHead({
  cx,
  cy,
  r = 7.5,
  facing = 'front',
}: {
  cx: number;
  cy: number;
  r?: number;
  facing?: 'front' | 'left' | 'right' | 'up' | 'down';
}) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={SKIN} stroke={SKIN_STROKE} strokeWidth="0.9" />
      {facing === 'front' && (
        <>
          <path
            d={`M ${cx - r} ${cy - 1} A ${r} ${r} 0 0 1 ${cx + r} ${cy - 1} Q ${cx} ${cy - r * 0.45} ${cx - r} ${cy - 1} Z`}
            fill={HAIR}
          />
          <circle cx={cx - 2.3} cy={cy + 0.8} r="0.8" fill="#1e293b" opacity="0.65" />
          <circle cx={cx + 2.3} cy={cy + 0.8} r="0.8" fill="#1e293b" opacity="0.65" />
          <path d={`M ${cx - 1.8} ${cy + 3.4} Q ${cx} ${cy + 4.4} ${cx + 1.8} ${cy + 3.4}`} fill="none" stroke="#9a5b3c" strokeWidth="0.8" strokeLinecap="round" />
        </>
      )}
      {facing === 'left' && (
        <>
          <path
            d={`M ${cx - r + 1.2} ${cy - 2.5} A ${r} ${r} 0 1 1 ${cx + 2.5} ${cy + r - 1} Q ${cx + 2} ${cy} ${cx - r + 1.2} ${cy - 2.5} Z`}
            fill={HAIR}
          />
          <circle cx={cx + r * 0.62} cy={cy - r * 0.65} r="2.7" fill={HAIR} />
          <circle cx={cx - 3.3} cy={cy + 0.5} r="0.85" fill="#1e293b" opacity="0.65" />
        </>
      )}
      {facing === 'right' && (
        <>
          <path
            d={`M ${cx + r - 1.2} ${cy - 2.5} A ${r} ${r} 0 1 0 ${cx - 2.5} ${cy + r - 1} Q ${cx - 2} ${cy} ${cx + r - 1.2} ${cy - 2.5} Z`}
            fill={HAIR}
          />
          <circle cx={cx - r * 0.62} cy={cy - r * 0.65} r="2.7" fill={HAIR} />
          <circle cx={cx + 3.3} cy={cy + 0.5} r="0.85" fill="#1e293b" opacity="0.65" />
        </>
      )}
      {facing === 'up' && (
        <>
          <path
            d={`M ${cx - r} ${cy + 1} A ${r} ${r} 0 0 0 ${cx + r} ${cy + 1} Q ${cx} ${cy + 3} ${cx - r} ${cy + 1} Z`}
            fill={HAIR}
          />
          <circle cx={cx - 2} cy={cy - 1.5} r="0.8" fill="#1e293b" opacity="0.6" />
        </>
      )}
      {facing === 'down' && (
        <>
          <path
            d={`M ${cx - r} ${cy - 1} A ${r} ${r} 0 0 1 ${cx + r} ${cy - 1} Q ${cx} ${cy + 1} ${cx - r} ${cy - 1} Z`}
            fill={HAIR}
          />
        </>
      )}
    </g>
  );
}

export default function HumanPoseIllustration({
  type,
  isTimerRunning,
}: HumanPoseIllustrationProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    try {
      if (isTimerRunning) {
        svg.unpauseAnimations?.();
      } else {
        svg.pauseAnimations?.();
      }
    } catch {
      // Safe fallback for environments without SMIL pause API
    }
  }, [isTimerRunning, type]);

  const pose = (type || 'seated_meditation') as HumanPoseType;

  return (
    <div className="relative w-full max-w-[270px] h-[92px] sm:h-[104px] flex items-center justify-center">
      <svg
        ref={svgRef}
        viewBox="0 0 220 100"
        className="w-full h-full drop-shadow-xs overflow-visible"
        aria-hidden="true"
      >
        <MatFloor />

        {/* 1. CAT-COW: Full person on hands & knees with animated curved torso + head */}
        {pose === 'cat_cow' && (
          <g>
            {/* Back thigh & shin (depth) */}
            <path d="M 142 52 L 146 84 L 166 85" fill="none" stroke={PANTS_BACK} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            {/* Back arm (depth) */}
            <path d="M 80 51 L 78 84 L 70 86" fill="none" stroke={SKIN_STROKE} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

            {/* Animated Human Spine / Torso */}
            <path
              d="M 76 50 Q 110 34 143 51"
              fill="none"
              stroke={TOP}
              strokeWidth="14"
              strokeLinecap="round"
            >
              <animate
                attributeName="d"
                dur="4.4s"
                repeatCount="indefinite"
                values="
                  M 76 50 Q 110 31 143 51;
                  M 76 52 Q 110 66 143 52;
                  M 76 50 Q 110 31 143 51
                "
              />
            </path>
            {/* Subtle highlight along back */}
            <path
              d="M 79 47 Q 110 31 141 48"
              fill="none"
              stroke={TOP_LIGHT}
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.7"
            >
              <animate
                attributeName="d"
                dur="4.4s"
                repeatCount="indefinite"
                values="
                  M 79 47 Q 110 28 141 48;
                  M 79 49 Q 110 63 141 49;
                  M 79 47 Q 110 28 141 48
                "
              />
            </path>

            {/* Front thigh, knee & foot */}
            <path d="M 142 52 L 142 84 L 164 85" fill="none" stroke={PANTS} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="166" cy="85" rx="4" ry="2.2" fill={SKIN} />

            {/* Front supporting arm & palm */}
            <path d="M 75 51 L 73 84 L 64 86" fill="none" stroke={SKIN} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 75 51 L 73 84 L 64 86" fill="none" stroke={SKIN_STROKE} strokeWidth="0.9" strokeLinecap="round" />

            {/* Neck & Head moving smoothly with Cat-Cow */}
            <g>
              <animateTransform
                attributeName="transform"
                type="translate"
                dur="4.4s"
                repeatCount="indefinite"
                values="0 7; 0 -5; 0 7"
              />
              <line x1="74" y1="50" x2="62" y2="45" stroke={SKIN} strokeWidth="6" strokeLinecap="round" />
              <HumanHead cx={57} cy={43} r={8} facing="left" />
            </g>

            {/* Warm breath/spine alignment ring */}
            <circle cx="110" cy="40" r="3" fill={ACCENT} opacity="0.85">
              <animate attributeName="cy" dur="4.4s" repeatCount="indefinite" values="31; 54; 31" />
            </circle>
          </g>
        )}

        {/* 2. CHILD POSE: Kneeling, hips on heels, torso folded, arms forward */}
        {pose === 'child_pose' && (
          <g>
            {/* Shins & feet on mat */}
            <path d="M 134 83 L 164 85" fill="none" stroke={PANTS} strokeWidth="8.5" strokeLinecap="round" />
            <ellipse cx="166" cy="85" rx="4" ry="2.3" fill={SKIN} />
            {/* Thighs tucked */}
            <path d="M 150 67 L 132 82" fill="none" stroke={PANTS} strokeWidth="10" strokeLinecap="round" />

            {/* Gentle breathing torso */}
            <g>
              <animateTransform
                attributeName="transform"
                type="scale"
                additive="sum"
                dur="4.5s"
                repeatCount="indefinite"
                values="1 1; 1 1.03; 1 1"
              />
              {/* Extended arm along mat */}
              <path d="M 92 73 L 48 85" fill="none" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />
              <ellipse cx="46" cy="85.5" rx="4" ry="2" fill={SKIN} />
              {/* Rounded torso */}
              <path
                d="M 150 67 C 142 52, 114 55, 92 72"
                fill="none"
                stroke={TOP}
                strokeWidth="15"
                strokeLinecap="round"
              />
              <path
                d="M 148 64 C 140 50, 114 53, 94 69"
                fill="none"
                stroke={TOP_LIGHT}
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.65"
              />
            </g>

            {/* Forehead resting gently near mat */}
            <HumanHead cx={77} cy={78} r={7.5} facing="down" />

            {/* Soft lumbar relaxation pulse */}
            <circle cx="122" cy="50" r="2.8" fill={ACCENT} opacity="0.85">
              <animate attributeName="opacity" dur="4.5s" repeatCount="indefinite" values="0.4;0.95;0.4" />
            </circle>
          </g>
        )}

        {/* 3. BRIDGE: Supine person with bent knees lifting pelvis smoothly */}
        {pose === 'bridge' && (
          <g>
            {/* Head & Neck grounded on mat */}
            <HumanHead cx={49} cy={79} r={7.5} facing="up" />
            <line x1="56" y1="81" x2="65" y2="82" stroke={SKIN} strokeWidth="5.5" strokeLinecap="round" />

            {/* Planted back arm along mat */}
            <path d="M 68 83 L 106 85" fill="none" stroke={SKIN} strokeWidth="4.8" strokeLinecap="round" />

            {/* Animated Thigh + Torso Bridge */}
            {/* Back leg for depth */}
            <path d="M 116 58 L 143 52 L 154 85" fill="none" stroke={PANTS_BACK} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round">
              <animate
                attributeName="d"
                dur="3.6s"
                repeatCount="indefinite"
                values="
                  M 116 55 L 143 49 L 154 85;
                  M 116 78 L 143 51 L 154 85;
                  M 116 55 L 143 49 L 154 85
                "
              />
            </path>

            {/* Torso lifting from shoulders */}
            <path d="M 68 80 L 116 55" fill="none" stroke={TOP} strokeWidth="14" strokeLinecap="round">
              <animate
                attributeName="d"
                dur="3.6s"
                repeatCount="indefinite"
                values="
                  M 68 80 L 116 55;
                  M 68 80 L 116 79;
                  M 68 80 L 116 55
                "
              />
            </path>

            {/* Front leg & planted foot */}
            <path d="M 116 55 L 140 50 L 150 85" fill="none" stroke={PANTS} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round">
              <animate
                attributeName="d"
                dur="3.6s"
                repeatCount="indefinite"
                values="
                  M 116 55 L 140 50 L 150 85;
                  M 116 79 L 140 52 L 150 85;
                  M 116 55 L 140 50 L 150 85
                "
              />
            </path>
            <ellipse cx="152" cy="85.5" rx="4.5" ry="2.3" fill={SKIN} />

            {/* Front arm resting on mat */}
            <path d="M 68 83 L 104 85.5" fill="none" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />

            <circle cx="116" cy="53" r="3" fill={ACCENT}>
              <animate attributeName="cy" dur="3.6s" repeatCount="indefinite" values="53; 77; 53" />
            </circle>
          </g>
        )}

        {/* 4. COBRA: Prone person lifting upper chest gently with elbows bent */}
        {pose === 'cobra' && (
          <g>
            {/* Legs resting flat back on mat */}
            <path d="M 116 82 L 172 84" fill="none" stroke={PANTS} strokeWidth="9" strokeLinecap="round" />
            <ellipse cx="174" cy="85" rx="4.5" ry="2.2" fill={SKIN} />

            {/* Animated lifted torso */}
            <path
              d="M 118 81 C 100 81, 88 68, 76 52"
              fill="none"
              stroke={TOP}
              strokeWidth="14"
              strokeLinecap="round"
            >
              <animate
                attributeName="d"
                dur="4.4s"
                repeatCount="indefinite"
                values="
                  M 118 81 C 100 81, 88 68, 76 52;
                  M 118 81 C 100 81, 88 76, 76 70;
                  M 118 81 C 100 81, 88 68, 76 52
                "
              />
            </path>

            {/* Head lifting smoothly */}
            <g>
              <animateTransform
                attributeName="transform"
                type="translate"
                dur="4.4s"
                repeatCount="indefinite"
                values="0 0; 0 18; 0 0"
              />
              <line x1="76" y1="52" x2="70" y2="43" stroke={SKIN} strokeWidth="5.5" strokeLinecap="round" />
              <HumanHead cx={66} cy={38} r={7.5} facing="left" />
            </g>

            {/* Supporting bent arm & palm */}
            <path d="M 78 55 L 88 74 L 74 85" fill="none" stroke={SKIN} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
              <animate
                attributeName="d"
                dur="4.4s"
                repeatCount="indefinite"
                values="
                  M 78 55 L 88 74 L 74 85;
                  M 78 72 L 90 79 L 74 85;
                  M 78 55 L 88 74 L 74 85
                "
              />
            </path>
            <ellipse cx="72" cy="85.5" rx="4" ry="2" fill={SKIN} />
          </g>
        )}

        {/* 5. KNEE HUG: Supine person hugging knees toward chest */}
        {pose === 'knee_hug' && (
          <g>
            <g>
              <animateTransform
                attributeName="transform"
                type="rotate"
                dur="4s"
                repeatCount="indefinite"
                values="-2 95 82; 2 95 82; -2 95 82"
              />
              {/* Head & Neck on mat */}
              <HumanHead cx={52} cy={78} r={7.5} facing="up" />
              <line x1="59" y1="80" x2="67" y2="81" stroke={SKIN} strokeWidth="5.5" strokeLinecap="round" />

              {/* Supine Torso */}
              <path d="M 68 81 L 116 80" fill="none" stroke={TOP} strokeWidth="14" strokeLinecap="round" />

              {/* Back leg tucked */}
              <path d="M 116 79 L 101 55 L 122 61" fill="none" stroke={PANTS_BACK} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
              {/* Front leg tucked to chest */}
              <path d="M 116 80 L 97 56 L 120 64" fill="none" stroke={PANTS} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
              <ellipse cx="122" cy="65" rx="3.5" ry="2.3" fill={SKIN} />

              {/* Arm hugging around shin/knee */}
              <path d="M 70 80 L 82 65 L 98 58" fill="none" stroke={SKIN} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="99" cy="58" r="2.8" fill={SKIN} />
            </g>
          </g>
        )}

        {/* 6. SAVASANA: Relaxed supine human figure with slow breathing */}
        {pose === 'savasana' && (
          <g>
            {/* Head & Neck resting comfortably */}
            <HumanHead cx={48} cy={79} r={7.5} facing="up" />
            <line x1="55" y1="81" x2="64" y2="82" stroke={SKIN} strokeWidth="5.5" strokeLinecap="round" />

            {/* Legs extended flat */}
            <path d="M 116 82 L 172 84" fill="none" stroke={PANTS} strokeWidth="9.5" strokeLinecap="round" />
            <ellipse cx="174" cy="83" rx="2.8" ry="4" fill={SKIN} />

            {/* Torso with gentle chest/belly rise */}
            <path d="M 65 81 L 116 82" fill="none" stroke={TOP} strokeWidth="14.5" strokeLinecap="round" />

            {/* Relaxed arm by side */}
            <path d="M 68 83 L 106 85.5" fill="none" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />

            {/* Soft diaphragmatic breathing wave */}
            <ellipse cx="94" cy="73" rx="11" ry="4.5" fill="none" stroke={ACCENT} strokeWidth="1.6" opacity="0.75">
              <animate attributeName="ry" dur="5s" repeatCount="indefinite" values="3; 7.5; 3" />
              <animate attributeName="opacity" dur="5s" repeatCount="indefinite" values="0.85; 0.25; 0.85" />
            </ellipse>
          </g>
        )}

        {/* 7. SEATED MEDITATION: Cross-legged person with rhythmic breath */}
        {pose === 'seated_meditation' && (
          <g>
            {/* Crossed legs */}
            <path d="M 110 77 L 83 84 L 110 85" fill="none" stroke={PANTS_BACK} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 110 77 L 137 84 L 108 85" fill="none" stroke={PANTS} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />

            {/* Torso */}
            <path d="M 96 47 L 124 47 L 120 76 L 100 76 Z" fill={TOP} stroke={TOP} strokeWidth="4" strokeLinejoin="round" />

            {/* Relaxed arms & hands on knees */}
            <path d="M 95 49 L 85 65 L 86 79" fill="none" stroke={SKIN} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 125 49 L 135 65 L 134 79" fill="none" stroke={SKIN} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="86" cy="80" r="2.8" fill={SKIN} />
            <circle cx="134" cy="80" r="2.8" fill={SKIN} />

            {/* Neck & Head */}
            <line x1="110" y1="45" x2="110" y2="38" stroke={SKIN} strokeWidth="5.5" strokeLinecap="round" />
            <HumanHead cx={110} cy={30} r={8.5} facing="front" />

            {/* Calm breathing ring at diaphragm */}
            <circle cx="110" cy="61" r="8" fill="none" stroke={ACCENT} strokeWidth="1.6" opacity="0.75">
              <animate attributeName="r" dur="5s" repeatCount="indefinite" values="5; 12; 5" />
              <animate attributeName="opacity" dur="5s" repeatCount="indefinite" values="0.85; 0.2; 0.85" />
            </circle>
          </g>
        )}

        {/* 8. NECK & SHOULDER: Seated person gently tilting head / rolling shoulders */}
        {pose === 'neck_shoulder' && (
          <g>
            {/* Crossed legs */}
            <path d="M 110 77 L 83 84 L 110 85" fill="none" stroke={PANTS_BACK} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 110 77 L 137 84 L 108 85" fill="none" stroke={PANTS} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />

            {/* Torso */}
            <path d="M 95 47 L 125 47 L 120 76 L 100 76 Z" fill={TOP} stroke={TOP} strokeWidth="4" strokeLinejoin="round" />

            {/* Shoulders & Arms rolling subtly */}
            <g>
              <animateTransform attributeName="transform" type="translate" dur="4s" repeatCount="indefinite" values="0 0; 0 -2.5; 0 0" />
              <path d="M 94 49 L 85 65 L 87 79" fill="none" stroke={SKIN} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 126 49 L 135 65 L 133 79" fill="none" stroke={SKIN} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </g>

            {/* Gently tilting Neck & Head */}
            <g transform="translate(110, 44)">
              <g>
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  dur="4.8s"
                  repeatCount="indefinite"
                  values="-14 0 0; 0 0 0; 14 0 0; 0 0 0; -14 0 0"
                />
                <line x1="0" y1="0" x2="0" y2="-7" stroke={SKIN} strokeWidth="5.5" strokeLinecap="round" />
                <HumanHead cx={0} cy={-15} r={8.5} facing="front" />
              </g>
            </g>

            {/* Gentle stretch arcs beside neck */}
            <path d="M 95 25 Q 90 31 94 37" fill="none" stroke={ACCENT} strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
            <path d="M 125 25 Q 130 31 126 37" fill="none" stroke={ACCENT} strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
          </g>
        )}

        {/* 9. STANDING REACH: Standing tall, smoothly sweeping arms overhead */}
        {pose === 'standing_reach' && (
          <g>
            {/* Standing legs */}
            <path d="M 104 54 L 102 85" fill="none" stroke={PANTS} strokeWidth="7.5" strokeLinecap="round" />
            <path d="M 116 54 L 118 85" fill="none" stroke={PANTS} strokeWidth="7.5" strokeLinecap="round" />
            <ellipse cx="100" cy="86" rx="4" ry="2" fill={SKIN} />
            <ellipse cx="120" cy="86" rx="4" ry="2" fill={SKIN} />

            {/* Torso */}
            <path d="M 99 33 L 121 33 L 118 55 L 102 55 Z" fill={TOP} stroke={TOP} strokeWidth="3.5" strokeLinejoin="round" />

            {/* Left arm sweeping up */}
            <g transform="translate(99, 34)">
              <g>
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  dur="4.4s"
                  repeatCount="indefinite"
                  values="15 0 0; 148 0 0; 15 0 0"
                />
                <path d="M 0 0 L -4 14 L -3 25" fill="none" stroke={SKIN} strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>

            {/* Right arm sweeping up */}
            <g transform="translate(121, 34)">
              <g>
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  dur="4.4s"
                  repeatCount="indefinite"
                  values="-15 0 0; -148 0 0; -15 0 0"
                />
                <path d="M 0 0 L 4 14 L 3 25" fill="none" stroke={SKIN} strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>

            {/* Neck & Head */}
            <line x1="110" y1="32" x2="110" y2="26" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />
            <HumanHead cx={110} cy={19} r={7.5} facing="front" />
          </g>
        )}

        {/* 10. STANDING QIGONG: Balanced stance with graceful flowing arm motion */}
        {pose === 'standing_qigong' && (
          <g>
            {/* Wide soft-knee horse stance */}
            <path d="M 103 56 L 93 70 L 94 85" fill="none" stroke={PANTS} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 117 56 L 127 70 L 126 85" fill="none" stroke={PANTS} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="92" cy="86" rx="4" ry="2" fill={SKIN} />
            <ellipse cx="128" cy="86" rx="4" ry="2" fill={SKIN} />

            {/* Upright torso with gentle sink/rise */}
            <g>
              <animateTransform attributeName="transform" type="translate" dur="4.2s" repeatCount="indefinite" values="0 0; 0 2; 0 0" />
              <path d="M 98 34 L 122 34 L 119 57 L 101 57 Z" fill={TOP} stroke={TOP} strokeWidth="3.5" strokeLinejoin="round" />

              {/* Left arm extending out */}
              <path d="M 98 37 L 76 39 L 65 37" fill="none" stroke={SKIN} strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round">
                <animate
                  attributeName="d"
                  dur="4.2s"
                  repeatCount="indefinite"
                  values="
                    M 98 37 L 76 39 L 64 37;
                    M 98 37 L 85 45 L 98 44;
                    M 98 37 L 76 39 L 64 37
                  "
                />
              </path>

              {/* Right arm drawing bow / balancing */}
              <path d="M 122 37 L 134 45 L 120 44" fill="none" stroke={SKIN} strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round">
                <animate
                  attributeName="d"
                  dur="4.2s"
                  repeatCount="indefinite"
                  values="
                    M 122 37 L 135 45 L 122 44;
                    M 122 37 L 144 39 L 156 37;
                    M 122 37 L 135 45 L 122 44
                  "
                />
              </path>

              <line x1="110" y1="33" x2="110" y2="27" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />
              <HumanHead cx={110} cy={20} r={7.5} facing="front" />
            </g>
          </g>
        )}

        {/* 11. WALKING: Side-profile human walking smoothly with swinging arms & legs */}
        {pose === 'walking' && (
          <g>
            {/* Back leg */}
            <g transform="translate(110, 56)">
              <g>
                <animateTransform attributeName="transform" type="rotate" dur="1.4s" repeatCount="indefinite" values="24 0 0; -24 0 0; 24 0 0" />
                <path d="M 0 0 L -2 15 L -4 29" fill="none" stroke={PANTS_BACK} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                <ellipse cx="-1" cy="30" rx="4.2" ry="2" fill={SKIN_STROKE} />
              </g>
            </g>

            {/* Back arm */}
            <g transform="translate(110, 36)">
              <g>
                <animateTransform attributeName="transform" type="rotate" dur="1.4s" repeatCount="indefinite" values="-22 0 0; 22 0 0; -22 0 0" />
                <path d="M 0 0 L 2 11 L 6 20" fill="none" stroke={SKIN_STROKE} strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>

            {/* Front leg */}
            <g transform="translate(110, 56)">
              <g>
                <animateTransform attributeName="transform" type="rotate" dur="1.4s" repeatCount="indefinite" values="-24 0 0; 24 0 0; -24 0 0" />
                <path d="M 0 0 L 2 15 L 0 29" fill="none" stroke={PANTS} strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
                <ellipse cx="3" cy="30" rx="4.5" ry="2.2" fill={SKIN} />
              </g>
            </g>

            {/* Upright walking torso */}
            <path d="M 105 34 L 115 34 L 114 57 L 106 57 Z" fill={TOP} stroke={TOP} strokeWidth="4" strokeLinejoin="round" />

            {/* Front arm */}
            <g transform="translate(110, 36)">
              <g>
                <animateTransform attributeName="transform" type="rotate" dur="1.4s" repeatCount="indefinite" values="22 0 0; -22 0 0; 22 0 0" />
                <path d="M 0 0 L 2 11 L 6 20" fill="none" stroke={SKIN} strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>

            {/* Neck & Head facing right */}
            <line x1="110" y1="33" x2="111" y2="27" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />
            <HumanHead cx={112} cy={20} r={7.2} facing="right" />
          </g>
        )}

        {/* 12. SQUAT: Side-view human bending knees & hips smoothly with arms forward */}
        {pose === 'squat' && (
          <g>
            {/* Feet planted */}
            <ellipse cx="116" cy="86" rx="5" ry="2.3" fill={SKIN} />

            {/* Animated Thigh & Shin */}
            <path d="M 126 64 L 102 69 L 116 85" fill="none" stroke={PANTS} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round">
              <animate
                attributeName="d"
                dur="3.6s"
                repeatCount="indefinite"
                values="
                  M 126 64 L 102 69 L 116 85;
                  M 116 54 L 116 70 L 116 85;
                  M 126 64 L 102 69 L 116 85
                "
              />
            </path>

            {/* Torso */}
            <path d="M 126 63 L 110 40" fill="none" stroke={TOP} strokeWidth="13.5" strokeLinecap="round">
              <animate
                attributeName="d"
                dur="3.6s"
                repeatCount="indefinite"
                values="
                  M 126 63 L 110 40;
                  M 116 53 L 115 32;
                  M 126 63 L 110 40
                "
              />
            </path>

            {/* Arms reaching forward for balance */}
            <path d="M 110 41 L 84 44" fill="none" stroke={SKIN} strokeWidth="4.8" strokeLinecap="round">
              <animate
                attributeName="d"
                dur="3.6s"
                repeatCount="indefinite"
                values="
                  M 110 41 L 82 44;
                  M 115 34 L 111 54;
                  M 110 41 L 82 44
                "
              />
            </path>

            {/* Head */}
            <g>
              <animateTransform
                attributeName="transform"
                type="translate"
                dur="3.6s"
                repeatCount="indefinite"
                values="0 0; 6 -11; 0 0"
              />
              <line x1="109" y1="39" x2="106" y2="33" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />
              <HumanHead cx={104} cy={27} r={7.2} facing="left" />
            </g>
          </g>
        )}

        {/* 13. CALF RAISE: Standing figure rising smoothly onto tiptoes */}
        {pose === 'calf_raise' && (
          <g>
            {/* Foot on mat */}
            <path d="M 105 86 L 118 86" fill="none" stroke={SKIN} strokeWidth="4" strokeLinecap="round" />
            <g>
              <animateTransform attributeName="transform" type="translate" dur="3.2s" repeatCount="indefinite" values="0 0; 0 -6; 0 0" />
              <path d="M 107 55 L 107 84" fill="none" stroke={PANTS_BACK} strokeWidth="7" strokeLinecap="round" />
              <path d="M 113 55 L 113 84" fill="none" stroke={PANTS} strokeWidth="7.5" strokeLinecap="round" />
              <path d="M 102 33 L 118 33 L 116 56 L 104 56 Z" fill={TOP} stroke={TOP} strokeWidth="3.5" strokeLinejoin="round" />
              <path d="M 100 35 L 96 54" fill="none" stroke={SKIN} strokeWidth="4.5" strokeLinecap="round" />
              <path d="M 120 35 L 124 54" fill="none" stroke={SKIN} strokeWidth="4.5" strokeLinecap="round" />
              <line x1="110" y1="32" x2="110" y2="26" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />
              <HumanHead cx={110} cy={19} r={7.2} facing="front" />
            </g>
          </g>
        )}

        {/* 14. WALL PUSHUP: Person pressing against wall on right */}
        {pose === 'wall_pushup' && (
          <g>
            {/* Vertical Wall */}
            <rect x="156" y="14" width="5" height="74" rx="2" fill="#94a3b8" opacity="0.65" />
            {/* Feet planted */}
            <ellipse cx="95" cy="86" rx="4.5" ry="2.2" fill={SKIN} />

            {/* Leaning body pivoting from ankles */}
            <g transform="translate(95, 85)">
              <g>
                <animateTransform attributeName="transform" type="rotate" dur="3.4s" repeatCount="indefinite" values="0 0 0; 11 0 0; 0 0 0" />
                <path d="M 0 0 L 15 -31" fill="none" stroke={PANTS} strokeWidth="8.5" strokeLinecap="round" />
                <path d="M 15 -31 L 28 -52" fill="none" stroke={TOP} strokeWidth="13" strokeLinecap="round" />
                <line x1="28" y1="-52" x2="33" y2="-59" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />
                <HumanHead cx={36} cy={-64} r={7} facing="right" />
              </g>
            </g>

            {/* Arm bending & extending to wall */}
            <path d="M 123 36 L 140 42 L 155 41" fill="none" stroke={SKIN} strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round">
              <animate
                attributeName="d"
                dur="3.4s"
                repeatCount="indefinite"
                values="
                  M 122 36 L 140 40 L 155 41;
                  M 134 38 L 142 47 L 155 41;
                  M 122 36 L 140 40 L 155 41
                "
              />
            </path>
          </g>
        )}

        {/* 15. DOWNWARD DOG: Inverted V human pose */}
        {pose === 'downward_dog' && (
          <g>
            <g>
              <animateTransform attributeName="transform" type="translate" dur="4s" repeatCount="indefinite" values="0 0; 0 2; 0 0" />
              {/* Back leg */}
              <path d="M 114 31 L 156 85" fill="none" stroke={PANTS_BACK} strokeWidth="7.5" strokeLinecap="round" />
              {/* Front leg */}
              <path d="M 113 31 L 150 85" fill="none" stroke={PANTS} strokeWidth="8.5" strokeLinecap="round" />
              <ellipse cx="154" cy="86" rx="4.5" ry="2.2" fill={SKIN} />

              {/* Torso */}
              <path d="M 113 31 L 85 57" fill="none" stroke={TOP} strokeWidth="13.5" strokeLinecap="round" />
              {/* Arms reaching down to mat */}
              <path d="M 85 57 L 64 85" fill="none" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />
              <ellipse cx="62" cy="86" rx="4" ry="2" fill={SKIN} />

              {/* Head relaxed between arms */}
              <HumanHead cx={78} cy={61} r={7} facing="down" />
            </g>
          </g>
        )}

        {/* 16. FORWARD FOLD: Standing/bending smoothly forward toward toes */}
        {pose === 'forward_fold' && (
          <g>
            <ellipse cx="122" cy="86" rx="5" ry="2.2" fill={SKIN} />
            <path d="M 123 50 L 123 85" fill="none" stroke={PANTS} strokeWidth="9" strokeLinecap="round" />

            <g transform="translate(123, 50)">
              <g>
                <animateTransform attributeName="transform" type="rotate" dur="4.2s" repeatCount="indefinite" values="0 0 0; -14 0 0; 0 0 0" />
                <path d="M 0 0 C -14 0, -24 10, -27 24" fill="none" stroke={TOP} strokeWidth="13.5" strokeLinecap="round" />
                <path d="M -25 22 L -16 33" fill="none" stroke={SKIN} strokeWidth="4.6" strokeLinecap="round" />
                <HumanHead cx={-30} cy={30} r={7} facing="down" />
              </g>
            </g>
          </g>
        )}

        {/* 17. LEG REHAB: Supine human smoothly raising & bending knee/leg */}
        {pose === 'leg_rehab' && (
          <g>
            <HumanHead cx={48} cy={79} r={7.5} facing="up" />
            <line x1="55" y1="81" x2="64" y2="82" stroke={SKIN} strokeWidth="5.5" strokeLinecap="round" />

            {/* Resting opposite leg */}
            <path d="M 116 82 L 166 84" fill="none" stroke={PANTS_BACK} strokeWidth="8.5" strokeLinecap="round" />
            <ellipse cx="168" cy="83" rx="2.6" ry="4" fill={SKIN_STROKE} />

            {/* Torso */}
            <path d="M 65 81 L 116 82" fill="none" stroke={TOP} strokeWidth="14" strokeLinecap="round" />
            <path d="M 68 83 L 106 85.5" fill="none" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />

            {/* Animated exercising leg lifting smoothly */}
            <g transform="translate(116, 81)">
              <g>
                <animateTransform attributeName="transform" type="rotate" dur="3.8s" repeatCount="indefinite" values="-4 0 0; -42 0 0; -4 0 0" />
                <path d="M 0 0 L 52 0" fill="none" stroke={PANTS} strokeWidth="9" strokeLinecap="round" />
                <ellipse cx="55" cy="-1" rx="2.8" ry="4.2" fill={SKIN} />
              </g>
            </g>
          </g>
        )}

        {/* 18. WRIST & HAND: Seated human extending forearm and flexing wrist/hand */}
        {pose === 'wrist_hand' && (
          <g>
            {/* Seated body on left */}
            <path d="M 82 77 L 60 84 L 84 85" fill="none" stroke={PANTS_BACK} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 82 77 L 104 84 L 80 85" fill="none" stroke={PANTS} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 70 47 L 94 47 L 91 76 L 73 76 Z" fill={TOP} stroke={TOP} strokeWidth="4" strokeLinejoin="round" />
            <line x1="82" y1="45" x2="82" y2="38" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />
            <HumanHead cx={82} cy={30} r={8} facing="right" />

            {/* Extended arm + flexing wrist & palm */}
            <path d="M 94 52 L 116 55 L 140 55" fill="none" stroke={SKIN} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <g transform="translate(140, 55)">
              <g>
                <animateTransform attributeName="transform" type="rotate" dur="2.6s" repeatCount="indefinite" values="-28 0 0; 28 0 0; -28 0 0" />
                <path d="M 0 0 L 14 -1 M 12 -3 L 19 -4 M 13 -1 L 20 -1 M 12 2 L 19 3" fill="none" stroke={SKIN} strokeWidth="3.2" strokeLinecap="round" />
              </g>
              <circle cx="0" cy="0" r="3" fill={ACCENT} opacity="0.85" />
            </g>
          </g>
        )}

        {/* 19. LYING SIDE (Brandt-Daroff): Sitting to lying sideways */}
        {pose === 'lying_side' && (
          <g>
            {/* Legs over edge */}
            <path d="M 118 74 L 144 77 L 146 86" fill="none" stroke={PANTS} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
            {/* Pivoting torso from upright to side-lying */}
            <g transform="translate(118, 74)">
              <g>
                <animateTransform attributeName="transform" type="rotate" dur="4.6s" repeatCount="indefinite" values="0 0 0; -78 0 0; 0 0 0" />
                <path d="M 0 0 L 0 -28" fill="none" stroke={TOP} strokeWidth="14" strokeLinecap="round" />
                <path d="M 2 -23 L -6 -10" fill="none" stroke={SKIN} strokeWidth="4.6" strokeLinecap="round" />
                <line x1="0" y1="-29" x2="0" y2="-36" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />
                <HumanHead cx={0} cy={-43} r={7.5} facing="front" />
              </g>
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}
