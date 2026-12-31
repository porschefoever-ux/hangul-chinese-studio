// 韓文漢字橋 — 完整教學資料庫 (繁體中文母語者專用)

const HANGUL_DATA = {
  // Step 2: 核心 6 母音
  basicVowels: [
    {
      id: "v-a",
      glyph: "ㅏ",
      speak: "아",
      zh: "阿 (ㄚ)",
      rom: "a",
      tag: "朝右",
      mnemonic: "短線指向「右邊」，嘴巴大大張開喊「阿」！",
      example: "아빠 (阿爸 / 爸爸)",
      exampleSpeak: "아빠"
    },
    {
      id: "v-eo",
      glyph: "ㅓ",
      speak: "어",
      zh: "喔 (ㄛ/ㄜ)",
      rom: "eo",
      tag: "朝左",
      mnemonic: "短線指向「左邊」，嘴巴微張放鬆發「喔」（嘴唇別嘟圓）。",
      example: "어머니 (歐媽妮 / 媽媽)",
      exampleSpeak: "어머니"
    },
    {
      id: "v-o",
      glyph: "ㅗ",
      speak: "오",
      zh: "歐 (ㄛ)",
      rom: "o",
      tag: "朝上",
      mnemonic: "像日出朝「上」冒出來，嘴唇嘟圓念「歐」！",
      example: "오빠 (歐巴 / 哥哥)",
      exampleSpeak: "오빠"
    },
    {
      id: "v-u",
      glyph: "ㅜ",
      speak: "우",
      zh: "烏 (ㄨ)",
      rom: "u",
      tag: "朝下",
      mnemonic: "像下雨往「下」滴，嘴唇向前嘟成小圓念「烏」！",
      example: "우유 (屋優 / 牛奶)",
      exampleSpeak: "우유"
    },
    {
      id: "v-eu",
      glyph: "ㅡ",
      speak: "으",
      zh: "額 (扁嘴)",
      rom: "eu",
      tag: "躺平",
      mnemonic: "一條橫線像「拉平的嘴角」，牙齒輕咬微笑發「額」。",
      example: "드라마 (韓劇 Drama)",
      exampleSpeak: "드라마"
    },
    {
      id: "v-i",
      glyph: "ㅣ",
      speak: "이",
      zh: "伊 (ㄧ)",
      rom: "i",
      tag: "站直",
      mnemonic: "像數字「1」站直直的，就是念「一 / 伊」！",
      example: "이름 (伊冷 / 名字)",
      exampleSpeak: "이름"
    }
  ],

  // Step 2: 加一筆變 y- (4個)
  yVowels: [
    {
      id: "v-ya",
      glyph: "ㅑ",
      speak: "야",
      zh: "呀 (ㄧㄚ)",
      rom: "ya",
      tag: "ㅏ + 一筆",
      mnemonic: "ㅏ(阿) 多加一橫 → 前面滑入「一」，變成「呀」！",
      example: "야식 (夜食 / 宵夜)",
      exampleSpeak: "야식"
    },
    {
      id: "v-yeo",
      glyph: "ㅕ",
      speak: "여",
      zh: "喲 (ㄧㄛ)",
      rom: "yeo",
      tag: "ㅓ + 一筆",
      mnemonic: "ㅓ(喔) 多加一橫 → 變成「喲」！「安寧」的 녕 就是這個母音。",
      example: "여행 (旅行)",
      exampleSpeak: "여행"
    },
    {
      id: "v-yo",
      glyph: "ㅛ",
      speak: "요",
      zh: "優 (ㄧㄡ)",
      rom: "yo",
      tag: "ㅗ + 一筆",
      mnemonic: "ㅗ(歐) 多加一豎 → 嘟嘴念「優」！常見敬語結尾 요。",
      example: "요리 (料理)",
      exampleSpeak: "요리"
    },
    {
      id: "v-yu",
      glyph: "ㅠ",
      speak: "유",
      zh: "優/淤 (ㄧㄨ)",
      rom: "yu",
      tag: "ㅜ + 一筆",
      mnemonic: "ㅜ(烏) 多加一豎 → 像哭哭表情 ㅠㅠ，念「優 / you」！",
      example: "우유 (牛奶)",
      exampleSpeak: "우유"
    }
  ],

  // Step 2: 進階複合母音 (11個)
  compoundVowels: [
    { id: "vc-ae", glyph: "ㅐ", speak: "애", zh: "欸 (大嘴)", rom: "ae", tag: "ㅏ+ㅣ", mnemonic: "像英文 apple 的 a，口語聽起來接近 ㅔ。", example: "사랑해 (我愛你)", exampleSpeak: "사랑해" },
    { id: "vc-e", glyph: "ㅔ", speak: "에", zh: "欸 (小嘴)", rom: "e", tag: "ㅓ+ㅣ", mnemonic: "像中文「欸 / 耶」，現代韓語與 ㅐ 發音幾乎相同。", example: "네 (是的)", exampleSpeak: "네" },
    { id: "vc-yae", glyph: "ㅒ", speak: "얘", zh: "耶", rom: "yae", tag: "ㅑ+ㅣ", mnemonic: "ㅐ 前面加 y，念「耶」。", example: "얘기 (聊天/故事)", exampleSpeak: "얘기" },
    { id: "vc-ye", glyph: "ㅖ", speak: "예", zh: "耶", rom: "ye", tag: "ㅕ+ㅣ", mnemonic: "ㅔ 前面加 y，念「耶」。", example: "예약 (預約)", exampleSpeak: "예약" },
    { id: "vc-wa", glyph: "ㅘ", speak: "와", zh: "哇", rom: "wa", tag: "ㅗ+ㅏ", mnemonic: "歐(ㅗ) + 阿(ㅏ) 快速連讀＝「哇」！", example: "전화 (電話)", exampleSpeak: "전화" },
    { id: "vc-wo", glyph: "ㅝ", speak: "워", zh: "窩", rom: "wo", tag: "ㅜ+ㅓ", mnemonic: "烏(ㅜ) + 喔(ㅓ) 快速連讀＝「窩」！", example: "고마워 (謝謝)", exampleSpeak: "고마워" },
    { id: "vc-wae", glyph: "ㅙ", speak: "왜", zh: "歪/威", rom: "wae", tag: "ㅗ+ㅐ", mnemonic: "歐 + 欸連讀，就是韓劇常聽到的「왜 (為什麼)」！", example: "왜요? (為什麼？)", exampleSpeak: "왜요" },
    { id: "vc-oe", glyph: "ㅚ", speak: "외", zh: "威", rom: "oe", tag: "ㅗ+ㅣ", mnemonic: "現代口語直接念「威 (we)」。", example: "외국 (外國)", exampleSpeak: "외국" },
    { id: "vc-we", glyph: "ㅞ", speak: "웨", zh: "威", rom: "we", tag: "ㅜ+ㅔ", mnemonic: "烏 + 欸連讀＝「威」。", example: "웨딩 (婚禮)", exampleSpeak: "웨딩" },
    { id: "vc-wi", glyph: "ㅟ", speak: "위", zh: "威/維", rom: "wi", tag: "ㅜ+ㅣ", mnemonic: "烏 + 伊連讀＝「威 (wi)」。", example: "위험 (危險)", exampleSpeak: "위험" },
    { id: "vc-ui", glyph: "ㅢ", speak: "의", zh: "額伊", rom: "ui", tag: "ㅡ+ㅣ", mnemonic: "額(ㅡ) 滑向 伊(ㅣ)，字首念「額伊」，字中常弱化成「伊」。", example: "의사 (醫師)", exampleSpeak: "의사" }
  ],

  // Step 3: 14 基礎子音 (按發音部位分組)
  consonants: [
    // 喉音
    {
      id: "c-ieung",
      group: "throat",
      groupLabel: "喉音",
      glyph: "ㅇ",
      speak: "아",
      zh: "開頭無聲 / 尾音 ㄥ",
      rom: "Ø / -ng",
      tag: "零聲母",
      mnemonic: "一個圓圈「0」＝在開頭沒有聲音；但掉到最下面當尾音就念「ㄥ (-ng)」！",
      example: "안녕 (安寧 / 你好)",
      exampleSpeak: "안녕"
    },
    {
      id: "c-h",
      group: "throat",
      groupLabel: "喉音",
      glyph: "ㅎ",
      speak: "하",
      zh: "ㄏ (哈)",
      rom: "h",
      tag: "送氣",
      aspirated: true,
      mnemonic: "圓圈戴上一頂小帽子（Hat），像人張嘴「哈哈大笑」→ ㄏ！",
      example: "한국 (韓國)",
      exampleSpeak: "한국"
    },
    // 舌尖音
    {
      id: "c-n",
      group: "tongue",
      groupLabel: "舌尖音",
      glyph: "ㄴ",
      speak: "나",
      zh: "ㄋ (那)",
      rom: "n",
      tag: "鼻音",
      mnemonic: "像英文字母 L 往右彎，也像「鼻子 Nose」的側面 → ㄋ！",
      example: "냉면 (冷麵)",
      exampleSpeak: "냉면"
    },
    {
      id: "c-d",
      group: "tongue",
      groupLabel: "舌尖音",
      glyph: "ㄷ",
      speak: "다",
      zh: "ㄉ (搭)",
      rom: "d / t",
      tag: "平音",
      mnemonic: "像一扇打開的「門 Door」或注音「匚」→ 輕輕念 ㄉ！",
      example: "두부 (豆腐)",
      exampleSpeak: "두부"
    },
    {
      id: "c-t",
      group: "tongue",
      groupLabel: "舌尖音",
      glyph: "ㅌ",
      speak: "타",
      zh: "ㄊ (他)",
      rom: "t",
      tag: "ㄷ 送氣",
      aspirated: true,
      mnemonic: "ㄷ 多加一橫變成 E，強力吐氣 → ㄉ 變 ㄊ！",
      example: "택시 (計程車 Taxi)",
      exampleSpeak: "택시"
    },
    {
      id: "c-r",
      group: "tongue",
      groupLabel: "舌尖音",
      glyph: "ㄹ",
      speak: "라",
      zh: "ㄌ / r",
      rom: "r / l",
      tag: "流音",
      mnemonic: "像彎彎曲曲的「河流 River」或「龍」→ 舌尖輕彈念 ㄌ / r！",
      example: "라면 (拉麵)",
      exampleSpeak: "라면"
    },
    // 雙唇音
    {
      id: "c-m",
      group: "lip",
      groupLabel: "雙唇音",
      glyph: "ㅁ",
      speak: "마",
      zh: "ㄇ (媽)",
      rom: "m",
      tag: "鼻音",
      mnemonic: "完全就是中文的「口 (Mouth)」字！雙唇閉起來念 ㄇ！",
      example: "무료 (無料 / 免費)",
      exampleSpeak: "무료"
    },
    {
      id: "c-b",
      group: "lip",
      groupLabel: "雙唇音",
      glyph: "ㅂ",
      speak: "바",
      zh: "ㄅ (巴)",
      rom: "b / p",
      tag: "平音",
      mnemonic: "像裝了半杯水的「水桶 Bucket」→ 輕念 ㄅ！",
      example: "병원 (病院 / 醫院)",
      exampleSpeak: "병원"
    },
    {
      id: "c-p",
      group: "lip",
      groupLabel: "雙唇音",
      glyph: "ㅍ",
      speak: "파",
      zh: "ㄆ (趴)",
      rom: "p",
      tag: "ㅂ 送氣",
      aspirated: true,
      mnemonic: "長得像數學符號「π (Pi)」！強力吐氣念 ㄆ！",
      example: "포장 (包裝 / 外帶)",
      exampleSpeak: "포장"
    },
    // 舌根音
    {
      id: "c-g",
      group: "velar",
      groupLabel: "舌根音",
      glyph: "ㄱ",
      speak: "가",
      zh: "ㄍ (嘎)",
      rom: "g / k",
      tag: "平音",
      mnemonic: "像一把小手槍「Gun」或彎曲的鐮刀 → 輕念 ㄍ！",
      example: "가족 (家族 / 家人)",
      exampleSpeak: "가족"
    },
    {
      id: "c-k",
      group: "velar",
      groupLabel: "舌根音",
      glyph: "ㅋ",
      speak: "카",
      zh: "ㄎ (喀)",
      rom: "k",
      tag: "ㄱ 送氣",
      aspirated: true,
      mnemonic: "ㄱ 多加一橫（像把鑰匙 Key）→ 強力吐氣，ㄍ 變 ㄎ！",
      example: "커피 (咖啡 Coffee)",
      exampleSpeak: "커피"
    },
    // 齒音
    {
      id: "c-s",
      group: "tooth",
      groupLabel: "齒音",
      glyph: "ㅅ",
      speak: "사",
      zh: "ㄙ (撒)",
      rom: "s",
      tag: "摩擦音",
      mnemonic: "像中文的「人」字站著（Stand），牙縫送氣念 ㄙ（遇 ㅣ 變 ㄒ）！",
      example: "시간 (時間)",
      exampleSpeak: "시간"
    },
    {
      id: "c-j",
      group: "tooth",
      groupLabel: "齒音",
      glyph: "ㅈ",
      speak: "자",
      zh: "ㄗ / ㄐ",
      rom: "j",
      tag: "平音",
      mnemonic: "像戴著平帽的人（ㅅ 頭上加一橫）→ 輕念 ㄗ / ㄐ！",
      example: "준비 (準備)",
      exampleSpeak: "준비"
    },
    {
      id: "c-ch",
      group: "tooth",
      groupLabel: "齒音",
      glyph: "ㅊ",
      speak: "차",
      zh: "ㄘ / ㄑ",
      rom: "ch",
      tag: "ㅈ 送氣",
      aspirated: true,
      mnemonic: "ㅈ 頭上再多一點，像古代官帽 → 強力吐氣念 ㄘ / ㄑ！",
      example: "추천 (推薦)",
      exampleSpeak: "추천"
    }
  ],

  // 進階 5 緊音
  doubleConsonants: [
    { id: "cd-kk", glyph: "ㄲ", speak: "까", zh: "紮實的 ㄍ", rom: "kk", tag: "不吐氣", mnemonic: "像中文「嘎」但完全不吐氣、用力彈出。", example: "꿀 (蜂蜜)", exampleSpeak: "꿀" },
    { id: "cd-tt", glyph: "ㄸ", speak: "따", zh: "紮實的 ㄉ", rom: "tt", tag: "不吐氣", mnemonic: "像中文「搭」但瞬間憋氣彈出。", example: "딸기 (草莓)", exampleSpeak: "딸기" },
    { id: "cd-pp", glyph: "ㅃ", speak: "빠", zh: "紮實的 ㄅ", rom: "pp", tag: "不吐氣", mnemonic: "像中文「巴」雙唇緊閉爆出。", example: "오빠 (歐巴)", exampleSpeak: "오빠" },
    { id: "cd-ss", glyph: "ㅆ", speak: "싸", zh: "俐落的 ㄙ", rom: "ss", tag: "不吐氣", mnemonic: "比 ㅅ 更尖銳有力，像「撒」。", example: "비싸요 (好貴)", exampleSpeak: "비싸요" },
    { id: "cd-jj", glyph: "ㅉ", speak: "짜", zh: "紮實的 ㄗ", rom: "jj", tag: "不吐氣", mnemonic: "像「金價 (진짜)」的 ㅉ，用力不送氣。", example: "진짜 (真的嗎)", exampleSpeak: "진짜" }
  ],

  // Step 4: 7 大收尾音規則
  batchimRules: [
    {
      rep: "ㄴ",
      members: "ㄴ",
      sound: "-n (注音 ㄣ)",
      tip: "舌尖抵住上牙齦收尾。完美對應中文的「ㄢ / ㄣ」韻尾！",
      example: "안 (安)、한 (韓)、산 (山)",
      speak: "안, 한, 산"
    },
    {
      rep: "ㅇ",
      members: "ㅇ",
      sound: "-ng (注音 ㄥ)",
      tip: "舌根往後抬的後鼻音。完美對應中文的「ㄤ / ㄥ」韻尾！",
      example: "녕 (寧)、중 (中)、공 (空)",
      speak: "녕, 중, 공"
    },
    {
      rep: "ㅁ",
      members: "ㅁ",
      sound: "-m (閉雙唇)",
      tip: "發完母音立刻把雙唇閉起來（像台語的「心 sim、金 kim」）。",
      example: "심 (心)、삼 (三)、감 (感)",
      speak: "심, 삼, 감"
    },
    {
      rep: "ㄹ",
      members: "ㄹ",
      sound: "-l (舌尖頂住)",
      tip: "像英文 ball 的尾音 l，舌尖輕頂上顎；漢字詞常對應古入聲 -t（日、鐵、實）。",
      example: "일 (日/一)、철 (鐵)、실 (室)",
      speak: "일, 철, 실"
    },
    {
      rep: "ㄱ",
      members: "ㄱ, ㅋ, ㄲ",
      sound: "-k (喉嚨急停)",
      tip: "準備發 k 但「不吐出聲音」直接憋住！像台語的「國 kok、學 hak」。",
      example: "국 (國)、학 (學)、약 (藥/約)",
      speak: "국, 학, 약"
    },
    {
      rep: "ㅂ",
      members: "ㅂ, ㅍ",
      sound: "-p (閉唇急停)",
      tip: "雙唇用力閉緊把聲音截斷（不吐氣）！像台語的「十 sip、法 huap」。",
      example: "십 (十)、밥 (飯)、입 (入/口)",
      speak: "십, 밥, 입"
    },
    {
      rep: "ㄷ",
      members: "ㄷ, ㅌ, ㅅ, ㅆ, ㅈ, ㅊ, ㅎ",
      sound: "-t (舌尖急停)",
      tip: "這 7 個字母在底座統統變同一音：舌尖抵住上齒背立刻煞車不吐氣！",
      example: "맛 (味道)、옷 (衣服)、꽃 (花)",
      speak: "맛, 옷, 꽃"
    }
  ],

  // Step 4: Unicode 拼字機對照表
  composer: {
    choseong: ["ㄱ","ㄲ","ㄴ","ㄷ","ㄸ","ㄹ","ㅁ","ㅂ","ㅃ","ㅅ","ㅆ","ㅇ","ㅈ","ㅉ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"],
    jungseong: ["ㅏ","ㅐ","ㅑ","ㅒ","ㅓ","ㅔ","ㅕ","ㅖ","ㅗ","ㅘ","ㅙ","ㅚ","ㅛ","ㅜ","ㅝ","ㅞ","ㅟ","ㅠ","ㅡ","ㅢ","ㅣ"],
    jongseong: ["","ㄱ","ㄲ","ㄳ","ㄴ","ㄵ","ㄶ","ㄷ","ㄹ","ㄺ","ㄻ","ㄼ","ㄽ","ㄾ","ㄿ","ㅀ","ㅁ","ㅂ","ㅄ","ㅅ","ㅆ","ㅇ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"],
    // 給初學者挑選的常用子集（清晰不雜亂）
    pickInitials: [
      { ch: "ㅇ", hint: "無聲", rom: "", zh: "" },
      { ch: "ㄱ", hint: "ㄍ", rom: "g", zh: "ㄍ" },
      { ch: "ㄴ", hint: "ㄋ", rom: "n", zh: "ㄋ" },
      { ch: "ㄷ", hint: "ㄉ", rom: "d", zh: "ㄉ" },
      { ch: "ㄹ", hint: "ㄌ", rom: "r", zh: "ㄌ" },
      { ch: "ㅁ", hint: "ㄇ", rom: "m", zh: "ㄇ" },
      { ch: "ㅂ", hint: "ㄅ", rom: "b", zh: "ㄅ" },
      { ch: "ㅅ", hint: "ㄙ", rom: "s", zh: "ㄙ" },
      { ch: "ㅈ", hint: "ㄗ", rom: "j", zh: "ㄗ" },
      { ch: "ㅊ", hint: "ㄘ", rom: "ch", zh: "ㄘ" },
      { ch: "ㅋ", hint: "ㄎ", rom: "k", zh: "ㄎ" },
      { ch: "ㅌ", hint: "ㄊ", rom: "t", zh: "ㄊ" },
      { ch: "ㅍ", hint: "ㄆ", rom: "p", zh: "ㄆ" },
      { ch: "ㅎ", hint: "ㄏ", rom: "h", zh: "ㄏ" }
    ],
    pickVowels: [
      { ch: "ㅏ", hint: "阿", rom: "a", zh: "ㄚ" },
      { ch: "ㅓ", hint: "喔", rom: "eo", zh: "ㄛ" },
      { ch: "ㅗ", hint: "歐", rom: "o", zh: "ㄡ" },
      { ch: "ㅜ", hint: "烏", rom: "u", zh: "ㄨ" },
      { ch: "ㅡ", hint: "額", rom: "eu", zh: "ㄜ" },
      { ch: "ㅣ", hint: "伊", rom: "i", zh: "ㄧ" },
      { ch: "ㅑ", hint: "呀", rom: "ya", zh: "ㄧㄚ" },
      { ch: "ㅕ", hint: "喲", rom: "yeo", zh: "ㄧㄛ" },
      { ch: "ㅛ", hint: "優", rom: "yo", zh: "ㄧㄡ" },
      { ch: "ㅠ", hint: "淤", rom: "yu", zh: "ㄧㄨ" },
      { ch: "ㅐ", hint: "欸", rom: "ae", zh: "ㄝ" },
      { ch: "ㅘ", hint: "哇", rom: "wa", zh: "ㄨㄚ" }
    ],
    pickFinals: [
      { ch: "", label: "無", hint: "無尾音", rom: "", zh: "" },
      { ch: "ㄴ", label: "ㄴ", hint: "-n ㄣ", rom: "n", zh: "ㄣ" },
      { ch: "ㅇ", label: "ㅇ", hint: "-ng ㄥ", rom: "ng", zh: "ㄥ" },
      { ch: "ㅁ", label: "ㅁ", hint: "-m 閉唇", rom: "m", zh: "m(閉唇)" },
      { ch: "ㄹ", label: "ㄹ", hint: "-l 捲舌", rom: "l", zh: "l(頂舌)" },
      { ch: "ㄱ", label: "ㄱ", hint: "-k 急停", rom: "k", zh: "k(短促)" },
      { ch: "ㅂ", label: "ㅂ", hint: "-p 急停", rom: "p", zh: "p(閉唇停)" },
      { ch: "ㅅ", label: "ㅅ", hint: "-t 急停", rom: "t", zh: "t(舌尖停)" }
    ],
    // 常見單字漢字對照提示
    hanjaDict: {
      "한": "韓、漢、寒、限（如：한국 韓國）",
      "안": "安、案、眼（如：안녕 安寧）",
      "녕": "寧（如：안녕 安寧）",
      "국": "國、局（如：한국 韓國、약국 藥局）",
      "중": "中、重、眾（如：중국 中國）",
      "학": "學（如：학생 學生、학교 學校）",
      "생": "生（如：학생 學生、생일 生日）",
      "심": "心、深、審（如：심장 心臟、안심 安心）",
      "감": "感、減、甘（如：감사 感謝、감기 感冒）",
      "사": "謝、寫、事、師（如：감사 感謝、사진 寫真）",
      "시": "時、市、試（如：시간 時間）",
      "간": "間、簡、肝（如：시간 時間）",
      "전": "電、前、全（如：전화 電話）",
      "화": "話、花、畫、化（如：전화 電話、영화 映畫）",
      "약": "約、藥（如：약속 約束、약국 藥局）",
      "속": "束、速、續（如：약속 約束）",
      "식": "食、式、息（如：식당 食堂、음식 飲食）",
      "당": "堂、當、糖（如：식당 食堂）",
      "기": "氣、機、記（如：기분 氣分、인기 人氣）",
      "분": "分、粉（如：기분 氣分、시간/분 分鐘）",
      "공": "空、公、工、功（如：공항 空港、성공 成功）",
      "항": "港、航、項（如：공항 空港）",
      "병": "病、兵、瓶（如：병원 病院）",
      "원": "院、元、員（如：병원 病院）",
      "가": "家、加、歌（如：가족 家族）",
      "족": "族、足（如：가족 家族）",
      "산": "山、產、算（如：부산 釜山、계산 計算）",
      "문": "文、問、門（如：문제 問題、문화 文化）",
      "요": "料、要（如：요리 料理）",
      "리": "理、里、利（如：요리 料理）",
      "두": "豆、頭（如：두부 豆腐）",
      "부": "腐、部、父（如：두부 豆腐）",
      "소": "燒、小、消（如：소주 燒酒）",
      "주": "酒、主、注（如：소주 燒酒、주의 注意）",
      "일": "日、一（如：생일 生日、일본 日本）",
      "인": "人、仁、印（如：인기 人氣、인생 人生）"
    }
  },

  // Step 5A: 漢字詞直譯庫
  hanjaWords: [
    { id: "hw-1", cat: "問候日常", kr: "안녕", hanja: "安寧", zhMeaning: "你好 / 再見", pron: "an-nyeong (安妞)", breakdown: "안(安 -n→ㄴ) + 녕(寧 -ng→ㅇ)" },
    { id: "hw-2", cat: "問候日常", kr: "감사", hanja: "感謝", zhMeaning: "感謝（감사합니다 謝謝）", pron: "gam-sa (康撒)", breakdown: "감(感 閉唇-m→ㅁ) + 사(謝)" },
    { id: "hw-3", cat: "問候日常", kr: "시간", hanja: "時間", zhMeaning: "時間", pron: "si-gan (西乾)", breakdown: "시(時) + 간(間 -n→ㄴ)" },
    { id: "hw-4", cat: "問候日常", kr: "약속", hanja: "約束", zhMeaning: "約定、約會", pron: "yak-sok (呀搜)", breakdown: "약(約 入聲-k→ㄱ) + 속(束 -k→ㄱ)" },
    { id: "hw-5", cat: "問候日常", kr: "준비", hanja: "準備", zhMeaning: "準備", pron: "jun-bi (準比)", breakdown: "준(準 -n→ㄴ) + 비(備)" },
    { id: "hw-6", cat: "問候日常", kr: "기분", hanja: "氣分", zhMeaning: "心情、感覺", pron: "gi-bun (基奔)", breakdown: "기(氣) + 분(分 -n→ㄴ)" },
    { id: "hw-7", cat: "問候日常", kr: "전화", hanja: "電話", zhMeaning: "電話", pron: "jeon-hwa (全花)", breakdown: "전(電 -n→ㄴ) + 화(話)" },
    { id: "hw-8", cat: "問候日常", kr: "가족", hanja: "家族", zhMeaning: "家人、家庭", pron: "ga-jok (嘎酒)", breakdown: "가(家) + 족(族 入聲-k→ㄱ)" },
    { id: "hw-9", cat: "問候日常", kr: "축하", hanja: "祝賀", zhMeaning: "恭喜、祝賀", pron: "chuk-ha (促哈)", breakdown: "축(祝 入聲-k→ㄱ) + 하(賀)" },
    { id: "hw-10", cat: "問候日常", kr: "비밀", hanja: "秘密", zhMeaning: "秘密", pron: "bi-mil (比米)", breakdown: "비(秘) + 밀(密 入聲-t→ㄹ)" },

    { id: "hw-11", cat: "旅遊交通", kr: "지하철", hanja: "地下鐵", zhMeaning: "地鐵、捷運", pron: "ji-ha-cheol (基哈扯)", breakdown: "지(地) + 하(下) + 철(鐵 入聲→ㄹ)" },
    { id: "hw-12", cat: "旅遊交通", kr: "공항", hanja: "空港", zhMeaning: "機場", pron: "gong-hang (公杭)", breakdown: "공(空 -ng→ㅇ) + 항(港 -ng→ㅇ)" },
    { id: "hw-13", cat: "旅遊交通", kr: "화장실", hanja: "化粧室", zhMeaning: "洗手間、廁所", pron: "hwa-jang-sil (花將西)", breakdown: "화(化) + 장(粧 -ng→ㅇ) + 실(室→ㄹ)" },
    { id: "hw-14", cat: "旅遊交通", kr: "편의점", hanja: "便宜店", zhMeaning: "便利商店", pron: "pyeon-ui-jeom (片一尖)", breakdown: "편(便 -n→ㄴ) + 의(宜) + 점(店 -m→ㅁ)" },
    { id: "hw-15", cat: "旅遊交通", kr: "병원", hanja: "病院", zhMeaning: "醫院", pron: "byeong-won (冰溫)", breakdown: "병(病 -ng→ㅇ) + 원(院 -n→ㄴ)" },
    { id: "hw-16", cat: "旅遊交通", kr: "약국", hanja: "藥局", zhMeaning: "藥局", pron: "yak-guk (呀古)", breakdown: "약(藥 入聲→ㄱ) + 국(局 入聲→ㄱ)" },
    { id: "hw-17", cat: "旅遊交通", kr: "여행", hanja: "旅行", zhMeaning: "旅行", pron: "yeo-haeng (喲亨)", breakdown: "여(旅) + 행(行 -ng→ㅇ)" },
    { id: "hw-18", cat: "旅遊交通", kr: "무료", hanja: "無料", zhMeaning: "免費", pron: "mu-ryo (木溜)", breakdown: "무(無) + 료(料)" },

    { id: "hw-19", cat: "美食點餐", kr: "식당", hanja: "食堂", zhMeaning: "餐廳、飯館", pron: "sik-dang (西當)", breakdown: "식(食 入聲→ㄱ) + 당(堂 -ng→ㅇ)" },
    { id: "hw-20", cat: "美食點餐", kr: "요리", hanja: "料理", zhMeaning: "料理、做菜", pron: "yo-ri (優里)", breakdown: "요(料) + 리(理)" },
    { id: "hw-21", cat: "美食點餐", kr: "두부", hanja: "豆腐", zhMeaning: "豆腐", pron: "du-bu (督布)", breakdown: "두(豆) + 부(腐) — 幾乎跟中文一模一樣！" },
    { id: "hw-22", cat: "美食點餐", kr: "냉면", hanja: "冷麵", zhMeaning: "冷麵", pron: "naeng-myeon (能面)", breakdown: "냉(冷 -ng→ㅇ) + 면(麵 -n→ㄴ)" },
    { id: "hw-23", cat: "美食點餐", kr: "소주", hanja: "燒酒", zhMeaning: "燒酒", pron: "so-ju (搜酒)", breakdown: "소(燒) + 주(酒)" },
    { id: "hw-24", cat: "美食點餐", kr: "포장", hanja: "包裝", zhMeaning: "外帶、打包", pron: "po-jang (破將)", breakdown: "포(包) + 장(裝 -ng→ㅇ)" },
    { id: "hw-25", cat: "美食點餐", kr: "계산", hanja: "計算", zhMeaning: "結帳、計算", pron: "gye-san (給散)", breakdown: "계(計) + 산(算 -n→ㄴ)" },
    { id: "hw-26", cat: "美食點餐", kr: "추천", hanja: "推薦", zhMeaning: "推薦（點餐超好用！）", pron: "chu-cheon (出春)", breakdown: "추(推) + 천(薦 -n→ㄴ)" },

    { id: "hw-27", cat: "文化娛樂", kr: "한국", hanja: "韓國", zhMeaning: "韓國", pron: "han-guk (汗古)", breakdown: "한(韓 -n→ㄴ) + 국(國 入聲→ㄱ)" },
    { id: "hw-28", cat: "文化娛樂", kr: "대만", hanja: "台灣", zhMeaning: "台灣", pron: "dae-man (戴曼)", breakdown: "대(台) + 만(灣 -n→ㄴ)" },
    { id: "hw-29", cat: "文化娛樂", kr: "영화", hanja: "映畫", zhMeaning: "電影", pron: "yeong-hwa (永花)", breakdown: "영(映 -ng→ㅇ) + 화(畫)" },
    { id: "hw-30", cat: "文化娛樂", kr: "음악", hanja: "音樂", zhMeaning: "音樂", pron: "eum-ak (恩阿)", breakdown: "음(音 閉唇→ㅁ) + 악(樂 入聲→ㄱ)" },
    { id: "hw-31", cat: "文化娛樂", kr: "사진", hanja: "寫眞", zhMeaning: "照片", pron: "sa-jin (撒金)", breakdown: "사(寫) + 진(眞 -n→ㄴ)" },
    { id: "hw-32", cat: "文化娛樂", kr: "운동", hanja: "運動", zhMeaning: "運動", pron: "un-dong (溫東)", breakdown: "운(運 -n→ㄴ) + 동(動 -ng→ㅇ)" },
    { id: "hw-33", cat: "文化娛樂", kr: "학생", hanja: "學生", zhMeaning: "學生", pron: "hak-saeng (哈森)", breakdown: "학(學 入聲→ㄱ) + 생(生 -ng→ㅇ)" },
    { id: "hw-34", cat: "文化娛樂", kr: "도서관", hanja: "圖書館", zhMeaning: "圖書館", pron: "do-seo-gwan (都搜關)", breakdown: "도(圖) + 서(書) + 관(館 -n→ㄴ)" },
    { id: "hw-35", cat: "文化娛樂", kr: "결혼", hanja: "結婚", zhMeaning: "結婚", pron: "gyeol-hon (給婚)", breakdown: "결(結 入聲→ㄹ) + 혼(婚 -n→ㄴ)" },
    { id: "hw-36", cat: "文化娛樂", kr: "감기", hanja: "感氣", zhMeaning: "感冒", pron: "gam-gi (甘基)", breakdown: "감(感 閉唇→ㅁ) + 기(氣)" }
  ],

  // Step 5B: 漢字解鎖樹 (一字記五詞)
  hanjaRoots: [
    {
      hanja: "學",
      kr: "학",
      pron: "hak（台語：學 hak）",
      tip: "只要記住「學＝학」，舉凡跟學校、學習有關的詞全都秒懂！",
      words: [
        { kr: "학생", hanja: "學生", meaning: "學生", pron: "hak-saeng" },
        { kr: "학교", hanja: "學校", meaning: "學校", pron: "hak-gyo" },
        { kr: "대학", hanja: "大學", meaning: "大學", pron: "dae-hak" },
        { kr: "유학", hanja: "留學", meaning: "留學", pron: "yu-hak" },
        { kr: "방학", hanja: "放學", meaning: "寒暑假（放假）", pron: "bang-hak" }
      ]
    },
    {
      hanja: "食",
      kr: "식",
      pron: "sik（入聲短促收尾）",
      tip: "去韓國玩看到「식」，十之八九都跟「吃」有關！",
      words: [
        { kr: "식당", hanja: "食堂", meaning: "餐廳", pron: "sik-dang" },
        { kr: "음식", hanja: "飲食", meaning: "食物", pron: "eum-sik" },
        { kr: "한식", hanja: "韓食", meaning: "韓式料理", pron: "han-sik" },
        { kr: "간식", hanja: "間食", meaning: "點心、零食", pron: "gan-sik" },
        { kr: "야식", hanja: "夜食", meaning: "宵夜", pron: "ya-sik" }
      ]
    },
    {
      hanja: "電",
      kr: "전",
      pron: "jeon（中文 -n → ㄴ）",
      tip: "「電＝전」加上不同漢字，瞬間解鎖生活 3C 與交通詞！",
      words: [
        { kr: "전화", hanja: "電話", meaning: "電話", pron: "jeon-hwa" },
        { kr: "전기", hanja: "電氣", meaning: "電力、電", pron: "jeon-gi" },
        { kr: "전자", hanja: "電子", meaning: "電子", pron: "jeon-ja" },
        { kr: "전철", hanja: "電鐵", meaning: "電鐵、捷運", pron: "jeon-cheol" },
        { kr: "충전", hanja: "充電", meaning: "充電", pron: "chung-jeon" }
      ]
    },
    {
      hanja: "氣",
      kr: "기",
      pron: "gi（發音幾乎與中文同源）",
      tip: "韓文的「氣＝기」非常活躍，心情、天氣、人氣都用它！",
      words: [
        { kr: "기분", hanja: "氣分", meaning: "心情", pron: "gi-bun" },
        { kr: "인기", hanja: "人氣", meaning: "人氣、受歡迎", pron: "in-gi" },
        { kr: "공기", hanja: "空氣", meaning: "空氣", pron: "gong-gi" },
        { kr: "용기", hanja: "勇氣", meaning: "勇氣", pron: "yong-gi" },
        { kr: "감기", hanja: "感氣", meaning: "感冒", pron: "gam-gi" }
      ]
    },
    {
      hanja: "心",
      kr: "심",
      pron: "sim（台語：心 sim，閉唇 ㅁ）",
      tip: "「心＝심」保留了古代閉口音 -m，發音時雙唇輕閉！",
      words: [
        { kr: "안심", hanja: "安心", meaning: "安心、放心", pron: "an-sim" },
        { kr: "관심", hanja: "關心", meaning: "關心、興趣", pron: "gwan-sim" },
        { kr: "중심", hanja: "中心", meaning: "中心", pron: "jung-sim" },
        { kr: "결심", hanja: "決心", meaning: "決心", pron: "gyeol-sim" },
        { kr: "조심", hanja: "操心", meaning: "小心、注意", pron: "jo-sim" }
      ]
    },
    {
      hanja: "生",
      kr: "생",
      pron: "saeng（中文 -ng → ㅇ）",
      tip: "記住「生＝생」，生日、生活、人生全部通吃！",
      words: [
        { kr: "생일", hanja: "生日", meaning: "生日", pron: "saeng-il" },
        { kr: "생활", hanja: "生活", meaning: "生活", pron: "saeng-hwal" },
        { kr: "학생", hanja: "學生", meaning: "學生", pron: "hak-saeng" },
        { kr: "선생", hanja: "先生", meaning: "老師（선생님）", pron: "seon-saeng" },
        { kr: "인생", hanja: "人生", meaning: "人生", pron: "in-saeng" }
      ]
    }
  ],

  // Step 5C: 純韓文 / 高頻口語 中文諧音速記卡
  mnemonicWords: [
    { id: "mn-1", kr: "사랑해", mnemonic: "撒朗嘿", meaning: "我愛你", pron: "sa-rang-hae", note: "韓劇經典句！對長輩或正式場合說 사랑해요 (撒朗嘿優)。" },
    { id: "mn-2", kr: "고마워", mnemonic: "狗媽喔", meaning: "謝謝（對熟人）", pron: "go-ma-wo", note: "加上 요 變 고마워요 (狗媽喔優) 更有禮貌。" },
    { id: "mn-3", kr: "미안해", mnemonic: "米安嘿", meaning: "對不起（對熟人）", pron: "mi-an-hae", note: "其實 미안 也是漢字「未安」演變來的喔！" },
    { id: "mn-4", kr: "괜찮아", mnemonic: "肯恰那", meaning: "沒關係", pron: "gwaen-cha-na", note: "敬語說 괜찮아요 (肯恰那優)，安慰人必備。" },
    { id: "mn-5", kr: "맛있어요", mnemonic: "馬西搜優", meaning: "好好吃！", pron: "ma-si-sseo-yo", note: "맛(味道) + 있어요(有) 連音變成「馬西搜優」。" },
    { id: "mn-6", kr: "배고파요", mnemonic: "陪狗爬優", meaning: "肚子好餓", pron: "bae-go-pa-yo", note: "畫面記憶：肚子餓到「陪狗爬」！배＝肚子。" },
    { id: "mn-7", kr: "진짜?", mnemonic: "金價？", meaning: "真的嗎？", pron: "jin-jja", note: "台語「金價(真的)」完美神同步！語尾上揚就變問句。" },
    { id: "mn-8", kr: "대박", mnemonic: "大發 (代巴)", meaning: "超厲害！太神了！", pron: "dae-bak", note: "漢字「大舶/大發」演變而來，讚嘆萬用詞。" },
    { id: "mn-9", kr: "잠깐만요", mnemonic: "將乾曼優", meaning: "請等一下 / 借過", pron: "jam-kkan-man-yo", note: "搭地鐵借過、請店員等一下都靠這句！" },
    { id: "mn-10", kr: "주세요", mnemonic: "朱賽優", meaning: "請給我…", pron: "ju-se-yo", note: "點餐神句！前面加東西，例如「물 주세요 (請給我水)」。" },
    { id: "mn-11", kr: "얼마예요?", mnemonic: "歐媽耶優？", meaning: "多少錢？", pron: "eol-ma-ye-yo", note: "血拚逛街必備第一句！" },
    { id: "mn-12", kr: "알았어", mnemonic: "阿拉搜", meaning: "我知道了", pron: "a-ra-sseo", note: "敬語說 알았어요 (阿拉搜優) 或 알겠어요。" },
    { id: "mn-13", kr: "몰라요", mnemonic: "摸拉優", meaning: "我不知道", pron: "mol-la-yo", note: "腦袋「摸」不到答案 → 摸拉優（不知道）。" },
    { id: "mn-14", kr: "화이팅", mnemonic: "懷挺！", meaning: "加油！", pron: "hwa-i-ting", note: "源自英文 Fighting，韓國人最愛喊的打氣詞。" },
    { id: "mn-15", kr: "예뻐요", mnemonic: "耶波優", meaning: "好漂亮！", pron: "ye-ppeo-yo", note: "誇人或誇東西漂亮都適用，聽起來超討喜。" },
    { id: "mn-16", kr: "천천히", mnemonic: "春春嘻", meaning: "慢慢地", pron: "cheon-cheon-hi", note: "聽不懂對方講太快時說「천천히 말해 주세요 (請說慢一點)」。" }
  ]
};
