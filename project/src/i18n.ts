import type { Lang } from '@/types';

type Dict = Record<string, { ar: string; en: string }>;

const dict: Dict = {
  appName: { ar: 'فرسان KG1', en: 'KG1 Knights' },
  appSub: { ar: 'رحلة العباقرة', en: 'Genius Journey' },
  start: { ar: 'هيا نلعب', en: "Let's Play" },
  chooseGame: { ar: 'اختر لعبتك', en: 'Choose a Game' },
  back: { ar: 'رجوع', en: 'Back' },
  home: { ar: 'الرئيسية', en: 'Home' },
  replay: { ar: 'إعادة', en: 'Replay' },
  listenAgain: { ar: 'اسمع مرة أخرى', en: 'Listen Again' },
  next: { ar: 'التالي', en: 'Next' },
  tryAgain: { ar: 'حاول مرة أخرى', en: 'Try Again' },
  correct: { ar: 'أحسنت!', en: 'Well Done!' },
  wrong: { ar: 'لا بأس، حاول مرة أخرى', en: "That's ok, try again" },
  level: { ar: 'المستوى', en: 'Level' },
  stars: { ar: 'نجوم', en: 'stars' },
  totalStars: { ar: 'إجمالي النجوم', en: 'Total Stars' },
  certificates: { ar: 'الشهادات', en: 'Certificates' },
  excellent: { ar: 'ممتاز!', en: 'Excellent!' },
  great: { ar: 'رائع!', en: 'Great!' },
  good: { ar: 'جيد جداً!', en: 'Very Good!' },
  youWon: { ar: 'لقد فزت!', en: 'You Won!' },
  playAgain: { ar: 'العب مرة أخرى', en: 'Play Again' },
  nextLevel: { ar: 'المستوى التالي', en: 'Next Level' },
  sound: { ar: 'الصوت', en: 'Sound' },
  voice: { ar: 'النطق', en: 'Voice' },
  language: { ar: 'اللغة', en: 'Language' },
  arabic: { ar: 'العربية', en: 'Arabic' },
  english: { ar: 'English', en: 'English' },
  settings: { ar: 'الإعدادات', en: 'Settings' },
  certificateTitle: { ar: 'شهادة إنجاز', en: 'Certificate' },
  certificateText: { ar: 'حصل الطفل على هذه الشهادة لإكماله جميع المستويات بنجاح', en: 'Awarded for completing all levels successfully' },
  congrats: { ar: 'مبروك!', en: 'Congratulations!' },
  // games
  counting: { ar: 'عدّ معي', en: 'Count With Me' },
  shapes: { ar: 'الأشكال', en: 'Shapes' },
  colors: { ar: 'الألوان', en: 'Colors' },
  memory: { ar: 'لعبة الذاكرة', en: 'Memory Game' },
  patterns: { ar: 'أكمل النمط', en: 'Complete Pattern' },
  maze: { ar: 'المتاهة', en: 'Maze' },
  difference: { ar: 'اكتشف الاختلاف', en: 'Spot Difference' },
  matching: { ar: 'طابق الصور', en: 'Match Pairs' },
  size: { ar: 'كبير وصغير', en: 'Big & Small' },
  numberOrder: { ar: 'ترتيب الأرقام', en: 'Number Order' },
  tracing: { ar: 'تتبع الرقم', en: 'Trace Number' },
  // instructions
  ins_counting: { ar: 'كم عدد الأشياء التي تراها؟ اضغط على الرقم الصحيح', en: 'How many things do you see? Tap the right number' },
  ins_shapes: { ar: 'أي شكل يماثل الشكل الكبير؟', en: 'Which shape matches the big one?' },
  ins_colors: { ar: 'اضغط على الشيء الذي له نفس اللون', en: 'Tap the thing with the same color' },
  ins_memory: { ar: 'تذكّر مكان البطاقات المتشابهة واطابقها', en: 'Remember matching cards and pair them' },
  ins_patterns: { ar: 'أكمل النمط ب choosing الشكل الصحيح', en: 'Complete the pattern with the right shape' },
  ins_maze: { ar: 'اسحب النجم للوصول إلى الكنز', en: 'Drag the star to reach the treasure' },
  ins_difference: { ar: 'اضغط على الشيء المختلف', en: 'Tap the different one' },
  ins_matching: { ar: 'طابق كل صورة بنظيرتها المتشابهة', en: 'Match each picture with its pair' },
  ins_size: { ar: 'اضغط على الشيء الأكبر', en: 'Tap the bigger one' },
  ins_numberOrder: { ar: 'اضغط على الأرقام بالترتيب من 1', en: 'Tap numbers in order from 1' },
  ins_tracing: { ar: 'تتبع الرقم بإصبعك', en: 'Trace the number with your finger' },
  // numbers
  n1: { ar: 'واحد', en: 'one' }, n2: { ar: 'اثنان', en: 'two' }, n3: { ar: 'ثلاثة', en: 'three' },
  n4: { ar: 'أربعة', en: 'four' }, n5: { ar: 'خمسة', en: 'five' }, n6: { ar: 'ستة', en: 'six' },
  n7: { ar: 'سبعة', en: 'seven' }, n8: { ar: 'ثمانية', en: 'eight' }, n9: { ar: 'تسعة', en: 'nine' },
  n10: { ar: 'عشرة', en: 'ten' },
  // colors
  c_red: { ar: 'أحمر', en: 'red' }, c_blue: { ar: 'أزرق', en: 'blue' }, c_green: { ar: 'أخضر', en: 'green' },
  c_yellow: { ar: 'أصفر', en: 'yellow' }, c_purple: { ar: 'بنفسجي', en: 'purple' }, c_orange: { ar: 'برتقالي', en: 'orange' },
  // shapes
  s_circle: { ar: 'دائرة', en: 'circle' }, s_square: { ar: 'مربع', en: 'square' },
  s_triangle: { ar: 'مثلث', en: 'triangle' }, s_star: { ar: 'نجمة', en: 'star' },
  s_heart: { ar: 'قلب', en: 'heart' }, s_diamond: { ar: 'معين', en: 'diamond' },
  // mascot lines
  m_welcome: { ar: 'أهلاً يا بطل! هيا نبدأ المغامرة', en: "Welcome champion! Let's start the adventure" },
  m_pick: { ar: 'اختر لعبة من القائمة', en: 'Pick a game from the list' },
  m_greatjob: { ar: 'عمل رائع!', en: 'Great job!' },
  m_keepgoing: { ar: 'استمر، أنت تستطيع!', en: 'Keep going, you can do it!' },
  m_trynear: { ar: 'قريب جداً! حاول مرة أخرى', en: 'So close! Try again' },
  m_letsplay: { ar: 'هيا نلعب!', en: "Let's play!" },
  m_levelcomplete: { ar: 'أكملت المستوى!', en: 'Level complete!' },
  m_allcomplete: { ar: 'أكملت كل المستويات! أنت عبقري', en: 'You finished all levels! You are a genius' },
  // paywall
  pw_one_time: { ar: 'دفعة واحدة فقط - بدون اشتراك', en: 'One-time payment - no subscription' },
  pw_feature_1: { ar: '11 لعبة تعليمية بـ 5 مستويات', en: '11 educational games with 5 levels' },
  pw_feature_2: { ar: 'شخصية تتحدث وتشجع طفلك', en: 'Talking mascot that encourages your child' },
  pw_feature_3: { ar: 'بدون إنترنت بعد التثبيت', en: 'Works offline after install' },
  pw_feature_4: { ar: 'حفظ التقدم تلقائياً', en: 'Automatic progress saving' },
  pw_pay_now: { ar: 'ادفع الآن', en: 'Pay Now' },
  pw_please_wait: { ar: 'جارٍ فتح الدفع...', en: 'Opening payment...' },
  pw_install: { ar: 'ثبّت اللعبة على جهازك', en: 'Install on your device' },
  pw_installed: { ar: 'تم التثبيت ✓', en: 'Installed ✓' },
  pw_secure_note: { ar: 'دفع آمن عبر Paddle', en: 'Secure payment via Paddle' },
  pw_config_missing: { ar: 'الدفع غير مهيأ بعد. يرجى إضافة مفاتيح Paddle.', en: 'Payment not configured yet. Please add Paddle keys.' },
  pw_pay_failed: { ar: 'تعذر فتح الدفع. حاول مرة أخرى.', en: 'Could not open payment. Try again.' },
};

export function t(key: string, lang: Lang): string {
  const e = dict[key];
  if (!e) return key;
  return e[lang];
}

export function numName(n: number, lang: Lang): string {
  return t(`n${n}`, lang);
}
