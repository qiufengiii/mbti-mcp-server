// Bundled read-only offline fallback dataset for yj-ai-mbti-mcp.
// Synced from MBTI心理志 / SixteenFolio (https://yj-ai.xyz/) canonical data sources.
// Zero external dependencies; used automatically when live /api/geo/* requests fail or --offline is passed.

export const DEFAULT_SITE_URL = "https://yj-ai.xyz";

export const VALID_MBTI_TYPES = Object.freeze([
  "INTJ", "INTP", "ENTJ", "ENTP",
  "INFJ", "INFP", "ENFJ", "ENFP",
  "ISTJ", "ISFJ", "ESTJ", "ESFJ",
  "ISTP", "ISFP", "ESTP", "ESFP",
]);

export const SITE_STATS = Object.freeze({
  canonicalRoutes: 379,
  bilingualUrls: 758,
  markdownMirrors: 758,
  personalityTypes: 16,
  curatedComparisons: 33,
  longtailGuides: 10,
  astrologyPairs: 192,
  tarotCards: 78,
  cognitiveFunctions: 8,
  mcpTools: 5,
  reportChapters: 6,
  nativeCharts: 6,
  freeAiTurns: 5,
  refundDays: 30,
  autoRenew: false,
  shadowArchiveAddon: Object.freeze({
    zh: Object.freeze({ price: 6.9, currency: "CNY", priceFormatted: "¥6.9", includedFreeIn: ["complete"] }),
    en: Object.freeze({ price: 2.49, currency: "USD", priceFormatted: "$2.49", includedFreeIn: ["complete"] }),
  }),
});

export const MBTI_TYPES = Object.freeze({
  "INTJ": {
    "type": "INTJ",
    "temperament": "NT",
    "percentage": "2.1%",
    "consciousStack": [
      "Ni",
      "Te",
      "Fi",
      "Se"
    ],
    "shadowStack": [
      "Ne",
      "Ti",
      "Fe",
      "Si"
    ],
    "zh": {
      "name": "建筑师型人格",
      "nickname": "策略家",
      "temperamentName": "分析家",
      "description": "富有远见与独立精神的战略思想家，习惯从第一性原理拆解复杂系统并提前推演数步演变。INTJ（主导 Ni · 辅助 Te）天生反感低效与盲从，擅长将抽象洞察转化为结构清晰、可长期复利的蓝图。无论身处科技研发、战略咨询还是学术研究，他们都以高标准与冷静笃定的执行力推动实质变革。",
      "traits": [
        "战略远见",
        "独立思考",
        "系统架构",
        "高标准追求",
        "冷静笃定"
      ],
      "careers": [
        "系统架构师",
        "战略规划师",
        "量化与投资分析师",
        "核心软件工程师",
        "科研学者",
        "产品策略负责人"
      ],
      "famous": [
        "玛丽·居里",
        "尼古拉·特斯拉",
        "克里斯托弗·诺兰",
        "米歇尔·奥巴马"
      ],
      "tricksterNote": "Fe 欺骗者：低估潜台词与情绪氛围的杀伤力，常在“我只是说实话”中误伤关系。",
      "shadowSlotNotes": {
        "nemesis": "Ne 对立：一到关键节点就忍不住把各种低概率坏结局全部拉出来彩排。",
        "critic": "Ti 批评家：对自己和他人展开严苛的逻辑自审，总觉得哪里“还不够严谨”。",
        "trickster": "Fe 欺骗者：低估潜台词与情绪氛围的杀伤力，常在“我只是说实话”中误伤关系。",
        "demon": "Si 恶魔：彻底崩溃时会被旧遗憾和细节反刍吞没，拿过去一次失败判整个未来死刑。"
      }
    },
    "en": {
      "name": "The Architect",
      "nickname": "Mastermind",
      "temperamentName": "Analysts",
      "description": "Imaginative, self-directed strategists who treat complexity as a puzzle meant to be redesigned from first principles. INTJs combine deep pattern recognition with disciplined execution, looking several moves ahead to turn ambitious visions into durable systems.",
      "traits": [
        "Strategic Foresight",
        "Intellectual Independence",
        "Systems Thinking",
        "High Standards",
        "Quiet Determination"
      ],
      "careers": [
        "Systems Architect",
        "Management Consultant",
        "Quantitative Analyst",
        "Principal Software Engineer",
        "Research Scientist",
        "Product Strategist"
      ],
      "famous": [
        "Marie Curie",
        "Nikola Tesla",
        "Christopher Nolan",
        "Michelle Obama"
      ],
      "tricksterNote": "Fe Trickster: Underestimates emotional subtext, often bruising trust while convinced you only stated facts.",
      "shadowSlotNotes": {
        "nemesis": "Ne Nemesis: Obsessively worries over chaotic possibilities right when you want certainty.",
        "critic": "Ti Critic: Runs merciless internal logic audits that find flaws in both you and everyone around you.",
        "trickster": "Fe Trickster: Underestimates emotional subtext, often bruising trust while convinced you only stated facts.",
        "demon": "Si Demon: At breaking point, drags up old regrets and uses one past failure to indict the whole future."
      }
    }
  },
  "INTP": {
    "type": "INTP",
    "temperament": "NT",
    "percentage": "3.3%",
    "consciousStack": [
      "Ti",
      "Ne",
      "Si",
      "Fe"
    ],
    "shadowStack": [
      "Te",
      "Ni",
      "Se",
      "Fi"
    ],
    "zh": {
      "name": "逻辑学家型人格",
      "nickname": "思想家",
      "temperamentName": "分析家",
      "description": "好奇心永不枯竭的原理解构者，把世界视为一座可以不断推演与检验的开放实验室。INTP（主导 Ti · 辅助 Ne）擅长捕捉隐藏的逻辑矛盾、打通看似无关的跨学科概念，并提出简洁而具原创性的理论框架。比起头衔或既定权威，他们更在意一个观点在逻辑与事实层面是否真正站得住脚。",
      "traits": [
        "底层逻辑",
        "求知欲强",
        "原创思维",
        "概念弹性",
        "独立自主"
      ],
      "careers": [
        "人工智能研究员",
        "理论物理学家",
        "软件架构师",
        "数学与算法专家",
        "哲学与深度撰稿人",
        "数据科学家"
      ],
      "famous": [
        "阿尔伯特·爱因斯坦",
        "查尔斯·达尔文",
        "比尔·盖茨",
        "艾萨克·牛顿"
      ],
      "tricksterNote": "Se 欺骗者：忽略当下的时间流逝、身体信号和现实紧迫度，直到最后一刻踩雷。",
      "shadowSlotNotes": {
        "nemesis": "Te 对立：焦虑时害怕自己没有产出、没被外界认可，突然变得急躁又爱指挥。",
        "critic": "Ni 批评家：用一条宿命论结论掐死可能性，觉得“再折腾也没意义”。",
        "trickster": "Se 欺骗者：忽略当下的时间流逝、身体信号和现实紧迫度，直到最后一刻踩雷。",
        "demon": "Fi 恶魔：压抑过久后爆发极端的委屈与自厌，觉得自己格格不入且无人懂。"
      }
    },
    "en": {
      "name": "The Logician",
      "nickname": "Thinker",
      "temperamentName": "Analysts",
      "description": "Inventive, relentlessly curious analysts driven by a desire to understand how ideas fit together at the deepest structural level. INTPs question inherited assumptions, spot hidden inconsistencies, and delight in uncovering elegant explanations for intricate phenomena.",
      "traits": [
        "Analytical Precision",
        "Insatiable Curiosity",
        "Original Thinking",
        "Conceptual Flexibility",
        "Autonomous Mind"
      ],
      "careers": [
        "Machine Learning Researcher",
        "Theoretical Physicist",
        "Software Architect",
        "Mathematician",
        "Philosopher & Essayist",
        "Data Scientist"
      ],
      "famous": [
        "Albert Einstein",
        "Charles Darwin",
        "Bill Gates",
        "Tina Fey"
      ],
      "tricksterNote": "Se Trickster: Loses track of time, fatigue, and immediate physical urgency until alarms go off.",
      "shadowSlotNotes": {
        "nemesis": "Te Nemesis: Under stress you fret about measurable progress and turn abruptly rigid or controlling.",
        "critic": "Ni Critic: Slams the door on exploration with cynical 'this will never work' prophecies.",
        "trickster": "Se Trickster: Loses track of time, fatigue, and immediate physical urgency until alarms go off.",
        "demon": "Fi Demon: When pushed past the edge, erupts into raw self-rejection and feeling fundamentally alienated."
      }
    }
  },
  "ENTJ": {
    "type": "ENTJ",
    "temperament": "NT",
    "percentage": "1.8%",
    "consciousStack": [
      "Te",
      "Ni",
      "Se",
      "Fi"
    ],
    "shadowStack": [
      "Ti",
      "Ne",
      "Si",
      "Fe"
    ],
    "zh": {
      "name": "指挥官型人格",
      "nickname": "领导者",
      "temperamentName": "分析家",
      "description": "果敢、笃定且具备宏大格局的战略组织者，总能在混乱与不确定中迅速看清资源配置与破局路径。ENTJ（主导 Te · 辅助 Ni）天生以结果为导向，擅长整合团队力量、消除执行瓶颈并将长远愿景转化为可衡量的里程碑。在最佳状态下，他们不仅战果卓著，更能激发身边人突破原本不敢想象的上限。",
      "traits": [
        "统筹决断",
        "战略格局",
        "高效推进",
        "结果导向",
        "自信担当"
      ],
      "careers": [
        "企业高管与创始人",
        "管理咨询合伙人",
        "商事与并购律师",
        "投资银行家",
        "战略与运营总监",
        "大型项目总负责人"
      ],
      "famous": [
        "史蒂夫·乔布斯",
        "玛格丽特·撒切尔",
        "戈登·拉姆齐",
        "富兰克林·罗斯福"
      ],
      "tricksterNote": "Si 欺骗者：严重忽视过往疲劳信号和身体透支，觉得自己可以一直硬撑。",
      "shadowSlotNotes": {
        "nemesis": "Ti 对立：担心自己底层逻辑不够无懈可击，因而用更快更硬的决策去掩盖犹疑。",
        "critic": "Ne 批评家：把别人的备选发散统统看作干扰或风险，急于一键否决。",
        "trickster": "Si 欺骗者：严重忽视过往疲劳信号和身体透支，觉得自己可以一直硬撑。",
        "demon": "Fe 恶魔：压抑过久会瞬间觉得“全员忘恩负义”，用公开冷酷决裂制造情感寒冬。"
      }
    },
    "en": {
      "name": "The Commander",
      "nickname": "Strategist",
      "temperamentName": "Analysts",
      "description": "Decisive, high-agency leaders who rally people and resources around bold, measurable objectives. ENTJs spot bottlenecks instinctively, build clear structures for scale, and push teams past comfortable limits toward ambitious outcomes.",
      "traits": [
        "Executive Drive",
        "Strategic Clarity",
        "Decisive Action",
        "Structural Mastery",
        "Unwavering Confidence"
      ],
      "careers": [
        "Chief Executive Officer",
        "Venture Capital Partner",
        "Corporate Attorney",
        "Strategy Director",
        "Investment Banker",
        "Operations Executive"
      ],
      "famous": [
        "Steve Jobs",
        "Margaret Thatcher",
        "Gordon Ramsay",
        "Franklin D. Roosevelt"
      ],
      "tricksterNote": "Si Trickster: Ignores warning signs of exhaustion and past recovery lessons until the tank hits zero.",
      "shadowSlotNotes": {
        "nemesis": "Ti Nemesis: Privately doubts whether your logic has hidden cracks, masking it with decisive force.",
        "critic": "Ne Critic: Swats down tangential brainstorming as reckless distraction when stressed.",
        "trickster": "Si Trickster: Ignores warning signs of exhaustion and past recovery lessons until the tank hits zero.",
        "demon": "Fe Demon: At breaking point, concludes everyone is ungrateful and severs rapport with icy finality."
      }
    }
  },
  "ENTP": {
    "type": "ENTP",
    "temperament": "NT",
    "percentage": "3.2%",
    "consciousStack": [
      "Ne",
      "Ti",
      "Fe",
      "Si"
    ],
    "shadowStack": [
      "Ni",
      "Te",
      "Fi",
      "Se"
    ],
    "zh": {
      "name": "辩论家型人格",
      "nickname": "发明家",
      "temperamentName": "分析家",
      "description": "机敏、无畏且充满破局灵感的思想探索者，将既有规则与常规共识视为值得重新拆装的积木。ENTP（主导 Ne · 辅助 Ti）拥有极快的联想速度与犀利的逻辑拆解力，擅长在思想碰撞与快速试错中点燃颠覆性创意。无论创业、创新咨询还是内容传播，他们总能在僵局中打开意想不到的新通道。",
      "traits": [
        "发散创新",
        "机智善辩",
        "敏捷应变",
        "无畏好奇",
        "思维破局"
      ],
      "careers": [
        "连续创业者",
        "创意与增长策略师",
        "产品经理",
        "出庭辩护律师",
        "深度调查记者",
        "创新管理顾问"
      ],
      "famous": [
        "理查德·费曼",
        "马克·吐温",
        "本杰明·富兰克林",
        "小罗伯特·唐尼"
      ],
      "tricksterNote": "Fi 欺骗者：把真实情绪伪装成段子或观点，自己都分不清“我在辩论”还是“我受伤了”。",
      "shadowSlotNotes": {
        "nemesis": "Ni 对立：隐隐焦虑自己的选择没有唯一正解，怕押错人生主线。",
        "critic": "Te 批评家：失衡时变得苛刻急躁，嫌别人推进慢、结果不够漂亮。",
        "trickster": "Fi 欺骗者：把真实情绪伪装成段子或观点，自己都分不清“我在辩论”还是“我受伤了”。",
        "demon": "Se 恶魔：彻底失控时会陷入冲动消费、极限刺激或鲁莽挑衅的毁灭循环。"
      }
    },
    "en": {
      "name": "The Debater",
      "nickname": "Visionary",
      "temperamentName": "Analysts",
      "description": "Quick-witted, entrepreneurial explorers of ideas who treat conventional wisdom as an invitation to experiment. ENTPs connect disparate domains with effortless energy, sharpening concepts through lively debate and rapid prototyping.",
      "traits": [
        "Divergent Creativity",
        "Intellectual Playfulness",
        "Rapid Adaptability",
        "Fearless Curiosity",
        "Persuasive Wit"
      ],
      "careers": [
        "Startup Founder",
        "Creative Strategist",
        "Product Manager",
        "Trial Lawyer",
        "Investigative Journalist",
        "Innovation Consultant"
      ],
      "famous": [
        "Richard Feynman",
        "Mark Twain",
        "Benjamin Franklin",
        "Robert Downey Jr."
      ],
      "tricksterNote": "Fi Trickster: Disguises hurt feelings as witty debate, losing track of what actually matters to you.",
      "shadowSlotNotes": {
        "nemesis": "Ni Nemesis: Quietly frets about picking the wrong overarching direction for your life.",
        "critic": "Te Critic: Turns sharply impatient with messy execution and slow timelines when overwhelmed.",
        "trickster": "Fi Trickster: Disguises hurt feelings as witty debate, losing track of what actually matters to you.",
        "demon": "Se Demon: At rock bottom, dives into impulsive thrills or reckless provocation to feel in control."
      }
    }
  },
  "INFJ": {
    "type": "INFJ",
    "temperament": "NF",
    "percentage": "1.5%",
    "consciousStack": [
      "Ni",
      "Fe",
      "Ti",
      "Se"
    ],
    "shadowStack": [
      "Ne",
      "Fi",
      "Te",
      "Si"
    ],
    "zh": {
      "name": "提倡者型人格",
      "nickname": "理想主义者",
      "temperamentName": "外交家",
      "description": "沉静深邃且意志坚定的洞察者，将对人性动机的敏锐直觉与守护公平意义的使命感融为一体。作为人群中占比最稀缺的类型之一，INFJ（主导 Ni · 辅助 Fe）能透过客套表象捕捉长远趋势与隐秘情绪，以温和却极具穿透力的方式启发他人成长并推动持久的正向改变。",
      "traits": [
        "深邃洞察",
        "理想信念",
        "细腻共情",
        "意义追寻",
        "温柔坚定"
      ],
      "careers": [
        "心理咨询师",
        "深度作家与编辑",
        "用户体验研究员",
        "组织发展与高管教练",
        "公益项目负责人",
        "品牌与设计策略师"
      ],
      "famous": [
        "马丁·路德·金",
        "纳尔逊·曼德拉",
        "卡尔·荣格",
        "柏拉图"
      ],
      "tricksterNote": "Te 欺骗者：低估硬规则、明码标价与直接谈判的价值，总盼着别人“自觉懂你”。",
      "shadowSlotNotes": {
        "nemesis": "Ne 对立：越想看清唯一真相，越担心别人隐瞒动机、未来藏着背叛。",
        "critic": "Fi 批评家：用极高的道德标尺拷问自己，动不动陷入“我是不是还不够好”的内疚。",
        "trickster": "Te 欺骗者：低估硬规则、明码标价与直接谈判的价值，总盼着别人“自觉懂你”。",
        "demon": "Si 恶魔：彻底寒心时会把过往所有委屈逐帧回放，筑起无人能跨的冰墙。"
      }
    },
    "en": {
      "name": "The Advocate",
      "nickname": "Counselor",
      "temperamentName": "Diplomats",
      "description": "Quietly perceptive idealists who pair uncanny insight into human motivation with a steady commitment to meaningful change. Among the rarest personality types, INFJs seek depth over noise and devote their energy to helping people and ideas reach their fullest integrity.",
      "traits": [
        "Deep Foresight",
        "Principled Idealism",
        "Nuanced Empathy",
        "Meaning-Seeking",
        "Quiet Conviction"
      ],
      "careers": [
        "Clinical Psychologist",
        "Editorial Writer",
        "UX Researcher",
        "Organizational Coach",
        "Nonprofit Director",
        "Design Strategist"
      ],
      "famous": [
        "Martin Luther King Jr.",
        "Nelson Mandela",
        "Carl Jung",
        "Lady Gaga"
      ],
      "tricksterNote": "Te Trickster: Underrates crisp rules, clear pricing, and direct bargaining—hoping people 'just sense' fairness.",
      "shadowSlotNotes": {
        "nemesis": "Ne Nemesis: Frets that hidden agendas or unpredictable betrayals lurk behind calm surfaces.",
        "critic": "Fi Critic: Holds you to punishing moral perfection, looping quietly on 'maybe I am failing them'.",
        "trickster": "Te Trickster: Underrates crisp rules, clear pricing, and direct bargaining—hoping people 'just sense' fairness.",
        "demon": "Si Demon: Once betrayed, replays every past slight in sharp detail to justify permanent withdrawal."
      }
    }
  },
  "INFP": {
    "type": "INFP",
    "temperament": "NF",
    "percentage": "4.4%",
    "consciousStack": [
      "Fi",
      "Ne",
      "Si",
      "Te"
    ],
    "shadowStack": [
      "Fe",
      "Ni",
      "Se",
      "Ti"
    ],
    "zh": {
      "name": "调停者型人格",
      "nickname": "梦想家",
      "temperamentName": "外交家",
      "description": "内心丰盈、忠于真实价值且富有诗意创造力的探索者。INFP（主导 Fi · 辅助 Ne）拥有高度清晰的道德罗盘与细腻的情感感知力，他们不只关心一件事是否成功，更在意它是否真诚、善意且契合内心信念。温和外表下潜藏着坚韧的独立意志，常在文学、艺术、心理助人与人文设计中绽放独特光芒。",
      "traits": [
        "价值笃定",
        "诗意想象",
        "真诚共情",
        "温柔独立",
        "人文审美"
      ],
      "careers": [
        "作家与编剧",
        "心理治疗与咨询师",
        "品牌故事策划",
        "视觉插画与设计师",
        "人文公益倡导者",
        "独立音乐与内容创作者"
      ],
      "famous": [
        "威廉·莎士比亚",
        "J.R.R.托尔金",
        "宫崎骏",
        "弗洛伦斯·南丁格尔"
      ],
      "tricksterNote": "Se 欺骗者：在冲突现场容易当机，事后才猛然想起“刚才其实应该立刻反击”。",
      "shadowSlotNotes": {
        "nemesis": "Fe 对立：一边渴望融入群体、不被讨厌，一边痛恨被迫戴上面具迎合。",
        "critic": "Ni 批评家：用阴沉的直觉预言“你想要的理想永远不可能实现”。",
        "trickster": "Se 欺骗者：在冲突现场容易当机，事后才猛然想起“刚才其实应该立刻反击”。",
        "demon": "Ti 恶魔：绝望时会用冰冷刻薄的逻辑逐条拆解自己，陷入深层自我否定。"
      }
    },
    "en": {
      "name": "The Mediator",
      "nickname": "Dreamer",
      "temperamentName": "Diplomats",
      "description": "Reflective, deeply authentic visionaries guided by an unwavering inner moral compass. INFPs look beneath surface appearances to discover poetic meaning, champion overlooked voices, and craft work that feels honest to who they truly are.",
      "traits": [
        "Values-Driven",
        "Rich Imagination",
        "Gentle Empathy",
        "Authentic Voice",
        "Open-Minded Spirit"
      ],
      "careers": [
        "Author & Screenwriter",
        "Licensed Therapist",
        "Brand Storyteller",
        "Visual Illustrator",
        "Humanitarian Advocate",
        "Composer & Musician"
      ],
      "famous": [
        "William Shakespeare",
        "J.R.R. Tolkien",
        "Hayao Miyazaki",
        "Florence Nightingale"
      ],
      "tricksterNote": "Se Trickster: Freezes in fast real-time friction, only thinking of the sharp reply two hours later.",
      "shadowSlotNotes": {
        "nemesis": "Fe Nemesis: Torn between wanting to be liked by the room and refusing to fake harmony.",
        "critic": "Ni Critic: Projects bleak certainty that your ideals will always fall short of reality.",
        "trickster": "Se Trickster: Freezes in fast real-time friction, only thinking of the sharp reply two hours later.",
        "demon": "Ti Demon: At the bottom, turns icy logic inward to mercilessly dismantle your own worth."
      }
    }
  },
  "ENFJ": {
    "type": "ENFJ",
    "temperament": "NF",
    "percentage": "2.5%",
    "consciousStack": [
      "Fe",
      "Ni",
      "Se",
      "Ti"
    ],
    "shadowStack": [
      "Fi",
      "Ne",
      "Si",
      "Te"
    ],
    "zh": {
      "name": "主人公型人格",
      "nickname": "教育家",
      "temperamentName": "外交家",
      "description": "温暖、极富感召力且善于凝聚人心的引路人，天生能看见他人身上的闪光点并帮助其落地成长。ENFJ（主导 Fe · 辅助 Ni）将高情商的情绪觉察与长远战略眼光结合，能迅速在多元化群体中建立信任、弥合分歧并推动共同目标实现，是团队文化与公共沟通中的核心引擎。",
      "traits": [
        "磁力温暖",
        "赋能领导",
        "高情商共情",
        "凝聚共识",
        "使命驱动"
      ],
      "careers": [
        "高管与团队教练",
        "人力资源与组织文化总监",
        "教育者与培训专家",
        "公关与传播总监",
        "社区与生态运营负责人",
        "心理与生涯规划顾问"
      ],
      "famous": [
        "奥普拉·温弗瑞",
        "巴拉克·奥巴马",
        "玛雅·安吉罗",
        "马拉拉·优素福扎伊"
      ],
      "tricksterNote": "Si 欺骗者：忘记过去已经透支过的教训，一听求助就习惯性再次满血承诺。",
      "shadowSlotNotes": {
        "nemesis": "Fi 对立：总担心自己内心的真实喜恶不够“高尚”或自私，因而压抑个人底线。",
        "critic": "Ne 批评家：焦虑时容易把一句无心之言脑补出十种失和剧本。",
        "trickster": "Si 欺骗者：忘记过去已经透支过的教训，一听求助就习惯性再次满血承诺。",
        "demon": "Te 恶魔：绝望时会瞬间变身冰冷的裁判者，甩出硬指标彻底切割关系。"
      }
    },
    "en": {
      "name": "The Protagonist",
      "nickname": "Mentor",
      "temperamentName": "Diplomats",
      "description": "Warm, articulate catalysts who bring out the best in individuals and unite groups around a shared purpose. ENFJs sense the emotional climate of a room effortlessly, combining charismatic communication with organized, people-centered leadership.",
      "traits": [
        "Magnetic Warmth",
        "Empowering Leadership",
        "High Emotional Intelligence",
        "Purposeful Organization",
        "Generous Mentorship"
      ],
      "careers": [
        "Executive Coach",
        "People & Culture Director",
        "University Educator",
        "Public Relations Director",
        "Community Builder",
        "Diplomatic Advisor"
      ],
      "famous": [
        "Oprah Winfrey",
        "Barack Obama",
        "Maya Angelou",
        "Malala Yousafzai"
      ],
      "tricksterNote": "Si Trickster: Forgets how burned out the last over-commitment left you and says yes all over again.",
      "shadowSlotNotes": {
        "nemesis": "Fi Nemesis: Quietly worries your private likes and limits make you 'selfish', so you swallow them.",
        "critic": "Ne Critic: Turns one casual frown into ten spiraling theories about unspoken resentment.",
        "trickster": "Si Trickster: Forgets how burned out the last over-commitment left you and says yes all over again.",
        "demon": "Te Demon: At breaking point, drops warmth completely and judges others with icy transactional rules."
      }
    }
  },
  "ENFP": {
    "type": "ENFP",
    "temperament": "NF",
    "percentage": "8.1%",
    "consciousStack": [
      "Ne",
      "Fi",
      "Te",
      "Si"
    ],
    "shadowStack": [
      "Ni",
      "Fe",
      "Ti",
      "Se"
    ],
    "zh": {
      "name": "竞选者型人格",
      "nickname": "激励者",
      "temperamentName": "外交家",
      "description": "热情洋溢、充满想象力且自带连接磁场的创意催化剂，总能在平凡日常里发现令人兴奋的新可能。ENFP（主导 Ne · 辅助 Fi）由好奇心与真实价值观共同驱动，擅长跨界联结人脉与故事、点燃团队士气，并坚持用更具人情味和创造力的方式重塑沉闷陈旧的规则。",
      "traits": [
        "热情洋溢",
        "创意爆发",
        "真诚连接",
        "灵动适应",
        "价值热忱"
      ],
      "careers": [
        "创意总监",
        "品牌与增长营销专家",
        "纪录片与内容制作人",
        "学习体验设计师",
        "播客主持与专栏记者",
        "人才与企业文化伙伴"
      ],
      "famous": [
        "罗宾·威廉姆斯",
        "沃尔特·迪士尼",
        "昆汀·塔伦蒂诺",
        "基努·里维斯"
      ],
      "tricksterNote": "Ti 欺骗者：在争论里容易混淆“我觉得不舒服”和“这逻辑不成立”，事后懊恼。",
      "shadowSlotNotes": {
        "nemesis": "Ni 对立：一旦情绪下坠，就会被一种“一切注定搞砸”的隧道视野死死吸住。",
        "critic": "Fe 批评家：突然过度担忧自己在别人眼里是不是“太吵、太蠢、让人厌烦”。",
        "trickster": "Ti 欺骗者：在争论里容易混淆“我觉得不舒服”和“这逻辑不成立”，事后懊恼。",
        "demon": "Se 恶魔：彻底崩溃时会借报复性熬夜、暴食或冲动决定去对抗失控感。"
      }
    },
    "en": {
      "name": "The Campaigner",
      "nickname": "Champion",
      "temperamentName": "Diplomats",
      "description": "Enthusiastic, inventive connectors who radiate curiosity about people, stories, and uncharted possibilities. ENFPs bring contagious momentum to creative collaborations, spotting meaningful connections where others see separate worlds.",
      "traits": [
        "Infectious Enthusiasm",
        "Creative Originality",
        "Warm Sociability",
        "Adaptive Curiosity",
        "Authentic Optimism"
      ],
      "careers": [
        "Creative Director",
        "Brand & Growth Marketer",
        "Documentary Producer",
        "Learning Experience Designer",
        "Podcast Host & Journalist",
        "Talent & Culture Partner"
      ],
      "famous": [
        "Robin Williams",
        "Walt Disney",
        "Quentin Tarantino",
        "Keanu Reeves"
      ],
      "tricksterNote": "Ti Trickster: Blends emotional discomfort with logical contradiction mid-argument, losing footing.",
      "shadowSlotNotes": {
        "nemesis": "Ni Nemesis: Under stress, open optimism narrows into a dark tunnel insisting 'everything is doomed'.",
        "critic": "Fe Critic: Suddenly frets over being 'too loud, needy, or exhausting' in everyone else's eyes.",
        "trickster": "Ti Trickster: Blends emotional discomfort with logical contradiction mid-argument, losing footing.",
        "demon": "Se Demon: Hits rock bottom via impulsive late-night binges or rash life pivots just to feel free."
      }
    }
  },
  "ISTJ": {
    "type": "ISTJ",
    "temperament": "SJ",
    "percentage": "11.6%",
    "consciousStack": [
      "Si",
      "Te",
      "Fi",
      "Ne"
    ],
    "shadowStack": [
      "Se",
      "Ti",
      "Fe",
      "Ni"
    ],
    "zh": {
      "name": "物流师型人格",
      "nickname": "检查员",
      "temperamentName": "守护者",
      "description": "沉稳严谨、言出必行的事实守护者，是团队、组织与家庭中最值得托付的中流砥柱。ISTJ（主导 Si · 辅助 Te）信赖经过亲身检验的证据、清晰的制度标准与有条不紊的执行节奏。他们不爱夸夸其谈，而是用一次次准时无误的交付与高度自律的担当赢得持久敬重。",
      "traits": [
        "可靠稳健",
        "注重细节",
        "履约担当",
        "事实导向",
        "冷静自律"
      ],
      "careers": [
        "注册会计师",
        "合规与风控审计师",
        "运营与供应链总监",
        "大型项目经理",
        "土木与质量工程师",
        "法官与法务专家"
      ],
      "famous": [
        "沃伦·巴菲特",
        "安吉拉·默克尔",
        "乔治·华盛顿",
        "娜塔莉·波特曼"
      ],
      "tricksterNote": "Fe 欺骗者：常因语气过直忽略了面子与氛围，事后才疑惑“我明明只是陈述事实”。",
      "shadowSlotNotes": {
        "nemesis": "Se 对立：总警惕别人太过莽撞或环境失控，难以真正放松享受当下即兴。",
        "critic": "Ti 批评家：对逻辑不严密或偷工减料的借口异常挑剔，连自己一点小错也难原谅。",
        "trickster": "Fe 欺骗者：常因语气过直忽略了面子与氛围，事后才疑惑“我明明只是陈述事实”。",
        "demon": "Ni 恶魔：彻底绝望时会被一种无法扭转的末日宿命感击穿，拒绝一切变通。"
      }
    },
    "en": {
      "name": "The Logistician",
      "nickname": "Inspector",
      "temperamentName": "Sentinels",
      "description": "Steady, thorough stewards of facts, craft, and accountability whose word carries unmistakable weight. ISTJs build trust through consistent follow-through, methodical preparation, and respect for proven standards that keep vital institutions running smoothly.",
      "traits": [
        "Rock-Solid Reliability",
        "Methodical Precision",
        "Duty & Integrity",
        "Fact-Based Judgment",
        "Calm Discipline"
      ],
      "careers": [
        "Certified Public Accountant",
        "Compliance & Risk Auditor",
        "Operations Manager",
        "Supply Chain Director",
        "Civil Engineer",
        "Appellate Judge"
      ],
      "famous": [
        "Warren Buffett",
        "Angela Merkel",
        "George Washington",
        "Natalie Portman"
      ],
      "tricksterNote": "Fe Trickster: Underestimates tone and social cushioning, leaving people stung when you only meant facts.",
      "shadowSlotNotes": {
        "nemesis": "Se Nemesis: Watches warily for reckless surprises in the present, making pure spontaneity hard to trust.",
        "critic": "Ti Critic: Picks apart sloppy logic harshly—and holds yourself to that same unforgiving standard.",
        "trickster": "Fe Trickster: Underestimates tone and social cushioning, leaving people stung when you only meant facts.",
        "demon": "Ni Demon: At exhaustion's edge, falls into fatalistic dread convinced nothing can be salvaged."
      }
    }
  },
  "ISFJ": {
    "type": "ISFJ",
    "temperament": "SJ",
    "percentage": "13.8%",
    "consciousStack": [
      "Si",
      "Fe",
      "Ti",
      "Ne"
    ],
    "shadowStack": [
      "Se",
      "Fi",
      "Te",
      "Ni"
    ],
    "zh": {
      "name": "守卫者型人格",
      "nickname": "保护者",
      "temperamentName": "守护者",
      "description": "温和体贴、细致入微且极富责任心的守护者，总能记住那些让他人倍感安心的生活细节。ISFJ（主导 Si · 辅助 Fe）将扎实可靠的执行力与真挚低调的关怀融为一体，不争抢聚光灯，却用持续而笃定的行动维系团队运转与亲密关系的温暖底色，是极富韧性的长期主义者。",
      "traits": [
        "细致体贴",
        "低调担当",
        "可靠记忆",
        "温和守护",
        "忠实守信"
      ],
      "careers": [
        "临床护理与健康管理师",
        "中小学与特教教师",
        "社会工作者",
        "客户成功与体验负责人",
        "档案与博物馆策展人",
        "医疗与教育行政主管"
      ],
      "famous": [
        "罗莎·帕克斯",
        "伊丽莎白二世",
        "碧昂丝",
        "凯特·米德尔顿"
      ],
      "tricksterNote": "Te 欺骗者：很不擅长明码标价地谈回报与分工，常因不好意思开口而吃哑巴亏。",
      "shadowSlotNotes": {
        "nemesis": "Se 对立：总担心突发状况会打破安稳，在节奏过快或充满不确定时格外紧绷。",
        "critic": "Fi 批评家：把一点正常自私都定罪为“我是不是太自私”，悄悄消耗自我价值感。",
        "trickster": "Te 欺骗者：很不擅长明码标价地谈回报与分工，常因不好意思开口而吃哑巴亏。",
        "demon": "Ni 恶魔：彻底心死时会被“一切再也回不去了”的阴冷预感冻结，筑起安静的绝望。"
      }
    },
    "en": {
      "name": "The Defender",
      "nickname": "Protector",
      "temperamentName": "Sentinels",
      "description": "Attentive, deeply conscientious guardians who remember the small details that make people feel genuinely cared for. ISFJs pair quiet warmth with remarkable organizational diligence, creating stability and trust wherever they invest their devotion.",
      "traits": [
        "Thoughtful Care",
        "Quiet Devotion",
        "Detail Memory",
        "Practical Warmth",
        "Humble Reliability"
      ],
      "careers": [
        "Nurse Practitioner",
        "Elementary & Special Educator",
        "Clinical Social Worker",
        "Customer Success Lead",
        "Archivist & Curator",
        "Healthcare Administrator"
      ],
      "famous": [
        "Rosa Parks",
        "Queen Elizabeth II",
        "Beyoncé",
        "Kate Middleton"
      ],
      "tricksterNote": "Te Trickster: Struggles to ask cleanly for fair credit, pay, or task division until burnout hits.",
      "shadowSlotNotes": {
        "nemesis": "Se Nemesis: Stays subtly guarded against sudden surprises or chaotic shifts that break safety.",
        "critic": "Fi Critic: Labels even healthy self-care as 'selfish', quietly chipping away at self-worth.",
        "trickster": "Te Trickster: Struggles to ask cleanly for fair credit, pay, or task division until burnout hits.",
        "demon": "Ni Demon: When heartbroken, freezes inside a stark conviction that the future holds no warmth."
      }
    }
  },
  "ESTJ": {
    "type": "ESTJ",
    "temperament": "SJ",
    "percentage": "8.7%",
    "consciousStack": [
      "Te",
      "Si",
      "Ne",
      "Fi"
    ],
    "shadowStack": [
      "Ti",
      "Se",
      "Ni",
      "Fe"
    ],
    "zh": {
      "name": "总经理型人格",
      "nickname": "监督者",
      "temperamentName": "守护者",
      "description": "务实果敢、条理分明且深谙执行规律的组织管理者，最擅长把混乱复杂的事务理顺为井然有序的体系。ESTJ（主导 Te · 辅助 Si）尊重公平规则、清晰权责与经得起检验的实绩，当团队停滞不前或需要有人拍板兜底时，他们总能挺身而出，用坚定行动把蓝图变成现实成果。",
      "traits": [
        "统筹高效",
        "规则清晰",
        "务实果断",
        "责任担当",
        "直言坦荡"
      ],
      "careers": [
        "首席运营官",
        "资深项目总监",
        "商业银行与财务主管",
        "销售运营负责人",
        "检察官与法务总监",
        "酒店与连锁运营总经理"
      ],
      "famous": [
        "亨利·福特",
        "约翰·洛克菲勒",
        "索尼娅·索托马约尔",
        "玛莎·斯图尔特"
      ],
      "tricksterNote": "Ni 欺骗者：过于信赖既有经验和当下指标，容易低估慢变量的长期拐点。",
      "shadowSlotNotes": {
        "nemesis": "Ti 对立：潜意识里警惕别人用歪理推翻规则，因此愈发依赖硬标准防身。",
        "critic": "Se 批评家：高压下对拖拉散漫、临场失误零容忍，很容易当场严厉纠偏。",
        "trickster": "Ni 欺骗者：过于信赖既有经验和当下指标，容易低估慢变量的长期拐点。",
        "demon": "Fe 恶魔：压抑过久会觉得“大家都在排挤辜负我”，瞬间切断人情往来进入冰封。"
      }
    },
    "en": {
      "name": "The Executive",
      "nickname": "Director",
      "temperamentName": "Sentinels",
      "description": "Pragmatic, results-focused organizers who bring clarity, momentum, and accountability to complex endeavors. ESTJs respect fairness, clear expectations, and measurable competence—stepping up naturally to turn scattered efforts into reliable execution.",
      "traits": [
        "Decisive Organization",
        "Results Orientation",
        "Clear Accountability",
        "Civic Responsibility",
        "Direct Candor"
      ],
      "careers": [
        "Chief Operating Officer",
        "Senior Program Manager",
        "Commercial Banking Director",
        "Sales Operations VP",
        "Federal Prosecutor",
        "Hospitality General Manager"
      ],
      "famous": [
        "Henry Ford",
        "Sonia Sotomayor",
        "John D. Rockefeller",
        "Martha Stewart"
      ],
      "tricksterNote": "Ni Trickster: Trusts concrete track records so heavily that subtle long-term shifts catch you off guard.",
      "shadowSlotNotes": {
        "nemesis": "Ti Nemesis: Guards anxiously against loopholes or shaky logic that could derail the structure.",
        "critic": "Se Critic: Turns fiercely intolerant of sluggish execution or clumsy live mistakes under heat.",
        "trickster": "Ni Trickster: Trusts concrete track records so heavily that subtle long-term shifts catch you off guard.",
        "demon": "Fe Demon: At breaking point, concludes the whole group is against you and freezes out warmth completely."
      }
    }
  },
  "ESFJ": {
    "type": "ESFJ",
    "temperament": "SJ",
    "percentage": "12.3%",
    "consciousStack": [
      "Fe",
      "Si",
      "Ne",
      "Ti"
    ],
    "shadowStack": [
      "Fi",
      "Se",
      "Ni",
      "Te"
    ],
    "zh": {
      "name": "执政官型人格",
      "nickname": "供给者",
      "temperamentName": "守护者",
      "description": "热忱周到、深谙人情脉络且极具凝聚力的社区建造者，擅长把松散的人群编织成彼此守望的温暖共同体。ESFJ（主导 Fe · 辅助 Si）敏锐感知他人的情绪与实际需要，以务实可靠的组织力照顾周全，让职场团队、客户合作与家庭聚会都洋溢着秩序感与被珍视的温度。",
      "traits": [
        "热心周到",
        "人际枢纽",
        "务实关怀",
        "合作共赢",
        "重视归属"
      ],
      "careers": [
        "人力资源与员工体验主管",
        "大型活动与体验总监",
        "医护与患者协调专员",
        "大客户关系总监",
        "学校辅导与德育教师",
        "公关与品牌合作经理"
      ],
      "famous": [
        "泰勒·斯威夫特",
        "休·杰克曼",
        "詹妮弗·加纳",
        "比尔·克林顿"
      ],
      "tricksterNote": "Ni 欺骗者：过度看重眼前气氛是否融洽，容易忽略关系背后长期的隐患走势。",
      "shadowSlotNotes": {
        "nemesis": "Fi 对立：暗暗害怕自己心底真实的不满显得自私刻薄，于是把怨气埋得更深。",
        "critic": "Se 批评家：失衡时会对别人不得体的举止、迟到或不懂规矩格外恼火挑剔。",
        "trickster": "Ni 欺骗者：过度看重眼前气氛是否融洽，容易忽略关系背后长期的隐患走势。",
        "demon": "Te 恶魔：彻底寒心时会甩开情面，用极为冷酷现实的规则与利益边界一键清算。"
      }
    },
    "en": {
      "name": "The Consul",
      "nickname": "Provider",
      "temperamentName": "Sentinels",
      "description": "Gracious, socially attuned connectors who turn groups into welcoming, well-cared-for communities. ESFJs blend practical reliability with genuine warmth, noticing who needs encouragement and organizing people so no one is left behind.",
      "traits": [
        "Community Builder",
        "Practical Empathy",
        "Social Grace",
        "Dependable Teamwork",
        "Harmony-Oriented"
      ],
      "careers": [
        "People Operations Manager",
        "Event & Experience Director",
        "Patient Care Coordinator",
        "Account Director",
        "School Counselor",
        "Public Relations Manager"
      ],
      "famous": [
        "Taylor Swift",
        "Hugh Jackman",
        "Jennifer Garner",
        "Bill Clinton"
      ],
      "tricksterNote": "Ni Trickster: Smooths over immediate vibes so well that slow long-term warning signs slip past.",
      "shadowSlotNotes": {
        "nemesis": "Fi Nemesis: Worries private boundaries make you unlikable, pushing real hurt underground.",
        "critic": "Se Critic: Gets sharply annoyed by sloppy etiquette, tardiness, or tone-deaf behavior under stress.",
        "trickster": "Ni Trickster: Smooths over immediate vibes so well that slow long-term warning signs slip past.",
        "demon": "Te Demon: When pushed to the brink, drops sentiment coldly and enforces blunt transactional rules."
      }
    }
  },
  "ISTP": {
    "type": "ISTP",
    "temperament": "SP",
    "percentage": "5.4%",
    "consciousStack": [
      "Ti",
      "Se",
      "Ni",
      "Fe"
    ],
    "shadowStack": [
      "Te",
      "Si",
      "Ne",
      "Fi"
    ],
    "zh": {
      "name": "鉴赏家型人格",
      "nickname": "工匠",
      "temperamentName": "探险家",
      "description": "冷静犀利、动手能力出众的实战解难专家，擅长直接拆解技术、工具与现场局势的底层运作机理。ISTP（主导 Ti · 辅助 Se）不迷信空洞说教，在突发故障与高压现场中反而愈发沉着敏锐，能迅速锁定根因并用最精炼高效的手段完成修复，散发着克制而迷人的硬核实干气场。",
      "traits": [
        "冷静务实",
        "硬核实操",
        "逻辑锐利",
        "极度独立",
        "临场精准"
      ],
      "careers": [
        "机械与机器人工程师",
        "民航飞行员",
        "急诊与外科医生",
        "站点可靠性与安全工程师",
        "工业与交互设计师",
        "刑侦与技术调查专家"
      ],
      "famous": [
        "李小龙",
        "克林特·伊斯特伍德",
        "阿梅莉亚·埃尔哈特",
        "迈克尔·乔丹"
      ],
      "tricksterNote": "Ne 欺骗者：很不耐烦各种抽象猜测，容易一棒子拍死“还没验证的潜在好主意”。",
      "shadowSlotNotes": {
        "nemesis": "Te 对立：一旦被迫背锅或被指低效，会罕见地变得急躁强硬、想快速立规矩。",
        "critic": "Si 批评家：焦虑时会翻出过往失误细节挑自己刺，或觉得别人总在重复蠢错。",
        "trickster": "Ne 欺骗者：很不耐烦各种抽象猜测，容易一棒子拍死“还没验证的潜在好主意”。",
        "demon": "Fi 恶魔：压抑到极致会涌起极度剧烈的厌倦与冷漠，怀疑一切情感投入都没意义。"
      }
    },
    "en": {
      "name": "The Virtuoso",
      "nickname": "Craftsperson",
      "temperamentName": "Explorers",
      "description": "Cool-headed, hands-on troubleshooters who understand how physical, technical, and tactical systems work from the inside out. ISTPs stay remarkably calm when things break, diagnosing root causes rapidly and crafting lean, practical fixes.",
      "traits": [
        "Tactical Calm",
        "Hands-On Mastery",
        "Logical Realism",
        "Fierce Independence",
        "Adaptive Precision"
      ],
      "careers": [
        "Robotics & Mechanical Engineer",
        "Commercial Airline Pilot",
        "Emergency Medicine Physician",
        "Site Reliability Engineer",
        "Industrial Designer",
        "Forensic Investigator"
      ],
      "famous": [
        "Bruce Lee",
        "Clint Eastwood",
        "Amelia Earhart",
        "Michael Jordan"
      ],
      "tricksterNote": "Ne Trickster: Brushes off speculative ideas fast, occasionally dismissing a real hidden opportunity.",
      "shadowSlotNotes": {
        "nemesis": "Te Nemesis: Under pressure turns impatient with sloppy workflows and wants fast, blunt rules.",
        "critic": "Si Critic: Replays past slip-ups sharply or loses patience watching others repeat old mistakes.",
        "trickster": "Ne Trickster: Brushes off speculative ideas fast, occasionally dismissing a real hidden opportunity.",
        "demon": "Fi Demon: At breaking point, shuts down into cold numbness convinced closeness isn't worth the friction."
      }
    }
  },
  "ISFP": {
    "type": "ISFP",
    "temperament": "SP",
    "percentage": "8.8%",
    "consciousStack": [
      "Fi",
      "Se",
      "Ni",
      "Te"
    ],
    "shadowStack": [
      "Fe",
      "Si",
      "Ne",
      "Ti"
    ],
    "zh": {
      "name": "探险家型人格",
      "nickname": "艺术家",
      "temperamentName": "探险家",
      "description": "温和敏感、审美敏锐且忠于当下真实体验的生活艺术家。ISFP（主导 Fi · 辅助 Se）拒绝按照千篇一律的模板生活，他们用细腻的内在价值感受世界，并通过色彩、声音、手作、影像或不动声色的善意表达自我。表面沉静随和，内心却怀有不容妥协的独立审美与个人信念。",
      "traits": [
        "审美敏锐",
        "低调真诚",
        "当下感知",
        "温和独立",
        "手作创造"
      ],
      "careers": [
        "视觉与品牌设计师",
        "纪实与时尚摄影师",
        "主厨与甜品造型师",
        "服装与空间陈列师",
        "物理与艺术治疗师",
        "景观与花艺设计师"
      ],
      "famous": [
        "奥黛丽·赫本",
        "弗里达·卡罗",
        "鲍勃·迪伦",
        "大卫·鲍伊"
      ],
      "tricksterNote": "Ne 欺骗者：面对太多未定分支会感到头昏，难以提前做出多路线推演。",
      "shadowSlotNotes": {
        "nemesis": "Fe 对立：不想破坏气氛、怕让人难堪，却又抗拒违背心意去合群讨好。",
        "critic": "Si 批评家：低谷时容易把过去尴尬瞬间反复回放，不断怀疑自己“怎么总是慢半拍”。",
        "trickster": "Ne 欺骗者：面对太多未定分支会感到头昏，难以提前做出多路线推演。",
        "demon": "Ti 恶魔：彻底绝望时会陷入冷硬的自我拆解，用绝对悲观否定自己的全部价值。"
      }
    },
    "en": {
      "name": "The Adventurer",
      "nickname": "Artist",
      "temperamentName": "Explorers",
      "description": "Quietly expressive, aesthetically attuned creators who experience life richly through texture, feeling, and authentic self-expression. ISFPs live by deeply held personal values, preferring to let their actions, taste, and quiet kindness speak louder than speeches.",
      "traits": [
        "Aesthetic Sensitivity",
        "Quiet Authenticity",
        "Present-Moment Grace",
        "Gentle Independence",
        "Hands-On Creativity"
      ],
      "careers": [
        "Art Director & Visual Designer",
        "Editorial Photographer",
        "Culinary Chef & Pastry Artist",
        "Fashion & Textile Designer",
        "Physical Therapist",
        "Landscape Architect"
      ],
      "famous": [
        "Audrey Hepburn",
        "Frida Kahlo",
        "Bob Dylan",
        "David Bowie"
      ],
      "tricksterNote": "Ne Trickster: Feels foggy when pressured to map hypothetical ten-branch contingency trees.",
      "shadowSlotNotes": {
        "nemesis": "Fe Nemesis: Torn between keeping gentle harmony and refusing to fake warmth you don't feel.",
        "critic": "Si Critic: Replays awkward memories on repeat when stressed, nagging that you fall short.",
        "trickster": "Ne Trickster: Feels foggy when pressured to map hypothetical ten-branch contingency trees.",
        "demon": "Ti Demon: At rock bottom, flips cold logic inward to harshly strip away self-belief."
      }
    }
  },
  "ESTP": {
    "type": "ESTP",
    "temperament": "SP",
    "percentage": "4.3%",
    "consciousStack": [
      "Se",
      "Ti",
      "Fe",
      "Ni"
    ],
    "shadowStack": [
      "Si",
      "Te",
      "Fi",
      "Ne"
    ],
    "zh": {
      "name": "企业家型人格",
      "nickname": "开拓者",
      "temperamentName": "探险家",
      "description": "精力充沛、胆识过人且深谙现实博弈规律的行动开拓者，总能比他人更快读懂现场局势与关键筹码。ESTP（主导 Se · 辅助 Ti）习惯在真实行动中学习与迭代，擅长谈判破局、危机临场处置与抓住转瞬即逝的商业机会，用干脆利落的节奏把纸上谈兵变成看得见的战果。",
      "traits": [
        "极速行动",
        "洞察局势",
        "务实敢闯",
        "魅力谈判",
        "高压破局"
      ],
      "careers": [
        "大客户与商业拓展负责人",
        "创业者与业务操盘手",
        "金融交易与投资经理",
        "急救与应急指挥专员",
        "体育经纪与赛事运营",
        "影视与大型现场制片人"
      ],
      "famous": [
        "欧内斯特·海明威",
        "麦当娜",
        "艾迪·墨菲",
        "道恩·强森"
      ],
      "tricksterNote": "Fi 欺骗者：习惯把委屈和孤独压成段子带过，很难第一时间看清自己真正想要什么。",
      "shadowSlotNotes": {
        "nemesis": "Si 对立：厌恶被旧规矩捆住，却在真正失手时暗暗担忧重演上次的栽跟头。",
        "critic": "Te 批评家：高压下嫌弃别人拖泥带水、毫无结果，说话直接变成火力输出。",
        "trickster": "Fi 欺骗者：习惯把委屈和孤独压成段子带过，很难第一时间看清自己真正想要什么。",
        "demon": "Ne 恶魔：绝境时会涌出无数混乱激进的逃脱念头，差点毁掉好不容易积攒的信任。"
      }
    },
    "en": {
      "name": "The Entrepreneur",
      "nickname": "Dynamo",
      "temperamentName": "Explorers",
      "description": "Energetic, street-smart pragmatists who read live rooms and real-world leverage faster than anyone else. ESTPs learn by diving straight in, negotiating boldly, and turning fast-moving situations into tangible wins.",
      "traits": [
        "High-Energy Momentum",
        "Sharp Situational Awareness",
        "Bold Pragmatism",
        "Natural Persuasion",
        "Fearless Experimentation"
      ],
      "careers": [
        "Enterprise Account Executive",
        "Venture Founder & Operator",
        "Proprietary Trader",
        "Emergency Response Paramedic",
        "Sports Agent",
        "Film & Live Event Producer"
      ],
      "famous": [
        "Ernest Hemingway",
        "Madonna",
        "Eddie Murphy",
        "Dwayne Johnson"
      ],
      "tricksterNote": "Fi Trickster: Turns soft hurt into bravado, making it hard to admit what genuinely matters to you.",
      "shadowSlotNotes": {
        "nemesis": "Si Nemesis: Dislikes stale precedent yet quietly dreads repeating an old painful stumble.",
        "critic": "Te Critic: Gets blistering toward slow thinkers and fuzzy targets when under heat.",
        "trickster": "Fi Trickster: Turns soft hurt into bravado, making it hard to admit what genuinely matters to you.",
        "demon": "Ne Demon: At rock bottom, flings wild reckless escape moves that risk burning earned goodwill."
      }
    }
  },
  "ESFP": {
    "type": "ESFP",
    "temperament": "SP",
    "percentage": "8.5%",
    "consciousStack": [
      "Se",
      "Fi",
      "Te",
      "Ni"
    ],
    "shadowStack": [
      "Si",
      "Fe",
      "Ti",
      "Ne"
    ],
    "zh": {
      "name": "表演者型人格",
      "nickname": "娱乐者",
      "temperamentName": "探险家",
      "description": "明朗炽热、极富生命感染力的当下体验家，拥有把寻常时刻点亮成难忘回忆的天然魔力。ESFP（主导 Se · 辅助 Fi）兼具鲜活的感官审美与真挚热忱的人情温度，擅长敏锐感知人群情绪、拉近彼此距离，并在舞台表达、体验设计、品牌互动与温暖陪伴中持续释放正向能量。",
      "traits": [
        "热情明朗",
        "表现力强",
        "真挚暖心",
        "感官鲜活",
        "即兴感染"
      ],
      "careers": [
        "演员与舞台表演者",
        "品牌大使与主持人",
        "沉浸式活动与体验制作人",
        "高端礼宾与旅行策划师",
        "室内与软装造型师",
        "运动健康与生活方式教练"
      ],
      "famous": [
        "玛丽莲·梦露",
        "埃尔顿·约翰",
        "阿黛尔",
        "威尔·史密斯"
      ],
      "tricksterNote": "Ti 欺骗者：在激烈辩论里容易被术语绕晕，明明直觉对的却说不出冷逻辑。",
      "shadowSlotNotes": {
        "nemesis": "Si 对立：担心被琐碎日常困死，却也隐隐羡慕别人拥有稳定无忧的生活底盘。",
        "critic": "Fe 批评家：低落时疯狂猜测“是不是我说错话让大家嫌我烦”，疯狂内耗。",
        "trickster": "Ti 欺骗者：在激烈辩论里容易被术语绕晕，明明直觉对的却说不出冷逻辑。",
        "demon": "Ne 恶魔：彻底崩溃时会陷入失焦的自我放逐，用各种冲动新刺激逃避痛感。"
      }
    },
    "en": {
      "name": "The Entertainer",
      "nickname": "Performer",
      "temperamentName": "Explorers",
      "description": "Vibrant, generous, present-focused spirits who turn ordinary moments into unforgettable shared experiences. ESFPs bring warmth, humor, and instinctive hospitality to every gathering, helping people feel alive, included, and seen.",
      "traits": [
        "Radiant Energy",
        "Instinctive Warmth",
        "Spontaneous Joy",
        "Sensory Flair",
        "People-First Presence"
      ],
      "careers": [
        "Actor & Performing Artist",
        "Brand Ambassador & Host",
        "Experiential Event Producer",
        "Hospitality & Travel Curator",
        "Interior Stylist",
        "Fitness & Wellness Coach"
      ],
      "famous": [
        "Marilyn Monroe",
        "Elton John",
        "Adele",
        "Jamie Oliver"
      ],
      "tricksterNote": "Ti Trickster: Trips over jargon-heavy debates even when your gut read on people is spot-on.",
      "shadowSlotNotes": {
        "nemesis": "Si Nemesis: Fears being trapped in boring routine yet quietly envies effortless stability.",
        "critic": "Fe Critic: Loops on 'did I come on too strong, are they secretly tired of me?' when low.",
        "trickster": "Ti Trickster: Trips over jargon-heavy debates even when your gut read on people is spot-on.",
        "demon": "Ne Demon: At rock bottom, scatters into impulsive stimulation loops just to outrun heavy pain."
      }
    }
  }
});

export const COGNITIVE_FUNCTIONS = Object.freeze({
  "Ni": {
    "code": "Ni",
    "category": "perceiving",
    "zh": {
      "name": "内倾直觉",
      "shortLabel": "深层洞察与远见",
      "tagline": "将零散线索收敛为长期趋势与本质模型",
      "description": "内倾直觉（Ni）擅长在表象之下识别隐藏模式，推演事物在未来数月乃至数年的演变轨迹，并自然收敛出一条最具决定性的核心路径。",
      "overuse": "过早锁定单一结论，忽视眼前的新事实与反例"
    },
    "en": {
      "name": "Introverted Intuition",
      "shortLabel": "Pattern Synthesis & Foresight",
      "tagline": "Distilling scattered signals into one long-range trajectory",
      "description": "Introverted Intuition (Ni) synthesizes subtle patterns beneath surface events, projecting how systems and people will evolve over time and converging on a single decisive direction.",
      "overuse": "Locks onto one narrative too early and dismisses contradictory facts"
    }
  },
  "Ne": {
    "code": "Ne",
    "category": "perceiving",
    "zh": {
      "name": "外倾直觉",
      "shortLabel": "发散联想与可能性",
      "tagline": "从外部世界捕捉跨域联结、创意分支与新机会",
      "description": "外倾直觉（Ne）敏锐地发现不同领域之间的类比与隐性联系，能在同一情境中迅速展开多种替代方案，擅长头脑风暴、破局与概念创新。",
      "overuse": "同时开启过多分支项目，导致精力分散、难以收尾"
    },
    "en": {
      "name": "Extraverted Intuition",
      "shortLabel": "Divergent Exploration & Possibilities",
      "tagline": "Spotting unexpected links, alternatives, and emerging ideas",
      "description": "Extraverted Intuition (Ne) scans the external world for conceptual bridges, hidden options, and creative reframings—excelling at brainstorming, adaptation, and discovering novel paths.",
      "overuse": "Starts too many parallel threads and struggles to finish them"
    }
  },
  "Si": {
    "code": "Si",
    "category": "perceiving",
    "zh": {
      "name": "内倾实感",
      "shortLabel": "经验沉淀与细节复盘",
      "tagline": "将过往可靠经验沉淀为清晰标准与稳定参照",
      "description": "内倾实感（Si）注重亲身验证过的事实、细节精度与历史脉络，善于把有效做法固化为可复制的流程与习惯，为团队与生活提供高确定性。",
      "overuse": "对未经验证的新方法产生本能抗拒，过度依赖旧例"
    },
    "en": {
      "name": "Introverted Sensing",
      "shortLabel": "Retained Experience & Reliability",
      "tagline": "Anchoring decisions in proven precedent, detail, and continuity",
      "description": "Introverted Sensing (Si) compares present reality against a rich archive of lived experience, valuing precision, dependable routines, and institutional memory.",
      "overuse": "Resists unfamiliar methods even when legacy routines no longer fit"
    }
  },
  "Se": {
    "code": "Se",
    "category": "perceiving",
    "zh": {
      "name": "外倾实感",
      "shortLabel": "当下敏锐与果断行动",
      "tagline": "即时捕捉现场信号并在真实环境中敏捷响应",
      "description": "外倾实感（Se）高度聚焦此时此地的感官信息与现实动态，能快速读懂现场氛围、抓住转瞬即逝的机会，并通过直接行动验证与改变局面。",
      "overuse": "追求即时刺激而忽略长期后果与复利规划"
    },
    "en": {
      "name": "Extraverted Sensing",
      "shortLabel": "Real-Time Awareness & Action",
      "tagline": "Reading the live environment and responding with agile momentum",
      "description": "Extraverted Sensing (Se) tunes directly into immediate sensory cues, physical dynamics, and live opportunities—excelling at hands-on execution and crisis improvisation.",
      "overuse": "Chases short-term stimulation while discounting long-term trade-offs"
    }
  },
  "Ti": {
    "code": "Ti",
    "category": "judging",
    "zh": {
      "name": "内倾思考",
      "shortLabel": "底层逻辑与概念精度",
      "tagline": "拆解事物第一性原理，检验推理链条的严密自洽",
      "description": "内倾思考（Ti）追求概念定义清晰与内部逻辑一致，擅长把复杂系统拆解到最小原理单元，精准找出论述漏洞、隐含前提与结构性矛盾。",
      "overuse": "陷入过度分析，因追求绝对完美而迟迟不行动"
    },
    "en": {
      "name": "Introverted Thinking",
      "shortLabel": "First-Principles Logic & Precision",
      "tagline": "Testing definitions, internal consistency, and causal frameworks",
      "description": "Introverted Thinking (Ti) dissects systems down to first principles, clarifying exact definitions and spotting hidden contradictions to build lean mental models.",
      "overuse": "Stalls in analysis paralysis while chasing an unattainable perfect model"
    }
  },
  "Te": {
    "code": "Te",
    "category": "judging",
    "zh": {
      "name": "外倾思考",
      "shortLabel": "目标统筹与执行效率",
      "tagline": "组织资源、指标与流程，将目标转化为可衡量结果",
      "description": "外倾思考（Te）关注外部世界的可量化效率、清晰分工与结果交付，擅长制定里程碑、配置资源、建立标准并推动团队高效落地。",
      "overuse": "过度看重进度与指标，忽视团队士气与个人价值感受"
    },
    "en": {
      "name": "Extraverted Thinking",
      "shortLabel": "Execution Systems & Measurable Results",
      "tagline": "Structuring people, metrics, and timelines to deliver outcomes",
      "description": "Extraverted Thinking (Te) organizes external resources, clear criteria, and accountable workflows to turn plans into measurable progress with minimal friction.",
      "overuse": "Prioritizes speed and metrics over team morale or personal values"
    }
  },
  "Fi": {
    "code": "Fi",
    "category": "judging",
    "zh": {
      "name": "内倾情感",
      "shortLabel": "内在价值与真实共鸣",
      "tagline": "以深度自我觉察与道德准则衡量选择是否忠于内心",
      "description": "内倾情感（Fi）拥有高度清晰的内在价值罗盘与情绪细腻度，重视真诚、个体尊严与意义感，能对他人处境产生深沉而克制的共情。",
      "overuse": "把外部客观批评过度内化为对自我价值的否定"
    },
    "en": {
      "name": "Introverted Feeling",
      "shortLabel": "Core Values & Authentic Conviction",
      "tagline": "Weighing choices against deep personal ethics and lived truth",
      "description": "Introverted Feeling (Fi) operates from an internal compass of authenticity, conscience, and emotional nuance—fostering quiet integrity and deep one-on-one empathy.",
      "overuse": "Personalizes objective feedback as a rejection of core identity"
    }
  },
  "Fe": {
    "code": "Fe",
    "category": "judging",
    "zh": {
      "name": "外倾情感",
      "shortLabel": "共情协调与关系凝聚",
      "tagline": "敏锐感知群体情绪场，促成共识、信任与协作氛围",
      "description": "外倾情感（Fe）善于读懂他人的情绪需求与社交语境，擅长搭建温暖而有凝聚力的沟通氛围，调和分歧并激发团队彼此支持。",
      "overuse": "过度迎合他人期待而忽略自身真实需求与界限"
    },
    "en": {
      "name": "Extraverted Feeling",
      "shortLabel": "Relational Harmony & Empathy",
      "tagline": "Sensing shared emotional dynamics and aligning people together",
      "description": "Extraverted Feeling (Fe) attunes naturally to interpersonal cues, shared values, and group morale—excelling at warm communication and consensus-building.",
      "overuse": "Over-accommodates others' expectations at the expense of personal boundaries"
    }
  }
});

export const BEEBE_SLOTS = Object.freeze([
  {
    "slot": 1,
    "group": "conscious",
    "archetypeKey": "hero",
    "labelZh": "主导（英雄）",
    "labelEn": "Dominant (Hero)",
    "roleSummaryZh": "你最自然、最省力也最先启动的核心认知引擎。",
    "roleSummaryEn": "Your most fluent, instinctive cognitive engine."
  },
  {
    "slot": 2,
    "group": "conscious",
    "archetypeKey": "parent",
    "labelZh": "辅助（父母）",
    "labelEn": "Auxiliary (Parent)",
    "roleSummaryZh": "负责平衡主导功能，帮助你稳健地与外界协作与照顾他人。",
    "roleSummaryEn": "Balances the Hero and keeps your judgment grounded and constructive."
  },
  {
    "slot": 3,
    "group": "conscious",
    "archetypeKey": "child",
    "labelZh": "第三（永恒少年）",
    "labelEn": "Tertiary (Child)",
    "roleSummaryZh": "充满创造力与敏感度，放松时像玩具，受伤时也最容易撒娇或防御。",
    "roleSummaryEn": "Playful and hopeful when relaxed, yet vulnerable when bruised."
  },
  {
    "slot": 4,
    "group": "conscious",
    "archetypeKey": "inferior",
    "labelZh": "劣势（阿尼玛）",
    "labelEn": "Inferior (Aspirational)",
    "roleSummaryZh": "平时最容易卡壳的薄弱环，压力爆表时会直接接管方向盘。",
    "roleSummaryEn": "Your growth edge—clumsy day to day and prone to grip under acute stress."
  },
  {
    "slot": 5,
    "group": "shadow",
    "archetypeKey": "nemesis",
    "labelZh": "第 5 位 · 对立/宿敌",
    "labelEn": "Slot 5 · Nemesis",
    "roleSummaryZh": "主导功能的镜像阴影，最常以“隐忧、多疑或莫名嫉妒”的方式敲打你。",
    "roleSummaryEn": "Shadow twin of the Hero; shows up as nagging worry, distrust, or rivalry."
  },
  {
    "slot": 6,
    "group": "shadow",
    "archetypeKey": "critic",
    "labelZh": "第 6 位 · 批评家",
    "labelEn": "Slot 6 · Critic",
    "roleSummaryZh": "高标准但刻薄的内心监察官，擅长挑刺自己，也常拿同款标尺刺痛他人。",
    "roleSummaryEn": "Harsh internal auditor that polices flaws in both yourself and others."
  },
  {
    "slot": 7,
    "group": "shadow",
    "archetypeKey": "trickster",
    "labelZh": "第 7 位 · 欺骗者/盲点",
    "labelEn": "Slot 7 · Trickster",
    "roleSummaryZh": "最难察觉的认知盲区，容易在无意间低估它的重要性或被它绊倒。",
    "roleSummaryEn": "Your deepest blind spot—easy to dismiss until it quietly trips you up."
  },
  {
    "slot": 8,
    "group": "shadow",
    "archetypeKey": "demon",
    "labelZh": "第 8 位 · 恶魔",
    "labelEn": "Slot 8 · Demon",
    "roleSummaryZh": "只在极端透支或绝望时才会苏醒的终极防御，兼具破坏力与重生契机。",
    "roleSummaryEn": "Rarely surfaces except at breaking point; destructive unless consciously integrated."
  }
]);

export const CURATED_COMPARISONS = Object.freeze([
  {
    "slug": "INTJ-vs-INTP",
    "typeA": "INTJ",
    "typeB": "INTP",
    "diffAxes": [
      "J/P"
    ],
    "zhHighlight": "只差一个字母，却拥有完全不同的荣格八维：战略收敛 vs 原理发散",
    "enHighlight": "One letter apart, zero shared conscious functions: strategic convergence vs. conceptual exploration"
  },
  {
    "slug": "INFJ-vs-INFP",
    "typeA": "INFJ",
    "typeB": "INFP",
    "diffAxes": [
      "J/P"
    ],
    "zhHighlight": "同为高敏感理想主义者，核心分歧在“洞察他人情绪场(Ni-Fe)”还是“坚守内在价值(Fi-Ne)”",
    "enHighlight": "Both deeply idealistic, yet separated by relational synthesis (Ni-Fe) vs. inner authenticity (Fi-Ne)"
  },
  {
    "slug": "ENFP-vs-ENFJ",
    "typeA": "ENFP",
    "typeB": "ENFJ",
    "diffAxes": [
      "P/J"
    ],
    "zhHighlight": "热情激励者与团队凝聚者的区别：保持开放探索 vs 组织共识落地",
    "enHighlight": "Keeping creative possibilities open (Ne-Fi) vs. rallying people around shared commitments (Fe-Ni)"
  },
  {
    "slug": "ENTJ-vs-INTJ",
    "typeA": "ENTJ",
    "typeB": "INTJ",
    "diffAxes": [
      "E/I"
    ],
    "zhHighlight": "同为战略执行派：边统筹推进边迭代（Te主导）vs 先在内心构建蓝图再出手（Ni主导）",
    "enHighlight": "Driving alignment out loud in real time (Te-Ni) vs. perfecting the private strategic model first (Ni-Te)"
  },
  {
    "slug": "INTP-vs-ENTP",
    "typeA": "INTP",
    "typeB": "ENTP",
    "diffAxes": [
      "I/E"
    ],
    "zhHighlight": "思维实验室与辩论创新场：安静打磨严密模型（Ti主导）vs 在碰撞讨论中点燃灵感（Ne主导）",
    "enHighlight": "Refining precision privately (Ti-Ne) vs. stress-testing wild ideas through live debate (Ne-Ti)"
  },
  {
    "slug": "ISFJ-vs-INFJ",
    "typeA": "ISFJ",
    "typeB": "INFJ",
    "diffAxes": [
      "S/N"
    ],
    "zhHighlight": "两种最易混淆的温暖内向型：具体贴心的日常守护（Si-Fe）vs 抽丝剥茧的长期洞察（Ni-Fe）",
    "enHighlight": "Concrete, dependable care rooted in detail (Si-Fe) vs. long-range psychological pattern reading (Ni-Fe)"
  },
  {
    "slug": "INFP-vs-ENFP",
    "typeA": "INFP",
    "typeB": "ENFP",
    "diffAxes": [
      "I/E"
    ],
    "zhHighlight": "同为 Fi/Ne 组合：向内沉淀深厚价值世界 vs 向外点燃无数生活灵感",
    "enHighlight": "Same Fi/Ne toolkit, different lead: inner emotional depth first vs. outward possibility spark first"
  },
  {
    "slug": "INTJ-vs-INFJ",
    "typeA": "INTJ",
    "typeB": "INFJ",
    "diffAxes": [
      "T/F"
    ],
    "zhHighlight": "同为稀缺 Ni 主导者：用系统效率重塑架构（Ni-Te）vs 用共情洞察影响人心（Ni-Fe）",
    "enHighlight": "Both Ni-dominant visionaries: optimizing objective systems (Ni-Te) vs. aligning human harmony (Ni-Fe)"
  },
  {
    "slug": "INTP-vs-INFP",
    "typeA": "INTP",
    "typeB": "INFP",
    "diffAxes": [
      "T/F"
    ],
    "zhHighlight": "同为内向开放思考者：以逻辑自洽为准绳（Ti-Ne）vs 以内在价值共鸣为准绳（Fi-Ne）",
    "enHighlight": "Both reflective explorers: anchored in logical truth (Ti-Ne) vs. anchored in personal values (Fi-Ne)"
  },
  {
    "slug": "ENTP-vs-ENFP",
    "typeA": "ENTP",
    "typeB": "ENFP",
    "diffAxes": [
      "T/F"
    ],
    "zhHighlight": "同为 Ne 创意发动机：用逻辑拆解与反讽辩论（Ne-Ti）vs 用共情与意义感染人群（Ne-Fi）",
    "enHighlight": "Both Ne-driven innovators: sparring over conceptual logic (Ne-Ti) vs. championing human meaning (Ne-Fi)"
  },
  {
    "slug": "ENTJ-vs-ESTJ",
    "typeA": "ENTJ",
    "typeB": "ESTJ",
    "diffAxes": [
      "N/S"
    ],
    "zhHighlight": "同为 Te 强势管理者：重塑未来战略格局（Te-Ni）vs 捍卫成熟标准与高效运转（Te-Si）",
    "enHighlight": "Both Te executives: redesigning long-range strategy (Te-Ni) vs. scaling proven operational discipline (Te-Si)"
  },
  {
    "slug": "ISTJ-vs-INTJ",
    "typeA": "ISTJ",
    "typeB": "INTJ",
    "diffAxes": [
      "S/N"
    ],
    "zhHighlight": "同为冷静严谨的 Te 辅助型：立足实证与规则可靠（Si-Te）vs 面向未来与系统革新（Ni-Te）",
    "enHighlight": "Both disciplined planners: honoring tested facts and duty (Si-Te) vs. re-architecting future systems (Ni-Te)"
  },
  {
    "slug": "ISTP-vs-INTP",
    "typeA": "ISTP",
    "typeB": "INTP",
    "diffAxes": [
      "S/N"
    ],
    "zhHighlight": "同为 Ti 独立分析者：动手拆解真实工具与现场问题（Ti-Se）vs 推演抽象理论与无限假设（Ti-Ne）",
    "enHighlight": "Both Ti problem-solvers: hands-on mechanical/tactical mastery (Ti-Se) vs. abstract theoretical models (Ti-Ne)"
  },
  {
    "slug": "ISFP-vs-INFP",
    "typeA": "ISFP",
    "typeB": "INFP",
    "diffAxes": [
      "S/N"
    ],
    "zhHighlight": "同为 Fi 敏感艺术家：在当下审美与体验中表达自我（Fi-Se）vs 在隐喻想象与叙事中寻找意义（Fi-Ne）",
    "enHighlight": "Both Fi-led creatives: grounded in tactile aesthetics and presence (Fi-Se) vs. abstract ideals and metaphor (Fi-Ne)"
  },
  {
    "slug": "ISTJ-vs-ISFJ",
    "typeA": "ISTJ",
    "typeB": "ISFJ",
    "diffAxes": [
      "T/F"
    ],
    "zhHighlight": "同为 Si 踏实守护者：用客观标准与制度保障可靠（Si-Te）vs 用体贴关怀守护身边的人（Si-Fe）",
    "enHighlight": "Both Si stewards: protecting fairness through clear standards (Si-Te) vs. protecting people through warm care (Si-Fe)"
  },
  {
    "slug": "ISTP-vs-ISFP",
    "typeA": "ISTP",
    "typeB": "ISFP",
    "diffAxes": [
      "T/F"
    ],
    "zhHighlight": "同为低调节奏派行动者：追求机械效率与冷静客观（Ti-Se）vs 追求真实审美与内心自在（Fi-Se）",
    "enHighlight": "Both quiet, hands-on realists: driven by functional logic (Ti-Se) vs. driven by personal aesthetics and values (Fi-Se)"
  },
  {
    "slug": "ESTJ-vs-ESFJ",
    "typeA": "ESTJ",
    "typeB": "ESFJ",
    "diffAxes": [
      "T/F"
    ],
    "zhHighlight": "同为强组织力的团队支柱：聚焦流程效率与目标达成（Te-Si）vs 聚焦人情联结与群体和谐（Fe-Si）",
    "enHighlight": "Both community organizers: leading via clear KPIs and structure (Te-Si) vs. leading via care and cohesion (Fe-Si)"
  },
  {
    "slug": "ESTP-vs-ESFP",
    "typeA": "ESTP",
    "typeB": "ESFP",
    "diffAxes": [
      "T/F"
    ],
    "zhHighlight": "同为 Se 高能行动派：擅长博弈策略与临场破局（Se-Ti）vs 擅长点燃气氛与感染体验（Se-Fi）",
    "enHighlight": "Both Se-dominant dynamos: tactical, competitive pragmatism (Se-Ti) vs. expressive warmth and experiential joy (Se-Fi)"
  },
  {
    "slug": "ESTP-vs-ENTP",
    "typeA": "ESTP",
    "typeB": "ENTP",
    "diffAxes": [
      "S/N"
    ],
    "zhHighlight": "同为机敏敢闯的 Ti 辅助型：实战博弈看眼前筹码（Se-Ti）vs 脑洞辩论看未来趋势（Ne-Ti）",
    "enHighlight": "Both quick-witted disruptors: mastering live physical/tactical leverage (Se-Ti) vs. playing with conceptual disruption (Ne-Ti)"
  },
  {
    "slug": "ESFP-vs-ENFP",
    "typeA": "ESFP",
    "typeB": "ENFP",
    "diffAxes": [
      "S/N"
    ],
    "zhHighlight": "同为高感染力的 Fi 辅助型：享受当下真实快乐与感官美学（Se-Fi）vs 追逐灵感故事与抽象可能（Ne-Fi）",
    "enHighlight": "Both vibrant, warm personalities: savoring immediate lived moments (Se-Fi) vs. chasing imaginative possibilities (Ne-Fi)"
  },
  {
    "slug": "ESFJ-vs-ENFJ",
    "typeA": "ESFJ",
    "typeB": "ENFJ",
    "diffAxes": [
      "S/N"
    ],
    "zhHighlight": "同为 Fe 暖心组织者：照顾现实细节与传统人情（Fe-Si）vs 启发长远潜能与集体愿景（Fe-Ni）",
    "enHighlight": "Both Fe mentors: nurturing practical everyday community needs (Fe-Si) vs. guiding long-term personal transformation (Fe-Ni)"
  },
  {
    "slug": "INFJ-vs-ENFJ",
    "typeA": "INFJ",
    "typeB": "ENFJ",
    "diffAxes": [
      "I/E"
    ],
    "zhHighlight": "同为 Ni/Fe 共情洞察组合：一对一深层静思洞察 vs 面向群体的鼓舞与凝聚",
    "enHighlight": "Same Ni/Fe axis, different pace: quiet one-on-one depth first vs. outward group mobilization first"
  },
  {
    "slug": "ISTJ-vs-ESTJ",
    "typeA": "ISTJ",
    "typeB": "ESTJ",
    "diffAxes": [
      "I/E"
    ],
    "zhHighlight": "同为 Si/Te 秩序构建者：低调专注把关细节 vs 台前统筹指挥全局",
    "enHighlight": "Same Si/Te backbone: methodical independent execution first vs. active team coordination first"
  },
  {
    "slug": "ISFJ-vs-ESFJ",
    "typeA": "ISFJ",
    "typeB": "ESFJ",
    "diffAxes": [
      "I/E"
    ],
    "zhHighlight": "同为 Si/Fe 温暖守护者：润物无声的幕后支持 vs 热情主动的社交组织",
    "enHighlight": "Same Si/Fe warmth: steady behind-the-scenes care first vs. energetic social hosting first"
  },
  {
    "slug": "ENTP-vs-ENTJ",
    "typeA": "ENTP",
    "typeB": "ENTJ",
    "diffAxes": [
      "P/J"
    ],
    "zhHighlight": "同为外向理性分析家，底层功能零重叠：借辩论激发破局可能（Ne-Ti）vs 靠效率统筹目标闭环（Te-Ni）",
    "enHighlight": "Both extroverted NT strategists with zero shared conscious functions: debating new angles (Ne-Ti) vs. driving decisive execution (Te-Ni)"
  },
  {
    "slug": "ISTP-vs-INTJ",
    "typeA": "ISTP",
    "typeB": "INTJ",
    "diffAxes": [
      "S/N",
      "P/J"
    ],
    "zhHighlight": "共享 Ni-Se 轴的高冷理性内向型：立足当下拆解实战难题（Ti-Se）vs 面向终局推演长期蓝图（Ni-Te）",
    "enHighlight": "Quiet, analytical introverts sharing the Ni-Se axis: hands-on tactical mastery (Ti-Se) vs. long-range systems architecture (Ni-Te)"
  },
  {
    "slug": "ISTJ-vs-ISTP",
    "typeA": "ISTJ",
    "typeB": "ISTP",
    "diffAxes": [
      "J/P"
    ],
    "zhHighlight": "同样冷静克制却底层零重叠：按可靠规范把事做稳（Si-Te）vs 拆解眼前机制灵活破局（Ti-Se）",
    "enHighlight": "Both calm and practical, yet zero shared conscious functions: reliable precedent (Si-Te) vs. agile tactical troubleshooting (Ti-Se)"
  },
  {
    "slug": "ISFJ-vs-ISFP",
    "typeA": "ISFJ",
    "typeB": "ISFP",
    "diffAxes": [
      "J/P"
    ],
    "zhHighlight": "两种温和内向的实感型：用稳定照顾维系群体安心（Si-Fe）vs 用真实审美与自我边界活出自在（Fi-Se）",
    "enHighlight": "Two gentle introverted sensors with zero shared conscious functions: steady care & continuity (Si-Fe) vs. authentic taste & quiet freedom (Fi-Se)"
  },
  {
    "slug": "ESTJ-vs-ESTP",
    "typeA": "ESTJ",
    "typeB": "ESTP",
    "diffAxes": [
      "J/P"
    ],
    "zhHighlight": "都是干脆利落的行动派：靠标准流程与责任闭环推进（Te-Si）vs 靠临场博弈与敏捷试错破局（Se-Ti）",
    "enHighlight": "Decisive realists with zero shared conscious functions: structured execution & accountability (Te-Si) vs. live tactical agility (Se-Ti)"
  },
  {
    "slug": "ESFJ-vs-ESFP",
    "typeA": "ESFJ",
    "typeB": "ESFP",
    "diffAxes": [
      "J/P"
    ],
    "zhHighlight": "都是人群中的温暖焦点：精心组织维持关系秩序（Fe-Si）vs 点燃当下体验与即兴快乐（Se-Fi）",
    "enHighlight": "Two warm, socially vivid types with zero shared functions: organized community care (Fe-Si) vs. spontaneous living joy (Se-Fi)"
  },
  {
    "slug": "ESTP-vs-ISTP",
    "typeA": "ESTP",
    "typeB": "ISTP",
    "diffAxes": [
      "E/I"
    ],
    "zhHighlight": "共享 Se-Ti 实战引擎：主动搅动现场抢占先机（Se主导）vs 冷静退后半步拆解机制再出手（Ti主导）",
    "enHighlight": "Same Se/Ti toolkit, opposite lead: driving live action first (Se-Ti) vs. dissecting mechanics quietly first (Ti-Se)"
  },
  {
    "slug": "ESFP-vs-ISFP",
    "typeA": "ESFP",
    "typeB": "ISFP",
    "diffAxes": [
      "E/I"
    ],
    "zhHighlight": "共享 Se-Fi 感官审美引擎：把当下热爱向外绽放（Se主导）vs 在安静忠实里打磨个人表达（Fi主导）",
    "enHighlight": "Same Se/Fi vibrancy, opposite lead: sharing live energy outward (Se-Fi) vs. anchoring authentic expression inward (Fi-Se)"
  },
  {
    "slug": "ENFJ-vs-ENTJ",
    "typeA": "ENFJ",
    "typeB": "ENTJ",
    "diffAxes": [
      "F/T"
    ],
    "zhHighlight": "都是天生的团队号召者（共享 Ni-Se）：凝聚人心驱动成长（Fe主导）vs 重塑系统追求结果赢面（Te主导）",
    "enHighlight": "Natural leaders sharing the Ni-Se axis: rallying people and morale (Fe-Ni) vs. optimizing systems and metrics (Te-Ni)"
  }
]);

export const ASSESSMENTS = Object.freeze({
  "zh": [
    {
      "id": "standard",
      "name": "标准版",
      "label": "标准版深度报告",
      "questionCount": 93,
      "estimatedTime": "8-12分钟",
      "price": 9.9,
      "currency": "CNY",
      "currencySymbol": "¥",
      "priceFormatted": "¥9.9",
      "questionFormat": "5 点程度量表（支持居中与不适用标注）",
      "signUpRequired": false,
      "autoRenew": false,
      "freeDeliverables": "免费得最强 2 轴方向（如 IN??）、四维清晰度与作答评估",
      "paidDeliverables": "单次买断解锁完整四字母类型、专属动漫封绘、四轴精确比例与相邻边界对照、6 章核心报告、A4 PDF 与 5 轮免费 AI 化身对话；『阴影八维三面档案』可付后按需另购 ¥6.9",
      "bestFor": "首次测评或时间紧凑，希望快速获得清晰基线画像",
      "includesShadowArchiveFree": false,
      "freeAiTurnsOnUnlock": 5
    },
    {
      "id": "professional",
      "name": "专业版",
      "label": "专业版深度报告",
      "questionCount": 145,
      "estimatedTime": "12-18分钟",
      "price": 9.9,
      "currency": "CNY",
      "currencySymbol": "¥",
      "priceFormatted": "¥9.9",
      "questionFormat": "词对 + 描述 + 生活场景三段式二选一",
      "signUpRequired": false,
      "autoRenew": false,
      "freeDeliverables": "免费得最强 2 轴方向（如 IN??）、四维清晰度与作答评估",
      "paidDeliverables": "单次买断解锁完整四字母类型、专属动漫封绘、四轴精确比例与相邻边界对照、6 章核心报告、A4 PDF 与 5 轮免费 AI 化身对话（更高样本密度交叉校验）；『阴影八维三面档案』可付后按需另购 ¥6.9",
      "bestFor": "希望兼顾作答耗时与判断稳定性，减少单题偶发波动",
      "includesShadowArchiveFree": false,
      "freeAiTurnsOnUnlock": 5
    },
    {
      "id": "complete",
      "name": "完整版",
      "label": "完整版深度报告",
      "questionCount": 200,
      "estimatedTime": "18-25分钟",
      "price": 19.9,
      "currency": "CNY",
      "currencySymbol": "¥",
      "priceFormatted": "¥19.9",
      "questionFormat": "是非单选 + 特征描述 + 90 题多情境行为对照",
      "signUpRequired": false,
      "autoRenew": false,
      "freeDeliverables": "免费得最强 2 轴方向（如 IN??）、四维清晰度与作答评估",
      "paidDeliverables": "单次买断解锁完整四字母类型、专属动漫封绘、四轴精确比例与相邻边界对照、6 章核心报告、A4 PDF 与 5 轮免费 AI 化身对话，并免费内置单卖 ¥6.9 的『阴影八维三面档案』（Beebe 第 5–8 阴影功能栈、高压黑化触发点与 3 分钟急救法）",
      "bestFor": "常在某个维度接近五五开、希望在多情境下做更细颗粒度校验，或想一次获得免费内置『阴影八维三面档案』的用户",
      "includesShadowArchiveFree": true,
      "freeAiTurnsOnUnlock": 5
    }
  ],
  "en": [
    {
      "id": "standard",
      "name": "Standard",
      "label": "Standard Full Report",
      "questionCount": 93,
      "estimatedTime": "8-12 min",
      "price": 2.99,
      "currency": "USD",
      "currencySymbol": "$",
      "priceFormatted": "$2.99",
      "questionFormat": "5-point spectrum scale (with neutral & N/A tagging)",
      "signUpRequired": false,
      "autoRenew": false,
      "freeDeliverables": "Free 2 strongest axis directions (e.g. IN??), 4-axis clarity, and response diagnostics",
      "paidDeliverables": "One-time unlock: full 4-letter type, bespoke anime portrait, exact 4-axis split & borderline contrast, 6 core chapters, A4 PDF & 5 free AI persona turns (Shadow 8-Function Archive available separately for $2.49)",
      "bestFor": "First-time test takers or busy schedules wanting a clear baseline profile",
      "includesShadowArchiveFree": false,
      "freeAiTurnsOnUnlock": 5
    },
    {
      "id": "professional",
      "name": "Professional",
      "label": "Professional Full Report",
      "questionCount": 145,
      "estimatedTime": "12-18 min",
      "price": 4.99,
      "currency": "USD",
      "currencySymbol": "$",
      "priceFormatted": "$4.99",
      "questionFormat": "Word-pairs, self-reflection, and everyday scenario forced-choice",
      "signUpRequired": false,
      "autoRenew": false,
      "freeDeliverables": "Free 2 strongest axis directions (e.g. IN??), 4-axis clarity, and response diagnostics",
      "paidDeliverables": "One-time unlock: full 4-letter type, bespoke anime portrait, exact 4-axis split & borderline contrast, 6 core chapters, A4 PDF & 5 free AI persona turns (denser cross-check; Shadow 8-Function Archive available separately for $2.49)",
      "bestFor": "Balancing completion time with stronger consistency across phrasing styles",
      "includesShadowArchiveFree": false,
      "freeAiTurnsOnUnlock": 5
    },
    {
      "id": "complete",
      "name": "Complete",
      "label": "Complete In-Depth Report",
      "questionCount": 200,
      "estimatedTime": "18-25 min",
      "price": 7.99,
      "currency": "USD",
      "currencySymbol": "$",
      "priceFormatted": "$7.99",
      "questionFormat": "Core preferences, self-reflection, and 90 multi-context scenarios",
      "signUpRequired": false,
      "autoRenew": false,
      "freeDeliverables": "Free 2 strongest axis directions (e.g. IN??), 4-axis clarity, and response diagnostics",
      "paidDeliverables": "One-time unlock: full 4-letter type, bespoke anime portrait, exact 4-axis split & borderline contrast, 6 core chapters, A4 PDF & 5 free AI persona turns, plus the Shadow 8-Function Archive included free ($2.49 value: Beebe functions 5–8, high-stress triggers & 3-minute reset)",
      "bestFor": "People who often score near 50/50 on one or more axes, want broader scenario sampling, or want the Shadow 8-Function Archive included free",
      "includesShadowArchiveFree": true,
      "freeAiTurnsOnUnlock": 5
    }
  ]
});

export const CURATED_COMPARISON_MAP = new Map(
  CURATED_COMPARISONS.map((item) => [item.slug, item])
);

function isOppositeAttitude(fnA, fnB) {
  return Boolean(fnA && fnB && fnA[0] === fnB[0] && fnA[1] !== fnB[1]);
}

export function resolveCanonicalComparison(rawPair) {
  const match = String(rawPair || "")
    .trim()
    .match(/^([a-zA-Z]{4})-vs-([a-zA-Z]{4})$/i);
  if (!match) return null;
  const a = match[1].toUpperCase();
  const b = match[2].toUpperCase();
  if (a === b || !MBTI_TYPES[a] || !MBTI_TYPES[b]) return null;

  const direct = `${a}-vs-${b}`;
  if (CURATED_COMPARISON_MAP.has(direct)) {
    return { canonicalSlug: direct, typeA: a, typeB: b, isCurated: true };
  }
  const reversed = `${b}-vs-${a}`;
  if (CURATED_COMPARISON_MAP.has(reversed)) {
    return { canonicalSlug: reversed, typeA: b, typeB: a, isCurated: true };
  }
  const [first, second] = a < b ? [a, b] : [b, a];
  return { canonicalSlug: `${first}-vs-${second}`, typeA: first, typeB: second, isCurated: false };
}

export function computeTypeCompatibility(typeA, typeB, locale = "zh") {
  const a = String(typeA || "INTJ").toUpperCase();
  const b = String(typeB || "ENFP").toUpperCase();
  const stackA = MBTI_TYPES[a].consciousStack;
  const stackB = MBTI_TYPES[b].consciousStack;
  const [domA, auxA, tertA, infA] = stackA;
  const [domB, auxB, tertB, infB] = stackB;

  const isIdentical = a === b;
  const domOppositeAttitude = isOppositeAttitude(domA, domB);
  const domIdentical = domA === domB;
  const isSocionicsDual = domA === infB && domB === infA;
  const domAuxMatch = domA === auxB || domB === auxA;
  const domAuxMirror = isOppositeAttitude(domA, auxB) || isOppositeAttitude(domB, auxA);
  const auxIdentical = auxA === auxB;
  const auxOppositeAttitude = isOppositeAttitude(auxA, auxB);
  const auxTertCross = auxA === tertB && tertA === auxB;
  const sameJudgingAxis = stackA.includes("Te") === stackB.includes("Te");
  const samePerceivingAxis = stackA.includes("Ni") === stackB.includes("Ni");
  const sameE_I = a[0] === b[0];
  const sameS_N = a[1] === b[1];
  const sameJ_P = a[3] === b[3];

  let rawScore = 68;
  if (isIdentical) {
    rawScore = 88;
  } else {
    if (domOppositeAttitude) rawScore += 14;
    else if (isSocionicsDual) rawScore += 13;
    else if (domAuxMatch) rawScore += 10;
    else if (domIdentical) rawScore += 9;
    else if (domAuxMirror) rawScore += 7;
    else rawScore += 2;

    if (auxTertCross) rawScore += 9;
    else if (auxOppositeAttitude) rawScore += 8;
    else if (auxIdentical) rawScore += 5;

    rawScore += sameJudgingAxis ? 4 : -2;
    rawScore += samePerceivingAxis ? 4 : -1;
    if (sameS_N) rawScore += 5;
    if (!sameE_I) rawScore += 3;
    if (!sameJ_P) rawScore += 2;
  }

  const score = Math.max(62, Math.min(97, Math.round(rawScore)));
  const isEn = locale === "en";
  const tierLabel = isEn
    ? score >= 92
      ? "Golden Synergy"
      : score >= 85
        ? "High Resonance"
        : score >= 76
          ? "Balanced Complement"
          : "Growth & Contrast"
    : score >= 92
      ? "灵魂契合 · 黄金配对"
      : score >= 85
        ? "高维共振 · 默契搭档"
        : score >= 76
          ? "互补进阶 · 平衡关系"
          : "差异张力 · 成长型配对";

  const summary = isEn
    ? isIdentical
      ? `Two ${a} minds share instant shorthand through ${domA}, making collaboration effortless while requiring awareness of shared ${infA} blind spots.`
      : domOppositeAttitude
        ? `${a} (${domA}) and ${b} (${domB}) form a classic cognitive mirror that sparks mutual curiosity and complementary growth.`
        : isSocionicsDual
          ? `${a} and ${b} are functional duals: each type's dominant strength (${domA}/${domB}) gently balances the other's inferior edge.`
          : `${a} (${domA}-${auxA}) and ${b} (${domB}-${auxB}) combine complementary cognitive perspectives across communication, career, and relationships.`
    : isIdentical
      ? `同为 ${a} 让双方在 ${domA} 主导视角上高度同频，沟通几乎零门槛，只需留意共同的 ${infA} 压力盲区。`
      : domOppositeAttitude
        ? `${a}（${domA}）与 ${b}（${domB}）形成经典的内外倾功能镜像，极易产生强烈智识吸引与自然互补。`
        : isSocionicsDual
          ? `${a} 与 ${b} 属于深度双生互补（Dual）：一方最擅长的主导功能恰好温柔托住另一方的成长盲点。`
          : `${a}（${domA}-${auxA}）与 ${b}（${domB}-${auxB}）在思考维度与行事节奏上各有所长，通过透明沟通能建立高质量关系。`;

  return { score, tierLabel, summary };
}

export function getCompatibilityRanking(type, locale = "zh") {
  const upper = String(type || "").toUpperCase();
  if (!MBTI_TYPES[upper]) return [];
  const loc = locale === "en" ? "en" : "zh";
  return VALID_MBTI_TYPES
    .filter((candidate) => candidate !== upper)
    .map((candidate) => {
      const info = MBTI_TYPES[candidate];
      const compat = computeTypeCompatibility(upper, candidate, loc);
      return {
        type: candidate,
        name: info[loc].name,
        temperament: info.temperament,
        score: compat.score,
        tierLabel: compat.tierLabel,
        summary: compat.summary,
        consciousStack: info.consciousStack.join("-"),
      };
    })
    .sort((a, b) => b.score - a.score || a.type.localeCompare(b.type));
}

export function getBeebeStackDetails(type, locale = "zh") {
  const upper = String(type || "").toUpperCase();
  const entry = MBTI_TYPES[upper];
  if (!entry) return [];
  const loc = locale === "en" ? "en" : "zh";
  const codes = [...entry.consciousStack, ...entry.shadowStack];
  const slotNotes = entry[loc].shadowSlotNotes || {};
  return BEEBE_SLOTS.map((slot, idx) => {
    const code = codes[idx];
    const fnInfo = COGNITIVE_FUNCTIONS[code]?.[loc];
    const note = slot.group === "shadow" && slotNotes[slot.archetypeKey]
      ? slotNotes[slot.archetypeKey]
      : fnInfo?.overuse || "";
    return {
      slot: slot.slot,
      group: slot.group,
      archetypeKey: slot.archetypeKey,
      roleLabel: loc === "en" ? slot.labelEn : slot.labelZh,
      roleSummary: loc === "en" ? slot.roleSummaryEn : slot.roleSummaryZh,
      code,
      name: fnInfo?.name || code,
      shortLabel: fnInfo?.shortLabel || "",
      description: fnInfo?.description || "",
      overuseOrShadowNote: note,
    };
  });
}

export function getTricksterBlindspot(type, locale = "zh") {
  const upper = String(type || "").toUpperCase();
  const entry = MBTI_TYPES[upper];
  if (!entry) return null;
  const loc = locale === "en" ? "en" : "zh";
  const code = entry.shadowStack[2];
  const fnInfo = COGNITIVE_FUNCTIONS[code]?.[loc];
  return {
    code,
    name: fnInfo?.name || code,
    note: entry[loc].tricksterNote || fnInfo?.overuse || "",
  };
}
