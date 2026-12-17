// ===== Help Cards Pool =====
const HELP_CARDS = [
  { id: "multi", icon: "🔤", title: "اختيارات متعددة (Multi Choices)", desc: "يحوّل السؤال إلى 4 خيارات. تُستخدم مرة واحدة فقط.", limitText: "مرة واحدة" },
  { id: "double", icon: "2x", title: "مضاعفة النقاط 2x", desc: "تضاعف نقاط السؤال الحالي في حال الإجابة الصحيحة.", limitText: "مرة واحدة" },
  { id: "hint", icon: "💡", title: "الرؤية / تلميح", desc: "يكشف تلميحاً مساعداً للإجابة على السؤال.", limitText: "مرة واحدة" },
  { id: "time", icon: "📞", title: "اتصال بصديق (+20 ثانية)", desc: "يمنح الفريق 20 ثانية إضافية للتفكير.", limitText: "مرة واحدة" },
  { id: "block", icon: "🚫", title: "بلوك", desc: "يمنع الفريق الخصم من استخدام بطاقة مساعدة في دوره القادم.", limitText: "مرة واحدة" },
  { id: "pit", icon: "🕳️", title: "الحفرة", desc: "إن أخطأ الفريق، يخسر 200 نقطة تذهب للخصم.", limitText: "مرة واحدة" }
];

// ===== Trivia Categories =====
const QUESTIONS = [
  {
    id: "history", name: "تاريخ", tag: "حضارات", icon: "🏛️",
    gradient: "linear-gradient(135deg, #7A5C3D, #9C7A54)",
    questions: [
      { value: 200, q: "في أي عام تأسست المملكة العربية السعودية؟", a: "1932م", options: ["1932م", "1902م", "1945م", "1925م"], hint: "في عهد الملك عبدالعزيز آل سعود." },
      { value: 200, q: "من هو أول خليفة في الإسلام؟", a: "أبو بكر الصديق", options: ["أبو بكر الصديق", "عمر بن الخطاب", "عثمان بن عفان", "علي بن أبي طالب"], hint: "لقب بالصديق." },
      { value: 400, q: "ما اسم المعركة التي انتصر فيها المسلمون على الفرس عام 636م؟", a: "معركة القادسية", options: ["معركة القادسية", "معركة اليرموك", "معركة بدر", "معركة حنين"], hint: "قادها سعد بن أبي وقاص." },
      { value: 400, q: "من هو مؤسس الدولة الأموية؟", a: "معاوية بن أبي سفيان", options: ["معاوية بن أبي سفيان", "عبدالملك بن مروان", "الوليد بن عبدالملك", "هشام بن عبدالملك"], hint: "نقل عاصمة الخلافة إلى دمشق." },
      { value: 600, q: "في أي عام سقطت غرناطة آخر معاقل المسلمين في الأندلس؟", a: "1492م", options: ["1492م", "1453م", "1517م", "1258م"], hint: "نفس عام رحلة كولومبوس الشهيرة." },
      { value: 600, q: "ما اسم الحضارة التي بنت مدينة البتراء؟", a: "الأنباط", options: ["الأنباط", "الفراعنة", "البابليون", "الرومان"], hint: "حضارة عربية قديمة في جنوب الأردن." }
    ]
  },
  {
    id: "geography", name: "جغرافيا", tag: "خرائط", icon: "🗺️",
    gradient: "linear-gradient(135deg, #4a6b5d, #7fa38f)",
    questions: [
      { value: 200, q: "ما عاصمة اليابان؟", a: "طوكيو", options: ["طوكيو", "أوساكا", "كيوتو", "بكين"], hint: "استضافت الأولمبياد مرات عديدة." },
      { value: 200, q: "ما أكبر قارة في العالم من حيث المساحة؟", a: "آسيا", options: ["آسيا", "أفريقيا", "أوروبا", "أمريكا الشمالية"], hint: "يقع فيها أعلى جبل في العالم." },
      { value: 400, q: "ما أطول نهر في العالم؟", a: "نهر النيل", options: ["نهر النيل", "نهر الأمازون", "نهر المسيسيبي", "نهر اليانغتسي"], hint: "يمر في مصر والسودان." },
      { value: 400, q: "ما اسم أكبر صحراء حارة في العالم؟", a: "الصحراء الكبرى", options: ["الصحراء الكبرى", "صحراء الربع الخالي", "صحراء غوبي", "صحراء كالاهاري"], hint: "تقع في شمال أفريقيا." },
      { value: 600, q: "ما أعلى قمة جبلية في العالم؟", a: "قمة إيفرست", options: ["قمة إيفرست", "كيه تو", "كليمنجارو", "مونت بلان"], hint: "تقع في سلسلة الهمالايا." },
      { value: 600, q: "ما المضيق الذي يفصل بين آسيا وأفريقيا؟", a: "مضيق باب المندب", options: ["مضيق باب المندب", "مضيق جبل طارق", "مضيق هرمز", "مضيق البوسفور"], hint: "يربط البحر الأحمر بخليج عدن." }
    ]
  },
  {
    id: "science", name: "علوم", tag: "فضاء وأحياء", icon: "🔬",
    gradient: "linear-gradient(135deg, #5c5346, #94866f)",
    questions: [
      { value: 200, q: "ما الغاز الذي تحتاجه النباتات للقيام بعملية البناء الضوئي؟", a: "ثاني أكسيد الكربون", options: ["ثاني أكسيد الكربون", "الأكسجين", "النيتروجين", "الهيدروجين"], hint: "نطلقه عند الزفير." },
      { value: 200, q: "كم عدد كواكب المجموعة الشمسية؟", a: "8 كواكب", options: ["8 كواكب", "9 كواكب", "7 كواكب", "10 كواكب"], hint: "أُعيد تصنيف بلوتو ككوكب قزم." },
      { value: 400, q: "ما العضو المسؤول عن ضخ الدم في جسم الإنسان؟", a: "القلب", options: ["القلب", "الكبد", "الرئة", "الكلى"], hint: "ينبض حوالي 100 ألف مرة يومياً." },
      { value: 400, q: "ما الوحدة الأساسية للوراثة؟", a: "الجين", options: ["الجين", "الخلية", "النسيج", "الكروموسوم الصبغي"], hint: "يحمل الصفات الوراثية." },
      { value: 600, q: "ما اسم أقرب مجرة كبيرة إلى مجرتنا درب التبانة؟", a: "مجرة أندروميدا", options: ["مجرة أندروميدا", "مجرة سومبريرو", "مجرة الدوامة", "مجرة السحابة الماجلانية"], hint: "تُعرف أيضاً بـ M31." },
      { value: 600, q: "ما العنصر الأكثر وفرة في الغلاف الجوي للأرض؟", a: "النيتروجين", options: ["النيتروجين", "الأكسجين", "الأرجون", "ثاني أكسيد الكربون"], hint: "يشكل نحو 78% من الهواء." }
    ]
  },
  {
    id: "saudi", name: "السعودية", tag: "وطن", icon: "🇸🇦",
    gradient: "linear-gradient(135deg, #3f6b4e, #75a685)",
    questions: [
      { value: 200, q: "ما عاصمة المملكة العربية السعودية؟", a: "الرياض", options: ["الرياض", "جدة", "الدمام", "مكة المكرمة"], hint: "مقر وزارة الخارجية والديوان الملكي." },
      { value: 200, q: "ما أكبر مدينة سعودية من حيث عدد السكان؟", a: "الرياض", options: ["الرياض", "جدة", "مكة المكرمة", "المدينة المنورة"], hint: "هي العاصمة أيضاً." },
      { value: 400, q: "ما اسم أعلى قمة جبلية في السعودية؟", a: "جبل السودة", options: ["جبل السودة", "جبل أحد", "جبل طويق", "جبل اللوز"], hint: "يقع في منطقة عسير." },
      { value: 400, q: "في أي عام تم توحيد المملكة العربية السعودية؟", a: "1932م", options: ["1932م", "1902م", "1953م", "1921م"], hint: "يصادف 23 سبتمبر من كل عام." },
      { value: 600, q: "ما اسم المشروع الاقتصادي الضخم في شمال غرب السعودية؟", a: "نيوم", options: ["نيوم", "القدية", "البحر الأحمر", "الدرعية"], hint: "يقع على البحر الأحمر قرب تبوك." },
      { value: 600, q: "ما البحر الذي تطل عليه السعودية من الغرب؟", a: "البحر الأحمر", options: ["البحر الأحمر", "الخليج العربي", "بحر العرب", "البحر المتوسط"], hint: "يفصل الجزيرة العربية عن أفريقيا." }
    ]
  },
  {
    id: "sports", name: "رياضة", tag: "مباريات", icon: "⚽",
    gradient: "linear-gradient(135deg, #8c5a3c, #c48a61)",
    questions: [
      { value: 200, q: "كم عدد لاعبي فريق كرة القدم داخل الملعب؟", a: "11 لاعباً", options: ["11 لاعباً", "10 لاعبين", "12 لاعباً", "9 لاعبين"], hint: "بالإضافة إلى حارس المرمى." },
      { value: 200, q: "ما المنتخب الذي فاز بكأس العالم 2022؟", a: "الأرجنتين", options: ["الأرجنتين", "فرنسا", "البرازيل", "ألمانيا"], hint: "بقيادة ليونيل ميسي." },
      { value: 400, q: "في أي رياضة تُستخدم الريشة والمضرب؟", a: "الريشة الطائرة", options: ["الريشة الطائرة", "التنس", "الإسكواش", "تنس الطاولة"], hint: "تُلعب عبر شبكة عالية." },
      { value: 400, q: "كم مرة فاز منتخب البرازيل بكأس العالم؟", a: "5 مرات", options: ["5 مرات", "4 مرات", "6 مرات", "3 مرات"], hint: "الأكثر تتويجاً في التاريخ." },
      { value: 600, q: "من هو اللاعب الأكثر فوزاً بجائزة الكرة الذهبية؟", a: "ليونيل ميسي", options: ["ليونيل ميسي", "كريستيانو رونالدو", "ميشيل بلاتيني", "يوهان كرويف"], hint: "فاز بها 8 مرات." },
      { value: 600, q: "ما أكبر بطولة أندية في أوروبا؟", a: "دوري أبطال أوروبا", options: ["دوري أبطال أوروبا", "الدوري الأوروبي", "كأس السوبر الأوروبي", "دوري المؤتمر"], hint: "تُعرف بدوري الأبطال." }
    ]
  },
  {
    id: "art", name: "فن وأدب", tag: "روايات", icon: "🎭",
    gradient: "linear-gradient(135deg, #6b4c5e, #a67c92)",
    questions: [
      { value: 200, q: "من كتب رواية البؤساء؟", a: "فيكتور هوغو", options: ["فيكتور هوغو", "تشارلز ديكنز", "ليو تولستوي", "نجيب محفوظ"], hint: "أديب فرنسي شهير." },
      { value: 200, q: "من هو شاعر النيل؟", a: "حافظ إبراهيم", options: ["حافظ إبراهيم", "أحمد شوقي", "محمود درويش", "المتنبي"], hint: "عاصر أحمد شوقي." },
      { value: 400, q: "من الملقب بأمير الشعراء؟", a: "أحمد شوقي", options: ["أحمد شوقي", "حافظ إبراهيم", "البحتري", "الجاحظ"], hint: "صاحب مسرحية مصرع كليوباترا." },
      { value: 400, q: "من قام بترجمة كتاب كليلة ودمنة إلى العربية؟", a: "ابن المقفع", options: ["ابن المقفع", "الجاحظ", "ابن خلدون", "الأصمعي"], hint: "أديب فارسي الأصل." },
      { value: 600, q: "من صاحب معلقة «قفا نبك من ذكرى حبيب ومنزل»؟", a: "امرؤ القيس", options: ["امرؤ القيس", "طرفة بن العبد", "زهير بن أبي سلمى", "عنترة بن شداد"], hint: "من أشهر شعراء الجاهلية." },
      { value: 600, q: "من مؤلف رواية «مئة عام من العزلة»؟", a: "غابرييل غارسيا ماركيز", options: ["غابرييل غارسيا ماركيز", "باولو كويلو", "إرنست همنغواي", "جورج أورويل"], hint: "أديب كولومبي حاصل على نوبل." }
    ]
  },
  {
    id: "gaming", name: "ألعاب", tag: "Gaming", icon: "🎮",
    gradient: "linear-gradient(135deg, #4b4e5a, #7c8194)",
    questions: [
      { value: 200, q: "ما اسم اللعبة الشهيرة التي تدور حول حرب الآلهة وتظهر فيها شخصية كريتوس؟", a: "God of War", options: ["God of War", "Dark Souls", "Elden Ring", "Assassin's Creed"], hint: "GOW اختصارها." },
      { value: 200, q: "ما اسم اللعبة التي تُعرف اختصاراً بـ LoL؟", a: "League of Legends", options: ["League of Legends", "Lords of Legends", "Land of Lore", "Last Legend"], hint: "من ألعاب MOBA الشهيرة." },
      { value: 400, q: "في أي لعبة تتنافس الفرق على زرع القنبلة؟", a: "Counter-Strike", options: ["Counter-Strike", "PUBG", "Fortnite", "Valorant"], hint: "CS اختصارها الشهير." },
      { value: 400, q: "ما اللعبة التي تعتمد على بناء العوالم بالمكعبات؟", a: "Minecraft", options: ["Minecraft", "Roblox", "Terraria", "The Sims"], hint: "طورتها شركة Mojang." },
      { value: 600, q: "ما اسم اللعبة الحائزة على جائزة أفضل لعبة في العام 2022؟", a: "Elden Ring", options: ["Elden Ring", "God of War Ragnarök", "Horizon Forbidden West", "Stray"], hint: "من تطوير FromSoftware." },
      { value: 600, q: "ما اسم أشهر بطولة عالمية لرياضات إلكترونية؟", a: "The International", options: ["The International", "World Cup", "Grand Slam", "The Masters"], hint: "مرتبطة بلعبة Dota 2." }
    ]
  },
  {
    id: "anime", name: "أنمي", tag: "Anime", icon: "🍥",
    gradient: "linear-gradient(135deg, #8f4a56, #c97b88)",
    questions: [
      { value: 200, q: "ما اسم الأنمي الذي يبحث فيه غون فريكس عن والده؟", a: "Hunter x Hunter", options: ["Hunter x Hunter", "One Piece", "Naruto", "Bleach"], hint: "HxH اختصاره." },
      { value: 200, q: "من هو بطل أنمي Dragon Ball الرئيسي؟", a: "غوكو", options: ["غوكو", "فيجيتا", "ناروتو", "لوفي"], hint: "شعره أصفر في التحول الشهير." },
      { value: 400, q: "ما قرية ناروتو الأصلية؟", a: "قرية الورق المخفية", options: ["قرية الورق المخفية", "قرية الضباب", "قرية الرمل", "قرية السحاب"], hint: "كونوها." },
      { value: 400, q: "في One Piece، ماذا يبحث طاقم لوفي عنه؟", a: "الون بيس", options: ["الون بيس", "حجر التنين", "التاج الذهبي", "سيف الشيطان"], hint: "اسم الأنمي مشتق منه." },
      { value: 600, q: "ما اسم أنمي البطل فيه يتحول إلى عملاق لقتال العمالقة؟", a: "Attack on Titan", options: ["Attack on Titan", "Demon Slayer", "Jujutsu Kaisen", "Tokyo Ghoul"], hint: "هجوم العمالقة." },
      { value: 600, q: "من مؤلف أنمي One Piece؟", a: "إييتشيرو أودا", options: ["إييتشيرو أودا", "ماساشي كيشيموتو", "تيتي كوبو", "هاجيمي إيساياما"], hint: "يُلقب بأودا سينسي." }
    ]
  },
  {
    id: "movies", name: "أفلام ومسلسلات", tag: "سينما", icon: "🎬",
    gradient: "linear-gradient(135deg, #3e3a36, #756f66)",
    questions: [
      { value: 200, q: "من بطل سلسلة أفلام John Wick؟", a: "كيانو ريفز", options: ["كيانو ريفز", "توم كروز", "ليوناردو دي كابريو", "براد بيت"], hint: "عُرف أيضاً بدوره في The Matrix." },
      { value: 200, q: "ما اسم المسلسل الكوميدي الشهير الذي يختصر بـ HIMYM؟", a: "How I Met Your Mother", options: ["How I Met Your Mother", "How I Met Your Match", "High Intensity Mother", "Home In My Mind"], hint: "تدور أحداثه في نيويورك." },
      { value: 400, q: "في أي مسلسل تظهر عبارة Winter is Coming؟", a: "Game of Thrones", options: ["Game of Thrones", "The Witcher", "Vikings", "The Lord of the Rings"], hint: "مقتبس من روايات جورج آر آر مارتن." },
      { value: 400, q: "ما اسم الفيلم الذي تظهر فيه عبارة «May the Force be with you»؟", a: "Star Wars", options: ["Star Wars", "Star Trek", "Interstellar", "Dune"], hint: "حرب النجوم." },
      { value: 600, q: "من مخرج فيلم Inception؟", a: "كريستوفر نولان", options: ["كريستوفر نولان", "ستيفن سبيلبرغ", "مارتن سكورسيزي", "كوينتن تارانتينو"], hint: "أخرج أيضاً Interstellar و Oppenheimer." },
      { value: 600, q: "ما اسم الفيلم الذي حقق أعلى إيرادات في تاريخ السينما؟", a: "Avatar", options: ["Avatar", "Avengers: Endgame", "Titanic", "Star Wars"], hint: "من إخراج جيمس كاميرون." }
    ]
  },
  {
    id: "islamic", name: "إسلاميات", tag: "ثقافة إسلامية", icon: "🕌",
    gradient: "linear-gradient(135deg, #3f6452, #6e9b84)",
    questions: [
      { value: 200, q: "كم عدد سور القرآن الكريم؟", a: "114 سورة", options: ["114 سورة", "110 سور", "120 سورة", "100 سورة"], hint: "أطولها سورة البقرة." },
      { value: 200, q: "في أي شهر يصوم المسلمون؟", a: "رمضان", options: ["رمضان", "شعبان", "ذو الحجة", "محرم"], hint: "الشهر التاسع الهجري." },
      { value: 400, q: "ما أول مسجد بُني في الإسلام؟", a: "مسجد قباء", options: ["مسجد قباء", "المسجد النبوي", "المسجد الحرام", "المسجد الأقصى"], hint: "بُني عند وصول النبي ﷺ إلى المدينة." },
      { value: 400, q: "كم عدد أركان الإسلام؟", a: "5 أركان", options: ["5 أركان", "4 أركان", "6 أركان", "7 أركان"], hint: "الشهادتان والصلاة والزكاة والصوم والحج." },
      { value: 600, q: "من هو الصحابي الملقب بسيف الله المسلول؟", a: "خالد بن الوليد", options: ["خالد بن الوليد", "علي بن أبي طالب", "سعد بن أبي وقاص", "حمزة بن عبدالمطلب"], hint: "قاد معركة اليرموك." },
      { value: 600, q: "ما أطول سورة في القرآن الكريم؟", a: "سورة البقرة", options: ["سورة البقرة", "سورة آل عمران", "سورة النساء", "سورة الكهف"], hint: "فيها آية الكرسي." }
    ]
  },
  {
    id: "general", name: "معلومات عامة", tag: "منوعات", icon: "🧠",
    gradient: "linear-gradient(135deg, #5e5249, #928272)",
    questions: [
      { value: 200, q: "كم عدد ألوان قوس قزح؟", a: "7 ألوان", options: ["7 ألوان", "5 ألوان", "6 ألوان", "8 ألوان"], hint: "تبدأ بالأحمر وتنتهي بالبنفسجي." },
      { value: 200, q: "كم عدد أيام السنة الميلادية العادية؟", a: "365 يوماً", options: ["365 يوماً", "360 يوماً", "366 يوماً", "350 يوماً"], hint: "السنة الكبيسة 366." },
      { value: 400, q: "ما العملة الرسمية في اليابان؟", a: "الين", options: ["الين", "اليوان", "الوون", "الدولار"], hint: "رمزها ¥." },
      { value: 400, q: "ما أكبر حيوان على وجه الأرض؟", a: "الحوت الأزرق", options: ["الحوت الأزرق", "الفيل الأفريقي", "الزرافة", "الديناصور"], hint: "يعيش في المحيطات." },
      { value: 600, q: "ما اسم أعلى برج في العالم؟", a: "برج خليفة", options: ["برج خليفة", "برج شنغهاي", "برج إيفل", "أبراج الكويت"], hint: "يقع في دبي." },
      { value: 600, q: "كم عدد العظام في جسم الإنسان البالغ؟", a: "206 عظمة", options: ["206 عظمة", "200 عظمة", "250 عظمة", "180 عظمة"], hint: "أكثر من 200 بقليل." }
    ]
  },
  {
    id: "tech", name: "تقنية وذكاء اصطناعي", tag: "Tech", icon: "🤖",
    gradient: "linear-gradient(135deg, #455c63, #77979f)",
    questions: [
      { value: 200, q: "ما الشركة المطورة لنظام Windows؟", a: "Microsoft", options: ["Microsoft", "Apple", "Google", "IBM"], hint: "أسسها بيل غيتس." },
      { value: 200, q: "ماذا يعني اختصار AI؟", a: "الذكاء الاصطناعي", options: ["الذكاء الاصطناعي", "الإنترنت المتقدم", "التطبيقات الذكية", "الأتمتة الدولية"], hint: "Artificial Intelligence." },
      { value: 400, q: "من هو مؤسس شركة Apple مع ستيف وزنياك؟", a: "ستيف جوبز", options: ["ستيف جوبز", "بيل غيتس", "إيلون ماسك", "مارك زوكربيرغ"], hint: "ارتبط اسمه بالآيفون." },
      { value: 400, q: "ما اسم لغة البرمجة الأكثر استخداماً في تطوير صفحات الويب التفاعلية؟", a: "JavaScript", options: ["JavaScript", "Python", "C++", "Java"], hint: "تعمل مباشرة في المتصفح." },
      { value: 600, q: "ما اسم النموذج اللغوي الشهير الذي طورته شركة OpenAI؟", a: "GPT / ChatGPT", options: ["GPT / ChatGPT", "Siri", "Alexa", "Photoshop"], hint: "نستخدمه في المحادثات النصية." },
      { value: 600, q: "ما الشركة المالكة لموقع YouTube؟", a: "Google", options: ["Google", "Meta", "Microsoft", "Amazon"], hint: "اشترته عام 2006." }
    ]
  }
];

// ===== Family Feud / ProtoQA Questions =====
const FEUD_QUESTIONS = [
  {
    id: "feud-beach",
    question: "At the beach, name something that might protect you from sun.",
    answers: [
      { text: "Umbrella", points: 38, accept: ["parasol", "beach umbrella"] },
      { text: "Sunscreen", points: 36, accept: ["sunblock", "lotion", "spf"] },
      { text: "Sun hat", points: 14, accept: ["hat", "cap"] },
      { text: "Sunglasses", points: 5, accept: ["shades"] },
      { text: "Towel", points: 3, accept: ["blanket"] },
      { text: "Shirt", points: 3, accept: ["t-shirt", "cover up"] }
    ]
  },
  {
    id: "feud-late-work",
    question: "Name a reason you might be late for work.",
    answers: [
      { text: "Traffic", points: 34, accept: ["traffic jam", "congestion"] },
      { text: "Overslept", points: 28, accept: ["slept in", "alarm didn't go off", "oversleeping"] },
      { text: "Car trouble", points: 12, accept: ["flat tire", "car broke down", "breakdown"] },
      { text: "Babysitter", points: 8, accept: ["kids", "children", "childcare"] },
      { text: "Weather", points: 6, accept: ["snow", "rain", "storm"] },
      { text: "Alarm", points: 4, accept: ["alarm clock", "clock"] }
    ]
  },
  {
    id: "feud-shower",
    question: "Name something you do in the shower.",
    answers: [
      { text: "Wash hair", points: 42, accept: ["shampoo", "wash your hair"] },
      { text: "Sing", points: 18, accept: ["singing"] },
      { text: "Shave", points: 12, accept: ["shaving"] },
      { text: "Wash body", points: 9, accept: ["soap", "scrub"] },
      { text: "Think", points: 6, accept: ["daydream", "plan"] },
      { text: "Cry", points: 3, accept: ["crying"] }
    ]
  },
  {
    id: "feud-messy-food",
    question: "Name a food that is messy to eat.",
    answers: [
      { text: "Spaghetti", points: 36, accept: ["pasta", "noodles"] },
      { text: "Ribs", points: 22, accept: ["barbecue", "bbq ribs"] },
      { text: "Pizza", points: 14, accept: ["pizza slice"] },
      { text: "Ice cream", points: 10, accept: ["ice cream cone"] },
      { text: "Tacos", points: 8, accept: ["taco"] },
      { text: "Burger", points: 5, accept: ["hamburger", "cheeseburger"] }
    ]
  },
  {
    id: "feud-tail",
    question: "Name something that has a tail.",
    answers: [
      { text: "Dog", points: 38, accept: ["puppy"] },
      { text: "Cat", points: 32, accept: ["kitten"] },
      { text: "Monkey", points: 12, accept: ["ape"] },
      { text: "Kite", points: 6, accept: ["kites"] },
      { text: "Mouse", points: 4, accept: ["rat"] },
      { text: "Horse", points: 3, accept: ["pony"] }
    ]
  },
  {
    id: "feud-kitchen",
    question: "Name something you find in a kitchen.",
    answers: [
      { text: "Stove", points: 34, accept: ["oven", "cooker"] },
      { text: "Fridge", points: 28, accept: ["refrigerator"] },
      { text: "Sink", points: 16, accept: ["basin"] },
      { text: "Microwave", points: 8, accept: ["microwave oven"] },
      { text: "Oven", points: 6, accept: ["stove"] },
      { text: "Table", points: 4, accept: ["counter", "cupboard"] }
    ]
  },
  {
    id: "feud-nervous",
    question: "Name something people do when they are nervous.",
    answers: [
      { text: "Bite nails", points: 30, accept: ["nail biting", "chew nails"] },
      { text: "Pace", points: 22, accept: ["walk back and forth", "pacing"] },
      { text: "Sweat", points: 18, accept: ["sweating", "perspire"] },
      { text: "Shake", points: 10, accept: ["tremble", "shaking"] },
      { text: "Fidget", points: 8, accept: ["tap foot", "fidgeting"] },
      { text: "Stutter", points: 5, accept: ["stammer"] }
    ]
  },
  {
    id: "feud-quiet",
    question: "Name a place where you have to be quiet.",
    answers: [
      { text: "Library", points: 44, accept: ["libraries"] },
      { text: "Church", points: 22, accept: ["mosque", "temple", "place of worship"] },
      { text: "Hospital", points: 12, accept: ["clinic"] },
      { text: "Movie theater", points: 8, accept: ["cinema", "theater"] },
      { text: "Museum", points: 5, accept: ["gallery"] },
      { text: "School", points: 3, accept: ["classroom", "exam"] }
    ]
  },
  {
    id: "feud-round",
    question: "Name something that is round.",
    answers: [
      { text: "Ball", points: 36, accept: ["sphere"] },
      { text: "Pizza", points: 20, accept: ["pie"] },
      { text: "Wheel", points: 14, accept: ["tire"] },
      { text: "Sun", points: 10, accept: ["moon"] },
      { text: "Coin", points: 8, accept: ["money", "penny"] },
      { text: "Clock", points: 5, accept: ["watch"] }
    ]
  },
  {
    id: "feud-vacation",
    question: "Name something you might forget to bring on vacation.",
    answers: [
      { text: "Toothbrush", points: 28, accept: ["tooth paste", "toothbrush and paste"] },
      { text: "Sunscreen", points: 22, accept: ["sunblock"] },
      { text: "Charger", points: 16, accept: ["phone charger", "cable"] },
      { text: "Passport", points: 12, accept: ["id", "tickets"] },
      { text: "Clothes", points: 8, accept: ["underwear", "shirt"] },
      { text: "Camera", points: 5, accept: ["phone"] }
    ]
  },
  {
    id: "feud-pet",
    question: "Name an animal that people keep as a pet.",
    answers: [
      { text: "Dog", points: 46, accept: ["puppy"] },
      { text: "Cat", points: 34, accept: ["kitten"] },
      { text: "Fish", points: 8, accept: ["goldfish"] },
      { text: "Bird", points: 6, accept: ["parrot", "budgie"] },
      { text: "Hamster", points: 4, accept: ["guinea pig"] },
      { text: "Rabbit", points: 2, accept: ["bunny"] }
    ]
  },
  {
    id: "feud-sneeze",
    question: "Name something that makes you sneeze.",
    answers: [
      { text: "Pepper", points: 34, accept: ["black pepper"] },
      { text: "Dust", points: 26, accept: ["dusty"] },
      { text: "Pollen", points: 18, accept: ["flowers", "allergies"] },
      { text: "Cat", points: 8, accept: ["pets", "dog"] },
      { text: "Cold", points: 5, accept: ["sickness", "flu"] },
      { text: "Perfume", points: 4, accept: ["spray", "cologne"] }
    ]
  },
  {
    id: "feud-rainbow",
    question: "Name a color of the rainbow.",
    answers: [
      { text: "Red", points: 30, accept: ["rojo"] },
      { text: "Blue", points: 24, accept: ["sky blue"] },
      { text: "Green", points: 16, accept: [] },
      { text: "Yellow", points: 12, accept: [] },
      { text: "Purple", points: 8, accept: ["violet"] },
      { text: "Orange", points: 6, accept: [] }
    ]
  },
  {
    id: "feud-feet",
    question: "Name something you wear on your feet.",
    answers: [
      { text: "Shoes", points: 50, accept: ["sneakers", "trainers"] },
      { text: "Socks", points: 28, accept: ["sock"] },
      { text: "Sandals", points: 10, accept: ["flip flops", "slippers"] },
      { text: "Boots", points: 6, accept: ["boot"] },
      { text: "Slippers", points: 4, accept: ["house shoes"] },
      { text: "Barefoot", points: 2, accept: ["nothing"] }
    ]
  },
  {
    id: "feud-holiday",
    question: "Name a holiday people celebrate.",
    answers: [
      { text: "Christmas", points: 40, accept: ["xmas"] },
      { text: "Thanksgiving", points: 20, accept: [] },
      { text: "Halloween", points: 14, accept: [] },
      { text: "Easter", points: 10, accept: [] },
      { text: "New Year", points: 8, accept: ["new year's", "new years"] },
      { text: "Birthday", points: 4, accept: ["anniversary"] }
    ]
  }
];

// ===== Game 3: Leaderboard Prompts =====
const LEADERBOARD_PROMPTS = [
  {
    id: "ballon-dor",
    title: "الفائزون بجائزة الكرة الذهبية (Ballon d'Or)",
    prompt: "اذكر أكبر عدد من الفائزين بجائزة الكرة الذهبية (Ballon d'Or) عبر التاريخ!",
    hint: "الأسماء الحديثة الشائعة تعطي نقاطاً أقل (50-100)، بينما الفائزون القدامى أو النادرون يعطون نقاطاً مرتفعة (300-600).",
    answers: [
      { name: "ليونيل ميسي", points: 60, tier: "حديثة شائعة", aliases: ["ميسي", "lionel messi", "messi", "ليو ميسي"] },
      { name: "كريستيانو رونالدو", points: 60, tier: "حديثة شائعة", aliases: ["رونالدو", "كريستيانو", "cristiano ronaldo", "cristiano", "ronaldo", "cr7"] },
      { name: "كيليان مبابي", points: 70, tier: "حديثة", aliases: ["مبابي", "kylian mbappe", "mbappe"] },
      { name: "كريم بنزيما", points: 75, tier: "حديثة", aliases: ["بنزيما", "karim benzema", "benzema"] },
      { name: "لوكا مودريتش", points: 85, tier: "حديثة", aliases: ["مودريتش", "luka modric", "modric"] },
      { name: "رودري", points: 80, tier: "حديثة", aliases: ["rodri"] },
      { name: "فينيسيوس جونيور", points: 75, tier: "حديثة", aliases: ["فينيسيوس", "vinicius", "vinicius junior"] },
      { name: "روبرت ليفاندوفسكي", points: 90, tier: "شائعة", aliases: ["ليفاندوفسكي", "lewandowski", "robert lewandowski"] },
      { name: "محمد صلاح", points: 95, tier: "شائعة", aliases: ["صلاح", "mohamed salah", "salah"] },
      { name: "إيرلينغ هالاند", points: 95, tier: "شائعة", aliases: ["هالاند", "haaland", "erling haaland"] },
      { name: "نيمار", points: 100, tier: "شائعة", aliases: ["neymar"] },
      { name: "زين الدين زيدان", points: 160, tier: "متوسطة", aliases: ["زيدان", "zinedine zidane", "zidane"] },
      { name: "رونالدينيو", points: 170, tier: "متوسطة", aliases: ["ronaldinho", "رونالدينهو"] },
      { name: "كاكا", points: 180, tier: "متوسطة", aliases: ["kaka", "كاكا"] },
      { name: "فابيو كانافارو", points: 210, tier: "متوسطة", aliases: ["كانافارو", "cannavaro", "fabio cannavaro"] },
      { name: "بافل نيدفيد", points: 230, tier: "متوسطة", aliases: ["نيدفيد", "pavel nedved", "nedved"] },
      { name: "أندريه شيفتشينكو", points: 230, tier: "متوسطة", aliases: ["شيفتشينكو", "shevchenko", "andriy shevchenko"] },
      { name: "لويس فيغو", points: 220, tier: "متوسطة", aliases: ["فيغو", "luis figo", "figo"] },
      { name: "ريفالدو", points: 220, tier: "متوسطة", aliases: ["rivaldo"] },
      { name: "مايكل أوين", points: 250, tier: "متوسطة", aliases: ["أوين", "michael owen", "owen"] },
      { name: "روبرتو باجيو", points: 240, tier: "متوسطة", aliases: ["باجيو", "roberto baggio", "baggio"] },
      { name: "رونالدو نازاريو (الظاهرة)", points: 200, tier: "متوسطة", aliases: ["رونالدو نازاريو", "الظاهرة", "رونالدو البرازيلي", "ronaldo nazario", "ronaldo r9", "r9", "ronaldo fenomeno"] },
      { name: "ماركو فان باستن", points: 260, tier: "متوسطة", aliases: ["فان باستن", "van basten", "marco van basten"] },
      { name: "رود خوليت", points: 280, tier: "نادرة نسبياً", aliases: ["خوليت", "gullit", "ruud gullit"] },
      { name: "لوثار ماتيوس", points: 280, tier: "نادرة نسبياً", aliases: ["ماتيوس", "lothar matthaus", "matthaus"] },
      { name: "هريستو ستويتشكوف", points: 300, tier: "نادرة", aliases: ["ستويتشكوف", "stoichkov", "hristo stoichkov"] },
      { name: "ماتياس زامر", points: 330, tier: "نادرة", aliases: ["زامر", "sammer", "matthias sammer"] },
      { name: "ميشيل بلاتيني", points: 340, tier: "نادرة/تاريخية", aliases: ["بلاتيني", "michel platini", "platini"] },
      { name: "يوهان كرويف", points: 350, tier: "نادرة/تاريخية", aliases: ["كرويف", "cruyff", "johan cruyff"] },
      { name: "فرانز بيكنباور", points: 360, tier: "نادرة/تاريخية", aliases: ["بيكنباور", "beckenbauer", "franz beckenbauer"] },
      { name: "جيرد مولر", points: 370, tier: "نادرة/تاريخية", aliases: ["مولر", "gerd muller", "muller"] },
      { name: "كارل هاينز رومينيغه", points: 380, tier: "نادرة/تاريخية", aliases: ["رومينيغه", "rummenigge", "karl-heinz rummenigge"] },
      { name: "كيفن كيغان", points: 390, tier: "نادرة/تاريخية", aliases: ["كيغان", "keegan", "kevin keegan"] },
      { name: "بوبي تشارلتون", points: 400, tier: "نادرة/تاريخية", aliases: ["تشارلتون", "bobby charlton", "charlton"] },
      { name: "جورج بست", points: 420, tier: "نادرة/تاريخية", aliases: ["جورج بست", "george best"] },
      { name: "دينيس لو", points: 430, tier: "نادرة/تاريخية", aliases: ["دينيس لو", "denis law"] },
      { name: "ألفريدو دي ستيفانو", points: 450, tier: "نادرة/تاريخية", aliases: ["دي ستيفانو", "di stefano", "alfredo di stefano"] },
      { name: "ريموند كوبا", points: 480, tier: "نادرة جداً", aliases: ["كوبا", "kopa", "raymond kopa"] },
      { name: "لويس سواريز ميرامونتيس", points: 500, tier: "نادرة جداً", aliases: ["سواريز ميرامونتيس", "luis suarez miramontes"] },
      { name: "جوزيف ماسوبست", points: 530, tier: "نادرة جداً", aliases: ["ماسوبست", "masopust", "joseph masopust"] },
      { name: "ألان سيمونسن", points: 550, tier: "نادرة جداً", aliases: ["سيمونسن", "simonsen", "allan simonsen"] },
      { name: "إيغور بيلانوف", points: 560, tier: "نادرة جداً", aliases: ["بيلانوف", "belanov", "igor belanov"] },
      { name: "جان بيير بابان", points: 400, tier: "نادرة", aliases: ["بابان", "papin", "jean-pierre papin"] },
      { name: "ستانلي ماثيوز", points: 600, tier: "أسطورية/نادرة جداً", aliases: ["ماثيوز", "stanley matthews", "matthews"] }
    ]
  },
  {
    id: "world-cup-winners",
    title: "الفائزون بكأس العالم للمنتخبات",
    prompt: "اذكر المنتخبات التي فازت بكأس العالم لكرة القدم (اذكر الدولة فقط).",
    hint: "الدول التي فازت بلقب واحد نادرة وتعطي نقاطاً أعلى من البرازيل وألمانيا.",
    answers: [
      { name: "البرازيل", points: 50, tier: "شائعة", aliases: ["brazil", "برازيل"] },
      { name: "ألمانيا", points: 60, tier: "شائعة", aliases: ["germany", "المانيا", "west germany"] },
      { name: "الأرجنتين", points: 60, tier: "شائعة", aliases: ["argentina", "ارجنتين"] },
      { name: "إيطاليا", points: 80, tier: "شائعة", aliases: ["italy", "ايطاليا"] },
      { name: "فرنسا", points: 90, tier: "شائعة", aliases: ["france", "فرنسا"] },
      { name: "أوروغواي", points: 260, tier: "نادرة", aliases: ["uruguay", "اوروغواي", "اوروجواي"] },
      { name: "إنجلترا", points: 320, tier: "نادرة", aliases: ["england", "انجلترا", "بريطانيا"] },
      { name: "إسبانيا", points: 280, tier: "نادرة", aliases: ["spain", "اسبانيا"] }
    ]
  },
  {
    id: "oscars-best-picture",
    title: "الفائزون بجائزة الأوسكار لأفضل فيلم",
    prompt: "اذكر أفلاماً فازت بجائزة الأوسكار لأفضل فيلم (Best Picture) عبر التاريخ!",
    hint: "الأفلام الحديثة الشائعة تعطي نقاطاً أقل من الكلاسيكيات القديمة.",
    answers: [
      { name: "Oppenheimer (2023)", points: 50, tier: "حديثة شائعة", aliases: ["oppenheimer", "اوبنهايمر"] },
      { name: "Everything Everywhere All at Once", points: 70, tier: "حديثة", aliases: ["everything everywhere all at once", "كل شيء في كل مكان"] },
      { name: "Parasite", points: 80, tier: "حديثة", aliases: ["parasite", "الطفيلي"] },
      { name: "Titanic", points: 60, tier: "شائعة", aliases: ["titanic", "تايتانيك"] },
      { name: "The Lord of the Rings: Return of the King", points: 80, tier: "شائعة", aliases: ["return of the king", "سيد الخواتم", "lotr"] },
      { name: "Gladiator", points: 100, tier: "شائعة", aliases: ["gladiator", "المصارع"] },
      { name: "Forrest Gump", points: 90, tier: "شائعة", aliases: ["forrest gump", "فورست غامب"] },
      { name: "The Godfather", points: 120, tier: "كلاسيكية شائعة", aliases: ["the godfather", "العراب"] },
      { name: "The Godfather Part II", points: 160, tier: "كلاسيكية", aliases: ["the godfather part ii", "godfather 2", "العراب 2"] },
      { name: "Schindler's List", points: 130, tier: "كلاسيكية شائعة", aliases: ["schindlers list", "قائمة شندلر", "schindler's list"] },
      { name: "The Silence of the Lambs", points: 180, tier: "كلاسيكية", aliases: ["silence of the lambs", "صمت الحملان"] },
      { name: "Braveheart", points: 220, tier: "متوسطة", aliases: ["braveheart", "قلب شجاع"] },
      { name: "The Departed", points: 190, tier: "متوسطة", aliases: ["the departed", "المغادرون"] },
      { name: "No Country for Old Men", points: 240, tier: "متوسطة", aliases: ["no country for old men", "لا بلد للعجائز"] },
      { name: "Slumdog Millionaire", points: 170, tier: "متوسطة", aliases: ["slumdog millionaire", "المليونير المتشرد"] },
      { name: "The King's Speech", points: 200, tier: "متوسطة", aliases: ["the kings speech", "خطاب الملك"] },
      { name: "Amadeus", points: 280, tier: "كلاسيكية", aliases: ["amadeus", "اماديوس"] },
      { name: "Gandhi", points: 290, tier: "كلاسيكية", aliases: ["gandhi", "غاندي"] },
      { name: "Rocky", points: 260, tier: "كلاسيكية", aliases: ["rocky", "روكي"] },
      { name: "One Flew Over the Cuckoo's Nest", points: 300, tier: "نادرة", aliases: ["one flew over the cuckoos nest", "طارت فوق عش الوقواق"] },
      { name: "Lawrence of Arabia", points: 350, tier: "نادرة/تاريخية", aliases: ["lawrence of arabia", "لورنس العرب"] },
      { name: "Ben-Hur", points: 380, tier: "نادرة/تاريخية", aliases: ["ben hur", "بن هور"] },
      { name: "Casablanca", points: 360, tier: "نادرة/تاريخية", aliases: ["casablanca", "كازابلانكا", "الدار البيضاء"] },
      { name: "Gone with the Wind", points: 340, tier: "نادرة/تاريخية", aliases: ["gone with the wind", "ذهب مع الريح"] },
      { name: "It Happened One Night", points: 500, tier: "نادرة جداً", aliases: ["it happened one night"] },
      { name: "All Quiet on the Western Front", points: 520, tier: "نادرة جداً", aliases: ["all quiet on the western front"] },
      { name: "Wings (1927)", points: 600, tier: "أسطورية/نادرة جداً", aliases: ["wings", "wings 1927", "اجنحة"] }
    ]
  },
  {
    id: "champions-league",
    title: "أبطال دوري أبطال أوروبا (الأندية)",
    prompt: "اذكر الأندية التي فازت بدوري أبطال أوروبا (كأس أوروبا) عبر التاريخ!",
    hint: "الأندية التي فازت مرة أو مرتين فقط تعطي نقاطاً أعلى من ريال مدريد وميلان.",
    answers: [
      { name: "ريال مدريد", points: 40, tier: "شائعة جداً", aliases: ["real madrid", "ريال"] },
      { name: "ميلان", points: 70, tier: "شائعة", aliases: ["ac milan", "milan", "إيه سي ميلان"] },
      { name: "بايرن ميونخ", points: 65, tier: "شائعة", aliases: ["bayern munich", "bayern", "بايرن"] },
      { name: "ليفربول", points: 80, tier: "شائعة", aliases: ["liverpool"] },
      { name: "برشلونة", points: 70, tier: "شائعة", aliases: ["barcelona", "barca"] },
      { name: "أياكس", points: 160, tier: "متوسطة", aliases: ["ajax", "اياكس"] },
      { name: "مانشستر يونايتد", points: 90, tier: "شائعة", aliases: ["manchester united", "man utd", "مان يونايتد"] },
      { name: "يوفنتوس", points: 120, tier: "متوسطة", aliases: ["juventus", "يوفي"] },
      { name: "إنتر ميلان", points: 140, tier: "متوسطة", aliases: ["inter", "inter milan", "انتر"] },
      { name: "بنفيكا", points: 200, tier: "نادرة", aliases: ["benfica", "بنفيكا"] },
      { name: "بورتو", points: 240, tier: "نادرة", aliases: ["porto", "بورتو"] },
      { name: "بوروسيا دورتموند", points: 300, tier: "نادرة", aliases: ["borussia dortmund", "dortmund", "دورتموند"] },
      { name: "تشيلسي", points: 110, tier: "متوسطة", aliases: ["chelsea", "تشلسي"] },
      { name: "نوتينغهام فورست", points: 450, tier: "نادرة جداً", aliases: ["nottingham forest", "نوتنغهام"] },
      { name: "ستياوا بوخارست", points: 500, tier: "نادرة جداً", aliases: ["steaua bucharest", "ستيوا بوخارست"] },
      { name: "مارسيليا", points: 420, tier: "نادرة", aliases: ["marseille", "مارسيليا"] },
      { name: "هامبورغ", points: 430, tier: "نادرة", aliases: ["hamburg", "هامبورغ"] },
      { name: "أستون فيلا", points: 460, tier: "نادرة جداً", aliases: ["aston villa", "استون فيلا"] },
      { name: "سيلتيك", points: 470, tier: "نادرة جداً", aliases: ["celtic", "سيلتيك"] },
      { name: "فينورد", points: 400, tier: "نادرة", aliases: ["feyenoord", "فينورد"] },
      { name: "آيندهوفن", points: 410, tier: "نادرة", aliases: ["psv", "ايندهوفن"] },
      { name: "النجم الأحمر بلغراد", points: 520, tier: "نادرة جداً", aliases: ["red star belgrade", "النجم الاحمر"] }
    ]
  }
];

// ===== Game 4: Impostor Pairs & Prompts =====
const IMPOSTOR_PAIRS = [
  { id: "imp-football", category: "رياضة", civilian: "كرة القدم", impostor: "كرة السلة" },
  { id: "imp-coffee", category: "مشروبات", civilian: "قهوة عربية", impostor: "شاي كرك" },
  { id: "imp-kabsa", category: "أكلات شعبية", civilian: "كبسة", impostor: "مندي" },
  { id: "imp-riyadh", category: "مدن سعودية", civilian: "الرياض", impostor: "جدة" },
  { id: "imp-camel", category: "حيوانات", civilian: "جمل", impostor: "حصان" },
  { id: "imp-cat", category: "حيوانات", civilian: "قط", impostor: "كلب" },
  { id: "imp-falcon", category: "طيور", civilian: "صقر", impostor: "نسر" },
  { id: "imp-ps", category: "ألعاب", civilian: "PlayStation", impostor: "Xbox" },
  { id: "imp-fifa", category: "ألعاب", civilian: "FIFA", impostor: "PES" },
  { id: "imp-minecraft", category: "ألعاب", civilian: "Minecraft", impostor: "Roblox" },
  { id: "imp-whatsapp", category: "تطبيقات", civilian: "WhatsApp", impostor: "Telegram" },
  { id: "imp-youtube", category: "منصات", civilian: "YouTube", impostor: "TikTok" },
  { id: "imp-netflix", category: "منصات بث", civilian: "Netflix", impostor: "Shahid" },
  { id: "imp-pizza", category: "أكل", civilian: "بيتزا", impostor: "برجر" },
  { id: "imp-apple", category: "فواكه", civilian: "تفاح", impostor: "برتقال" },
  { id: "imp-piano", category: "آلات موسيقية", civilian: "بيانو", impostor: "جيتار" },
  { id: "imp-oud", category: "آلات موسيقية", civilian: "عود", impostor: "قانون" },
  { id: "imp-plane", category: "مواصلات", civilian: "طائرة", impostor: "هليكوبتر" },
  { id: "imp-hospital", category: "أماكن", civilian: "مستشفى", impostor: "عيادة" },
  { id: "imp-pyramid", category: "معالم", civilian: "الأهرامات", impostor: "برج إيفل" },
  { id: "imp-winter", category: "فصول", civilian: "الشتاء", impostor: "الخريف" },
  { id: "imp-book", category: "أشياء", civilian: "كتاب ورقي", impostor: "آيباد / تابلت" },
  { id: "imp-teacher", category: "مهن", civilian: "معلم", impostor: "محاضر جامعي" },
  { id: "imp-bakery", category: "أماكن", civilian: "مخبز", impostor: "حلواني" },
  { id: "imp-umbrella", category: "أشياء", civilian: "مظلة مطر", impostor: "مظلة شمسية" },
  { id: "imp-watch", category: "إكسسوارات", civilian: "ساعة يد", impostor: "سوار ذكي" },
  { id: "imp-chess", category: "ألعاب طاولة", civilian: "شطرنج", impostor: "داما" },
  { id: "imp-desert", category: "طبيعة", civilian: "صحراء رملية", impostor: "شاطئ رملي" },
  { id: "imp-doctor", category: "مهن", civilian: "طبيب أسنان", impostor: "طبيب عيون" },
  { id: "imp-cinema", category: "ترفيه", civilian: "سينما", impostor: "مسرح" }
];

const IMPOSTOR_PROMPTS = [
  "لو وصفتها بكلمة وحدة، وش تقول؟",
  "وين تحصلها غالباً؟",
  "هل تنفع في الصيف ولا الشتاء؟",
  "لو كانت شخصية، وش أول صفة فيها؟",
  "وش الشي اللي يميزها عن غيرها؟",
  "هل تحبها ولا تكرهها؟ ولماذا؟",
  "كم مرة تستخدمها في الأسبوع؟",
  "مين أشهر شخص يرتبط بها؟",
  "لو سافرنا عشانها، وين نروح؟",
  "وش الشي المشابه لها ولكن أرخص؟"
];