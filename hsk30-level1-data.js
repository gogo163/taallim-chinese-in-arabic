// HSK 3.0 - المستوى الأول (300 كلمة، 21 درس)
// IDs بتبدأ بـ v3_ عشان ما تتخلطش مع المنهج القديم. الصوت: audio/hsk30/<الكلمة>.wav
// grammar مضافة ومكتملة. practiceSentences / cultureCard فاضية لسه.

const HSK30_LEVEL1_LESSONS = [
  {
    "id": 1,
    "level": "HSK30_1",
    "title": "التحيات والأدب",
    "title_cn": "问候",
    "icon": "🙋",
    "words": [
      {
        "id": "v3_w_0014",
        "hanzi": "不客气",
        "pinyin": "bú kèqi",
        "meaning_ar": "لا شكر على واجب / عفوًا",
        "audio": "audio/hsk30/不客气.wav",
        "example": {
          "hanzi": "不客气！",
          "pinyin": "bú kèqi",
          "meaning_ar": "عفوًا!"
        }
      },
      {
        "id": "v3_w_0045",
        "hanzi": "对不起",
        "pinyin": "duìbuqǐ",
        "meaning_ar": "آسف / عذرًا",
        "audio": "audio/hsk30/对不起.wav",
        "example": {
          "hanzi": "对不起！",
          "pinyin": "duìbuqǐ",
          "meaning_ar": "آسف!"
        }
      },
      {
        "id": "v3_w_0089",
        "hanzi": "见",
        "pinyin": "jiàn",
        "meaning_ar": "يلتقي / يرى",
        "audio": "audio/hsk30/见.wav",
        "example": {
          "hanzi": "明天见！",
          "pinyin": "míngtiān jiàn",
          "meaning_ar": "أراك غدًا!"
        }
      },
      {
        "id": "v3_w_0120",
        "hanzi": "没关系",
        "pinyin": "méi guānxi",
        "meaning_ar": "لا بأس / لا مشكلة",
        "audio": "audio/hsk30/没关系.wav",
        "example": {
          "hanzi": "没关系！",
          "pinyin": "méi guānxi",
          "meaning_ar": "لا بأس!"
        }
      },
      {
        "id": "v3_w_0122",
        "hanzi": "没事",
        "pinyin": "méishì",
        "meaning_ar": "لا شيء / لا بأس",
        "audio": "audio/hsk30/没事.wav",
        "example": {
          "hanzi": "没事，我很好。",
          "pinyin": "méishì, wǒ hěn hǎo",
          "meaning_ar": "لا شيء، أنا بخير."
        }
      },
      {
        "id": "v3_w_0147",
        "hanzi": "你好",
        "pinyin": "nǐ hǎo",
        "meaning_ar": "مرحبًا",
        "audio": "audio/hsk30/你好.wav",
        "example": {
          "hanzi": "你好！",
          "pinyin": "nǐ hǎo",
          "meaning_ar": "مرحبًا!"
        }
      },
      {
        "id": "v3_w_0150",
        "hanzi": "您",
        "pinyin": "nín",
        "meaning_ar": "حضرتك (للاحترام)",
        "audio": "audio/hsk30/您.wav",
        "example": {
          "hanzi": "您好！",
          "pinyin": "nín hǎo",
          "meaning_ar": "أهلًا بحضرتك!"
        }
      },
      {
        "id": "v3_w_0165",
        "hanzi": "请",
        "pinyin": "qǐng",
        "meaning_ar": "تفضّل / من فضلك",
        "audio": "audio/hsk30/请.wav",
        "example": {
          "hanzi": "请坐。",
          "pinyin": "qǐng zuò",
          "meaning_ar": "تفضّل بالجلوس."
        }
      },
      {
        "id": "v3_w_0166",
        "hanzi": "请问",
        "pinyin": "qǐngwèn",
        "meaning_ar": "لو سمحت (قبل السؤال)",
        "audio": "audio/hsk30/请问.wav",
        "example": {
          "hanzi": "请问，你叫什么名字？",
          "pinyin": "qǐngwèn, nǐ jiào shénme míngzi",
          "meaning_ar": "لو سمحت، ما اسمك؟"
        }
      },
      {
        "id": "v3_w_0218",
        "hanzi": "喂",
        "pinyin": "wéi",
        "meaning_ar": "ألو (في الهاتف) — وبقراءة wèi: يُطعم",
        "audio": "audio/hsk30/喂.wav",
        "example": {
          "hanzi": "喂，你好。",
          "pinyin": "wéi, nǐ hǎo",
          "meaning_ar": "ألو، مرحبًا."
        }
      },
      {
        "id": "v3_w_0241",
        "hanzi": "谢谢",
        "pinyin": "xièxie",
        "meaning_ar": "شكرًا",
        "audio": "audio/hsk30/谢谢.wav",
        "example": {
          "hanzi": "谢谢你。",
          "pinyin": "xièxie nǐ",
          "meaning_ar": "شكرًا لك."
        }
      },
      {
        "id": "v3_w_0272",
        "hanzi": "再见",
        "pinyin": "zàijiàn",
        "meaning_ar": "إلى اللقاء",
        "audio": "audio/hsk30/再见.wav",
        "example": {
          "hanzi": "再见，明天见。",
          "pinyin": "zàijiàn, míngtiān jiàn",
          "meaning_ar": "إلى اللقاء، أراك غدًا."
        }
      }
    ],
    "grammar": {
      "title_ar": "请 و 吧 للطلب والاقتراح",
      "pattern": "请 + فعل  /  جملة + 吧",
      "explanation_ar": "请 قبل الفعل = من فضلك/تفضل. 吧 في آخر الجملة = اقتراح مهذب (هيا / خلينا).",
      "examples": [
        {
          "hanzi": "请问。",
          "pinyin": "qǐng wèn",
          "meaning_ar": "لو سمحت، أريد أن أسأل."
        },
        {
          "hanzi": "请坐。",
          "pinyin": "qǐng zuò",
          "meaning_ar": "تفضل بالجلوس."
        },
        {
          "hanzi": "我们去吧。",
          "pinyin": "wǒmen qù ba",
          "meaning_ar": "هيا نذهب."
        },
        {
          "hanzi": "吃饭吧。",
          "pinyin": "chīfàn ba",
          "meaning_ar": "هيا نأكل."
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_011",
        "question_ar": "ما معنى 不客气؟",
        "vocabId": "v3_w_0014",
        "options": [
          "يلتقي / يرى",
          "حضرتك (للاحترام)",
          "لا شكر على واجب / عفوًا",
          "تفضّل / من فضلك"
        ],
        "correctIndex": 2
      },
      {
        "id": "v3_q_012",
        "question_ar": "ما معنى 没事؟",
        "vocabId": "v3_w_0122",
        "options": [
          "حضرتك (للاحترام)",
          "مرحبًا",
          "يلتقي / يرى",
          "لا شيء / لا بأس"
        ],
        "correctIndex": 3
      },
      {
        "id": "v3_q_013",
        "question_ar": "ما معنى 请问؟",
        "vocabId": "v3_w_0166",
        "options": [
          "لو سمحت (قبل السؤال)",
          "إلى اللقاء",
          "تفضّل / من فضلك",
          "مرحبًا"
        ],
        "correctIndex": 0
      }
    ],
    "cultureCard": null
  },
  {
    "id": 2,
    "level": "HSK30_1",
    "title": "الضمائر والتعارف",
    "title_cn": "你我他",
    "icon": "👋",
    "words": [
      {
        "id": "v3_w_0026",
        "hanzi": "大家",
        "pinyin": "dàjiā",
        "meaning_ar": "الجميع",
        "audio": "audio/hsk30/大家.wav",
        "example": {
          "hanzi": "大家好！",
          "pinyin": "dàjiā hǎo",
          "meaning_ar": "مرحبًا بالجميع!"
        }
      },
      {
        "id": "v3_w_0090",
        "hanzi": "叫",
        "pinyin": "jiào",
        "meaning_ar": "يُسمّى / اسمه",
        "audio": "audio/hsk30/叫.wav",
        "example": {
          "hanzi": "我叫Gehad。",
          "pinyin": "wǒ jiào Gehad",
          "meaning_ar": "اسمي Gehad."
        }
      },
      {
        "id": "v3_w_0124",
        "hanzi": "们",
        "pinyin": "men",
        "meaning_ar": "(علامة جمع للأشخاص)",
        "audio": "audio/hsk30/们.wav",
        "example": {
          "hanzi": "学生们都在这儿。",
          "pinyin": "xuéshengmen dōu zài zhèr",
          "meaning_ar": "الطلاب جميعًا هنا."
        }
      },
      {
        "id": "v3_w_0130",
        "hanzi": "名字",
        "pinyin": "míngzi",
        "meaning_ar": "اسم",
        "audio": "audio/hsk30/名字.wav",
        "example": {
          "hanzi": "你叫什么名字？",
          "pinyin": "nǐ jiào shénme míngzi",
          "meaning_ar": "ما اسمك؟"
        }
      },
      {
        "id": "v3_w_0146",
        "hanzi": "你",
        "pinyin": "nǐ",
        "meaning_ar": "أنت",
        "audio": "audio/hsk30/你.wav",
        "example": {
          "hanzi": "你好。",
          "pinyin": "nǐ hǎo",
          "meaning_ar": "مرحبًا."
        }
      },
      {
        "id": "v3_w_0148",
        "hanzi": "你们",
        "pinyin": "nǐmen",
        "meaning_ar": "أنتم",
        "audio": "audio/hsk30/你们.wav",
        "example": {
          "hanzi": "你们好。",
          "pinyin": "nǐmen hǎo",
          "meaning_ar": "مرحبًا بكم."
        }
      },
      {
        "id": "v3_w_0171",
        "hanzi": "认识",
        "pinyin": "rènshi",
        "meaning_ar": "يتعرّف على",
        "audio": "audio/hsk30/认识.wav",
        "example": {
          "hanzi": "很高兴认识你。",
          "pinyin": "hěn gāoxìng rènshi nǐ",
          "meaning_ar": "سعدتُ بمعرفتك."
        }
      },
      {
        "id": "v3_w_0185",
        "hanzi": "是",
        "pinyin": "shì",
        "meaning_ar": "يكون (فعل الكينونة)",
        "audio": "audio/hsk30/是.wav",
        "example": {
          "hanzi": "我是埃及人。",
          "pinyin": "wǒ shì Āijí rén",
          "meaning_ar": "أنا مصري."
        }
      },
      {
        "id": "v3_w_0200",
        "hanzi": "他",
        "pinyin": "tā",
        "meaning_ar": "هو",
        "audio": "audio/hsk30/他.wav",
        "example": {
          "hanzi": "他是老师。",
          "pinyin": "tā shì lǎoshī",
          "meaning_ar": "هو معلّم."
        }
      },
      {
        "id": "v3_w_0201",
        "hanzi": "她",
        "pinyin": "tā",
        "meaning_ar": "هي",
        "audio": "audio/hsk30/她.wav",
        "example": {
          "hanzi": "她是老师。",
          "pinyin": "tā shì lǎoshī",
          "meaning_ar": "هي معلّمة."
        }
      },
      {
        "id": "v3_w_0202",
        "hanzi": "它",
        "pinyin": "tā",
        "meaning_ar": "هو / هي (لغير العاقل)",
        "audio": "audio/hsk30/它.wav",
        "example": {
          "hanzi": "它是一只猫。",
          "pinyin": "tā shì yì zhī māo",
          "meaning_ar": "إنها قطة."
        }
      },
      {
        "id": "v3_w_0203",
        "hanzi": "他们",
        "pinyin": "tāmen",
        "meaning_ar": "هم",
        "audio": "audio/hsk30/他们.wav",
        "example": {
          "hanzi": "他们是学生。",
          "pinyin": "tāmen shì xuésheng",
          "meaning_ar": "هم طلاب."
        }
      },
      {
        "id": "v3_w_0204",
        "hanzi": "她们",
        "pinyin": "tāmen",
        "meaning_ar": "هنّ",
        "audio": "audio/hsk30/她们.wav",
        "example": {
          "hanzi": "她们是我的同学。",
          "pinyin": "tāmen shì wǒ de tóngxué",
          "meaning_ar": "هنّ زميلاتي."
        }
      },
      {
        "id": "v3_w_0205",
        "hanzi": "它们",
        "pinyin": "tāmen",
        "meaning_ar": "هي (لغير العاقل)",
        "audio": "audio/hsk30/它们.wav",
        "example": {
          "hanzi": "它们很小。",
          "pinyin": "tāmen hěn xiǎo",
          "meaning_ar": "إنها صغيرة جدًا."
        }
      },
      {
        "id": "v3_w_0221",
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning_ar": "أنا",
        "audio": "audio/hsk30/我.wav",
        "example": {
          "hanzi": "我是学生。",
          "pinyin": "wǒ shì xuésheng",
          "meaning_ar": "أنا طالب."
        }
      },
      {
        "id": "v3_w_0222",
        "hanzi": "我们",
        "pinyin": "wǒmen",
        "meaning_ar": "نحن",
        "audio": "audio/hsk30/我们.wav",
        "example": {
          "hanzi": "我们是朋友。",
          "pinyin": "wǒmen shì péngyou",
          "meaning_ar": "نحن أصدقاء."
        }
      }
    ],
    "grammar": {
      "title_ar": "جملة التعريف بـ 是 و 有 + 有 للوجود",
      "pattern": "فاعل + 是 + اسم  /  فاعل + 有 + اسم  /  مكان + 有 + اسم",
      "explanation_ar": "是 تربط اسمين مثل «هو/يكون»، ونفيها 不是. 有 تعني «يوجد / لديه»، ونفيها دائمًا 没有 (مش 不有). وتأتي 有 أيضًا للوجود في مكان.",
      "examples": [
        {
          "hanzi": "我是学生。",
          "pinyin": "wǒ shì xuéshēng",
          "meaning_ar": "أنا طالب."
        },
        {
          "hanzi": "他不是老师。",
          "pinyin": "tā bú shì lǎoshī",
          "meaning_ar": "هو ليس معلمًا."
        },
        {
          "hanzi": "我有一个朋友。",
          "pinyin": "wǒ yǒu yí ge péngyou",
          "meaning_ar": "لديّ صديق."
        },
        {
          "hanzi": "我没有钱。",
          "pinyin": "wǒ méiyǒu qián",
          "meaning_ar": "ليس لديّ مال."
        },
        {
          "hanzi": "桌子上有一本书。",
          "pinyin": "zhuōzi shàng yǒu yì běn shū",
          "meaning_ar": "يوجد كتاب على الطاولة."
        },
        {
          "hanzi": "这里没有人。",
          "pinyin": "zhèlǐ méiyǒu rén",
          "meaning_ar": "لا يوجد أحد هنا."
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_021",
        "question_ar": "ما معنى 大家؟",
        "vocabId": "v3_w_0026",
        "options": [
          "يكون (فعل الكينونة)",
          "يُسمّى / اسمه",
          "أنت",
          "الجميع"
        ],
        "correctIndex": 3
      },
      {
        "id": "v3_q_022",
        "question_ar": "ما معنى 你们؟",
        "vocabId": "v3_w_0148",
        "options": [
          "أنتم",
          "هو / هي (لغير العاقل)",
          "هي (لغير العاقل)",
          "نحن"
        ],
        "correctIndex": 0
      },
      {
        "id": "v3_q_023",
        "question_ar": "ما معنى 它؟",
        "vocabId": "v3_w_0202",
        "options": [
          "يتعرّف على",
          "هو / هي (لغير العاقل)",
          "(علامة جمع للأشخاص)",
          "هي (لغير العاقل)"
        ],
        "correctIndex": 1
      },
      {
        "id": "v3_q_221",
        "question_ar": "ما نفي 有؟",
        "vocabId": null,
        "options": [
          "不有",
          "没有",
          "不是",
          "不要"
        ],
        "correctIndex": 1
      },
      {
        "id": "v3_q_222",
        "question_ar": "ما معنى: 桌子上有一本书؟",
        "vocabId": null,
        "options": [
          "الكتاب على الطاولة",
          "يوجد كتاب على الطاولة",
          "أريد كتابًا",
          "الكتاب كبير"
        ],
        "correctIndex": 1
      },
      {
        "id": "v3_q_223",
        "question_ar": "أي جملة صحيحة؟",
        "vocabId": null,
        "options": [
          "我不有钱",
          "我没有钱",
          "我不是钱",
          "我不要钱"
        ],
        "correctIndex": 1
      }
    ],
    "cultureCard": null
  },
  {
    "id": 3,
    "level": "HSK30_1",
    "title": "الأرقام",
    "title_cn": "数字",
    "icon": "🔢",
    "words": [
      {
        "id": "v3_w_0002",
        "hanzi": "八",
        "pinyin": "bā",
        "meaning_ar": "ثمانية",
        "audio": "audio/hsk30/八.wav",
        "example": {
          "hanzi": "八点。",
          "pinyin": "bā diǎn",
          "meaning_ar": "الساعة الثامنة."
        }
      },
      {
        "id": "v3_w_0005",
        "hanzi": "百",
        "pinyin": "bǎi",
        "meaning_ar": "مئة",
        "audio": "audio/hsk30/百.wav",
        "example": {
          "hanzi": "我们学校有一百个学生。",
          "pinyin": "wǒmen xuéxiào yǒu yì bǎi gè xuésheng",
          "meaning_ar": "في مدرستنا مئة طالب."
        }
      },
      {
        "id": "v3_w_0048",
        "hanzi": "二",
        "pinyin": "èr",
        "meaning_ar": "اثنان",
        "audio": "audio/hsk30/二.wav",
        "example": {
          "hanzi": "二月。",
          "pinyin": "èr yuè",
          "meaning_ar": "شهر فبراير."
        }
      },
      {
        "id": "v3_w_0084",
        "hanzi": "几",
        "pinyin": "jǐ",
        "meaning_ar": "كم (للأعداد الصغيرة)",
        "audio": "audio/hsk30/几.wav",
        "example": {
          "hanzi": "几点了？",
          "pinyin": "jǐ diǎn le",
          "meaning_ar": "كم الساعة؟"
        }
      },
      {
        "id": "v3_w_0095",
        "hanzi": "九",
        "pinyin": "jiǔ",
        "meaning_ar": "تسعة",
        "audio": "audio/hsk30/九.wav",
        "example": {
          "hanzi": "九月。",
          "pinyin": "jiǔ yuè",
          "meaning_ar": "شهر سبتمبر."
        }
      },
      {
        "id": "v3_w_0111",
        "hanzi": "两",
        "pinyin": "liǎng",
        "meaning_ar": "اثنان (قبل وحدة العدّ) / ليانغ (وحدة وزن = 50 غرامًا)",
        "audio": "audio/hsk30/两.wav",
        "example": {
          "hanzi": "我有两个朋友。",
          "pinyin": "wǒ yǒu liǎng gè péngyou",
          "meaning_ar": "لديّ صديقان."
        }
      },
      {
        "id": "v3_w_0112",
        "hanzi": "零",
        "pinyin": "líng",
        "meaning_ar": "صفر",
        "audio": "audio/hsk30/零.wav",
        "example": {
          "hanzi": "零度。",
          "pinyin": "líng dù",
          "meaning_ar": "صفر درجة."
        }
      },
      {
        "id": "v3_w_0113",
        "hanzi": "六",
        "pinyin": "liù",
        "meaning_ar": "ستة",
        "audio": "audio/hsk30/六.wav",
        "example": {
          "hanzi": "六月。",
          "pinyin": "liù yuè",
          "meaning_ar": "شهر يونيو."
        }
      },
      {
        "id": "v3_w_0160",
        "hanzi": "七",
        "pinyin": "qī",
        "meaning_ar": "سبعة",
        "audio": "audio/hsk30/七.wav",
        "example": {
          "hanzi": "七天。",
          "pinyin": "qī tiān",
          "meaning_ar": "سبعة أيام."
        }
      },
      {
        "id": "v3_w_0163",
        "hanzi": "千",
        "pinyin": "qiān",
        "meaning_ar": "ألف",
        "audio": "audio/hsk30/千.wav",
        "example": {
          "hanzi": "这个一千块。",
          "pinyin": "zhège yì qiān kuài",
          "meaning_ar": "هذا بألف."
        }
      },
      {
        "id": "v3_w_0173",
        "hanzi": "三",
        "pinyin": "sān",
        "meaning_ar": "ثلاثة",
        "audio": "audio/hsk30/三.wav",
        "example": {
          "hanzi": "三个苹果。",
          "pinyin": "sān ge píngguǒ",
          "meaning_ar": "ثلاث تفاحات."
        }
      },
      {
        "id": "v3_w_0184",
        "hanzi": "十",
        "pinyin": "shí",
        "meaning_ar": "عشرة",
        "audio": "audio/hsk30/十.wav",
        "example": {
          "hanzi": "十个人。",
          "pinyin": "shí ge rén",
          "meaning_ar": "عشرة أشخاص."
        }
      },
      {
        "id": "v3_w_0198",
        "hanzi": "四",
        "pinyin": "sì",
        "meaning_ar": "أربعة",
        "audio": "audio/hsk30/四.wav",
        "example": {
          "hanzi": "四点。",
          "pinyin": "sì diǎn",
          "meaning_ar": "الساعة الرابعة."
        }
      },
      {
        "id": "v3_w_0223",
        "hanzi": "五",
        "pinyin": "wǔ",
        "meaning_ar": "خمسة",
        "audio": "audio/hsk30/五.wav",
        "example": {
          "hanzi": "五个学生。",
          "pinyin": "wǔ ge xuésheng",
          "meaning_ar": "خمسة طلاب."
        }
      },
      {
        "id": "v3_w_0254",
        "hanzi": "一",
        "pinyin": "yī",
        "meaning_ar": "واحد",
        "audio": "audio/hsk30/一.wav",
        "example": {
          "hanzi": "一个人。",
          "pinyin": "yí ge rén",
          "meaning_ar": "شخص واحد."
        }
      }
    ],
    "grammar": {
      "title_ar": "تركيب الأرقام",
      "pattern": "عشرات + 十 + آحاد",
      "explanation_ar": "二十三 تعني 23. ومع أداة العدّ نستخدم 两 بدل 二 للعدد اثنين.",
      "examples": [
        {
          "hanzi": "二十三",
          "pinyin": "èrshísān",
          "meaning_ar": "ثلاثة وعشرون"
        },
        {
          "hanzi": "两个人",
          "pinyin": "liǎng ge rén",
          "meaning_ar": "شخصان"
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_031",
        "question_ar": "ما معنى 八؟",
        "vocabId": "v3_w_0002",
        "options": [
          "ثمانية",
          "صفر",
          "ستة",
          "مئة"
        ],
        "correctIndex": 0
      },
      {
        "id": "v3_q_032",
        "question_ar": "ما معنى 两؟",
        "vocabId": "v3_w_0111",
        "options": [
          "ثمانية",
          "اثنان (قبل وحدة العدّ) / ليانغ (وحدة وزن = 50 غرامًا)",
          "مئة",
          "عشرة"
        ],
        "correctIndex": 1
      },
      {
        "id": "v3_q_033",
        "question_ar": "ما معنى 三؟",
        "vocabId": "v3_w_0173",
        "options": [
          "ألف",
          "كم (للأعداد الصغيرة)",
          "ثلاثة",
          "أربعة"
        ],
        "correctIndex": 2
      }
    ],
    "cultureCard": null
  },
  {
    "id": 4,
    "level": "HSK30_1",
    "title": "الكميات والمال",
    "title_cn": "数量",
    "icon": "💰",
    "words": [
      {
        "id": "v3_w_0007",
        "hanzi": "半",
        "pinyin": "bàn",
        "meaning_ar": "نصف",
        "audio": "audio/hsk30/半.wav",
        "example": {
          "hanzi": "现在三点半。",
          "pinyin": "xiànzài sān diǎn bàn",
          "meaning_ar": "الساعة الآن الثالثة والنصف."
        }
      },
      {
        "id": "v3_w_0031",
        "hanzi": "第",
        "pinyin": "dì",
        "meaning_ar": "(للترتيب) الـ...",
        "audio": "audio/hsk30/第.wav",
        "example": {
          "hanzi": "这是第一课。",
          "pinyin": "zhè shì dì yī kè",
          "meaning_ar": "هذا هو الدرس الأول."
        }
      },
      {
        "id": "v3_w_0034",
        "hanzi": "点",
        "pinyin": "diǎn",
        "meaning_ar": "الساعة (وقت)",
        "audio": "audio/hsk30/点.wav",
        "example": {
          "hanzi": "三点。",
          "pinyin": "sān diǎn",
          "meaning_ar": "الساعة الثالثة."
        }
      },
      {
        "id": "v3_w_0047",
        "hanzi": "多少",
        "pinyin": "duōshao",
        "meaning_ar": "كم (للأعداد الكبيرة)",
        "audio": "audio/hsk30/多少.wav",
        "example": {
          "hanzi": "多少钱？",
          "pinyin": "duōshao qián",
          "meaning_ar": "كم الثمن؟"
        }
      },
      {
        "id": "v3_w_0055",
        "hanzi": "分",
        "pinyin": "fēn",
        "meaning_ar": "دقيقة (من الساعة) / جزء",
        "audio": "audio/hsk30/分.wav",
        "example": {
          "hanzi": "现在三点十分。",
          "pinyin": "xiànzài sān diǎn shí fēn",
          "meaning_ar": "الساعة الآن الثالثة وعشر دقائق."
        }
      },
      {
        "id": "v3_w_0058",
        "hanzi": "个",
        "pinyin": "gè",
        "meaning_ar": "وحدة عدّ عامة",
        "audio": "audio/hsk30/个.wav",
        "example": {
          "hanzi": "一个朋友。",
          "pinyin": "yí ge péngyou",
          "meaning_ar": "صديق واحد."
        }
      },
      {
        "id": "v3_w_0105",
        "hanzi": "块",
        "pinyin": "kuài",
        "meaning_ar": "وحدة نقدية (يوان / جنيه)",
        "audio": "audio/hsk30/块.wav",
        "example": {
          "hanzi": "十块钱。",
          "pinyin": "shí kuài qián",
          "meaning_ar": "عشرة يوان."
        }
      },
      {
        "id": "v3_w_0164",
        "hanzi": "钱",
        "pinyin": "qián",
        "meaning_ar": "مال / نقود",
        "audio": "audio/hsk30/钱.wav",
        "example": {
          "hanzi": "多少钱？",
          "pinyin": "duōshao qián",
          "meaning_ar": "كم الثمن؟"
        }
      },
      {
        "id": "v3_w_0239",
        "hanzi": "些",
        "pinyin": "xiē",
        "meaning_ar": "بعض / قليل",
        "audio": "audio/hsk30/些.wav",
        "example": {
          "hanzi": "一些水果。",
          "pinyin": "yìxiē shuǐguǒ",
          "meaning_ar": "بعض الفاكهة."
        }
      },
      {
        "id": "v3_w_0255",
        "hanzi": "一半",
        "pinyin": "yíbàn",
        "meaning_ar": "النصف",
        "audio": "audio/hsk30/一半.wav",
        "example": {
          "hanzi": "我吃一半。",
          "pinyin": "wǒ chī yíbàn",
          "meaning_ar": "سآكل النصف."
        }
      },
      {
        "id": "v3_w_0256",
        "hanzi": "一点儿",
        "pinyin": "yìdiǎnr",
        "meaning_ar": "قليل",
        "audio": "audio/hsk30/一点儿.wav",
        "example": {
          "hanzi": "一点儿水。",
          "pinyin": "yìdiǎnr shuǐ",
          "meaning_ar": "قليل من الماء."
        }
      },
      {
        "id": "v3_w_0260",
        "hanzi": "一些",
        "pinyin": "yìxiē",
        "meaning_ar": "بعض",
        "audio": "audio/hsk30/一些.wav",
        "example": {
          "hanzi": "我买了一些水果。",
          "pinyin": "wǒ mǎi le yìxiē shuǐguǒ",
          "meaning_ar": "اشتريتُ بعض الفاكهة."
        }
      },
      {
        "id": "v3_w_0264",
        "hanzi": "有的",
        "pinyin": "yǒude",
        "meaning_ar": "بعض",
        "audio": "audio/hsk30/有的.wav",
        "example": {
          "hanzi": "有的人喝茶。",
          "pinyin": "yǒude rén hē chá",
          "meaning_ar": "بعض الناس يشربون الشاي."
        }
      },
      {
        "id": "v3_w_0265",
        "hanzi": "有点儿",
        "pinyin": "yǒudiǎnr",
        "meaning_ar": "قليلًا (للأمر السلبي)",
        "audio": "audio/hsk30/有点儿.wav",
        "example": {
          "hanzi": "今天有点儿冷。",
          "pinyin": "jīntiān yǒudiǎnr lěng",
          "meaning_ar": "الجو بارد قليلًا اليوم."
        }
      },
      {
        "id": "v3_w_0266",
        "hanzi": "有些",
        "pinyin": "yǒuxiē",
        "meaning_ar": "بعض / قليل",
        "audio": "audio/hsk30/有些.wav",
        "example": {
          "hanzi": "有些学生不喜欢读书。",
          "pinyin": "yǒuxiē xuésheng bù xǐhuan dúshū",
          "meaning_ar": "بعض الطلاب لا يحبّون الدراسة."
        }
      },
      {
        "id": "v3_w_0268",
        "hanzi": "元",
        "pinyin": "yuán",
        "meaning_ar": "يوان (عملة الصين)",
        "audio": "audio/hsk30/元.wav",
        "example": {
          "hanzi": "这个十元。",
          "pinyin": "zhège shí yuán",
          "meaning_ar": "هذا بعشرة يوان."
        }
      }
    ],
    "grammar": {
      "title_ar": "أدوات العدّ",
      "pattern": "عدد + أداة عدّ + اسم",
      "explanation_ar": "لا يأتي العدد قبل الاسم مباشرة، بل تتوسطهما أداة عدّ مثل 个. وللسؤال عن السعر: 多少钱؟",
      "examples": [
        {
          "hanzi": "三个人",
          "pinyin": "sān ge rén",
          "meaning_ar": "ثلاثة أشخاص"
        },
        {
          "hanzi": "这个多少钱？",
          "pinyin": "zhège duōshao qián",
          "meaning_ar": "بكم هذا؟"
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_041",
        "question_ar": "ما معنى 半؟",
        "vocabId": "v3_w_0007",
        "options": [
          "بعض",
          "نصف",
          "قليلًا (للأمر السلبي)",
          "كم (للأعداد الكبيرة)"
        ],
        "correctIndex": 1
      },
      {
        "id": "v3_q_042",
        "question_ar": "ما معنى 个؟",
        "vocabId": "v3_w_0058",
        "options": [
          "يوان (عملة الصين)",
          "قليل",
          "وحدة عدّ عامة",
          "كم (للأعداد الكبيرة)"
        ],
        "correctIndex": 2
      },
      {
        "id": "v3_q_043",
        "question_ar": "ما معنى 一点儿؟",
        "vocabId": "v3_w_0256",
        "options": [
          "النصف",
          "وحدة عدّ عامة",
          "بعض",
          "قليل"
        ],
        "correctIndex": 3
      }
    ],
    "cultureCard": null
  },
  {
    "id": 5,
    "level": "HSK30_1",
    "title": "الأسرة",
    "title_cn": "家人",
    "icon": "👨‍👩‍👧",
    "words": [
      {
        "id": "v3_w_0004",
        "hanzi": "爸爸",
        "pinyin": "bàba",
        "meaning_ar": "أبي / بابا",
        "audio": "audio/hsk30/爸爸.wav",
        "example": {
          "hanzi": "我爸爸是医生。",
          "pinyin": "wǒ bàba shì yīshēng",
          "meaning_ar": "أبي طبيب."
        }
      },
      {
        "id": "v3_w_0032",
        "hanzi": "弟弟",
        "pinyin": "dìdi",
        "meaning_ar": "أخ أصغر",
        "audio": "audio/hsk30/弟弟.wav",
        "example": {
          "hanzi": "我弟弟是学生。",
          "pinyin": "wǒ dìdi shì xuésheng",
          "meaning_ar": "أخي الصغير طالب."
        }
      },
      {
        "id": "v3_w_0049",
        "hanzi": "儿子",
        "pinyin": "érzi",
        "meaning_ar": "ابن",
        "audio": "audio/hsk30/儿子.wav",
        "example": {
          "hanzi": "他有一个儿子。",
          "pinyin": "tā yǒu yí ge érzi",
          "meaning_ar": "لديه ابن واحد."
        }
      },
      {
        "id": "v3_w_0060",
        "hanzi": "哥哥",
        "pinyin": "gēge",
        "meaning_ar": "أخ أكبر",
        "audio": "audio/hsk30/哥哥.wav",
        "example": {
          "hanzi": "我哥哥是医生。",
          "pinyin": "wǒ gēge shì yīshēng",
          "meaning_ar": "أخي الأكبر طبيب."
        }
      },
      {
        "id": "v3_w_0068",
        "hanzi": "孩子",
        "pinyin": "háizi",
        "meaning_ar": "طفل / ولد",
        "audio": "audio/hsk30/孩子.wav",
        "example": {
          "hanzi": "他有两个孩子。",
          "pinyin": "tā yǒu liǎng gè háizi",
          "meaning_ar": "لديه طفلان."
        }
      },
      {
        "id": "v3_w_0086",
        "hanzi": "家",
        "pinyin": "jiā",
        "meaning_ar": "بيت / عائلة",
        "audio": "audio/hsk30/家.wav",
        "example": {
          "hanzi": "我家在开罗。",
          "pinyin": "wǒ jiā zài Kāiluó",
          "meaning_ar": "بيتي في القاهرة."
        }
      },
      {
        "id": "v3_w_0087",
        "hanzi": "家人",
        "pinyin": "jiārén",
        "meaning_ar": "أفراد العائلة",
        "audio": "audio/hsk30/家人.wav",
        "example": {
          "hanzi": "我爱我的家人。",
          "pinyin": "wǒ ài wǒ de jiārén",
          "meaning_ar": "أحب أفراد عائلتي."
        }
      },
      {
        "id": "v3_w_0092",
        "hanzi": "姐姐",
        "pinyin": "jiějie",
        "meaning_ar": "أخت كبرى",
        "audio": "audio/hsk30/姐姐.wav",
        "example": {
          "hanzi": "我姐姐是老师。",
          "pinyin": "wǒ jiějie shì lǎoshī",
          "meaning_ar": "أختي الكبرى معلّمة."
        }
      },
      {
        "id": "v3_w_0104",
        "hanzi": "口",
        "pinyin": "kǒu",
        "meaning_ar": "فم / (وحدة عدّ لأفراد العائلة)",
        "audio": "audio/hsk30/口.wav",
        "example": {
          "hanzi": "我家有四口人。",
          "pinyin": "wǒ jiā yǒu sì kǒu rén",
          "meaning_ar": "عائلتنا من أربعة أفراد."
        }
      },
      {
        "id": "v3_w_0115",
        "hanzi": "妈妈",
        "pinyin": "māma",
        "meaning_ar": "أمي / ماما",
        "audio": "audio/hsk30/妈妈.wav",
        "example": {
          "hanzi": "我妈妈很漂亮。",
          "pinyin": "wǒ māma hěn piàoliang",
          "meaning_ar": "أمي جميلة جدًا."
        }
      },
      {
        "id": "v3_w_0121",
        "hanzi": "妹妹",
        "pinyin": "mèimei",
        "meaning_ar": "أخت صغرى",
        "audio": "audio/hsk30/妹妹.wav",
        "example": {
          "hanzi": "我妹妹七岁。",
          "pinyin": "wǒ mèimei qī suì",
          "meaning_ar": "عمر أختي الصغرى سبع سنوات."
        }
      },
      {
        "id": "v3_w_0142",
        "hanzi": "男",
        "pinyin": "nán",
        "meaning_ar": "ذكر / رجل",
        "audio": "audio/hsk30/男.wav",
        "example": {
          "hanzi": "他是男学生。",
          "pinyin": "tā shì nán xuésheng",
          "meaning_ar": "هو طالب (ذكر)."
        }
      },
      {
        "id": "v3_w_0152",
        "hanzi": "女",
        "pinyin": "nǚ",
        "meaning_ar": "أنثى / امرأة",
        "audio": "audio/hsk30/女.wav",
        "example": {
          "hanzi": "她是女学生。",
          "pinyin": "tā shì nǚ xuésheng",
          "meaning_ar": "هي طالبة."
        }
      },
      {
        "id": "v3_w_0153",
        "hanzi": "女儿",
        "pinyin": "nǚ'ér",
        "meaning_ar": "ابنة",
        "audio": "audio/hsk30/女儿.wav",
        "example": {
          "hanzi": "她有两个女儿。",
          "pinyin": "tā yǒu liǎng ge nǚ'ér",
          "meaning_ar": "لديها ابنتان."
        }
      },
      {
        "id": "v3_w_0155",
        "hanzi": "女士",
        "pinyin": "nǚshì",
        "meaning_ar": "سيدة",
        "audio": "audio/hsk30/女士.wav",
        "example": {
          "hanzi": "这位女士是老师。",
          "pinyin": "zhè wèi nǚshì shì lǎoshī",
          "meaning_ar": "هذه السيدة معلّمة."
        }
      }
    ],
    "grammar": {
      "title_ar": "الملكية مع الأقارب",
      "pattern": "ضمير + (的) + قريب",
      "explanation_ar": "مع الأقارب يمكن حذف 的. وأداة عدّ أفراد الأسرة 口.",
      "examples": [
        {
          "hanzi": "我妈妈",
          "pinyin": "wǒ māma",
          "meaning_ar": "أمي"
        },
        {
          "hanzi": "我家有四口人。",
          "pinyin": "wǒ jiā yǒu sì kǒu rén",
          "meaning_ar": "في أسرتي أربعة أفراد."
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_051",
        "question_ar": "ما معنى 爸爸؟",
        "vocabId": "v3_w_0004",
        "options": [
          "أمي / ماما",
          "أخ أكبر",
          "أبي / بابا",
          "أخ أصغر"
        ],
        "correctIndex": 2
      },
      {
        "id": "v3_q_052",
        "question_ar": "ما معنى 家؟",
        "vocabId": "v3_w_0086",
        "options": [
          "ذكر / رجل",
          "ابن",
          "طفل / ولد",
          "بيت / عائلة"
        ],
        "correctIndex": 3
      },
      {
        "id": "v3_q_053",
        "question_ar": "ما معنى 妹妹؟",
        "vocabId": "v3_w_0121",
        "options": [
          "أخت صغرى",
          "أمي / ماما",
          "أخ أكبر",
          "أخت كبرى"
        ],
        "correctIndex": 0
      }
    ],
    "cultureCard": null
  },
  {
    "id": 6,
    "level": "HSK30_1",
    "title": "الناس والأصحاب",
    "title_cn": "人物",
    "icon": "🧑‍🤝‍🧑",
    "words": [
      {
        "id": "v3_w_0028",
        "hanzi": "大学生",
        "pinyin": "dàxuéshēng",
        "meaning_ar": "طالب جامعي",
        "audio": "audio/hsk30/大学生.wav",
        "example": {
          "hanzi": "他是大学生。",
          "pinyin": "tā shì dàxuéshēng",
          "meaning_ar": "هو طالب جامعي."
        }
      },
      {
        "id": "v3_w_0107",
        "hanzi": "老师",
        "pinyin": "lǎoshī",
        "meaning_ar": "معلّم / معلّمة",
        "audio": "audio/hsk30/老师.wav",
        "example": {
          "hanzi": "她是老师。",
          "pinyin": "tā shì lǎoshī",
          "meaning_ar": "هي معلّمة."
        }
      },
      {
        "id": "v3_w_0143",
        "hanzi": "男朋友",
        "pinyin": "nánpéngyou",
        "meaning_ar": "خطيب / صديق (علاقة عاطفية)",
        "audio": "audio/hsk30/男朋友.wav",
        "example": {
          "hanzi": "她有男朋友。",
          "pinyin": "tā yǒu nánpéngyou",
          "meaning_ar": "لديها خطيب."
        }
      },
      {
        "id": "v3_w_0154",
        "hanzi": "女朋友",
        "pinyin": "nǚpéngyou",
        "meaning_ar": "خطيبة / صديقة (علاقة عاطفية)",
        "audio": "audio/hsk30/女朋友.wav",
        "example": {
          "hanzi": "他有女朋友。",
          "pinyin": "tā yǒu nǚpéngyou",
          "meaning_ar": "لديه خطيبة."
        }
      },
      {
        "id": "v3_w_0156",
        "hanzi": "朋友",
        "pinyin": "péngyou",
        "meaning_ar": "صديق",
        "audio": "audio/hsk30/朋友.wav",
        "example": {
          "hanzi": "他是我朋友。",
          "pinyin": "tā shì wǒ péngyou",
          "meaning_ar": "هو صديقي."
        }
      },
      {
        "id": "v3_w_0170",
        "hanzi": "人",
        "pinyin": "rén",
        "meaning_ar": "شخص / إنسان",
        "audio": "audio/hsk30/人.wav",
        "example": {
          "hanzi": "中国人。",
          "pinyin": "Zhōngguó rén",
          "meaning_ar": "شخص صيني."
        }
      },
      {
        "id": "v3_w_0211",
        "hanzi": "同学",
        "pinyin": "tóngxué",
        "meaning_ar": "زميل دراسة",
        "audio": "audio/hsk30/同学.wav",
        "example": {
          "hanzi": "他是我同学。",
          "pinyin": "tā shì wǒ tóngxué",
          "meaning_ar": "هو زميلي في الدراسة."
        }
      },
      {
        "id": "v3_w_0231",
        "hanzi": "先生",
        "pinyin": "xiānsheng",
        "meaning_ar": "سيد / زوج",
        "audio": "audio/hsk30/先生.wav",
        "example": {
          "hanzi": "王先生。",
          "pinyin": "Wáng xiānsheng",
          "meaning_ar": "السيد وانغ."
        }
      },
      {
        "id": "v3_w_0235",
        "hanzi": "小朋友",
        "pinyin": "xiǎopéngyou",
        "meaning_ar": "طفل صغير (يا صغيري)",
        "audio": "audio/hsk30/小朋友.wav",
        "example": {
          "hanzi": "小朋友，你几岁？",
          "pinyin": "xiǎopéngyou, nǐ jǐ suì",
          "meaning_ar": "يا صغيري، كم عمرك؟"
        }
      },
      {
        "id": "v3_w_0238",
        "hanzi": "小学生",
        "pinyin": "xiǎoxuéshēng",
        "meaning_ar": "تلميذ في المرحلة الابتدائية",
        "audio": "audio/hsk30/小学生.wav",
        "example": {
          "hanzi": "他是小学生。",
          "pinyin": "tā shì xiǎoxuéshēng",
          "meaning_ar": "هو تلميذ ابتدائي."
        }
      },
      {
        "id": "v3_w_0249",
        "hanzi": "学生",
        "pinyin": "xuésheng",
        "meaning_ar": "طالب / طالبة",
        "audio": "audio/hsk30/学生.wav",
        "example": {
          "hanzi": "我是学生。",
          "pinyin": "wǒ shì xuésheng",
          "meaning_ar": "أنا طالب."
        }
      },
      {
        "id": "v3_w_0258",
        "hanzi": "医生",
        "pinyin": "yīshēng",
        "meaning_ar": "طبيب",
        "audio": "audio/hsk30/医生.wav",
        "example": {
          "hanzi": "他是医生。",
          "pinyin": "tā shì yīshēng",
          "meaning_ar": "هو طبيب."
        }
      },
      {
        "id": "v3_w_0293",
        "hanzi": "中学生",
        "pinyin": "zhōngxuéshēng",
        "meaning_ar": "طالب في المرحلة الإعدادية أو الثانوية",
        "audio": "audio/hsk30/中学生.wav",
        "example": {
          "hanzi": "她是中学生。",
          "pinyin": "tā shì zhōngxuéshēng",
          "meaning_ar": "هي طالبة في المرحلة الإعدادية."
        }
      }
    ],
    "grammar": {
      "title_ar": "也 و 和 و 都",
      "pattern": "فاعل + 也 + فعل  /  اسم + 和 + اسم  /  فاعل + 都 + فعل",
      "explanation_ar": "也 تأتي قبل الفعل. 和 تربط اسمين بمعنى «و». 都 تعني «كلّ / جميعًا» وتأتي قبل الفعل.",
      "examples": [
        {
          "hanzi": "我也是学生。",
          "pinyin": "wǒ yě shì xuéshēng",
          "meaning_ar": "أنا أيضًا طالب."
        },
        {
          "hanzi": "我和你是朋友。",
          "pinyin": "wǒ hé nǐ shì péngyou",
          "meaning_ar": "أنا وأنت أصدقاء."
        },
        {
          "hanzi": "我们都是学生。",
          "pinyin": "wǒmen dōu shì xuésheng",
          "meaning_ar": "كلّنا طلاب."
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_061",
        "question_ar": "ما معنى 大学生؟",
        "vocabId": "v3_w_0028",
        "options": [
          "طفل صغير (يا صغيري)",
          "شخص / إنسان",
          "زميل دراسة",
          "طالب جامعي"
        ],
        "correctIndex": 3
      },
      {
        "id": "v3_q_062",
        "question_ar": "ما معنى 朋友؟",
        "vocabId": "v3_w_0156",
        "options": [
          "صديق",
          "طالب / طالبة",
          "معلّم / معلّمة",
          "زميل دراسة"
        ],
        "correctIndex": 0
      },
      {
        "id": "v3_q_063",
        "question_ar": "ما معنى 小朋友؟",
        "vocabId": "v3_w_0235",
        "options": [
          "خطيب / صديق (علاقة عاطفية)",
          "طفل صغير (يا صغيري)",
          "تلميذ في المرحلة الابتدائية",
          "طالب / طالبة"
        ],
        "correctIndex": 1
      }
    ],
    "cultureCard": null
  },
  {
    "id": 7,
    "level": "HSK30_1",
    "title": "الأيام والسنين",
    "title_cn": "日期",
    "icon": "📅",
    "words": [
      {
        "id": "v3_w_0071",
        "hanzi": "号",
        "pinyin": "hào",
        "meaning_ar": "تاريخ اليوم / رقم",
        "audio": "audio/hsk30/号.wav",
        "example": {
          "hanzi": "八月三号。",
          "pinyin": "bā yuè sān hào",
          "meaning_ar": "الثالث من أغسطس."
        }
      },
      {
        "id": "v3_w_0093",
        "hanzi": "今年",
        "pinyin": "jīnnián",
        "meaning_ar": "هذا العام",
        "audio": "audio/hsk30/今年.wav",
        "example": {
          "hanzi": "今年我学汉语。",
          "pinyin": "jīnnián wǒ xué hànyǔ",
          "meaning_ar": "أتعلّم الصينية هذا العام."
        }
      },
      {
        "id": "v3_w_0094",
        "hanzi": "今天",
        "pinyin": "jīntiān",
        "meaning_ar": "اليوم",
        "audio": "audio/hsk30/今天.wav",
        "example": {
          "hanzi": "今天星期几？",
          "pinyin": "jīntiān xīngqī jǐ",
          "meaning_ar": "أيّ يوم اليوم؟"
        }
      },
      {
        "id": "v3_w_0128",
        "hanzi": "明年",
        "pinyin": "míngnián",
        "meaning_ar": "العام القادم",
        "audio": "audio/hsk30/明年.wav",
        "example": {
          "hanzi": "明年我去中国。",
          "pinyin": "míngnián wǒ qù zhōngguó",
          "meaning_ar": "العام القادم سأذهب إلى الصين."
        }
      },
      {
        "id": "v3_w_0129",
        "hanzi": "明天",
        "pinyin": "míngtiān",
        "meaning_ar": "غدًا",
        "audio": "audio/hsk30/明天.wav",
        "example": {
          "hanzi": "明天见。",
          "pinyin": "míngtiān jiàn",
          "meaning_ar": "أراك غدًا."
        }
      },
      {
        "id": "v3_w_0149",
        "hanzi": "年",
        "pinyin": "nián",
        "meaning_ar": "سنة",
        "audio": "audio/hsk30/年.wav",
        "example": {
          "hanzi": "今年。",
          "pinyin": "jīnnián",
          "meaning_ar": "هذا العام."
        }
      },
      {
        "id": "v3_w_0168",
        "hanzi": "去年",
        "pinyin": "qùnián",
        "meaning_ar": "العام الماضي",
        "audio": "audio/hsk30/去年.wav",
        "example": {
          "hanzi": "去年我去了中国。",
          "pinyin": "qùnián wǒ qù le zhōngguó",
          "meaning_ar": "ذهبتُ إلى الصين العام الماضي."
        }
      },
      {
        "id": "v3_w_0172",
        "hanzi": "日",
        "pinyin": "rì",
        "meaning_ar": "يوم (في التاريخ) / شمس",
        "audio": "audio/hsk30/日.wav",
        "example": {
          "hanzi": "今天是五月八日。",
          "pinyin": "jīntiān shì wǔ yuè bā rì",
          "meaning_ar": "اليوم هو الثامن من مايو."
        }
      },
      {
        "id": "v3_w_0199",
        "hanzi": "岁",
        "pinyin": "suì",
        "meaning_ar": "سنة (للعمر)",
        "audio": "audio/hsk30/岁.wav",
        "example": {
          "hanzi": "我二十岁。",
          "pinyin": "wǒ èrshí suì",
          "meaning_ar": "عمري عشرون عامًا."
        }
      },
      {
        "id": "v3_w_0207",
        "hanzi": "天",
        "pinyin": "tiān",
        "meaning_ar": "يوم / سماء",
        "audio": "audio/hsk30/天.wav",
        "example": {
          "hanzi": "我学了两天。",
          "pinyin": "wǒ xué le liǎng tiān",
          "meaning_ar": "تعلّمتُ يومين."
        }
      },
      {
        "id": "v3_w_0243",
        "hanzi": "星期",
        "pinyin": "xīngqī",
        "meaning_ar": "أسبوع / يوم من الأسبوع",
        "audio": "audio/hsk30/星期.wav",
        "example": {
          "hanzi": "星期一。",
          "pinyin": "xīngqīyī",
          "meaning_ar": "يوم الاثنين."
        }
      },
      {
        "id": "v3_w_0244",
        "hanzi": "星期日",
        "pinyin": "xīngqīrì",
        "meaning_ar": "يوم الأحد",
        "audio": "audio/hsk30/星期日.wav",
        "example": {
          "hanzi": "星期日我休息。",
          "pinyin": "xīngqīrì wǒ xiūxi",
          "meaning_ar": "أرتاح يوم الأحد."
        }
      },
      {
        "id": "v3_w_0245",
        "hanzi": "星期天",
        "pinyin": "xīngqītiān",
        "meaning_ar": "يوم الأحد (بالمحكية)",
        "audio": "audio/hsk30/星期天.wav",
        "example": {
          "hanzi": "星期天我在家。",
          "pinyin": "xīngqītiān wǒ zài jiā",
          "meaning_ar": "أكون في البيت يوم الأحد."
        }
      },
      {
        "id": "v3_w_0269",
        "hanzi": "月",
        "pinyin": "yuè",
        "meaning_ar": "شهر",
        "audio": "audio/hsk30/月.wav",
        "example": {
          "hanzi": "这个月。",
          "pinyin": "zhège yuè",
          "meaning_ar": "هذا الشهر."
        }
      },
      {
        "id": "v3_w_0300",
        "hanzi": "昨天",
        "pinyin": "zuótiān",
        "meaning_ar": "أمس",
        "audio": "audio/hsk30/昨天.wav",
        "example": {
          "hanzi": "昨天很冷。",
          "pinyin": "zuótiān hěn lěng",
          "meaning_ar": "كان الجو شديد البرودة أمس."
        }
      }
    ],
    "grammar": {
      "title_ar": "ترتيب التاريخ",
      "pattern": "年 → 月 → 号 → 星期",
      "explanation_ar": "التاريخ في الصينية من الأكبر إلى الأصغر.",
      "examples": [
        {
          "hanzi": "今天五月八号。",
          "pinyin": "jīntiān wǔyuè bā hào",
          "meaning_ar": "اليوم 8 مايو."
        },
        {
          "hanzi": "明天星期一。",
          "pinyin": "míngtiān xīngqīyī",
          "meaning_ar": "غدًا الاثنين."
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_071",
        "question_ar": "ما معنى 号؟",
        "vocabId": "v3_w_0071",
        "options": [
          "تاريخ اليوم / رقم",
          "يوم (في التاريخ) / شمس",
          "سنة",
          "العام الماضي"
        ],
        "correctIndex": 0
      },
      {
        "id": "v3_q_072",
        "question_ar": "ما معنى 年؟",
        "vocabId": "v3_w_0149",
        "options": [
          "غدًا",
          "سنة",
          "شهر",
          "يوم (في التاريخ) / شمس"
        ],
        "correctIndex": 1
      },
      {
        "id": "v3_q_073",
        "question_ar": "ما معنى 星期؟",
        "vocabId": "v3_w_0243",
        "options": [
          "سنة (للعمر)",
          "شهر",
          "أسبوع / يوم من الأسبوع",
          "العام الماضي"
        ],
        "correctIndex": 2
      }
    ],
    "cultureCard": null
  },
  {
    "id": 8,
    "level": "HSK30_1",
    "title": "الوقت والوجبات",
    "title_cn": "时间",
    "icon": "⏰",
    "words": [
      {
        "id": "v3_w_0006",
        "hanzi": "白天",
        "pinyin": "báitiān",
        "meaning_ar": "النهار",
        "audio": "audio/hsk30/白天.wav",
        "example": {
          "hanzi": "我白天工作。",
          "pinyin": "wǒ báitiān gōngzuò",
          "meaning_ar": "أعمل في النهار."
        }
      },
      {
        "id": "v3_w_0056",
        "hanzi": "分钟",
        "pinyin": "fēnzhōng",
        "meaning_ar": "دقيقة",
        "audio": "audio/hsk30/分钟.wav",
        "example": {
          "hanzi": "十分钟。",
          "pinyin": "shí fēnzhōng",
          "meaning_ar": "عشر دقائق."
        }
      },
      {
        "id": "v3_w_0178",
        "hanzi": "上午",
        "pinyin": "shàngwǔ",
        "meaning_ar": "الصباح (قبل الظهر)",
        "audio": "audio/hsk30/上午.wav",
        "example": {
          "hanzi": "上午九点。",
          "pinyin": "shàngwǔ jiǔ diǎn",
          "meaning_ar": "التاسعة صباحًا."
        }
      },
      {
        "id": "v3_w_0186",
        "hanzi": "时候",
        "pinyin": "shíhou",
        "meaning_ar": "وقت / لحظة",
        "audio": "audio/hsk30/时候.wav",
        "example": {
          "hanzi": "什么时候？",
          "pinyin": "shénme shíhou",
          "meaning_ar": "متى؟"
        }
      },
      {
        "id": "v3_w_0187",
        "hanzi": "时间",
        "pinyin": "shíjiān",
        "meaning_ar": "وقت",
        "audio": "audio/hsk30/时间.wav",
        "example": {
          "hanzi": "你有时间吗？",
          "pinyin": "nǐ yǒu shíjiān ma",
          "meaning_ar": "هل لديك وقت؟"
        }
      },
      {
        "id": "v3_w_0214",
        "hanzi": "晚",
        "pinyin": "wǎn",
        "meaning_ar": "متأخر / مساء",
        "audio": "audio/hsk30/晚.wav",
        "example": {
          "hanzi": "我今天起床晚。",
          "pinyin": "wǒ jīntiān qǐchuáng wǎn",
          "meaning_ar": "استيقظتُ متأخرًا اليوم."
        }
      },
      {
        "id": "v3_w_0216",
        "hanzi": "晚饭",
        "pinyin": "wǎnfàn",
        "meaning_ar": "العشاء",
        "audio": "audio/hsk30/晚饭.wav",
        "example": {
          "hanzi": "我们吃晚饭吧。",
          "pinyin": "wǒmen chī wǎnfàn ba",
          "meaning_ar": "هيا نتناول العشاء."
        }
      },
      {
        "id": "v3_w_0217",
        "hanzi": "晚上",
        "pinyin": "wǎnshang",
        "meaning_ar": "الليل / المساء",
        "audio": "audio/hsk30/晚上.wav",
        "example": {
          "hanzi": "我晚上看电视。",
          "pinyin": "wǒ wǎnshang kàn diànshì",
          "meaning_ar": "أشاهد التلفاز في المساء."
        }
      },
      {
        "id": "v3_w_0224",
        "hanzi": "午饭",
        "pinyin": "wǔfàn",
        "meaning_ar": "الغداء",
        "audio": "audio/hsk30/午饭.wav",
        "example": {
          "hanzi": "我十二点吃午饭。",
          "pinyin": "wǒ shí'èr diǎn chī wǔfàn",
          "meaning_ar": "أتناول الغداء في الثانية عشرة."
        }
      },
      {
        "id": "v3_w_0229",
        "hanzi": "下午",
        "pinyin": "xiàwǔ",
        "meaning_ar": "بعد الظهر",
        "audio": "audio/hsk30/下午.wav",
        "example": {
          "hanzi": "下午三点。",
          "pinyin": "xiàwǔ sān diǎn",
          "meaning_ar": "الثالثة بعد الظهر."
        }
      },
      {
        "id": "v3_w_0232",
        "hanzi": "现在",
        "pinyin": "xiànzài",
        "meaning_ar": "الآن",
        "audio": "audio/hsk30/现在.wav",
        "example": {
          "hanzi": "现在几点？",
          "pinyin": "xiànzài jǐ diǎn",
          "meaning_ar": "كم الساعة الآن؟"
        }
      },
      {
        "id": "v3_w_0236",
        "hanzi": "小时",
        "pinyin": "xiǎoshí",
        "meaning_ar": "ساعة (مدة)",
        "audio": "audio/hsk30/小时.wav",
        "example": {
          "hanzi": "我学习两个小时。",
          "pinyin": "wǒ xuéxí liǎng gè xiǎoshí",
          "meaning_ar": "أدرس لمدة ساعتين."
        }
      },
      {
        "id": "v3_w_0273",
        "hanzi": "早",
        "pinyin": "zǎo",
        "meaning_ar": "مبكرًا / صباح الخير",
        "audio": "audio/hsk30/早.wav",
        "example": {
          "hanzi": "你早！",
          "pinyin": "nǐ zǎo",
          "meaning_ar": "صباح الخير!"
        }
      },
      {
        "id": "v3_w_0274",
        "hanzi": "早饭",
        "pinyin": "zǎofàn",
        "meaning_ar": "الفطور",
        "audio": "audio/hsk30/早饭.wav",
        "example": {
          "hanzi": "我七点吃早饭。",
          "pinyin": "wǒ qī diǎn chī zǎofàn",
          "meaning_ar": "أتناول الفطور في السابعة."
        }
      },
      {
        "id": "v3_w_0275",
        "hanzi": "早上",
        "pinyin": "zǎoshang",
        "meaning_ar": "الصباح",
        "audio": "audio/hsk30/早上.wav",
        "example": {
          "hanzi": "我早上喝牛奶。",
          "pinyin": "wǒ zǎoshang hē niúnǎi",
          "meaning_ar": "أشرب الحليب في الصباح."
        }
      },
      {
        "id": "v3_w_0291",
        "hanzi": "中午",
        "pinyin": "zhōngwǔ",
        "meaning_ar": "الظهر",
        "audio": "audio/hsk30/中午.wav",
        "example": {
          "hanzi": "中午吃饭。",
          "pinyin": "zhōngwǔ chī fàn",
          "meaning_ar": "نأكل وقت الظهر."
        }
      }
    ],
    "grammar": {
      "title_ar": "موضع الوقت في الجملة + ترتيب الجملة",
      "pattern": "فاعل + وقت + فعل  /  فاعل + (وقت) + (مكان) + فعل + مفعول",
      "explanation_ar": "وقت حدوث الفعل يأتي قبل الفعل، ومن الأكبر إلى الأصغر. الترتيب الأساسي: فاعل ثم فعل ثم مفعول، والوقت ثم المكان يأتيان قبل الفعل.",
      "examples": [
        {
          "hanzi": "我晚上八点吃饭。",
          "pinyin": "wǒ wǎnshang bā diǎn chīfàn",
          "meaning_ar": "آكل الساعة الثامنة مساءً."
        },
        {
          "hanzi": "他下午回家。",
          "pinyin": "tā xiàwǔ huí jiā",
          "meaning_ar": "يعود إلى البيت بعد الظهر."
        },
        {
          "hanzi": "我吃饭。",
          "pinyin": "wǒ chī fàn",
          "meaning_ar": "أنا آكل."
        },
        {
          "hanzi": "我昨天在家吃饭。",
          "pinyin": "wǒ zuótiān zài jiā chī fàn",
          "meaning_ar": "أكلت في البيت أمس."
        },
        {
          "hanzi": "你什么时候去中国؟",
          "pinyin": "nǐ shénme shíhou qù Zhōngguó",
          "meaning_ar": "متى تذهب إلى الصين؟"
        },
        {
          "hanzi": "他明天上午在学校学习。",
          "pinyin": "tā míngtiān shàngwǔ zài xuéxiào xuéxí",
          "meaning_ar": "سيدرس في المدرسة غدًا صباحًا."
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_081",
        "question_ar": "ما معنى 白天؟",
        "vocabId": "v3_w_0006",
        "options": [
          "متأخر / مساء",
          "النهار",
          "وقت / لحظة",
          "الصباح (قبل الظهر)"
        ],
        "correctIndex": 1
      },
      {
        "id": "v3_q_082",
        "question_ar": "ما معنى 晚؟",
        "vocabId": "v3_w_0214",
        "options": [
          "النهار",
          "الغداء",
          "متأخر / مساء",
          "ساعة (مدة)"
        ],
        "correctIndex": 2
      },
      {
        "id": "v3_q_083",
        "question_ar": "ما معنى 现在؟",
        "vocabId": "v3_w_0232",
        "options": [
          "العشاء",
          "الغداء",
          "وقت",
          "الآن"
        ],
        "correctIndex": 3
      },
      {
        "id": "v3_q_251",
        "question_ar": "أين يأتي الوقت في الجملة الصينية؟",
        "vocabId": null,
        "options": [
          "بعد الفعل",
          "قبل الفعل",
          "في آخر الجملة",
          "بعد المفعول"
        ],
        "correctIndex": 1
      },
      {
        "id": "v3_q_252",
        "question_ar": "ما الترتيب الصحيح؟",
        "vocabId": null,
        "options": [
          "吃饭我昨天",
          "我昨天吃饭",
          "我吃昨天饭",
          "我吃饭昨天"
        ],
        "correctIndex": 1
      }
    ],
    "cultureCard": null
  },
  {
    "id": 9,
    "level": "HSK30_1",
    "title": "الأكل والشرب",
    "title_cn": "饮食",
    "icon": "🍜",
    "words": [
      {
        "id": "v3_w_0008",
        "hanzi": "包子",
        "pinyin": "bāozi",
        "meaning_ar": "باوزي (عجينة محشوّة تُطهى على البخار)",
        "audio": "audio/hsk30/包子.wav",
        "example": {
          "hanzi": "我喜欢吃包子。",
          "pinyin": "wǒ xǐhuan chī bāozi",
          "meaning_ar": "أحب أكل الباوزي."
        }
      },
      {
        "id": "v3_w_0016",
        "hanzi": "菜",
        "pinyin": "cài",
        "meaning_ar": "طبق / خضار",
        "audio": "audio/hsk30/菜.wav",
        "example": {
          "hanzi": "这个菜很好吃。",
          "pinyin": "zhège cài hěn hǎochī",
          "meaning_ar": "هذا الطبق لذيذ."
        }
      },
      {
        "id": "v3_w_0017",
        "hanzi": "茶",
        "pinyin": "chá",
        "meaning_ar": "شاي",
        "audio": "audio/hsk30/茶.wav",
        "example": {
          "hanzi": "一杯茶。",
          "pinyin": "yì bēi chá",
          "meaning_ar": "كوب شاي."
        }
      },
      {
        "id": "v3_w_0021",
        "hanzi": "吃",
        "pinyin": "chī",
        "meaning_ar": "يأكل",
        "audio": "audio/hsk30/吃.wav",
        "example": {
          "hanzi": "我吃米饭。",
          "pinyin": "wǒ chī mǐfàn",
          "meaning_ar": "آكل الأرز."
        }
      },
      {
        "id": "v3_w_0050",
        "hanzi": "饭",
        "pinyin": "fàn",
        "meaning_ar": "طعام / وجبة",
        "audio": "audio/hsk30/饭.wav",
        "example": {
          "hanzi": "你吃饭了吗？",
          "pinyin": "nǐ chīfàn le ma",
          "meaning_ar": "هل تناولتَ طعامك؟"
        }
      },
      {
        "id": "v3_w_0073",
        "hanzi": "好吃",
        "pinyin": "hǎochī",
        "meaning_ar": "لذيذ",
        "audio": "audio/hsk30/好吃.wav",
        "example": {
          "hanzi": "这个包子很好吃。",
          "pinyin": "zhège bāozi hěn hǎochī",
          "meaning_ar": "هذا الباوزي لذيذ."
        }
      },
      {
        "id": "v3_w_0078",
        "hanzi": "喝",
        "pinyin": "hē",
        "meaning_ar": "يشرب",
        "audio": "audio/hsk30/喝.wav",
        "example": {
          "hanzi": "喝茶。",
          "pinyin": "hē chá",
          "meaning_ar": "يشرب الشاي."
        }
      },
      {
        "id": "v3_w_0085",
        "hanzi": "鸡蛋",
        "pinyin": "jīdàn",
        "meaning_ar": "بيض",
        "audio": "audio/hsk30/鸡蛋.wav",
        "example": {
          "hanzi": "我早上吃两个鸡蛋。",
          "pinyin": "wǒ zǎoshang chī liǎng gè jīdàn",
          "meaning_ar": "آكل بيضتين في الصباح."
        }
      },
      {
        "id": "v3_w_0091",
        "hanzi": "饺子",
        "pinyin": "jiǎozi",
        "meaning_ar": "جياوزي (فطائر صينية محشوّة)",
        "audio": "audio/hsk30/饺子.wav",
        "example": {
          "hanzi": "我们吃饺子吧。",
          "pinyin": "wǒmen chī jiǎozi ba",
          "meaning_ar": "هيا نأكل الجياوزي."
        }
      },
      {
        "id": "v3_w_0125",
        "hanzi": "米饭",
        "pinyin": "mǐfàn",
        "meaning_ar": "أرز",
        "audio": "audio/hsk30/米饭.wav",
        "example": {
          "hanzi": "米饭很好吃。",
          "pinyin": "mǐfàn hěn hǎochī",
          "meaning_ar": "الأرز لذيذ."
        }
      },
      {
        "id": "v3_w_0126",
        "hanzi": "面包",
        "pinyin": "miànbāo",
        "meaning_ar": "خبز",
        "audio": "audio/hsk30/面包.wav",
        "example": {
          "hanzi": "我早饭吃面包。",
          "pinyin": "wǒ zǎofàn chī miànbāo",
          "meaning_ar": "أتناول الخبز في الفطور."
        }
      },
      {
        "id": "v3_w_0127",
        "hanzi": "面条儿",
        "pinyin": "miàntiáor",
        "meaning_ar": "نودلز",
        "audio": "audio/hsk30/面条儿.wav",
        "example": {
          "hanzi": "我喜欢吃面条儿。",
          "pinyin": "wǒ xǐhuan chī miàntiáor",
          "meaning_ar": "أحب النودلز."
        }
      },
      {
        "id": "v3_w_0151",
        "hanzi": "牛奶",
        "pinyin": "niúnǎi",
        "meaning_ar": "حليب",
        "audio": "audio/hsk30/牛奶.wav",
        "example": {
          "hanzi": "我喝牛奶。",
          "pinyin": "wǒ hē niúnǎi",
          "meaning_ar": "أشرب الحليب."
        }
      },
      {
        "id": "v3_w_0159",
        "hanzi": "苹果",
        "pinyin": "píngguǒ",
        "meaning_ar": "تفاحة",
        "audio": "audio/hsk30/苹果.wav",
        "example": {
          "hanzi": "一个苹果。",
          "pinyin": "yí ge píngguǒ",
          "meaning_ar": "تفاحة واحدة."
        }
      },
      {
        "id": "v3_w_0191",
        "hanzi": "水",
        "pinyin": "shuǐ",
        "meaning_ar": "ماء",
        "audio": "audio/hsk30/水.wav",
        "example": {
          "hanzi": "喝水。",
          "pinyin": "hē shuǐ",
          "meaning_ar": "يشرب الماء."
        }
      },
      {
        "id": "v3_w_0194",
        "hanzi": "水果",
        "pinyin": "shuǐguǒ",
        "meaning_ar": "فاكهة",
        "audio": "audio/hsk30/水果.wav",
        "example": {
          "hanzi": "我喜欢水果。",
          "pinyin": "wǒ xǐhuan shuǐguǒ",
          "meaning_ar": "أحب الفاكهة."
        }
      },
      {
        "id": "v3_w_0297",
        "hanzi": "做",
        "pinyin": "zuò",
        "meaning_ar": "يفعل / يعمل",
        "audio": "audio/hsk30/做.wav",
        "example": {
          "hanzi": "做什么？",
          "pinyin": "zuò shénme",
          "meaning_ar": "ماذا تفعل؟"
        }
      },
      {
        "id": "v3_w_0299",
        "hanzi": "做饭",
        "pinyin": "zuòfàn",
        "meaning_ar": "يطبخ",
        "audio": "audio/hsk30/做饭.wav",
        "example": {
          "hanzi": "我妈妈做饭。",
          "pinyin": "wǒ māma zuòfàn",
          "meaning_ar": "أمي تطبخ."
        }
      }
    ],
    "grammar": {
      "title_ar": "要 و 不要 و 一点儿 / 有点儿",
      "pattern": "要 + فعل/اسم  /  不要 + فعل  /  一点儿 + اسم  /  有点儿 + صفة",
      "explanation_ar": "要 = يريد / يجب. 不要 = لا تفعل / لا أريد. 一点儿 = قليل (إيجابي أو محايد). 有点儿 = قليلًا (غالبًا للأمر السلبي أو غير المرغوب).",
      "examples": [
        {
          "hanzi": "我要喝茶。",
          "pinyin": "wǒ yào hē chá",
          "meaning_ar": "أريد أن أشرب الشاي."
        },
        {
          "hanzi": "不要说话。",
          "pinyin": "búyào shuōhuà",
          "meaning_ar": "لا تتكلم."
        },
        {
          "hanzi": "一点儿水。",
          "pinyin": "yìdiǎnr shuǐ",
          "meaning_ar": "قليل من الماء."
        },
        {
          "hanzi": "今天有点儿冷。",
          "pinyin": "jīntiān yǒudiǎnr lěng",
          "meaning_ar": "الجو بارد قليلًا اليوم."
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_091",
        "question_ar": "ما معنى 包子؟",
        "vocabId": "v3_w_0008",
        "options": [
          "يأكل",
          "حليب",
          "باوزي (عجينة محشوّة تُطهى على البخار)",
          "خبز"
        ],
        "correctIndex": 2
      },
      {
        "id": "v3_q_092",
        "question_ar": "ما معنى 喝؟",
        "vocabId": "v3_w_0078",
        "options": [
          "يطبخ",
          "طعام / وجبة",
          "أرز",
          "يشرب"
        ],
        "correctIndex": 3
      },
      {
        "id": "v3_q_093",
        "question_ar": "ما معنى 牛奶؟",
        "vocabId": "v3_w_0151",
        "options": [
          "حليب",
          "طعام / وجبة",
          "يطبخ",
          "تفاحة"
        ],
        "correctIndex": 0
      }
    ],
    "cultureCard": null
  },
  {
    "id": 10,
    "level": "HSK30_1",
    "title": "التسوق",
    "title_cn": "购物",
    "icon": "🛍️",
    "words": [
      {
        "id": "v3_w_0009",
        "hanzi": "杯子",
        "pinyin": "bēizi",
        "meaning_ar": "كوب",
        "audio": "audio/hsk30/杯子.wav",
        "example": {
          "hanzi": "一个杯子。",
          "pinyin": "yí ge bēizi",
          "meaning_ar": "كوب واحد."
        }
      },
      {
        "id": "v3_w_0010",
        "hanzi": "本",
        "pinyin": "běn",
        "meaning_ar": "(وحدة عدّ للكتب) — وبمعنى: في الأصل / هذا (فصيح)",
        "audio": "audio/hsk30/本.wav",
        "example": {
          "hanzi": "两本书。",
          "pinyin": "liǎng běn shū",
          "meaning_ar": "كتابان."
        }
      },
      {
        "id": "v3_w_0015",
        "hanzi": "不要",
        "pinyin": "búyào",
        "meaning_ar": "لا تفعل / لا أريد",
        "audio": "audio/hsk30/不要.wav",
        "example": {
          "hanzi": "不要说话。",
          "pinyin": "búyào shuōhuà",
          "meaning_ar": "لا تتكلم."
        }
      },
      {
        "id": "v3_w_0019",
        "hanzi": "超市",
        "pinyin": "chāoshì",
        "meaning_ar": "سوبرماركت",
        "audio": "audio/hsk30/超市.wav",
        "example": {
          "hanzi": "我去超市买水果。",
          "pinyin": "wǒ qù chāoshì mǎi shuǐguǒ",
          "meaning_ar": "أذهب إلى السوبرماركت لأشتري فاكهة."
        }
      },
      {
        "id": "v3_w_0033",
        "hanzi": "店",
        "pinyin": "diàn",
        "meaning_ar": "متجر",
        "audio": "audio/hsk30/店.wav",
        "example": {
          "hanzi": "这个店很大。",
          "pinyin": "zhège diàn hěn dà",
          "meaning_ar": "هذا المتجر كبير."
        }
      },
      {
        "id": "v3_w_0040",
        "hanzi": "东西",
        "pinyin": "dōngxi",
        "meaning_ar": "شيء / أغراض",
        "audio": "audio/hsk30/东西.wav",
        "example": {
          "hanzi": "买东西。",
          "pinyin": "mǎi dōngxi",
          "meaning_ar": "يشتري أغراضًا."
        }
      },
      {
        "id": "v3_w_0051",
        "hanzi": "饭店",
        "pinyin": "fàndiàn",
        "meaning_ar": "مطعم / فندق",
        "audio": "audio/hsk30/饭店.wav",
        "example": {
          "hanzi": "去饭店吃饭。",
          "pinyin": "qù fàndiàn chī fàn",
          "meaning_ar": "نذهب إلى المطعم لنأكل."
        }
      },
      {
        "id": "v3_w_0061",
        "hanzi": "给",
        "pinyin": "gěi",
        "meaning_ar": "يعطي / لـ",
        "audio": "audio/hsk30/给.wav",
        "example": {
          "hanzi": "我给你一本书。",
          "pinyin": "wǒ gěi nǐ yì běn shū",
          "meaning_ar": "سأعطيك كتابًا."
        }
      },
      {
        "id": "v3_w_0065",
        "hanzi": "贵",
        "pinyin": "guì",
        "meaning_ar": "غالٍ",
        "audio": "audio/hsk30/贵.wav",
        "example": {
          "hanzi": "这个太贵了。",
          "pinyin": "zhège tài guì le",
          "meaning_ar": "هذا غالٍ جدًا."
        }
      },
      {
        "id": "v3_w_0116",
        "hanzi": "买",
        "pinyin": "mǎi",
        "meaning_ar": "يشتري",
        "audio": "audio/hsk30/买.wav",
        "example": {
          "hanzi": "我想买苹果。",
          "pinyin": "wǒ xiǎng mǎi píngguǒ",
          "meaning_ar": "أريد أن أشتري تفاحًا."
        }
      },
      {
        "id": "v3_w_0117",
        "hanzi": "卖",
        "pinyin": "mài",
        "meaning_ar": "يبيع",
        "audio": "audio/hsk30/卖.wav",
        "example": {
          "hanzi": "这个店卖水果。",
          "pinyin": "zhège diàn mài shuǐguǒ",
          "meaning_ar": "هذا المتجر يبيع الفاكهة."
        }
      },
      {
        "id": "v3_w_0157",
        "hanzi": "便宜",
        "pinyin": "piányi",
        "meaning_ar": "رخيص",
        "audio": "audio/hsk30/便宜.wav",
        "example": {
          "hanzi": "这个很便宜。",
          "pinyin": "zhège hěn piányi",
          "meaning_ar": "هذا رخيص."
        }
      },
      {
        "id": "v3_w_0176",
        "hanzi": "商店",
        "pinyin": "shāngdiàn",
        "meaning_ar": "متجر",
        "audio": "audio/hsk30/商店.wav",
        "example": {
          "hanzi": "这个商店。",
          "pinyin": "zhège shāngdiàn",
          "meaning_ar": "هذا المتجر."
        }
      },
      {
        "id": "v3_w_0190",
        "hanzi": "书店",
        "pinyin": "shūdiàn",
        "meaning_ar": "مكتبة (لبيع الكتب)",
        "audio": "audio/hsk30/书店.wav",
        "example": {
          "hanzi": "我去书店买书。",
          "pinyin": "wǒ qù shūdiàn mǎi shū",
          "meaning_ar": "أذهب إلى المكتبة لأشتري كتابًا."
        }
      },
      {
        "id": "v3_w_0252",
        "hanzi": "要",
        "pinyin": "yào",
        "meaning_ar": "يريد / يجب",
        "audio": "audio/hsk30/要.wav",
        "example": {
          "hanzi": "我要走了。",
          "pinyin": "wǒ yào zǒu le",
          "meaning_ar": "يجب أن أذهب الآن."
        }
      }
    ],
    "grammar": {
      "title_ar": "太…了 للمبالغة",
      "pattern": "太 + صفة + 了",
      "explanation_ar": "تعني «…جدًا / أكثر من اللازم».",
      "examples": [
        {
          "hanzi": "太贵了！",
          "pinyin": "tài guì le",
          "meaning_ar": "غالٍ جدًا!"
        },
        {
          "hanzi": "太便宜了！",
          "pinyin": "tài piányi le",
          "meaning_ar": "رخيص جدًا!"
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_101",
        "question_ar": "ما معنى 杯子؟",
        "vocabId": "v3_w_0009",
        "options": [
          "رخيص",
          "يشتري",
          "يبيع",
          "كوب"
        ],
        "correctIndex": 3
      },
      {
        "id": "v3_q_102",
        "question_ar": "ما معنى 东西؟",
        "vocabId": "v3_w_0040",
        "options": [
          "شيء / أغراض",
          "كوب",
          "مكتبة (لبيع الكتب)",
          "متجر"
        ],
        "correctIndex": 0
      },
      {
        "id": "v3_q_103",
        "question_ar": "ما معنى 卖؟",
        "vocabId": "v3_w_0117",
        "options": [
          "لا تفعل / لا أريد",
          "يبيع",
          "غالٍ",
          "مطعم / فندق"
        ],
        "correctIndex": 1
      }
    ],
    "cultureCard": null
  },
  {
    "id": 11,
    "level": "HSK30_1",
    "title": "الأماكن",
    "title_cn": "地方",
    "icon": "🏫",
    "words": [
      {
        "id": "v3_w_0027",
        "hanzi": "大学",
        "pinyin": "dàxué",
        "meaning_ar": "جامعة",
        "audio": "audio/hsk30/大学.wav",
        "example": {
          "hanzi": "我在大学学习。",
          "pinyin": "wǒ zài dàxué xuéxí",
          "meaning_ar": "أدرس في الجامعة."
        }
      },
      {
        "id": "v3_w_0039",
        "hanzi": "电影院",
        "pinyin": "diànyǐngyuàn",
        "meaning_ar": "سينما",
        "audio": "audio/hsk30/电影院.wav",
        "example": {
          "hanzi": "我们去电影院。",
          "pinyin": "wǒmen qù diànyǐngyuàn",
          "meaning_ar": "نحن ذاهبون إلى السينما."
        }
      },
      {
        "id": "v3_w_0052",
        "hanzi": "房间",
        "pinyin": "fángjiān",
        "meaning_ar": "غرفة",
        "audio": "audio/hsk30/房间.wav",
        "example": {
          "hanzi": "我的房间很小。",
          "pinyin": "wǒ de fángjiān hěn xiǎo",
          "meaning_ar": "غرفتي صغيرة."
        }
      },
      {
        "id": "v3_w_0062",
        "hanzi": "公司",
        "pinyin": "gōngsī",
        "meaning_ar": "شركة",
        "audio": "audio/hsk30/公司.wav",
        "example": {
          "hanzi": "他在公司工作。",
          "pinyin": "tā zài gōngsī gōngzuò",
          "meaning_ar": "هو يعمل في الشركة."
        }
      },
      {
        "id": "v3_w_0066",
        "hanzi": "国",
        "pinyin": "guó",
        "meaning_ar": "دولة / بلد",
        "audio": "audio/hsk30/国.wav",
        "example": {
          "hanzi": "你是哪国人？",
          "pinyin": "nǐ shì nǎ guó rén",
          "meaning_ar": "من أيّ بلد أنت؟"
        }
      },
      {
        "id": "v3_w_0237",
        "hanzi": "小学",
        "pinyin": "xiǎoxué",
        "meaning_ar": "مدرسة ابتدائية",
        "audio": "audio/hsk30/小学.wav",
        "example": {
          "hanzi": "他在小学学习。",
          "pinyin": "tā zài xiǎoxué xuéxí",
          "meaning_ar": "هو في المرحلة الابتدائية."
        }
      },
      {
        "id": "v3_w_0251",
        "hanzi": "学校",
        "pinyin": "xuéxiào",
        "meaning_ar": "مدرسة",
        "audio": "audio/hsk30/学校.wav",
        "example": {
          "hanzi": "去学校。",
          "pinyin": "qù xuéxiào",
          "meaning_ar": "يذهب إلى المدرسة."
        }
      },
      {
        "id": "v3_w_0261",
        "hanzi": "医院",
        "pinyin": "yīyuàn",
        "meaning_ar": "مستشفى",
        "audio": "audio/hsk30/医院.wav",
        "example": {
          "hanzi": "去医院。",
          "pinyin": "qù yīyuàn",
          "meaning_ar": "يذهب إلى المستشفى."
        }
      },
      {
        "id": "v3_w_0289",
        "hanzi": "中国",
        "pinyin": "Zhōngguó",
        "meaning_ar": "الصين",
        "audio": "audio/hsk30/中国.wav",
        "example": {
          "hanzi": "我去中国。",
          "pinyin": "wǒ qù Zhōngguó",
          "meaning_ar": "أذهب إلى الصين."
        }
      },
      {
        "id": "v3_w_0292",
        "hanzi": "中学",
        "pinyin": "zhōngxué",
        "meaning_ar": "مدرسة إعدادية / ثانوية",
        "audio": "audio/hsk30/中学.wav",
        "example": {
          "hanzi": "我妹妹上中学。",
          "pinyin": "wǒ mèimei shàng zhōngxué",
          "meaning_ar": "أختي الصغرى في المرحلة الإعدادية."
        }
      }
    ],
    "grammar": {
      "title_ar": "المكان بـ 在",
      "pattern": "فاعل + 在 + مكان",
      "explanation_ar": "في إجابة «أين؟» تأتي 在 قبل المكان.",
      "examples": [
        {
          "hanzi": "我在学校。",
          "pinyin": "wǒ zài xuéxiào",
          "meaning_ar": "أنا في المدرسة."
        },
        {
          "hanzi": "他在医院。",
          "pinyin": "tā zài yīyuàn",
          "meaning_ar": "هو في المستشفى."
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_111",
        "question_ar": "ما معنى 大学؟",
        "vocabId": "v3_w_0027",
        "options": [
          "جامعة",
          "مدرسة إعدادية / ثانوية",
          "شركة",
          "سينما"
        ],
        "correctIndex": 0
      },
      {
        "id": "v3_q_112",
        "question_ar": "ما معنى 公司؟",
        "vocabId": "v3_w_0062",
        "options": [
          "مدرسة إعدادية / ثانوية",
          "شركة",
          "مستشفى",
          "الصين"
        ],
        "correctIndex": 1
      },
      {
        "id": "v3_q_113",
        "question_ar": "ما معنى 学校؟",
        "vocabId": "v3_w_0251",
        "options": [
          "الصين",
          "سينما",
          "مدرسة",
          "مستشفى"
        ],
        "correctIndex": 2
      }
    ],
    "cultureCard": null
  },
  {
    "id": 12,
    "level": "HSK30_1",
    "title": "كلمات الإشارة والسؤال عن المكان",
    "title_cn": "指示",
    "icon": "👉",
    "words": [
      {
        "id": "v3_w_0131",
        "hanzi": "哪",
        "pinyin": "nǎ",
        "meaning_ar": "أيّ",
        "audio": "audio/hsk30/哪.wav",
        "example": {
          "hanzi": "哪个好？",
          "pinyin": "nǎge hǎo",
          "meaning_ar": "أيّهما أفضل؟"
        }
      },
      {
        "id": "v3_w_0132",
        "hanzi": "那",
        "pinyin": "nà",
        "meaning_ar": "ذلك (للبعيد)",
        "audio": "audio/hsk30/那.wav",
        "example": {
          "hanzi": "那是他的车。",
          "pinyin": "nà shì tā de chē",
          "meaning_ar": "تلك سيارته."
        }
      },
      {
        "id": "v3_w_0133",
        "hanzi": "那边",
        "pinyin": "nàbiān",
        "meaning_ar": "هناك (تلك الناحية)",
        "audio": "audio/hsk30/那边.wav",
        "example": {
          "hanzi": "他在那边。",
          "pinyin": "tā zài nàbiān",
          "meaning_ar": "هو هناك."
        }
      },
      {
        "id": "v3_w_0134",
        "hanzi": "哪个",
        "pinyin": "nǎge",
        "meaning_ar": "أيّ واحد",
        "audio": "audio/hsk30/哪个.wav",
        "example": {
          "hanzi": "哪个是你的？",
          "pinyin": "nǎge shì nǐ de",
          "meaning_ar": "أيّهما لك؟"
        }
      },
      {
        "id": "v3_w_0135",
        "hanzi": "那个",
        "pinyin": "nàge",
        "meaning_ar": "ذلك / تلك (للبعيد)",
        "audio": "audio/hsk30/那个.wav",
        "example": {
          "hanzi": "那个人是谁？",
          "pinyin": "nàge rén shì shéi",
          "meaning_ar": "من ذلك الشخص؟"
        }
      },
      {
        "id": "v3_w_0136",
        "hanzi": "哪里",
        "pinyin": "nǎlǐ",
        "meaning_ar": "أين",
        "audio": "audio/hsk30/哪里.wav",
        "example": {
          "hanzi": "你住在哪里？",
          "pinyin": "nǐ zhù zài nǎlǐ",
          "meaning_ar": "أين تسكن؟"
        }
      },
      {
        "id": "v3_w_0137",
        "hanzi": "那里",
        "pinyin": "nàlǐ",
        "meaning_ar": "هناك",
        "audio": "audio/hsk30/那里.wav",
        "example": {
          "hanzi": "那里有一个超市。",
          "pinyin": "nàlǐ yǒu yí gè chāoshì",
          "meaning_ar": "يوجد هناك سوبرماركت."
        }
      },
      {
        "id": "v3_w_0138",
        "hanzi": "哪儿",
        "pinyin": "nǎr",
        "meaning_ar": "أين (بالمحكية)",
        "audio": "audio/hsk30/哪儿.wav",
        "example": {
          "hanzi": "你在哪儿？",
          "pinyin": "nǐ zài nǎr",
          "meaning_ar": "أين أنت؟"
        }
      },
      {
        "id": "v3_w_0139",
        "hanzi": "那儿",
        "pinyin": "nàr",
        "meaning_ar": "هناك (بالمحكية)",
        "audio": "audio/hsk30/那儿.wav",
        "example": {
          "hanzi": "你的书在那儿。",
          "pinyin": "nǐ de shū zài nàr",
          "meaning_ar": "كتابك هناك."
        }
      },
      {
        "id": "v3_w_0140",
        "hanzi": "哪些",
        "pinyin": "nǎxiē",
        "meaning_ar": "أيّ (للجمع)",
        "audio": "audio/hsk30/哪些.wav",
        "example": {
          "hanzi": "你要哪些？",
          "pinyin": "nǐ yào nǎxiē",
          "meaning_ar": "أيّ الأشياء تريد؟"
        }
      },
      {
        "id": "v3_w_0141",
        "hanzi": "那些",
        "pinyin": "nàxiē",
        "meaning_ar": "تلك (للجمع البعيد)",
        "audio": "audio/hsk30/那些.wav",
        "example": {
          "hanzi": "那些是我的朋友。",
          "pinyin": "nàxiē shì wǒ de péngyou",
          "meaning_ar": "أولئك أصدقائي."
        }
      },
      {
        "id": "v3_w_0279",
        "hanzi": "这",
        "pinyin": "zhè",
        "meaning_ar": "هذا",
        "audio": "audio/hsk30/这.wav",
        "example": {
          "hanzi": "这是我的书。",
          "pinyin": "zhè shì wǒ de shū",
          "meaning_ar": "هذا كتابي."
        }
      },
      {
        "id": "v3_w_0280",
        "hanzi": "这边",
        "pinyin": "zhèbiān",
        "meaning_ar": "هنا (هذه الناحية)",
        "audio": "audio/hsk30/这边.wav",
        "example": {
          "hanzi": "请到这边来。",
          "pinyin": "qǐng dào zhèbiān lái",
          "meaning_ar": "تفضّل إلى هنا."
        }
      },
      {
        "id": "v3_w_0281",
        "hanzi": "这个",
        "pinyin": "zhège",
        "meaning_ar": "هذا",
        "audio": "audio/hsk30/这个.wav",
        "example": {
          "hanzi": "这个是我的。",
          "pinyin": "zhège shì wǒ de",
          "meaning_ar": "هذا لي."
        }
      },
      {
        "id": "v3_w_0282",
        "hanzi": "这里",
        "pinyin": "zhèlǐ",
        "meaning_ar": "هنا",
        "audio": "audio/hsk30/这里.wav",
        "example": {
          "hanzi": "我住在这里。",
          "pinyin": "wǒ zhù zài zhèlǐ",
          "meaning_ar": "أسكن هنا."
        }
      },
      {
        "id": "v3_w_0283",
        "hanzi": "这儿",
        "pinyin": "zhèr",
        "meaning_ar": "هنا (بالمحكية)",
        "audio": "audio/hsk30/这儿.wav",
        "example": {
          "hanzi": "请坐这儿。",
          "pinyin": "qǐng zuò zhèr",
          "meaning_ar": "تفضّل بالجلوس هنا."
        }
      },
      {
        "id": "v3_w_0284",
        "hanzi": "这些",
        "pinyin": "zhèxiē",
        "meaning_ar": "هذه (للجمع)",
        "audio": "audio/hsk30/这些.wav",
        "example": {
          "hanzi": "这些是我的书。",
          "pinyin": "zhèxiē shì wǒ de shū",
          "meaning_ar": "هذه كتبي."
        }
      }
    ],
    "grammar": {
      "title_ar": "هذا وذاك وأين",
      "pattern": "这/那/哪 + 个 ；哪儿",
      "explanation_ar": "这 للقريب و那 للبعيد و哪 للسؤال. كلمة السؤال تبقى مكان الإجابة. وفي السؤال لا يتغير ترتيب الكلمات.",
      "examples": [
        {
          "hanzi": "你在哪儿？",
          "pinyin": "nǐ zài nǎr",
          "meaning_ar": "أين أنت؟"
        },
        {
          "hanzi": "那个很好。",
          "pinyin": "nàge hěn hǎo",
          "meaning_ar": "ذلك جيد جدًا."
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_121",
        "question_ar": "ما معنى 哪؟",
        "vocabId": "v3_w_0131",
        "options": [
          "هناك (بالمحكية)",
          "أيّ",
          "هذا",
          "هنا (هذه الناحية)"
        ],
        "correctIndex": 1
      },
      {
        "id": "v3_q_122",
        "question_ar": "ما معنى 哪里؟",
        "vocabId": "v3_w_0136",
        "options": [
          "أيّ واحد",
          "هنا (هذه الناحية)",
          "أين",
          "هذا"
        ],
        "correctIndex": 2
      },
      {
        "id": "v3_q_123",
        "question_ar": "ما معنى 这؟",
        "vocabId": "v3_w_0279",
        "options": [
          "ذلك / تلك (للبعيد)",
          "هذه (للجمع)",
          "أيّ (للجمع)",
          "هذا"
        ],
        "correctIndex": 3
      },
      {
        "id": "v3_q_253",
        "question_ar": "في السؤال، هل يتغير ترتيب الكلمات؟",
        "vocabId": null,
        "options": [
          "نعم يتغير تمامًا",
          "لا، كلمة السؤال تبقى مكان الإجابة",
          "يُضاف فقط 吗",
          "يصبح الفعل أولاً"
        ],
        "correctIndex": 1
      }
    ],
    "cultureCard": null
  },
  {
    "id": 13,
    "level": "HSK30_1",
    "title": "المكان والحركة",
    "title_cn": "方位",
    "icon": "🧭",
    "words": [
      {
        "id": "v3_w_0011",
        "hanzi": "边",
        "pinyin": "biān",
        "meaning_ar": "جانب / ناحية",
        "audio": "audio/hsk30/边.wav",
        "example": {
          "hanzi": "桌子边有一只猫。",
          "pinyin": "zhuōzi biān yǒu yì zhī māo",
          "meaning_ar": "بجانب الطاولة قطة."
        }
      },
      {
        "id": "v3_w_0029",
        "hanzi": "到",
        "pinyin": "dào",
        "meaning_ar": "يصل / إلى",
        "audio": "audio/hsk30/到.wav",
        "example": {
          "hanzi": "我到家了。",
          "pinyin": "wǒ dào jiā le",
          "meaning_ar": "وصلتُ إلى البيت."
        }
      },
      {
        "id": "v3_w_0080",
        "hanzi": "后",
        "pinyin": "hòu",
        "meaning_ar": "بعد / خلف",
        "audio": "audio/hsk30/后.wav",
        "example": {
          "hanzi": "午饭后我休息。",
          "pinyin": "wǔfàn hòu wǒ xiūxi",
          "meaning_ar": "أرتاح بعد الغداء."
        }
      },
      {
        "id": "v3_w_0082",
        "hanzi": "回",
        "pinyin": "huí",
        "meaning_ar": "يرجع",
        "audio": "audio/hsk30/回.wav",
        "example": {
          "hanzi": "回家。",
          "pinyin": "huí jiā",
          "meaning_ar": "يعود إلى البيت."
        }
      },
      {
        "id": "v3_w_0106",
        "hanzi": "来",
        "pinyin": "lái",
        "meaning_ar": "يأتي",
        "audio": "audio/hsk30/来.wav",
        "example": {
          "hanzi": "他来了。",
          "pinyin": "tā lái le",
          "meaning_ar": "لقد جاء."
        }
      },
      {
        "id": "v3_w_0110",
        "hanzi": "里",
        "pinyin": "lǐ",
        "meaning_ar": "داخل",
        "audio": "audio/hsk30/里.wav",
        "example": {
          "hanzi": "家里。",
          "pinyin": "jiā lǐ",
          "meaning_ar": "داخل البيت."
        }
      },
      {
        "id": "v3_w_0162",
        "hanzi": "前",
        "pinyin": "qián",
        "meaning_ar": "قبل / أمام",
        "audio": "audio/hsk30/前.wav",
        "example": {
          "hanzi": "吃饭前喝水。",
          "pinyin": "chīfàn qián hē shuǐ",
          "meaning_ar": "اشرب ماءً قبل الأكل."
        }
      },
      {
        "id": "v3_w_0167",
        "hanzi": "去",
        "pinyin": "qù",
        "meaning_ar": "يذهب",
        "audio": "audio/hsk30/去.wav",
        "example": {
          "hanzi": "去学校。",
          "pinyin": "qù xuéxiào",
          "meaning_ar": "يذهب إلى المدرسة."
        }
      },
      {
        "id": "v3_w_0174",
        "hanzi": "上",
        "pinyin": "shàng",
        "meaning_ar": "فوق",
        "audio": "audio/hsk30/上.wav",
        "example": {
          "hanzi": "桌子上。",
          "pinyin": "zhuōzi shàng",
          "meaning_ar": "فوق الطاولة."
        }
      },
      {
        "id": "v3_w_0212",
        "hanzi": "外",
        "pinyin": "wài",
        "meaning_ar": "خارج",
        "audio": "audio/hsk30/外.wav",
        "example": {
          "hanzi": "房间外有人。",
          "pinyin": "fángjiān wài yǒu rén",
          "meaning_ar": "يوجد شخص خارج الغرفة."
        }
      },
      {
        "id": "v3_w_0213",
        "hanzi": "外边",
        "pinyin": "wàibian",
        "meaning_ar": "الخارج",
        "audio": "audio/hsk30/外边.wav",
        "example": {
          "hanzi": "外边下雨了。",
          "pinyin": "wàibian xià yǔ le",
          "meaning_ar": "تمطر في الخارج."
        }
      },
      {
        "id": "v3_w_0226",
        "hanzi": "下",
        "pinyin": "xià",
        "meaning_ar": "تحت",
        "audio": "audio/hsk30/下.wav",
        "example": {
          "hanzi": "桌子下。",
          "pinyin": "zhuōzi xià",
          "meaning_ar": "تحت الطاولة."
        }
      },
      {
        "id": "v3_w_0271",
        "hanzi": "在",
        "pinyin": "zài",
        "meaning_ar": "يوجد في / في",
        "audio": "audio/hsk30/在.wav",
        "example": {
          "hanzi": "我在家。",
          "pinyin": "wǒ zài jiā",
          "meaning_ar": "أنا في البيت."
        }
      }
    ],
    "grammar": {
      "title_ar": "ظروف المكان",
      "pattern": "اسم + 上/里/外/后",
      "explanation_ar": "كلمة الموقع تأتي بعد الاسم عكس العربية.",
      "examples": [
        {
          "hanzi": "桌子上",
          "pinyin": "zhuōzi shang",
          "meaning_ar": "على الطاولة"
        },
        {
          "hanzi": "房间里",
          "pinyin": "fángjiān li",
          "meaning_ar": "داخل الغرفة"
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_131",
        "question_ar": "ما معنى 边؟",
        "vocabId": "v3_w_0011",
        "options": [
          "يصل / إلى",
          "يرجع",
          "جانب / ناحية",
          "الخارج"
        ],
        "correctIndex": 2
      },
      {
        "id": "v3_q_132",
        "question_ar": "ما معنى 来؟",
        "vocabId": "v3_w_0106",
        "options": [
          "يرجع",
          "تحت",
          "بعد / خلف",
          "يأتي"
        ],
        "correctIndex": 3
      },
      {
        "id": "v3_q_133",
        "question_ar": "ما معنى 上؟",
        "vocabId": "v3_w_0174",
        "options": [
          "فوق",
          "تحت",
          "يأتي",
          "الخارج"
        ],
        "correctIndex": 0
      }
    ],
    "cultureCard": null
  },
  {
    "id": 14,
    "level": "HSK30_1",
    "title": "المواصلات والبيت",
    "title_cn": "交通",
    "icon": "🚕",
    "words": [
      {
        "id": "v3_w_0020",
        "hanzi": "车",
        "pinyin": "chē",
        "meaning_ar": "سيارة",
        "audio": "audio/hsk30/车.wav",
        "example": {
          "hanzi": "他的车很大。",
          "pinyin": "tā de chē hěn dà",
          "meaning_ar": "سيارته كبيرة."
        }
      },
      {
        "id": "v3_w_0022",
        "hanzi": "出租车",
        "pinyin": "chūzūchē",
        "meaning_ar": "سيارة أجرة (تاكسي)",
        "audio": "audio/hsk30/出租车.wav",
        "example": {
          "hanzi": "坐出租车。",
          "pinyin": "zuò chūzūchē",
          "meaning_ar": "يركب سيارة أجرة."
        }
      },
      {
        "id": "v3_w_0054",
        "hanzi": "飞机",
        "pinyin": "fēijī",
        "meaning_ar": "طائرة",
        "audio": "audio/hsk30/飞机.wav",
        "example": {
          "hanzi": "坐飞机。",
          "pinyin": "zuò fēijī",
          "meaning_ar": "يركب الطائرة."
        }
      },
      {
        "id": "v3_w_0083",
        "hanzi": "火车",
        "pinyin": "huǒchē",
        "meaning_ar": "قطار",
        "audio": "audio/hsk30/火车.wav",
        "example": {
          "hanzi": "火车站在哪儿？",
          "pinyin": "huǒchēzhàn zài nǎr",
          "meaning_ar": "أين محطة القطار؟"
        }
      },
      {
        "id": "v3_w_0097",
        "hanzi": "开",
        "pinyin": "kāi",
        "meaning_ar": "يفتح / يقود",
        "audio": "audio/hsk30/开.wav",
        "example": {
          "hanzi": "开车。",
          "pinyin": "kāi chē",
          "meaning_ar": "يقود سيارة."
        }
      },
      {
        "id": "v3_w_0098",
        "hanzi": "开车",
        "pinyin": "kāichē",
        "meaning_ar": "يقود سيارة",
        "audio": "audio/hsk30/开车.wav",
        "example": {
          "hanzi": "我不会开车。",
          "pinyin": "wǒ bú huì kāichē",
          "meaning_ar": "لا أعرف قيادة السيارة."
        }
      },
      {
        "id": "v3_w_0262",
        "hanzi": "椅子",
        "pinyin": "yǐzi",
        "meaning_ar": "كرسي",
        "audio": "audio/hsk30/椅子.wav",
        "example": {
          "hanzi": "坐在椅子上。",
          "pinyin": "zuò zài yǐzi shàng",
          "meaning_ar": "جالس على الكرسي."
        }
      },
      {
        "id": "v3_w_0294",
        "hanzi": "住",
        "pinyin": "zhù",
        "meaning_ar": "يسكن",
        "audio": "audio/hsk30/住.wav",
        "example": {
          "hanzi": "你住在哪儿？",
          "pinyin": "nǐ zhù zài nǎr",
          "meaning_ar": "أين تسكن؟"
        }
      },
      {
        "id": "v3_w_0295",
        "hanzi": "桌子",
        "pinyin": "zhuōzi",
        "meaning_ar": "طاولة",
        "audio": "audio/hsk30/桌子.wav",
        "example": {
          "hanzi": "一张桌子。",
          "pinyin": "yì zhāng zhuōzi",
          "meaning_ar": "طاولة واحدة."
        }
      },
      {
        "id": "v3_w_0298",
        "hanzi": "坐",
        "pinyin": "zuò",
        "meaning_ar": "يجلس / يركب",
        "audio": "audio/hsk30/坐.wav",
        "example": {
          "hanzi": "请坐。",
          "pinyin": "qǐng zuò",
          "meaning_ar": "تفضّل بالجلوس."
        }
      }
    ],
    "grammar": {
      "title_ar": "وسيلة المواصلات",
      "pattern": "坐 + وسيلة + 去/来 + مكان",
      "explanation_ar": "الوسيلة تُذكر قبل الذهاب.",
      "examples": [
        {
          "hanzi": "我坐飞机去中国。",
          "pinyin": "wǒ zuò fēijī qù Zhōngguó",
          "meaning_ar": "أذهب إلى الصين بالطائرة."
        },
        {
          "hanzi": "他开车回家。",
          "pinyin": "tā kāichē huí jiā",
          "meaning_ar": "يعود إلى البيت بالسيارة."
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_141",
        "question_ar": "ما معنى 车؟",
        "vocabId": "v3_w_0020",
        "options": [
          "يفتح / يقود",
          "سيارة أجرة (تاكسي)",
          "طائرة",
          "سيارة"
        ],
        "correctIndex": 3
      },
      {
        "id": "v3_q_142",
        "question_ar": "ما معنى 火车؟",
        "vocabId": "v3_w_0083",
        "options": [
          "قطار",
          "سيارة أجرة (تاكسي)",
          "طائرة",
          "سيارة"
        ],
        "correctIndex": 0
      },
      {
        "id": "v3_q_143",
        "question_ar": "ما معنى 椅子؟",
        "vocabId": "v3_w_0262",
        "options": [
          "طاولة",
          "كرسي",
          "يجلس / يركب",
          "قطار"
        ],
        "correctIndex": 1
      }
    ],
    "cultureCard": null
  },
  {
    "id": 15,
    "level": "HSK30_1",
    "title": "الروتين اليومي",
    "title_cn": "日常",
    "icon": "🌅",
    "words": [
      {
        "id": "v3_w_0042",
        "hanzi": "读",
        "pinyin": "dú",
        "meaning_ar": "يقرأ (بصوت)",
        "audio": "audio/hsk30/读.wav",
        "example": {
          "hanzi": "读书。",
          "pinyin": "dú shū",
          "meaning_ar": "يقرأ كتابًا."
        }
      },
      {
        "id": "v3_w_0043",
        "hanzi": "读书",
        "pinyin": "dúshū",
        "meaning_ar": "يدرس / يقرأ الكتب",
        "audio": "audio/hsk30/读书.wav",
        "example": {
          "hanzi": "他在读书。",
          "pinyin": "tā zài dúshū",
          "meaning_ar": "هو يدرس."
        }
      },
      {
        "id": "v3_w_0063",
        "hanzi": "工作",
        "pinyin": "gōngzuò",
        "meaning_ar": "يعمل / عمل",
        "audio": "audio/hsk30/工作.wav",
        "example": {
          "hanzi": "我在工作。",
          "pinyin": "wǒ zài gōngzuò",
          "meaning_ar": "أنا أعمل الآن."
        }
      },
      {
        "id": "v3_w_0070",
        "hanzi": "汉字",
        "pinyin": "hànzì",
        "meaning_ar": "الحروف الصينية",
        "audio": "audio/hsk30/汉字.wav",
        "example": {
          "hanzi": "我在学汉字。",
          "pinyin": "wǒ zài xué hànzì",
          "meaning_ar": "أتعلّم الحروف الصينية."
        }
      },
      {
        "id": "v3_w_0102",
        "hanzi": "课",
        "pinyin": "kè",
        "meaning_ar": "حصّة / درس",
        "audio": "audio/hsk30/课.wav",
        "example": {
          "hanzi": "今天我有课。",
          "pinyin": "jīntiān wǒ yǒu kè",
          "meaning_ar": "لديّ حصّة اليوم."
        }
      },
      {
        "id": "v3_w_0161",
        "hanzi": "起床",
        "pinyin": "qǐchuáng",
        "meaning_ar": "يستيقظ من النوم",
        "audio": "audio/hsk30/起床.wav",
        "example": {
          "hanzi": "我七点起床。",
          "pinyin": "wǒ qī diǎn qǐchuáng",
          "meaning_ar": "أستيقظ في السابعة."
        }
      },
      {
        "id": "v3_w_0175",
        "hanzi": "上班",
        "pinyin": "shàngbān",
        "meaning_ar": "يذهب إلى العمل",
        "audio": "audio/hsk30/上班.wav",
        "example": {
          "hanzi": "我八点上班。",
          "pinyin": "wǒ bā diǎn shàngbān",
          "meaning_ar": "أذهب إلى العمل في الثامنة."
        }
      },
      {
        "id": "v3_w_0177",
        "hanzi": "上课",
        "pinyin": "shàngkè",
        "meaning_ar": "يحضر حصّة",
        "audio": "audio/hsk30/上课.wav",
        "example": {
          "hanzi": "我们九点上课。",
          "pinyin": "wǒmen jiǔ diǎn shàngkè",
          "meaning_ar": "حصّتنا تبدأ في التاسعة."
        }
      },
      {
        "id": "v3_w_0179",
        "hanzi": "上学",
        "pinyin": "shàngxué",
        "meaning_ar": "يذهب إلى المدرسة",
        "audio": "audio/hsk30/上学.wav",
        "example": {
          "hanzi": "孩子们去上学。",
          "pinyin": "háizimen qù shàngxué",
          "meaning_ar": "الأطفال ذاهبون إلى المدرسة."
        }
      },
      {
        "id": "v3_w_0183",
        "hanzi": "事",
        "pinyin": "shì",
        "meaning_ar": "أمر / شأن",
        "audio": "audio/hsk30/事.wav",
        "example": {
          "hanzi": "我有事。",
          "pinyin": "wǒ yǒu shì",
          "meaning_ar": "لديّ ارتباط."
        }
      },
      {
        "id": "v3_w_0192",
        "hanzi": "睡",
        "pinyin": "shuì",
        "meaning_ar": "ينام",
        "audio": "audio/hsk30/睡.wav",
        "example": {
          "hanzi": "我十点睡。",
          "pinyin": "wǒ shí diǎn shuì",
          "meaning_ar": "أنام في العاشرة."
        }
      },
      {
        "id": "v3_w_0195",
        "hanzi": "睡觉",
        "pinyin": "shuìjiào",
        "meaning_ar": "ينام",
        "audio": "audio/hsk30/睡觉.wav",
        "example": {
          "hanzi": "我要睡觉了。",
          "pinyin": "wǒ yào shuìjiào le",
          "meaning_ar": "سأنام الآن."
        }
      },
      {
        "id": "v3_w_0227",
        "hanzi": "下班",
        "pinyin": "xiàbān",
        "meaning_ar": "ينهي العمل",
        "audio": "audio/hsk30/下班.wav",
        "example": {
          "hanzi": "我六点下班。",
          "pinyin": "wǒ liù diǎn xiàbān",
          "meaning_ar": "أنهي عملي في السادسة."
        }
      },
      {
        "id": "v3_w_0228",
        "hanzi": "下课",
        "pinyin": "xiàkè",
        "meaning_ar": "تنتهي الحصّة",
        "audio": "audio/hsk30/下课.wav",
        "example": {
          "hanzi": "十点下课。",
          "pinyin": "shí diǎn xiàkè",
          "meaning_ar": "تنتهي الحصّة في العاشرة."
        }
      },
      {
        "id": "v3_w_0240",
        "hanzi": "写",
        "pinyin": "xiě",
        "meaning_ar": "يكتب",
        "audio": "audio/hsk30/写.wav",
        "example": {
          "hanzi": "我写汉字。",
          "pinyin": "wǒ xiě hànzì",
          "meaning_ar": "أكتب الحروف الصينية."
        }
      },
      {
        "id": "v3_w_0246",
        "hanzi": "休息",
        "pinyin": "xiūxi",
        "meaning_ar": "يرتاح / إجازة",
        "audio": "audio/hsk30/休息.wav",
        "example": {
          "hanzi": "我想休息。",
          "pinyin": "wǒ xiǎng xiūxi",
          "meaning_ar": "أريد أن أرتاح."
        }
      },
      {
        "id": "v3_w_0247",
        "hanzi": "学",
        "pinyin": "xué",
        "meaning_ar": "يتعلّم",
        "audio": "audio/hsk30/学.wav",
        "example": {
          "hanzi": "我想学汉语。",
          "pinyin": "wǒ xiǎng xué hànyǔ",
          "meaning_ar": "أريد أن أتعلّم الصينية."
        }
      },
      {
        "id": "v3_w_0250",
        "hanzi": "学习",
        "pinyin": "xuéxí",
        "meaning_ar": "يدرس / يتعلّم",
        "audio": "audio/hsk30/学习.wav",
        "example": {
          "hanzi": "学习汉语。",
          "pinyin": "xuéxí Hànyǔ",
          "meaning_ar": "يتعلّم الصينية."
        }
      },
      {
        "id": "v3_w_0296",
        "hanzi": "字",
        "pinyin": "zì",
        "meaning_ar": "حرف / كلمة مكتوبة",
        "audio": "audio/hsk30/字.wav",
        "example": {
          "hanzi": "汉字。",
          "pinyin": "Hànzì",
          "meaning_ar": "الحرف الصيني."
        }
      }
    ],
    "grammar": {
      "title_ar": "المكان قبل الفعل + الأفعال المنفصلة (离合词)",
      "pattern": "在 + مكان + فعل  /  فعل + مفعول  (يمكن فصلها)",
      "explanation_ar": "مكان حدوث الفعل يأتي قبل الفعل. بعض الأفعال مثل 睡觉، 说话، 上班، 下课، 生病 يمكن فصل جزأيها وإدخال كلمات بينهما (مثل عدد أو صفة).",
      "examples": [
        {
          "hanzi": "我在家学习。",
          "pinyin": "wǒ zài jiā xuéxí",
          "meaning_ar": "أدرس في البيت."
        },
        {
          "hanzi": "她在房间里睡觉。",
          "pinyin": "tā zài fángjiān li shuìjiào",
          "meaning_ar": "تنام في الغرفة."
        },
        {
          "hanzi": "我睡了八个小时觉。",
          "pinyin": "wǒ shuìle bā ge xiǎoshí jiào",
          "meaning_ar": "نمت ثماني ساعات."
        },
        {
          "hanzi": "他说了很长时间话。",
          "pinyin": "tā shuōle hěn cháng shíjiān huà",
          "meaning_ar": "تكلم لفترة طويلة."
        },
        {
          "hanzi": "我上了三天班。",
          "pinyin": "wǒ shàng le sān tiān bān",
          "meaning_ar": "عملت ثلاثة أيام."
        },
        {
          "hanzi": "他生了病。",
          "pinyin": "tā shēng le bìng",
          "meaning_ar": "مرض."
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_151",
        "question_ar": "ما معنى 读؟",
        "vocabId": "v3_w_0042",
        "options": [
          "يقرأ (بصوت)",
          "ينام",
          "يحضر حصّة",
          "الحروف الصينية"
        ],
        "correctIndex": 0
      },
      {
        "id": "v3_q_152",
        "question_ar": "ما معنى 上班؟",
        "vocabId": "v3_w_0175",
        "options": [
          "ينام",
          "يذهب إلى العمل",
          "يذهب إلى المدرسة",
          "يعمل / عمل"
        ],
        "correctIndex": 1
      },
      {
        "id": "v3_q_153",
        "question_ar": "ما معنى 下班؟",
        "vocabId": "v3_w_0227",
        "options": [
          "يعمل / عمل",
          "يذهب إلى المدرسة",
          "ينهي العمل",
          "يستيقظ من النوم"
        ],
        "correctIndex": 2
      },
      {
        "id": "v3_q_241",
        "question_ar": "أي جملة تستخدم فعل منفصل بشكل صحيح؟",
        "vocabId": null,
        "options": [
          "我睡觉了八小时",
          "我睡了八个小时觉",
          "我八小时睡觉",
          "睡觉我八小时"
        ],
        "correctIndex": 1
      },
      {
        "id": "v3_q_242",
        "question_ar": "ما معنى 离合词؟",
        "vocabId": null,
        "options": [
          "أفعال لا تنفصل",
          "أفعال يمكن فصل جزأيها",
          "صفات",
          "ضمائر"
        ],
        "correctIndex": 1
      },
      {
        "id": "v3_q_243",
        "question_ar": "أي من التالي فعل منفصل؟",
        "vocabId": null,
        "options": [
          "吃饭",
          "好看",
          "大学",
          "中国"
        ],
        "correctIndex": 0
      }
    ],
    "cultureCard": null
  },
  {
    "id": 16,
    "level": "HSK30_1",
    "title": "الكلام والسمع",
    "title_cn": "语言",
    "icon": "💬",
    "words": [
      {
        "id": "v3_w_0069",
        "hanzi": "汉语",
        "pinyin": "Hànyǔ",
        "meaning_ar": "اللغة الصينية",
        "audio": "audio/hsk30/汉语.wav",
        "example": {
          "hanzi": "学习汉语。",
          "pinyin": "xuéxí Hànyǔ",
          "meaning_ar": "يتعلّم الصينية."
        }
      },
      {
        "id": "v3_w_0096",
        "hanzi": "觉得",
        "pinyin": "juéde",
        "meaning_ar": "يشعر أنّ / يعتقد",
        "audio": "audio/hsk30/觉得.wav",
        "example": {
          "hanzi": "我觉得很好吃。",
          "pinyin": "wǒ juéde hěn hǎochī",
          "meaning_ar": "أشعر أنه لذيذ جدًا."
        }
      },
      {
        "id": "v3_w_0099",
        "hanzi": "看",
        "pinyin": "kàn",
        "meaning_ar": "ينظر / يشاهد / يقرأ — وبقراءة kān: يحرس / يعتني بـ",
        "audio": "audio/hsk30/看.wav",
        "example": {
          "hanzi": "看电视。",
          "pinyin": "kàn diànshì",
          "meaning_ar": "يشاهد التلفاز."
        }
      },
      {
        "id": "v3_w_0101",
        "hanzi": "看见",
        "pinyin": "kànjiàn",
        "meaning_ar": "يرى (يلمح)",
        "audio": "audio/hsk30/看见.wav",
        "example": {
          "hanzi": "我看见他了。",
          "pinyin": "wǒ kànjiàn tā le",
          "meaning_ar": "رأيتُه."
        }
      },
      {
        "id": "v3_w_0196",
        "hanzi": "说",
        "pinyin": "shuō",
        "meaning_ar": "يقول / يتكلّم",
        "audio": "audio/hsk30/说.wav",
        "example": {
          "hanzi": "说汉语。",
          "pinyin": "shuō Hànyǔ",
          "meaning_ar": "يتكلّم الصينية."
        }
      },
      {
        "id": "v3_w_0197",
        "hanzi": "说话",
        "pinyin": "shuōhuà",
        "meaning_ar": "يتكلّم",
        "audio": "audio/hsk30/说话.wav",
        "example": {
          "hanzi": "他不说话。",
          "pinyin": "tā bù shuōhuà",
          "meaning_ar": "هو لا يتكلّم."
        }
      },
      {
        "id": "v3_w_0209",
        "hanzi": "听",
        "pinyin": "tīng",
        "meaning_ar": "يستمع",
        "audio": "audio/hsk30/听.wav",
        "example": {
          "hanzi": "听音乐。",
          "pinyin": "tīng yīnyuè",
          "meaning_ar": "يستمع إلى الموسيقى."
        }
      },
      {
        "id": "v3_w_0210",
        "hanzi": "听见",
        "pinyin": "tīngjiàn",
        "meaning_ar": "يسمع (يصل إليه الصوت)",
        "audio": "audio/hsk30/听见.wav",
        "example": {
          "hanzi": "我听见他说话。",
          "pinyin": "wǒ tīngjiàn tā shuōhuà",
          "meaning_ar": "سمعتُه يتكلّم."
        }
      },
      {
        "id": "v3_w_0219",
        "hanzi": "问",
        "pinyin": "wèn",
        "meaning_ar": "يسأل",
        "audio": "audio/hsk30/问.wav",
        "example": {
          "hanzi": "我想问你一个问题。",
          "pinyin": "wǒ xiǎng wèn nǐ yí gè wèntí",
          "meaning_ar": "أريد أن أسألك سؤالًا."
        }
      },
      {
        "id": "v3_w_0220",
        "hanzi": "问题",
        "pinyin": "wèntí",
        "meaning_ar": "سؤال / مشكلة",
        "audio": "audio/hsk30/问题.wav",
        "example": {
          "hanzi": "没问题。",
          "pinyin": "méi wèntí",
          "meaning_ar": "لا مشكلة."
        }
      },
      {
        "id": "v3_w_0278",
        "hanzi": "找",
        "pinyin": "zhǎo",
        "meaning_ar": "يبحث عن",
        "audio": "audio/hsk30/找.wav",
        "example": {
          "hanzi": "我在找手机。",
          "pinyin": "wǒ zài zhǎo shǒujī",
          "meaning_ar": "أبحث عن هاتفي."
        }
      },
      {
        "id": "v3_w_0288",
        "hanzi": "知道",
        "pinyin": "zhīdào",
        "meaning_ar": "يعرف",
        "audio": "audio/hsk30/知道.wav",
        "example": {
          "hanzi": "我知道。",
          "pinyin": "wǒ zhīdào",
          "meaning_ar": "أعرف."
        }
      },
      {
        "id": "v3_w_0290",
        "hanzi": "中文",
        "pinyin": "zhōngwén",
        "meaning_ar": "اللغة الصينية",
        "audio": "audio/hsk30/中文.wav",
        "example": {
          "hanzi": "你会说中文吗？",
          "pinyin": "nǐ huì shuō zhōngwén ma",
          "meaning_ar": "هل تتكلّم الصينية؟"
        }
      }
    ],
    "grammar": {
      "title_ar": "تكرار الفعل",
      "pattern": "فعل + فعل",
      "explanation_ar": "تكرار الفعل يخفف الطلب: «جرّب أن… قليلًا».",
      "examples": [
        {
          "hanzi": "你看看。",
          "pinyin": "nǐ kànkan",
          "meaning_ar": "ألقِ نظرة."
        },
        {
          "hanzi": "我问问老师。",
          "pinyin": "wǒ wènwen lǎoshī",
          "meaning_ar": "سأسأل المعلم."
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_161",
        "question_ar": "ما معنى 汉语؟",
        "vocabId": "v3_w_0069",
        "options": [
          "يقول / يتكلّم",
          "اللغة الصينية",
          "يبحث عن",
          "يرى (يلمح)"
        ],
        "correctIndex": 1
      },
      {
        "id": "v3_q_162",
        "question_ar": "ما معنى 说؟",
        "vocabId": "v3_w_0196",
        "options": [
          "يستمع",
          "اللغة الصينية",
          "يقول / يتكلّم",
          "يرى (يلمح)"
        ],
        "correctIndex": 2
      },
      {
        "id": "v3_q_163",
        "question_ar": "ما معنى 问؟",
        "vocabId": "v3_w_0219",
        "options": [
          "يقول / يتكلّم",
          "اللغة الصينية",
          "يتكلّم",
          "يسأل"
        ],
        "correctIndex": 3
      }
    ],
    "cultureCard": null
  },
  {
    "id": 17,
    "level": "HSK30_1",
    "title": "الترفيه والإلكترونيات",
    "title_cn": "娱乐",
    "icon": "🎬",
    "words": [
      {
        "id": "v3_w_0001",
        "hanzi": "爱",
        "pinyin": "ài",
        "meaning_ar": "يحبّ (حبًّا عميقًا)",
        "audio": "audio/hsk30/爱.wav",
        "example": {
          "hanzi": "我爱你。",
          "pinyin": "wǒ ài nǐ",
          "meaning_ar": "أحبّك."
        }
      },
      {
        "id": "v3_w_0018",
        "hanzi": "唱",
        "pinyin": "chàng",
        "meaning_ar": "يغنّي",
        "audio": "audio/hsk30/唱.wav",
        "example": {
          "hanzi": "她喜欢唱歌。",
          "pinyin": "tā xǐhuan chàng gē",
          "meaning_ar": "هي تحبّ الغناء."
        }
      },
      {
        "id": "v3_w_0025",
        "hanzi": "打电话",
        "pinyin": "dǎ diànhuà",
        "meaning_ar": "يتّصل هاتفيًا",
        "audio": "audio/hsk30/打电话.wav",
        "example": {
          "hanzi": "给我打电话。",
          "pinyin": "gěi wǒ dǎ diànhuà",
          "meaning_ar": "اتصل بي."
        }
      },
      {
        "id": "v3_w_0035",
        "hanzi": "电话",
        "pinyin": "diànhuà",
        "meaning_ar": "هاتف",
        "audio": "audio/hsk30/电话.wav",
        "example": {
          "hanzi": "我的电话在这儿。",
          "pinyin": "wǒ de diànhuà zài zhèr",
          "meaning_ar": "هاتفي هنا."
        }
      },
      {
        "id": "v3_w_0036",
        "hanzi": "电脑",
        "pinyin": "diànnǎo",
        "meaning_ar": "حاسوب",
        "audio": "audio/hsk30/电脑.wav",
        "example": {
          "hanzi": "用电脑。",
          "pinyin": "yòng diànnǎo",
          "meaning_ar": "يستخدم الحاسوب."
        }
      },
      {
        "id": "v3_w_0037",
        "hanzi": "电视",
        "pinyin": "diànshì",
        "meaning_ar": "تلفاز",
        "audio": "audio/hsk30/电视.wav",
        "example": {
          "hanzi": "看电视。",
          "pinyin": "kàn diànshì",
          "meaning_ar": "يشاهد التلفاز."
        }
      },
      {
        "id": "v3_w_0038",
        "hanzi": "电影",
        "pinyin": "diànyǐng",
        "meaning_ar": "فيلم",
        "audio": "audio/hsk30/电影.wav",
        "example": {
          "hanzi": "看电影。",
          "pinyin": "kàn diànyǐng",
          "meaning_ar": "يشاهد فيلمًا."
        }
      },
      {
        "id": "v3_w_0059",
        "hanzi": "歌",
        "pinyin": "gē",
        "meaning_ar": "أغنية",
        "audio": "audio/hsk30/歌.wav",
        "example": {
          "hanzi": "我喜欢这个歌。",
          "pinyin": "wǒ xǐhuan zhège gē",
          "meaning_ar": "أحب هذه الأغنية."
        }
      },
      {
        "id": "v3_w_0188",
        "hanzi": "手机",
        "pinyin": "shǒujī",
        "meaning_ar": "هاتف محمول",
        "audio": "audio/hsk30/手机.wav",
        "example": {
          "hanzi": "我的手机没电了。",
          "pinyin": "wǒ de shǒujī méi diàn le",
          "meaning_ar": "نفدت بطارية هاتفي."
        }
      },
      {
        "id": "v3_w_0189",
        "hanzi": "书",
        "pinyin": "shū",
        "meaning_ar": "كتاب",
        "audio": "audio/hsk30/书.wav",
        "example": {
          "hanzi": "一本书。",
          "pinyin": "yì běn shū",
          "meaning_ar": "كتاب واحد."
        }
      },
      {
        "id": "v3_w_0215",
        "hanzi": "玩",
        "pinyin": "wán",
        "meaning_ar": "يلعب / يتسلّى",
        "audio": "audio/hsk30/玩.wav",
        "example": {
          "hanzi": "孩子们在玩。",
          "pinyin": "háizimen zài wán",
          "meaning_ar": "الأطفال يلعبون."
        }
      },
      {
        "id": "v3_w_0225",
        "hanzi": "喜欢",
        "pinyin": "xǐhuan",
        "meaning_ar": "يحبّ",
        "audio": "audio/hsk30/喜欢.wav",
        "example": {
          "hanzi": "我喜欢中国菜。",
          "pinyin": "wǒ xǐhuan Zhōngguó cài",
          "meaning_ar": "أحب الطعام الصيني."
        }
      },
      {
        "id": "v3_w_0233",
        "hanzi": "想",
        "pinyin": "xiǎng",
        "meaning_ar": "يريد / يفكّر",
        "audio": "audio/hsk30/想.wav",
        "example": {
          "hanzi": "我想去中国。",
          "pinyin": "wǒ xiǎng qù Zhōngguó",
          "meaning_ar": "أريد الذهاب إلى الصين."
        }
      }
    ],
    "grammar": {
      "title_ar": "喜欢 / 想 / 会 / 能 / 可以",
      "pattern": "喜欢/想/会/能/可以 + فعل",
      "explanation_ar": "喜欢 للحب والهواية. 想 للرغبة. 会 = يعرف كيف (مهارة مكتسبة). 能 = يستطيع (قدرة أو ظرف). 可以 = يجوز / مسموح.",
      "examples": [
        {
          "hanzi": "我喜欢看书。",
          "pinyin": "wǒ xǐhuan kàn shū",
          "meaning_ar": "أحب القراءة."
        },
        {
          "hanzi": "我想看电影。",
          "pinyin": "wǒ xiǎng kàn diànyǐng",
          "meaning_ar": "أريد مشاهدة فيلم."
        },
        {
          "hanzi": "我会说汉语。",
          "pinyin": "wǒ huì shuō Hànyǔ",
          "meaning_ar": "أعرف التحدث بالصينية."
        },
        {
          "hanzi": "我今天能去。",
          "pinyin": "wǒ jīntiān néng qù",
          "meaning_ar": "أستطيع الذهاب اليوم."
        },
        {
          "hanzi": "我可以进来吗？",
          "pinyin": "wǒ kěyǐ jìnlái ma",
          "meaning_ar": "هل يمكنني الدخول؟"
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_171",
        "question_ar": "ما معنى 爱؟",
        "vocabId": "v3_w_0001",
        "options": [
          "يحبّ",
          "يتّصل هاتفيًا",
          "يحبّ (حبًّا عميقًا)",
          "كتاب"
        ],
        "correctIndex": 2
      },
      {
        "id": "v3_q_172",
        "question_ar": "ما معنى 电脑؟",
        "vocabId": "v3_w_0036",
        "options": [
          "تلفاز",
          "كتاب",
          "هاتف محمول",
          "حاسوب"
        ],
        "correctIndex": 3
      },
      {
        "id": "v3_q_173",
        "question_ar": "ما معنى 手机؟",
        "vocabId": "v3_w_0188",
        "options": [
          "هاتف محمول",
          "تلفاز",
          "هاتف",
          "فيلم"
        ],
        "correctIndex": 0
      }
    ],
    "cultureCard": null
  },
  {
    "id": 18,
    "level": "HSK30_1",
    "title": "الأفعال المساعدة وأدوات السؤال",
    "title_cn": "助动词",
    "icon": "❓",
    "words": [
      {
        "id": "v3_w_0003",
        "hanzi": "吧",
        "pinyin": "ba",
        "meaning_ar": "أداة اقتراح في آخر الجملة (مثل \"هيا\")",
        "audio": "audio/hsk30/吧.wav",
        "example": {
          "hanzi": "我们去商店吧。",
          "pinyin": "wǒmen qù shāngdiàn ba",
          "meaning_ar": "هيا نذهب إلى المتجر."
        }
      },
      {
        "id": "v3_w_0081",
        "hanzi": "会",
        "pinyin": "huì",
        "meaning_ar": "يعرف / يستطيع (بالتعلّم) / اجتماع (اسم)",
        "audio": "audio/hsk30/会.wav",
        "example": {
          "hanzi": "我会说汉语。",
          "pinyin": "wǒ huì shuō Hànyǔ",
          "meaning_ar": "أعرف التحدّث بالصينية."
        }
      },
      {
        "id": "v3_w_0103",
        "hanzi": "可以",
        "pinyin": "kěyǐ",
        "meaning_ar": "يجوز / يمكن",
        "audio": "audio/hsk30/可以.wav",
        "example": {
          "hanzi": "我可以进来吗？",
          "pinyin": "wǒ kěyǐ jìnlái ma",
          "meaning_ar": "هل يمكنني الدخول؟"
        }
      },
      {
        "id": "v3_w_0114",
        "hanzi": "吗",
        "pinyin": "ma",
        "meaning_ar": "أداة سؤال (نعم / لا)",
        "audio": "audio/hsk30/吗.wav",
        "example": {
          "hanzi": "你好吗？",
          "pinyin": "nǐ hǎo ma",
          "meaning_ar": "كيف حالك؟"
        }
      },
      {
        "id": "v3_w_0123",
        "hanzi": "没有",
        "pinyin": "méiyǒu",
        "meaning_ar": "لا يوجد / ليس لديه",
        "audio": "audio/hsk30/没有.wav",
        "example": {
          "hanzi": "我没有钱。",
          "pinyin": "wǒ méiyǒu qián",
          "meaning_ar": "ليس لديّ مال."
        }
      },
      {
        "id": "v3_w_0144",
        "hanzi": "呢",
        "pinyin": "ne",
        "meaning_ar": "أداة سؤال (وأنت؟)",
        "audio": "audio/hsk30/呢.wav",
        "example": {
          "hanzi": "你呢？",
          "pinyin": "nǐ ne",
          "meaning_ar": "وأنت؟"
        }
      },
      {
        "id": "v3_w_0145",
        "hanzi": "能",
        "pinyin": "néng",
        "meaning_ar": "يستطيع",
        "audio": "audio/hsk30/能.wav",
        "example": {
          "hanzi": "我能去。",
          "pinyin": "wǒ néng qù",
          "meaning_ar": "أستطيع الذهاب."
        }
      },
      {
        "id": "v3_w_0181",
        "hanzi": "什么",
        "pinyin": "shénme",
        "meaning_ar": "ماذا",
        "audio": "audio/hsk30/什么.wav",
        "example": {
          "hanzi": "这是什么？",
          "pinyin": "zhè shì shénme",
          "meaning_ar": "ما هذا؟"
        }
      },
      {
        "id": "v3_w_0193",
        "hanzi": "谁",
        "pinyin": "shéi",
        "meaning_ar": "من",
        "audio": "audio/hsk30/谁.wav",
        "example": {
          "hanzi": "他是谁？",
          "pinyin": "tā shì shéi",
          "meaning_ar": "من هو؟"
        }
      },
      {
        "id": "v3_w_0263",
        "hanzi": "有",
        "pinyin": "yǒu",
        "meaning_ar": "يوجد / لديه",
        "audio": "audio/hsk30/有.wav",
        "example": {
          "hanzi": "我有一只猫。",
          "pinyin": "wǒ yǒu yì zhī māo",
          "meaning_ar": "لديّ قطة."
        }
      },
      {
        "id": "v3_w_0276",
        "hanzi": "怎么",
        "pinyin": "zěnme",
        "meaning_ar": "كيف",
        "audio": "audio/hsk30/怎么.wav",
        "example": {
          "hanzi": "怎么去？",
          "pinyin": "zěnme qù",
          "meaning_ar": "كيف نذهب؟"
        }
      },
      {
        "id": "v3_w_0277",
        "hanzi": "怎么样",
        "pinyin": "zěnmeyàng",
        "meaning_ar": "كيف حال... / ما رأيك",
        "audio": "audio/hsk30/怎么样.wav",
        "example": {
          "hanzi": "这个怎么样？",
          "pinyin": "zhège zěnmeyàng",
          "meaning_ar": "ما رأيك في هذا؟"
        }
      }
    ],
    "grammar": {
      "title_ar": "أدوات السؤال 吗 و呢",
      "pattern": "جملة + 吗？ / اسم + 呢？",
      "explanation_ar": "吗 تحوّل الجملة إلى سؤال نعم/لا، و呢 تعني «وماذا عن؟». ونفي 有 هو 没有.",
      "examples": [
        {
          "hanzi": "你会说汉语吗？",
          "pinyin": "nǐ huì shuō Hànyǔ ma",
          "meaning_ar": "هل تتكلم الصينية؟"
        },
        {
          "hanzi": "我很好，你呢？",
          "pinyin": "wǒ hěn hǎo, nǐ ne",
          "meaning_ar": "أنا بخير، وأنت؟"
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_181",
        "question_ar": "ما معنى 吧؟",
        "vocabId": "v3_w_0003",
        "options": [
          "من",
          "يجوز / يمكن",
          "لا يوجد / ليس لديه",
          "أداة اقتراح في آخر الجملة (مثل \"هيا\")"
        ],
        "correctIndex": 3
      },
      {
        "id": "v3_q_182",
        "question_ar": "ما معنى 没有؟",
        "vocabId": "v3_w_0123",
        "options": [
          "لا يوجد / ليس لديه",
          "يوجد / لديه",
          "من",
          "يعرف / يستطيع (بالتعلّم) / اجتماع (اسم)"
        ],
        "correctIndex": 0
      },
      {
        "id": "v3_q_183",
        "question_ar": "ما معنى 谁؟",
        "vocabId": "v3_w_0193",
        "options": [
          "أداة سؤال (نعم / لا)",
          "من",
          "يجوز / يمكن",
          "كيف حال... / ما رأيك"
        ],
        "correctIndex": 1
      }
    ],
    "cultureCard": null
  },
  {
    "id": 19,
    "level": "HSK30_1",
    "title": "الوصف والمشاعر",
    "title_cn": "形容",
    "icon": "😊",
    "words": [
      {
        "id": "v3_w_0024",
        "hanzi": "大",
        "pinyin": "dà",
        "meaning_ar": "كبير",
        "audio": "audio/hsk30/大.wav",
        "example": {
          "hanzi": "大房子。",
          "pinyin": "dà fángzi",
          "meaning_ar": "بيت كبير."
        }
      },
      {
        "id": "v3_w_0046",
        "hanzi": "多",
        "pinyin": "duō",
        "meaning_ar": "كثير",
        "audio": "audio/hsk30/多.wav",
        "example": {
          "hanzi": "很多人。",
          "pinyin": "hěn duō rén",
          "meaning_ar": "ناس كثيرون."
        }
      },
      {
        "id": "v3_w_0053",
        "hanzi": "非常",
        "pinyin": "fēicháng",
        "meaning_ar": "جدًا",
        "audio": "audio/hsk30/非常.wav",
        "example": {
          "hanzi": "今天非常冷。",
          "pinyin": "jīntiān fēicháng lěng",
          "meaning_ar": "الجو بارد جدًا اليوم."
        }
      },
      {
        "id": "v3_w_0057",
        "hanzi": "高兴",
        "pinyin": "gāoxìng",
        "meaning_ar": "سعيد",
        "audio": "audio/hsk30/高兴.wav",
        "example": {
          "hanzi": "我很高兴。",
          "pinyin": "wǒ hěn gāoxìng",
          "meaning_ar": "أنا سعيد جدًا."
        }
      },
      {
        "id": "v3_w_0072",
        "hanzi": "好",
        "pinyin": "hǎo",
        "meaning_ar": "جيد (hǎo) — وبقراءة hào: يحب / يميل إلى",
        "audio": "audio/hsk30/好.wav",
        "example": {
          "hanzi": "很好吃。",
          "pinyin": "hěn hǎochī",
          "meaning_ar": "طعمه لذيذ جدًا."
        }
      },
      {
        "id": "v3_w_0074",
        "hanzi": "好看",
        "pinyin": "hǎokàn",
        "meaning_ar": "جميل (شكلًا)",
        "audio": "audio/hsk30/好看.wav",
        "example": {
          "hanzi": "这件衣服很好看。",
          "pinyin": "zhè jiàn yīfu hěn hǎokàn",
          "meaning_ar": "شكل هذه الملابس جميل."
        }
      },
      {
        "id": "v3_w_0075",
        "hanzi": "好听",
        "pinyin": "hǎotīng",
        "meaning_ar": "جميل (صوتًا)",
        "audio": "audio/hsk30/好听.wav",
        "example": {
          "hanzi": "这个歌很好听。",
          "pinyin": "zhège gē hěn hǎotīng",
          "meaning_ar": "هذه الأغنية جميلة جدًا."
        }
      },
      {
        "id": "v3_w_0076",
        "hanzi": "好玩儿",
        "pinyin": "hǎowánr",
        "meaning_ar": "ممتع / مسلٍّ",
        "audio": "audio/hsk30/好玩儿.wav",
        "example": {
          "hanzi": "这里很好玩儿。",
          "pinyin": "zhèlǐ hěn hǎowánr",
          "meaning_ar": "هذا المكان ممتع."
        }
      },
      {
        "id": "v3_w_0079",
        "hanzi": "很",
        "pinyin": "hěn",
        "meaning_ar": "جدًا",
        "audio": "audio/hsk30/很.wav",
        "example": {
          "hanzi": "很好。",
          "pinyin": "hěn hǎo",
          "meaning_ar": "جيد جدًا."
        }
      },
      {
        "id": "v3_w_0109",
        "hanzi": "冷",
        "pinyin": "lěng",
        "meaning_ar": "بارد",
        "audio": "audio/hsk30/冷.wav",
        "example": {
          "hanzi": "今天很冷。",
          "pinyin": "jīntiān hěn lěng",
          "meaning_ar": "الجو بارد اليوم."
        }
      },
      {
        "id": "v3_w_0118",
        "hanzi": "忙",
        "pinyin": "máng",
        "meaning_ar": "مشغول",
        "audio": "audio/hsk30/忙.wav",
        "example": {
          "hanzi": "我今天很忙。",
          "pinyin": "wǒ jīntiān hěn máng",
          "meaning_ar": "أنا مشغول اليوم."
        }
      },
      {
        "id": "v3_w_0158",
        "hanzi": "漂亮",
        "pinyin": "piàoliang",
        "meaning_ar": "جميل",
        "audio": "audio/hsk30/漂亮.wav",
        "example": {
          "hanzi": "很漂亮。",
          "pinyin": "hěn piàoliang",
          "meaning_ar": "جميل جدًا."
        }
      },
      {
        "id": "v3_w_0169",
        "hanzi": "热",
        "pinyin": "rè",
        "meaning_ar": "حارّ",
        "audio": "audio/hsk30/热.wav",
        "example": {
          "hanzi": "夏天很热。",
          "pinyin": "xiàtiān hěn rè",
          "meaning_ar": "الصيف حارّ جدًا."
        }
      },
      {
        "id": "v3_w_0180",
        "hanzi": "少",
        "pinyin": "shǎo",
        "meaning_ar": "قليل",
        "audio": "audio/hsk30/少.wav",
        "example": {
          "hanzi": "很少。",
          "pinyin": "hěn shǎo",
          "meaning_ar": "قليل جدًا."
        }
      },
      {
        "id": "v3_w_0206",
        "hanzi": "太",
        "pinyin": "tài",
        "meaning_ar": "جدًا (أكثر من اللازم)",
        "audio": "audio/hsk30/太.wav",
        "example": {
          "hanzi": "太好了。",
          "pinyin": "tài hǎo le",
          "meaning_ar": "رائع جدًا!"
        }
      },
      {
        "id": "v3_w_0234",
        "hanzi": "小",
        "pinyin": "xiǎo",
        "meaning_ar": "صغير",
        "audio": "audio/hsk30/小.wav",
        "example": {
          "hanzi": "小狗。",
          "pinyin": "xiǎo gǒu",
          "meaning_ar": "كلب صغير."
        }
      },
      {
        "id": "v3_w_0242",
        "hanzi": "新",
        "pinyin": "xīn",
        "meaning_ar": "جديد",
        "audio": "audio/hsk30/新.wav",
        "example": {
          "hanzi": "这是我的新手机。",
          "pinyin": "zhè shì wǒ de xīn shǒujī",
          "meaning_ar": "هذا هاتفي الجديد."
        }
      },
      {
        "id": "v3_w_0285",
        "hanzi": "真",
        "pinyin": "zhēn",
        "meaning_ar": "فعلًا / حقًّا",
        "audio": "audio/hsk30/真.wav",
        "example": {
          "hanzi": "这个真好吃。",
          "pinyin": "zhège zhēn hǎochī",
          "meaning_ar": "هذا لذيذ حقًّا."
        }
      }
    ],
    "grammar": {
      "title_ar": "الصفة كخبر مع 很",
      "pattern": "فاعل + 很 + صفة",
      "explanation_ar": "لا نستخدم 是 قبل الصفة، بل 很 غالبًا.",
      "examples": [
        {
          "hanzi": "她很高兴。",
          "pinyin": "tā hěn gāoxìng",
          "meaning_ar": "هي سعيدة."
        },
        {
          "hanzi": "今天很冷。",
          "pinyin": "jīntiān hěn lěng",
          "meaning_ar": "الجو اليوم بارد."
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_191",
        "question_ar": "ما معنى 大؟",
        "vocabId": "v3_w_0024",
        "options": [
          "كبير",
          "جميل (شكلًا)",
          "جيد (hǎo) — وبقراءة hào: يحب / يميل إلى",
          "مشغول"
        ],
        "correctIndex": 0
      },
      {
        "id": "v3_q_192",
        "question_ar": "ما معنى 好听؟",
        "vocabId": "v3_w_0075",
        "options": [
          "كثير",
          "جميل (صوتًا)",
          "جيد (hǎo) — وبقراءة hào: يحب / يميل إلى",
          "جميل"
        ],
        "correctIndex": 1
      },
      {
        "id": "v3_q_193",
        "question_ar": "ما معنى 热؟",
        "vocabId": "v3_w_0169",
        "options": [
          "جميل (صوتًا)",
          "جديد",
          "حارّ",
          "مشغول"
        ],
        "correctIndex": 2
      }
    ],
    "cultureCard": null
  },
  {
    "id": 20,
    "level": "HSK30_1",
    "title": "الطقس والصحة والملابس",
    "title_cn": "天气",
    "icon": "🌧️",
    "words": [
      {
        "id": "v3_w_0012",
        "hanzi": "病",
        "pinyin": "bìng",
        "meaning_ar": "مرض / يمرض",
        "audio": "audio/hsk30/病.wav",
        "example": {
          "hanzi": "他病了。",
          "pinyin": "tā bìng le",
          "meaning_ar": "لقد مرض."
        }
      },
      {
        "id": "v3_w_0023",
        "hanzi": "穿",
        "pinyin": "chuān",
        "meaning_ar": "يلبس",
        "audio": "audio/hsk30/穿.wav",
        "example": {
          "hanzi": "我穿新衣服。",
          "pinyin": "wǒ chuān xīn yīfu",
          "meaning_ar": "أرتدي ملابس جديدة."
        }
      },
      {
        "id": "v3_w_0064",
        "hanzi": "狗",
        "pinyin": "gǒu",
        "meaning_ar": "كلب",
        "audio": "audio/hsk30/狗.wav",
        "example": {
          "hanzi": "那是我的狗。",
          "pinyin": "nà shì wǒ de gǒu",
          "meaning_ar": "هذا كلبي."
        }
      },
      {
        "id": "v3_w_0088",
        "hanzi": "件",
        "pinyin": "jiàn",
        "meaning_ar": "(وحدة عدّ للملابس)",
        "audio": "audio/hsk30/件.wav",
        "example": {
          "hanzi": "我买了一件衣服。",
          "pinyin": "wǒ mǎi le yí jiàn yīfu",
          "meaning_ar": "اشتريتُ قطعة ملابس."
        }
      },
      {
        "id": "v3_w_0100",
        "hanzi": "看病",
        "pinyin": "kànbìng",
        "meaning_ar": "يزور الطبيب",
        "audio": "audio/hsk30/看病.wav",
        "example": {
          "hanzi": "我明天去看病。",
          "pinyin": "wǒ míngtiān qù kànbìng",
          "meaning_ar": "سأذهب إلى الطبيب غدًا."
        }
      },
      {
        "id": "v3_w_0119",
        "hanzi": "猫",
        "pinyin": "māo",
        "meaning_ar": "قطة",
        "audio": "audio/hsk30/猫.wav",
        "example": {
          "hanzi": "我有一只猫。",
          "pinyin": "wǒ yǒu yì zhī māo",
          "meaning_ar": "لديّ قطة."
        }
      },
      {
        "id": "v3_w_0182",
        "hanzi": "生病",
        "pinyin": "shēngbìng",
        "meaning_ar": "يمرض",
        "audio": "audio/hsk30/生病.wav",
        "example": {
          "hanzi": "我生病了。",
          "pinyin": "wǒ shēngbìng le",
          "meaning_ar": "مرضتُ."
        }
      },
      {
        "id": "v3_w_0208",
        "hanzi": "天气",
        "pinyin": "tiānqì",
        "meaning_ar": "الطقس",
        "audio": "audio/hsk30/天气.wav",
        "example": {
          "hanzi": "今天天气很好。",
          "pinyin": "jīntiān tiānqì hěn hǎo",
          "meaning_ar": "الطقس جميل اليوم."
        }
      },
      {
        "id": "v3_w_0230",
        "hanzi": "下雨",
        "pinyin": "xiàyǔ",
        "meaning_ar": "تمطر",
        "audio": "audio/hsk30/下雨.wav",
        "example": {
          "hanzi": "外面下雨了。",
          "pinyin": "wàimiàn xiàyǔ le",
          "meaning_ar": "تمطر في الخارج."
        }
      },
      {
        "id": "v3_w_0248",
        "hanzi": "雪",
        "pinyin": "xuě",
        "meaning_ar": "ثلج",
        "audio": "audio/hsk30/雪.wav",
        "example": {
          "hanzi": "今天下雪了。",
          "pinyin": "jīntiān xià xuě le",
          "meaning_ar": "تساقط الثلج اليوم."
        }
      },
      {
        "id": "v3_w_0257",
        "hanzi": "衣服",
        "pinyin": "yīfu",
        "meaning_ar": "ملابس",
        "audio": "audio/hsk30/衣服.wav",
        "example": {
          "hanzi": "买衣服。",
          "pinyin": "mǎi yīfu",
          "meaning_ar": "يشتري ملابس."
        }
      },
      {
        "id": "v3_w_0267",
        "hanzi": "雨",
        "pinyin": "yǔ",
        "meaning_ar": "مطر",
        "audio": "audio/hsk30/雨.wav",
        "example": {
          "hanzi": "雨很大。",
          "pinyin": "yǔ hěn dà",
          "meaning_ar": "المطر غزير."
        }
      },
      {
        "id": "v3_w_0287",
        "hanzi": "只",
        "pinyin": "zhī",
        "meaning_ar": "(وحدة عدّ للحيوانات)",
        "audio": "audio/hsk30/只.wav",
        "example": {
          "hanzi": "我有一只狗。",
          "pinyin": "wǒ yǒu yì zhī gǒu",
          "meaning_ar": "لديّ كلب."
        }
      }
    ],
    "grammar": {
      "title_ar": "الجملة بلا فاعل للطقس",
      "pattern": "下 + 雨/雪",
      "explanation_ar": "للمطر والثلج نبدأ بالفعل 下 دون فاعل.",
      "examples": [
        {
          "hanzi": "今天下雨。",
          "pinyin": "jīntiān xià yǔ",
          "meaning_ar": "تمطر اليوم."
        },
        {
          "hanzi": "明天下雪。",
          "pinyin": "míngtiān xià xuě",
          "meaning_ar": "ستثلج غدًا."
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_201",
        "question_ar": "ما معنى 病؟",
        "vocabId": "v3_w_0012",
        "options": [
          "ملابس",
          "مرض / يمرض",
          "مطر",
          "يمرض"
        ],
        "correctIndex": 1
      },
      {
        "id": "v3_q_202",
        "question_ar": "ما معنى 看病؟",
        "vocabId": "v3_w_0100",
        "options": [
          "(وحدة عدّ للملابس)",
          "ثلج",
          "يزور الطبيب",
          "(وحدة عدّ للحيوانات)"
        ],
        "correctIndex": 2
      },
      {
        "id": "v3_q_203",
        "question_ar": "ما معنى 下雨؟",
        "vocabId": "v3_w_0230",
        "options": [
          "(وحدة عدّ للحيوانات)",
          "مرض / يمرض",
          "قطة",
          "تمطر"
        ],
        "correctIndex": 3
      }
    ],
    "cultureCard": null
  },
  {
    "id": 21,
    "level": "HSK30_1",
    "title": "أدوات الربط والنحو",
    "title_cn": "语法",
    "icon": "🧩",
    "words": [
      {
        "id": "v3_w_0013",
        "hanzi": "不",
        "pinyin": "bù",
        "meaning_ar": "لا / ليس (نفي)",
        "audio": "audio/hsk30/不.wav",
        "example": {
          "hanzi": "我不喝茶。",
          "pinyin": "wǒ bù hē chá",
          "meaning_ar": "لا أشرب الشاي."
        }
      },
      {
        "id": "v3_w_0030",
        "hanzi": "的",
        "pinyin": "de",
        "meaning_ar": "أداة الملكية (ـي / ـه)",
        "audio": "audio/hsk30/的.wav",
        "example": {
          "hanzi": "我的书。",
          "pinyin": "wǒ de shū",
          "meaning_ar": "كتابي."
        }
      },
      {
        "id": "v3_w_0041",
        "hanzi": "都",
        "pinyin": "dōu",
        "meaning_ar": "كلّ / جميعًا",
        "audio": "audio/hsk30/都.wav",
        "example": {
          "hanzi": "我们都是学生。",
          "pinyin": "wǒmen dōu shì xuésheng",
          "meaning_ar": "كلّنا طلاب."
        }
      },
      {
        "id": "v3_w_0044",
        "hanzi": "对",
        "pinyin": "duì",
        "meaning_ar": "صحيح",
        "audio": "audio/hsk30/对.wav",
        "example": {
          "hanzi": "对，我是学生。",
          "pinyin": "duì, wǒ shì xuésheng",
          "meaning_ar": "نعم، أنا طالب."
        }
      },
      {
        "id": "v3_w_0067",
        "hanzi": "还",
        "pinyin": "hái",
        "meaning_ar": "ما زال / أيضًا (hái) — ويعني أيضًا: يُعيد / يردّ (huán)",
        "audio": "audio/hsk30/还.wav",
        "example": {
          "hanzi": "我还没吃饭。",
          "pinyin": "wǒ hái méi chīfàn",
          "meaning_ar": "لم آكل بعد."
        }
      },
      {
        "id": "v3_w_0077",
        "hanzi": "和",
        "pinyin": "hé",
        "meaning_ar": "و",
        "audio": "audio/hsk30/和.wav",
        "example": {
          "hanzi": "我和你。",
          "pinyin": "wǒ hé nǐ",
          "meaning_ar": "أنا وأنت."
        }
      },
      {
        "id": "v3_w_0108",
        "hanzi": "了",
        "pinyin": "le",
        "meaning_ar": "أداة تدلّ على اكتمال الفعل",
        "audio": "audio/hsk30/了.wav",
        "example": {
          "hanzi": "我吃了。",
          "pinyin": "wǒ chī le",
          "meaning_ar": "لقد أكلتُ."
        }
      },
      {
        "id": "v3_w_0253",
        "hanzi": "也",
        "pinyin": "yě",
        "meaning_ar": "أيضًا",
        "audio": "audio/hsk30/也.wav",
        "example": {
          "hanzi": "我也想去。",
          "pinyin": "wǒ yě xiǎng qù",
          "meaning_ar": "أريد الذهاب أنا أيضًا."
        }
      },
      {
        "id": "v3_w_0259",
        "hanzi": "一下",
        "pinyin": "yíxià",
        "meaning_ar": "قليلًا / مرّة (لتخفيف الفعل)",
        "audio": "audio/hsk30/一下.wav",
        "example": {
          "hanzi": "你看一下。",
          "pinyin": "nǐ kàn yíxià",
          "meaning_ar": "انظر قليلًا."
        }
      },
      {
        "id": "v3_w_0270",
        "hanzi": "再",
        "pinyin": "zài",
        "meaning_ar": "مرة أخرى (في المستقبل)",
        "audio": "audio/hsk30/再.wav",
        "example": {
          "hanzi": "我们再见。",
          "pinyin": "wǒmen zàijiàn",
          "meaning_ar": "نلتقي مجددًا."
        }
      },
      {
        "id": "v3_w_0286",
        "hanzi": "正在",
        "pinyin": "zhèngzài",
        "meaning_ar": "(يفعل الآن)",
        "audio": "audio/hsk30/正在.wav",
        "example": {
          "hanzi": "我正在吃饭。",
          "pinyin": "wǒ zhèngzài chīfàn",
          "meaning_ar": "أنا أتناول الطعام الآن."
        }
      }
    ],
    "grammar": {
      "title_ar": "正在 و 了 + نفي 不 و 没",
      "pattern": "فاعل + 正在 + فعل  /  فعل + 了  /  جملة + 了  /  不 + فعل/صفة  /  没(有) + فعل",
      "explanation_ar": "正在 تدل على أن الفعل يحدث الآن. 了 بعد الفعل تدل على اكتمال الفعل. 了 في آخر الجملة تدل على تغيير الحالة (مثل: بدأ المطر). 不 تنفي العادات والرغبات والمستقبل والصفات، و 没(有) تنفي الفعل في الماضي.",
      "examples": [
        {
          "hanzi": "我正在吃饭。",
          "pinyin": "wǒ zhèngzài chīfàn",
          "meaning_ar": "أنا آكل الآن."
        },
        {
          "hanzi": "我吃了。",
          "pinyin": "wǒ chī le",
          "meaning_ar": "لقد أكلتُ."
        },
        {
          "hanzi": "下雨了。",
          "pinyin": "xià yǔ le",
          "meaning_ar": "بدأ المطر (تغيير حالة)."
        },
        {
          "hanzi": "他走了。",
          "pinyin": "tā zǒu le",
          "meaning_ar": "لقد ذهب."
        },
        {
          "hanzi": "我不喝茶。",
          "pinyin": "wǒ bù hē chá",
          "meaning_ar": "لا أشرب الشاي (عادة)."
        },
        {
          "hanzi": "我昨天没去。",
          "pinyin": "wǒ zuótiān méi qù",
          "meaning_ar": "لم أذهب أمس."
        },
        {
          "hanzi": "他病了。",
          "pinyin": "tā bìng le",
          "meaning_ar": "لقد مرض (تغيير حالة)."
        }
      ]
    },
    "practiceSentences": [],
    "quiz": [
      {
        "id": "v3_q_211",
        "question_ar": "ما معنى 不؟",
        "vocabId": "v3_w_0013",
        "options": [
          "صحيح",
          "و",
          "لا / ليس (نفي)",
          "أيضًا"
        ],
        "correctIndex": 2
      },
      {
        "id": "v3_q_212",
        "question_ar": "ما معنى 对؟",
        "vocabId": "v3_w_0044",
        "options": [
          "و",
          "أداة الملكية (ـي / ـه)",
          "(يفعل الآن)",
          "صحيح"
        ],
        "correctIndex": 3
      },
      {
        "id": "v3_q_213",
        "question_ar": "ما معنى 也؟",
        "vocabId": "v3_w_0253",
        "options": [
          "أيضًا",
          "مرة أخرى (في المستقبل)",
          "قليلًا / مرّة (لتخفيف الفعل)",
          "صحيح"
        ],
        "correctIndex": 0
      },
      {
        "id": "v3_q_231",
        "question_ar": "أي نفي صحيح للماضي؟",
        "vocabId": null,
        "options": [
          "我不去了昨天",
          "我昨天没去",
          "我昨天不去",
          "我没有昨天去"
        ],
        "correctIndex": 1
      },
      {
        "id": "v3_q_232",
        "question_ar": "ما وظيفة 了 بعد الفعل؟",
        "vocabId": null,
        "options": [
          "سؤال",
          "اكتمال الفعل",
          "نفي",
          "جمع"
        ],
        "correctIndex": 1
      },
      {
        "id": "v3_q_233",
        "question_ar": "ما معنى: 下雨了؟",
        "vocabId": null,
        "options": [
          "تمطر دائمًا",
          "بدأ المطر (تغيير)",
          "لا تمطر",
          "ستمطر غدًا"
        ],
        "correctIndex": 1
      }
    ],
    "cultureCard": null
  }
];
