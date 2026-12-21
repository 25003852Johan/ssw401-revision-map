// 公開版溫習卡、參考來源和原圖座標。
var publicSources = {
    "ifsw": [
        "國際社會工作聯會：社會工作的全球定義",
        "https://www.ifsw.org/what-is-social-work/global-definition-of-social-work/"
    ],
    "swrb": [
        "社會工作者註冊局：《社會工作者註冊條例》",
        "https://www.swrb.org.hk/en/Content.asp?Uid=172"
    ],
    "housing": [
        "房屋委員會：香港公共房屋發展",
        "https://www.housingauthority.gov.hk/en/about-us/photos-and-videos/videos/public-housing-development-in-hong-kong/"
    ],
    "plk": [
        "保良局：歷史里程碑",
        "https://www.poleungkuk.org.hk/en/milestone"
    ],
    "tungwah": [
        "東華三院：創立背景",
        "https://www.tungwah.org.hk/en/about/our-origin/"
    ],
    "welfare": [
        "香港政府：香港概況（社會福利）",
        "https://www.gov.hk/en/about/abouthk/factsheets/docs/social_welfare.pdf"
    ]
};

var cards = [
    {
        "id": "root",
        "parent": "",
        "box": [
            500,
            360,
            192,
            112
        ],
        "title": "香港社會工作",
        "english": "Social Work in Hong Kong",
        "tone": "general",
        "sources": [],
        "body": "呢幅圖有五條主線：社工係乜、福利制度係乜、香港制度點演變、社工點做，以及喺邊度做。用同一件事串起五條線，例如遇到住屋困難，可以分清楚住屋政策同社工實務，再睇歷史上政府同民間點分工。",
        "exam": "先分清制度和專業，再用例子說明誰提供甚麼、怎樣改善處境。",
        "diagram": [
            "概念：定義與福利",
            "脈絡：香港歷史",
            "應用：實務與就業"
        ]
    },
    {
        "id": "nature",
        "parent": "root",
        "box": [
            344,
            199,
            146,
            47
        ],
        "title": "社會工作的性質與定義",
        "english": "The nature and definition of social work",
        "tone": "general",
        "sources": [],
        "body": "同一個「社工」有幾個問法：IFSW 定義講專業使命，香港法例講職位需要甚麼知識和技能，專業特徵解釋社工點解算係專業。三個答案唔可以互相取代。",
        "exam": "見到 global definition 就答宗旨、原則、知識；見到 post 就答法例用語。",
        "diagram": [
            "使命：IFSW",
            "職位：法定定義",
            "專業：四個特徵"
        ]
    },
    {
        "id": "ifsw",
        "parent": "nature",
        "box": [
            199,
            81,
            131,
            37
        ],
        "title": "國際社會工作聯會定義",
        "english": "International Federation of Social Workers (IFSW) definition",
        "tone": "general",
        "sources": [
            "ifsw"
        ],
        "body": "IFSW 把社工定義為一個以實務為本的專業，也是一門學科。目的包括社會變革與發展、社會凝聚、充權和解放；社工同時與人及制度工作，以改善福祉。",
        "exam": "文章可按「做乜、憑乜價值、用乜知識」三層寫，避免淨係寫「幫助人」。",
        "diagram": [
            "宗旨：變革、凝聚、充權",
            "原則：公義、人權、多元",
            "基礎：理論、社會科學、本土知識"
        ]
    },
    {
        "id": "change",
        "parent": "ifsw",
        "box": [
            13,
            44,
            183,
            35
        ],
        "title": "核心宗旨：促進社會變革與發展",
        "english": "Core aim: promote social change and development",
        "tone": "core",
        "sources": [
            "ifsw"
        ],
        "body": "Social change（社會變革）係改變令人持續處於不利位置的制度；social development（社會發展）係改善人同社區發展能力及生活的條件。定義亦提到 social cohesion（社會凝聚）及 empowerment（充權）。",
        "exam": "先寫「人＋制度」；再用 Curing、Caring、Changing 區分個人支援同制度改變，唔好把 Changing 當成輔導的另一個名。",
        "diagram": [
            "找出困難",
            "辨認制度障礙",
            "推動較公道的做法"
        ]
    },
    {
        "id": "rights",
        "parent": "ifsw",
        "box": [
            13,
            82,
            183,
            36
        ],
        "title": "核心原則：社會正義與人權",
        "english": "Core principles: social justice and human rights",
        "tone": "core",
        "sources": [
            "ifsw"
        ],
        "body": "Social justice（社會公義）關心制度有冇公平分配資源同機會；human rights（人權）強調每個人都有尊嚴同基本權利。IFSW 同時列出 collective responsibility（集體責任）和 respect for diversities（尊重多元）。",
        "exam": "寫情境時可先指出受影響的權利，再解釋如果保密要求同保障安全有衝突，可以點處理。",
        "diagram": [
            "人權：人的基本保障",
            "公義：待遇和資源是否公平",
            "多元：不把差異當缺陷"
        ]
    },
    {
        "id": "knowledge",
        "parent": "ifsw",
        "box": [
            13,
            121,
            183,
            36
        ],
        "title": "知識基礎：社會科學與本土知識",
        "english": "Knowledge base: social sciences and indigenous knowledge",
        "tone": "term",
        "sources": [
            "ifsw"
        ],
        "body": "社工會用社工理論、social sciences（社會科學）、humanities（人文學科）及 indigenous knowledge（本土／原住民知識）來理解處境。即係既用有系統嘅理論，也聽本土社群點理解問題同尋找支援。",
        "exam": "先講知識來源，再講點用嚟判斷；避免出現「社工只靠同情心」或「只靠單一理論」的答案。",
        "diagram": [
            "社工理論：指引介入",
            "社會科學及人文：理解脈絡",
            "本土知識：理解社群經驗"
        ]
    },
    {
        "id": "statdef",
        "parent": "nature",
        "box": [
            205,
            197,
            119,
            37
        ],
        "title": "註冊局法定定義",
        "english": "Registration Board's statutory definition",
        "tone": "exam",
        "sources": [
            "swrb"
        ],
        "body": "呢度唔係要背 IFSW 宗旨，而係理解 Social Workers Registration Ordinance（《社會工作者註冊條例》）入面對 social work post（社工職位）的定義。核心在於職務所需的專業知識和技能。",
        "exam": "答法定定義時，把「職位」「知識和技能」「認可社工學位或文憑」連成一句。",
        "diagram": [
            "職務",
            "所需知識及技能",
            "可透過認可學位或文憑取得"
        ]
    },
    {
        "id": "post",
        "parent": "statdef",
        "box": [
            13,
            178,
            183,
            35
        ],
        "title": "社工職位：須具備認可學位或文憑",
        "english": "Social work posts: a recognised degree or diploma is required",
        "tone": "exam",
        "sources": [
            "swrb"
        ],
        "body": "條例對職位的描述以職務為出發點：工作所需的知識及技能，可以透過取得 recognized degree or diploma in social work（認可社工學位或文憑）去獲得。",
        "exam": "關鍵係「社工」資格同「認可」；唔好寫成任何學位都得，亦唔好漏咗條例定義所指的 diploma（文憑）。",
        "diagram": [
            "崗位職務",
            "專業要求",
            "認可社工學位／文憑"
        ]
    },
    {
        "id": "legal",
        "parent": "statdef",
        "box": [
            13,
            217,
            183,
            36
        ],
        "title": "法例依據：社會工作者註冊條例",
        "english": "Legal basis: Social Workers Registration Ordinance",
        "tone": "exam",
        "sources": [
            "swrb"
        ],
        "body": "Social Workers Registration Ordinance（《社會工作者註冊條例》，Cap. 505）係香港社工的法定框架。立法和註冊局成立係兩件事：可分開記 1997 年條例及 1998 年註冊局成立。",
        "exam": "唔好把 IFSW 的國際專業定義寫成香港法例；亦唔好寫 1998 年先訂立法例。",
        "diagram": [
            "1997：條例生效",
            "1998：註冊局成立",
            "法定註冊和專業操守"
        ]
    },
    {
        "id": "profession",
        "parent": "nature",
        "box": [
            205,
            286,
            119,
            38
        ],
        "title": "專業屬性特徵",
        "english": "Characteristics of a profession",
        "tone": "scholar",
        "sources": [],
        "body": "用 Everett Hughes 的 4A 問自己：服務為誰、靠乜知識、能否獨立作專業判斷、需要向邊個負責。專業自主同問責係一對，前者唔等於可以不受守則規限。",
        "exam": "題目指定 Hughes 就答 4A，唔好混成 Greenwood 的專業特徵。",
        "diagram": [
            "服務：Altruism",
            "知識：Authoritative knowledge",
            "規管：Autonomy ＋ Accountability"
        ]
    },
    {
        "id": "hughes",
        "parent": "profession",
        "box": [
            13,
            267,
            183,
            36
        ],
        "title": "休斯四特徵：利他服務與自主權",
        "english": "Hughes's four features: altruistic service and autonomy",
        "tone": "scholar",
        "sources": [],
        "body": "Altruism（利他服務）係把服務對象與公眾利益放在個人利益前；Autonomy（自主權）係在專業框架下作獨立判斷。四個 A 其餘兩個係 Authoritative knowledge 和 Accountability。",
        "exam": "如果題目問 4A，四項都要寫。講 autonomy 時要補一句：有裁量，但仍受倫理、專業標準同法例約束。",
        "diagram": [
            "利他：為誰服務？",
            "自主：如何作判斷？",
            "另外兩項：權威知識、問責"
        ]
    },
    {
        "id": "account",
        "parent": "profession",
        "box": [
            13,
            306,
            183,
            36
        ],
        "title": "專業知識：權威性與問責制",
        "english": "Professional knowledge: authority and accountability",
        "tone": "term",
        "sources": [],
        "body": "Authoritative knowledge（權威性知識）係指有正式理論、研究及訓練支持嘅專業知識，唔係以個人地位壓人。Accountability（問責）指社工須能解釋決策，並對服務對象、社群、專業或法例負責。",
        "exam": "可以一問一答：我為何用這個方法？我怎樣證明決策有理據並符合操守？",
        "diagram": [
            "知識：有何依據",
            "判斷：為何這樣做",
            "問責：要向誰解釋"
        ]
    },
    {
        "id": "welfare",
        "parent": "root",
        "box": [
            701,
            217,
            145,
            48
        ],
        "title": "社會福利與社會工作",
        "english": "Social welfare and social work",
        "tone": "general",
        "sources": [
            "welfare"
        ],
        "body": "Social welfare（社會福利）係回應基本需要的政策、計劃、福利與服務網；Social work（社會工作）係運用專業知識和技巧，與個人、群體、社區及制度一起工作。兩者有交集，但唔係同一回事。",
        "exam": "用「涵蓋範圍、目標、例子」比較。社工可以做宏觀倡議，唔好寫成社工只等於微觀輔導。",
        "diagram": [
            "福利：制度和資源",
            "社工：專業助人實務",
            "交集：把資源接到需要上"
        ]
    },
    {
        "id": "contrast",
        "parent": "welfare",
        "box": [
            867,
            63,
            117,
            37
        ],
        "title": "概念區分",
        "english": "Distinguishing the concepts",
        "tone": "exam",
        "sources": [],
        "body": "Barker 的福利定義焦點係社會提供甚麼、人民的需要有冇得到滿足；NASW 的社工定義焦點係改善或恢復 social functioning（社會功能），同時創造有利嘅社會條件。",
        "exam": "用同一例子對照：綜援係一項制度；了解需要、解釋制度同做好轉介係社工專業行動。",
        "diagram": [
            "制度：有甚麼援助？",
            "實務：如何助人使用資源？",
            "成效：生活與社會功能有冇改善？"
        ]
    },
    {
        "id": "welfaredef",
        "parent": "contrast",
        "box": [
            994,
            44,
            182,
            35
        ],
        "title": "社會福利：宏觀法規與福利制度",
        "english": "Social welfare: overarching legislation and welfare systems",
        "tone": "exam",
        "sources": [],
        "body": "Social welfare 以制度去回應經濟、教育、健康及其他基本需要。Barker 提醒要同時睇「人獲得甚麼」同「需要有幾充分地被滿足」。有政策唔等於人人實際用到。",
        "exam": "定義答「programmes, benefits and services」；用公共房屋或收入援助作制度例子，唔好以一對一輔導代替定義。",
        "diagram": [
            "政策：定方向",
            "計劃：定供應與資格",
            "服務／給付：回應需要"
        ]
    },
    {
        "id": "workdef",
        "parent": "contrast",
        "box": [
            994,
            83,
            182,
            35
        ],
        "title": "社會工作：改善社會功能的助人專業",
        "english": "Social work: a helping profession that improves social functioning",
        "tone": "exam",
        "sources": [],
        "body": "Social functioning 係一個人如何處理日常角色、關係同生活要求。社工可提供輔導同連結具體資源，也可推動有利於案主生活的社會條件。",
        "exam": "避免「社工純粹派福利」。應說明用了甚麼專業方法、改善邊一方面生活或參與。",
        "diagram": [
            "辨認生活困難",
            "專業介入或連結服務",
            "恢復或提升社會功能"
        ]
    },
    {
        "id": "systems",
        "parent": "welfare",
        "box": [
            867,
            210,
            117,
            37
        ],
        "title": "五大社會服務系統",
        "english": "Five major social service systems",
        "tone": "core",
        "sources": [
            "welfare"
        ],
        "body": "呢張圖整理出 education、medical & health、housing、income maintenance、personal welfare 五個範疇。分類時要睇服務的主要目的，唔係只睇由邊個機構做。",
        "exam": "例：綜援係收入保障；長者日常照顧係個人福利；兩者都可能幫同一位長者。",
        "diagram": [
            "教育／醫療衛生",
            "房屋／收入保障",
            "個人福利"
        ]
    },
    {
        "id": "education",
        "parent": "systems",
        "box": [
            994,
            133,
            182,
            35
        ],
        "title": "教育系統",
        "english": "Education system",
        "tone": "core",
        "sources": [],
        "body": "Education（教育）係五大系統之一，回應入學和學習機會。歷史線的免費教育擴展係教育政策，並非個人福利的現金援助。",
        "exam": "如果問歷史例子，可比較較早期的免費小學教育同 1978 九年免費及強迫教育，唔好將兩件事合成同一年。",
        "diagram": [
            "需要：入學及學習",
            "政策：擴大免費教育",
            "歸類：教育而非個人福利"
        ]
    },
    {
        "id": "health",
        "parent": "systems",
        "box": [
            994,
            171,
            182,
            36
        ],
        "title": "醫療衛生",
        "english": "Health care",
        "tone": "core",
        "sources": [],
        "body": "Medical & health（醫療衛生）回應健康和治療需要。例如七十年代的醫療擴充，包括醫院、人手和專科服務。社工幫病人連結生活支援，與提供醫療診治係兩種工作。",
        "exam": "分題時講清楚服務功能：診治和健康服務屬醫療衛生；轉介同出院後資源協調係可能用到的社工方法。",
        "diagram": [
            "健康需要",
            "醫療衛生服務",
            "按需要接上社會支援"
        ]
    },
    {
        "id": "housing",
        "parent": "systems",
        "box": [
            994,
            210,
            182,
            36
        ],
        "title": "房屋政策",
        "english": "Housing policy",
        "tone": "core",
        "sources": [
            "housing"
        ],
        "body": "Housing（房屋）回應住得安全、穩定等需要。可從大火後臨時安置、長期公營房屋同 HOS（居屋）比較不同做法：救急、增加住屋供應、協助置業唔係同一政策。",
        "exam": "分清「安置」「公共房屋」「資助自置」三個目標；見到政策題，唔好把所有房屋措施都寫成現金援助。",
        "diagram": [
            "短期：安置",
            "長期：房屋供應",
            "另一路徑：資助自置"
        ]
    },
    {
        "id": "income",
        "parent": "systems",
        "box": [
            994,
            249,
            182,
            35
        ],
        "title": "收入保障",
        "english": "Income security",
        "tone": "core",
        "sources": [
            "welfare"
        ],
        "body": "Income maintenance（收入保障）以津貼或現金援助回應生活費和收入不足等問題。例如公共援助、綜援及高齡、傷殘津貼示範，唔同計劃的對象同條件並不相同。",
        "exam": "指出「現金支援」同「基本生活」兩個關鍵詞；唔好把 CSSA 同 Disability Allowance 當成同一計劃。",
        "diagram": [
            "生活開支／收入不足",
            "不同類型的現金支援",
            "基本生計有保障"
        ]
    },
    {
        "id": "personal",
        "parent": "systems",
        "box": [
            994,
            287,
            182,
            36
        ],
        "title": "個人福利",
        "english": "Personal welfare",
        "tone": "core",
        "sources": [
            "welfare"
        ],
        "body": "Personal welfare（個人福利）係狹義福利的核心，著重回應個人同家庭的照顧、保護、發展與支援需要。例子包括家庭輔導、院舍照顧、長者及復康服務。",
        "exam": "答「狹義」時配一項個人福利服務；唔好只寫公屋或醫院，嗰啲係其他服務系統。",
        "diagram": [
            "家庭：輔導",
            "個人：照顧或復康",
            "社區：個人及家庭支援"
        ]
    },
    {
        "id": "scope",
        "parent": "welfare",
        "box": [
            867,
            355,
            117,
            37
        ],
        "title": "福利界定範圍",
        "english": "Scope of social welfare",
        "tone": "exam",
        "sources": [],
        "body": "「廣義／狹義」問嘅係同一個詞包幾多範圍。呢張圖把廣義福利連到五大社會服務系統，狹義聚焦 personal welfare；更廣的政策框架亦指出，廣義可延伸至就業等範疇。",
        "exam": "如題目問本圖五大系統，列齊五項；比較 broad / narrow 時要有清晰定義再配例。",
        "diagram": [
            "廣義：跨五大系統",
            "狹義：聚焦個人福利",
            "關係：狹義係廣義其中一部分"
        ]
    },
    {
        "id": "broad",
        "parent": "scope",
        "box": [
            994,
            336,
            182,
            36
        ],
        "title": "廣義福利：涵蓋五大社會服務系統",
        "english": "Welfare in the broad sense: all five social service systems",
        "tone": "exam",
        "sources": [],
        "body": "Broad sense 按本圖的整理，涵蓋教育、醫療衛生、房屋、收入保障及個人福利，並非只指社署服務。較廣的政策框架甚至涵蓋就業等更廣事項。",
        "exam": "如果被問「列出五項」，按本圖的五項完整作答。就業屬更廣口徑的補充，唔好用它取代五項之一。",
        "diagram": [
            "教育＋醫療衛生",
            "房屋＋收入保障",
            "個人福利"
        ]
    },
    {
        "id": "narrow",
        "parent": "scope",
        "box": [
            994,
            375,
            182,
            36
        ],
        "title": "狹義福利：僅指個人福利服務",
        "english": "Welfare in the narrow sense: personal welfare services only",
        "tone": "exam",
        "sources": [],
        "body": "Narrow sense 的重點係 personal welfare，例如家庭支援、照顧、保護與復康。例如家庭服務中心提供輔導或支援。",
        "exam": "「狹義」唔等於「最貧困人士先有」，佢講服務範圍，唔係使用者的資格。",
        "diagram": [
            "範圍：個人福利",
            "例：家庭輔導、院舍照顧",
            "對照：房屋屬另一系統"
        ]
    },
    {
        "id": "practice",
        "parent": "root",
        "box": [
            344,
            503,
            146,
            47
        ],
        "title": "實務層面與工作手法",
        "english": "Levels and methods of practice",
        "tone": "general",
        "sources": [],
        "body": "同一個困難可以喺不同層面處理：微觀處理個人、家庭的需要；中觀處理小組與機構互動；宏觀改變社區或政策上的障礙。實務也包括分辨服務、安排轉介、協調同行同倡議。",
        "exam": "情境題每一層寫明對象、具體行動和成效指標；唔好三層都只寫「提供輔導」。",
        "diagram": [
            "Micro：個人／家庭",
            "Mezzo：小組／機構",
            "Macro：社區／政策"
        ]
    },
    {
        "id": "levels",
        "parent": "practice",
        "box": [
            205,
            400,
            119,
            38
        ],
        "title": "三大實務層面",
        "english": "Three levels of practice",
        "tone": "core",
        "sources": [],
        "body": "Generalist practice（通才實務）會按需要連繫不同層面。以虛構例子說明：社區公共圖書館不易進入，社工可先了解一位輪椅使用者的需要，再與館方及使用者小組協作，最後研究整個地區公共設施的無障礙政策。",
        "exam": "逐層寫目標同可觀察的成效，例如個人能否入館借書、館方有冇完成改善、其他設施有冇採用相同標準。",
        "diagram": [
            "個人使用需要：微觀",
            "館方與使用者小組：中觀",
            "地區公共設施政策：宏觀"
        ]
    },
    {
        "id": "micro",
        "parent": "levels",
        "box": [
            13,
            363,
            183,
            35
        ],
        "title": "微觀層面：個人與家庭個案工作",
        "english": "Micro practice: casework with individuals and families",
        "tone": "core",
        "sources": [],
        "body": "Micro practice（微觀實務）以個人或家庭的需要為焦點。社工唔係代人做決定，而係一起評估困難同已有支援，再定一個可行目標。以虛構例子而言，可以同一位輪椅使用者一起找出日常前往公共設施的可行路線。",
        "exam": "行動加指標：一起試行路線，再兼顧當事人意願，檢視佢可否安心獨立使用。",
        "diagram": [
            "建立關係及評估",
            "共同定目標和做法",
            "檢視當事人能否使用服務"
        ]
    },
    {
        "id": "mezzo",
        "parent": "levels",
        "box": [
            13,
            401,
            183,
            36
        ],
        "title": "中觀層面：小組與機構團體服務",
        "english": "Mezzo practice: services for groups and organisations",
        "tone": "core",
        "sources": [],
        "body": "Mezzo practice（中觀實務）著重小組、同儕網絡或機構團隊的互動。Group work（小組工作）用小組本身嘅互動，支持學習、關係及共同解難；唔係把個案面談同時搬入一間房。",
        "exam": "用虛構的無障礙例子，可以寫使用者小組同館方團隊協作，列出主要障礙同各方可以做嘅改善。",
        "diagram": [
            "對象：小組／團隊",
            "方法：建立互相支援",
            "成效：參與及合作有冇改善"
        ]
    },
    {
        "id": "macro",
        "parent": "levels",
        "box": [
            13,
            440,
            183,
            36
        ],
        "title": "宏觀層面：社區組織與政策倡導",
        "english": "Macro practice: community organising and policy advocacy",
        "tone": "core",
        "sources": [],
        "body": "Macro practice（宏觀實務）把焦點放在服務、社區或制度如何運作。Community organising（社區組織）連結持份者；policy advocacy（政策倡導）提出有理據的改變。例如可檢視整個地區的無障礙標準，而唔係只處理一宗入館困難。",
        "exam": "寫出制度障礙、相關持份者同預期改變。協助一位使用者搵出入館路線，主要仍屬微觀。",
        "diagram": [
            "發現重複出現的障礙",
            "聯合持份者",
            "檢視流程或政策有冇改善"
        ]
    },
    {
        "id": "services",
        "parent": "practice",
        "box": [
            205,
            529,
            119,
            37
        ],
        "title": "具體服務與對象",
        "english": "Services and the people they serve",
        "tone": "example",
        "sources": [
            "welfare"
        ],
        "body": "將服務對象同需要配對：長者可能需要照顧，青年可能需要就業或訓練，康復服務則著重功能和參與。現金援助與直接服務用途不同，可以同時用。",
        "exam": "答題按「對象、需要、合適服務」寫，唔好單靠年齡或身份便推斷全部需要。",
        "diagram": [
            "長者：照顧／支援",
            "青年：就業培訓",
            "復康：功能與參與"
        ]
    },
    {
        "id": "targets",
        "parent": "services",
        "box": [
            13,
            491,
            183,
            35
        ],
        "title": "主要服務對象：長者與青年就業",
        "english": "Key service targets: older adults and youth employment",
        "tone": "example",
        "sources": [],
        "body": "呢格把服務對象（older adults，長者）與服務重點（youth employment，青年就業）放在一起。溫習時拆開：長者可以需要照顧與社區支援；青年就業可透過職業訓練或在職技能支援。",
        "exam": "唔好把「青年就業」寫作一種人士。用「青年 → 有就業需要 → 培訓」三步講明對象與服務。",
        "diagram": [
            "長者 → 照顧和支援",
            "青年 → 就業或訓練",
            "先評估需要，再配對"
        ]
    },
    {
        "id": "cssa",
        "parent": "services",
        "box": [
            13,
            529,
            183,
            35
        ],
        "title": "綜合社會保障援助：綜援現金補助",
        "english": "Comprehensive Social Security Assistance (CSSA): cash support",
        "tone": "example",
        "sources": [
            "welfare"
        ],
        "body": "CSSA（綜合社會保障援助）係為有經濟需要的人提供基本生活現金支援的制度。歷史上 Public Assistance Scheme（公共援助計劃）係綜援的前身。",
        "exam": "CSSA 係一項收入保障制度；解釋援助、評估需要、連結資源先係社工的實務。這裡不列即時申請資格。",
        "diagram": [
            "需要：基本生活開支",
            "工具：現金援助",
            "歷史：公共援助 → 綜援"
        ]
    },
    {
        "id": "da",
        "parent": "services",
        "box": [
            13,
            568,
            183,
            36
        ],
        "title": "傷殘人士津貼：嚴重殘疾經濟支援",
        "english": "Disability Allowance: financial support for people with severe disabilities",
        "tone": "example",
        "sources": [
            "welfare"
        ],
        "body": "Disability Allowance（傷殘津貼）係以現金支援嚴重殘疾人士的津貼，作用同照顧或復康訓練不同。佢係香港社會保障制度的一部分。",
        "exam": "分清「津貼（現金給付）」與「復康（直接服務）」。呢格係概念分類，唔係現行資格指南。",
        "diagram": [
            "對象：嚴重殘疾人士",
            "方式：現金津貼",
            "另類需要：照顧／復康"
        ]
    },
    {
        "id": "roles",
        "parent": "practice",
        "box": [
            205,
            659,
            119,
            37
        ],
        "title": "社工核心角色",
        "english": "Key social worker roles",
        "tone": "term",
        "sources": [],
        "body": "Broker 連結資源，case manager 協調多方服務，advocate 為需要或制度改變發聲。同一個社工可按介入階段扮演不同角色。",
        "exam": "寫答案唔好只列名：逐個角色寫一個動詞，再寫點樣幫到案主。",
        "diagram": [
            "Broker：接駁",
            "Case manager：協調",
            "Advocate：倡議"
        ]
    },
    {
        "id": "broker",
        "parent": "roles",
        "box": [
            13,
            619,
            183,
            36
        ],
        "title": "資源聯繫人：轉介與經紀角色",
        "english": "Resource linker: making referrals and acting as a broker",
        "tone": "term",
        "sources": [],
        "body": "Broker（資源聯繫人）把案主需要同合適服務接駁。轉介唔係淨係交個電話，重點係讓案主知道下一步，以及在需要時檢視能否接到服務。",
        "exam": "考角色題寫「link client to needed resources」。如果主要工作變成長期統籌幾個服務提供者，就更接近 case manager。",
        "diagram": [
            "辨認需要",
            "配對合適服務",
            "轉介並確認接觸方式"
        ]
    },
    {
        "id": "case",
        "parent": "roles",
        "box": [
            13,
            659,
            183,
            35
        ],
        "title": "個案經理：協調多方服務資源",
        "english": "Case manager: coordinating resources across service providers",
        "tone": "term",
        "sources": [],
        "body": "Case manager（個案經理）在同一或多間機構之間統籌協助。例如某人出院後同時需要交通、復康同家居支援，個案經理可同佢商定目標，協調跟進人員同檢視時間。",
        "exam": "Broker 重點係「搵到並接駁」；case manager 重點係「令幾方面的協助配合」。可用進度覆檢做成效指標。",
        "diagram": [
            "共同目標",
            "分配跟進責任",
            "覆檢有冇服務斷層"
        ]
    },
    {
        "id": "advocate",
        "parent": "roles",
        "box": [
            13,
            698,
            183,
            36
        ],
        "title": "政策倡導者：推動社會正義改革",
        "english": "Policy advocate: advancing social justice reform",
        "tone": "term",
        "sources": [],
        "body": "Advocate（倡議者）為案主或群體的權益與未獲回應的需要發聲。政策倡議進一步針對重複出現的制度障礙，提出更公平的規則或安排。",
        "exam": "把「為某位案主爭取支援」同「改變所有人遇到的制度障礙」分開，然後說明兩者同 social justice 的關係。",
        "diagram": [
            "整理障礙和影響",
            "與受影響的人一起發聲",
            "提出可檢視的制度改變"
        ]
    },
    {
        "id": "employment",
        "parent": "root",
        "box": [
            701,
            532,
            145,
            47
        ],
        "title": "香港社工專業現況與就業",
        "english": "Social work in Hong Kong today: profession and employment",
        "tone": "general",
        "sources": [],
        "body": "呢支有兩條線：法定註冊關乎專業資格與操守；就業則關乎社工在哪類單位工作。政府部門、公營機構、志願團體和宗教背景機構都可出現在福利服務網。",
        "exam": "按「條例與註冊局／知識與資格／就業場域」分開寫。卡片唔會把無來源的就業比例當成統計。",
        "diagram": [
            "法規：Cap. 505",
            "專業：認可與註冊",
            "場域：公營／非政府機構"
        ]
    },
    {
        "id": "registration",
        "parent": "employment",
        "box": [
            867,
            483,
            117,
            38
        ],
        "title": "註冊資格與統計",
        "english": "Registration requirements and statistics",
        "tone": "exam",
        "sources": [
            "swrb"
        ],
        "body": "香港註冊框架源於 Cap. 505，由 Social Workers Registration Board（社會工作者註冊局）負責註冊及專業操守。呢張圖整理專業職位及認可學歷概念，但腦圖無列人數或比率。",
        "exam": "考制度題講法律依據、機構角色、認可社工訓練。除非有指定日期同來源，唔好補寫註冊總人數。",
        "diagram": [
            "法律：Cap. 505",
            "機構：註冊局",
            "統計：原圖未列數字"
        ]
    },
    {
        "id": "cap505",
        "parent": "registration",
        "box": [
            994,
            465,
            182,
            35
        ],
        "title": "註冊條例：香港法例第 505 章",
        "english": "Registration Ordinance: Cap. 505, Laws of Hong Kong",
        "tone": "exam",
        "sources": [
            "swrb"
        ],
        "body": "Cap. 505 即 Social Workers Registration Ordinance（《社會工作者註冊條例》）。條例在 1997 年生效，註冊局於 1998 年成立，以管理註冊及專業操守。",
        "exam": "考英文題可用完整法例名稱，再加 Cap. 505；唔好將 505 當年份，亦唔好以入職要求代替法例名稱。",
        "diagram": [
            "Cap. 505：法例章號",
            "1997：條例生效",
            "1998：註冊局成立"
        ]
    },
    {
        "id": "degree",
        "parent": "registration",
        "box": [
            994,
            503,
            182,
            36
        ],
        "title": "學歷要求：須具備認可社工學位",
        "english": "Academic requirement: a recognised social work degree",
        "tone": "exam",
        "sources": [
            "swrb"
        ],
        "body": "圖上用 recognised social work degree（認可社工學位）作重點，條例的「社工職位」定義同時提到 degree or diploma。學歷、職位定義和完成註冊程序係不同問題。",
        "exam": "答法定職位定義時留意 degree or diploma；呢格唔係認可課程／現行註冊資格清單。",
        "diagram": [
            "圖上重點：認可社工學位",
            "職位定義：學位或文憑",
            "專業註冊：另一步"
        ]
    },
    {
        "id": "employers",
        "parent": "employment",
        "box": [
            867,
            584,
            117,
            37
        ],
        "title": "就業機構分佈",
        "english": "Types of employers",
        "tone": "example",
        "sources": [],
        "body": "香港福利並非由政府單獨提供。政府／公營單位與 NGOs（非政府機構）可分工、資助或合作。就業場域要睇機構屬性同期望提供甚麼服務。",
        "exam": "可用社署、醫管局對照志願團體或教會機構；醫管局係公營機構，唔係政府部門。",
        "diagram": [
            "政府部門：社署",
            "公營機構：醫管局",
            "非政府：志願／宗教背景團體"
        ]
    },
    {
        "id": "public",
        "parent": "employers",
        "box": [
            994,
            566,
            182,
            35
        ],
        "title": "政府部門：社署與醫管局",
        "english": "Government sector: Social Welfare Department and Hospital Authority",
        "tone": "example",
        "sources": [],
        "body": "原圖將兩者集中放在公營一邊。Social Welfare Department（社會福利署）係政府部門；Hospital Authority（醫院管理局）係公營法定機構，並非政府部門。可以用「公營體系」概括。",
        "exam": "答機構分類時，分開「政府部門」同「公營機構」兩層，服務領域亦唔同。",
        "diagram": [
            "社署：政府部門",
            "醫管局：公營機構",
            "共同點：都在公營體系"
        ]
    },
    {
        "id": "ngo",
        "parent": "employers",
        "box": [
            994,
            604,
            182,
            36
        ],
        "title": "非政府機構：志願團體與教會",
        "english": "Non-governmental organisations (NGOs): voluntary organisations and churches",
        "tone": "example",
        "sources": [],
        "body": "NGO（非政府機構）可由志願團體或有宗教背景的機構營運，提供家庭、青年、長者或社區服務。政府、NGO 和慈善機構可以合作。NGO 可以接受公帑資助而仍屬非政府機構。",
        "exam": "答「誰出資」和「誰提供」時要拆開，唔好因為接受政府資助就將機構寫成政府部門。",
        "diagram": [
            "政府／社區資源",
            "NGO 組織及提供服務",
            "個人、家庭和社區受惠"
        ]
    },
    {
        "id": "history",
        "parent": "root",
        "box": [
            512,
            686,
            166,
            48
        ],
        "title": "香港社會福利歷史演進",
        "english": "The history of social welfare in Hong Kong",
        "tone": "general",
        "sources": [],
        "body": "主線唔係背一堆年份，而係睇「誰提供、提供甚麼、用甚麼制度」點變。先有慈善與救濟，其後政府更直接介入，再擴展政策服務，最後發展資助監察與專業註冊。民間機構在不同階段都參與，唔係政府出現之後就消失。",
        "exam": "年份題寫年份與事件；論述題至少講一個前後變化，再用兩件事做例證。",
        "diagram": [
            "前期：民間慈善",
            "中段：公共制度擴張",
            "後段：專業化、資助與監察"
        ]
    },
    {
        "id": "early",
        "parent": "history",
        "box": [
            20,
            756,
            208,
            37
        ],
        "title": "早期自由放任與慈善時期",
        "english": "Early laissez-faire and charity",
        "tone": "general",
        "sources": [],
        "body": "早期殖民政府未建立全面福利制度，照顧、救濟同醫療多靠華人慈善、社群組織及宗教團體。政府少介入唔等於完全冇介入，例如東華醫院有民間籌辦，也得到政府支持。",
        "exam": "重點寫「有限政府角色＋民間主導」，再配東華或保良局，避免將早期香港寫成完全冇福利。",
        "diagram": [
            "需要：醫療／救濟／保護",
            "回應：社群及宗教團體",
            "政府：有限介入"
        ]
    },
    {
        "id": "laissez",
        "parent": "early",
        "box": [
            24,
            797,
            200,
            36
        ],
        "title": "極少政策：政府少介入與自由放任",
        "english": "Few policies: limited government intervention and laissez-faire",
        "tone": "term",
        "sources": [],
        "body": "Laissez-faire（自由放任）係形容當時公共介入有限，未有全面教育或福利供應。民間、親族與慈善團體填補部分空缺，例如私塾或免費學校。",
        "exam": "唔好把「少」寫成「零」。用「政府沒有全面政策」對照「民間仍有援助」，會比只寫「政府不介入」準確。",
        "diagram": [
            "政府：少而非零",
            "社群：自助及慈善",
            "結果：服務較零散"
        ]
    },
    {
        "id": "tungwah",
        "parent": "early",
        "box": [
            24,
            836,
            200,
            35
        ],
        "title": "東華醫院：創立年份 1870 年",
        "english": "Tung Wah Hospital: founded in 1870",
        "tone": "exam",
        "sources": [
            "tungwah"
        ],
        "body": "東華醫院說明華人社群在早期福利嘅角色：地方領袖籌建醫院，提供醫療予有需要的人。1870 年立例，1872 年院舍開辦服務，係兩個唔同時間點。",
        "exam": "日期要寫埋事件類型：1870 立例／創立，1872 開辦服務；慈善主導唔代表政府完全缺席。",
        "diagram": [
            "華人社群籌建",
            "1870：立例／創立",
            "1872：提供院舍服務"
        ]
    },
    {
        "id": "plk",
        "parent": "early",
        "box": [
            24,
            874,
            200,
            36
        ],
        "title": "保良局：1878 年起源",
        "english": "Po Leung Kuk: origins in 1878",
        "tone": "exam",
        "sources": [
            "plk"
        ],
        "body": "保良局的起源同保護受拐婦女兒童有關。保良局官方年表以 1878 年為創立年份；原圖另標 1880 年，唔應將兩個年份當成同一個事件。",
        "exam": "如要寫創立年份，可按保良局官方歷史用 1878 年，並講清楚機構當時的服務目的。",
        "diagram": [
            "早期目的：保護婦女兒童",
            "保良局官方年表：1878 年創立",
            "原圖的 1880 標籤不作創立年份依據"
        ]
    },
    {
        "id": "shekperiod",
        "parent": "history",
        "box": [
            256,
            756,
            208,
            37
        ],
        "title": "石硤尾大火與制度建立",
        "english": "Shek Kip Mei fire and the building of welfare institutions",
        "tone": "general",
        "sources": [
            "housing"
        ],
        "body": "1950 至 60 年代由較有限救濟轉向較直接的政府介入。石硤尾大火與安置政策有關，社會福利署成立代表行政架構改變，香港公益金則顯示民間籌款仍有角色。",
        "exam": "唔好話三件事都係大火直接造成。佢哋係同一時期的不同變化：房屋、政府部門同慈善籌款。",
        "diagram": [
            "1953：災後安置",
            "1958：社福部門化",
            "1968：公益金"
        ]
    },
    {
        "id": "fire",
        "parent": "shekperiod",
        "box": [
            260,
            797,
            200,
            36
        ],
        "title": "石硤尾大火：1953 年聖誕夜",
        "english": "Shek Kip Mei fire: Christmas night, 1953",
        "tone": "exam",
        "sources": [
            "housing"
        ],
        "body": "災後大批居民無家可歸，徙置同公共房屋成為政府直接介入住屋的重要轉折。保留嘅原圖寫「聖誕前夕」，房屋委員會則記為 1953 年聖誕夜。",
        "exam": "提到精確日期時，按房屋委員會公開記載寫 1953 年 12 月 25 日（聖誕夜）；論述可集中講災後安置如何影響房屋政策。",
        "diagram": [
            "1953：木屋區大火",
            "災後：臨時安置",
            "政策：政府更直接介入住屋"
        ]
    },
    {
        "id": "swd",
        "parent": "shekperiod",
        "box": [
            260,
            836,
            200,
            35
        ],
        "title": "社會福利署：成立年份 1958 年",
        "english": "Social Welfare Department: established in 1958",
        "tone": "exam",
        "sources": [
            "welfare"
        ],
        "body": "1958 年由 Social Welfare Office（社會福利辦事處）改為獨立的 Social Welfare Department（社會福利署）。重點係政府福利職能有更正式的部門承擔。",
        "exam": "講「由辦事處改為部門」比淨寫 1958 更完整；唔好將社署（行政機關）同社工註冊局（法定專業規管）混淆。",
        "diagram": [
            "原來：Social Welfare Office",
            "1958：改為獨立部門",
            "角色：推動及管理社福"
        ]
    },
    {
        "id": "chest",
        "parent": "shekperiod",
        "box": [
            260,
            874,
            200,
            36
        ],
        "title": "香港公益金：成立年份 1968 年",
        "english": "Community Chest of Hong Kong: established in 1968",
        "tone": "exam",
        "sources": [],
        "body": "The Community Chest of Hong Kong（香港公益金）成立於 1968 年，將慈善籌款有系統地整合，為社會福利服務提供資源。佢唔係政府派綜援的部門。",
        "exam": "年份題答 1968；論述題把公益金放喺民間籌款與社福服務資源一邊，對照政府公共援助。",
        "diagram": [
            "慈善捐款",
            "公益金整合籌募",
            "支援福利服務"
        ]
    },
    {
        "id": "seventies",
        "parent": "history",
        "box": [
            492,
            756,
            208,
            37
        ],
        "title": "七十年代福利大爆發",
        "english": "Rapid welfare expansion in the 1970s",
        "tone": "general",
        "sources": [],
        "body": "政府在社會動盪後加大介入，擴展現金援助、公營房屋、教育同福利規劃。不同政策對應不同需要：收入安全、住屋、學習。",
        "exam": "用至少兩個範疇證明係跨制度擴張，唔好淨係列幾個年份。1973 年的白皮書與五年計劃可說明規劃進一步制度化。",
        "diagram": [
            "收入：公共援助",
            "住屋：公營房屋／居屋",
            "教育：免費教育擴張"
        ]
    },
    {
        "id": "assistance",
        "parent": "seventies",
        "box": [
            496,
            797,
            200,
            36
        ],
        "title": "公共援助計劃：推出年份 1971 年",
        "english": "Public Assistance Scheme: introduced in 1971",
        "tone": "exam",
        "sources": [],
        "body": "Public Assistance Scheme（公共援助計劃）係七十年代初的非供款現金救助，對有經濟困難人士提供基本生活保障，係 CSSA 的前身。由零散救濟轉向較有系統的收入支援係重點。",
        "exam": "寫「1971，非供款現金援助，綜援前身」。唔好答成一個房屋或教育計劃，亦唔好將 1971 寫成 CSSA 同名計劃。",
        "diagram": [
            "1971：公共援助",
            "功能：基本生活現金保障",
            "後續：CSSA"
        ]
    },
    {
        "id": "housingten",
        "parent": "seventies",
        "box": [
            496,
            836,
            200,
            35
        ],
        "title": "十年建屋計劃：1972 年宣布",
        "english": "Ten-year Housing Programme: announced in 1972",
        "tone": "exam",
        "sources": [
            "housing"
        ],
        "body": "十年建屋計劃代表由短期安置走向有計劃的大規模建屋。按房屋委員會記載，計劃於 1972 年宣布，香港房屋委員會於 1973 年成立；原圖標的是 1973 年。",
        "exam": "分開寫宣布十年建屋計劃與新房屋委員會成立，唔好將 1972 同 1973 當成同一件事。",
        "diagram": [
            "1972：宣佈計劃（房屋署）",
            "1973：新房委會成立",
            "意義：長期公共房屋規劃"
        ]
    },
    {
        "id": "nine",
        "parent": "seventies",
        "box": [
            496,
            874,
            200,
            36
        ],
        "title": "九年免費教育：實施年份 1978 年",
        "english": "Nine years of free education: implemented in 1978",
        "tone": "exam",
        "sources": [],
        "body": "1978 年的 nine years of free and compulsory education（九年免費及強迫教育），係擴大免費基礎教育的措施。比較此前的免費小學教育，重點係覆蓋更長的學習階段。",
        "exam": "「九年」係學習年期，「1978」係實施年份。用作廣義福利中的 education 例子，唔好同同年嘅居屋混淆。",
        "diagram": [
            "較早：免費小學教育",
            "1978：九年免費及強迫教育",
            "範疇：教育"
        ]
    },
    {
        "id": "hos",
        "parent": "seventies",
        "box": [
            496,
            913,
            200,
            36
        ],
        "title": "居者有其屋計劃：推出年份 1978 年",
        "english": "Home Ownership Scheme: launched in 1978",
        "tone": "exam",
        "sources": [
            "housing"
        ],
        "body": "Home Ownership Scheme（HOS，居者有其屋計劃）同公共租住房屋一樣屬房屋政策，但目標係協助合資格家庭自置居所，而非暫時安置或公共租住。",
        "exam": "用「1978，資助置業，房屋政策」記。若同十年建屋計劃比較，分開「擴大公共房屋供應」與「資助自置」。",
        "diagram": [
            "需要：有較穩定住屋",
            "工具：資助自置",
            "不是：災後臨時安置"
        ]
    },
    {
        "id": "eighties",
        "parent": "history",
        "box": [
            727,
            756,
            208,
            37
        ],
        "title": "八九十年代中心服務與註冊",
        "english": "Centre-based services and registration in the 1980s and 1990s",
        "tone": "general",
        "sources": [],
        "body": "八九十年代的發展可分三條：社區中心服務擴展，政府以單位成本方法管理資助，社工出現法定註冊。1991 白皮書亦提到預防、發展、支援與補救服務。",
        "exam": "用「服務供應、財政管理、專業監管」三欄分開講；呢三條線互有關係但唔係同一項政策。",
        "diagram": [
            "服務：中心與地區服務",
            "撥款：1988 單位成本",
            "註冊：1997 條例、1998 註冊局"
        ]
    },
    {
        "id": "unit",
        "parent": "eighties",
        "box": [
            731,
            797,
            200,
            36
        ],
        "title": "單位成本資助：實施年份 1988 年",
        "english": "Unit cost subvention: implemented in 1988",
        "tone": "exam",
        "sources": [],
        "body": "Unit cost subvention（單位成本資助）按服務單位分配資助。1988 年 SWD 的資助手冊將受資助與不受資助計劃分開，重點由整體補貼轉到以服務單位計算。",
        "exam": "「單位」同「整筆」係不同撥款邏輯：1988 按服務單位，2001 LSG 按整體撥款並附有表現要求。",
        "diagram": [
            "早期：整體補貼",
            "1988：按服務單位",
            "2001：整筆撥款"
        ]
    },
    {
        "id": "board",
        "parent": "eighties",
        "box": [
            731,
            836,
            200,
            35
        ],
        "title": "社會工作者註冊局：成立年份 1998 年",
        "english": "Social Workers Registration Board: established in 1998",
        "tone": "exam",
        "sources": [
            "swrb"
        ],
        "body": "SWRB（社會工作者註冊局）係法定專業註冊機構，辦理註冊及維護專業操守。可將 1997 條例生效跟 1998 註冊局成立分開。",
        "exam": "呢格考 1998。答附加分可講規管有助專業問責；唔好將註冊局同政府社署或福利資助單位混為一談。",
        "diagram": [
            "1997：條例生效",
            "1998：註冊局成立",
            "功能：註冊與專業操守"
        ]
    },
    {
        "id": "handover",
        "parent": "history",
        "box": [
            962,
            756,
            208,
            37
        ],
        "title": "回歸後與新常態發展",
        "english": "Post-handover changes and the new normal",
        "tone": "general",
        "sources": [],
        "body": "回歸後可從兩邊讀：服務向多樣化及地區支援發展，包括精神衛生和外展；資助方面由單位成本轉向 LSG（整筆撥款）並重視監察。兩邊分別答服務變化同管理變化。",
        "exam": "用一項服務和一項撥款改革答，並指出彈性與問責可以同時存在。",
        "diagram": [
            "服務：走入社區",
            "財政：整筆撥款",
            "管理：表現與協議"
        ]
    },
    {
        "id": "lsg",
        "parent": "handover",
        "box": [
            966,
            797,
            200,
            36
        ],
        "title": "整筆撥款資助：實施年份 2001 年",
        "english": "Lump Sum Grant subvention: implemented in 2001",
        "tone": "exam",
        "sources": [
            "welfare"
        ],
        "body": "Lump Sum Grant（LSG，整筆撥款）於 2001 年實施，由按單位成本轉到讓受資助 NGO 在整筆額度內較彈性地安排資源。機構仍須交代服務表現；可用 SPMS（服務表現監察制度）及 FSA（津貼及服務協議）說明問責。",
        "exam": "唔好寫「變靈活就無監管」。最好用對照句：more flexibility in allocation, with accountability for service performance。",
        "diagram": [
            "撥款：整筆",
            "機構：重新安排資源",
            "問責：協議及表現監察"
        ]
    },
    {
        "id": "outreach",
        "parent": "handover",
        "box": [
            966,
            836,
            200,
            35
        ],
        "title": "當代服務：地區精神衛生與外展服務",
        "english": "Services today: community mental health and outreach services",
        "tone": "example",
        "sources": [],
        "body": "Community mental health（社區精神衛生）把支援放在日常生活與社區；outreach（外展）係服務主動接觸未必會到中心求助的人。兩個概念可結合，但前者係服務範疇，後者係接觸手法。",
        "exam": "可用簡單對照：地區精神衛生答「支援甚麼」，外展答「點接觸」。避免把外展寫成一定係精神科服務。",
        "diagram": [
            "範疇：社區精神衛生",
            "手法：主動外展",
            "共同方向：提高可接觸性"
        ]
    }
];
