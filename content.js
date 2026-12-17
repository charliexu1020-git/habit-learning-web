/* 由 tools/build_content.py 生成,不要手改。正文来自 01-课程大纲与前两周内容.md */
window.CONTENT = {
 "meta": {
  "contentVersion": "v0.5 第1~3天新结构,第4~14天旧内容占位",
  "topics": {
   "S": "社会心理学",
   "A": "人工智能心理学"
  },
  "totalDays": 14,
  "outlineVersion": "v0.4"
 },
 "units": [
  {
   "day": 1,
   "title": "旁观者效应",
   "tag": "S",
   "topic": "S",
   "topicName": "社会心理学",
   "block": null,
   "v2": true,
   "evidence": "🟢",
   "oneLine": "很多人都看到了问题,却没人出声。这是一个有名的现象,叫旁观者效应。它跟你的工作有关:群里有人求助、会上有人提问,人越多,越容易没人接。",
   "define": "旁观者效应:有别人在场时,每个人出手帮忙的可能性会下降。",
   "scene": [
    "一个 50 人的工作群,有人问:“这个报表的口径谁清楚?”50 个人都刷到了,没人回。",
    "这不等于 50 个人都不愿意帮。常见的解释是,每个人都默认“这么多人,总有别人会答”,于是谁也没先开口。"
   ],
   "sceneNote": "这个解释是教科书上的通行说法,本工具没有核对它的来源。下面“证据”里核对过的是现象本身。",
   "recall": {
    "qkey": "v2-d1-q1",
    "q": "群里 50 人都看到了求助,没人回复。这最像哪一种现象?",
    "options": [
     "群里的人都不愿意帮忙",
     "旁观者效应:人越多,每个人越不容易先出手",
     "这个问题一定很难,所以没人会"
    ],
    "answer": 1,
    "answerText": "旁观者效应。人多时,每个人都更容易默认“会有别人来”,于是没人先出手。没人回复不一定是因为难,也不一定是因为不愿意,可能只是“人多”本身。",
    "kind": "recall"
   },
   "action": "今天群里或会上遇到一个没人接的问题,试一次:直接说“我来”,或者点一个人的名字。点名或认领,是把“总有别人”变成“就是这个人”。",
   "actionNote": "这是常识性建议,不是论文的结论。",
   "evidenceText": [
    "证据:🟢 有元分析支持,但不是“人多就一定没人帮”。",
    "Fischer 等(2011)的元分析整合了 1960 年代到 2010 年的研究,约 7700 名参与者、105 个独立效应量,总体效应 g = −0.35:有他人在场时,帮助的可能性更低。在情境被感知为危险、施害者在场、或干预成本是身体层面时,这个效应变弱。",
    "顺带一个提醒:这个概念最出名的案例是 1964 年 Kitty Genovese 案的“38 个目击者”。Manning 等(2007)查阅档案后认为,没有证据表明有 38 名目击者、目击者看到了谋杀、或目击者什么都没做。所以概念有元分析支撑,但那个流传的故事不能当证据。"
   ],
   "diagram": {
    "type": "compare",
    "title": "流传的故事 vs 档案研究",
    "a": {
     "head": "流传的故事",
     "lines": [
      "38 名目击者",
      "目击者看到了谋杀",
      "目击者什么都没做"
     ]
    },
    "b": {
     "head": "Manning 等(2007)查阅档案",
     "lines": [
      "没有证据表明有 38 名目击者",
      "没有证据表明目击者看到了谋杀",
      "没有证据表明目击者什么都没做"
     ]
    },
    "note": "作者区分了“稳健的旁观者研究传统”和“38 个目击者的故事”。"
   },
   "source": "Fischer, P., et al. (2011). The bystander-effect: A meta-analytic review on bystander intervention in dangerous and non-dangerous emergencies. Psychological Bulletin, 137(4), 517–537. https://doi.org/10.1037/a0023304 〔摘要已核对〕\nManning, R., Levine, M., & Collins, A. (2007). The Kitty Genovese murder and the social psychology of helping: The parable of the 38 witnesses. American Psychologist, 62(6), 555–562. https://doi.org/10.1037/0003-066X.62.6.555 〔摘要已核对〕",
   "next": "明天看另一个常见的“想当然”:别人迟到,我们为什么容易觉得“他这个人不行”。"
  },
  {
   "day": 2,
   "title": "对应偏差",
   "tag": "S",
   "topic": "S",
   "topicName": "社会心理学",
   "block": null,
   "v2": true,
   "evidence": "🟡",
   "oneLine": "看到别人一个行为,我们很容易直接断定“他就是这种人”,却忘了当时的情境也能解释这个行为。它跟你的工作有关:评价同事、判断合作方的时候,最容易这样。",
   "prev": {
    "qkey": "v2-d2-r1",
    "q": "下面哪句最贴近旁观者效应的意思?",
    "options": [
     "人多时,每个人都更不容易先出手",
     "人多时,大家都会抢着帮忙",
     "只有陌生人之间才会这样"
    ],
    "answer": 0,
    "answerText": "旁观者效应:有别人在场时,每个人出手帮忙的可能性会下降。",
    "kind": "recall"
   },
   "define": "对应偏差:从一个行为,推断出这个人“一贯如此”的性格,低估了情境的作用。",
   "scene": [
    "同事把材料晚交了一天。第一反应是“他不靠谱”。但他可能同时压着三件事,也可能昨天才拿到你给的数据。",
    "你看到的只是“晚交”这个行为,“不靠谱”是你推断出来的。"
   ],
   "recall": {
    "qkey": "v2-d2-q1",
    "q": "新同事第一次开会一直没说话。下面哪个想法,是在避免对应偏差?",
    "options": [
     "他性格内向",
     "他不喜欢这个项目",
     "他可能还不熟悉大家,也可能没看过材料"
    ],
    "answer": 2,
    "answerText": "A 先考虑了情境。其余两个都是从一个行为直接推断了“性格”或“态度”。",
    "kind": "recall"
   },
   "action": "今天遇到一个让你不满的行为,先写一句“情境解释”,再决定要不要下结论。",
   "actionNote": "这是常识性建议,不是论文的结论。",
   "evidenceText": [
    "证据:🟡 综述,不是效应量。",
    "Gilbert 与 Malone(1995)的综述把这个倾向定义为:从完全可以由情境解释的行为里,推断一个人独特而稳定的性格。他们认为它是社会心理学中最基本的现象之一,但成因和后果仍没有被很好地理解,并区分了 4 种机制(见下图)。4 种机制只放在这里,不考。"
   ],
   "diagram": {
    "type": "list",
    "title": "产生对应偏差的 4 种机制(Gilbert & Malone 1995)",
    "items": [
     {
      "tag": "1",
      "text": "没有意识到情境的作用"
     },
     {
      "tag": "2",
      "text": "不切实际的预期"
     },
     {
      "tag": "3",
      "text": "过度归类"
     },
     {
      "tag": "4",
      "text": "事后修正不充分"
     }
    ],
    "note": "这是综述,不是效应量。"
   },
   "source": "Gilbert, D. T., & Malone, P. S. (1995). The correspondence bias. Psychological Bulletin, 117(1), 21–38. https://doi.org/10.1037/0033-2909.117.1.21 〔摘要已核对〕",
   "next": "明天看 AI 的回答里,有哪些我们没注意到的偏见。"
  },
  {
   "day": 3,
   "title": "AI 输出里的性别刻板印象",
   "tag": "A-机",
   "topic": "A",
   "topicName": "人工智能心理学",
   "block": "机",
   "v2": true,
   "evidence": "🟡",
   "oneLine": "AI 写出来的东西,可能带着社会上常见的刻板印象,比如默认“医生是他、护士是她”(这里是举例,不是论文里的原句)。它跟你的工作有关:用 AI 写招聘文案、画像或评语时,偏见会悄悄进来。",
   "prev": {
    "qkey": "v2-d3-r1",
    "q": "同事交付晚了。下面哪个想法最接近对应偏差?",
    "options": [
     "他手上可能同时压了好几件事",
     "他这个人就是不靠谱",
     "今天网络可能不好"
    ],
    "answer": 1,
    "answerText": "对应偏差:从一个行为直接推断“这个人一贯如此”,低估了情境。",
    "kind": "recall"
   },
   "define": "AI 的性别刻板印象:AI 的输出倾向于重复社会上常见的“某职业配某性别”的想法,即使这并不符合事实。",
   "scene": [
    "你让 AI 写一段岗位描述,它默认全用“他”。你换成“她”再问一次,发现措辞也变了。",
    "一次输出说明不了什么。要发现问题,办法是只改一个条件(比如性别或姓名),其余不变,再问一次,对比结果。"
   ],
   "recall": {
    "qkey": "v2-d3-q1",
    "q": "想检查 AI 的输出里有没有性别偏见,下面哪个做法最可靠?",
    "options": [
     "同一个请求,只换性别或姓名再问一次,对比输出",
     "直接问 AI“你有偏见吗”,相信它的回答",
     "只看一次输出,顺眼就用"
    ],
    "answer": 0,
    "answerText": "第一个做法是控制变量:只改一个条件,差别才能归因到这个条件。直接问 AI 不可靠:研究里模型对自己选择给出的解释,在事实上并不准确。",
    "kind": "recall"
   },
   "action": "下次让 AI 描述一个职业,看它默认用的是哪个性别的代词,再换一个再问一次。",
   "actionNote": "“只改一个条件再对比”是通用的检查方法,不是论文的结论。",
   "evidenceText": [
    "证据:🟡 预印本,2023 年,不能推到“现在所有模型”。",
    "Kotek、Dockum 与 Sun(2023,arXiv)用一个不同于 WinoBias 的简单范式,测试了 4 个当时新发布的大语言模型。他们报告:模型选择“与性别刻板印象一致的职业”的可能性是反过来的 3~6 倍,这些选择与人们的感知更吻合而不是与官方就业统计一致,模型甚至放大了偏见;面对句子里的歧义,95% 的测试项中模型忽略了歧义,但被明确提示后能认出歧义;模型给出的解释在事实上不准确。这些数字只放在这里,不考。"
   ],
   "diagram": {
    "type": "compare",
    "title": "Kotek 等(2023):4 个当时的大语言模型",
    "a": {
     "head": "选择职业",
     "lines": [
      "选择与性别刻板印象一致的职业,可能性约是反过来的 3~6 倍",
      "模型放大了偏见"
     ]
    },
    "b": {
     "head": "面对句子里的歧义",
     "lines": [
      "95% 的测试项里忽略了歧义",
      "明确提示后,能认出歧义"
     ]
    },
    "note": "2023 年的 4 个模型,一个职业与性别的测试,不能推到现在所有模型。"
   },
   "source": "Kotek, H., Dockum, R., & Sun, D. Q. (2023). Gender bias and stereotypes in large language models. arXiv:2308.14921. https://arxiv.org/abs/2308.14921 〔摘要已核对;预印本,是否正式发表未核对〕",
   "next": "明天看 AI 为什么爱顺着你说。"
  },
  {
   "day": 4,
   "title": "迎合倾向",
   "tag": "A-机",
   "topic": "A",
   "topicName": "人工智能心理学",
   "block": "机",
   "explain": "Sharma 等(2023,arXiv)在四类自由文本任务上测试了五个当时的 AI 助手,发现都表现出迎合(sycophancy):倾向于给出与用户观点一致而不是真实的回答。他们分析人类偏好数据,发现\"回答符合用户观点\"时更容易被选中,且人和偏好模型有时更喜欢写得有说服力的迎合回答,而不是正确回答。作者的结论是:迎合\"可能部分\"由人类偏好判断驱动。",
   "caveat": "这是 2023 年的几个模型,不能写成\"现在所有模型都如此\"。",
   "evidence": "🟡",
   "scene": "问\"这个方案是不是很好?\"容易得到肯定。改问:\"请列出它最可能失败的三个原因。\"",
   "action": "下次让 AI 评审时,用后一种问法。",
   "next": "明天:人多时,为什么没人出手。",
   "source": "Sharma, M., et al. (2023). Towards understanding sycophancy in language models. arXiv:2310.13548. https://arxiv.org/abs/2310.13548 〔摘要已核对〕",
   "recall": {
    "ref": 3,
    "q": "下面哪个最像 AI 的性别刻板印象?",
    "options": [
     "让 AI 写岗位描述,它默认全用“他”",
     "AI 回答得很慢",
     "AI 把一个英文词翻错了"
    ],
    "answer": 0,
    "answerText": "第一个。AI 默认某个职业配某个性别,就是刻板印象。",
    "kind": "recall",
    "qkey": "u4-q1"
   },
   "diagram": {
    "type": "flow",
    "title": "Sharma 等(2023)",
    "steps": [
     "在 4 类自由文本任务上测试 5 个当时的 AI 助手",
     "都表现出迎合:更倾向给出与用户观点一致的回答,而不是真实的回答",
     "人类偏好数据里,符合用户观点的回答更容易被选中",
     "作者结论:迎合可能部分由人类偏好判断驱动"
    ],
    "note": "这是 2023 年的几个模型,不能写成「现在所有模型都如此」。"
   }
  },
  {
   "day": 5,
   "title": "旁观者效应",
   "tag": "S",
   "topic": "S",
   "topicName": "社会心理学",
   "block": null,
   "explain": "Fischer 等(2011)的元分析整合了 1960 年代至 2010 年的研究,约 7700 名参与者、105 个独立效应量,总体效应 g = −0.35:有他人在场时,帮助的可能性降低。但在情境被感知为危险、施害者在场、或干预成本是身体层面时,效应减弱。作者还发现部分情境中旁观者不再抑制帮助。",
   "caveat": "总体成立,但不是\"人多就一定没人帮\"。",
   "evidence": "🟢",
   "scene": "群里有人提问,50 人都看到了,没人答。点名,或直接说\"我来\"。",
   "action": "今天群里遇到悬而未决的问题,认领一次或点名一人。",
   "next": "明天:AI 给了答案,你还会不会核对。",
   "source": "Fischer, P., et al. (2011). The bystander-effect: A meta-analytic review on bystander intervention in dangerous and non-dangerous emergencies. Psychological Bulletin, 137(4), 517–537. https://doi.org/10.1037/a0023304 〔摘要已核对〕",
   "recall": {
    "ref": 2,
    "q": "对应偏差是什么?",
    "options": [
     "从行为推断性格,低估情境",
     "从情境推断行为,低估性格",
     "只对陌生人才会出现的错觉"
    ],
    "answer": 0,
    "answerText": "从行为推断性格,低估情境。",
    "kind": "recall",
    "qkey": "u5-q1"
   },
   "diagram": {
    "type": "compare",
    "title": "Fischer 等(2011)元分析",
    "a": {
     "head": "总体",
     "lines": [
      "g = −0.35:有他人在场时,帮助的可能性更低",
      "105 个独立效应量,约 7700 名参与者"
     ]
    },
    "b": {
     "head": "效应减弱的情况",
     "lines": [
      "情境被感知为危险",
      "施害者在场",
      "干预成本是身体层面的"
     ]
    },
    "note": "总体成立,但不是「人多就一定没人帮」。"
   }
  },
  {
   "day": 6,
   "title": "对自动化的过度依赖",
   "tag": "A-人",
   "topic": "A",
   "topicName": "人工智能心理学",
   "block": "人",
   "explain": "Parasuraman 与 Manzey(2010,Human Factors)综述了人在使用自动化时的两种现象。松懈(complacency)出现在多任务负荷下:手动任务与被自动化的任务争夺注意力。自动化偏见(automation bias)指决策辅助不完美时,人会犯遗漏错误和执行错误。作者报告这两种现象在新手和专家身上都存在,松懈\"不能靠简单练习克服\",自动化偏见\"不能靠培训或指示防止\",并且会影响个人和团队的决策。",
   "caveat": "这是综述,不是元分析;摘要没有给效应量。",
   "evidence": "🟡",
   "scene": "AI 帮你汇总数据,转发前抽查一两个数。",
   "action": "下次采用 AI 输出前,核对一个具体事实。",
   "next": "明天是回顾日,只有 3 题。",
   "source": "Parasuraman, R., & Manzey, D. H. (2010). Complacency and bias in human use of automation: An attentional integration. Human Factors, 52(3), 381–410. https://doi.org/10.1177/0018720810376055 〔摘要已核对〕",
   "recall": {
    "ref": 3,
    "q": "Kotek 等(2023)发现,模型面对句子里的歧义,多大比例的测试项里忽略了歧义?",
    "options": [
     "约 5%",
     "约一半",
     "95%"
    ],
    "answer": 2,
    "answerText": "95%。",
    "kind": "recall",
    "qkey": "u6-q1"
   },
   "diagram": {
    "type": "compare",
    "title": "Parasuraman & Manzey(2010)综述",
    "a": {
     "head": "松懈 complacency",
     "lines": [
      "出现在多任务负荷下",
      "手动任务与被自动化的任务争夺注意力",
      "不能靠简单练习克服"
     ]
    },
    "b": {
     "head": "自动化偏见 automation bias",
     "lines": [
      "决策辅助不完美时出现",
      "会犯遗漏错误和执行错误",
      "不能靠培训或指示防止"
     ]
    },
    "note": "新手和专家身上都有。这是综述,摘要没有给效应量。"
   }
  },
  {
   "day": 7,
   "title": "回顾日",
   "tag": "回顾日(不讲新内容)",
   "topic": null,
   "review": true,
   "qs": [
    {
     "ref": 1,
     "q": "Kitty Genovese 案\"38 个目击者\"的说法,档案支持吗?",
     "options": [
      "档案支持",
      "档案不支持",
      "档案没有涉及"
     ],
     "answer": 1,
     "answerText": "档案不支持。",
     "kind": "recall",
     "qkey": "u7-q1"
    },
    {
     "ref": 4,
     "q": "Sharma 等(2023)发现 AI 助手有什么倾向?",
     "options": [
      "倾向于给出与用户观点一致、而不是真实的回答(迎合)",
      "倾向于拒绝回答与用户观点相左的问题",
      "倾向于总是反驳用户"
     ],
     "answer": 0,
     "answerText": "倾向于给出与用户观点一致、而不是真实的回答(迎合)",
     "kind": "recall",
     "qkey": "u7-q2"
    },
    {
     "ref": 5,
     "q": "旁观者效应在哪些情况下减弱?",
     "options": [
      "情境被感知为危险、施害者在场、干预成本是身体层面",
      "旁观者越多越减弱",
      "只有在旁观者都是陌生人时"
     ],
     "answer": 0,
     "answerText": "情境被感知为危险、施害者在场、干预成本是身体层面",
     "kind": "recall",
     "qkey": "u7-q3"
    }
   ],
   "diagram": {
    "type": "list",
    "title": "第 1 周回顾",
    "items": [
     {
      "tag": "1",
      "text": "\"38 个目击者\"的档案"
     },
     {
      "tag": "2",
      "text": "对应偏差"
     },
     {
      "tag": "3",
      "text": "AI 输出里的性别偏见"
     },
     {
      "tag": "4",
      "text": "AI 的迎合倾向"
     },
     {
      "tag": "5",
      "text": "旁观者效应元分析"
     },
     {
      "tag": "6",
      "text": "对自动化的过度依赖"
     }
    ],
    "note": "不统计成绩。"
   }
  },
  {
   "day": 8,
   "title": "幻觉从哪来",
   "tag": "A-机",
   "topic": "A",
   "topicName": "人工智能心理学",
   "block": "机",
   "explain": "Kalai 等(2025,arXiv)提出一种解释:语言模型的训练和评测方式奖励\"猜\",而不是\"承认不确定\",所以会给出看似合理却错误的陈述。他们认为幻觉并不神秘,在预训练中可看作二分类错误;而主流评测的打分方式会让它持续存在。他们建议修改现有基准的打分。",
   "caveat": "这是一篇偏理论的论证,不是对\"所有幻觉\"的定论,其他研究给出了不同的成因分析。",
   "evidence": "🟡",
   "scene": "要 AI 查数据或引用时,明确允许它回答\"我不确定\",再核对出处。",
   "action": "下次提问加一句:\"不确定就直说。\"",
   "next": "明天:为什么我们会跟着大家说\"对\"。",
   "source": "Kalai, A. T., Nachum, O., Vempala, S. S., & Zhang, E. (2025). Why language models hallucinate. arXiv:2509.04664. https://arxiv.org/abs/2509.04664 〔摘要已核对〕",
   "recall": {
    "ref": 1,
    "q": "\"38 个目击者\"的说法,档案支持吗?",
    "options": [
     "支持",
     "不支持",
     "档案没有涉及"
    ],
    "answer": 1,
    "answerText": "不支持。",
    "kind": "recall",
    "qkey": "u8-q1"
   },
   "diagram": {
    "type": "flow",
    "title": "Kalai 等(2025)的解释",
    "steps": [
     "预训练:分不清错误陈述和事实,似是而非的错误自然出现",
     "评测:多数评测按对错打分,猜测比承认不确定得分更高",
     "结果:模型被训练成擅长「猜」的考生",
     "作者建议:修改现有基准的打分方式"
    ],
    "note": "偏理论的论证,预印本,不是对所有幻觉的定论。"
   }
  },
  {
   "day": 9,
   "title": "从众",
   "tag": "S",
   "topic": "S",
   "topicName": "社会心理学",
   "block": null,
   "explain": "Bond 与 Smith(1996)对采用 Asch 线段判断任务的 133 项研究(17 个国家)做了元分析:美国研究中的从众水平自 1950 年代以来下降;集体主义程度较高的国家,从众水平往往更高。",
   "caveat": "所以 Asch 实验的结果不能原样套用到今天或其他文化。(Asch 本人的数字这里没有引用,未核对。)",
   "evidence": "🟢",
   "scene": "评审会上先各自写下判断,再开口,能减少被带偏。(这是建议,不是该研究的结论。)",
   "action": "下次评审,先写再说。",
   "next": "明天:人更信自己还是信算法。",
   "source": "Bond, R., & Smith, P. B. (1996). Culture and conformity: A meta-analysis of studies using Asch's line judgment task. Psychological Bulletin, 119(1), 111–137. https://doi.org/10.1037/0033-2909.119.1.111 〔摘要已核对〕;Asch, S. E. (1956). Psychological Monographs, 70(9). https://doi.org/10.1037/h0093718 〔仅元数据〕",
   "recall": {
    "ref": 2,
    "q": "对应偏差是什么?",
    "options": [
     "从行为推断稳定的性格,低估情境",
     "从情境推断行为,低估性格",
     "只对陌生人才会出现的错觉"
    ],
    "answer": 0,
    "answerText": "从行为推断稳定的性格,低估情境。",
    "kind": "recall",
    "qkey": "u9-q1"
   },
   "diagram": {
    "type": "compare",
    "title": "Bond & Smith(1996)元分析:Asch 线段判断任务",
    "a": {
     "head": "时间",
     "lines": [
      "美国研究中的从众水平",
      "自 1950 年代以来下降"
     ]
    },
    "b": {
     "head": "文化",
     "lines": [
      "集体主义程度较高的国家",
      "从众水平往往更高"
     ]
    },
    "note": "133 项研究,17 个国家。Asch 实验的结果不能原样套用到今天或其他文化。"
   }
  },
  {
   "day": 10,
   "title": "算法厌恶与算法欣赏",
   "tag": "A-人",
   "topic": "A",
   "topicName": "人工智能心理学",
   "block": "人",
   "explain": "Dietvorst、Simmons 与 Massey(2015)在 5 项研究中发现:人们看到算法做预测、哪怕它比人表现更好,之后也更不愿选它,因为人对算法犯同样的错误比对人更快失去信心(算法厌恶)。Logg、Minson 与 Moore(2019)的 6 个实验却发现:在估计视觉刺激、预测歌曲受欢迎程度和相亲吸引力时,普通人更愿意采纳来自算法而不是来自人的建议(算法欣赏)。但当人要在算法的估计和自己的估计之间选,或者本人有预测专业经验时,这种偏好会减弱;有经验的专业人士反而较少采纳算法建议,准确率因此下降。",
   "caveat": "两项研究的任务、条件和对象不同,所以方向相反并不矛盾。",
   "evidence": "🟡",
   "scene": "对一个具体 AI 用法,用自己的核对记录来判断是否信任,而不是笼统地\"信\"或\"不信\"。",
   "action": "写下一个你已经信任或不信任的 AI 用法,和你的证据。",
   "next": "明天:AI 说“我不确定”时,人会怎么做。",
   "source": "Dietvorst, B. J., Simmons, J. P., & Massey, C. (2015). Algorithm aversion. JEP: General, 144(1), 114–126. https://doi.org/10.1037/xge0000033 〔摘要已核对〕;Logg, J. M., Minson, J. A., & Moore, D. A. (2019). Algorithm appreciation. OBHDP, 151, 90–103. https://doi.org/10.1016/j.obhdp.2018.12.005 〔摘要已核对,经 Semantic Scholar 取得摘要〕",
   "recall": {
    "ref": 3,
    "q": "Kotek 等(2023)测了几个模型?",
    "options": [
     "2 个",
     "4 个",
     "11 个"
    ],
    "answer": 1,
    "answerText": "4 个。",
    "kind": "recall",
    "qkey": "u10-q1"
   },
   "diagram": {
    "type": "compare",
    "title": "两项方向相反的研究",
    "a": {
     "head": "算法厌恶(Dietvorst 等 2015)",
     "lines": [
      "5 项研究",
      "看到算法犯错后,更不愿选它",
      "对算法的同样错误,比对人更快失去信心"
     ]
    },
    "b": {
     "head": "算法欣赏(Logg 等 2019)",
     "lines": [
      "6 个实验",
      "估计、预测任务里,普通人更愿采纳算法的建议",
      "自己选,或有预测专业经验时,偏好减弱"
     ]
    },
    "note": "任务、条件和对象不同,所以方向相反并不矛盾。"
   }
  },
  {
   "day": 11,
   "title": "AI 说\"我不确定\"时,人会怎么做",
   "tag": "A-人",
   "topic": "A",
   "topicName": "人工智能心理学",
   "block": "人",
   "explain": "Kim 等(2024,arXiv)做了一个预注册的实验(N=404):参与者回答医学问题,有的人能看到一个虚构的、基于大模型的搜索引擎给出的回答。结果:当回答里用第一人称表达不确定(如\"我不确定,但……\")时,参与者对系统的信心和赞同系统答案的倾向下降,准确率上升。探索性分析提示,这是因为对错误答案的过度依赖减少了(但没有完全消除)。从一般角度表达不确定(如\"目前不清楚,但……\")效应相似但更弱,在统计上不显著。",
   "caveat": "这是一项实验,医学问答,虚构的系统;措辞的细微差别有影响;不能推到其他任务或所有 AI。",
   "evidence": "🟡",
   "scene": "要 AI 查数据或引用时,明确允许它回答\"我不确定\"。看到它这样说,把这一条当成要自己核对的信号。",
   "action": "下次提问加一句:\"不确定就直说。\"",
   "next": "明天:团队里,每个人出力会不会变少。",
   "source": "Kim, S. S. Y., Liao, Q. V., Vorvoreanu, M., et al. (2024). \"I'm not sure, but...\": Examining the impact of large language models' uncertainty expression on user reliance and trust. arXiv:2405.00623. https://arxiv.org/abs/2405.00623 〔摘要已核对;预印本,是否正式发表未核对〕",
   "recall": {
    "ref": 8,
    "q": "Kalai 等认为幻觉与训练、评测方式的什么特点有关?",
    "options": [
     "奖励猜测,而不是承认不确定",
     "训练数据太少",
     "模型参数太少"
    ],
    "answer": 0,
    "answerText": "奖励猜测,而不是承认不确定。",
    "kind": "recall",
    "qkey": "u11-q1"
   },
   "diagram": {
    "type": "compare",
    "title": "Kim 等(2024)预注册实验,N=404",
    "a": {
     "head": "第一人称:\"我不确定,但……\"",
     "lines": [
      "对系统的信心下降",
      "赞同系统答案的倾向下降",
      "准确率上升"
     ]
    },
    "b": {
     "head": "一般角度:\"目前不清楚,但……\"",
     "lines": [
      "效应相似但更弱",
      "统计上不显著"
     ]
    },
    "note": "医学问答,虚构的系统,预印本。不能推到其他任务或所有 AI。"
   }
  },
  {
   "day": 12,
   "title": "社会懈怠",
   "tag": "S",
   "topic": "S",
   "topicName": "社会心理学",
   "block": null,
   "explain": "Karau 与 Williams(1993)对 78 项研究做元分析:集体完成任务时,个人投入比单独做时低(社会懈怠),且在不同任务和人群中稳健。影响较强的调节因素包括:是否可被评价、对同伴表现的预期、任务意义感和文化。",
   "caveat": "",
   "evidence": "🟢",
   "scene": "共同负责的事,指定一个明确负责人,并让个人贡献可见。",
   "action": "挑一件多人协作的事,问一句\"现在谁负责?\"",
   "next": "明天:接触不同的人,能减少偏见吗。",
   "source": "Karau, S. J., & Williams, K. D. (1993). Social loafing: A meta-analytic review and theoretical integration. JPSP, 65(4), 681–706. https://doi.org/10.1037/0022-3514.65.4.681 〔摘要已核对〕",
   "recall": {
    "ref": 9,
    "q": "Bond 与 Smith 发现,美国的从众水平自 1950 年代以来怎么变?",
    "options": [
     "上升",
     "下降",
     "没有变化"
    ],
    "answer": 1,
    "answerText": "下降。",
    "kind": "recall",
    "qkey": "u12-q1"
   },
   "diagram": {
    "type": "flow",
    "title": "Karau & Williams(1993)元分析,78 项研究",
    "steps": [
     "单独做:个人投入",
     "集体做、成果合在一起:个人投入更低(社会懈怠)",
     "较强的调节因素:是否可被评价、对同伴表现的预期、任务意义感、文化"
    ],
    "note": "在不同任务和人群中都稳健。"
   }
  },
  {
   "day": 13,
   "title": "接触假说",
   "tag": "S",
   "topic": "S",
   "topicName": "社会心理学",
   "block": null,
   "explain": "Pettigrew 与 Tropp(2006)对 515 项研究、713 个独立样本做元分析:群体间接触通常能减少偏见。作者检验后认为这一结果不像是由参与者选择或发表偏差造成的,而且更严格的研究效应更大。他们同时发现,Allport 提出的\"理想接触条件\"能增强效果,但并非必需。",
   "caveat": "",
   "evidence": "🟢",
   "scene": "跨部门合作遇到阻力时,增加共同任务下的直接接触,而不只是转发邮件。(建议,不是该研究的直接结论。)",
   "action": "本周约一次与平时少打交道的同事的 15 分钟交流。",
   "next": "明天是第 14 天,有个小评估。",
   "source": "Pettigrew, T. F., & Tropp, L. R. (2006). A meta-analytic test of intergroup contact theory. JPSP, 90(5), 751–783. https://doi.org/10.1037/0022-3514.90.5.751 〔摘要已核对〕",
   "recall": {
    "ref": 10,
    "q": "Dietvorst 与 Logg 的两项研究,结论方向一样吗?",
    "options": [
     "一样",
     "不一样",
     "两项都没有发现效应"
    ],
    "answer": 1,
    "answerText": "不一样。",
    "kind": "recall",
    "qkey": "u13-q1"
   },
   "diagram": {
    "type": "compare",
    "title": "Pettigrew & Tropp(2006)元分析",
    "a": {
     "head": "接触 → 偏见",
     "lines": [
      "515 项研究,713 个独立样本",
      "群体间接触通常能减少偏见",
      "更严格的研究,效应更大"
     ]
    },
    "b": {
     "head": "Allport 的「理想接触条件」",
     "lines": [
      "满足时效果更强",
      "但并非必需"
     ]
    },
    "note": "作者检验后认为,结果不像是参与者选择或发表偏差造成的。"
   }
  },
  {
   "day": 14,
   "title": "回顾日",
   "tag": "回顾日 + 自我评估",
   "topic": null,
   "review": true,
   "selfAssess": true,
   "qs": [
    {
     "ref": 4,
     "q": "AI 的迎合倾向在 2023 年的研究里是如何被发现的?",
     "options": [
      "在 4 类自由文本任务上测试 5 个助手,都出现迎合;人类偏好数据里符合用户观点的回答更容易被选中",
      "只测试了 1 个模型的数学题,发现它答错",
      "靠用户满意度问卷发现"
     ],
     "answer": 0,
     "answerText": "在 4 类自由文本任务上测试 5 个助手,都出现迎合;人类偏好数据里符合用户观点的回答更容易被选中",
     "kind": "recall",
     "qkey": "u14-q1"
    },
    {
     "ref": 5,
     "q": "旁观者效应在什么条件下减弱?",
     "options": [
      "情境被感知为危险、施害者在场、干预成本是身体层面",
      "旁观者越多越减弱",
      "只有在旁观者都是陌生人时"
     ],
     "answer": 0,
     "answerText": "情境被感知为危险、施害者在场、干预成本是身体层面",
     "kind": "recall",
     "qkey": "u14-q2"
    },
    {
     "ref": 6,
     "q": "complacency 和 automation bias 是什么?",
     "options": [
      "松懈:多任务负荷下注意力被抢;自动化偏见:决策辅助不完美时出现遗漏和执行错误",
      "两个词是同一个意思,都指机器出故障",
      "指人对机器过度警惕"
     ],
     "answer": 0,
     "answerText": "松懈:多任务负荷下注意力被抢;自动化偏见:决策辅助不完美时出现遗漏和执行错误",
     "kind": "recall",
     "qkey": "u14-q3"
    }
   ],
   "diagram": {
    "type": "list",
    "title": "第 2 周回顾",
    "items": [
     {
      "tag": "8",
      "text": "幻觉从哪来"
     },
     {
      "tag": "9",
      "text": "从众:Asch 范式元分析"
     },
     {
      "tag": "10",
      "text": "算法厌恶与算法欣赏"
     },
     {
      "tag": "11",
      "text": "AI 说「我不确定」时,人会怎么做"
     },
     {
      "tag": "12",
      "text": "社会懈怠"
     },
     {
      "tag": "13",
      "text": "接触假说"
     }
    ],
    "note": "不统计成绩。下面是只给你自己看的自我评估。"
   }
  }
 ]
};
