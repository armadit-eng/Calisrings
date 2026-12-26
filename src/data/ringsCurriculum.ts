export type DifficultyLevelId = 'fase-1' | 'fase-2' | 'fase-3' | 'fase-4';

export type DiagramId =
  | 'false-grip'
  | 'support-rto'
  | 'ring-dip'
  | 'ring-row'
  | 'muscle-up'
  | 'front-lever';

export interface RingExercise {
  id: string;
  name: string;
  category: 'Skill' | 'Strength' | 'Mobility';
  sets: string;
  repsOrDuration: string;
  rest: string;
  tempo: string;
  strapHeight: 'Tinggi Pinggul' | 'Tinggi Dada' | 'Tinggi Penuh (Overhead)' | 'Lantai';
  rir: string;
  diagramId?: DiagramId;
  summary: string;
  techniqueCues: string[];
  commonMistake: string;
  regression: string;
  progression: string;
}

export interface WorkoutSession {
  dayCode: 'A' | 'B' | 'C' | 'D';
  dayLabel: string;
  title: string;
  focus: string;
  duration: string;
  exercises: RingExercise[];
}

export interface WeeklyScheduleRow {
  day: string;
  session: string;
  focus: string;
  duration: string;
  isRest?: boolean;
}

export interface TrainingPhase {
  id: DifficultyLevelId;
  number: string;
  name: string;
  subtitle: string;
  weeks: string;
  summary: string;
  transitionNote: string;
  goals: { id: string; text: string }[];
  schedule: WeeklyScheduleRow[];
  sessions: WorkoutSession[];
}

export interface TechniqueGuide {
  id: DiagramId;
  title: string;
  levelTag: string;
  strapSetting: string;
  summary: string;
  idealJoints: { label: string; detail: string }[];
  correctCues: string[];
  wrongCues: string[];
  drillFix: string;
}

export interface ProgressionNode {
  level: number;
  name: string;
  benchmark: string;
  phaseRef: string;
}

export interface ProgressionPath {
  id: string;
  title: string;
  targetSkill: string;
  keyRule: string;
  steps: ProgressionNode[];
}

export const CORE_PRINCIPLES = [
  {
    index: '01',
    title: 'Progressive Overload di Ring',
    body: 'Di gymnastic rings, beban bertambah tanpa pelat besi melalui 5 tuas: (1) turunkan ketinggian strap atau mundurkan kaki agar sudut tubuh lebih horizontal, (2) tambah sudut putaran ring keluar (RTO), (3) perlambat fase turun 3–4 detik, (4) perpanjang durasi hold isometrik, dan (5) naik ke variasi asimetris atau straight-arm.'
  },
  {
    index: '02',
    title: 'RIR (Reps in Reserve) & Keselamatan Tendon',
    body: 'Otot beradaptasi dalam hitungan minggu, tetapi tendon siku dan bahu butuh 8–12 minggu untuk menguat. Pada Fase 1–2, selalu sisakan RIR 2–3 (berhenti 2–3 repetisi sebelum form rusak). Pada Fase 3–4, masuk ke RIR 1–2 hanya saat posisi bahu dan siku tetap terkunci rapi.'
  },
  {
    index: '03',
    title: 'Skill & Isometrik Dulu, Strength Setelahnya',
    body: 'Latihan yang menuntut kontrol saraf dan koordinasi tinggi (Support RTO, False Grip, transisi Muscle-Up, atau Front Lever) wajib dilakukan di awal sesi setelah pemanasan, saat tubuh masih segar. Baru setelahnya masuk ke volume hipertrofi seperti Dip, Row, dan Push-up.'
  },
  {
    index: '04',
    title: 'Aturan Bebas Strap (No Strap Cheating)',
    body: 'Saat melakukan Ring Support, Dip, atau Push-up, lengan bawah dan bisep tidak boleh menempel atau menjepit tali strap untuk mencari stabilitas tambahan. Beri jarak 2–3 cm dari strap agar otot rotator cuff dan serratus anterior aktif menstabilkan ring secara murni.'
  },
  {
    index: '05',
    title: 'Istirahat, Tidur & Deload Terencana',
    body: 'Jaringan ikat memulihkan diri saat istirahat, bukan saat menggantung. Tidur 7–9 jam wajib dan beri jeda minimal 48 jam sebelum melatih pola tarikan atau dorongan berat yang sama. Setiap 4–6 minggu, ambil 1 minggu deload dengan memangkas volume 40–50% sambil menjaga kualitas teknik.'
  },
  {
    index: '06',
    title: 'Setup Strap & Lebar Ring Ideal',
    body: 'Gantung ring sejajar tinggi satu sama lain dengan jarak selebar bahu (sekitar 48–52 cm). Pastikan pengunci buckle mengarah keluar sehingga tali tidak menjepit punggung tangan, dan gunakan tiga patokan tinggi baku: Tinggi Pinggul, Tinggi Dada, dan Tinggi Penuh (Overhead).'
  }
];

export const STRAP_HEIGHT_GUIDE = [
  {
    name: 'Tinggi Pinggul (Hip Height)',
    measurement: 'Sekitar 80–95 cm dari lantai',
    usage: 'Incline & Horizontal Ring Push-up, Ring Row pemula, Ring Ab Rollout, Ring Pike / Pelican prep.'
  },
  {
    name: 'Tinggi Dada / Bahu (Chest Height)',
    measurement: 'Sekitar 120–140 cm dari lantai',
    usage: 'Ring Support Hold, Ring Dip, L-Sit Hold, Bulgarian Dip, Inverted Row kaki di atas kotak.'
  },
  {
    name: 'Tinggi Penuh (Overhead)',
    measurement: 'Lengan lurus ke atas tidak menyentuh lantai saat menggantung',
    usage: 'Dead Hang, False Grip Hang, Ring Pull-up, Skin the Cat, Strict Muscle-Up, Front & Back Lever.'
  }
];

export const WARMUP_PROTOCOL = [
  {
    id: 'wu-jumping-jacks',
    name: 'Jumping Jacks / Skip Ringan',
    sets: '2',
    duration: '45 detik',
    note: 'Naikkan suhu inti tubuh dan sirkulasi darah sebelum sendi dibebani.'
  },
  {
    id: 'wu-wrist-false-grip',
    name: 'Wrist Rotations & False Grip Stretch',
    sets: '2',
    duration: '20 reps / arah',
    critical: true,
    note: 'Putar penuh 360°, lanjutkan dorsal stretch dan palm-up forearm stretch. Wajib untuk support, RTO, dan false grip.'
  },
  {
    id: 'wu-scapular-dislocates',
    name: 'Scapular Circles & Band Dislocates',
    sets: '2',
    duration: '12 reps',
    note: 'Buka kapsul bahu secara terkontrol dengan lengan tetap lurus.'
  },
  {
    id: 'wu-scapular-pushups',
    name: 'Ring Scapular Push-ups (Tinggi Pinggul)',
    sets: '2',
    duration: '10 reps',
    note: 'Latih protraksi penuh di puncak dan kontrol retraksi tanpa menekuk siku.'
  },
  {
    id: 'wu-scapular-pulls',
    name: 'Ring Scapular Pulls (Overhead)',
    sets: '2',
    duration: '8–10 reps',
    note: 'Dari dead hang pasif, tarik skapula ke bawah (depresi) menjauhi telinga.'
  },
  {
    id: 'wu-hollow-body',
    name: 'Hollow Body Hold (Lantai)',
    sets: '2',
    duration: '20–30 detik',
    note: 'Kunci panggul posterior pelvic tilt agar punggung bawah rata sebelum menyentuh ring.'
  }
];

export const COOLDOWN_PROTOCOL = [
  {
    id: 'cd-bicep-chest',
    stretch: 'Bicep & Chest Ring Stretch',
    duration: '45 detik / sisi',
    note: 'Pegang satu ring setinggi bahu, putar badan menjauh perlahan untuk melepas ketegangan bisep dan pektoral.'
  },
  {
    id: 'cd-lat-hang',
    stretch: 'Lat Hang Stretch (Lutut ditekuk di lantai)',
    duration: '45–60 detik',
    note: 'Pegang kedua ring, dorong dada ke bawah perlahan dengan napas dalam.'
  },
  {
    id: 'cd-forearm-stretch',
    stretch: 'Forearm Flexor & Extensor Stretch',
    duration: '30 detik / sisi',
    note: 'Rilekskan otot lengan bawah setelah sesi false grip atau pull berat.'
  },
  {
    id: 'cd-childs-pose',
    stretch: 'Child’s Pose & Thoracic Reach',
    duration: '60 detik',
    note: 'Turunkan detak jantung dan kembalikan mobilitas tulang belakang atas.'
  }
];

export interface MobilityStretchItem {
  id: string;
  name: string;
  targetArea: string;
  skillTransfer: string;
  sets: string;
  duration: string;
  frequency: string;
  cues: string;
  steps?: string[];
  regression: string;
}

export interface CoreCompressionItem {
  id: string;
  name: string;
  level: string;
  skillTransfer: string;
  sets: string;
  repsOrHold: string;
  rest: string;
  cues: string;
  steps?: string[];
  commonMistake: string;
  progression: string;
}

export const MOBILITY_ROM_PROTOCOL: MobilityStretchItem[] = [
  {
    id: 'mob-pike-fold',
    name: 'Pike Fold & Contract-Relax Hamstring',
    targetArea: 'Hamstring & Punggung Bawah',
    skillTransfer: 'Ring L-Sit, Hanging Leg Raise, Pike Skin the Cat',
    sets: '3',
    duration: '30–45 dtk + 5 dtk kontraksi',
    frequency: '3–4× / minggu (Rest Day / Post-Sesi)',
    cues: 'Duduk dengan kedua kaki lurus rapat dan tumit tetap menempel di lantai (bukan diangkat).',
    steps: [
      'Duduk tegak, luruskan kedua kaki rapat, pastikan tumit tetap menempel di lantai.',
      'Lipat badan ke depan dari pinggul (dada mendekati paha, bukan cuma menunduk) lalu pegang tulang kering/pergelangan kaki.',
      'Kontraksi 5 detik: tekan kedua tumit kuat lurus ke bawah ke lantai seolah ingin menancapkannya ke matras (kaki tidak bergerak).',
      'Lepas tekanan, buang napas pelan, lalu tarik dada sedikit lebih dekat ke paha dan tahan 30–45 detik.'
    ],
    regression: 'Ganjal bokong dengan lipatan handuk atau yoga block agar panggul lebih mudah condong ke depan.'
  },
  {
    id: 'mob-pancake',
    name: 'Seated Pancake Straddle Mobility',
    targetArea: 'Adduktor Paha Dalam & Panggul',
    skillTransfer: 'Straddle Front/Back Lever, Straddle L-Sit, Press to Handstand',
    sets: '3',
    duration: '45 detik / set',
    frequency: '3× / minggu',
    cues: 'Buka kedua kaki selebar mungkin di lantai dengan jari kaki mengarah ke atas.',
    steps: [
      'Duduk kaki terbuka lebar (huruf V), lutut lurus dan jari kaki mengarah ke langit-langit.',
      'Letakkan kedua tangan di lantai di depan badan dengan punggung tetap rata.',
      'Geser tangan maju perlahan sambil mendorong dada ke arah lantai sampai paha dalam tertarik nyaman.'
    ],
    regression: 'Duduk di atas alas setinggi 5–10 cm dan tekuk lutut sedikit sambil perlahan menggeser tangan ke depan.'
  },
  {
    id: 'mob-butchers-block',
    name: 'Butcher’s Block (Peregangan Punggung Atas & Ketiak)',
    targetArea: 'Punggung Atas (Thoracic), Ketiak & Lat',
    skillTransfer: 'Ring Handstand, Overhead Pull, German Hang Prep',
    sets: '3',
    duration: '40 detik / set',
    frequency: '3–4× / minggu',
    cues: 'Cukup pakai kursi, sofa, atau pinggir ranjang + gagang sapu/handuk untuk membuka bahu kaku dan punggung atas.',
    steps: [
      'Berlutut di depan kursi/kotak, taruh kedua siku di tepi atasnya sambil memegang tongkat/handuk di depan wajah.',
      'Dorong pinggul sedikit ke belakang, lalu turunkan dada dan kepala rendah di antara kedua lengan (siku tetap menempel di kursi).',
      'Lipat siku membawa tongkat ke belakang kepala/tengkuk sampai ketiak dan punggung atas terasa tertarik nyaman (jaga perut sedikit kencang agar pinggang tidak melengkung).'
    ],
    regression: 'Tanpa tongkat juga bisa (cukup rapatkan kedua telapak tangan seperti berdoa di belakang kepala) atau lakukan sambil berdiri menempel dinding.'
  },
  {
    id: 'mob-shoulder-ext',
    name: 'Seated / Wall Shoulder Extension Stretch',
    targetArea: 'Bahu Depan, Bisep & Kapsul Ekstensi',
    skillTransfer: 'Kedalaman Ring Dip, Back Lever, German Hang',
    sets: '3',
    duration: '30–40 detik / set',
    frequency: '3× / minggu',
    cues: 'Membuka bahu depan dan bisep dalam posisi duduk di lantai dengan tangan di belakang pinggul.',
    steps: [
      'Duduk di lantai dengan kedua kaki lurus ke depan.',
      'Letakkan kedua telapak tangan di lantai agak jauh di belakang pinggul, jari menghadap ke belakang.',
      'Busungkan dada ke depan/atas atau geser pinggul sedikit maju sampai bahu depan terasa tertarik nyaman.'
    ],
    regression: 'Arahkan jari tangan ke samping (bukan lurus ke belakang) dan tekuk lutut untuk mengurangi beban tarikan.'
  },
  {
    id: 'mob-dislocates',
    name: 'Banded Shoulder Dislocates & Scapular CARs',
    targetArea: 'Kapsul Bahu 360° & Skapula',
    skillTransfer: 'Skin the Cat, RTO Support, Iron Cross Prep',
    sets: '2–3',
    duration: '10–12 reps pelan',
    frequency: 'Setiap sebelum latihan / Rest Day',
    cues: 'Ayunan lambat tongkat atau resistance band melewati kepala dengan siku lurus.',
    steps: [
      'Berdiri tegak, pegang tongkat/band selebar mungkin di depan paha dengan siku terkunci lurus.',
      'Ayunkan perlahan melewati atas kepala hingga ke belakang punggung/pinggul tanpa mengangkat bahu ke telinga.',
      'Kembalikan pelan ke depan paha mengikuti lintasan yang sama.'
    ],
    regression: 'Lebarkan jarak pegangan tangan pada band/tongkat hingga seluruh lintasan 360° terasa mulus tanpa nyeri jepit.'
  },
  {
    id: 'mob-wrist-fg',
    name: 'Deep Wrist Extension & False Grip Conditioning',
    targetArea: 'Pergelangan Tangan & Fleksor Lengan Bawah',
    skillTransfer: 'False Grip Pull-up, Strict Muscle-Up, RTO 45°',
    sets: '2–3',
    duration: '30 detik / posisi',
    frequency: '4× / minggu',
    cues: 'Peregangan lembut pergelangan tangan di posisi merangkak di lantai.',
    steps: [
      'Posisi merangkak (tangan di bawah bahu, lutut di lantai).',
      'Condongkan bahu maju melewati telapak tangan dengan arah jari bergantian: ke depan, samping, lalu menghadap lutut.',
      'Akhiri dengan menempelkan punggung tangan ringan di matras untuk melemaskan sisi luar lengan bawah.'
    ],
    regression: 'Kurangi sudut condong tubuh ke depan atau letakkan lutut lebih dekat ke telapak tangan untuk mengatur intensitas.'
  }
];

export const CORE_COMPRESSION_PROTOCOL: CoreCompressionItem[] = [
  {
    id: 'cc-pike-lifts',
    name: 'Seated Pike Compression Lifts (Lantai)',
    level: 'Level 1–3 · Tanpa Ring',
    skillTransfer: 'Ring L-Sit, V-Sit, Toes-to-Rings',
    sets: '3–4',
    repsOrHold: '10–15 reps + 5 dtk hold puncak',
    rest: '60 detik',
    cues: 'Berbeda dengan Pike Fold (peregangan), latihan ini mengangkat kedua kaki lurus dari lantai.',
    steps: [
      'Duduk tegak kaki lurus rapat, letakkan telapak/ujung jari di lantai samping paha atau lutut.',
      'Kencangkan paha depan (quads), lalu angkat kedua tumit serentak setinggi mungkin tanpa merebahkan badan ke belakang.',
      'Turunkan pelan ke lantai tanpa mengayun; di repetisi terakhir tahan 5 detik di atas.'
    ],
    commonMistake: 'Menekuk lutut atau merebahkan punggung jauh ke belakang agar kaki terlihat terangkat.',
    progression: 'Geser posisi tangan lebih maju mendekati pergelangan kaki untuk memperberat tuas kompresi.'
  },
  {
    id: 'cc-straddle-lifts',
    name: 'Seated Straddle Compression Lifts (Lantai)',
    level: 'Level 1–3 · Tanpa Ring',
    skillTransfer: 'Straddle L-Sit, Straddle Press to Handstand',
    sets: '3–4',
    repsOrHold: '10–12 reps + 5 dtk hold puncak',
    rest: '60 detik',
    cues: 'Duduk kaki terbuka lebar (straddle), lalu angkat kedua kaki melayang dari lantai.',
    steps: [
      'Duduk dengan kaki terbuka lebar, kedua telapak tangan menekan lantai di depan di antara paha.',
      'Condongkan dada sedikit ke depan, kencangkan paha depan dan perut bawah.',
      'Angkat kedua tumit bersamaan setinggi mungkin dari lantai dengan lutut tetap lurus.'
    ],
    commonMistake: 'Lutut tertekuk saat terangkat atau kaki mengayun dari momentum punggung.',
    progression: 'Tahan 10 detik di ketinggian maksimal atau majukan telapak tangan 5–10 cm lebih ke depan.'
  },
  {
    id: 'cc-single-leg-pike',
    name: 'Single-Leg Pike Compression Alternating',
    level: 'Level 1 (Fondasi) · Tanpa Ring',
    skillTransfer: 'Fondasi Hip Flexor sebelum Pike 2 Kaki',
    sets: '3',
    repsOrHold: '8–10 reps / kaki',
    rest: '45 detik',
    cues: 'Versi bertahap: angkat satu kaki lurus bergantian sementara kaki satunya tetap menempel lantai.',
    steps: [
      'Duduk tegak kaki lurus rapat, tangan menumpu di lantai samping paha/lutut.',
      'Angkat satu kaki lurus setinggi mungkin (jari kaki runcing), tahan 2 detik di puncak.',
      'Turunkan terkontrol ke lantai lalu ganti sisi kaki berikutnya.'
    ],
    commonMistake: 'Menahan napas sambil kram di paha atas karena badan terlalu membungkuk.',
    progression: 'Gabungkan menjadi pengangkatan dua kaki bersamaan (Seated Pike Compression Lifts).'
  },
  {
    id: 'cc-tuck-to-pike',
    name: 'Tuck-to-Pike Compression Pulses',
    level: 'Level 2–3 · Tanpa Ring',
    skillTransfer: 'Transisi Tuck L-Sit menuju Full L-Sit',
    sets: '3',
    repsOrHold: '8–12 reps pelan',
    rest: '60 detik',
    cues: 'Latihan transisi dari lutut tertekuk ke kaki lurus tanpa menyentuhkan tumit ke lantai.',
    steps: [
      'Duduk dengan lutut ditekuk rapat ke dada (tumit mengambang dari lantai) dan tangan di samping paha.',
      'Luruskan kedua kaki ke depan setinggi mungkin tanpa menjatuhkan tumit.',
      'Tarik kembali lutut rapat ke dada secara pelan dan terkontrol.'
    ],
    commonMistake: 'Menjatuhkan tumit terlalu rendah saat meluruskan kaki sehingga kompresi perut terlepas.',
    progression: 'Tahan posisi kaki lurus 3 detik di setiap repetisi sebelum kembali ke posisi tuck.'
  },
  {
    id: 'cc-hollow-rocks',
    name: 'Hollow Body Rocks (Lantai)',
    level: 'Level 1–4 · Tanpa Ring',
    skillTransfer: 'Ring Plank, Ring Ab Rollout, Front Lever Alignment',
    sets: '3',
    repsOrHold: '15–25 ayunan rapi',
    rest: '60 detik',
    cues: 'Mengayun tubuh seperti perahu dengan punggung bawah selalu menempel rapat ke lantai.',
    steps: [
      'Berbaring telentang, tempelkan punggung bawah 100% rapat ke lantai (tarik pusar ke dalam).',
      'Angkat bahu dan kaki lurus beberapa cm dari lantai membentuk lengkungan pisang (hollow).',
      'Ayun tubuh maju-mundur kecil seperti perahu tanpa memutus bentuk hollow.'
    ],
    commonMistake: 'Punggung bawah terangkat dari lantai membentuk celah sehingga beban pindah ke pinggang.',
    progression: 'Luruskan kedua lengan sejajar telinga di atas kepala untuk memperpanjang tuas beban.'
  },
  {
    id: 'cc-strict-vups',
    name: 'Strict Floor V-Ups & 3s Negative',
    level: 'Level 2–4 · Tanpa Ring',
    skillTransfer: 'Strict Toes-to-Rings & Kompresi Dinamis',
    sets: '3',
    repsOrHold: '8–12 reps (turun 3 dtk)',
    rest: '75 detik',
    cues: 'Melipat tubuh bagian atas dan kaki lurus serentak dari lantai membentuk huruf V.',
    steps: [
      'Mulai dari posisi hollow body di lantai dengan lengan lurus di atas kepala.',
      'Lipat tubuh atas dan kaki lurus bersamaan ke atas hingga ujung jari menyentuh tulang kering/pergelangan kaki.',
      'Turunkan kembali secara terkontrol selama 3 detik tanpa membanting punggung.'
    ],
    commonMistake: 'Menghentakkan leher ke depan atau menekuk lutut saat naik.',
    progression: 'Lakukan V-Up tanpa menyentuhkan tumit dan belikat ke lantai di antara repetisi.'
  }
];

export const PHASES: TrainingPhase[] = [
  {
    id: 'fase-1',
    number: '01',
    name: 'Beginner',
    subtitle: 'Fondasi Stabilitas, Skapula & Kontrol Dasar',
    weeks: 'Minggu 1–6',
    summary:
      'Ring bergerak ke segala arah. Di fase ini fokus utama bukan mengejar gerakan akrobatik, melainkan menjinakkan getaran ring, memperkuat tendon siku/bahu, dan membangun garis tubuh hollow yang solid.',
    transitionNote:
      'Jaga RIR 2–3 di setiap set. Jika ring bergetar hebat saat Support Hold, mulai dengan kaki menyentuh ujung jari di lantai atau turunkan tinggi ring sebelum menahan bobot penuh.',
    goals: [
      { id: 'f1-g1', text: 'Ring Support Hold (pegangan netral) stabil 30 detik tanpa lengan menyentuh strap' },
      { id: 'f1-g2', text: 'Incline Ring Push-up (tinggi pinggul) 3 × 12 reps dengan badan lurus penuh' },
      { id: 'f1-g3', text: 'Ring Row sudut 45° 3 × 12 reps dengan pause 1 detik di puncak tarikan' },
      { id: 'f1-g4', text: 'Scapular Pulls 3 × 10 reps + Hollow Body Hold 30 detik rapi' }
    ],
    schedule: [
      { day: 'Senin', session: 'Hari A', focus: 'Push, Support Stability & Scapular Protraction', duration: '45–55 mnt' },
      { day: 'Selasa', session: 'Istirahat Aktif', focus: 'Mobilitas ROM & Core Compression (Lantai) — Protokol', duration: '20–25 mnt', isRest: true },
      { day: 'Rabu', session: 'Hari B', focus: 'Core Compression, Legs & Tendon Conditioning', duration: '45–50 mnt' },
      { day: 'Kamis', session: 'Istirahat Aktif', focus: 'Mobilitas bahu, pike stretch & pemulihan jaringan ikat', duration: '15–20 mnt', isRest: true },
      { day: 'Jumat', session: 'Hari C', focus: 'Pull Mechanics, Ring Row & Scapular Depression', duration: '45–55 mnt' },
      { day: 'Sabtu', session: 'Hari D', focus: 'Full Body Control & Assisted Dip Eccentrics', duration: '50–60 mnt' },
      { day: 'Minggu', session: 'Istirahat', focus: 'Recovery penuh, tidur 7–9 jam', duration: '—', isRest: true }
    ],
    sessions: [
      {
        dayCode: 'A',
        dayLabel: 'SENIN',
        title: 'Push & Support Stability',
        focus: 'Menjinakkan getaran ring, kunci siku lurus, dan tekan bahu ke bawah.',
        duration: '45–55 menit',
        exercises: [
          {
            id: 'f1-a1',
            name: 'Ring Support Hold (Neutral Grip)',
            category: 'Skill',
            sets: '4',
            repsOrDuration: '15–30 detik',
            rest: '75 detik',
            tempo: 'Isometrik',
            strapHeight: 'Tinggi Dada',
            rir: 'RIR 2',
            diagramId: 'support-rto',
            summary: 'Posisi dasar di atas ring dengan telapak tangan saling berhadapan (netral).',
            techniqueCues: [
              'Kunci siku 100% lurus dan tekan bahu ke bawah menjauhi telinga (scapular depression).',
              'Tarik rusuk masuk dan aktifkan otot perut serta bokong agar kaki tidak berayun.',
              'Pastikan lengan bawah memiliki celah udara dari tali strap (jangan bersandar pada strap).'
            ],
            commonMistake: 'Bahu naik tenggelam ke leher atau lengan menempel rapat ke strap untuk mencari stabilitas curang.',
            regression: 'Support Hold dengan ujung jari kaki menyentuh lantai secara ringan (toe-assisted).',
            progression: 'Mulai putar telapak tangan keluar 15°–30° secara bertahap.'
          },
          {
            id: 'f1-a2',
            name: 'Incline Ring Push-up',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '8–12 reps',
            rest: '90 detik',
            tempo: '3-1-1-1',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2–3',
            summary: 'Push-up di ring dengan sudut badan miring 35°–45° untuk membangun kontrol dada dan stabilisator bahu.',
            techniqueCues: [
              'Jaga tubuh lurus dari tumit hingga ubun-ubun (jangan biarkan pinggul turun).',
              'Turun 3 detik hingga ibu jari sejajar dada luar, siku mengarah 45° ke belakang.',
              'Dorong naik hingga lengan lurus dan sedikit dorong bahu ke depan (protraksi) di puncak.'
            ],
            commonMistake: 'Pinggul melengkung ke bawah (banana back) atau ring melebar liar tak terkendali saat turun.',
            regression: 'Naikkan tali ring setinggi dada bagian bawah agar sudut badan lebih tegak.',
            progression: 'Turunkan tali ring mendekati lutut agar posisi badan makin horizontal.'
          },
          {
            id: 'f1-a3',
            name: 'Ring Scapular Push-ups',
            category: 'Mobility',
            sets: '3',
            repsOrDuration: '10–12 reps',
            rest: '60 detik',
            tempo: '2-1-2-1',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 3',
            summary: 'Melatih serratus anterior dan kontrol tulang belikat dengan lengan tetap lurus.',
            techniqueCues: [
              'Siku terkunci lurus sepanjang gerakan, tidak menekuk sama sekali.',
              'Rapatkan tulang belikat di belakang (retraksi), lalu dorong menjauh (protraksi) hingga punggung atas sedikit membulat.'
            ],
            commonMistake: 'Menekuk siku untuk menggantikan gerakan bahu atau menggerakkan kepala naik-turun.',
            regression: 'Berdiri lebih tegak mendekati titik gantung ring.',
            progression: 'Lakukan pada ketinggian ring lebih rendah.'
          },
          {
            id: 'f1-a4',
            name: 'Ring Tricep Extensions (High Angle)',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '10–12 reps',
            rest: '75 detik',
            tempo: '3-0-1-0',
            strapHeight: 'Tinggi Dada',
            rir: 'RIR 2',
            summary: 'Penguatan tendon trisep dan ekstensi siku untuk persiapan dip dan muscle-up.',
            techniqueCues: [
              'Mulai dari posisi plank condong, jaga siku tetap rapat selebar bahu.',
              'Tekuk hanya sendi siku hingga dahi sejajar di antara ring, lalu dorong kembali lurus.'
            ],
            commonMistake: 'Siku terbuka lebar ke samping atau pinggul mundur ke belakang saat mendorong.',
            regression: 'Majukan kaki agar sudut badan lebih tegak.',
            progression: 'Turunkan strap ke tinggi pinggul.'
          }
        ]
      },
      {
        dayCode: 'B',
        dayLabel: 'RABU',
        title: 'Core, Legs & Tendon Prep',
        focus: 'Integritas garis tubuh hollow, kekuatan tungkai, dan ketahanan pergelangan.',
        duration: '45–50 menit',
        exercises: [
          {
            id: 'f1-b1',
            name: 'Ring Assisted Split Squat / Pistol Prep',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '10 reps / kaki',
            rest: '75 detik',
            tempo: '3-1-1-0',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2',
            summary: 'Melatih kekuatan kaki dan keseimbangan sambil menggunakan ring sebagai penyeimbang ringan.',
            techniqueCues: [
              'Pegang ring ringan di depan dada, jangan menarik badan ke atas dengan tangan.',
              'Turunkan lutut belakang secara terkontrol hingga hampir menyentuh lantai.'
            ],
            commonMistake: 'Menarik tali terlalu keras dengan lengan sehingga beban kaki berkurang drastis.',
            regression: 'Kurangi kedalaman squat atau gunakan pegangan dua tangan lebih dekat.',
            progression: 'Kurangi bantuan tangan hingga hanya memakai dua jari.'
          },
          {
            id: 'f1-b2',
            name: 'Ring Plank Hold (Tinggi Pinggul)',
            category: 'Skill',
            sets: '3',
            repsOrDuration: '25–35 detik',
            rest: '60 detik',
            tempo: 'Isometrik',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2',
            summary: 'Plank di permukaan tidak stabil untuk mengunci koneksi core-to-shoulder.',
            techniqueCues: [
              'Kencangkan glutes dan tarik pusar ke arah tulang belakang (posterior pelvic tilt).',
              'Dorong ring ke bawah secara aktif, tahan agar ring tidak goyang.'
            ],
            commonMistake: 'Punggung bawah melengkung cekung dan bahu jatuh ke dalam.',
            regression: 'Naikkan tinggi ring ke posisi dada.',
            progression: 'Turunkan ring lebih dekat ke lantai (30 cm).'
          },
          {
            id: 'f1-b3',
            name: 'Hanging Knee Raises (Ring)',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '8–12 reps',
            rest: '75 detik',
            tempo: '2-1-2-0',
            strapHeight: 'Tinggi Penuh (Overhead)',
            rir: 'RIR 2',
            summary: 'Penguatan fleksor pinggul dan kompresi perut sambil membangun ketahanan genggaman.',
            techniqueCues: [
              'Mulai dari active hang (bahu turun menjauh dari telinga).',
              'Angkat lutut ke arah dada dengan menggulung panggul ke atas, bukan sekadar mengayun kaki.'
            ],
            commonMistake: 'Mengayunkan tubuh seperti pendulum dan kehilangan kontrol saat turun.',
            regression: 'Lakukan di lantai dengan Tuck Reverse Crunch atau kurangi tinggi angkatan lutut.',
            progression: 'Tahan posisi lutut di atas selama 2 detik setiap repetisi.'
          },
          {
            id: 'f1-b4',
            name: 'False Grip Wrist Pulses (Ringan)',
            category: 'Mobility',
            sets: '3',
            repsOrDuration: '12–15 detik',
            rest: '60 detik',
            tempo: 'Isometrik',
            strapHeight: 'Tinggi Dada',
            rir: 'RIR 3',
            diagramId: 'false-grip',
            summary: 'Adaptasi awal pergelangan tangan untuk posisi False Grip dengan kaki masih menapak lantai.',
            techniqueCues: [
              'Tempatkan pangkal pergelangan tangan (heel of the palm) tepat di atas lengkungan bawah ring.',
              'Pertahankan sebagian berat badan di kaki, rasakan regangan dan aktivasi fleksor lengan bawah tanpa nyeri tajam.'
            ],
            commonMistake: 'Langsung menggantung beban penuh di minggu pertama hingga memicu nyeri pergelangan atau epikondilitis.',
            regression: 'Berdiri lebih tegak agar beban ke pergelangan lebih ringan.',
            progression: 'Perlahan condongkan badan ke belakang untuk menambah beban tarikan.'
          }
        ]
      },
      {
        dayCode: 'C',
        dayLabel: 'JUMAT',
        title: 'Pull & Scapular Control',
        focus: 'Membangun kekuatan punggung atas, latissimus, dan kontrol tarikan horizontal.',
        duration: '45–55 menit',
        exercises: [
          {
            id: 'f1-c1',
            name: 'Ring Scapular Pulls (Active Hang)',
            category: 'Skill',
            sets: '4',
            repsOrDuration: '8–10 reps',
            rest: '75 detik',
            tempo: '1-2-2-1',
            strapHeight: 'Tinggi Penuh (Overhead)',
            rir: 'RIR 2',
            summary: 'Gerakan wajib sebelum pull-up untuk mengaktifkan lower traps dan depresi skapula.',
            techniqueCues: [
              'Gantung lurus dengan siku terkunci penuh.',
              'Tarik bahu ke bawah dan dada sedikit terangkat tanpa menekuk siku sama sekali; tahan 2 detik di puncak.'
            ],
            commonMistake: 'Menekuk siku sedikit untuk menaikkan badan atau mendongakkan kepala.',
            regression: 'Kaki ditekuk ringan di lantai (assisted) untuk mengurangi beban.',
            progression: 'Tahan 3 detik di puncak dengan genggaman lebih sempit.'
          },
          {
            id: 'f1-c2',
            name: 'Incline Ring Row (45°)',
            category: 'Strength',
            sets: '4',
            repsOrDuration: '8–12 reps',
            rest: '90 detik',
            tempo: '2-1-3-1',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2',
            diagramId: 'ring-row',
            summary: 'Gerakan tarik paling aman dan efektif di ring untuk menyeimbangkan kekuatan bahu depan dan belakang.',
            techniqueCues: [
              'Mulai dengan telapak tangan menghadap ke bawah (pronated), lalu putar ke netral/menghadap tubuh saat menarik.',
              'Tarik siku ke belakang samping pinggul hingga ibu jari menyentuh rusuk/dada samping.',
              'Jaga pinggul tetap terangkat sejajar garis bahu-tumit.'
            ],
            commonMistake: 'Pinggul turun duluan, dagu menjulur ke depan, atau bahu membungkuk saat ring menyentuh dada.',
            regression: 'Mundurkan kaki atau naikkan strap sehingga sudut tubuh lebih tegak (60°).',
            progression: 'Majukan kaki ke depan sehingga sudut tubuh mendekati horizontal (20°–30°).'
          },
          {
            id: 'f1-c3',
            name: 'Ring Face Pulls',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '12–15 reps',
            rest: '60 detik',
            tempo: '2-1-2-0',
            strapHeight: 'Tinggi Dada',
            rir: 'RIR 2–3',
            summary: 'Menguatkan rear delts dan rotator cuff eksternal untuk postur bahu sehat.',
            techniqueCues: [
              'Tarik ring mengarah ke samping telinga dengan siku tinggi sejajar bahu.',
              'Putar lengan bawah ke belakang membentuk posisi "double biceps" di puncak.'
            ],
            commonMistake: 'Menarik ke dada atau menjatuhkan siku ke bawah.',
            regression: 'Berdiri lebih tegak untuk beban lebih ringan.',
            progression: 'Condongkan tubuh lebih jauh ke belakang dan tahan 2 detik di puncak.'
          },
          {
            id: 'f1-c4',
            name: 'Ring Bicep Curls (High Angle)',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '10–12 reps',
            rest: '60 detik',
            tempo: '2-1-3-0',
            strapHeight: 'Tinggi Dada',
            rir: 'RIR 2',
            summary: 'Kondisioning tendon bisep dan penguatan fleksi siku secara terkontrol.',
            techniqueCues: [
              'Telapak tangan menghadap ke atas (supinated), jaga posisi siku tetap tinggi di depan dada.',
              'Tarik dahi menuju di antara ring tanpa menurunkan siku ke pinggul.'
            ],
            commonMistake: 'Siku ikut turun dan berubah menjadi row biasa.',
            regression: 'Berdiri lebih tegak.',
            progression: 'Turunkan sudut tubuh agar lebih berat.'
          }
        ]
      },
      {
        dayCode: 'D',
        dayLabel: 'SABTU',
        title: 'Full Body Control & Assisted Dip',
        focus: 'Mengenalkan pola gerak vertikal dorong & tarik secara aman dengan bantuan kaki.',
        duration: '50–60 menit',
        exercises: [
          {
            id: 'f1-d1',
            name: 'Ring Support to Negative Dip (Toe-Assisted)',
            category: 'Skill',
            sets: '3',
            repsOrDuration: '5–6 reps (4 det turun)',
            rest: '90 detik',
            tempo: '4-1-1-1',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2–3',
            diagramId: 'ring-dip',
            summary: 'Latihan eksentrik terkontrol untuk membiasakan bahu pada posisi bawah dip tanpa kehilangan stabilitas.',
            techniqueCues: [
              'Kunci posisi support atas 1 detik, lalu turunkan tubuh perlahan 4 detik dengan siku rapat mengarah ke belakang.',
              'Gunakan ujung jari kaki menyentuh lantai hanya untuk mengontrol bagian bawah sebelum kembali naik.'
            ],
            commonMistake: 'Bahu bergulung ke depan (anterior shoulder roll) atau siku melebar liar ke samping.',
            regression: 'Kurangi kedalaman turun menjadi setengah rentang gerak dulu.',
            progression: 'Kurangi tekanan kaki di lantai hingga hanya sentuhan minimal.'
          },
          {
            id: 'f1-d2',
            name: 'Jackknife / Assisted Ring Pull-up',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '6–8 reps',
            rest: '90 detik',
            tempo: '2-1-3-0',
            strapHeight: 'Tinggi Dada',
            rir: 'RIR 2',
            summary: 'Jembatan menuju pull-up penuh dengan bantuan kaki di depan pada posisi L-duduk.',
            techniqueCues: [
              'Duduk di lantai dengan ring tepat di atas jangkauan tangan lurus.',
              'Tarik dada hingga dagu melewati ring sambil menekan tumit sekadarnya di lantai.'
            ],
            commonMistake: 'Melompat menggunakan kekuatan kaki secara penuh sehingga punggung tidak bekerja.',
            regression: 'Tekuk lutut lebih dekat agar dorongan kaki lebih membantu.',
            progression: 'Luruskan kaki penuh ke depan dan kurangi dorongan tumit.'
          },
          {
            id: 'f1-d3',
            name: 'Ring Rollout (Tinggi Pinggul)',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '8–10 reps',
            rest: '75 detik',
            tempo: '3-1-2-0',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2',
            summary: 'Anti-extension core strength dan latihan latissimus dengan lengan lurus.',
            techniqueCues: [
              'Condongkan badan ke depan sambil meluruskan lengan ke atas kepala secara terkontrol.',
              'Pertahankan posisi hollow; berhenti sebelum pinggul melengkung.'
            ],
            commonMistake: 'Pinggul jatuh duluan sehingga membebani punggung bawah.',
            regression: 'Naikkan strap atau perpendek jarak jangkauan lengan.',
            progression: 'Turunkan strap lebih rendah mendekati lutut.'
          },
          {
            id: 'f1-d4',
            name: 'Ring Dead Hang (Relaxed to Active)',
            category: 'Mobility',
            sets: '3',
            repsOrDuration: '30 detik',
            rest: '60 detik',
            tempo: 'Isometrik',
            strapHeight: 'Tinggi Penuh (Overhead)',
            rir: 'RIR 3',
            summary: 'Dekompresi tulang belakang dan penguatan grip alami di ring.',
            techniqueCues: [
              'Gantung santai 15 detik untuk membuka bahu, lalu tarik skapula aktif 15 detik terakhir.'
            ],
            commonMistake: 'Menahan napas dan menegangkan leher.',
            regression: 'Sentuhkan ujung kaki ke lantai.',
            progression: 'Tambah durasi menjadi 45 detik.'
          }
        ]
      }
    ]
  },
  {
    id: 'fase-2',
    number: '02',
    name: 'Early Intermediate',
    subtitle: 'Rings Turned Out (RTO), False Grip & Full ROM',
    weeks: 'Minggu 7–14',
    summary:
      'Memasuki ciri khas sejati latihan gymnastic rings: memutar ring keluar (RTO), menguasai Ring Dip penuh, menaklukkan Ring Push-up horizontal, serta melatih False Grip dan Skin the Cat untuk mobilitas ekstrem bahu.',
    transitionNote:
      '2 minggu pertama di Fase 2 jaga RIR 2 saat mengenalkan RTO dan Skin the Cat. Jangan memaksakan sudut putar ring 45° jika siku bagian dalam terasa tertarik tajam.',
    goals: [
      { id: 'f2-g1', text: 'RTO Ring Support Hold (putar keluar 30°–45°) stabil 3 × 25 detik' },
      { id: 'f2-g2', text: 'Full Ring Dip tanpa bantuan kaki 3 × 8–10 reps dengan lockout RTO di atas' },
      { id: 'f2-g3', text: 'Horizontal Ring Push-up 3 × 10 reps + Horizontal Ring Row 3 × 10 reps' },
      { id: 'f2-g4', text: 'False Grip Hang (lengan lurus/sedikit tekuk) 3 × 20 detik + Skin the Cat 3 × 3 reps' }
    ],
    schedule: [
      { day: 'Senin', session: 'Hari A', focus: 'RTO Support Skill & Ring Dip / Push-up', duration: '50–60 mnt' },
      { day: 'Selasa', session: 'Istirahat Aktif', focus: 'Mobilitas ROM & Core Compression (Lantai) — Protokol', duration: '20–25 mnt', isRest: true },
      { day: 'Rabu', session: 'Hari B', focus: 'Ring L-Sit Progression & Lower Body', duration: '50–60 mnt' },
      { day: 'Kamis', session: 'Istirahat Aktif', focus: 'Pancake/Pike mobility, pemulihan aktif & jalan santai', duration: '20 mnt', isRest: true },
      { day: 'Jumat', session: 'Hari C', focus: 'False Grip Pull-up & Skin the Cat', duration: '50–60 mnt' },
      { day: 'Sabtu', session: 'Hari D', focus: 'Hypertrophy & Ring Conditioning', duration: '55–65 mnt' },
      { day: 'Minggu', session: 'Istirahat', focus: 'Recovery penuh', duration: '—', isRest: true }
    ],
    sessions: [
      {
        dayCode: 'A',
        dayLabel: 'SENIN',
        title: 'RTO Skill & Vertical/Horizontal Push',
        focus: 'Mengunci external rotation bahu pada support dan menguasai Ring Dip penuh.',
        duration: '50–60 menit',
        exercises: [
          {
            id: 'f2-a1',
            name: 'RTO Ring Support Hold (30°–45°)',
            category: 'Skill',
            sets: '4',
            repsOrDuration: '20–25 detik',
            rest: '90 detik',
            tempo: 'Isometrik',
            strapHeight: 'Tinggi Dada',
            rir: 'RIR 2',
            diagramId: 'support-rto',
            summary: 'Putar telapak tangan keluar hingga ibu jari mengarah ke samping/depan dan lipatan siku menghadap ke depan.',
            techniqueCues: [
              'Pertahankan siku tetap lurus penuh saat memutar ring keluar.',
              'Tekan bahu ke bawah dan arahkan dada sedikit ke depan tanpa melengkungkan pinggang.',
              'Strap tidak boleh menyentuh lengan.'
            ],
            commonMistake: 'Memutar hanya pergelangan tangan tanpa rotasi dari sendi bahu, atau menekuk siku sedikit untuk mengurangi beban tendon.',
            regression: 'Putar keluar hanya 15°–20° terlebih dahulu.',
            progression: 'Tambahkan sedikit condong badan ke depan (RTO Lean) 2–3 cm.'
          },
          {
            id: 'f2-a2',
            name: 'Full Ring Dip (RTO Lockout)',
            category: 'Strength',
            sets: '4',
            repsOrDuration: '6–10 reps',
            rest: '120 detik',
            tempo: '3-1-1-1',
            strapHeight: 'Tinggi Dada',
            rir: 'RIR 1–2',
            diagramId: 'ring-dip',
            summary: 'Dip penuh di permukaan tidak stabil — pembangun kekuatan bahu depan, trisep, dan dada terbaik di calisthenics.',
            techniqueCues: [
              'Mulai dari support atas dengan RTO ringan.',
              'Saat turun, putar ring kembali ke posisi netral, tarik siku rapat ke samping tubuh hingga bahu sejajar atau sedikit di bawah cincin ring.',
              'Dorong naik hingga lurus penuh lalu putar kembali ke RTO di puncak.'
            ],
            commonMistake: 'Turun setengah (half-rep), siku melebar keluar, atau mengayunkan kaki untuk membantu dorongan naik.',
            regression: 'Lakukan Ring Dip Negatives 5 detik turun + bantuan ujung kaki ringan untuk naik.',
            progression: 'Tahan 2 detik di posisi paling bawah (paused bottom dip).'
          },
          {
            id: 'f2-a3',
            name: 'Horizontal Ring Push-up (Strap Rendah)',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '8–12 reps',
            rest: '90 detik',
            tempo: '3-1-1-1',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2',
            summary: 'Ring disetel hanya 15–20 cm di atas lantai untuk posisi push-up sejajar lantai.',
            techniqueCues: [
              'Pertahankan hollow body sempurna, jangan biarkan pinggul jatuh.',
              'Turun hingga dada berada di antara kedua ring (rom lebih dalam dari lantai), lalu dorong ke atas dengan memutar ring sedikit ke RTO di puncak.'
            ],
            commonMistake: 'Lengan bawah menggesek strap terus-menerus atau pinggul naik turun tidak sinkron.',
            regression: 'Naikkan tinggi ring menjadi 40 cm dari lantai.',
            progression: 'Letakkan kaki di atas bangku rendah (Decline Ring Push-up).'
          },
          {
            id: 'f2-a4',
            name: 'Ring Pike Push-up (Kaki di Lantai)',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '6–10 reps',
            rest: '90 detik',
            tempo: '3-0-1-0',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2',
            summary: 'Tekanan bahu vertikal untuk mempersiapkan handstand dan bent-arm press di ring.',
            techniqueCues: [
              'Set ring 20–30 cm dari lantai, bentuk huruf V terbalik dengan pinggul tinggi.',
              'Arahkan kepala ke depan melewati garis ring saat turun, lalu dorong kembali ke belakang.'
            ],
            commonMistake: 'Menjatuhkan kepala lurus di antara tangan sehingga bahu kehilangan tuas dorong.',
            regression: 'Mundurkan kaki atau naikkan tinggi ring.',
            progression: 'Tinggikan posisi kaki di atas kotak/kursi.'
          }
        ]
      },
      {
        dayCode: 'B',
        dayLabel: 'RABU',
        title: 'Ring L-Sit & Lower Body',
        focus: 'Kompresi hip flexor di ring dan stabilitas tungkai.',
        duration: '50–60 menit',
        exercises: [
          {
            id: 'f2-b1',
            name: 'Ring Tuck L-Sit Hold',
            category: 'Skill',
            sets: '4',
            repsOrDuration: '15–20 detik',
            rest: '75 detik',
            tempo: 'Isometrik',
            strapHeight: 'Tinggi Dada',
            rir: 'RIR 2',
            summary: 'Menahan tubuh di posisi support dengan lutut ditarik rapat ke dada.',
            techniqueCues: [
              'Dorong bahu kuat ke bawah dan putar ring sedikit ke luar (15°–30°).',
              'Angkat lutut setinggi mungkin hingga paha menempel dekat perut bawah.'
            ],
            commonMistake: 'Bahu terangkat ke telinga dan pinggul jatuh ke belakang di antara ring.',
            regression: 'Angkat satu kaki bergantian (single-leg tuck hold) selama 10 detik.',
            progression: 'Luruskan satu kaki ke depan (1-Leg Extended L-Sit).'
          },
          {
            id: 'f2-b2',
            name: 'Ring Bulgarian Split Squat',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '10 reps / kaki',
            rest: '90 detik',
            tempo: '3-1-1-0',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2',
            summary: 'Letakkan satu punggung kaki di dalam satu ring di belakang untuk tantangan stabilitas kaki tingkat lanjut.',
            techniqueCues: [
              'Jaga lutut kaki depan sejajar ujung jari kaki dan badan tegak.',
              'Turun 3 detik hingga paha depan sejajar lantai.'
            ],
            commonMistake: 'Ring belakang berayun ke samping membuat lutut depan goyah ke dalam (valgus).',
            regression: 'Gunakan kursi stabil di belakang dan pegang ring dengan tangan.',
            progression: 'Tambahkan tempo pause 2 detik di posisi paling bawah.'
          },
          {
            id: 'f2-b3',
            name: 'Ring Hamstring Curl (Kaki di Ring)',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '8–12 reps',
            rest: '75 detik',
            tempo: '2-1-3-0',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2',
            summary: 'Penguatan hamstring dan glutes dalam posisi telentang dengan tumit di ring.',
            techniqueCues: [
              'Set ring 25–30 cm dari lantai, masukkan kedua tumit, angkat pinggul menjadi glute bridge.',
              'Tarik tumit mendekati bokong sambil menjaga pinggul tetap tinggi, lalu luruskan perlahan.'
            ],
            commonMistake: 'Pinggul turun menyentuh lantai saat menarik ring.',
            regression: 'Lakukan hanya bridge hold dengan kaki lurus di ring.',
            progression: 'Lakukan satu kaki (Single-leg Ring Hamstring Curl).'
          }
        ]
      },
      {
        dayCode: 'C',
        dayLabel: 'JUMAT',
        title: 'False Grip & Skin the Cat',
        focus: 'Membangun False Grip kuat dan mobilitas ekstensi bahu penuh (German Hang).',
        duration: '50–60 menit',
        exercises: [
          {
            id: 'f2-c1',
            name: 'False Grip Hang & Bent-Arm Hold',
            category: 'Skill',
            sets: '4',
            repsOrDuration: '15–25 detik',
            rest: '90 detik',
            tempo: 'Isometrik',
            strapHeight: 'Tinggi Penuh (Overhead)',
            rir: 'RIR 2',
            diagramId: 'false-grip',
            summary: 'Fondasi wajib untuk Strict Ring Muscle-Up. Pergelangan menumpu di atas ring agar transisi tidak terhambat.',
            techniqueCues: [
              'Lipat pergelangan tangan di atas cincin sehingga bagian pangkal telapak tangan (ulnar side) menekan ring.',
              'Kunci ibu jari menempel di sisi luar ring dan aktifkan bahu (jangan lemas total).',
              'Gunakan kapur (chalk) bila perlu untuk mencegah selip.'
            ],
            commonMistake: 'Pergelangan tergelincir turun ke grip biasa setelah 3 detik pertama.',
            regression: 'False Grip Row dengan kaki di lantai untuk membangun ketahanan lebih aman.',
            progression: 'Tahan posisi puncak chest-to-ring dengan False Grip selama 10–15 detik.'
          },
          {
            id: 'f2-c2',
            name: 'Skin the Cat (Tuck) & Light German Hang',
            category: 'Mobility',
            sets: '3',
            repsOrDuration: '3–4 reps',
            rest: '120 detik',
            tempo: '3-2-3-0',
            strapHeight: 'Tinggi Penuh (Overhead)',
            rir: 'RIR 2–3',
            summary: 'Gerakan memutar tubuh melewati antara kedua lengan untuk membuka fleksibilitas bahu & menguatkan tendon bisep.',
            techniqueCues: [
              'Set ring cukup rendah jika baru belajar agar kaki bisa menyentuh lantai di titik German Hang.',
              'Tarik lutut ke dada (tuck), putar pinggul perlahan melewati kedua tangan ke belakang dengan lengan tetap lurus.',
              'Tahan 2–3 detik di posisi belakang sesuai batas nyaman bahu, lalu tarik kembali dengan kontrol.'
            ],
            commonMistake: 'Menjatuhkan pinggul terlalu cepat ke posisi German Hang atau menekuk siku saat memutar.',
            regression: 'Gunakan ring rendah sehingga ujung jari kaki menyentuh lantai saat di posisi belakang.',
            progression: 'Lakukan dengan kaki lebih lurus (Pike Skin the Cat).'
          },
          {
            id: 'f2-c3',
            name: 'Ring Pull-up (Full ROM)',
            category: 'Strength',
            sets: '4',
            repsOrDuration: '6–8 reps',
            rest: '120 detik',
            tempo: '2-1-3-1',
            strapHeight: 'Tinggi Penuh (Overhead)',
            rir: 'RIR 2',
            summary: 'Pull-up alami di mana ring bebas berputar mengikuti anatomi bahu dari pronated ke supinated.',
            techniqueCues: [
              'Mulai dari dead hang dengan telapak menghadap depan, putar alami ke netral/menghadap wajah saat menarik.',
              'Tarik hingga dada atas mendekati ring, kontrol fase turun 3 detik.'
            ],
            commonMistake: 'Hanya menaikkan dagu dengan punggung membungkuk atau kipping kaki.',
            regression: 'Jackknife Pull-up atau Negative Ring Pull-up 4 detik turun.',
            progression: 'Gunakan False Grip selama seluruh set Ring Pull-up.'
          },
          {
            id: 'f2-c4',
            name: 'Horizontal Ring Row (Kaki di Kotak)',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '8–12 reps',
            rest: '90 detik',
            tempo: '2-1-3-1',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2',
            diagramId: 'ring-row',
            summary: 'Row horizontal penuh sejajar lantai dengan beban tubuh lebih tinggi di punggung atas.',
            techniqueCues: [
              'Tumit di atas kursi/kotak sejajar tinggi ring saat lengan lurus.',
              'Tarik ring ke tulang rusuk samping dan putar ibu jari sedikit keluar di puncak.'
            ],
            commonMistake: 'Pinggul turun atau kepala jatuh ke belakang.',
            regression: 'Letakkan kaki di lantai dengan sudut lebih miring.',
            progression: 'Lakukan Wide-grip Ring Row atau berhenti 2 detik di puncak.'
          }
        ]
      },
      {
        dayCode: 'D',
        dayLabel: 'SABTU',
        title: 'Ring Conditioning & Hypertrophy',
        focus: 'Menambah volume terkontrol untuk otot penstabil, lengan, dan core.',
        duration: '55–65 menit',
        exercises: [
          {
            id: 'f2-d1',
            name: 'Ring Chest Fly (High Angle)',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '10–12 reps',
            rest: '90 detik',
            tempo: '3-1-1-1',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2',
            summary: 'Membuka rentang gerak dada dan menguatkan posisi aduksi lengan untuk persiapan Iron Cross.',
            techniqueCues: [
              'Tekuk siku sangat ringan (10°–15°) dan pertahankan sudut siku itu sepanjang gerakan.',
              'Buka tangan ke samping dengan kontrol, lalu rapatkan ring di depan dada.'
            ],
            commonMistake: 'Menekuk siku terlalu dalam hingga berubah menjadi push-up atau turun terlalu rendah hingga bahu depan nyeri.',
            regression: 'Berdiri lebih tegak agar beban lebih ringan.',
            progression: 'Turunkan tinggi ring dan tahan 1 detik di posisi terbuka.'
          },
          {
            id: 'f2-d2',
            name: 'False Grip Ring Row (Pull to Sternum)',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '8–10 reps',
            rest: '90 detik',
            tempo: '2-1-2-1',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2',
            diagramId: 'false-grip',
            summary: 'Melatih tarikan rendah ke tulang dada sambil mempertahankan False Grip.',
            techniqueCues: [
              'Tarik ring tepat ke tulang dada bagian bawah (sternum) dengan siku menempel ke rusuk.',
              'Jaga lipatan pergelangan tidak terbuka sepanjang set.'
            ],
            commonMistake: 'Menarik ke bahu atas atau melepaskan False Grip.',
            regression: 'Condongkan badan lebih tegak.',
            progression: 'Tambahkan transisi pelan dari sternum ke bottom dip dengan kaki di lantai (Baby Muscle-up).'
          },
          {
            id: 'f2-d3',
            name: 'Ring Ab Rollout (Berlutut)',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '10–12 reps',
            rest: '75 detik',
            tempo: '3-1-2-0',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2',
            summary: 'Menurunkan strap hingga 20–25 cm dari lantai untuk tantangan core tingkat lanjut.',
            techniqueCues: [
              'Mulai berlutut, kunci glutes dan perut, dorong tangan ke depan sejauh form hollow tetap terjaga.'
            ],
            commonMistake: 'Pinggul melengkung ke lantai saat mencapai titik terjauh.',
            regression: 'Naikkan strap 15 cm lebih tinggi.',
            progression: 'Lakukan dari posisi berdiri (Standing Rollout prep).'
          }
        ]
      }
    ]
  },
  {
    id: 'fase-3',
    number: '03',
    name: 'Intermediate',
    subtitle: 'Strict Ring Muscle-Up, Bulgarian Dip & Lever Awal',
    weeks: 'Minggu 15–24',
    summary:
      'Tahap transisi dari kekuatan dasar menjadi skill ikonik gymnastic rings: Strict Muscle-Up tanpa ayunan, Bulgarian Dip untuk ketahanan bahu luar, serta Tuck Front & Back Lever dengan lengan lurus terkunci.',
    transitionNote:
      'Semua gerakan straight-arm (Tuck Front/Back Lever) harus menghentikan set segera jika siku mulai menekuk akibat kelelahan. Kualitas posisi mengalahkan durasi hold.',
    goals: [
      { id: 'f3-g1', text: 'Strict Ring Muscle-Up 3 × 3–5 reps (tanpa kipping kaki, transisi halus)' },
      { id: 'f3-g2', text: 'Bulgarian Ring Dip 3 × 6–8 reps dengan kontrol penuh di posisi bawah' },
      { id: 'f3-g3', text: 'Tuck Front Lever 4 × 15 detik + Tuck Back Lever 4 × 15 detik (lengan lurus)' },
      { id: 'f3-g4', text: 'Archer Ring Row 3 × 8 reps / sisi + Ring L-Sit Full 3 × 15 detik' }
    ],
    schedule: [
      { day: 'Senin', session: 'Hari A', focus: 'Strict Muscle-Up Skill & Bulgarian Dip', duration: '60–70 mnt' },
      { day: 'Selasa', session: 'Istirahat Aktif', focus: 'Mobilitas ROM, wrist & Core Compression (Lantai)', duration: '20–25 mnt', isRest: true },
      { day: 'Rabu', session: 'Hari B', focus: 'Tuck Front/Back Lever & Ring L-Sit', duration: '55–65 mnt' },
      { day: 'Kamis', session: 'Istirahat Aktif', focus: 'Shoulder extension, thoracic & pike stretching', duration: '20 mnt', isRest: true },
      { day: 'Jumat', session: 'Hari C', focus: 'Archer Ring Row, Chest-to-Ring & Pull Power', duration: '55–65 mnt' },
      { day: 'Sabtu', session: 'Hari D', focus: 'Archer Ring Push-up, Shoulder Stand & Volume', duration: '60–70 mnt' },
      { day: 'Minggu', session: 'Istirahat', focus: 'Recovery penuh', duration: '—', isRest: true }
    ],
    sessions: [
      {
        dayCode: 'A',
        dayLabel: 'SENIN',
        title: 'Strict Muscle-Up & Bulgarian Dip',
        focus: 'Menghubungkan tarikan False Grip ke posisi bawah dip dalam satu alur mulus.',
        duration: '60–70 menit',
        exercises: [
          {
            id: 'f3-a1',
            name: 'Strict Ring Muscle-Up (atau Slow Transition Drill)',
            category: 'Skill',
            sets: '5',
            repsOrDuration: '2–4 reps',
            rest: '150 detik',
            tempo: '2-0-1-1',
            strapHeight: 'Tinggi Penuh (Overhead)',
            rir: 'RIR 1–2',
            diagramId: 'muscle-up',
            summary: 'Raja dari gerakan ring bagian atas: tarik dengan False Grip, putar bahu ke depan di atas ring, dan tekan naik.',
            techniqueCues: [
              'Tarik ring menuju dada bawah/sternum sambil menjaga tangan rapat ke tubuh (seperti menarik ritsleting).',
              'Begitu ibu jari menyentuh dada, dorong kepala dan bahu ke depan dengan cepat (seperti sit-up di atas ring) hingga siku berada tepat di atas ring.',
              'Dorong naik ke posisi RTO Support Hold.'
            ],
            commonMistake: 'Melepaskan False Grip di tengah tarikan, siku melebar jauh saat transisi, atau mengayunkan lutut (kipping).',
            regression: 'Low-Ring Banded / Foot-Assisted Slow Transition (lakukan fase transisi sangat lambat 4 detik dengan ujung kaki di lantai).',
            progression: 'Mulai dari L-Sit Hang dan tahan posisi transisi bawah selama 2 detik sebelum mendorong naik.'
          },
          {
            id: 'f3-a2',
            name: 'Bulgarian Ring Dip',
            category: 'Strength',
            sets: '4',
            repsOrDuration: '6–8 reps',
            rest: '120 detik',
            tempo: '3-1-1-1',
            strapHeight: 'Tinggi Dada',
            rir: 'RIR 2',
            summary: 'Variasi dip di mana ring diputar ke dalam (telapak mengarah ke belakang) dan tangan dibuka melebar 45° saat turun.',
            techniqueCues: [
              'Turun dengan siku membuka keluar ke samping 45°–60° sambil menjaga bahu tetap aktif (tidak jatuh).',
              'Dorong kembali ke tengah dan kunci RTO di puncak.'
            ],
            commonMistake: 'Turun terlalu dalam melebihi kapasitas fleksibilitas dada/bahu hingga bahu bagian depan terpelintir.',
            regression: 'Kurangi sudut pelebaran lengan atau lakukan tempo negatif dengan bantuan kaki.',
            progression: 'Tahan 2 detik di titik terlebar sebelum mendorong naik.'
          },
          {
            id: 'f3-a3',
            name: 'RTO Ring Push-up (45° Sepanjang Set)',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '8–10 reps',
            rest: '90 detik',
            tempo: '3-1-1-1',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2',
            summary: 'Mempertahankan putaran ring keluar 45° baik di posisi atas maupun bawah untuk membebani bisep dan dada dalam.',
            techniqueCues: [
              'Kunci ibu jari menghadap ke luar selama turun dan naik.',
              'Siku tetap lurus dengan sudut bahu yang stabil.'
            ],
            commonMistake: 'Ring kembali berputar ke dalam saat melewati bagian tersulit.',
            regression: 'Naikkan posisi strap 20 cm lebih tinggi.',
            progression: 'Condongkan bahu ke depan melewati pergelangan tangan (RTO Pseudo Planche Push-up prep).'
          }
        ]
      },
      {
        dayCode: 'B',
        dayLabel: 'RABU',
        title: 'Straight-Arm Lever & Full L-Sit',
        focus: 'Kekuatan isometrik lengan lurus dan kontrol pinggul horizontal.',
        duration: '55–65 menit',
        exercises: [
          {
            id: 'f3-b1',
            name: 'Tuck Front Lever Hold',
            category: 'Skill',
            sets: '4',
            repsOrDuration: '12–18 detik',
            rest: '120 detik',
            tempo: 'Isometrik',
            strapHeight: 'Tinggi Penuh (Overhead)',
            rir: 'RIR 2',
            diagramId: 'front-lever',
            summary: 'Menahan punggung sejajar lantai dengan bahu ditekan ke bawah dan lutut ditarik rapat ke dada.',
            techniqueCues: [
              'Siku 100% terkunci lurus, dorong ring ke bawah dengan lats seolah melakukan straight-arm pulldown.',
              'Posisikan punggung sejajar lantai dan tulang belikat tertarik rata (tidak membulat ke atas).'
            ],
            commonMistake: 'Siku sedikit menekuk untuk memudahkan tarikan atau pinggul terlalu tinggi/rendah dari garis bahu.',
            regression: 'Tuck Front Lever Raises (dinamis) atau kurangi sudut dengan pinggul lebih tinggi (45°).',
            progression: 'Buka sudut lutut menjauhi dada (Advanced Tuck Front Lever).'
          },
          {
            id: 'f3-b2',
            name: 'Tuck Back Lever Hold',
            category: 'Skill',
            sets: '4',
            repsOrDuration: '12–18 detik',
            rest: '120 detik',
            tempo: 'Isometrik',
            strapHeight: 'Tinggi Penuh (Overhead)',
            rir: 'RIR 2',
            summary: 'Masuk dari Skin the Cat dan tahan tubuh menghadap ke bawah sejajar lantai.',
            techniqueCues: [
              'Gunakan pegangan pronated (telapak ke atas/belakang saat inverted) di fase awal demi keamanan tendon bisep.',
              'Bahu ditarik aktif menjauhi telinga (protraksi ringan) dan punggung sejajar lantai.'
            ],
            commonMistake: 'Pinggul turun lebih rendah dari bahu atau melupakan aktivasi core.',
            regression: 'Lakukan hanya negatif dari posisi inverted ke German Hang selama 4 detik.',
            progression: 'Buka lutut ke posisi Advanced Tuck atau 1-Leg Back Lever.'
          },
          {
            id: 'f3-b3',
            name: 'Full Ring L-Sit Hold',
            category: 'Skill',
            sets: '4',
            repsOrDuration: '12–18 detik',
            rest: '90 detik',
            tempo: 'Isometrik',
            strapHeight: 'Tinggi Dada',
            rir: 'RIR 2',
            summary: 'Kedua kaki lurus rapat 90° di atas posisi RTO Support.',
            techniqueCues: [
              'Kunci lutut lurus dan arahkan jari kaki ke depan (pointed toes).',
              'Dorong ring ke bawah kuat dan jaga ring tidak bergetar menyentuh paha.'
            ],
            commonMistake: 'Lutut menekuk atau punggung atas membungkuk jatuh ke belakang.',
            regression: '1-Leg Extended L-Sit bergantian kanan dan kiri.',
            progression: 'Mulai angkat ujung kaki lebih tinggi menuju V-Sit prep.'
          }
        ]
      },
      {
        dayCode: 'C',
        dayLabel: 'JUMAT',
        title: 'Pull Power & Archer Mechanics',
        focus: 'Kapasitas tarikan unilateral (satu sisi dominan) dan ledakan tinggi untuk Muscle-Up.',
        duration: '55–65 menit',
        exercises: [
          {
            id: 'f3-c1',
            name: 'False Grip Chest-to-Ring Pull-up',
            category: 'Strength',
            sets: '4',
            repsOrDuration: '5–8 reps',
            rest: '120 detik',
            tempo: '1-1-3-1',
            strapHeight: 'Tinggi Penuh (Overhead)',
            rir: 'RIR 1–2',
            summary: 'Tarikan eksplosif ke bagian bawah dada dengan kontrol penuh saat turun.',
            techniqueCues: [
              'Tarik siku ke belakang samping pinggul hingga ring menyentuh sternum.',
              'Tahan 1 detik di puncak sebelum turun 3 detik.'
            ],
            commonMistake: 'Berhenti setinggi dagu dan gagal mendekatkan ring ke dada.',
            regression: 'Ring Pull-up biasa dengan tempo pause 2 detik di puncak.',
            progression: 'Tambahkan beban ringan atau lakukan L-Sit Pull-up.'
          },
          {
            id: 'f3-c2',
            name: 'Archer Ring Row',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '6–8 reps / sisi',
            rest: '90 detik',
            tempo: '2-1-2-1',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2',
            summary: 'Salah satu tangan menarik ke dada, sementara tangan lainnya diluruskan ke samping — jembatan menuju One-Arm Row.',
            techniqueCues: [
              'Tangan penarik membawa ring ke bahu/dada dengan siku rapat.',
              'Tangan lurus berfungsi sekadar penyeimbang ringan, jaga pinggul tetap rata tidak memutar.'
            ],
            commonMistake: 'Pinggul berputar mengikuti tarikan atau menekuk tangan lurus terlalu banyak.',
            regression: 'Berdiri lebih tegak.',
            progression: 'Lakukan dengan kaki di atas kotak (horizontal penuh).'
          },
          {
            id: 'f3-c3',
            name: 'Tuck Front Lever Rows',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '5–8 reps',
            rest: '120 detik',
            tempo: '2-1-2-0',
            strapHeight: 'Tinggi Penuh (Overhead)',
            rir: 'RIR 2',
            summary: 'Menarik pinggul dan punggung mendekati ring dalam posisi Tuck Front Lever horizontal.',
            techniqueCues: [
              'Pertahankan punggung tetap sejajar lantai sepanjang tarikan.',
              'Tarik hingga pinggul mendekati garis tangan, lalu luruskan siku penuh kembali.'
            ],
            commonMistake: 'Pinggul jatuh turun ke bawah saat menarik.',
            regression: 'Tuck Ice Cream Makers (naik dari dead hang ke lever).',
            progression: 'Lakukan dalam posisi Advanced Tuck.'
          }
        ]
      },
      {
        dayCode: 'D',
        dayLabel: 'SABTU',
        title: 'Archer Push & Inverted Balance',
        focus: 'Kekuatan dorong unilateral dan kontrol posisi terbalik di ring.',
        duration: '60–70 menit',
        exercises: [
          {
            id: 'f3-d1',
            name: 'Archer Ring Push-up',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '6–8 reps / sisi',
            rest: '90 detik',
            tempo: '3-1-1-1',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2',
            summary: 'Push-up satu tangan dominan sementara lengan sisi lain memanjang lurus ke samping.',
            techniqueCues: [
              'Turun ke arah satu tangan dengan dada dekat ring, jaga bahu tetap sejajar lantai.',
              'Dorong lurus dan kunci kedua ring kembali ke tengah.'
            ],
            commonMistake: 'Pinggul bergeser ke samping atau memelintir punggung bawah.',
            regression: 'Naikkan tinggi ring lebih dekat ke pinggul atas.',
            progression: 'Turunkan strap 20 cm dari lantai.'
          },
          {
            id: 'f3-d2',
            name: 'Ring Shoulder Stand (Kaki di Strap)',
            category: 'Skill',
            sets: '4',
            repsOrDuration: '20–30 detik',
            rest: '90 detik',
            tempo: 'Isometrik',
            strapHeight: 'Tinggi Dada',
            rir: 'RIR 2',
            summary: 'Belajar mengontrol posisi terbalik di ring dengan menekan bahu ke bawah dan menjaga keseimbangan.',
            techniqueCues: [
              'Masuk dari posisi dip bawah atau L-sit bent-arm, tekan bahu di atas ring dan luruskan kaki ke atas.',
              'Gunakan kontak ringan kaki ke tali strap hanya untuk koreksi keseimbangan halus.'
            ],
            commonMistake: 'Menjatuhkan seluruh berat kaki ke strap sehingga lengan berhenti menstabilkan.',
            regression: 'Lakukan Tuck Shoulder Stand dengan lutut rapat di dada.',
            progression: 'Kurangi sentuhan kaki ke strap (Free Shoulder Stand 5–10 detik).'
          },
          {
            id: 'f3-d3',
            name: 'Ring Pelican Curl Negatives',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '4–6 reps (4 det turun)',
            rest: '120 detik',
            tempo: '4-1-1-0',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2–3',
            summary: 'Kondisioning tendon bisep dan bahu depan di rentang gerak belakang — persiapan lanjutan untuk Back Lever & Planche.',
            techniqueCues: [
              'Berdiri di belakang ring dengan sudut ringan, buka tangan ke belakang pinggul sambil menjaga siku lurus bertahap.',
              'Berhenti di sudut yang terasa terkontrol sebelum mendorong atau melangkah balik.'
            ],
            commonMistake: 'Terlalu rendah dan mendadak sehingga membebani sendi bahu depan secara berlebihan.',
            regression: 'Berdiri lebih tegak mendekati titik gantung.',
            progression: 'Tahan 2 detik di posisi paling belakang sebelum menarik naik kembali.'
          }
        ]
      }
    ]
  },
  {
    id: 'fase-4',
    number: '04',
    name: 'Advanced / Pro',
    subtitle: 'Straight-Arm Mastery, Levers & Iron Cross Prep',
    weeks: 'Minggu 25+',
    summary:
      'Level elit penguasaan gymnastic rings: Strict L-Sit Muscle-Up, Straddle hingga Full Front & Back Lever, RTO Pseudo Planche Push-up, serta pengenalan beban straight-arm ekstrem untuk Iron Cross.',
    transitionNote:
      'Di Fase 4, intensitas mekanik sangat tinggi. Batasi sesi straight-arm berat maksimal 2× per minggu dan wajib ambil deload setiap 4 minggu untuk melindungi tendon bisep dan bahu.',
    goals: [
      { id: 'f4-g1', text: 'Strict L-Sit to Ring Muscle-Up 3 × 3 reps mulus tanpa ayunan' },
      { id: 'f4-g2', text: 'Straddle / Full Front Lever 4 × 8–10 detik (lengan lurus, pinggul rata)' },
      { id: 'f4-g3', text: 'Full Back Lever (Supinated Grip) 4 × 10–12 detik' },
      { id: 'f4-g4', text: 'RTO Pseudo Planche Push-up 4 × 6–8 reps + Band/Pulley Iron Cross Hold 4 × 8 detik' }
    ],
    schedule: [
      { day: 'Senin', session: 'Hari A', focus: 'RTO Pseudo Planche & Iron Cross Prep', duration: '65–75 mnt' },
      { day: 'Selasa', session: 'Istirahat Aktif', focus: 'Prehab tendon, Mobilitas ROM & Core Compression Lantai', duration: '25 mnt', isRest: true },
      { day: 'Rabu', session: 'Hari B', focus: 'Straddle/Full Front Lever & Supinated Back Lever', duration: '60–75 mnt' },
      { day: 'Kamis', session: 'Istirahat Aktif', focus: 'Pemulihan saraf, Pancake/Pike stretch & tidur optimal', duration: '20 mnt', isRest: true },
      { day: 'Jumat', session: 'Hari C', focus: 'L-Sit Muscle-Up & One-Arm Pull Progression', duration: '65–75 mnt' },
      { day: 'Sabtu', session: 'Hari D', focus: 'Bent-Arm Press to Handstand & Ring Mastery', duration: '60–75 mnt' },
      { day: 'Minggu', session: 'Istirahat', focus: 'Recovery penuh', duration: '—', isRest: true }
    ],
    sessions: [
      {
        dayCode: 'A',
        dayLabel: 'SENIN',
        title: 'Planche Push & Iron Cross Prep',
        focus: 'Beban ekstrem pada tendon bisep distal, bahu depan, dan aduksi lengan lurus.',
        duration: '65–75 menit',
        exercises: [
          {
            id: 'f4-a1',
            name: 'Band-Assisted Iron Cross Hold / Cross Pulls',
            category: 'Skill',
            sets: '4',
            repsOrDuration: '6–10 detik',
            rest: '180 detik',
            tempo: 'Isometrik',
            strapHeight: 'Tinggi Dada',
            rir: 'RIR 2',
            summary: 'Pengkondisian bertahap menuju posisi T-cross sejajar dengan bantuan resistance band atau blok di bawah tangan.',
            techniqueCues: [
              'Kunci siku 100% lurus dan putar pergelangan/ibu jari sedikit mengarah ke atas-depan.',
              'Tekan ring ke bawah dengan kekuatan latissimus dan dada, jaga bahu turun (tidak terangkat).'
            ],
            commonMistake: 'Menekuk siku walau 5° atau langsung mengurangi bantuan band terlalu cepat sebelum tendon siap.',
            regression: 'Wide RTO Support Hold (buka sudut lengan 20°–30° ke samping dari posisi support).',
            progression: 'Gunakan resistance band lebih tipis atau turunkan blok penyangga.'
          },
          {
            id: 'f4-a2',
            name: 'RTO Pseudo Planche Push-up (45°+)',
            category: 'Strength',
            sets: '4',
            repsOrDuration: '5–8 reps',
            rest: '150 detik',
            tempo: '3-1-1-1',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 1–2',
            summary: 'Push-up di ring rendah dengan bahu condong jauh ke depan melewati garis tangan.',
            techniqueCues: [
              'Putar ring keluar 45° dan dorong bahu ke depan sehingga ring sejajar pinggul bawah saat posisi lurus.',
              'Pertahankan kecondongan (lean) saat turun maupun naik tanpa menarik pinggul ke belakang.'
            ],
            commonMistake: 'Bahu mundur ke belakang saat mendorong naik sehingga berubah menjadi push-up biasa.',
            regression: 'Kurangi derajat kecondongan ke depan.',
            progression: 'Tahan posisi puncak dengan kaki sedikit terangkat (Tuck Planche Hold di ring rendah).'
          },
          {
            id: 'f4-a3',
            name: 'Ring Tuck Planche Hold (Low Rings)',
            category: 'Skill',
            sets: '4',
            repsOrDuration: '8–12 detik',
            rest: '150 detik',
            tempo: 'Isometrik',
            strapHeight: 'Tinggi Pinggul',
            rir: 'RIR 2',
            summary: 'Mengangkat seluruh tubuh di atas ring rendah dengan protraction maksimal dan lengan lurus.',
            techniqueCues: [
              'Set ring 15 cm dari lantai, condongkan bahu ke depan hingga pinggul terangkat sejajar bahu.',
              'Jaga siku terkunci lurus dengan sedikit putaran keluar.'
            ],
            commonMistake: 'Pinggul lebih tinggi dari bahu dengan siku menekuk.',
            regression: 'Planche Lean Hold 15 detik dengan kaki di atas kotak sejajar ring.',
            progression: 'Buka lutut ke posisi Advanced Tuck Planche.'
          }
        ]
      },
      {
        dayCode: 'B',
        dayLabel: 'RABU',
        title: 'Straddle / Full Front & Back Lever',
        focus: 'Penguasaan penuh tuas horizontal lurus pada ring.',
        duration: '60–75 menit',
        exercises: [
          {
            id: 'f4-b1',
            name: 'Straddle / Full Front Lever Hold',
            category: 'Skill',
            sets: '5',
            repsOrDuration: '6–10 detik',
            rest: '150 detik',
            tempo: 'Isometrik',
            strapHeight: 'Tinggi Penuh (Overhead)',
            rir: 'RIR 2',
            diagramId: 'front-lever',
            summary: 'Puncak kekuatan tarik straight-arm: tubuh lurus horizontal menghadap ke atas di bawah ring.',
            techniqueCues: [
              'Tarik skapula ke bawah dan ke tengah (depression + slight retraction), kunci glutes dan quadriceps.',
              'Bayangkan mendorong ring ke arah pinggul dengan lengan tetap terkunci lurus.'
            ],
            commonMistake: 'Pinggul jatuh (pike atau arch) atau siku sedikit menekuk.',
            regression: '1-Leg Front Lever atau Banded Straddle Front Lever.',
            progression: 'Rapatkan kedua kaki (Full Front Lever) dan lakukan Front Lever Pulls.'
          },
          {
            id: 'f4-b2',
            name: 'Full Back Lever (Supinated Grip)',
            category: 'Skill',
            sets: '4',
            repsOrDuration: '8–12 detik',
            rest: '150 detik',
            tempo: 'Isometrik',
            strapHeight: 'Tinggi Penuh (Overhead)',
            rir: 'RIR 2',
            summary: 'Menahan tubuh lurus menghadap lantai dengan telapak tangan menghadap ke bawah/belakang (supinated) untuk transfer langsung ke Iron Cross.',
            techniqueCues: [
              'Mulai dengan grip supinated hanya jika pronated Back Lever sudah mudah >20 detik.',
              'Tekan dada ke bawah, aktifkan perut, dan jaga garis tubuh rata dari bahu ke ujung kaki.'
            ],
            commonMistake: 'Punggung bawah melengkung berlebihan (hyperextension).',
            regression: 'Straddle Back Lever dengan grip netral/pronated.',
            progression: 'Back Lever Pulls ke posisi Inverted Hang.'
          },
          {
            id: 'f4-b3',
            name: 'Advanced Tuck Front Lever Rows',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '5–6 reps',
            rest: '120 detik',
            tempo: '2-1-2-0',
            strapHeight: 'Tinggi Penuh (Overhead)',
            rir: 'RIR 1–2',
            summary: 'Tarikan dinamis dengan sudut paha 90° terbuka dari badan.',
            techniqueCues: [
              'Tarik ring tepat ke sisi perut bawah dengan kontrol penuh tanpa menjatuhkan pinggul.'
            ],
            commonMistake: 'Mengayun dari dead hang.',
            regression: 'Tuck Front Lever Rows.',
            progression: 'Straddle Front Lever Rows.'
          }
        ]
      },
      {
        dayCode: 'C',
        dayLabel: 'JUMAT',
        title: 'L-Sit Muscle-Up & One-Arm Pull',
        focus: 'Transisi tinggi dengan posisi L-Sit dan kekuatan tarik unilateral.',
        duration: '65–75 menit',
        exercises: [
          {
            id: 'f4-c1',
            name: 'Strict L-Sit Ring Muscle-Up',
            category: 'Skill',
            sets: '4',
            repsOrDuration: '2–3 reps',
            rest: '150 detik',
            tempo: '2-0-1-1',
            strapHeight: 'Tinggi Penuh (Overhead)',
            rir: 'RIR 1–2',
            diagramId: 'muscle-up',
            summary: 'Muscle-up paling jujur dan sulit: menjaga kaki lurus 90° dalam posisi L dari awal tarikan hingga akhir dorongan.',
            techniqueCues: [
              'Kunci L-Sit sebelum menarik, hindari menjatuhkan kaki saat melewati titik transisi.',
              'Tarik sangat tinggi ke perut atas sebelum menggulung bahu ke depan.'
            ],
            commonMistake: 'Menekuk lutut atau menjatuhkan kaki ke bawah saat transisi.',
            regression: 'Tuck L-Sit Muscle-Up.',
            progression: 'Slow-motion (5 detik) Muscle-Up tanpa momentum sama sekali.'
          },
          {
            id: 'f4-c2',
            name: 'One-Arm Ring Pull-up Progression (Archer / Assisted)',
            category: 'Strength',
            sets: '4',
            repsOrDuration: '3–5 reps / sisi',
            rest: '150 detik',
            tempo: '2-1-3-0',
            strapHeight: 'Tinggi Penuh (Overhead)',
            rir: 'RIR 2',
            summary: 'Membangun kekuatan satu lengan menggunakan bantuan tali/tangan kedua yang memegang strap lebih tinggi.',
            techniqueCues: [
              'Tangan dominan memegang ring dengan grip mantap; tangan bantu memegang strap 20–30 cm di atas ring.',
              'Fokus menarik 80% beban dengan lengan utama dan kontrol turun perlahan 3 detik.'
            ],
            commonMistake: 'Menarik terlalu keras dengan tangan yang memegang strap.',
            regression: 'Archer Ring Pull-up.',
            progression: 'Turunkan pegangan tangan bantu atau lakukan One-Arm Negatives.'
          },
          {
            id: 'f4-c3',
            name: 'Weighted Ring Pull-up / Dip Superset',
            category: 'Strength',
            sets: '3',
            repsOrDuration: '5–6 reps',
            rest: '150 detik',
            tempo: '2-1-2-1',
            strapHeight: 'Tinggi Dada',
            rir: 'RIR 1–2',
            summary: 'Menambahkan beban eksternal ringan (5–15 kg) setelah semua gerakan dasar benar-benar solid.',
            techniqueCues: [
              'Jangan biarkan beban tambahan merusak kedalaman gerak atau RTO lockout.'
            ],
            commonMistake: 'Mengorbankan rentang gerak demi angka beban.',
            regression: 'Bodyweight dengan tempo pause 3 detik di titik terberat.',
            progression: 'Tambah beban bertahap 1–2,5 kg per blok latihan.'
          }
        ]
      },
      {
        dayCode: 'D',
        dayLabel: 'SABTU',
        title: 'Ring Handstand Prep & Mastery Flow',
        focus: 'Keseimbangan terbalik bebas di ring dan ketahanan transisi.',
        duration: '60–75 menit',
        exercises: [
          {
            id: 'f4-d1',
            name: 'L-Sit to Shoulder Stand / Handstand Press',
            category: 'Skill',
            sets: '4',
            repsOrDuration: '3–5 reps',
            rest: '120 detik',
            tempo: '3-2-2-0',
            strapHeight: 'Tinggi Dada',
            rir: 'RIR 2',
            summary: 'Menghubungkan posisi L-Sit langsung menekan ke atas menjadi posisi terbalik yang terkendali.',
            techniqueCues: [
              'Tarik pinggul ke belakang melewati antara ring sambil membungkukkan badan ke depan.',
              'Buka kaki pelan ke atas menuju Shoulder Stand lalu tekan ke Handstand.'
            ],
            commonMistake: 'Terburu-buru menghentak pinggul sehingga keseimbangan terlempar ke depan.',
            regression: 'Tuck Sit to Tuck Shoulder Stand.',
            progression: 'Straight-Arm Straddle Press to Handstand di ring.'
          },
          {
            id: 'f4-d2',
            name: 'Ring Free Handstand Practice (atau Strap-Light)',
            category: 'Skill',
            sets: '4',
            repsOrDuration: '15–25 detik',
            rest: '120 detik',
            tempo: 'Isometrik',
            strapHeight: 'Tinggi Dada',
            rir: 'RIR 2',
            summary: 'Menggunakan penyesuaian halus pergelangan tangan dan tekanan bahu untuk menyeimbangkan handstand di atas ring.',
            techniqueCues: [
              'Tekan pangkal telapak tangan kuat, jaga tubuh sangat rapat (tight hollow), dan koreksi arah jatuh dengan putaran halus ring.'
            ],
            commonMistake: 'Menyenderkan tulang kering sepenuhnya pada strap.',
            regression: 'Shoulder Stand tanpa sentuhan strap.',
            progression: 'Ring Handstand Push-up (parsial lalu penuh).'
          }
        ]
      }
    ]
  }
];

export const TECHNIQUE_GUIDES: TechniqueGuide[] = [
  {
    id: 'support-rto',
    title: 'Ring Support Hold & RTO (Rings Turned Out)',
    levelTag: 'Fase 1–4 · Fondasi Wajib',
    strapSetting: 'Tinggi Dada · Jarak Selebar Bahu',
    summary:
      'Semua kekuatan dorong di ring berawal dari kemampuan menahan diri di atas ring dengan lengan lurus, bahu turun, dan telapak diputar keluar (RTO) tanpa menyentuhkan lengan ke tali.',
    idealJoints: [
      { label: 'Siku', detail: 'Terkunci lurus 180° (lipatan siku menghadap depan saat RTO)' },
      { label: 'Bahu', detail: 'Depresi penuh (menjauh dari telinga) + rotasi eksternal' },
      { label: 'Lengan vs Strap', detail: 'Celah udara 2–3 cm; dilarang menempelkan lengan ke tali' },
      { label: 'Core & Panggul', detail: 'Hollow ringan, glutes & abs aktif mencegah ayunan' }
    ],
    correctCues: [
      'Tekan cincin ring ke bawah seolah ingin menjauhkan lantai sejauh mungkin.',
      'Putar seluruh lengan dari sendi bahu hingga ibu jari mengarah keluar 30°–45°.',
      'Jaga jarak bersih antara tali strap dan lengan bawah sepanjang durasi hold.'
    ],
    wrongCues: [
      'Bahu terangkat tenggelam mendekati telinga (shrugging).',
      'Lengan menempel rapat pada tali strap sebagai penopang samping.',
      'Siku sedikit menekuk dan pinggul melengkung ke belakang (banana back).'
    ],
    drillFix: 'Latih 3 × 20 detik Support Hold dengan ujung jari kaki menyentuh lantai ringan sambil memfokuskan bahu turun dan jarak dari strap.'
  },
  {
    id: 'false-grip',
    title: 'False Grip (Kunci Transisi Muscle-Up)',
    levelTag: 'Fase 1–4 · Wajib untuk Muscle-Up',
    strapSetting: 'Tinggi Dada / Overhead',
    summary:
      'Berbeda dengan pegangan pull-up biasa yang menggantung di pangkal jari, False Grip menumpangkan pangkal telapak tangan (pergelangan tertekuk) langsung di atas cincin ring agar tarikan dapat langsung masuk ke posisi dip.',
    idealJoints: [
      { label: 'Pergelangan', detail: 'Fleksi aktif di atas lengkungan bawah ring' },
      { label: 'Titik Tumpu', detail: 'Pangkal telapak sisi kelingking (pisiform/hypothenar) menumpu di kayu' },
      { label: 'Ibu Jari', detail: 'Menjepit sisi luar ring untuk mengunci posisi' },
      { label: 'Lengan Bawah', detail: 'Fleksor lengan aktif menjaga sudut lipatan pergelangan' }
    ],
    correctCues: [
      'Masukkan tangan lebih dalam melewati ring sebelum mengepalkan jari.',
      'Gunakan kapur olahraga (chalk) di lipatan pergelangan agar tidak selip.',
      'Bangun durasi bertahap mulai dari kaki di lantai (False Grip Row) sebelum menggantung penuh.'
    ],
    wrongCues: [
      'Memegang ring hanya dengan jari seperti pull-up biasa sehingga transisi terhenti di dagu.',
      'Memaksakan beban penuh di minggu pertama saat tendon pergelangan belum siap.'
    ],
    drillFix: 'Lakukan 3 × 10 False Grip Row kaki di lantai dan 2 × 15 detik False Grip Hang di akhir pemanasan.'
  },
  {
    id: 'ring-dip',
    title: 'Ring Dip (Kedalaman & Jalur Siku)',
    levelTag: 'Fase 2–4 · Dorong Vertikal',
    strapSetting: 'Tinggi Dada',
    summary:
      'Ring Dip memberi rentang gerak lebih dalam dan menuntut stabilitas bahu jauh lebih besar dibanding parallel bar dip. Setiap repetisi harus dimulai dan diakhiri dengan posisi Support terkunci.',
    idealJoints: [
      { label: 'Posisi Bawah', detail: 'Bahu turun sejajar tinggi tangan / ibu jari menyentuh dada samping' },
      { label: 'Arah Siku', detail: 'Rapat ke belakang membentuk sudut ~30°–45°, tidak melebar liar' },
      { label: 'Badan', detail: 'Sedikit condong ke depan (10°–15°) agar jalur dorong sejajar pusat massa' },
      { label: 'Puncak', detail: 'Siku lurus penuh + putar kembali ke RTO ringan' }
    ],
    correctCues: [
      'Turun terkontrol 3 detik sambil membiarkan ring berputar kembali ke posisi netral.',
      'Rapatkan ring mendekati tulang rusuk di bagian bawah untuk stabilitas.',
      'Dorong ke atas lurus lalu kunci RTO selama 1 detik sebelum repetisi berikutnya.'
    ],
    wrongCues: [
      'Turun hanya setengah jarak (half-rep) atau menghentak bahu ke depan di titik bawah.',
      'Siku melebar 90° keluar membuat bahu depan tertekan tidak aman.',
      'Menjepit strap dengan lengan atas saat mulai lelah.'
    ],
    drillFix: 'Kuasai dulu 4 × 25 detik RTO Support Hold dan 3 × 5 repetisi Dip Negative 4 detik turun sebelum masuk ke full reps.'
  },
  {
    id: 'ring-row',
    title: 'Ring Row & Retraksi Skapula',
    levelTag: 'Fase 1–3 · Tarik Horizontal',
    strapSetting: 'Tinggi Pinggul',
    summary:
      'Gerakan fundamental untuk menguatkan punggung tengah, rear delts, dan postur. Kuncinya adalah mempertahankan tubuh lurus seperti papan baja tanpa membiarkan pinggul jatuh duluan.',
    idealJoints: [
      { label: 'Garis Tubuh', detail: 'Tumit–pinggul–bahu membentuk satu garis lurus (plank terbalik)' },
      { label: 'Rotasi Grip', detail: 'Mulai pronated di bawah → netral/supinated saat menyentuh dada' },
      { label: 'Puncak Tarikan', detail: 'Ring menyentuh dada samping, tulang belikat rapat tanpa bahu terangkat' },
      { label: 'Kepala', detail: 'Netral memandang ke depan-atas, dagu tidak menjulur' }
    ],
    correctCues: [
      'Awali tarikan dengan menyatukan tulang belikat ke belakang dan ke bawah.',
      'Tarik siku melewati garis tubuh ke belakang rusuk dan tahan 1 detik di puncak.',
      'Kontrol fase turun 3 detik hingga lengan lurus sempurna.'
    ],
    wrongCues: [
      'Pinggul melorot ke bawah saat tarikan menjadi berat.',
      'Menarik dengan bahu terangkat ke leher dan siku membuka terlalu tinggi.',
      'Memendekkan gerakan di sepertiga atas tanpa meluruskan lengan di bawah.'
    ],
    drillFix: 'Jika pinggul turun atau gagal menyentuh dada, mundurkan langkah 1–2 kaki agar sudut lebih tegak.'
  },
  {
    id: 'muscle-up',
    title: 'Strict Ring Muscle-Up Transition',
    levelTag: 'Fase 3–4 · Transisi Elit',
    strapSetting: 'Tinggi Penuh (Overhead)',
    summary:
      'Rahasia Muscle-Up bukan kekuatan tarik semata, melainkan jalur tarik rendah ke sternum yang rapat dengan tubuh diikuti rotasi bahu ke depan (transisi) dalam ruang sesempit mungkin.',
    idealJoints: [
      { label: 'Grip Awal', detail: 'False Grip terkunci dari posisi gantung hingga melewati transisi' },
      { label: 'Jalur Tarikan', detail: 'Ring menempel dekat garis tengah dada/sternum, siku mengarah ke bawah' },
      { label: 'Fase Transisi', detail: 'Kepala & bahu bergerak cepat ke depan ("head through the window")' },
      { label: 'Posisi Tangkap', detail: 'Masuk tepat ke posisi bawah dip yang rapat, bukan di luar bahu' }
    ],
    correctCues: [
      'Tarik ring ke tulang dada bagian bawah (bukan ke bahu atau leher).',
      'Segera lakukan gerakan "sit-up" membawa dada melewati atas ring saat ibu jari menyentuh rusuk.',
      'Pertahankan siku tetap rapat mengarah ke belakang saat memutar pergelangan.'
    ],
    wrongCues: [
      'Siku terbuka melebar ke samping saat transisi ("chicken wing" atau transisi berat).',
      'Melepaskan False Grip sebelum dada melewati ring.',
      'Mengayun kaki keras (kipping) untuk melompati titik mati.'
    ],
    drillFix: 'Latih Low-Ring Slow Muscle-Up Transition (4 detik lambat dengan ujung jari kaki menyentuh lantai) sebanyak 3 × 5 reps.'
  },
  {
    id: 'front-lever',
    title: 'Front & Back Lever Alignment',
    levelTag: 'Fase 3–4 · Straight-Arm Strength',
    strapSetting: 'Tinggi Penuh (Overhead)',
    summary:
      'Posisi tuas horizontal menuntut kekuatan latissimus, core, dan tendon lengan lurus. Kunci keberhasilannya adalah menekan ring ke bawah dengan siku lurus sempurna dan menjaga panggul sejajar bahu.',
    idealJoints: [
      { label: 'Siku', detail: 'Terkunci lurus 180° — jika siku mulai menekuk, hentikan set' },
      { label: 'Skapula (Front)', detail: 'Depresi kuat ke bawah + retraksi rata (tidak membungkuk)' },
      { label: 'Skapula (Back)', detail: 'Depresi + protraksi ringan agar bahu depan terlindungi' },
      { label: 'Garis Panggul', detail: 'Sejajar horizontal dengan bahu (tidak melengkung/terlalu tinggi)' }
    ],
    correctCues: [
      'Bayangkan Anda melakukan straight-arm pulldown menekan ring menuju pinggul.',
      'Kunci otot perut dan glutes agar tubuh menjadi satu balok kaku.',
      'Gunakan progresi bertahap: Tuck → Advanced Tuck → 1-Leg → Straddle → Full.'
    ],
    wrongCues: [
      'Menekuk siku 15°–20° agar terasa lebih ringan (menghilangkan stimulus straight-arm).',
      'Pinggul jatuh di bawah bahu atau punggung bawah melengkung tajam pada Back Lever.'
    ],
    drillFix: 'Rekam video dari samping atau latih Tuck Front Lever Hold 4 × 15 detik dengan siku wajib lurus penuh.'
  }
];

export const PROGRESSION_PATHS: ProgressionPath[] = [
  {
    id: 'push-rto',
    title: 'Jalur Stabilitas & Push',
    targetSkill: 'RTO Pseudo Planche Push-up',
    keyRule: 'Jangan tambah sudut lean atau RTO sebelum hold sebelumnya stabil 25–30 detik tanpa lengan menyentuh strap.',
    steps: [
      { level: 1, name: 'Incline Push-up & Neutral Support', benchmark: '3 × 12 reps / 30 det', phaseRef: 'Fase 1' },
      { level: 2, name: 'RTO Support (30°) & Horizontal Push-up', benchmark: '4 × 25 det / 3 × 10 reps', phaseRef: 'Fase 2' },
      { level: 3, name: 'RTO 45° Push-up & Archer Ring Push-up', benchmark: '3 × 8–10 reps', phaseRef: 'Fase 3' },
      { level: 4, name: 'RTO Pseudo Planche Push-up (45°+)', benchmark: '4 × 6–8 reps', phaseRef: 'Fase 4' }
    ]
  },
  {
    id: 'dip-cross',
    title: 'Jalur Dip & Cross Prep',
    targetSkill: 'Bulgarian Dip & Iron Cross Prep',
    keyRule: 'Tendon siku membutuhkan waktu adaptasi terlama. Wajib penuhi minimal 8 minggu dip penuh sebelum melatih aduksi lengan lebar.',
    steps: [
      { level: 1, name: 'Toe-Assisted Support & Dip Negatives', benchmark: '3 × 6 reps (4 det turun)', phaseRef: 'Fase 1' },
      { level: 2, name: 'Full Ring Dip (RTO Lockout)', benchmark: '4 × 8–10 reps', phaseRef: 'Fase 2' },
      { level: 3, name: 'Bulgarian Ring Dip & Chest Fly', benchmark: '4 × 6–8 reps', phaseRef: 'Fase 3' },
      { level: 4, name: 'Wide RTO Support & Band Iron Cross', benchmark: '4 × 8–10 det', phaseRef: 'Fase 4' }
    ]
  },
  {
    id: 'pull-mu',
    title: 'Jalur Pull & Strict Muscle-Up',
    targetSkill: 'Strict L-Sit Ring Muscle-Up',
    keyRule: 'False Grip adalah kunci efisiensi. Latih False Grip pada baris/hang ringan sebelum mengejar transisi penuh.',
    steps: [
      { level: 1, name: 'Scapular Pulls & Incline Ring Row (45°)', benchmark: '4 × 10–12 reps', phaseRef: 'Fase 1' },
      { level: 2, name: 'False Grip Hang & Ring Pull-up Full', benchmark: '3 × 20 det / 4 × 8 reps', phaseRef: 'Fase 2' },
      { level: 3, name: 'Strict Ring Muscle-Up', benchmark: '5 × 3–5 reps', phaseRef: 'Fase 3' },
      { level: 4, name: 'Strict L-Sit Ring Muscle-Up', benchmark: '4 × 2–3 reps', phaseRef: 'Fase 4' }
    ]
  },
  {
    id: 'levers',
    title: 'Jalur Straight-Arm Levers',
    targetSkill: 'Full Front & Supinated Back Lever',
    keyRule: 'Hentikan repetisi segera begitu siku mulai menekuk. Straight-arm strength menuntut kunci siku 180° mutlak.',
    steps: [
      { level: 1, name: 'Hollow Body Hold & Active Hang', benchmark: '3 × 30 detik', phaseRef: 'Fase 1' },
      { level: 2, name: 'Skin the Cat & Light German Hang', benchmark: '3 × 4 reps terkontrol', phaseRef: 'Fase 2' },
      { level: 3, name: 'Tuck Front Lever & Tuck Back Lever', benchmark: '4 × 15 detik', phaseRef: 'Fase 3' },
      { level: 4, name: 'Straddle / Full Front & Supinated Back Lever', benchmark: '4 × 8–12 detik', phaseRef: 'Fase 4' }
    ]
  },
  {
    id: 'core-inversion',
    title: 'Jalur Core & Posisi Terbalik',
    targetSkill: 'Ring Press to Handstand',
    keyRule: 'Kuasai dulu posisi Shoulder Stand dengan kontrol tangan tanpa menyandarkan seluruh bobot kaki pada tali strap.',
    steps: [
      { level: 1, name: 'Ring Plank & Hanging Knee Raises', benchmark: '3 × 30 det / 12 reps', phaseRef: 'Fase 1' },
      { level: 2, name: 'Tuck L-Sit Hold & Ring Ab Rollout', benchmark: '4 × 15–20 det', phaseRef: 'Fase 2' },
      { level: 3, name: 'Full Ring L-Sit & Shoulder Stand', benchmark: '4 × 15–20 det', phaseRef: 'Fase 3' },
      { level: 4, name: 'L-Sit Press & Free Ring Handstand', benchmark: '4 × 15–25 det', phaseRef: 'Fase 4' }
    ]
  }
];

export const LEVEL_UP_CRITERIA = [
  {
    type: 'Strength Exercises (Push-up, Dip, Row, Pull-up)',
    criteria: 'Semua set mencapai batas atas rep range dengan form bersih dan RIR 2+ tersisa → tambah kesulitan sudut / naik ke variasi berikutnya.'
  },
  {
    type: 'Skill & Isometrik (RTO Support, Lever, L-Sit)',
    criteria: 'Mampu menahan 80% target durasi (mis. 20–25 detik) secara konsisten di semua set dengan siku & bahu terkunci rapi → naik progresi.'
  },
  {
    type: 'Pindah Fase (Fase 1 → 2 → 3 → 4)',
    criteria: 'Seluruh 4 Goal Fase tercentang dan sesi terasa terkendali tanpa nyeri tajam di sendi siku/bahu → siap melangkah ke fase berikutnya.'
  }
];

export const RINGS_FAQ = [
  {
    q: 'Apakah gymnastic rings aman untuk pemula total?',
    a: 'Sangat aman, selama mengikuti aturan sudut dan regresi. Karena tinggi strap bisa diatur dan kaki tetap di lantai pada Fase 1 (Incline Ring Push-up dan Ring Row 45°), beban bisa dibuat jauh lebih ringan dari latihan bar standar sambil melatih otot penstabil bahu sejak hari pertama.'
  },
  {
    q: 'Kayu (wooden rings) atau plastik — mana yang lebih baik?',
    a: 'Wooden rings (ketebalan 28 mm standar FIG atau 32 mm) jauh lebih direkomendasikan. Kayu menyerap keringat secara alami sehingga pegangan tetap kesat saat melakukan False Grip dan RTO tanpa mudah selip.'
  },
  {
    q: 'Bagaimana membedakan nyeri otot normal (DOMS) vs nyeri tendon berbahaya?',
    a: 'DOMS terasa pegal tumpul di bagian tengah otot (dada, lat, trisep) 24–48 jam setelah latihan dan boleh dilatih ringan. Sebaliknya, nyeri tajam menusuk di lipatan siku bagian dalam, tendon bisep depan bahu, atau pergelangan saat memegang ring = sinyal STOP dan istirahat/turunkan level.'
  },
  {
    q: 'Kenapa tangan dan lengan saya bergetar hebat saat Ring Support Hold?',
    a: 'Itu sangat wajar di 2–4 minggu pertama. Sistem saraf sedang belajar merekrut otot penstabil kecil di sekitar bahu. Jangan menyerah atau menempelkan lengan ke tali strap; kurangi beban dengan menapakkan ujung jari kaki ringan dan latih konsisten 3–4× seminggu.'
  },
  {
    q: 'Di mana saja ring bisa dipasang jika berlatih di rumah?',
    a: 'Ring dapat digantung di pull-up bar kokoh, balok kayu/beton langit-langit yang teruji, tiang gawang atau palang taman calisthenics, maupun dahan pohon yang kuat dan rata. Pastikan jarak antar dua tali sekitar 50 cm dan bebas dari benda tajam di bawahnya.'
  },
  {
    q: 'Kenapa Core Compression dan Mobilitas ROM dilatih terpisah di lantai (tanpa ring)?',
    a: 'Di atas ring, bahu, trisep, dan genggaman tangan sering lelah duluan sebelum otot perut bawah dan hip flexor mencapai batas kerjanya. Melatih Seated Pike/Straddle Lifts di lantai mengisolasi kekuatan kompresi secara murni, sementara stretching terarah membuka ROM hamstring, pinggul, dan bahu yang langsung mempermudah L-Sit, Ring Dip dalam, hingga Muscle-Up dan Lever.'
  }
];
