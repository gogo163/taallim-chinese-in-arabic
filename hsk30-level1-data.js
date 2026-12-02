// HSK 3.0 - المستوى الأول (300 كلمة، 20 درس)
// IDs بتبدأ بـ v3_ عشان ما تتخلطش مع المنهج القديم. الصوت: audio/hsk30/<الكلمة>.wav
// grammar / practiceSentences / cultureCard فاضية لسه — هتتضاف بعدين.

const HSK30_LEVEL1_LESSONS = [
  {
    id: 1,
    level: "HSK30_1",
    title: "التحيات والأدب",
    title_cn: "问候",
    icon: "🙋",
    words: [
      {"id": "v3_w_0014", "hanzi": "不客气", "pinyin": "bú kèqi", "meaning_ar": "العفو", "audio": "audio/hsk30/不客气.wav", "example": {"hanzi": "不客气！", "pinyin": "bú kèqi", "meaning_ar": "العفو!"}},
      {"id": "v3_w_0045", "hanzi": "对不起", "pinyin": "duìbuqǐ", "meaning_ar": "آسف", "audio": "audio/hsk30/对不起.wav", "example": {"hanzi": "对不起！", "pinyin": "duìbuqǐ", "meaning_ar": "آسف!"}},
      {"id": "v3_w_0089", "hanzi": "见", "pinyin": "jiàn", "meaning_ar": "يقابل / يشوف", "audio": "audio/hsk30/见.wav", "example": {"hanzi": "明天见！", "pinyin": "míngtiān jiàn", "meaning_ar": "أشوفك بكرة!"}},
      {"id": "v3_w_0120", "hanzi": "没关系", "pinyin": "méi guānxi", "meaning_ar": "معلش / مفيش مشكلة", "audio": "audio/hsk30/没关系.wav", "example": {"hanzi": "没关系！", "pinyin": "méi guānxi", "meaning_ar": "معلش، مفيش مشكلة"}},
      {"id": "v3_w_0122", "hanzi": "没事", "pinyin": "méishì", "meaning_ar": "مفيش حاجة / عادي", "audio": "audio/hsk30/没事.wav", "example": {"hanzi": "没事，我很好。", "pinyin": "méishì, wǒ hěn hǎo", "meaning_ar": "مفيش حاجة، أنا كويس."}},
      {"id": "v3_w_0147", "hanzi": "你好", "pinyin": "nǐ hǎo", "meaning_ar": "مرحبًا", "audio": "audio/hsk30/你好.wav", "example": {"hanzi": "你好！", "pinyin": "nǐ hǎo", "meaning_ar": "مرحبًا!"}},
      {"id": "v3_w_0150", "hanzi": "您", "pinyin": "nín", "meaning_ar": "حضرتك (للاحترام)", "audio": "audio/hsk30/您.wav", "example": {"hanzi": "您好！", "pinyin": "nín hǎo", "meaning_ar": "أهلاً بحضرتك!"}},
      {"id": "v3_w_0165", "hanzi": "请", "pinyin": "qǐng", "meaning_ar": "من فضلك / يدعو", "audio": "audio/hsk30/请.wav", "example": {"hanzi": "请坐。", "pinyin": "qǐng zuò", "meaning_ar": "اتفضل اقعد"}},
      {"id": "v3_w_0166", "hanzi": "请问", "pinyin": "qǐngwèn", "meaning_ar": "لو سمحت (قبل السؤال)", "audio": "audio/hsk30/请问.wav", "example": {"hanzi": "请问，你叫什么名字？", "pinyin": "qǐngwèn, nǐ jiào shénme míngzi", "meaning_ar": "لو سمحت، اسمك إيه؟"}},
      {"id": "v3_w_0218", "hanzi": "喂", "pinyin": "wéi", "meaning_ar": "ألو (في التليفون)", "audio": "audio/hsk30/喂.wav", "example": {"hanzi": "喂，你好。", "pinyin": "wéi, nǐ hǎo", "meaning_ar": "ألو، إزيك"}},
      {"id": "v3_w_0241", "hanzi": "谢谢", "pinyin": "xièxie", "meaning_ar": "شكرًا", "audio": "audio/hsk30/谢谢.wav", "example": {"hanzi": "谢谢你。", "pinyin": "xièxie nǐ", "meaning_ar": "شكرًا لك"}},
      {"id": "v3_w_0272", "hanzi": "再见", "pinyin": "zàijiàn", "meaning_ar": "مع السلامة", "audio": "audio/hsk30/再见.wav", "example": {"hanzi": "再见，明天见。", "pinyin": "zàijiàn, míngtiān jiàn", "meaning_ar": "مع السلامة، أشوفك بكرة"}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_011", "question_ar": "إيه معنى 不客气؟", "vocabId": "v3_w_0014", "options": ["يقابل / يشوف", "حضرتك (للاحترام)", "العفو", "من فضلك / يدعو"], "correctIndex": 2},
      {"id": "v3_q_012", "question_ar": "إيه معنى 没事؟", "vocabId": "v3_w_0122", "options": ["حضرتك (للاحترام)", "مرحبًا", "يقابل / يشوف", "مفيش حاجة / عادي"], "correctIndex": 3},
      {"id": "v3_q_013", "question_ar": "إيه معنى 请问؟", "vocabId": "v3_w_0166", "options": ["لو سمحت (قبل السؤال)", "مع السلامة", "من فضلك / يدعو", "مرحبًا"], "correctIndex": 0}
    ],
    cultureCard: null
  },
  {
    id: 2,
    level: "HSK30_1",
    title: "الضمائر والتعارف",
    title_cn: "你我他",
    icon: "👋",
    words: [
      {"id": "v3_w_0026", "hanzi": "大家", "pinyin": "dàjiā", "meaning_ar": "الكل / يا جماعة", "audio": "audio/hsk30/大家.wav", "example": {"hanzi": "大家好！", "pinyin": "dàjiā hǎo", "meaning_ar": "أهلاً بيكم يا جماعة!"}},
      {"id": "v3_w_0090", "hanzi": "叫", "pinyin": "jiào", "meaning_ar": "يُسمّى", "audio": "audio/hsk30/叫.wav", "example": {"hanzi": "我叫Gehad。", "pinyin": "wǒ jiào Gehad", "meaning_ar": "اسمي Gehad"}},
      {"id": "v3_w_0124", "hanzi": "们", "pinyin": "men", "meaning_ar": "(علامة جمع للأشخاص)", "audio": "audio/hsk30/们.wav", "example": {"hanzi": "学生们都在这儿。", "pinyin": "xuéshengmen dōu zài zhèr", "meaning_ar": "الطلبة كلهم هنا."}},
      {"id": "v3_w_0130", "hanzi": "名字", "pinyin": "míngzi", "meaning_ar": "اسم", "audio": "audio/hsk30/名字.wav", "example": {"hanzi": "你叫什么名字？", "pinyin": "nǐ jiào shénme míngzi", "meaning_ar": "إيه اسمك؟"}},
      {"id": "v3_w_0146", "hanzi": "你", "pinyin": "nǐ", "meaning_ar": "إنتَ / إنتِ", "audio": "audio/hsk30/你.wav", "example": {"hanzi": "你好。", "pinyin": "nǐ hǎo", "meaning_ar": "مرحبًا (حرفيًا: إنت كويس)"}},
      {"id": "v3_w_0148", "hanzi": "你们", "pinyin": "nǐmen", "meaning_ar": "إنتم", "audio": "audio/hsk30/你们.wav", "example": {"hanzi": "你们好。", "pinyin": "nǐmen hǎo", "meaning_ar": "مرحبًا بيكم"}},
      {"id": "v3_w_0171", "hanzi": "认识", "pinyin": "rènshi", "meaning_ar": "يتعرّف على", "audio": "audio/hsk30/认识.wav", "example": {"hanzi": "很高兴认识你。", "pinyin": "hěn gāoxìng rènshi nǐ", "meaning_ar": "فرصة سعيدة"}},
      {"id": "v3_w_0185", "hanzi": "是", "pinyin": "shì", "meaning_ar": "يكون (فعل الكينونة)", "audio": "audio/hsk30/是.wav", "example": {"hanzi": "我是埃及人。", "pinyin": "wǒ shì Āijí rén", "meaning_ar": "أنا مصري"}},
      {"id": "v3_w_0200", "hanzi": "他", "pinyin": "tā", "meaning_ar": "هو", "audio": "audio/hsk30/他.wav", "example": {"hanzi": "他是老师。", "pinyin": "tā shì lǎoshī", "meaning_ar": "هو مدرّس"}},
      {"id": "v3_w_0201", "hanzi": "她", "pinyin": "tā", "meaning_ar": "هي", "audio": "audio/hsk30/她.wav", "example": {"hanzi": "她是老师。", "pinyin": "tā shì lǎoshī", "meaning_ar": "هي مدرّسة"}},
      {"id": "v3_w_0202", "hanzi": "它", "pinyin": "tā", "meaning_ar": "هو / هي (لغير العاقل)", "audio": "audio/hsk30/它.wav", "example": {"hanzi": "它是一只猫。", "pinyin": "tā shì yì zhī māo", "meaning_ar": "دي قطة."}},
      {"id": "v3_w_0203", "hanzi": "他们", "pinyin": "tāmen", "meaning_ar": "هم", "audio": "audio/hsk30/他们.wav", "example": {"hanzi": "他们是学生。", "pinyin": "tāmen shì xuésheng", "meaning_ar": "هم طلاب"}},
      {"id": "v3_w_0204", "hanzi": "她们", "pinyin": "tāmen", "meaning_ar": "هم (إناث)", "audio": "audio/hsk30/她们.wav", "example": {"hanzi": "她们是我的同学。", "pinyin": "tāmen shì wǒ de tóngxué", "meaning_ar": "دول زميلاتي."}},
      {"id": "v3_w_0205", "hanzi": "它们", "pinyin": "tāmen", "meaning_ar": "هم (لغير العاقل)", "audio": "audio/hsk30/它们.wav", "example": {"hanzi": "它们很小。", "pinyin": "tāmen hěn xiǎo", "meaning_ar": "دول صغيرين."}},
      {"id": "v3_w_0221", "hanzi": "我", "pinyin": "wǒ", "meaning_ar": "أنا", "audio": "audio/hsk30/我.wav", "example": {"hanzi": "我是学生。", "pinyin": "wǒ shì xuésheng", "meaning_ar": "أنا طالب"}},
      {"id": "v3_w_0222", "hanzi": "我们", "pinyin": "wǒmen", "meaning_ar": "إحنا", "audio": "audio/hsk30/我们.wav", "example": {"hanzi": "我们是朋友。", "pinyin": "wǒmen shì péngyou", "meaning_ar": "إحنا أصحاب"}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_021", "question_ar": "إيه معنى 大家؟", "vocabId": "v3_w_0026", "options": ["يكون (فعل الكينونة)", "يُسمّى", "إنتَ / إنتِ", "الكل / يا جماعة"], "correctIndex": 3},
      {"id": "v3_q_022", "question_ar": "إيه معنى 你们؟", "vocabId": "v3_w_0148", "options": ["إنتم", "هو / هي (لغير العاقل)", "هم (لغير العاقل)", "إحنا"], "correctIndex": 0},
      {"id": "v3_q_023", "question_ar": "إيه معنى 它؟", "vocabId": "v3_w_0202", "options": ["يتعرّف على", "هو / هي (لغير العاقل)", "(علامة جمع للأشخاص)", "هم (لغير العاقل)"], "correctIndex": 1}
    ],
    cultureCard: null
  },
  {
    id: 3,
    level: "HSK30_1",
    title: "الأرقام",
    title_cn: "数字",
    icon: "🔢",
    words: [
      {"id": "v3_w_0002", "hanzi": "八", "pinyin": "bā", "meaning_ar": "تمانية", "audio": "audio/hsk30/八.wav", "example": {"hanzi": "八点。", "pinyin": "bā diǎn", "meaning_ar": "الساعة تمانية"}},
      {"id": "v3_w_0005", "hanzi": "百", "pinyin": "bǎi", "meaning_ar": "مية", "audio": "audio/hsk30/百.wav", "example": {"hanzi": "我们学校有一百个学生。", "pinyin": "wǒmen xuéxiào yǒu yì bǎi gè xuésheng", "meaning_ar": "مدرستنا فيها مية طالب."}},
      {"id": "v3_w_0048", "hanzi": "二", "pinyin": "èr", "meaning_ar": "اتنين", "audio": "audio/hsk30/二.wav", "example": {"hanzi": "二月。", "pinyin": "èr yuè", "meaning_ar": "شهر فبراير"}},
      {"id": "v3_w_0084", "hanzi": "几", "pinyin": "jǐ", "meaning_ar": "كام (لأرقام صغيرة)", "audio": "audio/hsk30/几.wav", "example": {"hanzi": "几点了？", "pinyin": "jǐ diǎn le", "meaning_ar": "الساعة كام؟"}},
      {"id": "v3_w_0095", "hanzi": "九", "pinyin": "jiǔ", "meaning_ar": "تسعة", "audio": "audio/hsk30/九.wav", "example": {"hanzi": "九月。", "pinyin": "jiǔ yuè", "meaning_ar": "شهر سبتمبر"}},
      {"id": "v3_w_0111", "hanzi": "两", "pinyin": "liǎng", "meaning_ar": "اتنين (قبل وحدة العدّ)", "audio": "audio/hsk30/两.wav", "example": {"hanzi": "我有两个朋友。", "pinyin": "wǒ yǒu liǎng gè péngyou", "meaning_ar": "عندي صاحبين."}},
      {"id": "v3_w_0112", "hanzi": "零", "pinyin": "líng", "meaning_ar": "صفر", "audio": "audio/hsk30/零.wav", "example": {"hanzi": "零度。", "pinyin": "líng dù", "meaning_ar": "صفر درجة"}},
      {"id": "v3_w_0113", "hanzi": "六", "pinyin": "liù", "meaning_ar": "ستة", "audio": "audio/hsk30/六.wav", "example": {"hanzi": "六月。", "pinyin": "liù yuè", "meaning_ar": "شهر يونيو"}},
      {"id": "v3_w_0160", "hanzi": "七", "pinyin": "qī", "meaning_ar": "سبعة", "audio": "audio/hsk30/七.wav", "example": {"hanzi": "七天。", "pinyin": "qī tiān", "meaning_ar": "سبع أيام"}},
      {"id": "v3_w_0163", "hanzi": "千", "pinyin": "qiān", "meaning_ar": "ألف", "audio": "audio/hsk30/千.wav", "example": {"hanzi": "这个一千块。", "pinyin": "zhège yì qiān kuài", "meaning_ar": "ده بألف."}},
      {"id": "v3_w_0173", "hanzi": "三", "pinyin": "sān", "meaning_ar": "تلاتة", "audio": "audio/hsk30/三.wav", "example": {"hanzi": "三个苹果。", "pinyin": "sān ge píngguǒ", "meaning_ar": "تلات تفاحات"}},
      {"id": "v3_w_0184", "hanzi": "十", "pinyin": "shí", "meaning_ar": "عشرة", "audio": "audio/hsk30/十.wav", "example": {"hanzi": "十个人。", "pinyin": "shí ge rén", "meaning_ar": "عشرة أشخاص"}},
      {"id": "v3_w_0198", "hanzi": "四", "pinyin": "sì", "meaning_ar": "أربعة", "audio": "audio/hsk30/四.wav", "example": {"hanzi": "四点。", "pinyin": "sì diǎn", "meaning_ar": "الساعة أربعة"}},
      {"id": "v3_w_0223", "hanzi": "五", "pinyin": "wǔ", "meaning_ar": "خمسة", "audio": "audio/hsk30/五.wav", "example": {"hanzi": "五个学生。", "pinyin": "wǔ ge xuésheng", "meaning_ar": "خمس طلاب"}},
      {"id": "v3_w_0254", "hanzi": "一", "pinyin": "yī", "meaning_ar": "واحد", "audio": "audio/hsk30/一.wav", "example": {"hanzi": "一个人。", "pinyin": "yí ge rén", "meaning_ar": "شخص واحد"}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_031", "question_ar": "إيه معنى 八؟", "vocabId": "v3_w_0002", "options": ["تمانية", "صفر", "ستة", "مية"], "correctIndex": 0},
      {"id": "v3_q_032", "question_ar": "إيه معنى 两؟", "vocabId": "v3_w_0111", "options": ["تمانية", "اتنين (قبل وحدة العدّ)", "مية", "عشرة"], "correctIndex": 1},
      {"id": "v3_q_033", "question_ar": "إيه معنى 三؟", "vocabId": "v3_w_0173", "options": ["ألف", "كام (لأرقام صغيرة)", "تلاتة", "أربعة"], "correctIndex": 2}
    ],
    cultureCard: null
  },
  {
    id: 4,
    level: "HSK30_1",
    title: "الكميات والفلوس",
    title_cn: "数量",
    icon: "💰",
    words: [
      {"id": "v3_w_0007", "hanzi": "半", "pinyin": "bàn", "meaning_ar": "نص", "audio": "audio/hsk30/半.wav", "example": {"hanzi": "现在三点半。", "pinyin": "xiànzài sān diǎn bàn", "meaning_ar": "الساعة دلوقتي تلاتة ونص."}},
      {"id": "v3_w_0031", "hanzi": "第", "pinyin": "dì", "meaning_ar": "(للترتيب) رقم...", "audio": "audio/hsk30/第.wav", "example": {"hanzi": "这是第一课。", "pinyin": "zhè shì dì yī kè", "meaning_ar": "دي الحصة الأولى."}},
      {"id": "v3_w_0034", "hanzi": "点", "pinyin": "diǎn", "meaning_ar": "الساعة (وقت)", "audio": "audio/hsk30/点.wav", "example": {"hanzi": "三点。", "pinyin": "sān diǎn", "meaning_ar": "الساعة تلاتة"}},
      {"id": "v3_w_0047", "hanzi": "多少", "pinyin": "duōshao", "meaning_ar": "كام (لأرقام كبيرة)", "audio": "audio/hsk30/多少.wav", "example": {"hanzi": "多少钱？", "pinyin": "duōshao qián", "meaning_ar": "بكام؟"}},
      {"id": "v3_w_0055", "hanzi": "分", "pinyin": "fēn", "meaning_ar": "دقيقة (من الساعة) / جزء", "audio": "audio/hsk30/分.wav", "example": {"hanzi": "现在三点十分。", "pinyin": "xiànzài sān diǎn shí fēn", "meaning_ar": "الساعة دلوقتي تلاتة وعشرة."}},
      {"id": "v3_w_0058", "hanzi": "个", "pinyin": "gè", "meaning_ar": "كلمة عدّ عامة", "audio": "audio/hsk30/个.wav", "example": {"hanzi": "一个朋友。", "pinyin": "yí ge péngyou", "meaning_ar": "صديق واحد"}},
      {"id": "v3_w_0105", "hanzi": "块", "pinyin": "kuài", "meaning_ar": "وحدة عملة (جنيه/يوان)", "audio": "audio/hsk30/块.wav", "example": {"hanzi": "十块钱。", "pinyin": "shí kuài qián", "meaning_ar": "عشرة جنيه"}},
      {"id": "v3_w_0164", "hanzi": "钱", "pinyin": "qián", "meaning_ar": "فلوس", "audio": "audio/hsk30/钱.wav", "example": {"hanzi": "多少钱？", "pinyin": "duōshao qián", "meaning_ar": "بكام؟"}},
      {"id": "v3_w_0239", "hanzi": "些", "pinyin": "xiē", "meaning_ar": "شوية / بعض", "audio": "audio/hsk30/些.wav", "example": {"hanzi": "一些水果。", "pinyin": "yìxiē shuǐguǒ", "meaning_ar": "شوية فاكهة"}},
      {"id": "v3_w_0255", "hanzi": "一半", "pinyin": "yíbàn", "meaning_ar": "النص", "audio": "audio/hsk30/一半.wav", "example": {"hanzi": "我吃一半。", "pinyin": "wǒ chī yíbàn", "meaning_ar": "هاكل النص."}},
      {"id": "v3_w_0256", "hanzi": "一点儿", "pinyin": "yìdiǎnr", "meaning_ar": "شوية", "audio": "audio/hsk30/一点儿.wav", "example": {"hanzi": "一点儿水。", "pinyin": "yìdiǎnr shuǐ", "meaning_ar": "شوية مية"}},
      {"id": "v3_w_0260", "hanzi": "一些", "pinyin": "yìxiē", "meaning_ar": "شوية / كام حاجة", "audio": "audio/hsk30/一些.wav", "example": {"hanzi": "我买了一些水果。", "pinyin": "wǒ mǎi le yìxiē shuǐguǒ", "meaning_ar": "اشتريت شوية فاكهة."}},
      {"id": "v3_w_0264", "hanzi": "有的", "pinyin": "yǒude", "meaning_ar": "بعض", "audio": "audio/hsk30/有的.wav", "example": {"hanzi": "有的人喝茶。", "pinyin": "yǒude rén hē chá", "meaning_ar": "بعض الناس بيشربوا شاي."}},
      {"id": "v3_w_0265", "hanzi": "有点儿", "pinyin": "yǒudiǎnr", "meaning_ar": "شوية (للشيء السلبي)", "audio": "audio/hsk30/有点儿.wav", "example": {"hanzi": "今天有点儿冷。", "pinyin": "jīntiān yǒudiǎnr lěng", "meaning_ar": "النهارده برد شوية."}},
      {"id": "v3_w_0266", "hanzi": "有些", "pinyin": "yǒuxiē", "meaning_ar": "بعض / شوية", "audio": "audio/hsk30/有些.wav", "example": {"hanzi": "有些学生不喜欢读书。", "pinyin": "yǒuxiē xuésheng bù xǐhuan dúshū", "meaning_ar": "بعض الطلبة مش بيحبوا المذاكرة."}},
      {"id": "v3_w_0268", "hanzi": "元", "pinyin": "yuán", "meaning_ar": "يوان (عملة الصين)", "audio": "audio/hsk30/元.wav", "example": {"hanzi": "这个十元。", "pinyin": "zhège shí yuán", "meaning_ar": "ده بـ 10 يوان."}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_041", "question_ar": "إيه معنى 半؟", "vocabId": "v3_w_0007", "options": ["بعض", "نص", "شوية (للشيء السلبي)", "كام (لأرقام كبيرة)"], "correctIndex": 1},
      {"id": "v3_q_042", "question_ar": "إيه معنى 个؟", "vocabId": "v3_w_0058", "options": ["يوان (عملة الصين)", "شوية", "كلمة عدّ عامة", "كام (لأرقام كبيرة)"], "correctIndex": 2},
      {"id": "v3_q_043", "question_ar": "إيه معنى 一点儿؟", "vocabId": "v3_w_0256", "options": ["النص", "كلمة عدّ عامة", "بعض", "شوية"], "correctIndex": 3}
    ],
    cultureCard: null
  },
  {
    id: 5,
    level: "HSK30_1",
    title: "الأسرة",
    title_cn: "家人",
    icon: "👨‍👩‍👧",
    words: [
      {"id": "v3_w_0004", "hanzi": "爸爸", "pinyin": "bàba", "meaning_ar": "بابا", "audio": "audio/hsk30/爸爸.wav", "example": {"hanzi": "我爸爸是医生。", "pinyin": "wǒ bàba shì yīshēng", "meaning_ar": "بابا دكتور"}},
      {"id": "v3_w_0032", "hanzi": "弟弟", "pinyin": "dìdi", "meaning_ar": "أخ أصغر", "audio": "audio/hsk30/弟弟.wav", "example": {"hanzi": "我弟弟是学生。", "pinyin": "wǒ dìdi shì xuésheng", "meaning_ar": "أخويا الصغير طالب."}},
      {"id": "v3_w_0049", "hanzi": "儿子", "pinyin": "érzi", "meaning_ar": "ابن", "audio": "audio/hsk30/儿子.wav", "example": {"hanzi": "他有一个儿子。", "pinyin": "tā yǒu yí ge érzi", "meaning_ar": "عنده ابن واحد"}},
      {"id": "v3_w_0060", "hanzi": "哥哥", "pinyin": "gēge", "meaning_ar": "أخ أكبر", "audio": "audio/hsk30/哥哥.wav", "example": {"hanzi": "我哥哥是医生。", "pinyin": "wǒ gēge shì yīshēng", "meaning_ar": "أخويا الكبير دكتور."}},
      {"id": "v3_w_0068", "hanzi": "孩子", "pinyin": "háizi", "meaning_ar": "طفل / ولد", "audio": "audio/hsk30/孩子.wav", "example": {"hanzi": "他有两个孩子。", "pinyin": "tā yǒu liǎng gè háizi", "meaning_ar": "عنده طفلين."}},
      {"id": "v3_w_0086", "hanzi": "家", "pinyin": "jiā", "meaning_ar": "بيت / عيلة", "audio": "audio/hsk30/家.wav", "example": {"hanzi": "我家在开罗。", "pinyin": "wǒ jiā zài Kāiluó", "meaning_ar": "بيتي في القاهرة"}},
      {"id": "v3_w_0087", "hanzi": "家人", "pinyin": "jiārén", "meaning_ar": "أهل البيت / العيلة", "audio": "audio/hsk30/家人.wav", "example": {"hanzi": "我爱我的家人。", "pinyin": "wǒ ài wǒ de jiārén", "meaning_ar": "أنا بحب أهلي."}},
      {"id": "v3_w_0092", "hanzi": "姐姐", "pinyin": "jiějie", "meaning_ar": "أخت كبيرة", "audio": "audio/hsk30/姐姐.wav", "example": {"hanzi": "我姐姐是老师。", "pinyin": "wǒ jiějie shì lǎoshī", "meaning_ar": "أختي الكبيرة مدرّسة."}},
      {"id": "v3_w_0104", "hanzi": "口", "pinyin": "kǒu", "meaning_ar": "فم / (عدّ أفراد العيلة)", "audio": "audio/hsk30/口.wav", "example": {"hanzi": "我家有四口人。", "pinyin": "wǒ jiā yǒu sì kǒu rén", "meaning_ar": "عيلتنا 4 أفراد."}},
      {"id": "v3_w_0115", "hanzi": "妈妈", "pinyin": "māma", "meaning_ar": "ماما", "audio": "audio/hsk30/妈妈.wav", "example": {"hanzi": "我妈妈很漂亮。", "pinyin": "wǒ māma hěn piàoliang", "meaning_ar": "ماما جميلة جدًا"}},
      {"id": "v3_w_0121", "hanzi": "妹妹", "pinyin": "mèimei", "meaning_ar": "أخت صغيرة", "audio": "audio/hsk30/妹妹.wav", "example": {"hanzi": "我妹妹七岁。", "pinyin": "wǒ mèimei qī suì", "meaning_ar": "أختي الصغيرة عندها 7 سنين."}},
      {"id": "v3_w_0142", "hanzi": "男", "pinyin": "nán", "meaning_ar": "ذكر / راجل", "audio": "audio/hsk30/男.wav", "example": {"hanzi": "他是男学生。", "pinyin": "tā shì nán xuésheng", "meaning_ar": "هو طالب (ذكر)."}},
      {"id": "v3_w_0152", "hanzi": "女", "pinyin": "nǚ", "meaning_ar": "أنثى / ست", "audio": "audio/hsk30/女.wav", "example": {"hanzi": "她是女学生。", "pinyin": "tā shì nǚ xuésheng", "meaning_ar": "هي طالبة."}},
      {"id": "v3_w_0153", "hanzi": "女儿", "pinyin": "nǚ'ér", "meaning_ar": "بنت", "audio": "audio/hsk30/女儿.wav", "example": {"hanzi": "她有两个女儿。", "pinyin": "tā yǒu liǎng ge nǚ'ér", "meaning_ar": "عندها بنتين"}},
      {"id": "v3_w_0155", "hanzi": "女士", "pinyin": "nǚshì", "meaning_ar": "سيدة / مدام", "audio": "audio/hsk30/女士.wav", "example": {"hanzi": "这位女士是老师。", "pinyin": "zhè wèi nǚshì shì lǎoshī", "meaning_ar": "السيدة دي مدرّسة."}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_051", "question_ar": "إيه معنى 爸爸؟", "vocabId": "v3_w_0004", "options": ["ماما", "أخ أكبر", "بابا", "أخ أصغر"], "correctIndex": 2},
      {"id": "v3_q_052", "question_ar": "إيه معنى 家؟", "vocabId": "v3_w_0086", "options": ["ذكر / راجل", "ابن", "طفل / ولد", "بيت / عيلة"], "correctIndex": 3},
      {"id": "v3_q_053", "question_ar": "إيه معنى 妹妹؟", "vocabId": "v3_w_0121", "options": ["أخت صغيرة", "ماما", "أخ أكبر", "أخت كبيرة"], "correctIndex": 0}
    ],
    cultureCard: null
  },
  {
    id: 6,
    level: "HSK30_1",
    title: "الناس والأصحاب",
    title_cn: "人物",
    icon: "🧑‍🤝‍🧑",
    words: [
      {"id": "v3_w_0028", "hanzi": "大学生", "pinyin": "dàxuéshēng", "meaning_ar": "طالب جامعي", "audio": "audio/hsk30/大学生.wav", "example": {"hanzi": "他是大学生。", "pinyin": "tā shì dàxuéshēng", "meaning_ar": "هو طالب جامعي."}},
      {"id": "v3_w_0107", "hanzi": "老师", "pinyin": "lǎoshī", "meaning_ar": "مدرّس / مدرّسة", "audio": "audio/hsk30/老师.wav", "example": {"hanzi": "她是老师。", "pinyin": "tā shì lǎoshī", "meaning_ar": "هي مدرّسة"}},
      {"id": "v3_w_0143", "hanzi": "男朋友", "pinyin": "nánpéngyou", "meaning_ar": "خطيب / صديق (علاقة عاطفية)", "audio": "audio/hsk30/男朋友.wav", "example": {"hanzi": "她有男朋友。", "pinyin": "tā yǒu nánpéngyou", "meaning_ar": "عندها خطيب."}},
      {"id": "v3_w_0154", "hanzi": "女朋友", "pinyin": "nǚpéngyou", "meaning_ar": "خطيبة / صديقة (علاقة عاطفية)", "audio": "audio/hsk30/女朋友.wav", "example": {"hanzi": "他有女朋友。", "pinyin": "tā yǒu nǚpéngyou", "meaning_ar": "عنده خطيبة."}},
      {"id": "v3_w_0156", "hanzi": "朋友", "pinyin": "péngyou", "meaning_ar": "صديق", "audio": "audio/hsk30/朋友.wav", "example": {"hanzi": "他是我朋友。", "pinyin": "tā shì wǒ péngyou", "meaning_ar": "هو صديقي"}},
      {"id": "v3_w_0170", "hanzi": "人", "pinyin": "rén", "meaning_ar": "شخص / إنسان", "audio": "audio/hsk30/人.wav", "example": {"hanzi": "中国人。", "pinyin": "Zhōngguó rén", "meaning_ar": "شخص صيني"}},
      {"id": "v3_w_0211", "hanzi": "同学", "pinyin": "tóngxué", "meaning_ar": "زميل دراسة", "audio": "audio/hsk30/同学.wav", "example": {"hanzi": "他是我同学。", "pinyin": "tā shì wǒ tóngxué", "meaning_ar": "هو زميلي في الدراسة"}},
      {"id": "v3_w_0231", "hanzi": "先生", "pinyin": "xiānsheng", "meaning_ar": "سيد / زوج", "audio": "audio/hsk30/先生.wav", "example": {"hanzi": "王先生。", "pinyin": "Wáng xiānsheng", "meaning_ar": "السيد وانج"}},
      {"id": "v3_w_0235", "hanzi": "小朋友", "pinyin": "xiǎopéngyou", "meaning_ar": "طفل (يا حبيبي)", "audio": "audio/hsk30/小朋友.wav", "example": {"hanzi": "小朋友，你几岁？", "pinyin": "xiǎopéngyou, nǐ jǐ suì", "meaning_ar": "يا حبيبي، عندك كام سنة؟"}},
      {"id": "v3_w_0238", "hanzi": "小学生", "pinyin": "xiǎoxuéshēng", "meaning_ar": "تلميذ ابتدائي", "audio": "audio/hsk30/小学生.wav", "example": {"hanzi": "他是小学生。", "pinyin": "tā shì xiǎoxuéshēng", "meaning_ar": "هو تلميذ ابتدائي."}},
      {"id": "v3_w_0249", "hanzi": "学生", "pinyin": "xuésheng", "meaning_ar": "طالب / طالبة", "audio": "audio/hsk30/学生.wav", "example": {"hanzi": "我是学生。", "pinyin": "wǒ shì xuésheng", "meaning_ar": "أنا طالب"}},
      {"id": "v3_w_0258", "hanzi": "医生", "pinyin": "yīshēng", "meaning_ar": "دكتور", "audio": "audio/hsk30/医生.wav", "example": {"hanzi": "他是医生。", "pinyin": "tā shì yīshēng", "meaning_ar": "هو دكتور"}},
      {"id": "v3_w_0293", "hanzi": "中学生", "pinyin": "zhōngxuéshēng", "meaning_ar": "تلميذ إعدادي / ثانوي", "audio": "audio/hsk30/中学生.wav", "example": {"hanzi": "她是中学生。", "pinyin": "tā shì zhōngxuéshēng", "meaning_ar": "هي تلميذة إعدادي."}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_061", "question_ar": "إيه معنى 大学生؟", "vocabId": "v3_w_0028", "options": ["طفل (يا حبيبي)", "شخص / إنسان", "زميل دراسة", "طالب جامعي"], "correctIndex": 3},
      {"id": "v3_q_062", "question_ar": "إيه معنى 朋友؟", "vocabId": "v3_w_0156", "options": ["صديق", "طالب / طالبة", "مدرّس / مدرّسة", "زميل دراسة"], "correctIndex": 0},
      {"id": "v3_q_063", "question_ar": "إيه معنى 小朋友؟", "vocabId": "v3_w_0235", "options": ["خطيب / صديق (علاقة عاطفية)", "طفل (يا حبيبي)", "تلميذ ابتدائي", "طالب / طالبة"], "correctIndex": 1}
    ],
    cultureCard: null
  },
  {
    id: 7,
    level: "HSK30_1",
    title: "الأيام والسنين",
    title_cn: "日期",
    icon: "📅",
    words: [
      {"id": "v3_w_0071", "hanzi": "号", "pinyin": "hào", "meaning_ar": "تاريخ / رقم", "audio": "audio/hsk30/号.wav", "example": {"hanzi": "八月三号。", "pinyin": "bā yuè sān hào", "meaning_ar": "3 أغسطس"}},
      {"id": "v3_w_0093", "hanzi": "今年", "pinyin": "jīnnián", "meaning_ar": "السنة دي", "audio": "audio/hsk30/今年.wav", "example": {"hanzi": "今年我学汉语。", "pinyin": "jīnnián wǒ xué hànyǔ", "meaning_ar": "السنة دي بتعلم صيني."}},
      {"id": "v3_w_0094", "hanzi": "今天", "pinyin": "jīntiān", "meaning_ar": "النهاردة", "audio": "audio/hsk30/今天.wav", "example": {"hanzi": "今天星期几？", "pinyin": "jīntiān xīngqī jǐ", "meaning_ar": "النهاردة إيه اليوم؟"}},
      {"id": "v3_w_0128", "hanzi": "明年", "pinyin": "míngnián", "meaning_ar": "السنة الجاية", "audio": "audio/hsk30/明年.wav", "example": {"hanzi": "明年我去中国。", "pinyin": "míngnián wǒ qù zhōngguó", "meaning_ar": "السنة الجاية هروح الصين."}},
      {"id": "v3_w_0129", "hanzi": "明天", "pinyin": "míngtiān", "meaning_ar": "بكرة", "audio": "audio/hsk30/明天.wav", "example": {"hanzi": "明天见。", "pinyin": "míngtiān jiàn", "meaning_ar": "أشوفك بكرة"}},
      {"id": "v3_w_0149", "hanzi": "年", "pinyin": "nián", "meaning_ar": "سنة", "audio": "audio/hsk30/年.wav", "example": {"hanzi": "今年。", "pinyin": "jīnnián", "meaning_ar": "السنة دي"}},
      {"id": "v3_w_0168", "hanzi": "去年", "pinyin": "qùnián", "meaning_ar": "السنة اللي فاتت", "audio": "audio/hsk30/去年.wav", "example": {"hanzi": "去年我去了中国。", "pinyin": "qùnián wǒ qù le zhōngguó", "meaning_ar": "السنة اللي فاتت رحت الصين."}},
      {"id": "v3_w_0172", "hanzi": "日", "pinyin": "rì", "meaning_ar": "يوم (في التاريخ) / شمس", "audio": "audio/hsk30/日.wav", "example": {"hanzi": "今天是五月八日。", "pinyin": "jīntiān shì wǔ yuè bā rì", "meaning_ar": "النهارده 8 مايو."}},
      {"id": "v3_w_0199", "hanzi": "岁", "pinyin": "suì", "meaning_ar": "سنة (عمر)", "audio": "audio/hsk30/岁.wav", "example": {"hanzi": "我二十岁。", "pinyin": "wǒ èrshí suì", "meaning_ar": "أنا عندي عشرين سنة"}},
      {"id": "v3_w_0207", "hanzi": "天", "pinyin": "tiān", "meaning_ar": "يوم / سما", "audio": "audio/hsk30/天.wav", "example": {"hanzi": "我学了两天。", "pinyin": "wǒ xué le liǎng tiān", "meaning_ar": "اتعلمت يومين."}},
      {"id": "v3_w_0243", "hanzi": "星期", "pinyin": "xīngqī", "meaning_ar": "أسبوع / يوم في الأسبوع", "audio": "audio/hsk30/星期.wav", "example": {"hanzi": "星期一。", "pinyin": "xīngqīyī", "meaning_ar": "يوم الاتنين"}},
      {"id": "v3_w_0244", "hanzi": "星期日", "pinyin": "xīngqīrì", "meaning_ar": "يوم الأحد", "audio": "audio/hsk30/星期日.wav", "example": {"hanzi": "星期日我休息。", "pinyin": "xīngqīrì wǒ xiūxi", "meaning_ar": "يوم الأحد باخد إجازة."}},
      {"id": "v3_w_0245", "hanzi": "星期天", "pinyin": "xīngqītiān", "meaning_ar": "يوم الأحد (محكي)", "audio": "audio/hsk30/星期天.wav", "example": {"hanzi": "星期天我在家。", "pinyin": "xīngqītiān wǒ zài jiā", "meaning_ar": "الأحد بكون في البيت."}},
      {"id": "v3_w_0269", "hanzi": "月", "pinyin": "yuè", "meaning_ar": "شهر", "audio": "audio/hsk30/月.wav", "example": {"hanzi": "这个月。", "pinyin": "zhège yuè", "meaning_ar": "الشهر ده"}},
      {"id": "v3_w_0300", "hanzi": "昨天", "pinyin": "zuótiān", "meaning_ar": "إمبارح", "audio": "audio/hsk30/昨天.wav", "example": {"hanzi": "昨天很冷。", "pinyin": "zuótiān hěn lěng", "meaning_ar": "إمبارح كان برد جدًا"}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_071", "question_ar": "إيه معنى 号؟", "vocabId": "v3_w_0071", "options": ["تاريخ / رقم", "يوم (في التاريخ) / شمس", "سنة", "السنة اللي فاتت"], "correctIndex": 0},
      {"id": "v3_q_072", "question_ar": "إيه معنى 年؟", "vocabId": "v3_w_0149", "options": ["بكرة", "سنة", "شهر", "يوم (في التاريخ) / شمس"], "correctIndex": 1},
      {"id": "v3_q_073", "question_ar": "إيه معنى 星期؟", "vocabId": "v3_w_0243", "options": ["سنة (عمر)", "شهر", "أسبوع / يوم في الأسبوع", "السنة اللي فاتت"], "correctIndex": 2}
    ],
    cultureCard: null
  },
  {
    id: 8,
    level: "HSK30_1",
    title: "الوقت والوجبات",
    title_cn: "时间",
    icon: "⏰",
    words: [
      {"id": "v3_w_0006", "hanzi": "白天", "pinyin": "báitiān", "meaning_ar": "النهار", "audio": "audio/hsk30/白天.wav", "example": {"hanzi": "我白天工作。", "pinyin": "wǒ báitiān gōngzuò", "meaning_ar": "أنا بشتغل بالنهار."}},
      {"id": "v3_w_0056", "hanzi": "分钟", "pinyin": "fēnzhōng", "meaning_ar": "دقيقة", "audio": "audio/hsk30/分钟.wav", "example": {"hanzi": "十分钟。", "pinyin": "shí fēnzhōng", "meaning_ar": "عشر دقايق"}},
      {"id": "v3_w_0178", "hanzi": "上午", "pinyin": "shàngwǔ", "meaning_ar": "الصبح", "audio": "audio/hsk30/上午.wav", "example": {"hanzi": "上午九点。", "pinyin": "shàngwǔ jiǔ diǎn", "meaning_ar": "الساعة تسعة الصبح"}},
      {"id": "v3_w_0186", "hanzi": "时候", "pinyin": "shíhou", "meaning_ar": "وقت / لحظة", "audio": "audio/hsk30/时候.wav", "example": {"hanzi": "什么时候？", "pinyin": "shénme shíhou", "meaning_ar": "إمتى؟"}},
      {"id": "v3_w_0187", "hanzi": "时间", "pinyin": "shíjiān", "meaning_ar": "وقت", "audio": "audio/hsk30/时间.wav", "example": {"hanzi": "你有时间吗？", "pinyin": "nǐ yǒu shíjiān ma", "meaning_ar": "عندك وقت؟"}},
      {"id": "v3_w_0214", "hanzi": "晚", "pinyin": "wǎn", "meaning_ar": "متأخر / مسا", "audio": "audio/hsk30/晚.wav", "example": {"hanzi": "我今天起床晚。", "pinyin": "wǒ jīntiān qǐchuáng wǎn", "meaning_ar": "صحيت متأخر النهارده."}},
      {"id": "v3_w_0216", "hanzi": "晚饭", "pinyin": "wǎnfàn", "meaning_ar": "العشا", "audio": "audio/hsk30/晚饭.wav", "example": {"hanzi": "我们吃晚饭吧。", "pinyin": "wǒmen chī wǎnfàn ba", "meaning_ar": "يلا نتعشى."}},
      {"id": "v3_w_0217", "hanzi": "晚上", "pinyin": "wǎnshang", "meaning_ar": "بالليل / المسا", "audio": "audio/hsk30/晚上.wav", "example": {"hanzi": "我晚上看电视。", "pinyin": "wǒ wǎnshang kàn diànshì", "meaning_ar": "بتفرج على التليفزيون بالليل."}},
      {"id": "v3_w_0224", "hanzi": "午饭", "pinyin": "wǔfàn", "meaning_ar": "الغدا", "audio": "audio/hsk30/午饭.wav", "example": {"hanzi": "我十二点吃午饭。", "pinyin": "wǒ shí'èr diǎn chī wǔfàn", "meaning_ar": "باتغدى الساعة 12."}},
      {"id": "v3_w_0229", "hanzi": "下午", "pinyin": "xiàwǔ", "meaning_ar": "بعد الضهر", "audio": "audio/hsk30/下午.wav", "example": {"hanzi": "下午三点。", "pinyin": "xiàwǔ sān diǎn", "meaning_ar": "الساعة تلاتة بعد الضهر"}},
      {"id": "v3_w_0232", "hanzi": "现在", "pinyin": "xiànzài", "meaning_ar": "دلوقتي", "audio": "audio/hsk30/现在.wav", "example": {"hanzi": "现在几点？", "pinyin": "xiànzài jǐ diǎn", "meaning_ar": "الساعة كام دلوقتي؟"}},
      {"id": "v3_w_0236", "hanzi": "小时", "pinyin": "xiǎoshí", "meaning_ar": "ساعة (مدة)", "audio": "audio/hsk30/小时.wav", "example": {"hanzi": "我学习两个小时。", "pinyin": "wǒ xuéxí liǎng gè xiǎoshí", "meaning_ar": "بذاكر ساعتين."}},
      {"id": "v3_w_0273", "hanzi": "早", "pinyin": "zǎo", "meaning_ar": "بدري / صباح الخير", "audio": "audio/hsk30/早.wav", "example": {"hanzi": "你早！", "pinyin": "nǐ zǎo", "meaning_ar": "صباح الخير!"}},
      {"id": "v3_w_0274", "hanzi": "早饭", "pinyin": "zǎofàn", "meaning_ar": "الفطار", "audio": "audio/hsk30/早饭.wav", "example": {"hanzi": "我七点吃早饭。", "pinyin": "wǒ qī diǎn chī zǎofàn", "meaning_ar": "بفطر الساعة 7."}},
      {"id": "v3_w_0275", "hanzi": "早上", "pinyin": "zǎoshang", "meaning_ar": "الصبح", "audio": "audio/hsk30/早上.wav", "example": {"hanzi": "我早上喝牛奶。", "pinyin": "wǒ zǎoshang hē niúnǎi", "meaning_ar": "بشرب لبن الصبح."}},
      {"id": "v3_w_0291", "hanzi": "中午", "pinyin": "zhōngwǔ", "meaning_ar": "الضهر", "audio": "audio/hsk30/中午.wav", "example": {"hanzi": "中午吃饭。", "pinyin": "zhōngwǔ chī fàn", "meaning_ar": "الأكل وقت الضهر"}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_081", "question_ar": "إيه معنى 白天؟", "vocabId": "v3_w_0006", "options": ["متأخر / مسا", "النهار", "وقت / لحظة", "الصبح"], "correctIndex": 1},
      {"id": "v3_q_082", "question_ar": "إيه معنى 晚؟", "vocabId": "v3_w_0214", "options": ["النهار", "الغدا", "متأخر / مسا", "ساعة (مدة)"], "correctIndex": 2},
      {"id": "v3_q_083", "question_ar": "إيه معنى 现在؟", "vocabId": "v3_w_0232", "options": ["العشا", "الغدا", "وقت", "دلوقتي"], "correctIndex": 3}
    ],
    cultureCard: null
  },
  {
    id: 9,
    level: "HSK30_1",
    title: "الأكل والشرب",
    title_cn: "饮食",
    icon: "🍜",
    words: [
      {"id": "v3_w_0008", "hanzi": "包子", "pinyin": "bāozi", "meaning_ar": "باوزي (عجينة محشية بتتطبخ على البخار)", "audio": "audio/hsk30/包子.wav", "example": {"hanzi": "我喜欢吃包子。", "pinyin": "wǒ xǐhuan chī bāozi", "meaning_ar": "أنا بحب آكل باوزي."}},
      {"id": "v3_w_0016", "hanzi": "菜", "pinyin": "cài", "meaning_ar": "أكلة / خضار", "audio": "audio/hsk30/菜.wav", "example": {"hanzi": "这个菜很好吃。", "pinyin": "zhège cài hěn hǎochī", "meaning_ar": "الأكلة دي طعمها حلو"}},
      {"id": "v3_w_0017", "hanzi": "茶", "pinyin": "chá", "meaning_ar": "شاي", "audio": "audio/hsk30/茶.wav", "example": {"hanzi": "一杯茶。", "pinyin": "yì bēi chá", "meaning_ar": "كوباية شاي"}},
      {"id": "v3_w_0021", "hanzi": "吃", "pinyin": "chī", "meaning_ar": "ياكل", "audio": "audio/hsk30/吃.wav", "example": {"hanzi": "我吃米饭。", "pinyin": "wǒ chī mǐfàn", "meaning_ar": "أنا باكل أرز"}},
      {"id": "v3_w_0050", "hanzi": "饭", "pinyin": "fàn", "meaning_ar": "أكل / وجبة", "audio": "audio/hsk30/饭.wav", "example": {"hanzi": "你吃饭了吗？", "pinyin": "nǐ chīfàn le ma", "meaning_ar": "أكلت؟"}},
      {"id": "v3_w_0073", "hanzi": "好吃", "pinyin": "hǎochī", "meaning_ar": "طعمه حلو", "audio": "audio/hsk30/好吃.wav", "example": {"hanzi": "这个包子很好吃。", "pinyin": "zhège bāozi hěn hǎochī", "meaning_ar": "الباوزي ده طعمه حلو."}},
      {"id": "v3_w_0078", "hanzi": "喝", "pinyin": "hē", "meaning_ar": "يشرب", "audio": "audio/hsk30/喝.wav", "example": {"hanzi": "喝茶。", "pinyin": "hē chá", "meaning_ar": "يشرب شاي"}},
      {"id": "v3_w_0085", "hanzi": "鸡蛋", "pinyin": "jīdàn", "meaning_ar": "بيض", "audio": "audio/hsk30/鸡蛋.wav", "example": {"hanzi": "我早上吃两个鸡蛋。", "pinyin": "wǒ zǎoshang chī liǎng gè jīdàn", "meaning_ar": "الصبح باكل بيضتين."}},
      {"id": "v3_w_0091", "hanzi": "饺子", "pinyin": "jiǎozi", "meaning_ar": "جياوزي (دمبلينج صيني)", "audio": "audio/hsk30/饺子.wav", "example": {"hanzi": "我们吃饺子吧。", "pinyin": "wǒmen chī jiǎozi ba", "meaning_ar": "يلا ناكل جياوزي."}},
      {"id": "v3_w_0125", "hanzi": "米饭", "pinyin": "mǐfàn", "meaning_ar": "أرز", "audio": "audio/hsk30/米饭.wav", "example": {"hanzi": "米饭很好吃。", "pinyin": "mǐfàn hěn hǎochī", "meaning_ar": "الأرز طعمه حلو"}},
      {"id": "v3_w_0126", "hanzi": "面包", "pinyin": "miànbāo", "meaning_ar": "عيش", "audio": "audio/hsk30/面包.wav", "example": {"hanzi": "我早饭吃面包。", "pinyin": "wǒ zǎofàn chī miànbāo", "meaning_ar": "بفطر عيش."}},
      {"id": "v3_w_0127", "hanzi": "面条儿", "pinyin": "miàntiáor", "meaning_ar": "مكرونة صينية (نودلز)", "audio": "audio/hsk30/面条儿.wav", "example": {"hanzi": "我喜欢吃面条儿。", "pinyin": "wǒ xǐhuan chī miàntiáor", "meaning_ar": "بحب النودلز."}},
      {"id": "v3_w_0151", "hanzi": "牛奶", "pinyin": "niúnǎi", "meaning_ar": "لبن", "audio": "audio/hsk30/牛奶.wav", "example": {"hanzi": "我喝牛奶。", "pinyin": "wǒ hē niúnǎi", "meaning_ar": "بشرب لبن."}},
      {"id": "v3_w_0159", "hanzi": "苹果", "pinyin": "píngguǒ", "meaning_ar": "تفاحة", "audio": "audio/hsk30/苹果.wav", "example": {"hanzi": "一个苹果。", "pinyin": "yí ge píngguǒ", "meaning_ar": "تفاحة واحدة"}},
      {"id": "v3_w_0191", "hanzi": "水", "pinyin": "shuǐ", "meaning_ar": "مية", "audio": "audio/hsk30/水.wav", "example": {"hanzi": "喝水。", "pinyin": "hē shuǐ", "meaning_ar": "يشرب مية"}},
      {"id": "v3_w_0194", "hanzi": "水果", "pinyin": "shuǐguǒ", "meaning_ar": "فاكهة", "audio": "audio/hsk30/水果.wav", "example": {"hanzi": "我喜欢水果。", "pinyin": "wǒ xǐhuan shuǐguǒ", "meaning_ar": "أنا بحب الفاكهة"}},
      {"id": "v3_w_0297", "hanzi": "做", "pinyin": "zuò", "meaning_ar": "يعمل", "audio": "audio/hsk30/做.wav", "example": {"hanzi": "做什么？", "pinyin": "zuò shénme", "meaning_ar": "بتعمل إيه؟"}},
      {"id": "v3_w_0299", "hanzi": "做饭", "pinyin": "zuòfàn", "meaning_ar": "يطبخ", "audio": "audio/hsk30/做饭.wav", "example": {"hanzi": "我妈妈做饭。", "pinyin": "wǒ māma zuòfàn", "meaning_ar": "ماما بتطبخ."}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_091", "question_ar": "إيه معنى 包子؟", "vocabId": "v3_w_0008", "options": ["ياكل", "لبن", "باوزي (عجينة محشية بتتطبخ على البخار)", "عيش"], "correctIndex": 2},
      {"id": "v3_q_092", "question_ar": "إيه معنى 喝؟", "vocabId": "v3_w_0078", "options": ["يطبخ", "أكل / وجبة", "أرز", "يشرب"], "correctIndex": 3},
      {"id": "v3_q_093", "question_ar": "إيه معنى 牛奶؟", "vocabId": "v3_w_0151", "options": ["لبن", "أكل / وجبة", "يطبخ", "تفاحة"], "correctIndex": 0}
    ],
    cultureCard: null
  },
  {
    id: 10,
    level: "HSK30_1",
    title: "التسوق",
    title_cn: "购物",
    icon: "🛍️",
    words: [
      {"id": "v3_w_0009", "hanzi": "杯子", "pinyin": "bēizi", "meaning_ar": "كوباية", "audio": "audio/hsk30/杯子.wav", "example": {"hanzi": "一个杯子。", "pinyin": "yí ge bēizi", "meaning_ar": "كوباية واحدة"}},
      {"id": "v3_w_0010", "hanzi": "本", "pinyin": "běn", "meaning_ar": "كلمة عدّ للكتب", "audio": "audio/hsk30/本.wav", "example": {"hanzi": "两本书。", "pinyin": "liǎng běn shū", "meaning_ar": "كتابين"}},
      {"id": "v3_w_0015", "hanzi": "不要", "pinyin": "búyào", "meaning_ar": "ماتـ... / مش عايز", "audio": "audio/hsk30/不要.wav", "example": {"hanzi": "不要说话。", "pinyin": "búyào shuōhuà", "meaning_ar": "ماتتكلمش."}},
      {"id": "v3_w_0019", "hanzi": "超市", "pinyin": "chāoshì", "meaning_ar": "سوبر ماركت", "audio": "audio/hsk30/超市.wav", "example": {"hanzi": "我去超市买水果。", "pinyin": "wǒ qù chāoshì mǎi shuǐguǒ", "meaning_ar": "رايح السوبر ماركت أشتري فاكهة."}},
      {"id": "v3_w_0033", "hanzi": "店", "pinyin": "diàn", "meaning_ar": "محل", "audio": "audio/hsk30/店.wav", "example": {"hanzi": "这个店很大。", "pinyin": "zhège diàn hěn dà", "meaning_ar": "المحل ده كبير."}},
      {"id": "v3_w_0040", "hanzi": "东西", "pinyin": "dōngxi", "meaning_ar": "حاجة / أشياء", "audio": "audio/hsk30/东西.wav", "example": {"hanzi": "买东西。", "pinyin": "mǎi dōngxi", "meaning_ar": "يشتري حاجات"}},
      {"id": "v3_w_0051", "hanzi": "饭店", "pinyin": "fàndiàn", "meaning_ar": "مطعم / فندق", "audio": "audio/hsk30/饭店.wav", "example": {"hanzi": "去饭店吃饭。", "pinyin": "qù fàndiàn chī fàn", "meaning_ar": "نروح المطعم ناكل"}},
      {"id": "v3_w_0061", "hanzi": "给", "pinyin": "gěi", "meaning_ar": "يدّي / لـ", "audio": "audio/hsk30/给.wav", "example": {"hanzi": "我给你一本书。", "pinyin": "wǒ gěi nǐ yì běn shū", "meaning_ar": "هديك كتاب."}},
      {"id": "v3_w_0065", "hanzi": "贵", "pinyin": "guì", "meaning_ar": "غالي", "audio": "audio/hsk30/贵.wav", "example": {"hanzi": "这个太贵了。", "pinyin": "zhège tài guì le", "meaning_ar": "ده غالي قوي."}},
      {"id": "v3_w_0116", "hanzi": "买", "pinyin": "mǎi", "meaning_ar": "يشتري", "audio": "audio/hsk30/买.wav", "example": {"hanzi": "我想买苹果。", "pinyin": "wǒ xiǎng mǎi píngguǒ", "meaning_ar": "عايز أشتري تفاح"}},
      {"id": "v3_w_0117", "hanzi": "卖", "pinyin": "mài", "meaning_ar": "يبيع", "audio": "audio/hsk30/卖.wav", "example": {"hanzi": "这个店卖水果。", "pinyin": "zhège diàn mài shuǐguǒ", "meaning_ar": "المحل ده بيبيع فاكهة."}},
      {"id": "v3_w_0157", "hanzi": "便宜", "pinyin": "piányi", "meaning_ar": "رخيص", "audio": "audio/hsk30/便宜.wav", "example": {"hanzi": "这个很便宜。", "pinyin": "zhège hěn piányi", "meaning_ar": "ده رخيص."}},
      {"id": "v3_w_0176", "hanzi": "商店", "pinyin": "shāngdiàn", "meaning_ar": "محل", "audio": "audio/hsk30/商店.wav", "example": {"hanzi": "这个商店。", "pinyin": "zhège shāngdiàn", "meaning_ar": "المحل ده"}},
      {"id": "v3_w_0190", "hanzi": "书店", "pinyin": "shūdiàn", "meaning_ar": "مكتبة", "audio": "audio/hsk30/书店.wav", "example": {"hanzi": "我去书店买书。", "pinyin": "wǒ qù shūdiàn mǎi shū", "meaning_ar": "رايح المكتبة أشتري كتاب."}},
      {"id": "v3_w_0252", "hanzi": "要", "pinyin": "yào", "meaning_ar": "عايز / لازم", "audio": "audio/hsk30/要.wav", "example": {"hanzi": "我要走了。", "pinyin": "wǒ yào zǒu le", "meaning_ar": "لازم أمشي دلوقتي."}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_101", "question_ar": "إيه معنى 杯子؟", "vocabId": "v3_w_0009", "options": ["رخيص", "يشتري", "يبيع", "كوباية"], "correctIndex": 3},
      {"id": "v3_q_102", "question_ar": "إيه معنى 东西؟", "vocabId": "v3_w_0040", "options": ["حاجة / أشياء", "كوباية", "مكتبة", "محل"], "correctIndex": 0},
      {"id": "v3_q_103", "question_ar": "إيه معنى 卖؟", "vocabId": "v3_w_0117", "options": ["ماتـ... / مش عايز", "يبيع", "غالي", "مطعم / فندق"], "correctIndex": 1}
    ],
    cultureCard: null
  },
  {
    id: 11,
    level: "HSK30_1",
    title: "الأماكن",
    title_cn: "地方",
    icon: "🏫",
    words: [
      {"id": "v3_w_0027", "hanzi": "大学", "pinyin": "dàxué", "meaning_ar": "جامعة", "audio": "audio/hsk30/大学.wav", "example": {"hanzi": "我在大学学习。", "pinyin": "wǒ zài dàxué xuéxí", "meaning_ar": "أنا بدرس في الجامعة."}},
      {"id": "v3_w_0039", "hanzi": "电影院", "pinyin": "diànyǐngyuàn", "meaning_ar": "سينما", "audio": "audio/hsk30/电影院.wav", "example": {"hanzi": "我们去电影院。", "pinyin": "wǒmen qù diànyǐngyuàn", "meaning_ar": "إحنا رايحين السينما."}},
      {"id": "v3_w_0052", "hanzi": "房间", "pinyin": "fángjiān", "meaning_ar": "أوضة", "audio": "audio/hsk30/房间.wav", "example": {"hanzi": "我的房间很小。", "pinyin": "wǒ de fángjiān hěn xiǎo", "meaning_ar": "أوضتي صغيرة."}},
      {"id": "v3_w_0062", "hanzi": "公司", "pinyin": "gōngsī", "meaning_ar": "شركة", "audio": "audio/hsk30/公司.wav", "example": {"hanzi": "他在公司工作。", "pinyin": "tā zài gōngsī gōngzuò", "meaning_ar": "هو بيشتغل في الشركة."}},
      {"id": "v3_w_0066", "hanzi": "国", "pinyin": "guó", "meaning_ar": "دولة / بلد", "audio": "audio/hsk30/国.wav", "example": {"hanzi": "你是哪国人？", "pinyin": "nǐ shì nǎ guó rén", "meaning_ar": "إنت من أنهي بلد؟"}},
      {"id": "v3_w_0237", "hanzi": "小学", "pinyin": "xiǎoxué", "meaning_ar": "مدرسة ابتدائي", "audio": "audio/hsk30/小学.wav", "example": {"hanzi": "他在小学学习。", "pinyin": "tā zài xiǎoxué xuéxí", "meaning_ar": "هو في المدرسة الابتدائي."}},
      {"id": "v3_w_0251", "hanzi": "学校", "pinyin": "xuéxiào", "meaning_ar": "مدرسة", "audio": "audio/hsk30/学校.wav", "example": {"hanzi": "去学校。", "pinyin": "qù xuéxiào", "meaning_ar": "يروح المدرسة"}},
      {"id": "v3_w_0261", "hanzi": "医院", "pinyin": "yīyuàn", "meaning_ar": "مستشفى", "audio": "audio/hsk30/医院.wav", "example": {"hanzi": "去医院。", "pinyin": "qù yīyuàn", "meaning_ar": "يروح المستشفى"}},
      {"id": "v3_w_0289", "hanzi": "中国", "pinyin": "Zhōngguó", "meaning_ar": "الصين", "audio": "audio/hsk30/中国.wav", "example": {"hanzi": "我去中国。", "pinyin": "wǒ qù Zhōngguó", "meaning_ar": "أنا رايح الصين"}},
      {"id": "v3_w_0292", "hanzi": "中学", "pinyin": "zhōngxué", "meaning_ar": "إعدادي / ثانوي", "audio": "audio/hsk30/中学.wav", "example": {"hanzi": "我妹妹上中学。", "pinyin": "wǒ mèimei shàng zhōngxué", "meaning_ar": "أختي الصغيرة في إعدادي."}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_111", "question_ar": "إيه معنى 大学؟", "vocabId": "v3_w_0027", "options": ["جامعة", "إعدادي / ثانوي", "شركة", "سينما"], "correctIndex": 0},
      {"id": "v3_q_112", "question_ar": "إيه معنى 公司؟", "vocabId": "v3_w_0062", "options": ["إعدادي / ثانوي", "شركة", "مستشفى", "الصين"], "correctIndex": 1},
      {"id": "v3_q_113", "question_ar": "إيه معنى 学校؟", "vocabId": "v3_w_0251", "options": ["الصين", "سينما", "مدرسة", "مستشفى"], "correctIndex": 2}
    ],
    cultureCard: null
  },
  {
    id: 12,
    level: "HSK30_1",
    title: "كلمات الإشارة والسؤال عن المكان",
    title_cn: "指示",
    icon: "👉",
    words: [
      {"id": "v3_w_0131", "hanzi": "哪", "pinyin": "nǎ", "meaning_ar": "أنهي", "audio": "audio/hsk30/哪.wav", "example": {"hanzi": "哪个好？", "pinyin": "nǎge hǎo", "meaning_ar": "أنهي واحد أحسن؟"}},
      {"id": "v3_w_0132", "hanzi": "那", "pinyin": "nà", "meaning_ar": "ده (بعيد)", "audio": "audio/hsk30/那.wav", "example": {"hanzi": "那是他的车。", "pinyin": "nà shì tā de chē", "meaning_ar": "دي عربيته"}},
      {"id": "v3_w_0133", "hanzi": "那边", "pinyin": "nàbiān", "meaning_ar": "هناك (الناحية دي)", "audio": "audio/hsk30/那边.wav", "example": {"hanzi": "他在那边。", "pinyin": "tā zài nàbiān", "meaning_ar": "هو هناك."}},
      {"id": "v3_w_0134", "hanzi": "哪个", "pinyin": "nǎge", "meaning_ar": "أنهي واحد", "audio": "audio/hsk30/哪个.wav", "example": {"hanzi": "哪个是你的？", "pinyin": "nǎge shì nǐ de", "meaning_ar": "أنهي واحد بتاعك؟"}},
      {"id": "v3_w_0135", "hanzi": "那个", "pinyin": "nàge", "meaning_ar": "ده / ذاك (بعيد)", "audio": "audio/hsk30/那个.wav", "example": {"hanzi": "那个人是谁？", "pinyin": "nàge rén shì shéi", "meaning_ar": "الشخص ده مين؟"}},
      {"id": "v3_w_0136", "hanzi": "哪里", "pinyin": "nǎlǐ", "meaning_ar": "فين", "audio": "audio/hsk30/哪里.wav", "example": {"hanzi": "你住在哪里？", "pinyin": "nǐ zhù zài nǎlǐ", "meaning_ar": "ساكن فين؟"}},
      {"id": "v3_w_0137", "hanzi": "那里", "pinyin": "nàlǐ", "meaning_ar": "هناك", "audio": "audio/hsk30/那里.wav", "example": {"hanzi": "那里有一个超市。", "pinyin": "nàlǐ yǒu yí gè chāoshì", "meaning_ar": "هناك سوبر ماركت."}},
      {"id": "v3_w_0138", "hanzi": "哪儿", "pinyin": "nǎr", "meaning_ar": "فين", "audio": "audio/hsk30/哪儿.wav", "example": {"hanzi": "你在哪儿？", "pinyin": "nǐ zài nǎr", "meaning_ar": "إنت فين؟"}},
      {"id": "v3_w_0139", "hanzi": "那儿", "pinyin": "nàr", "meaning_ar": "هناك (محكي)", "audio": "audio/hsk30/那儿.wav", "example": {"hanzi": "你的书在那儿。", "pinyin": "nǐ de shū zài nàr", "meaning_ar": "كتابك هناك."}},
      {"id": "v3_w_0140", "hanzi": "哪些", "pinyin": "nǎxiē", "meaning_ar": "أنهي (للجمع)", "audio": "audio/hsk30/哪些.wav", "example": {"hanzi": "你要哪些？", "pinyin": "nǐ yào nǎxiē", "meaning_ar": "عايز أنهي حاجات؟"}},
      {"id": "v3_w_0141", "hanzi": "那些", "pinyin": "nàxiē", "meaning_ar": "دول (بعيد)", "audio": "audio/hsk30/那些.wav", "example": {"hanzi": "那些是我的朋友。", "pinyin": "nàxiē shì wǒ de péngyou", "meaning_ar": "دول صحابي."}},
      {"id": "v3_w_0279", "hanzi": "这", "pinyin": "zhè", "meaning_ar": "ده / دي", "audio": "audio/hsk30/这.wav", "example": {"hanzi": "这是我的书。", "pinyin": "zhè shì wǒ de shū", "meaning_ar": "ده كتابي"}},
      {"id": "v3_w_0280", "hanzi": "这边", "pinyin": "zhèbiān", "meaning_ar": "هنا (الناحية دي)", "audio": "audio/hsk30/这边.wav", "example": {"hanzi": "请到这边来。", "pinyin": "qǐng dào zhèbiān lái", "meaning_ar": "اتفضل ناحية هنا."}},
      {"id": "v3_w_0281", "hanzi": "这个", "pinyin": "zhège", "meaning_ar": "ده", "audio": "audio/hsk30/这个.wav", "example": {"hanzi": "这个是我的。", "pinyin": "zhège shì wǒ de", "meaning_ar": "ده بتاعي."}},
      {"id": "v3_w_0282", "hanzi": "这里", "pinyin": "zhèlǐ", "meaning_ar": "هنا", "audio": "audio/hsk30/这里.wav", "example": {"hanzi": "我住在这里。", "pinyin": "wǒ zhù zài zhèlǐ", "meaning_ar": "أنا ساكن هنا."}},
      {"id": "v3_w_0283", "hanzi": "这儿", "pinyin": "zhèr", "meaning_ar": "هنا (محكي)", "audio": "audio/hsk30/这儿.wav", "example": {"hanzi": "请坐这儿。", "pinyin": "qǐng zuò zhèr", "meaning_ar": "اتفضل اقعد هنا."}},
      {"id": "v3_w_0284", "hanzi": "这些", "pinyin": "zhèxiē", "meaning_ar": "دول", "audio": "audio/hsk30/这些.wav", "example": {"hanzi": "这些是我的书。", "pinyin": "zhèxiē shì wǒ de shū", "meaning_ar": "دول كتبي."}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_121", "question_ar": "إيه معنى 哪؟", "vocabId": "v3_w_0131", "options": ["هناك (محكي)", "أنهي", "ده / دي", "هنا (الناحية دي)"], "correctIndex": 1},
      {"id": "v3_q_122", "question_ar": "إيه معنى 哪里؟", "vocabId": "v3_w_0136", "options": ["أنهي واحد", "هنا (الناحية دي)", "فين", "ده"], "correctIndex": 2},
      {"id": "v3_q_123", "question_ar": "إيه معنى 这؟", "vocabId": "v3_w_0279", "options": ["ده / ذاك (بعيد)", "هنا (الناحية دي)", "دول (بعيد)", "ده / دي"], "correctIndex": 3}
    ],
    cultureCard: null
  },
  {
    id: 13,
    level: "HSK30_1",
    title: "المكان والحركة",
    title_cn: "方位",
    icon: "🧭",
    words: [
      {"id": "v3_w_0011", "hanzi": "边", "pinyin": "biān", "meaning_ar": "جنب / ناحية", "audio": "audio/hsk30/边.wav", "example": {"hanzi": "桌子边有一只猫。", "pinyin": "zhuōzi biān yǒu yì zhī māo", "meaning_ar": "جنب الترابيزة في قطة."}},
      {"id": "v3_w_0029", "hanzi": "到", "pinyin": "dào", "meaning_ar": "يوصل / لحد", "audio": "audio/hsk30/到.wav", "example": {"hanzi": "我到家了。", "pinyin": "wǒ dào jiā le", "meaning_ar": "وصلت البيت."}},
      {"id": "v3_w_0080", "hanzi": "后", "pinyin": "hòu", "meaning_ar": "بعد / ورا", "audio": "audio/hsk30/后.wav", "example": {"hanzi": "午饭后我休息。", "pinyin": "wǔfàn hòu wǒ xiūxi", "meaning_ar": "بعد الغدا بستريح."}},
      {"id": "v3_w_0082", "hanzi": "回", "pinyin": "huí", "meaning_ar": "يرجع", "audio": "audio/hsk30/回.wav", "example": {"hanzi": "回家。", "pinyin": "huí jiā", "meaning_ar": "يرجع البيت"}},
      {"id": "v3_w_0106", "hanzi": "来", "pinyin": "lái", "meaning_ar": "ييجي", "audio": "audio/hsk30/来.wav", "example": {"hanzi": "他来了。", "pinyin": "tā lái le", "meaning_ar": "هو جه"}},
      {"id": "v3_w_0110", "hanzi": "里", "pinyin": "lǐ", "meaning_ar": "جوّه", "audio": "audio/hsk30/里.wav", "example": {"hanzi": "家里。", "pinyin": "jiā lǐ", "meaning_ar": "جوّه البيت"}},
      {"id": "v3_w_0162", "hanzi": "前", "pinyin": "qián", "meaning_ar": "قبل / قدّام", "audio": "audio/hsk30/前.wav", "example": {"hanzi": "吃饭前喝水。", "pinyin": "chīfàn qián hē shuǐ", "meaning_ar": "اشرب مية قبل الأكل."}},
      {"id": "v3_w_0167", "hanzi": "去", "pinyin": "qù", "meaning_ar": "يروح", "audio": "audio/hsk30/去.wav", "example": {"hanzi": "去学校。", "pinyin": "qù xuéxiào", "meaning_ar": "يروح المدرسة"}},
      {"id": "v3_w_0174", "hanzi": "上", "pinyin": "shàng", "meaning_ar": "فوق", "audio": "audio/hsk30/上.wav", "example": {"hanzi": "桌子上。", "pinyin": "zhuōzi shàng", "meaning_ar": "فوق الترابيزة"}},
      {"id": "v3_w_0212", "hanzi": "外", "pinyin": "wài", "meaning_ar": "برّه", "audio": "audio/hsk30/外.wav", "example": {"hanzi": "房间外有人。", "pinyin": "fángjiān wài yǒu rén", "meaning_ar": "برّه الأوضة في حد."}},
      {"id": "v3_w_0213", "hanzi": "外边", "pinyin": "wàibian", "meaning_ar": "برّه", "audio": "audio/hsk30/外边.wav", "example": {"hanzi": "外边下雨了。", "pinyin": "wàibian xià yǔ le", "meaning_ar": "برّه بتمطر."}},
      {"id": "v3_w_0226", "hanzi": "下", "pinyin": "xià", "meaning_ar": "تحت", "audio": "audio/hsk30/下.wav", "example": {"hanzi": "桌子下。", "pinyin": "zhuōzi xià", "meaning_ar": "تحت الترابيزة"}},
      {"id": "v3_w_0271", "hanzi": "在", "pinyin": "zài", "meaning_ar": "موجود في", "audio": "audio/hsk30/在.wav", "example": {"hanzi": "我在家。", "pinyin": "wǒ zài jiā", "meaning_ar": "أنا في البيت"}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_131", "question_ar": "إيه معنى 边؟", "vocabId": "v3_w_0011", "options": ["يوصل / لحد", "يرجع", "جنب / ناحية", "برّه"], "correctIndex": 2},
      {"id": "v3_q_132", "question_ar": "إيه معنى 来؟", "vocabId": "v3_w_0106", "options": ["يرجع", "تحت", "بعد / ورا", "ييجي"], "correctIndex": 3},
      {"id": "v3_q_133", "question_ar": "إيه معنى 上؟", "vocabId": "v3_w_0174", "options": ["فوق", "تحت", "ييجي", "برّه"], "correctIndex": 0}
    ],
    cultureCard: null
  },
  {
    id: 14,
    level: "HSK30_1",
    title: "المواصلات والبيت",
    title_cn: "交通",
    icon: "🚕",
    words: [
      {"id": "v3_w_0020", "hanzi": "车", "pinyin": "chē", "meaning_ar": "عربية", "audio": "audio/hsk30/车.wav", "example": {"hanzi": "他的车很大。", "pinyin": "tā de chē hěn dà", "meaning_ar": "عربيته كبيرة."}},
      {"id": "v3_w_0022", "hanzi": "出租车", "pinyin": "chūzūchē", "meaning_ar": "تاكسي", "audio": "audio/hsk30/出租车.wav", "example": {"hanzi": "坐出租车。", "pinyin": "zuò chūzūchē", "meaning_ar": "يركب تاكسي"}},
      {"id": "v3_w_0054", "hanzi": "飞机", "pinyin": "fēijī", "meaning_ar": "طيارة", "audio": "audio/hsk30/飞机.wav", "example": {"hanzi": "坐飞机。", "pinyin": "zuò fēijī", "meaning_ar": "يركب طيارة"}},
      {"id": "v3_w_0083", "hanzi": "火车", "pinyin": "huǒchē", "meaning_ar": "قطر", "audio": "audio/hsk30/火车.wav", "example": {"hanzi": "火车站在哪儿？", "pinyin": "huǒchēzhàn zài nǎr", "meaning_ar": "محطة القطر فين؟"}},
      {"id": "v3_w_0097", "hanzi": "开", "pinyin": "kāi", "meaning_ar": "يفتح / يسوق", "audio": "audio/hsk30/开.wav", "example": {"hanzi": "开车。", "pinyin": "kāi chē", "meaning_ar": "يسوق عربية"}},
      {"id": "v3_w_0098", "hanzi": "开车", "pinyin": "kāichē", "meaning_ar": "يسوق عربية", "audio": "audio/hsk30/开车.wav", "example": {"hanzi": "我不会开车。", "pinyin": "wǒ bú huì kāichē", "meaning_ar": "أنا مش عارف أسوق."}},
      {"id": "v3_w_0262", "hanzi": "椅子", "pinyin": "yǐzi", "meaning_ar": "كرسي", "audio": "audio/hsk30/椅子.wav", "example": {"hanzi": "坐在椅子上。", "pinyin": "zuò zài yǐzi shàng", "meaning_ar": "قاعد على الكرسي"}},
      {"id": "v3_w_0294", "hanzi": "住", "pinyin": "zhù", "meaning_ar": "يسكن", "audio": "audio/hsk30/住.wav", "example": {"hanzi": "你住在哪儿？", "pinyin": "nǐ zhù zài nǎr", "meaning_ar": "إنت ساكن فين؟"}},
      {"id": "v3_w_0295", "hanzi": "桌子", "pinyin": "zhuōzi", "meaning_ar": "ترابيزة", "audio": "audio/hsk30/桌子.wav", "example": {"hanzi": "一张桌子。", "pinyin": "yì zhāng zhuōzi", "meaning_ar": "ترابيزة واحدة"}},
      {"id": "v3_w_0298", "hanzi": "坐", "pinyin": "zuò", "meaning_ar": "يقعد / يركب", "audio": "audio/hsk30/坐.wav", "example": {"hanzi": "请坐。", "pinyin": "qǐng zuò", "meaning_ar": "اتفضل اقعد"}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_141", "question_ar": "إيه معنى 车؟", "vocabId": "v3_w_0020", "options": ["يفتح / يسوق", "تاكسي", "طيارة", "عربية"], "correctIndex": 3},
      {"id": "v3_q_142", "question_ar": "إيه معنى 火车؟", "vocabId": "v3_w_0083", "options": ["قطر", "تاكسي", "طيارة", "عربية"], "correctIndex": 0},
      {"id": "v3_q_143", "question_ar": "إيه معنى 椅子؟", "vocabId": "v3_w_0262", "options": ["ترابيزة", "كرسي", "يقعد / يركب", "قطر"], "correctIndex": 1}
    ],
    cultureCard: null
  },
  {
    id: 15,
    level: "HSK30_1",
    title: "الروتين اليومي",
    title_cn: "日常",
    icon: "🌅",
    words: [
      {"id": "v3_w_0042", "hanzi": "读", "pinyin": "dú", "meaning_ar": "يقرا (بصوت)", "audio": "audio/hsk30/读.wav", "example": {"hanzi": "读书。", "pinyin": "dú shū", "meaning_ar": "يقرا كتاب"}},
      {"id": "v3_w_0043", "hanzi": "读书", "pinyin": "dúshū", "meaning_ar": "يذاكر / يقرأ", "audio": "audio/hsk30/读书.wav", "example": {"hanzi": "他在读书。", "pinyin": "tā zài dúshū", "meaning_ar": "هو بيذاكر."}},
      {"id": "v3_w_0063", "hanzi": "工作", "pinyin": "gōngzuò", "meaning_ar": "يشتغل / شغل", "audio": "audio/hsk30/工作.wav", "example": {"hanzi": "我在工作。", "pinyin": "wǒ zài gōngzuò", "meaning_ar": "أنا بشتغل دلوقتي"}},
      {"id": "v3_w_0070", "hanzi": "汉字", "pinyin": "hànzì", "meaning_ar": "الحروف الصينية", "audio": "audio/hsk30/汉字.wav", "example": {"hanzi": "我在学汉字。", "pinyin": "wǒ zài xué hànzì", "meaning_ar": "أنا بتعلم الحروف الصينية."}},
      {"id": "v3_w_0102", "hanzi": "课", "pinyin": "kè", "meaning_ar": "حصة / درس", "audio": "audio/hsk30/课.wav", "example": {"hanzi": "今天我有课。", "pinyin": "jīntiān wǒ yǒu kè", "meaning_ar": "النهارده عندي حصة."}},
      {"id": "v3_w_0161", "hanzi": "起床", "pinyin": "qǐchuáng", "meaning_ar": "يصحى من النوم", "audio": "audio/hsk30/起床.wav", "example": {"hanzi": "我七点起床。", "pinyin": "wǒ qī diǎn qǐchuáng", "meaning_ar": "بصحى الساعة 7."}},
      {"id": "v3_w_0175", "hanzi": "上班", "pinyin": "shàngbān", "meaning_ar": "يروح الشغل", "audio": "audio/hsk30/上班.wav", "example": {"hanzi": "我八点上班。", "pinyin": "wǒ bā diǎn shàngbān", "meaning_ar": "بروح الشغل الساعة 8."}},
      {"id": "v3_w_0177", "hanzi": "上课", "pinyin": "shàngkè", "meaning_ar": "يحضر حصة", "audio": "audio/hsk30/上课.wav", "example": {"hanzi": "我们九点上课。", "pinyin": "wǒmen jiǔ diǎn shàngkè", "meaning_ar": "حصتنا بتبدأ الساعة 9."}},
      {"id": "v3_w_0179", "hanzi": "上学", "pinyin": "shàngxué", "meaning_ar": "يروح المدرسة", "audio": "audio/hsk30/上学.wav", "example": {"hanzi": "孩子们去上学。", "pinyin": "háizimen qù shàngxué", "meaning_ar": "الأطفال رايحين المدرسة."}},
      {"id": "v3_w_0183", "hanzi": "事", "pinyin": "shì", "meaning_ar": "موضوع / حاجة", "audio": "audio/hsk30/事.wav", "example": {"hanzi": "我有事。", "pinyin": "wǒ yǒu shì", "meaning_ar": "عندي مشغولية."}},
      {"id": "v3_w_0192", "hanzi": "睡", "pinyin": "shuì", "meaning_ar": "ينام", "audio": "audio/hsk30/睡.wav", "example": {"hanzi": "我十点睡。", "pinyin": "wǒ shí diǎn shuì", "meaning_ar": "بنام الساعة 10."}},
      {"id": "v3_w_0195", "hanzi": "睡觉", "pinyin": "shuìjiào", "meaning_ar": "ينام", "audio": "audio/hsk30/睡觉.wav", "example": {"hanzi": "我要睡觉了。", "pinyin": "wǒ yào shuìjiào le", "meaning_ar": "هنام دلوقتي"}},
      {"id": "v3_w_0227", "hanzi": "下班", "pinyin": "xiàbān", "meaning_ar": "يخلّص الشغل", "audio": "audio/hsk30/下班.wav", "example": {"hanzi": "我六点下班。", "pinyin": "wǒ liù diǎn xiàbān", "meaning_ar": "بخلّص شغل الساعة 6."}},
      {"id": "v3_w_0228", "hanzi": "下课", "pinyin": "xiàkè", "meaning_ar": "الحصة تخلص", "audio": "audio/hsk30/下课.wav", "example": {"hanzi": "十点下课。", "pinyin": "shí diǎn xiàkè", "meaning_ar": "الحصة بتخلص الساعة 10."}},
      {"id": "v3_w_0240", "hanzi": "写", "pinyin": "xiě", "meaning_ar": "يكتب", "audio": "audio/hsk30/写.wav", "example": {"hanzi": "我写汉字。", "pinyin": "wǒ xiě hànzì", "meaning_ar": "بكتب حروف صينية."}},
      {"id": "v3_w_0246", "hanzi": "休息", "pinyin": "xiūxi", "meaning_ar": "يرتاح / إجازة", "audio": "audio/hsk30/休息.wav", "example": {"hanzi": "我想休息。", "pinyin": "wǒ xiǎng xiūxi", "meaning_ar": "عايز أرتاح."}},
      {"id": "v3_w_0247", "hanzi": "学", "pinyin": "xué", "meaning_ar": "يتعلم", "audio": "audio/hsk30/学.wav", "example": {"hanzi": "我想学汉语。", "pinyin": "wǒ xiǎng xué hànyǔ", "meaning_ar": "عايز أتعلم صيني."}},
      {"id": "v3_w_0250", "hanzi": "学习", "pinyin": "xuéxí", "meaning_ar": "يذاكر / يتعلم", "audio": "audio/hsk30/学习.wav", "example": {"hanzi": "学习汉语。", "pinyin": "xuéxí Hànyǔ", "meaning_ar": "يتعلم صيني"}},
      {"id": "v3_w_0296", "hanzi": "字", "pinyin": "zì", "meaning_ar": "حرف / كلمة مكتوبة", "audio": "audio/hsk30/字.wav", "example": {"hanzi": "汉字。", "pinyin": "Hànzì", "meaning_ar": "الحرف الصيني"}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_151", "question_ar": "إيه معنى 读؟", "vocabId": "v3_w_0042", "options": ["يقرا (بصوت)", "ينام", "يحضر حصة", "الحروف الصينية"], "correctIndex": 0},
      {"id": "v3_q_152", "question_ar": "إيه معنى 上班؟", "vocabId": "v3_w_0175", "options": ["ينام", "يروح الشغل", "يروح المدرسة", "يشتغل / شغل"], "correctIndex": 1},
      {"id": "v3_q_153", "question_ar": "إيه معنى 下班؟", "vocabId": "v3_w_0227", "options": ["يشتغل / شغل", "يروح المدرسة", "يخلّص الشغل", "يصحى من النوم"], "correctIndex": 2}
    ],
    cultureCard: null
  },
  {
    id: 16,
    level: "HSK30_1",
    title: "الكلام والسمع",
    title_cn: "语言",
    icon: "💬",
    words: [
      {"id": "v3_w_0069", "hanzi": "汉语", "pinyin": "Hànyǔ", "meaning_ar": "اللغة الصينية", "audio": "audio/hsk30/汉语.wav", "example": {"hanzi": "学习汉语。", "pinyin": "xuéxí Hànyǔ", "meaning_ar": "يتعلم صيني"}},
      {"id": "v3_w_0096", "hanzi": "觉得", "pinyin": "juéde", "meaning_ar": "يحس إن / أعتقد", "audio": "audio/hsk30/觉得.wav", "example": {"hanzi": "我觉得很好吃。", "pinyin": "wǒ juéde hěn hǎochī", "meaning_ar": "أنا حاسس إنه حلو قوي."}},
      {"id": "v3_w_0099", "hanzi": "看", "pinyin": "kàn", "meaning_ar": "يشوف / يقرا", "audio": "audio/hsk30/看.wav", "example": {"hanzi": "看电视。", "pinyin": "kàn diànshì", "meaning_ar": "يتفرج على التلفزيون"}},
      {"id": "v3_w_0101", "hanzi": "看见", "pinyin": "kànjiàn", "meaning_ar": "يشوف (لمح)", "audio": "audio/hsk30/看见.wav", "example": {"hanzi": "我看见他了。", "pinyin": "wǒ kànjiàn tā le", "meaning_ar": "شفته"}},
      {"id": "v3_w_0196", "hanzi": "说", "pinyin": "shuō", "meaning_ar": "يقول / يتكلم", "audio": "audio/hsk30/说.wav", "example": {"hanzi": "说汉语。", "pinyin": "shuō Hànyǔ", "meaning_ar": "يتكلم صيني"}},
      {"id": "v3_w_0197", "hanzi": "说话", "pinyin": "shuōhuà", "meaning_ar": "يتكلم", "audio": "audio/hsk30/说话.wav", "example": {"hanzi": "他不说话。", "pinyin": "tā bù shuōhuà", "meaning_ar": "هو ما بيتكلمش."}},
      {"id": "v3_w_0209", "hanzi": "听", "pinyin": "tīng", "meaning_ar": "يسمع", "audio": "audio/hsk30/听.wav", "example": {"hanzi": "听音乐。", "pinyin": "tīng yīnyuè", "meaning_ar": "يسمع موسيقى"}},
      {"id": "v3_w_0210", "hanzi": "听见", "pinyin": "tīngjiàn", "meaning_ar": "يسمع (الصوت وصل له)", "audio": "audio/hsk30/听见.wav", "example": {"hanzi": "我听见他说话。", "pinyin": "wǒ tīngjiàn tā shuōhuà", "meaning_ar": "سمعته بيتكلم."}},
      {"id": "v3_w_0219", "hanzi": "问", "pinyin": "wèn", "meaning_ar": "يسأل", "audio": "audio/hsk30/问.wav", "example": {"hanzi": "我想问你一个问题。", "pinyin": "wǒ xiǎng wèn nǐ yí gè wèntí", "meaning_ar": "عايز أسألك سؤال."}},
      {"id": "v3_w_0220", "hanzi": "问题", "pinyin": "wèntí", "meaning_ar": "سؤال / مشكلة", "audio": "audio/hsk30/问题.wav", "example": {"hanzi": "没问题。", "pinyin": "méi wèntí", "meaning_ar": "مفيش مشكلة."}},
      {"id": "v3_w_0278", "hanzi": "找", "pinyin": "zhǎo", "meaning_ar": "يدوّر على", "audio": "audio/hsk30/找.wav", "example": {"hanzi": "我在找手机。", "pinyin": "wǒ zài zhǎo shǒujī", "meaning_ar": "بدوّر على موبايلي."}},
      {"id": "v3_w_0288", "hanzi": "知道", "pinyin": "zhīdào", "meaning_ar": "يعرف", "audio": "audio/hsk30/知道.wav", "example": {"hanzi": "我知道。", "pinyin": "wǒ zhīdào", "meaning_ar": "عارف."}},
      {"id": "v3_w_0290", "hanzi": "中文", "pinyin": "zhōngwén", "meaning_ar": "اللغة الصينية", "audio": "audio/hsk30/中文.wav", "example": {"hanzi": "你会说中文吗？", "pinyin": "nǐ huì shuō zhōngwén ma", "meaning_ar": "بتعرف تتكلم صيني؟"}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_161", "question_ar": "إيه معنى 汉语؟", "vocabId": "v3_w_0069", "options": ["يقول / يتكلم", "اللغة الصينية", "يدوّر على", "يشوف (لمح)"], "correctIndex": 1},
      {"id": "v3_q_162", "question_ar": "إيه معنى 说؟", "vocabId": "v3_w_0196", "options": ["يسمع", "اللغة الصينية", "يقول / يتكلم", "يشوف (لمح)"], "correctIndex": 2},
      {"id": "v3_q_163", "question_ar": "إيه معنى 问؟", "vocabId": "v3_w_0219", "options": ["يقول / يتكلم", "اللغة الصينية", "يتكلم", "يسأل"], "correctIndex": 3}
    ],
    cultureCard: null
  },
  {
    id: 17,
    level: "HSK30_1",
    title: "الترفيه والإلكترونيات",
    title_cn: "娱乐",
    icon: "🎬",
    words: [
      {"id": "v3_w_0001", "hanzi": "爱", "pinyin": "ài", "meaning_ar": "يحب (حب عميق)", "audio": "audio/hsk30/爱.wav", "example": {"hanzi": "我爱你。", "pinyin": "wǒ ài nǐ", "meaning_ar": "بحبك"}},
      {"id": "v3_w_0018", "hanzi": "唱", "pinyin": "chàng", "meaning_ar": "يغنّي", "audio": "audio/hsk30/唱.wav", "example": {"hanzi": "她喜欢唱歌。", "pinyin": "tā xǐhuan chàng gē", "meaning_ar": "هي بتحب تغني."}},
      {"id": "v3_w_0025", "hanzi": "打电话", "pinyin": "dǎ diànhuà", "meaning_ar": "يتصل تليفونيًا", "audio": "audio/hsk30/打电话.wav", "example": {"hanzi": "给我打电话。", "pinyin": "gěi wǒ dǎ diànhuà", "meaning_ar": "اتصل بيا"}},
      {"id": "v3_w_0035", "hanzi": "电话", "pinyin": "diànhuà", "meaning_ar": "تليفون", "audio": "audio/hsk30/电话.wav", "example": {"hanzi": "我的电话在这儿。", "pinyin": "wǒ de diànhuà zài zhèr", "meaning_ar": "تليفوني هنا."}},
      {"id": "v3_w_0036", "hanzi": "电脑", "pinyin": "diànnǎo", "meaning_ar": "كمبيوتر", "audio": "audio/hsk30/电脑.wav", "example": {"hanzi": "用电脑。", "pinyin": "yòng diànnǎo", "meaning_ar": "يستخدم الكمبيوتر"}},
      {"id": "v3_w_0037", "hanzi": "电视", "pinyin": "diànshì", "meaning_ar": "تلفزيون", "audio": "audio/hsk30/电视.wav", "example": {"hanzi": "看电视。", "pinyin": "kàn diànshì", "meaning_ar": "يتفرج على التلفزيون"}},
      {"id": "v3_w_0038", "hanzi": "电影", "pinyin": "diànyǐng", "meaning_ar": "فيلم", "audio": "audio/hsk30/电影.wav", "example": {"hanzi": "看电影。", "pinyin": "kàn diànyǐng", "meaning_ar": "يتفرج على فيلم"}},
      {"id": "v3_w_0059", "hanzi": "歌", "pinyin": "gē", "meaning_ar": "أغنية", "audio": "audio/hsk30/歌.wav", "example": {"hanzi": "我喜欢这个歌。", "pinyin": "wǒ xǐhuan zhège gē", "meaning_ar": "أنا بحب الأغنية دي."}},
      {"id": "v3_w_0188", "hanzi": "手机", "pinyin": "shǒujī", "meaning_ar": "موبايل", "audio": "audio/hsk30/手机.wav", "example": {"hanzi": "我的手机没电了。", "pinyin": "wǒ de shǒujī méi diàn le", "meaning_ar": "موبايلي البطارية خلصت."}},
      {"id": "v3_w_0189", "hanzi": "书", "pinyin": "shū", "meaning_ar": "كتاب", "audio": "audio/hsk30/书.wav", "example": {"hanzi": "一本书。", "pinyin": "yì běn shū", "meaning_ar": "كتاب واحد"}},
      {"id": "v3_w_0215", "hanzi": "玩", "pinyin": "wán", "meaning_ar": "يلعب / يتسلى", "audio": "audio/hsk30/玩.wav", "example": {"hanzi": "孩子们在玩。", "pinyin": "háizimen zài wán", "meaning_ar": "الأطفال بيلعبوا."}},
      {"id": "v3_w_0225", "hanzi": "喜欢", "pinyin": "xǐhuan", "meaning_ar": "يحب", "audio": "audio/hsk30/喜欢.wav", "example": {"hanzi": "我喜欢中国菜。", "pinyin": "wǒ xǐhuan Zhōngguó cài", "meaning_ar": "أنا بحب الأكل الصيني"}},
      {"id": "v3_w_0233", "hanzi": "想", "pinyin": "xiǎng", "meaning_ar": "عايز / يفكر", "audio": "audio/hsk30/想.wav", "example": {"hanzi": "我想去中国。", "pinyin": "wǒ xiǎng qù Zhōngguó", "meaning_ar": "عايز أروح الصين"}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_171", "question_ar": "إيه معنى 爱؟", "vocabId": "v3_w_0001", "options": ["يحب", "يتصل تليفونيًا", "يحب (حب عميق)", "كتاب"], "correctIndex": 2},
      {"id": "v3_q_172", "question_ar": "إيه معنى 电脑؟", "vocabId": "v3_w_0036", "options": ["تلفزيون", "كتاب", "موبايل", "كمبيوتر"], "correctIndex": 3},
      {"id": "v3_q_173", "question_ar": "إيه معنى 手机؟", "vocabId": "v3_w_0188", "options": ["موبايل", "تلفزيون", "تليفون", "فيلم"], "correctIndex": 0}
    ],
    cultureCard: null
  },
  {
    id: 18,
    level: "HSK30_1",
    title: "الأفعال المساعدة وأدوات السؤال",
    title_cn: "助动词",
    icon: "❓",
    words: [
      {"id": "v3_w_0003", "hanzi": "吧", "pinyin": "ba", "meaning_ar": "أداة اقتراح في آخر الجملة (زي \"يلا\")", "audio": "audio/hsk30/吧.wav", "example": {"hanzi": "我们去商店吧。", "pinyin": "wǒmen qù shāngdiàn ba", "meaning_ar": "يلا نروح المحل."}},
      {"id": "v3_w_0081", "hanzi": "会", "pinyin": "huì", "meaning_ar": "يعرف يعمل", "audio": "audio/hsk30/会.wav", "example": {"hanzi": "我会说汉语。", "pinyin": "wǒ huì shuō Hànyǔ", "meaning_ar": "أنا أعرف أتكلم صيني"}},
      {"id": "v3_w_0103", "hanzi": "可以", "pinyin": "kěyǐ", "meaning_ar": "مسموح / ممكن", "audio": "audio/hsk30/可以.wav", "example": {"hanzi": "我可以进来吗？", "pinyin": "wǒ kěyǐ jìnlái ma", "meaning_ar": "أقدر أدخل؟"}},
      {"id": "v3_w_0114", "hanzi": "吗", "pinyin": "ma", "meaning_ar": "أداة سؤال نعم/لا", "audio": "audio/hsk30/吗.wav", "example": {"hanzi": "你好吗？", "pinyin": "nǐ hǎo ma", "meaning_ar": "إزيك؟"}},
      {"id": "v3_w_0123", "hanzi": "没有", "pinyin": "méiyǒu", "meaning_ar": "معندوش / مفيش", "audio": "audio/hsk30/没有.wav", "example": {"hanzi": "我没有钱。", "pinyin": "wǒ méiyǒu qián", "meaning_ar": "معنديش فلوس"}},
      {"id": "v3_w_0144", "hanzi": "呢", "pinyin": "ne", "meaning_ar": "أداة سؤال (وانت؟)", "audio": "audio/hsk30/呢.wav", "example": {"hanzi": "你呢？", "pinyin": "nǐ ne", "meaning_ar": "وانت؟"}},
      {"id": "v3_w_0145", "hanzi": "能", "pinyin": "néng", "meaning_ar": "يقدر", "audio": "audio/hsk30/能.wav", "example": {"hanzi": "我能去。", "pinyin": "wǒ néng qù", "meaning_ar": "أنا أقدر أروح"}},
      {"id": "v3_w_0181", "hanzi": "什么", "pinyin": "shénme", "meaning_ar": "إيه", "audio": "audio/hsk30/什么.wav", "example": {"hanzi": "这是什么？", "pinyin": "zhè shì shénme", "meaning_ar": "ده إيه؟"}},
      {"id": "v3_w_0193", "hanzi": "谁", "pinyin": "shéi", "meaning_ar": "مين", "audio": "audio/hsk30/谁.wav", "example": {"hanzi": "他是谁？", "pinyin": "tā shì shéi", "meaning_ar": "هو مين؟"}},
      {"id": "v3_w_0263", "hanzi": "有", "pinyin": "yǒu", "meaning_ar": "عنده / فيه", "audio": "audio/hsk30/有.wav", "example": {"hanzi": "我有一只猫。", "pinyin": "wǒ yǒu yì zhī māo", "meaning_ar": "عندي قطة."}},
      {"id": "v3_w_0276", "hanzi": "怎么", "pinyin": "zěnme", "meaning_ar": "إزاي", "audio": "audio/hsk30/怎么.wav", "example": {"hanzi": "怎么去？", "pinyin": "zěnme qù", "meaning_ar": "نروح إزاي؟"}},
      {"id": "v3_w_0277", "hanzi": "怎么样", "pinyin": "zěnmeyàng", "meaning_ar": "عامل إيه / رأيك إيه", "audio": "audio/hsk30/怎么样.wav", "example": {"hanzi": "这个怎么样？", "pinyin": "zhège zěnmeyàng", "meaning_ar": "رأيك إيه في ده؟"}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_181", "question_ar": "إيه معنى 吧؟", "vocabId": "v3_w_0003", "options": ["مين", "مسموح / ممكن", "معندوش / مفيش", "أداة اقتراح في آخر الجملة (زي \"يلا\")"], "correctIndex": 3},
      {"id": "v3_q_182", "question_ar": "إيه معنى 没有؟", "vocabId": "v3_w_0123", "options": ["معندوش / مفيش", "عنده / فيه", "مين", "يعرف يعمل"], "correctIndex": 0},
      {"id": "v3_q_183", "question_ar": "إيه معنى 谁؟", "vocabId": "v3_w_0193", "options": ["أداة سؤال نعم/لا", "مين", "مسموح / ممكن", "عامل إيه / رأيك إيه"], "correctIndex": 1}
    ],
    cultureCard: null
  },
  {
    id: 19,
    level: "HSK30_1",
    title: "الوصف والمشاعر",
    title_cn: "形容",
    icon: "😊",
    words: [
      {"id": "v3_w_0024", "hanzi": "大", "pinyin": "dà", "meaning_ar": "كبير", "audio": "audio/hsk30/大.wav", "example": {"hanzi": "大房子。", "pinyin": "dà fángzi", "meaning_ar": "بيت كبير"}},
      {"id": "v3_w_0046", "hanzi": "多", "pinyin": "duō", "meaning_ar": "كتير", "audio": "audio/hsk30/多.wav", "example": {"hanzi": "很多人。", "pinyin": "hěn duō rén", "meaning_ar": "ناس كتير"}},
      {"id": "v3_w_0053", "hanzi": "非常", "pinyin": "fēicháng", "meaning_ar": "جدًا / قوي", "audio": "audio/hsk30/非常.wav", "example": {"hanzi": "今天非常冷。", "pinyin": "jīntiān fēicháng lěng", "meaning_ar": "النهارده برد جدًا."}},
      {"id": "v3_w_0057", "hanzi": "高兴", "pinyin": "gāoxìng", "meaning_ar": "سعيد", "audio": "audio/hsk30/高兴.wav", "example": {"hanzi": "我很高兴。", "pinyin": "wǒ hěn gāoxìng", "meaning_ar": "أنا مبسوط جدًا"}},
      {"id": "v3_w_0072", "hanzi": "好", "pinyin": "hǎo", "meaning_ar": "كويس", "audio": "audio/hsk30/好.wav", "example": {"hanzi": "很好吃。", "pinyin": "hěn hǎochī", "meaning_ar": "طعمه حلو جدًا"}},
      {"id": "v3_w_0074", "hanzi": "好看", "pinyin": "hǎokàn", "meaning_ar": "حلو (شكلًا)", "audio": "audio/hsk30/好看.wav", "example": {"hanzi": "这件衣服很好看。", "pinyin": "zhè jiàn yīfu hěn hǎokàn", "meaning_ar": "الهدوم دي شكلها حلو."}},
      {"id": "v3_w_0075", "hanzi": "好听", "pinyin": "hǎotīng", "meaning_ar": "حلو (صوتًا)", "audio": "audio/hsk30/好听.wav", "example": {"hanzi": "这个歌很好听。", "pinyin": "zhège gē hěn hǎotīng", "meaning_ar": "الأغنية دي حلوة قوي."}},
      {"id": "v3_w_0076", "hanzi": "好玩儿", "pinyin": "hǎowánr", "meaning_ar": "ممتع / مسلّي", "audio": "audio/hsk30/好玩儿.wav", "example": {"hanzi": "这里很好玩儿。", "pinyin": "zhèlǐ hěn hǎowánr", "meaning_ar": "المكان هنا ممتع."}},
      {"id": "v3_w_0079", "hanzi": "很", "pinyin": "hěn", "meaning_ar": "جدًا", "audio": "audio/hsk30/很.wav", "example": {"hanzi": "很好。", "pinyin": "hěn hǎo", "meaning_ar": "كويس جدًا"}},
      {"id": "v3_w_0109", "hanzi": "冷", "pinyin": "lěng", "meaning_ar": "برد", "audio": "audio/hsk30/冷.wav", "example": {"hanzi": "今天很冷。", "pinyin": "jīntiān hěn lěng", "meaning_ar": "النهاردة برد جدًا"}},
      {"id": "v3_w_0118", "hanzi": "忙", "pinyin": "máng", "meaning_ar": "مشغول", "audio": "audio/hsk30/忙.wav", "example": {"hanzi": "我今天很忙。", "pinyin": "wǒ jīntiān hěn máng", "meaning_ar": "أنا النهارده مشغول قوي."}},
      {"id": "v3_w_0158", "hanzi": "漂亮", "pinyin": "piàoliang", "meaning_ar": "جميل", "audio": "audio/hsk30/漂亮.wav", "example": {"hanzi": "很漂亮。", "pinyin": "hěn piàoliang", "meaning_ar": "جميل جدًا"}},
      {"id": "v3_w_0169", "hanzi": "热", "pinyin": "rè", "meaning_ar": "حر", "audio": "audio/hsk30/热.wav", "example": {"hanzi": "夏天很热。", "pinyin": "xiàtiān hěn rè", "meaning_ar": "الصيف بيبقى حر جدًا"}},
      {"id": "v3_w_0180", "hanzi": "少", "pinyin": "shǎo", "meaning_ar": "قليل", "audio": "audio/hsk30/少.wav", "example": {"hanzi": "很少。", "pinyin": "hěn shǎo", "meaning_ar": "قليل جدًا"}},
      {"id": "v3_w_0206", "hanzi": "太", "pinyin": "tài", "meaning_ar": "جدًا (زيادة)", "audio": "audio/hsk30/太.wav", "example": {"hanzi": "太好了。", "pinyin": "tài hǎo le", "meaning_ar": "تمام أوي!"}},
      {"id": "v3_w_0234", "hanzi": "小", "pinyin": "xiǎo", "meaning_ar": "صغير", "audio": "audio/hsk30/小.wav", "example": {"hanzi": "小狗。", "pinyin": "xiǎo gǒu", "meaning_ar": "كلب صغير"}},
      {"id": "v3_w_0242", "hanzi": "新", "pinyin": "xīn", "meaning_ar": "جديد", "audio": "audio/hsk30/新.wav", "example": {"hanzi": "这是我的新手机。", "pinyin": "zhè shì wǒ de xīn shǒujī", "meaning_ar": "ده موبايلي الجديد."}},
      {"id": "v3_w_0285", "hanzi": "真", "pinyin": "zhēn", "meaning_ar": "فعلاً / بجد", "audio": "audio/hsk30/真.wav", "example": {"hanzi": "这个真好吃。", "pinyin": "zhège zhēn hǎochī", "meaning_ar": "ده حلو بجد."}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_191", "question_ar": "إيه معنى 大؟", "vocabId": "v3_w_0024", "options": ["كبير", "حلو (شكلًا)", "كويس", "مشغول"], "correctIndex": 0},
      {"id": "v3_q_192", "question_ar": "إيه معنى 好听؟", "vocabId": "v3_w_0075", "options": ["كتير", "حلو (صوتًا)", "كويس", "جميل"], "correctIndex": 1},
      {"id": "v3_q_193", "question_ar": "إيه معنى 热؟", "vocabId": "v3_w_0169", "options": ["حلو (صوتًا)", "جديد", "حر", "مشغول"], "correctIndex": 2}
    ],
    cultureCard: null
  },
  {
    id: 20,
    level: "HSK30_1",
    title: "الطقس والصحة والهدوم",
    title_cn: "天气",
    icon: "🌧️",
    words: [
      {"id": "v3_w_0012", "hanzi": "病", "pinyin": "bìng", "meaning_ar": "مرض / يمرض", "audio": "audio/hsk30/病.wav", "example": {"hanzi": "他病了。", "pinyin": "tā bìng le", "meaning_ar": "هو تعب (مرض)."}},
      {"id": "v3_w_0023", "hanzi": "穿", "pinyin": "chuān", "meaning_ar": "يلبس", "audio": "audio/hsk30/穿.wav", "example": {"hanzi": "我穿新衣服。", "pinyin": "wǒ chuān xīn yīfu", "meaning_ar": "أنا لابس هدوم جديدة."}},
      {"id": "v3_w_0064", "hanzi": "狗", "pinyin": "gǒu", "meaning_ar": "كلب", "audio": "audio/hsk30/狗.wav", "example": {"hanzi": "那是我的狗。", "pinyin": "nà shì wǒ de gǒu", "meaning_ar": "ده كلبي"}},
      {"id": "v3_w_0088", "hanzi": "件", "pinyin": "jiàn", "meaning_ar": "(وحدة عدّ للهدوم)", "audio": "audio/hsk30/件.wav", "example": {"hanzi": "我买了一件衣服。", "pinyin": "wǒ mǎi le yí jiàn yīfu", "meaning_ar": "اشتريت قطعة هدوم."}},
      {"id": "v3_w_0100", "hanzi": "看病", "pinyin": "kànbìng", "meaning_ar": "يكشف عند الدكتور", "audio": "audio/hsk30/看病.wav", "example": {"hanzi": "我明天去看病。", "pinyin": "wǒ míngtiān qù kànbìng", "meaning_ar": "هروح للدكتور بكرة."}},
      {"id": "v3_w_0119", "hanzi": "猫", "pinyin": "māo", "meaning_ar": "قطة", "audio": "audio/hsk30/猫.wav", "example": {"hanzi": "我有一只猫。", "pinyin": "wǒ yǒu yì zhī māo", "meaning_ar": "عندي قطة"}},
      {"id": "v3_w_0182", "hanzi": "生病", "pinyin": "shēngbìng", "meaning_ar": "يمرض", "audio": "audio/hsk30/生病.wav", "example": {"hanzi": "我生病了。", "pinyin": "wǒ shēngbìng le", "meaning_ar": "أنا اتمرضت."}},
      {"id": "v3_w_0208", "hanzi": "天气", "pinyin": "tiānqì", "meaning_ar": "الطقس", "audio": "audio/hsk30/天气.wav", "example": {"hanzi": "今天天气很好。", "pinyin": "jīntiān tiānqì hěn hǎo", "meaning_ar": "النهاردة الطقس حلو"}},
      {"id": "v3_w_0230", "hanzi": "下雨", "pinyin": "xiàyǔ", "meaning_ar": "بتنزل مطر", "audio": "audio/hsk30/下雨.wav", "example": {"hanzi": "外面下雨了。", "pinyin": "wàimiàn xiàyǔ le", "meaning_ar": "بره بتمطر"}},
      {"id": "v3_w_0248", "hanzi": "雪", "pinyin": "xuě", "meaning_ar": "تلج", "audio": "audio/hsk30/雪.wav", "example": {"hanzi": "今天下雪了。", "pinyin": "jīntiān xià xuě le", "meaning_ar": "النهارده نزل تلج."}},
      {"id": "v3_w_0257", "hanzi": "衣服", "pinyin": "yīfu", "meaning_ar": "هدوم", "audio": "audio/hsk30/衣服.wav", "example": {"hanzi": "买衣服。", "pinyin": "mǎi yīfu", "meaning_ar": "يشتري هدوم"}},
      {"id": "v3_w_0267", "hanzi": "雨", "pinyin": "yǔ", "meaning_ar": "مطر", "audio": "audio/hsk30/雨.wav", "example": {"hanzi": "雨很大。", "pinyin": "yǔ hěn dà", "meaning_ar": "المطر جامد."}},
      {"id": "v3_w_0287", "hanzi": "只", "pinyin": "zhī", "meaning_ar": "(عدّ للحيوانات)", "audio": "audio/hsk30/只.wav", "example": {"hanzi": "我有一只狗。", "pinyin": "wǒ yǒu yì zhī gǒu", "meaning_ar": "عندي كلب."}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_201", "question_ar": "إيه معنى 病؟", "vocabId": "v3_w_0012", "options": ["هدوم", "مرض / يمرض", "مطر", "يمرض"], "correctIndex": 1},
      {"id": "v3_q_202", "question_ar": "إيه معنى 看病؟", "vocabId": "v3_w_0100", "options": ["(وحدة عدّ للهدوم)", "تلج", "يكشف عند الدكتور", "(عدّ للحيوانات)"], "correctIndex": 2},
      {"id": "v3_q_203", "question_ar": "إيه معنى 下雨؟", "vocabId": "v3_w_0230", "options": ["(عدّ للحيوانات)", "مرض / يمرض", "قطة", "بتنزل مطر"], "correctIndex": 3}
    ],
    cultureCard: null
  },
  {
    id: 21,
    level: "HSK30_1",
    title: "أدوات الربط والنحو",
    title_cn: "语法",
    icon: "🧩",
    words: [
      {"id": "v3_w_0013", "hanzi": "不", "pinyin": "bù", "meaning_ar": "مش / لا (نفي)", "audio": "audio/hsk30/不.wav", "example": {"hanzi": "我不喝茶。", "pinyin": "wǒ bù hē chá", "meaning_ar": "أنا مبشربش شاي."}},
      {"id": "v3_w_0030", "hanzi": "的", "pinyin": "de", "meaning_ar": "أداة ملكية (بتاع)", "audio": "audio/hsk30/的.wav", "example": {"hanzi": "我的书。", "pinyin": "wǒ de shū", "meaning_ar": "كتابي"}},
      {"id": "v3_w_0041", "hanzi": "都", "pinyin": "dōu", "meaning_ar": "كله / الكل", "audio": "audio/hsk30/都.wav", "example": {"hanzi": "我们都是学生。", "pinyin": "wǒmen dōu shì xuésheng", "meaning_ar": "كلنا طلاب"}},
      {"id": "v3_w_0044", "hanzi": "对", "pinyin": "duì", "meaning_ar": "صح / صحيح", "audio": "audio/hsk30/对.wav", "example": {"hanzi": "对，我是学生。", "pinyin": "duì, wǒ shì xuésheng", "meaning_ar": "أيوه، أنا طالب."}},
      {"id": "v3_w_0067", "hanzi": "还", "pinyin": "hái", "meaning_ar": "لسه / برضه", "audio": "audio/hsk30/还.wav", "example": {"hanzi": "我还没吃饭。", "pinyin": "wǒ hái méi chīfàn", "meaning_ar": "أنا لسه ماكلتش."}},
      {"id": "v3_w_0077", "hanzi": "和", "pinyin": "hé", "meaning_ar": "و", "audio": "audio/hsk30/和.wav", "example": {"hanzi": "我和你。", "pinyin": "wǒ hé nǐ", "meaning_ar": "أنا وإنت"}},
      {"id": "v3_w_0108", "hanzi": "了", "pinyin": "le", "meaning_ar": "أداة تدل على اكتمال الفعل", "audio": "audio/hsk30/了.wav", "example": {"hanzi": "我吃了。", "pinyin": "wǒ chī le", "meaning_ar": "أنا كلت خلاص"}},
      {"id": "v3_w_0253", "hanzi": "也", "pinyin": "yě", "meaning_ar": "كمان / برضه", "audio": "audio/hsk30/也.wav", "example": {"hanzi": "我也想去。", "pinyin": "wǒ yě xiǎng qù", "meaning_ar": "أنا كمان عايز أروح."}},
      {"id": "v3_w_0259", "hanzi": "一下", "pinyin": "yíxià", "meaning_ar": "شوية / مرة (تلطيف الفعل)", "audio": "audio/hsk30/一下.wav", "example": {"hanzi": "你看一下。", "pinyin": "nǐ kàn yíxià", "meaning_ar": "بص شوية."}},
      {"id": "v3_w_0270", "hanzi": "再", "pinyin": "zài", "meaning_ar": "تاني (في المستقبل)", "audio": "audio/hsk30/再.wav", "example": {"hanzi": "我们再见。", "pinyin": "wǒmen zàijiàn", "meaning_ar": "هنشوف بعض تاني."}},
      {"id": "v3_w_0286", "hanzi": "正在", "pinyin": "zhèngzài", "meaning_ar": "بـ (بيعمل دلوقتي)", "audio": "audio/hsk30/正在.wav", "example": {"hanzi": "我正在吃饭。", "pinyin": "wǒ zhèngzài chīfàn", "meaning_ar": "أنا باكل دلوقتي."}}
    ],
    grammar: null,
    practiceSentences: [],
    quiz: [
      {"id": "v3_q_211", "question_ar": "إيه معنى 不؟", "vocabId": "v3_w_0013", "options": ["صح / صحيح", "و", "مش / لا (نفي)", "كمان / برضه"], "correctIndex": 2},
      {"id": "v3_q_212", "question_ar": "إيه معنى 对؟", "vocabId": "v3_w_0044", "options": ["و", "أداة ملكية (بتاع)", "بـ (بيعمل دلوقتي)", "صح / صحيح"], "correctIndex": 3},
      {"id": "v3_q_213", "question_ar": "إيه معنى 也؟", "vocabId": "v3_w_0253", "options": ["كمان / برضه", "تاني (في المستقبل)", "شوية / مرة (تلطيف الفعل)", "صح / صحيح"], "correctIndex": 0}
    ],
    cultureCard: null
  }
];
