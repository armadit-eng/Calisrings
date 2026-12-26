import { DiagramId } from './ringsCurriculum';

export type ExerciseVisualKey =
  | DiagramId
  | 'pushup'
  | 'ring-pike-pushup'
  | 'scapular-pushup'
  | 'tricep-ext'
  | 'ring-chest-fly'
  | 'ring-face-pull'
  | 'ring-bicep-curl'
  | 'plank-hold'
  | 'knee-raise'
  | 'lsit'
  | 'lsit-static'
  | 'skin-the-cat'
  | 'rollout'
  | 'iron-cross'
  | 'pullup'
  | 'pullup-static'
  | 'dead-hang'
  | 'split-squat'
  | 'hamstring-curl'
  | 'back-lever'
  | 'handstand'
  | 'front-lever-static'
  | 'ring-row-static'
  | 'hollow-hold'
  | 'hollow-rocks'
  | 'strict-vups'
  | 'pike-compression'
  | 'pike-fold'
  | 'single-leg-pike'
  | 'pancake-straddle'
  | 'straddle-lifts'
  | 'shoulder-dislocates'
  | 'butchers-block'
  | 'shoulder-ext-stretch'
  | 'childs-pose'
  | 'wrist-floor';

export interface IllustrationMedia {
  src: string;
  alt: string;
  /** Optional loop video clip (.mp4 / .webm) placed in /src/assets/videos/ or /videos/ */
  videoSrc?: string;
  /** Optional animated .gif / .webp illustration */
  gifSrc?: string;
}

export const RING_ILLUSTRATIONS: Record<DiagramId, IllustrationMedia> = {
  'support-rto': {
    src: '/src/assets/images/rings_support_rto_1796858020967.jpg',
    videoSrc: '/src/assets/videos/support-rto.mp4',
    alt: 'Ilustrasi anatomi Ring Support Hold dengan posisi Rings Turned Out (RTO)',
  },
  'false-grip': {
    src: '/src/assets/images/rings_false_grip_side_1796867031001.jpg',
    videoSrc: '/src/assets/videos/false-grip.mp4',
    alt: 'Ilustrasi anatomi False Grip menggantung di bawah ring dengan pergelangan tangan terlipat di atas lengkungan bawah ring',
  },
  'ring-dip': {
    src: '/src/assets/images/rings_dip_1796858019623.jpg',
    videoSrc: '/src/assets/videos/ring-dip.mp4',
    alt: 'Ilustrasi anatomi posisi bawah Ring Dip dengan siku rapat dan bahu sejajar ring',
  },
  'ring-row': {
    src: '/src/assets/images/rings_row_supine_1796865165011.jpg',
    videoSrc: '/src/assets/videos/ring-row.mp4',
    alt: 'Ilustrasi anatomi Ring Row supine menghadap ke atas dengan garis tubuh lurus',
  },
  'muscle-up': {
    src: '/src/assets/images/rings_muscle_up_1796858021181.jpg',
    videoSrc: '/src/assets/videos/muscle-up.mp4',
    alt: 'Ilustrasi anatomi Strict Ring Muscle-Up dari gantung bawah hingga lockout di atas ring',
  },
  'front-lever': {
    src: '/src/assets/images/rings_front_lever_1796858020956.jpg',
    videoSrc: '/src/assets/videos/front-lever.mp4',
    alt: 'Ilustrasi anatomi Front Lever horizontal dengan lengan terkunci lurus',
  },
};

export const EXTRA_POSE_IMAGES: Record<ExerciseVisualKey, IllustrationMedia> = {
  ...RING_ILLUSTRATIONS,
  pushup: {
    src: '/src/assets/images/rings_pushup_1796867706362.jpg',
    videoSrc: '/src/assets/videos/pushup.mp4',
    alt: 'Ilustrasi anatomi Ring Push-up dengan garis tubuh lurus hollow',
  },
  'ring-pike-pushup': {
    src: '/src/assets/images/pose_ring_pike_pushup_v2_1798282091054.jpg',
    videoSrc: '/src/assets/videos/ring-pike-pushup.mp4',
    alt: 'Ilustrasi animasi Ring Pike Push-up membentuk huruf V terbalik dengan pinggul tinggi dan kepala maju melewati garis ring',
  },
  'scapular-pushup': {
    src: '/src/assets/images/rings_pushup_1796867706362.jpg',
    alt: 'Ilustrasi posisi plank lengan lurus pada Ring Scapular Push-ups dan variasi push-up',
  },
  'tricep-ext': {
    src: '/src/assets/images/pose_ring_tricep_ext_1798283486249.jpg',
    alt: 'Ilustrasi anatomi Ring Tricep Extensions condong ke depan dengan siku tertekuk 90° di dekat dahi',
  },
  'ring-chest-fly': {
    src: '/src/assets/images/pose_ring_chest_fly_1798283483886.jpg',
    alt: 'Ilustrasi anatomi Ring Chest Fly dengan tubuh miring plank dan lengan terentang lebar ke samping',
  },
  'ring-face-pull': {
    src: '/src/assets/images/pose_ring_face_pull_1798283486255.jpg',
    alt: 'Ilustrasi anatomi Ring Face Pull menarik ring ke samping pelipis dengan siku tinggi melebar',
  },
  'ring-bicep-curl': {
    src: '/src/assets/images/pose_ring_bicep_curl_1798283485978.jpg',
    alt: 'Ilustrasi anatomi Ring Bicep Curl menarik ring ke arah dahi dengan telapak menghadap wajah',
  },
  'plank-hold': {
    src: '/src/assets/images/rings_rollout_1796867707860.jpg',
    alt: 'Ilustrasi statis Ring Plank Hold dengan garis tubuh hollow terkunci',
  },
  'knee-raise': {
    src: '/src/assets/images/rings_dead_hang_pose_1796868010737.jpg',
    videoSrc: '/src/assets/videos/knee-raise.mp4',
    alt: 'Ilustrasi animasi Hanging Knee Raises mengangkat lutut ke arah dada di ring',
  },
  lsit: {
    src: '/src/assets/images/rings_lsit_1796867706846.jpg',
    videoSrc: '/src/assets/videos/lsit.mp4',
    alt: 'Ilustrasi anatomi Ring L-Sit Hold dengan kaki lurus horizontal',
  },
  'lsit-static': {
    src: '/src/assets/images/rings_lsit_1796867706846.jpg',
    alt: 'Ilustrasi posisi support statis di atas ring',
  },
  'skin-the-cat': {
    src: '/src/assets/images/rings_skin_the_cat_1796867708363.jpg',
    videoSrc: '/src/assets/videos/skin-the-cat.mp4',
    alt: 'Ilustrasi anatomi Skin the Cat menuju German Hang pada gymnastic rings',
  },
  rollout: {
    src: '/src/assets/images/rings_rollout_1796867707860.jpg',
    videoSrc: '/src/assets/videos/rollout.mp4',
    alt: 'Ilustrasi anatomi Ring Ab Rollout dari plank menuju ekstensi penuh',
  },
  'iron-cross': {
    src: '/src/assets/images/rings_iron_cross_1796867708407.jpg',
    alt: 'Ilustrasi anatomi Iron Cross pada gymnastic rings',
  },
  pullup: {
    src: '/src/assets/images/rings_pullup_chin_pose_1796868012064.jpg',
    videoSrc: '/src/assets/videos/pullup.mp4',
    alt: 'Ilustrasi anatomi Ring Pull-up dari dead hang hingga dagu melewati ring',
  },
  'pullup-static': {
    src: '/src/assets/images/rings_pullup_chin_pose_1796868012064.jpg',
    alt: 'Ilustrasi anatomi tarikan Ring Pull-up di puncak repetisi',
  },
  'dead-hang': {
    src: '/src/assets/images/rings_dead_hang_pose_1796868010737.jpg',
    alt: 'Ilustrasi anatomi Ring Dead Hang dan aktifasi skapula',
  },
  'split-squat': {
    src: '/src/assets/images/rings_bulgarian_squat_pose_1796868012789.jpg',
    alt: 'Ilustrasi anatomi Ring Bulgarian Split Squat dengan kaki belakang di dalam ring',
  },
  'hamstring-curl': {
    src: '/src/assets/images/rings_hamstring_curl_pose_1796868011968.jpg',
    videoSrc: '/src/assets/videos/hamstring-curl.mp4',
    alt: 'Ilustrasi anatomi Ring Hamstring Curl dengan tumit di dalam ring',
  },
  'back-lever': {
    src: '/src/assets/images/rings_back_lever_pose_1796868013751.jpg',
    alt: 'Ilustrasi anatomi Back Lever horizontal menghadap ke bawah',
  },
  handstand: {
    src: '/src/assets/images/rings_handstand_pose_1796868014470.jpg',
    videoSrc: '/src/assets/videos/handstand.mp4',
    alt: 'Ilustrasi anatomi Shoulder Stand menuju Handstand vertikal di atas ring',
  },
  'front-lever-static': {
    src: '/src/assets/images/rings_front_lever_1796858020956.jpg',
    alt: 'Ilustrasi posisi tubuh horizontal pada variasi Front Lever',
  },
  'ring-row-static': {
    src: '/src/assets/images/rings_row_supine_1796865165011.jpg',
    alt: 'Ilustrasi tarikan tubuh miring pada variasi Ring Row',
  },
  'hollow-hold': {
    src: '/src/assets/images/pose_hollow_body_floor_1796901729459.jpg',
    alt: 'Ilustrasi statis Hollow Body Hold di lantai',
  },
  'hollow-rocks': {
    src: '/src/assets/images/pose_hollow_body_floor_1796901729459.jpg',
    videoSrc: '/src/assets/videos/hollow-rocks.mp4',
    alt: 'Ilustrasi animasi Hollow Body Rocks menjaga kelengkungan hollow di lantai',
  },
  'strict-vups': {
    src: '/src/assets/images/pose_hollow_body_floor_1796901729459.jpg',
    videoSrc: '/src/assets/videos/strict-vups.mp4',
    alt: 'Ilustrasi animasi Strict Floor V-Ups dari posisi hollow ke puncak V',
  },
  'pike-compression': {
    src: '/src/assets/images/pose_pike_compression_floor_1796901731747.jpg',
    videoSrc: '/src/assets/videos/pike-compression.mp4',
    alt: 'Ilustrasi animasi Seated Pike Compression Lifts mengangkat kaki lurus di lantai',
  },
  'pike-fold': {
    src: '/src/assets/images/pose_pike_fold_floor_1798280443737.jpg',
    videoSrc: '/src/assets/videos/pike-fold.mp4',
    alt: 'Ilustrasi animasi Seated Pike Fold dengan kedua kaki lurus rata menempel lantai sambil melipat badan ke depan',
  },
  'single-leg-pike': {
    src: '/src/assets/images/pose_single_leg_pike_floor_1798280446716.jpg',
    alt: 'Ilustrasi anatomi Single-Leg Pike Compression Lift mengangkat satu kaki lurus tinggi bergantian',
  },
  'pancake-straddle': {
    src: '/src/assets/images/pose_pancake_straddle_1796901733192.jpg',
    alt: 'Ilustrasi anatomi Seated Pancake Straddle mencondongkan dada ke depan dengan kaki terbuka lebar di lantai',
  },
  'straddle-lifts': {
    src: '/src/assets/images/pose_straddle_lifts_floor_1798280448569.jpg',
    alt: 'Ilustrasi anatomi Seated Straddle Compression Lifts mengangkat kedua kaki lurus terbuka melayang dari lantai',
  },
  'shoulder-dislocates': {
    src: '/src/assets/images/pose_shoulder_dislocates_1796901733247.jpg',
    alt: 'Ilustrasi anatomi Shoulder Dislocates dan mobilitas bahu overhead',
  },
  'butchers-block': {
    src: '/src/assets/images/pose_butchers_block_deep.jpg',
    videoSrc: '/src/assets/videos/butchers-block.mp4',
    alt: 'Ilustrasi animasi Butcher’s Block: berlutut dengan siku di kotak lalu menekan dada turun dan menarik tongkat ke belakang kepala',
  },
  'shoulder-ext-stretch': {
    src: '/src/assets/images/pose_shoulder_extension_floor_1798280444486.jpg',
    alt: 'Ilustrasi anatomi Seated Shoulder Extension Stretch dengan kedua tangan di belakang pinggul',
  },
  'childs-pose': {
    src: '/src/assets/images/pose_childs_pose_floor_1798280445942.jpg',
    alt: 'Ilustrasi anatomi Child’s Pose & Thoracic Reach memanjangkan punggung atas di lantai',
  },
  'wrist-floor': {
    src: '/src/assets/images/pose_wrist_floor_stretch_1796901732549.jpg',
    alt: 'Ilustrasi anatomi peregangan pergelangan tangan dan fleksor lengan bawah di lantai',
  },
};

export const EXERCISE_VISUAL_MAP: Record<string, ExerciseVisualKey> = {
  // Fase 1
  'f1-a1': 'support-rto',
  'f1-a2': 'pushup',
  'f1-a3': 'scapular-pushup',
  'f1-a4': 'tricep-ext',
  'f1-b1': 'split-squat',
  'f1-b2': 'plank-hold',
  'f1-b3': 'knee-raise',
  'f1-b4': 'false-grip',
  'f1-c1': 'dead-hang',
  'f1-c2': 'ring-row',
  'f1-c3': 'ring-face-pull',
  'f1-c4': 'ring-bicep-curl',
  'f1-d1': 'ring-dip',
  'f1-d2': 'pullup',
  'f1-d3': 'rollout',
  'f1-d4': 'dead-hang',
  // Fase 2
  'f2-a1': 'support-rto',
  'f2-a2': 'ring-dip',
  'f2-a3': 'pushup',
  'f2-a4': 'ring-pike-pushup',
  'f2-b1': 'lsit',
  'f2-b2': 'split-squat',
  'f2-b3': 'hamstring-curl',
  'f2-c1': 'false-grip',
  'f2-c2': 'skin-the-cat',
  'f2-c3': 'pullup',
  'f2-c4': 'ring-row',
  'f2-d1': 'ring-chest-fly',
  'f2-d2': 'false-grip',
  'f2-d3': 'rollout',
  // Fase 3
  'f3-a1': 'muscle-up',
  'f3-a2': 'ring-dip',
  'f3-a3': 'pushup',
  'f3-b1': 'front-lever',
  'f3-b2': 'back-lever',
  'f3-b3': 'lsit',
  'f3-c1': 'pullup',
  'f3-c2': 'ring-row-static',
  'f3-c3': 'front-lever-static',
  'f3-d1': 'scapular-pushup',
  'f3-d2': 'handstand',
  'f3-d3': 'back-lever',
  // Fase 4
  'f4-a1': 'iron-cross',
  'f4-a2': 'pushup',
  'f4-a3': 'lsit-static',
  'f4-b1': 'front-lever',
  'f4-b2': 'back-lever',
  'f4-b3': 'front-lever-static',
  'f4-c1': 'muscle-up',
  'f4-c2': 'pullup-static',
  'f4-c3': 'pullup',
  'f4-d1': 'handstand',
  'f4-d2': 'handstand',
  // Warm-Up Protocol
  'wu-jumping-jacks': 'shoulder-dislocates',
  'wu-wrist-false-grip': 'wrist-floor',
  'wu-scapular-dislocates': 'shoulder-dislocates',
  'wu-scapular-pushups': 'scapular-pushup',
  'wu-scapular-pulls': 'dead-hang',
  'wu-hollow-body': 'hollow-hold',
  // Mobility & ROM Protocol
  'mob-pike-fold': 'pike-fold',
  'mob-pancake': 'pancake-straddle',
  'mob-butchers-block': 'butchers-block',
  'mob-shoulder-ext': 'shoulder-ext-stretch',
  'mob-dislocates': 'shoulder-dislocates',
  'mob-wrist-fg': 'wrist-floor',
  // Core Compression (Lantai) Protocol
  'cc-pike-lifts': 'pike-compression',
  'cc-straddle-lifts': 'straddle-lifts',
  'cc-single-leg-pike': 'single-leg-pike',
  'cc-tuck-to-pike': 'pike-compression',
  'cc-hollow-rocks': 'hollow-rocks',
  'cc-strict-vups': 'strict-vups',
  // Cool-Down Protocol
  'cd-bicep-chest': 'iron-cross',
  'cd-lat-hang': 'dead-hang',
  'cd-forearm-stretch': 'wrist-floor',
  'cd-childs-pose': 'childs-pose',
};
