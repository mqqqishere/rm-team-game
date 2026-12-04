// 由 tools/sync-data.cjs 从 data/*.json 生成。
window.RMData = {
  "achievements": [
    {
      "id": "first_cocoon",
      "name": "春茧朝圣者",
      "desc": "首次打进深圳春茧全国总决赛。"
    },
    {
      "id": "national_champ",
      "name": "钢铁洪流总冠军",
      "desc": "夺得全国总冠军。"
    },
    {
      "id": "revival_miracle",
      "name": "复活赛战神",
      "desc": "从复活赛杀进全国赛。"
    },
    {
      "id": "seal_survivor",
      "name": "封条下的倔强",
      "desc": "B 区被封期间晋级全国赛。"
    },
    {
      "id": "6020_grave",
      "name": "6020 衣冠冢",
      "desc": "一季烧毁至少 2 个 GM6020。"
    },
    {
      "id": "noodle_chef",
      "name": "实验室炒面大厨",
      "desc": "一季 3D 打印机炒面至少 7 盘。"
    },
    {
      "id": "tape_engineer",
      "name": "热熔胶首席工程师",
      "desc": "带着至少 4 张诅咒牌赢下钱院长答辩。"
    },
    {
      "id": "squeezing_oldeng",
      "name": "把老登彻底榨干",
      "desc": "一季向阿飞化缘 15 次。"
    },
    {
      "id": "rule_96",
      "name": "官方规则活字典",
      "desc": "规则测评取得 96 分，拿到大疆教育折扣。"
    },
    {
      "id": "grinder_hero",
      "name": "检录口角磨机战神",
      "desc": "一季至少两次用角磨机抢修。"
    },
    {
      "id": "no_curse_clean",
      "name": "代码洁癖强迫症",
      "desc": "零诅咒进入并赢得钱院长答辩。"
    },
    {
      "id": "bankrupt_end",
      "name": "淘宝购物车清算",
      "desc": "经费破产，提前封车。"
    },
    {
      "id": "all_quit_end",
      "name": "只剩队长一人",
      "desc": "在队人数跌至三人或以下。"
    },
    {
      "id": "fail_qual_end",
      "name": "胶带没粘住",
      "desc": "完整形态视频考核落选。"
    },
    {
      "id": "one_round_tour",
      "name": "区域赛公费旅游",
      "desc": "止步区域赛首轮。"
    },
    {
      "id": "penny_pincher",
      "name": "钞能力梭哈怪",
      "desc": "开局至少一条路线拨款达到梭哈档，最后打进全国赛。"
    },
    {
      "id": "salvager",
      "name": "拆车救了主力",
      "desc": "停项拆解后通过完整形态考核。"
    },
    {
      "id": "relief",
      "name": "借来的组员",
      "desc": "借调一名队员支援缺编组。"
    },
    {
      "id": "rush_order",
      "name": "赛前最后一单",
      "desc": "在 ×1.90 的行情下付过加急采购款。"
    },
    {
      "id": "core_three",
      "name": "三线出征",
      "desc": "放弃至少三条路线仍打进全国赛。"
    },
    {
      "id": "freeze_philosopher",
      "name": "封车哲学家",
      "desc": "提前封车训练并打进全国赛。"
    },
    {
      "id": "last_day_victim",
      "name": "最后一天魔咒受害者",
      "desc": "未测版本在赛场上出了事故。"
    },
    {
      "id": "rm_award_open_source",
      "name": "开源传承之光",
      "desc": "年度文档达到开源奖标准。"
    },
    {
      "id": "hotplug_legend",
      "name": "带电热插拔神人",
      "desc": "热插拔事故后完成维修并完赛。"
    },
    {
      "id": "voucher_master",
      "name": "实物券白嫖大师",
      "desc": "在涨价期使用两张实物券。"
    },
    {
      "id": "repechage_cinderella",
      "name": "复活赛绝境翻盘王",
      "desc": "从修车区抢修，经复活赛闯入全国四强。"
    },
    {
      "id": "kairo_monster",
      "name": "春茧怪兽工程师",
      "desc": "单条路线达到 200 分。"
    },
    {
      "id": "phoenix_dynasty",
      "name": "休赛期凤凰涅槃",
      "desc": "整顿后的战队打入全国赛。"
    }
  ],
  "bosses": [
    {
      "id": "finance",
      "encounter": "pr",
      "name": "财务科赵主任",
      "title": "年末报销公关",
      "role": "财务科 · 学生项目报销复核",
      "location": "财务处二号窗口",
      "goal": 42,
      "sanity": 22,
      "phase": 21,
      "phaseName": "逐张核票",
      "phaseText": "每打出一张经费牌，额外损失 2 点心态。",
      "budgetStress": 2,
      "grant": {
        "major": 3200,
        "compromise": 1200,
        "fail": 0
      },
      "actions": [
        {
          "label": "质询预算",
          "quote": "这张订单和你们立项表的哪一行对应？",
          "pressure": 11
        },
        {
          "label": "封存票据",
          "quote": "这一轮先收走发票。拿别的材料佐证。",
          "pressure": 12,
          "freeze": true
        },
        {
          "label": "退回类目",
          "quote": "电机写成了文具用品，退回重开。",
          "pressure": 13,
          "curse": "invoiceErr"
        },
        {
          "label": "核对公章",
          "quote": "报价单上的三个章怎么像一个人盖的？",
          "pressure": 14
        },
        {
          "label": "签批截止",
          "quote": "马上封账。现在给我一个能签字的理由。",
          "pressure": 16
        }
      ],
      "phaseCurseLoss": 2
    },
    {
      "id": "office",
      "encounter": "pr",
      "name": "校办王主任",
      "title": "年末视察公关",
      "role": "学校办公室 · 现场成果验收",
      "location": "学院一楼展示厅",
      "goal": 42,
      "sanity": 22,
      "phase": 21,
      "phaseName": "追加材料",
      "phaseText": "每轮随机一张手牌费用 +1。",
      "surcharge": 1,
      "focusGate": 40,
      "pierce": 4,
      "grant": {
        "major": 3200,
        "compromise": 1200,
        "fail": 0
      },
      "actions": [
        {
          "label": "催演示",
          "quote": "领导到门口了，车能不能先跑一圈？",
          "pressure": 11
        },
        {
          "label": "点名提问",
          "quote": "你们的主攻项目，哪一部分今天能看？",
          "pressure": 13
        },
        {
          "label": "查完成度",
          "quote": "照片的日期怎么停在上个月？",
          "pressure": 13
        },
        {
          "label": "核对展品",
          "quote": "我让人把去年的展品也推来了。",
          "pressure": 14
        },
        {
          "label": "最终验收",
          "quote": "电池再接一次。验收单等你签字。",
          "pressure": 16
        }
      ],
      "phaseCurseLoss": 2
    },
    {
      "id": "dean",
      "encounter": "dean",
      "name": "钱院长",
      "title": "年度经费化缘答辩",
      "role": "学院分管实验室与经费审批",
      "location": "学院第三会议室",
      "goal": 54,
      "sanity": 24,
      "phase": 27,
      "phaseName": "逐条审计",
      "phaseText": "每轮压力 +3，回合末手中每张诅咒再扣 2 点说服。",
      "phasePressure": 3,
      "phaseCurseLoss": 2,
      "grant": {
        "major": 6500,
        "compromise": 2800,
        "fail": 0
      },
      "actions": [
        {
          "label": "追问旧车",
          "quote": "先讲去年的车。今年为什么还要这笔钱？",
          "pressure": 12
        },
        {
          "label": "比价单审查",
          "quote": "经费附件先扣在这里，你讲实物。",
          "pressure": 12,
          "freeze": true
        },
        {
          "label": "核对旧账",
          "quote": "谁垫的生活费？这张欠条也放到台面上。",
          "pressure": 14,
          "curse": "debt"
        },
        {
          "label": "质询排期",
          "quote": "调试和期末撞在一起，谁来盯进度？",
          "pressure": 12
        },
        {
          "label": "逐项复核",
          "quote": "采购一项一项念，我们一项一项对。",
          "pressure": 13
        },
        {
          "label": "终审",
          "quote": "最后一次陈述。给我一个保留 B 区的理由。",
          "pressure": 15
        }
      ]
    },
    {
      "id": "inspect",
      "encounter": "inspect",
      "name": "铁面裁判长",
      "title": "区域赛检录审车",
      "role": "检录口 · 尺寸与储能复验",
      "location": "区域赛检录通道",
      "goal": 45,
      "sanity": 22,
      "phase": 23,
      "phaseName": "铁面卡尺",
      "phaseText": "每轮首张技术牌的推进 −3。",
      "firstTechLoss": 3,
      "grant": {
        "major": 0,
        "compromise": 0,
        "fail": 0
      },
      "actions": [
        {
          "label": "拉尺寸框",
          "quote": "把车推进框，装甲也算外轮廓。",
          "pressure": 12
        },
        {
          "label": "核储能",
          "quote": "请出示超电储能与泄放记录。",
          "pressure": 13
        },
        {
          "label": "量伸展量",
          "quote": "把云台转到底。我量的是最大外形。",
          "pressure": 14
        },
        {
          "label": "查线束",
          "quote": "让裁判系统自己亮起来，你先别扶插头。",
          "pressure": 16
        },
        {
          "label": "复检签字",
          "quote": "下一队在等，这是本场最后一次过框。",
          "pressure": 17
        }
      ],
      "phaseCurseLoss": 2
    }
  ],
  "card_scenes": {
    "bossOrder": [
      "finance",
      "office",
      "dean",
      "inspect"
    ],
    "names": {
      "infantry": [
        "步兵电驱采购发票清单",
        "步兵大厅绕桩实机演示",
        "步兵舵轮迭代汇报",
        "步兵外廓与装甲灯条过框"
      ],
      "hero": [
        "英雄模组耗材明细",
        "英雄样车静展",
        "英雄战术收益测算",
        "英雄发射机构自检"
      ],
      "engineer": [
        "工程机械件加工比价",
        "工程兑矿动作展示",
        "工程收益与整车排期",
        "工程伸展包络复验"
      ],
      "sentry": [
        "哨兵计算单元入库单",
        "全自动哨兵跟踪演示",
        "哨兵自主巡航测试",
        "哨兵赛前自主流程复核"
      ],
      "vision": [
        "相机与工控机资产单",
        "自瞄识别实时投屏",
        "视觉命中率测试报告",
        "裁判图传链路自检"
      ],
      "supercap": [
        "电容器件合规入库单",
        "超电状态灯展示",
        "底盘功耗与安全方案",
        "超电储能泄放测试记录"
      ],
      "dart": [
        "飞镖试件加工台账",
        "飞镖展示区回放",
        "飞镖战略项目复盘",
        "飞镖工装合规记录"
      ],
      "openSrc": [
        "经办人留存底联",
        "展项备选流程",
        "可复现的验收记录",
        "整车自检签到单"
      ],
      "quotes": [
        "采购三家盖章比价单",
        "展示场地排班表",
        "本季里程碑排期",
        "裁判模块序列号清单"
      ],
      "pptCake": [
        "限期补票承诺",
        "追加演示排期",
        "立项进度承诺书",
        "限时补检申请"
      ],
      "jlc": [
        "打样订单与签收凭证",
        "访客导览手册",
        "测试原始记录",
        "检录队列补充记录"
      ],
      "cashAdvance": [
        "经办老师临时垫款",
        "应急展位租借",
        "老登临时垫款",
        "场边应急备件"
      ],
      "equipment": [
        "实验仪器台账与备案",
        "工坊设备实景展示",
        "仪器固定资产使用记录",
        "现场设备与安全应急箱"
      ],
      "reuse": [
        "上届拆机旧件折旧清单",
        "退役战车现场对照",
        "旧车传承与降本清单",
        "旧底盘复用合规记录"
      ],
      "djiDisc": [
        "教育折扣采购免审函",
        "全队规则高分荣誉榜",
        "教育折扣批文",
        "全队规则认证凭据"
      ],
      "advisor": [
        "指导老师代签报销担保",
        "指导老师现场讲解",
        "指导老师站台打圆场",
        "领队老师签字复检申请"
      ],
      "crew": [
        "运营分类原始凭证",
        "五组骨干现场值守",
        "五组联合验收签字",
        "机械电控快速整备"
      ],
      "oath": [
        "急件立项限期承诺",
        "校庆科技节展演承诺",
        "立军令状：必进春茧",
        "检录口限时整改记录"
      ],
      "refund": [
        "跨季积压白条",
        "积压展示申请",
        "未清往期单据",
        "积压复核记录"
      ]
    },
    "tiers": [
      {
        "label": "首测",
        "cost": 1,
        "gain": 5,
        "shield": 1,
        "pts": 35
      },
      {
        "label": "复验",
        "cost": 2,
        "gain": 15,
        "shield": 5,
        "pts": 85
      },
      {
        "label": "验收",
        "cost": 0,
        "gain": 11,
        "shield": 4,
        "pts": 145
      }
    ],
    "evidence": [
      [
        "二代车采购结项单",
        "二代样车静动展",
        "两代样车迭代对照",
        "二代规范走线实测"
      ],
      [
        "完整 BOM 比对清单",
        "强度仿真海报",
        "零返工审核档案",
        "包络边界复核单"
      ],
      [
        "企业实物赞助折抵函",
        "飞书工坊管理铭牌",
        "校外免费加工凭证",
        "开源规范自检清单"
      ],
      [
        "电源板合规定损单",
        "自主供电展示台",
        "电源与串口联调报告",
        "功率自检记录"
      ],
      [
        "工业相机资产复核单",
        "视觉实机投屏",
        "跨场地视觉复测报告",
        "抗频闪场馆回放"
      ],
      [
        "全流程财务审计台账",
        "实验室安全白皮书",
        "RM AWARD 开源白皮书",
        "封车后零报错联调表"
      ]
    ]
  },
  "cards": [
    {
      "id": "openSrc",
      "kind": "tech",
      "cost": 1,
      "title": "开源框架备份方案",
      "art": "code",
      "artNote": "仓库留档",
      "desc": "拿出上次过验的版本，现场回滚。",
      "starter": true,
      "persuade": 4,
      "shield": 6
    },
    {
      "id": "benchDemo",
      "kind": "tech",
      "cost": 1,
      "title": "桌面空载上电演示",
      "art": "chassis",
      "artNote": "空载测试",
      "desc": "说服 +7，测试台占满桌子，已有护盾清零。",
      "starter": true,
      "persuade": 7,
      "clearShield": true
    },
    {
      "id": "pptCake",
      "kind": "tech",
      "cost": 1,
      "title": "PPT 极致画大饼",
      "art": "code",
      "artNote": "排期到凌晨",
      "desc": "说服 +10，下回合少 1 点精力补材料。",
      "starter": true,
      "persuade": 10,
      "nextEnergyCost": 1
    },
    {
      "id": "liveTest",
      "kind": "tech",
      "cost": 1,
      "title": "现场实车联调演示",
      "art": "chassis",
      "artNote": "通电即验",
      "desc": "主攻进度达 55% 则说服 +11，否则车冒烟，说服 −4、心态 −5。",
      "requires": {
        "route": "infantry",
        "pct": 35
      },
      "persuade": 11,
      "failure": {
        "focusBelow": 55,
        "persuade": -4,
        "sanity": 5
      },
      "priority": 6
    },
    {
      "id": "swerveRun",
      "kind": "tech",
      "cost": 1,
      "title": "舵轮底盘高速过弯",
      "art": "chassis",
      "artNote": "舵轮跑图",
      "desc": "播放实车连续过弯录像，说服 +9，护盾 +3。",
      "requires": {
        "route": "infantry",
        "pct": 75
      },
      "persuade": 9,
      "shield": 3,
      "priority": 10
    },
    {
      "id": "heroLob",
      "kind": "tech",
      "cost": 2,
      "title": "42mm 英雄吊射视频",
      "art": "hero",
      "artNote": "全程一镜到底",
      "desc": "说服 +15，弃牌堆塞入一张「6020 焦糊余味」。",
      "requires": {
        "route": "hero",
        "pct": 35
      },
      "persuade": 15,
      "addCurse": "scorch6020",
      "priority": 8
    },
    {
      "id": "aimCurve",
      "kind": "tech",
      "cost": 1,
      "title": "自瞄滤波命中率曲线",
      "art": "curve",
      "artNote": "采样原始数据",
      "desc": "说服 +7，抽 1 张。视觉进度低于 40% 时说服仅 +3。",
      "requires": {
        "route": "vision",
        "pct": 35
      },
      "persuade": 7,
      "draw": 1,
      "lowProgress": {
        "route": "vision",
        "below": 40,
        "persuade": 3
      },
      "priority": 7
    },
    {
      "id": "sentryAuto",
      "kind": "tech",
      "cost": 2,
      "title": "哨兵全自主巡航录像",
      "art": "sentry",
      "artNote": "无人工接管",
      "desc": "说服 +13，护盾 +5。",
      "requires": {
        "route": "vision",
        "pct": 75
      },
      "persuade": 13,
      "shield": 5,
      "priority": 10
    },
    {
      "id": "capBoost",
      "kind": "tech",
      "cost": 1,
      "title": "超级电容功率曲线",
      "art": "curve",
      "artNote": "峰值功率复核",
      "desc": "精力 +1，说服 +5，过载警报使心态 −2。",
      "requires": {
        "route": "supercap",
        "pct": 35
      },
      "persuade": 5,
      "energy": 1,
      "sanity": 2,
      "priority": 7
    },
    {
      "id": "grinderFix",
      "kind": "tech",
      "cost": 1,
      "title": "检录口角磨机削铝",
      "art": "chassis",
      "artNote": "备件箱第三层",
      "desc": "清掉手中一张机械尺寸违规，说服 +9。账本记一次角磨机，机械评分 −4。",
      "encounter": "inspect",
      "persuade": 9,
      "grind": true,
      "priority": 20
    },
    {
      "id": "jlc",
      "kind": "budget",
      "cost": 1,
      "title": "嘉立创免费打样比价",
      "art": "invoice",
      "artNote": "样板采购记录",
      "desc": "说服 +5，护盾 +4，抽 1 张。",
      "starter": true,
      "persuade": 5,
      "shield": 4,
      "draw": 1,
      "priority": 4
    },
    {
      "id": "quotes",
      "kind": "budget",
      "cost": 1,
      "title": "三家电商盖章比价单",
      "art": "invoice",
      "artNote": "三份报价原件",
      "desc": "说服 +6，护盾 +5。审查冻结期间无法提交。",
      "starter": true,
      "persuade": 6,
      "shield": 5,
      "priority": 3
    },
    {
      "id": "reuse",
      "kind": "budget",
      "cost": 0,
      "title": "退役老车拆机清单",
      "art": "reuse",
      "artNote": "去年留下的底盘",
      "desc": "护盾 +6，说服 +4，下张技术牌的说服 −3。",
      "requires": {
        "inherit": true
      },
      "persuade": 4,
      "shield": 6,
      "nextTechPenalty": 3,
      "priority": 6
    },
    {
      "id": "cashAdvance",
      "kind": "budget",
      "cost": 0,
      "title": "老登生活费急垫",
      "art": "oldeng",
      "artNote": "实付 ¥800",
      "desc": "自由资金立即 −800，抽 2 张，护盾 +7，弃牌堆塞入「垫付欠账」。",
      "starter": true,
      "cash": 800,
      "draw": 2,
      "shield": 7,
      "addCurse": "debt",
      "priority": 4
    },
    {
      "id": "djiDisc",
      "kind": "honor",
      "cost": 0,
      "title": "大疆教育折扣证明",
      "art": "badge",
      "artNote": "规则测评 96 分",
      "desc": "解除本回合经费冻结，说服 +8，抽 1 张。打出后本场移除。",
      "requires": {
        "discount": true
      },
      "persuade": 8,
      "draw": 1,
      "unfreeze": true,
      "exhaust": true,
      "priority": 11
    },
    {
      "id": "oath",
      "kind": "honor",
      "cost": 1,
      "title": "立军令状：必进春茧",
      "art": "badge",
      "artNote": "签字留档",
      "desc": "说服 +13，弃牌堆塞入「KPI 反噬」，本回合随后无法再加护盾。",
      "starter": true,
      "persuade": 13,
      "addCurse": "kpiBurden",
      "blockShield": true,
      "priority": 5
    },
    {
      "id": "advisor",
      "kind": "relation",
      "cost": 1,
      "title": "指导老师打圆场",
      "art": "advisor",
      "artNote": "老师接过话筒",
      "desc": "护盾 +5，本回合压力 −3。学校关系达到 5 则压力 −6。",
      "starter": true,
      "shield": 5,
      "weaken": 3,
      "schoolWeaken": 6,
      "priority": 6
    },
    {
      "id": "performDeal",
      "kind": "relation",
      "cost": 0,
      "title": "承诺校庆科技节表演赛",
      "art": "oldeng",
      "artNote": "下月校庆排期",
      "desc": "精力 +1，说服 +7，护盾 +5。战后全组降效 25% 持续 1.5 个月。本场移除。",
      "starter": true,
      "persuade": 7,
      "shield": 5,
      "energy": 1,
      "perform": true,
      "exhaust": true,
      "priority": 5
    },
    {
      "id": "glue",
      "kind": "curse",
      "cost": 1,
      "title": "热熔胶接线",
      "art": "tape",
      "artNote": "接头已经发软",
      "desc": "留到回合末，心态 −5、进度 −3。",
      "exhaust": true,
      "endDmg": 5,
      "endLoss": 3
    },
    {
      "id": "debt",
      "kind": "curse",
      "cost": 1,
      "title": "垫付欠账",
      "art": "invoice",
      "artNote": "实付 ¥500",
      "desc": "花 1 精力和 ¥500 清账。留到回合末，心态 −4。",
      "exhaust": true,
      "endDmg": 4,
      "cash": 500
    },
    {
      "id": "legacy",
      "kind": "curse",
      "cost": null,
      "title": "祖传代码没注释",
      "art": "code",
      "artNote": "删这行车就不动",
      "desc": "滞留时首张技术牌费用 +1。回合末心态 −3，随手牌弃置。",
      "endDmg": 3,
      "techTax": 1
    },
    {
      "id": "scorch6020",
      "kind": "curse",
      "cost": 1,
      "title": "6020 焦糊余味",
      "art": "tape",
      "artNote": "空气里有点糊",
      "desc": "在手中时，所有技术牌说服 −3。回合末心态 −3。",
      "exhaust": true,
      "endDmg": 3,
      "techPenalty": 3
    },
    {
      "id": "invoiceErr",
      "kind": "curse",
      "cost": 1,
      "title": "发票类目驳回",
      "art": "invoice",
      "artNote": "抬头与类目不符",
      "desc": "在手中时，所有牌的护盾失效。回合末心态 −4。",
      "exhaust": true,
      "endDmg": 4,
      "noShield": true
    },
    {
      "id": "overLimit",
      "kind": "curse",
      "cost": 1,
      "title": "超电超限 / 尺寸超标",
      "art": "tape",
      "artNote": "检录单退件",
      "desc": "留到回合末，心态 −6、审查进度 −4。",
      "exhaust": true,
      "endDmg": 6,
      "endLoss": 4
    },
    {
      "id": "kpiBurden",
      "kind": "curse",
      "cost": 1,
      "title": "KPI 反噬",
      "art": "tape",
      "artNote": "军令状附加条款",
      "desc": "抽到时挤占一张抽牌名额，在手时手牌上限 −1。回合末心态 −5。",
      "exhaust": true,
      "endDmg": 5,
      "handPenalty": 1
    },
    {
      "id": "strain",
      "kind": "curse",
      "cost": 1,
      "title": "队员情绪濒临崩溃",
      "art": "tape",
      "artNote": "过热",
      "desc": "在手时获取的护盾减少 3，回合末心态 −4。",
      "shieldTax": 3,
      "endDmg": 4,
      "exhaust": true
    },
    {
      "id": "arrears",
      "kind": "curse",
      "cost": 1,
      "title": "跨季积压白条",
      "art": "invoice",
      "artNote": "旧账",
      "desc": "旧报销积压，回合末心态 −4、进度 −2。",
      "endDmg": 4,
      "endLoss": 2,
      "exhaust": true
    },
    {
      "id": "unverifiedCnc",
      "title": "未验证的加工件",
      "cost": 1,
      "kind": "curse",
      "art": "tape",
      "artNote": "未结技术债",
      "desc": "机械技术牌推进 −3，回合末心态 −4。",
      "exhaust": true,
      "endDmg": 4,
      "mechPenalty": 3
    },
    {
      "id": "gndNoise",
      "title": "电源地线串扰",
      "cost": 1,
      "kind": "curse",
      "art": "tape",
      "artNote": "未结技术债",
      "desc": "回合末心态 −5，下回合精力 −1。",
      "exhaust": true,
      "endDmg": 5,
      "endEnergy": 1
    },
    {
      "id": "slipringRisk",
      "title": "滑环绞线隐雷",
      "cost": 1,
      "kind": "curse",
      "art": "tape",
      "artNote": "未结技术债",
      "desc": "占用额外手牌槽，回合末心态 −4、进度 −2。",
      "exhaust": true,
      "handPenalty": 1,
      "endDmg": 4,
      "endLoss": 2
    },
    {
      "id": "handEyeErr",
      "title": "手眼标定未收敛",
      "cost": 1,
      "kind": "curse",
      "art": "tape",
      "artNote": "未结技术债",
      "desc": "视觉与火力技术牌推进 −4，回合末心态 −4。",
      "exhaust": true,
      "visionPenalty": 4,
      "endDmg": 4
    },
    {
      "id": "lastDayCode",
      "title": "最后一天改代码",
      "cost": null,
      "kind": "curse",
      "art": "tape",
      "artNote": "未结技术债",
      "desc": "首张技术牌多 1 费，技术推进 −3，回合末心态 −6。",
      "exhaust": true,
      "techTax": true,
      "techPenalty": 3,
      "endDmg": 6
    },
    {
      "id": "noDocLegacy",
      "title": "祖传代码无文档",
      "cost": 2,
      "kind": "curse",
      "art": "tape",
      "artNote": "未结技术债",
      "desc": "手牌护盾 −3，回合末心态 −4。",
      "exhaust": true,
      "shieldTax": 3,
      "endDmg": 4
    }
  ],
  "eval_matrix": {
    "routeScale": {
      "infantry": 95,
      "hero": 95,
      "engineer": 105,
      "sentry": 100,
      "vision": 85,
      "supercap": 80,
      "dart": 115
    },
    "poolScale": [
      150,
      120,
      90,
      95
    ],
    "featureNames": [
      "infantry",
      "hero",
      "engineer",
      "sentry",
      "vision",
      "supercap",
      "dart",
      "mechPts",
      "ctrlPts",
      "hwPts",
      "cvPts",
      "pilot",
      "doc",
      "reliability",
      "generation",
      "quality"
    ],
    "stages": {
      "qualification": [
        6,
        5,
        4,
        3,
        3,
        3,
        1,
        5,
        3,
        3,
        2,
        4,
        10,
        2,
        1,
        7
      ],
      "regional": [
        7,
        6,
        4,
        4,
        6,
        6,
        2,
        4,
        4,
        3,
        3,
        8,
        4,
        5,
        4,
        5
      ],
      "revival": [
        6,
        6,
        5,
        5,
        5,
        5,
        2,
        3,
        4,
        3,
        3,
        10,
        3,
        5,
        3,
        4
      ],
      "national": [
        5,
        6,
        5,
        5,
        7,
        7,
        4,
        4,
        5,
        5,
        5,
        8,
        4,
        6,
        7,
        5
      ]
    },
    "ruleDelta": {
      "hero_up": {
        "hero": 4,
        "vision": 2
      },
      "strict_cap": {
        "supercap": 5,
        "quality": 2
      },
      "vision_nav": {
        "sentry": 4,
        "vision": 3
      },
      "chassis_power": {
        "infantry": 3,
        "hwPts": 3
      },
      "ramp": {
        "mechPts": 4
      },
      "referee_mount": {
        "doc": 4
      },
      "mining": {
        "engineer": 5,
        "pilot": 3
      },
      "auto_sentry": {
        "sentry": 6,
        "vision": 2
      },
      "dart_target": {
        "dart": 5,
        "vision": 2
      },
      "field_service": {
        "reliability": 4,
        "doc": 2
      }
    },
    "synergy": {
      "infantry": [
        "supercap",
        4
      ],
      "hero": [
        "vision",
        4
      ],
      "sentry": [
        "vision",
        "supercap",
        6
      ],
      "engineer": [
        "pilot",
        5
      ],
      "dart": [
        "vision",
        4
      ]
    }
  },
  "events": [
    {
      "id": "recruit",
      "phase": "forced",
      "squad": "ops",
      "title": "百团大战招新",
      "body": "摊位前排了两队人，训练台只有这么多。九月这批新人怎么带？",
      "choices": [
        {
          "label": "开三班轮训，45 人都收",
          "effects": [
            {
              "op": "recruit",
              "amount": 45
            },
            {
              "op": "eff",
              "target": "all",
              "amount": -3
            },
            {
              "op": "temp",
              "target": "all",
              "amount": 4
            }
          ]
        },
        {
          "label": "用拆装考核精选 18 人",
          "effects": [
            {
              "op": "recruit",
              "amount": 18
            },
            {
              "op": "eff",
              "target": "mech",
              "amount": 3
            }
          ]
        },
        {
          "label": "每组收一名学徒",
          "effects": [
            {
              "op": "recruit",
              "amount": 5
            },
            {
              "op": "eff",
              "target": "all",
              "amount": 2
            }
          ]
        }
      ]
    },
    {
      "id": "exam",
      "phase": "forced",
      "squad": "ops",
      "title": "官方规则测评",
      "body": "教育折扣要考到 96 分。周末还有两台车约了联调。",
      "choices": [
        {
          "label": "腾出一周，带全队刷题",
          "effects": [
            {
              "op": "slow",
              "months": 0.25,
              "amount": -100,
              "label": "规则刷题",
              "breach": "exam"
            },
            {
              "op": "exam",
              "guaranteed": true
            }
          ]
        },
        {
          "label": "照常联调，靠平时积累裸考",
          "effects": [
            {
              "op": "exam",
              "guaranteed": false
            }
          ]
        }
      ]
    },
    {
      "id": "final_exam",
      "phase": "forced",
      "squad": "cv",
      "title": "高数、模电同时拉响预警",
      "body": "老师刚发补考名单，几位组长明早还要交实验报告。",
      "choices": [
        {
          "label": "放人复习，联调顺延",
          "effects": [
            {
              "op": "risk",
              "target": "all",
              "amount": -28
            },
            {
              "op": "slow",
              "months": 0.15,
              "amount": -100,
              "label": "期末复习",
              "breach": "school"
            }
          ]
        },
        {
          "label": "保留值班组，补贴晚餐",
          "effects": [
            {
              "op": "cash",
              "amount": -500
            },
            {
              "op": "risk",
              "target": "all",
              "amount": -12
            }
          ]
        },
        {
          "label": "测试照常排到零点",
          "effects": [
            {
              "op": "risk",
              "target": "all",
              "amount": 25
            },
            {
              "op": "progress",
              "target": "vision",
              "amount": 3
            },
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "all",
              "amount": 5,
              "kind": "night"
            }
          ]
        }
      ]
    },
    {
      "id": "departures",
      "phase": "forced",
      "squad": "ops",
      "title": "训练群突然少了几个人",
      "body": "期末成绩出来，大一同学在群里问怎么交还门禁卡。",
      "choices": [
        {
          "label": "补课和训练错开，组长带着复盘",
          "effects": [
            {
              "op": "slow",
              "months": 0.12,
              "amount": -100,
              "label": "新生补课",
              "breach": "school"
            },
            {
              "op": "risk",
              "target": "all",
              "amount": -12
            }
          ]
        },
        {
          "label": "开放退出，让愿意留下的人轮班",
          "effects": [
            {
              "op": "attrition"
            },
            {
              "op": "eff",
              "target": "all",
              "amount": 2
            }
          ]
        },
        {
          "label": "期末也要全员签到，缺席按退队处理",
          "effects": [
            {
              "op": "rollcall"
            }
          ]
        }
      ]
    },
    {
      "id": "holiday",
      "phase": "forced",
      "squad": "ops",
      "title": "寒假留校还是全员回家",
      "body": "宿管在催假期名单。加工厂也快收假前最后一批订单了。",
      "choices": [
        {
          "label": "拨留校补助，保住加工窗口",
          "effects": [
            {
              "op": "cash",
              "amount": -900
            },
            {
              "op": "temp",
              "target": "all",
              "amount": -6
            },
            {
              "op": "progress",
              "target": "infantry",
              "amount": 3
            }
          ]
        },
        {
          "label": "收工回家，年后再约工厂",
          "effects": [
            {
              "op": "slow",
              "months": 0.3,
              "amount": -100,
              "label": "寒假外发停工",
              "breach": "school"
            },
            {
              "op": "temp",
              "target": "all",
              "amount": -12
            }
          ]
        },
        {
          "label": "号召用爱发电，照常留校",
          "effects": [
            {
              "op": "eff",
              "target": "all",
              "amount": -5
            },
            {
              "op": "temp",
              "target": "all",
              "amount": 7
            },
            {
              "op": "quit",
              "amount": 2
            },
            {
              "op": "pushWork"
            }
          ]
        }
      ]
    },
    {
      "id": "overheat",
      "phase": "forced",
      "squad": "hw",
      "title": "组长高温炸锅",
      "body": "连续值班的人把工牌放在桌上，说今晚实在撑不住了。",
      "choices": [
        {
          "label": "批夜宵和调休，让人先缓过来",
          "effects": [
            {
              "op": "cash",
              "amount": -400
            },
            {
              "op": "coolCrisis"
            }
          ]
        },
        {
          "label": "临时换人值班",
          "effects": [
            {
              "op": "quit",
              "amount": 2
            },
            {
              "op": "coolCrisis"
            }
          ]
        }
      ]
    },
    {
      "id": "gm6020",
      "phase": "any",
      "squad": "hw",
      "title": "6020 一响，黄金万两",
      "body": "英雄云台一上电就冒烟，库房只剩一个空盒。",
      "choices": [
        {
          "label": "下单原装 GM6020",
          "effects": [
            {
              "op": "cash",
              "amount": -1299,
              "kind": "motor"
            }
          ]
        },
        {
          "label": "拆下继承老车的云台",
          "effects": [
            {
              "op": "progress",
              "target": "hero",
              "amount": -6
            },
            {
              "op": "salvage"
            }
          ],
          "requires": "legacyMotor"
        },
        {
          "label": "热熔胶稳住旧接口",
          "effects": [
            {
              "op": "curse",
              "id": "glue"
            }
          ]
        }
      ],
      "onOpen": [
        {
          "op": "ledger",
          "target": "burned6020",
          "amount": 1
        }
      ],
      "sound": "spark6020"
    },
    {
      "id": "spaghetti",
      "phase": "any",
      "squad": "mech",
      "title": "打印机通宵炒面",
      "body": "打开机罩时热床上已经堆了四盘塑料丝，减速箱外壳纹丝不动。",
      "choices": [
        {
          "label": "重新调平，今晚重打",
          "effects": [
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "mech",
              "amount": 5,
              "kind": "night"
            },
            {
              "op": "progress",
              "target": "infantry",
              "amount": 2
            }
          ]
        },
        {
          "label": "借隔壁的拓竹，备两份耗材",
          "effects": [
            {
              "op": "cash",
              "amount": -260,
              "kind": "print"
            },
            {
              "op": "temp",
              "target": "mech",
              "amount": -3
            }
          ]
        },
        {
          "label": "扎带先上场",
          "effects": [
            {
              "op": "curse",
              "id": "glue"
            }
          ]
        }
      ],
      "onOpen": [
        {
          "op": "ledger",
          "target": "spaghettiCount",
          "amount": 4
        }
      ],
      "kind": "print"
    },
    {
      "id": "joint",
      "phase": "any",
      "squad": "ctrl",
      "title": "三组薛定谔的联调",
      "body": "机械、电控、视觉都说单测正常。合起来按开关，车一动不动。",
      "choices": [
        {
          "label": "从 CAN 线开始一段段查",
          "effects": [
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "ctrl",
              "amount": 5,
              "kind": "night"
            },
            {
              "op": "eff",
              "target": "ctrl",
              "amount": 3
            }
          ]
        },
        {
          "label": "请三组吃烧烤，桌上画时序",
          "effects": [
            {
              "op": "cash",
              "amount": -460
            },
            {
              "op": "temp",
              "target": "all",
              "amount": -8
            }
          ]
        },
        {
          "label": "先把启动延迟写死",
          "effects": [
            {
              "op": "curse",
              "id": "legacy"
            },
            {
              "op": "progress",
              "target": "infantry",
              "amount": 3
            }
          ]
        }
      ]
    },
    {
      "id": "invoice",
      "phase": "early",
      "squad": "ops",
      "title": "三家比价单被退回",
      "body": "财务窗口把发票推了出来，报价单少盖了一个章。",
      "choices": [
        {
          "label": "队长跑窗口补章",
          "effects": [
            {
              "op": "slow",
              "months": 0.1,
              "amount": -100,
              "label": "补齐三家比价单",
              "breach": "invoice"
            },
            {
              "op": "eff",
              "target": "ops",
              "amount": 3
            },
            {
              "op": "cash",
              "amount": -150,
              "kind": "rejection"
            }
          ]
        },
        {
          "label": "老登先垫一笔",
          "effects": [
            {
              "op": "cash",
              "amount": 450
            },
            {
              "op": "curse",
              "id": "debt"
            },
            {
              "op": "modifier",
              "id": "audit_strict"
            }
          ]
        }
      ],
      "onOpen": [
        {
          "op": "ledger",
          "target": "reimburseRejected",
          "amount": 1
        }
      ]
    },
    {
      "id": "heavy",
      "phase": "mid",
      "squad": "mech",
      "title": "只轻量化了图纸的铝板怪",
      "body": "模型里漂亮的镂空，一过秤还是沉得要命。",
      "choices": [
        {
          "label": "现场角磨机削铝",
          "effects": [
            {
              "op": "ledger",
              "target": "grinderCount",
              "amount": 1
            },
            {
              "op": "progress",
              "target": "infantry",
              "amount": 3
            }
          ]
        },
        {
          "label": "换高力矩电机",
          "effects": [
            {
              "op": "cash",
              "amount": -1050,
              "kind": "part"
            },
            {
              "op": "progress",
              "target": "infantry",
              "amount": 5
            }
          ]
        }
      ]
    },
    {
      "id": "glare",
      "phase": "any",
      "squad": "cv",
      "title": "自瞄锁住了裁判的反光条",
      "body": "实验室里很稳的识别，拉到露天场地就追着反光背心跑。",
      "choices": [
        {
          "label": "换灯复测，补逆光样本",
          "effects": [
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "cv",
              "amount": 5,
              "kind": "night"
            },
            {
              "op": "progress",
              "target": "vision",
              "amount": 5
            }
          ]
        },
        {
          "label": "先切手瞄，留一份故障录像",
          "effects": [
            {
              "op": "progress",
              "target": "vision",
              "amount": -3
            },
            {
              "op": "temp",
              "target": "cv",
              "amount": -5
            }
          ]
        }
      ]
    },
    {
      "id": "visit",
      "phase": "early",
      "squad": "ops",
      "title": "领导明早来实验室",
      "body": "副院长要看样车，入口还堆着十来个快递箱。",
      "choices": [
        {
          "label": "停工整理半个月",
          "effects": [
            {
              "op": "slow",
              "months": 0.5,
              "amount": -100,
              "label": "迎检整理",
              "breach": "school"
            },
            {
              "op": "school",
              "amount": 1
            }
          ]
        },
        {
          "label": "请老师看真实进度",
          "effects": [
            {
              "op": "modifier",
              "id": "dean_angry"
            },
            {
              "op": "school",
              "amount": -1
            },
            {
              "op": "progress",
              "target": "hero",
              "amount": 3
            }
          ]
        }
      ]
    },
    {
      "id": "jlc_coupon",
      "phase": "early",
      "squad": "hw",
      "title": "嘉立创神券今晚到期",
      "body": "拼板还差一个接口，免费打样券还剩三个小时。",
      "choices": [
        {
          "label": "改完丝印立即打样",
          "effects": [
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "hw",
              "amount": 5,
              "kind": "night"
            },
            {
              "op": "progress",
              "target": "supercap",
              "amount": 4
            }
          ]
        },
        {
          "label": "按原排期，正常下单",
          "effects": [
            {
              "op": "cash",
              "amount": -180,
              "kind": "order"
            },
            {
              "op": "temp",
              "target": "hw",
              "amount": -3
            }
          ]
        }
      ]
    },
    {
      "id": "smt_reverse",
      "phase": "any",
      "squad": "hw",
      "title": "SMT 贴片焊反了",
      "body": "新板上电，电流表刚跳了一下。连接器封装方向镜像了。",
      "choices": [
        {
          "label": "返修台手工飞线",
          "effects": [
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "hw",
              "amount": 5,
              "kind": "night"
            },
            {
              "op": "eff",
              "target": "hw",
              "amount": 3
            }
          ]
        },
        {
          "label": "整批重投并保留错板",
          "effects": [
            {
              "op": "cash",
              "amount": -500,
              "kind": "board"
            },
            {
              "op": "progress",
              "target": "supercap",
              "amount": 3
            }
          ]
        },
        {
          "label": "胶枪粘住转接件",
          "effects": [
            {
              "op": "curse",
              "id": "glue"
            }
          ]
        }
      ]
    },
    {
      "id": "cap_fire",
      "phase": "any",
      "squad": "hw",
      "title": "超级电容炸管起火",
      "body": "电源已拉闸，值班老师要求补一份事故记录。",
      "choices": [
        {
          "label": "更换功率板并完成复检",
          "effects": [
            {
              "op": "cash",
              "amount": -950,
              "kind": "board"
            },
            {
              "op": "progress",
              "target": "supercap",
              "amount": -2
            }
          ]
        },
        {
          "label": "封存事故工位，报学院备案",
          "effects": [
            {
              "op": "seal"
            },
            {
              "op": "temp",
              "target": "hw",
              "amount": -6
            }
          ]
        }
      ],
      "sound": "spark6020"
    },
    {
      "id": "ref_wire",
      "phase": "sprint",
      "squad": "ctrl",
      "title": "裁判系统线束松了",
      "body": "加速时裁判电源灯闪一下，车上报的数据就断半拍。",
      "choices": [
        {
          "label": "整束更换并复测",
          "effects": [
            {
              "op": "cash",
              "amount": -310,
              "kind": "part"
            },
            {
              "op": "eff",
              "target": "ctrl",
              "amount": 4
            }
          ]
        },
        {
          "label": "热熔胶补牢插座",
          "effects": [
            {
              "op": "curse",
              "id": "glue"
            },
            {
              "op": "progress",
              "target": "infantry",
              "amount": 2
            }
          ]
        }
      ]
    },
    {
      "id": "borrow",
      "phase": "any",
      "squad": "mech",
      "title": "隔壁战队来借备件",
      "body": "友队借走最后一只麦轮，愿意拿测试场两个时段换。",
      "choices": [
        {
          "label": "借轮子换场地",
          "effects": [
            {
              "op": "progress",
              "target": "vision",
              "amount": 4
            },
            {
              "op": "progress",
              "target": "infantry",
              "amount": -2
            }
          ]
        },
        {
          "label": "一起下拼单，运费各半",
          "effects": [
            {
              "op": "cash",
              "amount": -190,
              "kind": "order"
            },
            {
              "op": "progress",
              "target": "infantry",
              "amount": 3
            }
          ]
        }
      ]
    },
    {
      "id": "encoder",
      "phase": "any",
      "squad": "ctrl",
      "title": "编码器零点又飘了",
      "body": "标定纸上的刻度和日志差了一小格。周末练车能复现。",
      "choices": [
        {
          "label": "借工装从头标定",
          "effects": [
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "ctrl",
              "amount": 5,
              "kind": "night"
            },
            {
              "op": "progress",
              "target": "infantry",
              "amount": 4
            }
          ]
        },
        {
          "label": "退回前一版参数",
          "effects": [
            {
              "op": "progress",
              "target": "infantry",
              "amount": -2
            },
            {
              "op": "temp",
              "target": "ctrl",
              "amount": -4
            }
          ]
        }
      ]
    },
    {
      "id": "cable",
      "phase": "early",
      "squad": "hw",
      "title": "新生压的第一排端子",
      "body": "拉力计轻轻一拽，四根线有两根掉出来。",
      "choices": [
        {
          "label": "当场开压线小课",
          "effects": [
            {
              "op": "eff",
              "target": "hw",
              "amount": 6
            },
            {
              "op": "temp",
              "target": "hw",
              "amount": 3
            }
          ]
        },
        {
          "label": "采购成品线束",
          "effects": [
            {
              "op": "cash",
              "amount": -270,
              "kind": "part"
            },
            {
              "op": "progress",
              "target": "supercap",
              "amount": 3
            }
          ]
        }
      ]
    },
    {
      "id": "driver",
      "phase": "early",
      "squad": "mech",
      "title": "操作手没人抢晚上场地",
      "body": "隔壁队今晚愿意借半场，操作手问能不能先练侧向绕桩。",
      "choices": [
        {
          "label": "开一次实车训练",
          "effects": [
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "mech",
              "amount": 5,
              "kind": "night"
            },
            {
              "op": "progress",
              "target": "infantry",
              "amount": 4
            }
          ]
        },
        {
          "label": "练模拟器，车留给研发",
          "effects": [
            {
              "op": "temp",
              "target": "mech",
              "amount": -3
            },
            {
              "op": "eff",
              "target": "ctrl",
              "amount": 2
            }
          ]
        }
      ]
    },
    {
      "id": "git",
      "phase": "any",
      "squad": "ctrl",
      "title": "祖传仓库有一行别删",
      "body": "代码边上一句注释写着「删了车就不动」，偏偏新板构建不过。",
      "choices": [
        {
          "label": "建测试分支找出依赖",
          "effects": [
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "ctrl",
              "amount": 5,
              "kind": "night"
            },
            {
              "op": "eff",
              "target": "ctrl",
              "amount": 5
            }
          ]
        },
        {
          "label": "先锁回旧工具链",
          "effects": [
            {
              "op": "curse",
              "id": "legacy"
            },
            {
              "op": "progress",
              "target": "vision",
              "amount": 3
            }
          ]
        }
      ]
    },
    {
      "id": "partner",
      "phase": "early",
      "squad": "ops",
      "title": "赞助商想看真车视频",
      "body": "对方愿意出一笔小额物资款，条件是下周交一条实拍片。",
      "choices": [
        {
          "label": "接拍，记录这轮联调",
          "effects": [
            {
              "op": "cash",
              "amount": 1800,
              "kind": "sponsor"
            },
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "ops",
              "amount": 5,
              "kind": "night"
            }
          ],
          "unlocksEvent": {
            "id": "sponsor_cut",
            "earliest": 7.8
          }
        },
        {
          "label": "只接耗材试用",
          "effects": [
            {
              "op": "cash",
              "amount": 650,
              "kind": "sponsor"
            },
            {
              "op": "temp",
              "target": "ops",
              "amount": -2
            }
          ]
        }
      ]
    },
    {
      "id": "alumni",
      "phase": "any",
      "squad": "ops",
      "title": "毕业群里多了一笔红包",
      "body": "学长说要请喝奶茶，想听听这届把老车改成了什么样。",
      "choices": [
        {
          "label": "组织线上返校日",
          "effects": [
            {
              "op": "cash",
              "amount": 900,
              "kind": "sponsor"
            },
            {
              "op": "eff",
              "target": "all",
              "amount": 2
            }
          ]
        },
        {
          "label": "让学长帮新人读原理图",
          "effects": [
            {
              "op": "eff",
              "target": "hw",
              "amount": 6
            },
            {
              "op": "progress",
              "target": "supercap",
              "amount": 4
            }
          ]
        }
      ]
    },
    {
      "id": "deadline",
      "phase": "mid",
      "squad": "ops",
      "title": "快递柜卡在截单时间",
      "body": "厂里的顺丰最后一趟已经在装车，机械还差一个文件。",
      "choices": [
        {
          "label": "买加急，送件到车边",
          "effects": [
            {
              "op": "cash",
              "amount": -430,
              "kind": "order"
            },
            {
              "op": "progress",
              "target": "hero",
              "amount": 5
            }
          ]
        },
        {
          "label": "等周一，工程图再审一次",
          "effects": [
            {
              "op": "progress",
              "target": "hero",
              "amount": -2
            },
            {
              "op": "eff",
              "target": "mech",
              "amount": 3
            }
          ]
        }
      ]
    },
    {
      "id": "stock",
      "phase": "any",
      "squad": "ops",
      "title": "料架只剩写着借条的袋子",
      "body": "超电的分流电阻和英雄保险丝都空了。",
      "choices": [
        {
          "label": "按缺料单补两个型号",
          "effects": [
            {
              "op": "cash",
              "amount": -480,
              "kind": "part"
            },
            {
              "op": "progress",
              "target": "supercap",
              "amount": 3
            },
            {
              "op": "progress",
              "target": "hero",
              "amount": 2
            }
          ]
        },
        {
          "label": "从报废板上拆",
          "effects": [
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "hw",
              "amount": 5,
              "kind": "night"
            },
            {
              "op": "temp",
              "target": "mech",
              "amount": 2
            }
          ]
        }
      ]
    },
    {
      "id": "pcb",
      "phase": "mid",
      "squad": "hw",
      "title": "板厂来电问过孔",
      "body": "工程师圈了一块焊盘，问这根电源走线能不能放宽。",
      "choices": [
        {
          "label": "停下打样，重铺铜",
          "effects": [
            {
              "op": "progress",
              "target": "supercap",
              "amount": -2
            },
            {
              "op": "eff",
              "target": "hw",
              "amount": 6
            }
          ]
        },
        {
          "label": "追加铜厚工艺",
          "effects": [
            {
              "op": "cash",
              "amount": -380,
              "kind": "board"
            },
            {
              "op": "progress",
              "target": "supercap",
              "amount": 4
            }
          ]
        }
      ]
    },
    {
      "id": "frames",
      "phase": "any",
      "squad": "cv",
      "title": "回放丢了三帧",
      "body": "瞄准日志跑得整齐，录屏上的灯条却是断断续续的。",
      "choices": [
        {
          "label": "换同步触发线",
          "effects": [
            {
              "op": "cash",
              "amount": -220,
              "kind": "part"
            },
            {
              "op": "progress",
              "target": "vision",
              "amount": 4
            }
          ]
        },
        {
          "label": "标记逐帧校准",
          "effects": [
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "cv",
              "amount": 5,
              "kind": "night"
            },
            {
              "op": "eff",
              "target": "cv",
              "amount": 4
            }
          ]
        }
      ]
    },
    {
      "id": "bearing",
      "phase": "any",
      "squad": "mech",
      "title": "舵轮仓轴承沙沙响",
      "body": "赛道清完，左后轮一转还是响。拆下防尘盖发现进屑。",
      "choices": [
        {
          "label": "换整套密封轴承",
          "effects": [
            {
              "op": "cash",
              "amount": -360,
              "kind": "part"
            },
            {
              "op": "progress",
              "target": "infantry",
              "amount": 4
            }
          ]
        },
        {
          "label": "拆洗重装",
          "effects": [
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "mech",
              "amount": 5,
              "kind": "night"
            },
            {
              "op": "eff",
              "target": "mech",
              "amount": 2
            }
          ]
        }
      ]
    },
    {
      "id": "heater",
      "phase": "winter",
      "squad": "hw",
      "title": "放假前最后一炉回流焊",
      "body": "后天断电封楼，炉温曲线还差最后一次验证。",
      "choices": [
        {
          "label": "约老师留一晚值班",
          "effects": [
            {
              "op": "cash",
              "amount": -300
            },
            {
              "op": "progress",
              "target": "supercap",
              "amount": 6
            }
          ]
        },
        {
          "label": "提前冷机收工",
          "effects": [
            {
              "op": "progress",
              "target": "supercap",
              "amount": -2
            },
            {
              "op": "temp",
              "target": "hw",
              "amount": -8
            }
          ]
        }
      ]
    },
    {
      "id": "hotel",
      "phase": "sprint",
      "squad": "ops",
      "title": "比赛酒店先交订金",
      "body": "离检录口近的房只剩两间，外地队都在抢。",
      "choices": [
        {
          "label": "订近场，留时间校车",
          "effects": [
            {
              "op": "cash",
              "amount": -740
            },
            {
              "op": "temp",
              "target": "all",
              "amount": -5
            }
          ]
        },
        {
          "label": "合订青旅，坐早班地铁",
          "effects": [
            {
              "op": "cash",
              "amount": -280
            },
            {
              "op": "temp",
              "target": "ops",
              "amount": 5
            }
          ]
        }
      ]
    },
    {
      "id": "noodle_batch",
      "phase": "any",
      "squad": "mech",
      "title": "备件夜里又炒了三盘面",
      "body": "喷嘴一碰翘边，第二层全缠到风扇上。",
      "choices": [
        {
          "label": "重做首层与温控",
          "effects": [
            {
              "op": "eff",
              "target": "mech",
              "amount": 4
            },
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "mech",
              "amount": 5,
              "kind": "night"
            }
          ]
        },
        {
          "label": "外发尼龙件",
          "effects": [
            {
              "op": "cash",
              "amount": -410,
              "kind": "print"
            },
            {
              "op": "progress",
              "target": "infantry",
              "amount": 4
            }
          ]
        }
      ],
      "onOpen": [
        {
          "op": "ledger",
          "target": "spaghettiCount",
          "amount": 3
        }
      ],
      "kind": "print"
    },
    {
      "id": "noodle_hero",
      "phase": "any",
      "squad": "mech",
      "title": "弹仓样件整板拉丝",
      "body": "三盘试件一盘都装不上，今晚的装配工位还空着。",
      "choices": [
        {
          "label": "叫醒守机的队友重打",
          "effects": [
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "mech",
              "amount": 5,
              "kind": "night"
            },
            {
              "op": "progress",
              "target": "hero",
              "amount": 3
            }
          ]
        },
        {
          "label": "把旧件修到能装",
          "effects": [
            {
              "op": "ledger",
              "target": "grinderCount",
              "amount": 1
            },
            {
              "op": "progress",
              "target": "hero",
              "amount": 2
            }
          ]
        }
      ],
      "onOpen": [
        {
          "op": "ledger",
          "target": "spaghettiCount",
          "amount": 3
        }
      ],
      "kind": "print"
    },
    {
      "id": "burn_again",
      "phase": "mid",
      "squad": "hw",
      "title": "备用云台电机也有焦味",
      "body": "测试台紧急断电，温度贴纸已经变了色。",
      "choices": [
        {
          "label": "下单电机并测绕组",
          "effects": [
            {
              "op": "cash",
              "amount": -1299,
              "kind": "motor"
            },
            {
              "op": "eff",
              "target": "hw",
              "amount": 3
            }
          ]
        },
        {
          "label": "推迟一次带电联调",
          "effects": [
            {
              "op": "progress",
              "target": "hero",
              "amount": -5
            },
            {
              "op": "temp",
              "target": "hw",
              "amount": -4
            }
          ]
        }
      ],
      "onOpen": [
        {
          "op": "ledger",
          "target": "burned6020",
          "amount": 1
        }
      ],
      "sound": "spark6020"
    },
    {
      "id": "burn_trip",
      "phase": "sprint",
      "squad": "hw",
      "title": "检修台上的第三声脆响",
      "body": "高负载测下来电机外壳发烫，这颗 6020 也下班了。",
      "choices": [
        {
          "label": "采购新电机",
          "effects": [
            {
              "op": "cash",
              "amount": -1299,
              "kind": "motor"
            }
          ]
        },
        {
          "label": "启用返修件拉低功率",
          "effects": [
            {
              "op": "progress",
              "target": "hero",
              "amount": -3
            },
            {
              "op": "curse",
              "id": "scorch6020"
            }
          ]
        }
      ],
      "onOpen": [
        {
          "op": "ledger",
          "target": "burned6020",
          "amount": 1
        }
      ],
      "sound": "spark6020"
    },
    {
      "id": "budget_gap",
      "phase": "any",
      "squad": "ops",
      "title": "外发厂在催下一张单",
      "body": "有路线的专项已经见底，厂里问什么时候排下一批。",
      "choices": [
        {
          "label": "做一份社团展示换赞助",
          "effects": [
            {
              "op": "cash",
              "amount": 1200,
              "kind": "sponsor"
            },
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "ops",
              "amount": 5,
              "kind": "night"
            }
          ]
        },
        {
          "label": "拆掉库存试制件换料",
          "effects": [
            {
              "op": "progress",
              "target": "starved",
              "amount": 4
            },
            {
              "op": "temp",
              "target": "mech",
              "amount": 5
            }
          ]
        }
      ],
      "requires": "starved"
    },
    {
      "id": "hot_air",
      "phase": "any",
      "squad": "hw",
      "title": "热风台没关",
      "body": "组员拿着测温枪跑过来，焊台附近的温度还在升。",
      "choices": [
        {
          "label": "断电换班，今晚都回宿舍",
          "effects": [
            {
              "op": "temp",
              "target": "all",
              "amount": -10
            },
            {
              "op": "slow",
              "months": 0.08,
              "amount": -100,
              "label": "焊台降温",
              "breach": "school"
            }
          ]
        },
        {
          "label": "请人上门检查",
          "effects": [
            {
              "op": "cash",
              "amount": -390,
              "kind": "order"
            },
            {
              "op": "temp",
              "target": "hw",
              "amount": -12
            }
          ]
        }
      ],
      "requires": "hot"
    },
    {
      "id": "marshal",
      "phase": "sprint",
      "squad": "mech",
      "title": "检录框里擦出一道白痕",
      "body": "侧装甲伸出模板一点，检录老师让队伍先退到修车区。",
      "choices": [
        {
          "label": "角磨机削薄护板",
          "effects": [
            {
              "op": "ledger",
              "target": "grinderCount",
              "amount": 1
            },
            {
              "op": "progress",
              "target": "infantry",
              "amount": 3
            }
          ]
        },
        {
          "label": "回去换备用支架",
          "effects": [
            {
              "op": "cash",
              "amount": -480,
              "kind": "order"
            },
            {
              "op": "progress",
              "target": "infantry",
              "amount": 2
            }
          ]
        }
      ]
    },
    {
      "id": "camera",
      "phase": "sprint",
      "squad": "cv",
      "title": "场地图像整片过曝",
      "body": "白天顶光下，训练集里的红蓝灯条全成了白点。",
      "choices": [
        {
          "label": "借场再采一版数据",
          "effects": [
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "cv",
              "amount": 5,
              "kind": "night"
            },
            {
              "op": "progress",
              "target": "vision",
              "amount": 6
            }
          ]
        },
        {
          "label": "加滤光片和遮光罩",
          "effects": [
            {
              "op": "cash",
              "amount": -360,
              "kind": "part"
            },
            {
              "op": "progress",
              "target": "vision",
              "amount": 4
            }
          ]
        }
      ]
    },
    {
      "id": "packing",
      "phase": "sprint",
      "squad": "ops",
      "title": "航空箱只差一个角",
      "body": "车和备件都装进去了，但抽屉上锁会顶住天线。",
      "choices": [
        {
          "label": "买缓冲棉订制内衬",
          "effects": [
            {
              "op": "cash",
              "amount": -290,
              "kind": "order"
            },
            {
              "op": "temp",
              "target": "all",
              "amount": -4
            }
          ]
        },
        {
          "label": "队内拆箱重排",
          "effects": [
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "ops",
              "amount": 5,
              "kind": "night"
            },
            {
              "op": "eff",
              "target": "ops",
              "amount": 3
            }
          ]
        }
      ]
    },
    {
      "id": "canbus",
      "phase": "any",
      "squad": "ctrl",
      "title": "CAN 总线的最后一颗电阻",
      "body": "两只终端电阻都焊在一头，跑小圈没问题，急停就丢帧。",
      "choices": [
        {
          "label": "示波器量完再收线",
          "effects": [
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "ctrl",
              "amount": 5,
              "kind": "night"
            },
            {
              "op": "progress",
              "target": "supercap",
              "amount": 4
            }
          ]
        },
        {
          "label": "更换带终端的线束",
          "effects": [
            {
              "op": "cash",
              "amount": -210,
              "kind": "part"
            },
            {
              "op": "eff",
              "target": "ctrl",
              "amount": 3
            }
          ]
        }
      ]
    },
    {
      "id": "arena",
      "phase": "any",
      "squad": "ops",
      "title": "体育馆让出半块场地",
      "body": "排球队临时调课。今晚九点半前，半块平地都能借给测试组。",
      "choices": [
        {
          "label": "把整车拉出去联调",
          "effects": [
            {
              "op": "temp",
              "target": "all",
              "amount": 3
            },
            {
              "op": "progress",
              "target": "infantry",
              "amount": 3
            },
            {
              "op": "progress",
              "target": "vision",
              "amount": 2
            }
          ]
        },
        {
          "label": "拍一次车组交接给新人看",
          "effects": [
            {
              "op": "eff",
              "target": "all",
              "amount": 2
            }
          ]
        }
      ]
    },
    {
      "id": "supply",
      "phase": "sprint",
      "squad": "hw",
      "title": "全网 M3508 与 C620 断货",
      "body": "供应商只剩一套现货，正常交期排到下半月。",
      "choices": [
        {
          "label": "买现货赶联调",
          "effects": [
            {
              "op": "cash",
              "amount": -790,
              "kind": "part"
            },
            {
              "op": "progress",
              "target": "infantry",
              "amount": 4
            }
          ]
        },
        {
          "label": "等下批到货",
          "effects": [
            {
              "op": "progress",
              "target": "infantry",
              "amount": -3
            }
          ]
        }
      ]
    },
    {
      "id": "cnc_queue",
      "phase": "mid",
      "squad": "mech",
      "title": "加工厂把我们的单排到月底",
      "body": "师傅发来排期，工程车的装配日正好撞上大单。",
      "choices": [
        {
          "label": "付插队加急费",
          "effects": [
            {
              "op": "cash",
              "amount": -480,
              "kind": "order"
            },
            {
              "op": "progress",
              "target": "engineer",
              "amount": 5
            }
          ]
        },
        {
          "label": "借工位返修旧件",
          "effects": [
            {
              "op": "temp",
              "target": "mech",
              "amount": 5
            },
            {
              "op": "progress",
              "target": "engineer",
              "amount": 1
            }
          ]
        }
      ]
    },
    {
      "id": "air_only",
      "phase": "sprint",
      "squad": "ops",
      "title": "陆运停收，只剩航空件",
      "body": "赛前收车的截止时间比快递早了两天。",
      "choices": [
        {
          "label": "拆分装箱发航空件",
          "effects": [
            {
              "op": "cash",
              "amount": -380,
              "kind": "order"
            }
          ]
        },
        {
          "label": "重新排装配日",
          "effects": [
            {
              "op": "progress",
              "target": "hero",
              "amount": -3
            },
            {
              "op": "temp",
              "target": "ops",
              "amount": 3
            }
          ]
        }
      ]
    },
    {
      "id": "borrow_wheel",
      "phase": "early",
      "squad": "mech",
      "title": "友队还有一套周转轮",
      "body": "对面愿意先借，条件是区域赛前把备件还回来。",
      "choices": [
        {
          "label": "借到赛前再还",
          "effects": [
            {
              "op": "progress",
              "target": "infantry",
              "amount": 5
            }
          ],
          "unlocksEvent": {
            "id": "wheel_return",
            "earliest": 7.1
          }
        },
        {
          "label": "继续用旧轮",
          "effects": [
            {
              "op": "eff",
              "target": "mech",
              "amount": 1
            }
          ]
        }
      ]
    },
    {
      "id": "wheel_return",
      "phase": "chain",
      "squad": "mech",
      "title": "友队半夜催还借来的轮组",
      "body": "对面明早整车出库，仓库里那套轮子今晚必须还。",
      "choices": [
        {
          "label": "现买一套替上",
          "effects": [
            {
              "op": "cash",
              "amount": -510,
              "kind": "part"
            }
          ]
        },
        {
          "label": "拆下测试车的轮组",
          "effects": [
            {
              "op": "progress",
              "target": "infantry",
              "amount": -6
            }
          ]
        }
      ],
      "requiresFlag": "wheel_return"
    },
    {
      "id": "rookie_board",
      "phase": "mid",
      "squad": "hw",
      "title": "大一想独立负责主板",
      "body": "新人刚交完第一版图纸，问能不能独立跟一次打样。",
      "choices": [
        {
          "label": "让新人接手，组长跟评审",
          "effects": [
            {
              "op": "eff",
              "target": "hw",
              "amount": 2
            }
          ],
          "unlocksEvent": {
            "ids": [
              "board_burn",
              "board_green"
            ],
            "delay": 0.5
          }
        },
        {
          "label": "组长自己跟完",
          "effects": [
            {
              "op": "temp",
              "target": "hw",
              "amount": 3
            },
            {
              "op": "progress",
              "target": "supercap",
              "amount": 2
            }
          ]
        }
      ]
    },
    {
      "id": "board_burn",
      "phase": "chain",
      "squad": "hw",
      "title": "新生的电源板上电就断了",
      "body": "上次交给新人的板子没过台架复测，备份版也要重新排。",
      "choices": [
        {
          "label": "送回板厂返工",
          "effects": [
            {
              "op": "cash",
              "amount": -460,
              "kind": "board"
            }
          ]
        },
        {
          "label": "组长接手复盘",
          "effects": [
            {
              "op": "progress",
              "target": "supercap",
              "amount": -3
            },
            {
              "op": "eff",
              "target": "hw",
              "amount": 2
            }
          ]
        }
      ],
      "requiresFlag": "board_burn"
    },
    {
      "id": "board_green",
      "phase": "chain",
      "squad": "hw",
      "title": "新人独立画的板一次点亮",
      "body": "新人把首轮测试全部跑完，还留下了交接笔记。",
      "choices": [
        {
          "label": "新人负责后续验收",
          "effects": [
            {
              "op": "eff",
              "target": "hw",
              "amount": 5
            }
          ]
        },
        {
          "label": "先装到测试车",
          "effects": [
            {
              "op": "progress",
              "target": "supercap",
              "amount": 6
            }
          ]
        }
      ],
      "requiresFlag": "board_green"
    },
    {
      "id": "sponsor_cut",
      "phase": "chain",
      "squad": "ops",
      "title": "赞助商来验收宣传片",
      "body": "去年拿的赞助有验收条款，对方现在就要看成片。",
      "choices": [
        {
          "label": "退还部分赞助",
          "effects": [
            {
              "op": "cash",
              "amount": -650,
              "kind": "refund"
            }
          ]
        },
        {
          "label": "临时补拍一晚",
          "effects": [
            {
              "op": "eff",
              "target": "all",
              "amount": -3
            },
            {
              "op": "temp",
              "target": "ops",
              "amount": 5
            }
          ]
        }
      ],
      "requiresFlag": "sponsor_cut"
    },
    {
      "id": "offer",
      "phase": "any",
      "squad": "cv",
      "title": "组长拿到了实习 Offer",
      "body": "入职时间提前了两周，交接本才写了一半。",
      "choices": [
        {
          "label": "提供短期项目补助",
          "effects": [
            {
              "op": "cash",
              "amount": -450,
              "kind": "stipend"
            },
            {
              "op": "eff",
              "target": "cv",
              "amount": 3
            }
          ]
        },
        {
          "label": "提前交接给副组长",
          "effects": [
            {
              "op": "eff",
              "target": "cv",
              "amount": -3
            },
            {
              "op": "progress",
              "target": "vision",
              "amount": 2
            }
          ]
        }
      ]
    },
    {
      "id": "assembly_fight",
      "phase": "any",
      "squad": "mech",
      "title": "装配台上吵起来了",
      "body": "两个组都觉得对方改了接口。两位组长正等你开口。",
      "choices": [
        {
          "label": "拉双方一起复盘",
          "effects": [
            {
              "op": "temp",
              "target": "mech",
              "amount": -5
            },
            {
              "op": "temp",
              "target": "ctrl",
              "amount": -5
            }
          ]
        },
        {
          "label": "让机械先赶工",
          "effects": [
            {
              "op": "progress",
              "target": "infantry",
              "amount": 4
            },
            {
              "op": "eff",
              "target": "ctrl",
              "amount": -6
            }
          ]
        }
      ]
    },
    {
      "id": "cv_leave",
      "phase": "any",
      "squad": "cv",
      "title": "视觉组长分手后想请假",
      "body": "凌晨两点群里弹出一条消息，组长想把排班交出去一周。",
      "choices": [
        {
          "label": "留一周交接窗口",
          "effects": [
            {
              "op": "progress",
              "target": "vision",
              "amount": -2
            },
            {
              "op": "temp",
              "target": "cv",
              "amount": -7
            }
          ]
        },
        {
          "label": "让副组长顶班",
          "effects": [
            {
              "op": "temp",
              "target": "cv",
              "amount": 4
            },
            {
              "op": "eff",
              "target": "cv",
              "amount": -2
            }
          ]
        }
      ]
    },
    {
      "id": "lights_out",
      "phase": "winter",
      "squad": "ops",
      "title": "宿舍熄灯，人全挤在过道",
      "body": "三套工装只剩一张桌子，大家抱着电脑等空位。",
      "choices": [
        {
          "label": "错峰返工",
          "effects": [
            {
              "op": "temp",
              "target": "all",
              "amount": -3
            },
            {
              "op": "progress",
              "target": "sentry",
              "amount": -2
            }
          ]
        },
        {
          "label": "临时借教室",
          "effects": [
            {
              "op": "cash",
              "amount": -260,
              "kind": "stipend"
            },
            {
              "op": "eff",
              "target": "all",
              "amount": 2
            }
          ]
        }
      ]
    },
    {
      "id": "ore_test",
      "phase": "any",
      "squad": "mech",
      "title": "工程车场地只剩一小时",
      "body": "约好的测试场地临时缩短，车组还想再验证一轮。",
      "choices": [
        {
          "label": "集中测兑矿",
          "effects": [
            {
              "op": "progress",
              "target": "engineer",
              "amount": 4
            },
            {
              "op": "temp",
              "target": "mech",
              "amount": 3
            }
          ]
        },
        {
          "label": "留下台架记录",
          "effects": [
            {
              "op": "eff",
              "target": "mech",
              "amount": 2
            }
          ]
        }
      ]
    },
    {
      "id": "sentry_log",
      "phase": "sprint",
      "squad": "cv",
      "title": "哨兵把场地图认反了",
      "body": "模拟回放里哨兵走错了边，比赛前只剩一晚。",
      "choices": [
        {
          "label": "复盘定位记录",
          "effects": [
            {
              "op": "progress",
              "target": "sentry",
              "amount": 4
            },
            {
              "op": "temp",
              "target": "cv",
              "amount": 4
            }
          ]
        },
        {
          "label": "切回稳定版",
          "effects": [
            {
              "op": "progress",
              "target": "sentry",
              "amount": -2
            },
            {
              "op": "temp",
              "target": "cv",
              "amount": -3
            }
          ]
        }
      ]
    },
    {
      "id": "dart_window",
      "phase": "mid",
      "squad": "ctrl",
      "title": "飞镖展示窗口临时改期",
      "body": "场务把演示排到明早，今晚要决定带哪份测试材料。",
      "choices": [
        {
          "label": "补全模拟记录",
          "effects": [
            {
              "op": "progress",
              "target": "dart",
              "amount": 4
            },
            {
              "op": "temp",
              "target": "ctrl",
              "amount": 3
            }
          ]
        },
        {
          "label": "先保主力车排期",
          "effects": [
            {
              "op": "progress",
              "target": "hero",
              "amount": 2
            }
          ]
        }
      ]
    },
    {
      "id": "v3_feeder_triangle_jam",
      "phase": "mid",
      "squad": "mech",
      "title": "步兵连续测试卡住了",
      "body": "演示刚过半，机械组举起了暂停牌。",
      "choices": [
        {
          "label": "预约重测，更新验收记录",
          "effects": [
            {
              "op": "cash",
              "amount": -320,
              "kind": "print"
            },
            {
              "op": "pts",
              "target": "infantry",
              "amount": -4
            },
            {
              "op": "pts",
              "target": "hero",
              "amount": -4
            },
            {
              "op": "docScore",
              "amount": 4
            },
            {
              "op": "flag",
              "id": "double_brush_ok"
            }
          ],
          "voucherDiscount": {
            "kind": "filament",
            "waivePct": 1
          }
        },
        {
          "label": "现场凑合一轮",
          "effects": [
            {
              "op": "temp",
              "target": "mech",
              "amount": 5
            },
            {
              "op": "resolveRisk",
              "id": "glue"
            }
          ]
        },
        {
          "label": "减少演示项目",
          "effects": [
            {
              "op": "eff",
              "target": "mech",
              "amount": -4
            },
            {
              "op": "flag",
              "id": "feeder_derated"
            }
          ]
        }
      ],
      "immune": "double_brush_ok"
    },
    {
      "id": "v3_friction_overconstrain",
      "phase": "sprint",
      "squad": "mech",
      "title": "英雄实测成绩忽高忽低",
      "body": "两张验收单上的成绩差了一大截，明早谁来签字？",
      "choices": [
        {
          "label": "预约加工厂重做验收",
          "effects": [
            {
              "op": "cash",
              "amount": -680,
              "kind": "part"
            },
            {
              "op": "pts",
              "target": "hero",
              "amount": 9
            },
            {
              "op": "flag",
              "id": "friction_coaxial_ok"
            }
          ],
          "voucherDiscount": {
            "kind": "cnc",
            "waivePct": 0.85
          }
        },
        {
          "label": "机械组加班复测",
          "effects": [
            {
              "op": "temp",
              "target": "mech",
              "amount": 10
            },
            {
              "op": "eff",
              "target": "mech",
              "amount": -6
            },
            {
              "op": "pts",
              "target": "hero",
              "amount": 3
            }
          ]
        },
        {
          "label": "换回旧赛季备件",
          "effects": [
            {
              "op": "cash",
              "amount": -240,
              "kind": "part"
            },
            {
              "op": "pts",
              "target": "hero",
              "amount": -7
            }
          ]
        }
      ],
      "requiresRoute": "hero"
    },
    {
      "id": "v3_carbon_delaminate",
      "phase": "mid",
      "squad": "mech",
      "title": "碳板孔边分层",
      "body": "拧到最后一颗螺丝时，孔边裂了。架子得重新验收。",
      "choices": [
        {
          "label": "外发新支架，留下复查记录",
          "effects": [
            {
              "op": "cash",
              "amount": -520,
              "kind": "part"
            },
            {
              "op": "docScore",
              "amount": 3
            },
            {
              "op": "pts",
              "target": "infantry",
              "amount": 7
            }
          ],
          "voucherDiscount": {
            "kind": "cnc",
            "waivePct": 0.8
          }
        },
        {
          "label": "用临时补丁交车",
          "effects": [
            {
              "op": "curse",
              "id": "glue"
            },
            {
              "op": "pilotSync",
              "amount": -4
            }
          ]
        },
        {
          "label": "去旧件柜翻支架",
          "effects": [
            {
              "op": "cash",
              "amount": -180,
              "kind": "part"
            },
            {
              "op": "eff",
              "target": "mech",
              "amount": -3
            }
          ]
        }
      ]
    },
    {
      "id": "v3_slipring_twist",
      "phase": "sprint",
      "squad": "mech",
      "title": "滑环线束告急",
      "body": "旋转测试中途失联，操作手举手示意停机。",
      "choices": [
        {
          "label": "买替换件并重验",
          "effects": [
            {
              "op": "cash",
              "amount": -640,
              "kind": "part"
            },
            {
              "op": "temp",
              "target": "mech",
              "amount": 4
            },
            {
              "op": "flag",
              "id": "slipring_pro"
            }
          ]
        },
        {
          "label": "缩减演示动作",
          "effects": [
            {
              "op": "pts",
              "target": "infantry",
              "amount": -6
            },
            {
              "op": "temp",
              "target": "ctrl",
              "amount": 6
            }
          ]
        },
        {
          "label": "先登记隐患",
          "effects": [
            {
              "op": "curse",
              "id": "slipringRisk"
            },
            {
              "op": "flag",
              "id": "slipring_risk_active"
            }
          ]
        }
      ]
    },
    {
      "id": "v3_pla_friction",
      "phase": "mid",
      "squad": "mech",
      "title": "打印件耐久测试失败",
      "body": "样件在第三轮测试时变形，又轮到打印机加班了。",
      "choices": [
        {
          "label": "换材料重新送测",
          "effects": [
            {
              "op": "cash",
              "amount": -360,
              "kind": "print"
            },
            {
              "op": "pts",
              "target": "infantry",
              "amount": 8
            },
            {
              "op": "ledger",
              "target": "spaghettiCount",
              "amount": 1
            }
          ],
          "voucherDiscount": {
            "kind": "filament",
            "waivePct": 1
          }
        },
        {
          "label": "先换一套库房备件",
          "effects": [
            {
              "op": "cash",
              "amount": -120,
              "kind": "part"
            },
            {
              "op": "temp",
              "target": "mech",
              "amount": 4
            }
          ]
        }
      ]
    },
    {
      "id": "v3_balance_rigidity",
      "phase": "chain",
      "squad": "mech",
      "title": "没复核的底盘过坡弯了",
      "body": "当初省下的评审时间，现在得拿加工排期来还。",
      "choices": [
        {
          "label": "用加工券或现金返工",
          "effects": [
            {
              "op": "cash",
              "amount": -720,
              "kind": "part"
            },
            {
              "op": "docScore",
              "amount": 5
            },
            {
              "op": "clear",
              "id": "unverifiedCnc"
            }
          ],
          "voucherDiscount": {
            "kind": "cnc",
            "waivePct": 0.85
          }
        },
        {
          "label": "临时补强继续跑",
          "effects": [
            {
              "op": "ledger",
              "target": "grinderCount",
              "amount": 1
            },
            {
              "op": "curse",
              "id": "unverifiedCnc"
            },
            {
              "op": "pts",
              "target": "incident",
              "amount": -6
            }
          ]
        }
      ]
    },
    {
      "id": "v3_supercap_gnd_explode",
      "phase": "mid",
      "squad": "hw",
      "title": "超电板第一次联调冒烟",
      "body": "老焊拿出了返工单，问这次能不能留出复测时间。",
      "choices": [
        {
          "label": "重新打板，记录隔离测试",
          "effects": [
            {
              "op": "cash",
              "amount": -540,
              "kind": "board"
            },
            {
              "op": "docScore",
              "amount": 4
            },
            {
              "op": "flag",
              "id": "gnd_isolated"
            }
          ],
          "voucherDiscount": {
            "kind": "pcb",
            "waivePct": 0.85
          }
        },
        {
          "label": "临时修好就交车",
          "effects": [
            {
              "op": "cash",
              "amount": -160,
              "kind": "board"
            },
            {
              "op": "temp",
              "target": "hw",
              "amount": 10
            },
            {
              "op": "curse",
              "id": "gndNoise"
            }
          ]
        },
        {
          "label": "退回通用模块",
          "effects": [
            {
              "op": "pts",
              "target": "supercap",
              "amount": -14
            },
            {
              "op": "temp",
              "target": "hw",
              "amount": 4
            }
          ]
        }
      ],
      "immune": "gnd_isolated"
    },
    {
      "id": "v3_regen_mos_blow",
      "phase": "sprint",
      "squad": "hw",
      "title": "急刹后电源板下线",
      "body": "刚刚跑完急停测试，电源板就回不了消息。",
      "choices": [
        {
          "label": "换板做耐久验收",
          "effects": [
            {
              "op": "cash",
              "amount": -420,
              "kind": "board"
            },
            {
              "op": "pts",
              "target": "supercap",
              "amount": 7
            },
            {
              "op": "temp",
              "target": "ctrl",
              "amount": 4
            }
          ],
          "voucherDiscount": {
            "kind": "pcb",
            "waivePct": 1
          }
        },
        {
          "label": "改练保守驾驶",
          "effects": [
            {
              "op": "pilotSync",
              "amount": -6
            },
            {
              "op": "pts",
              "target": "infantry",
              "amount": -5
            }
          ]
        },
        {
          "label": "用旧板临时顶班",
          "effects": [
            {
              "op": "curse",
              "id": "gndNoise"
            },
            {
              "op": "temp",
              "target": "hw",
              "amount": 8
            }
          ]
        }
      ]
    },
    {
      "id": "v3_hotplug_24v_smoke",
      "phase": "any",
      "squad": "hw",
      "title": "热插拔后冒了白烟",
      "body": "台架旁安静了三秒，值日生开始找旧板。",
      "choices": [
        {
          "label": "买新板并补交检查单",
          "effects": [
            {
              "op": "cash",
              "amount": -780,
              "kind": "motor"
            },
            {
              "op": "ledger",
              "target": "burned6020",
              "amount": 1
            },
            {
              "op": "docScore",
              "amount": 3
            },
            {
              "op": "flag",
              "id": "repaired"
            }
          ],
          "voucherDiscount": {
            "kind": "pcb",
            "waivePct": 0.5
          }
        },
        {
          "label": "通宵抢修",
          "effects": [
            {
              "op": "cash",
              "amount": -220,
              "kind": "board"
            },
            {
              "op": "temp",
              "target": "hw",
              "amount": 12
            },
            {
              "op": "eff",
              "target": "hw",
              "amount": -5
            },
            {
              "op": "curse",
              "id": "scorch6020"
            },
            {
              "op": "flag",
              "id": "repaired"
            }
          ]
        },
        {
          "label": "拆老车备件",
          "effects": [
            {
              "op": "salvage",
              "amount": 1
            },
            {
              "op": "flag",
              "id": "repaired"
            }
          ],
          "requires": "legacyMotor"
        }
      ],
      "onOpen": [
        {
          "op": "flag",
          "id": "hotplug"
        }
      ]
    },
    {
      "id": "v3_can_120ohm_drop",
      "phase": "early",
      "squad": "ctrl",
      "title": "总线掉帧",
      "body": "刚上台架就丢了好几段日志，电控组申请复测。",
      "choices": [
        {
          "label": "重做线束验收",
          "effects": [
            {
              "op": "cash",
              "amount": -120,
              "kind": "part"
            },
            {
              "op": "eff",
              "target": "ctrl",
              "amount": 5
            },
            {
              "op": "docScore",
              "amount": 3
            },
            {
              "op": "flag",
              "id": "can_terminated_ok"
            }
          ]
        },
        {
          "label": "临时接好再说",
          "effects": [
            {
              "op": "curse",
              "id": "glue"
            },
            {
              "op": "temp",
              "target": "ctrl",
              "amount": 4
            }
          ]
        }
      ],
      "immune": "can_terminated_ok"
    },
    {
      "id": "v3_referee_uart_sticky",
      "phase": "mid",
      "squad": "ctrl",
      "title": "裁判串口粘包",
      "body": "裁判数据挤在一行里，这周的测试记录得重做。",
      "choices": [
        {
          "label": "留一周重写接收模块",
          "effects": [
            {
              "op": "slow",
              "target": "ctrl",
              "amount": -35,
              "months": 0.25,
              "label": "专项复核"
            },
            {
              "op": "docScore",
              "amount": 5
            },
            {
              "op": "flag",
              "id": "uart_dma_ok"
            }
          ]
        },
        {
          "label": "加班补录本轮数据",
          "effects": [
            {
              "op": "temp",
              "target": "ctrl",
              "amount": 8
            },
            {
              "op": "eff",
              "target": "ctrl",
              "amount": -5
            }
          ]
        }
      ],
      "immune": "uart_dma_ok"
    },
    {
      "id": "v3_ft232_server_fail",
      "phase": "sprint",
      "squad": "hw",
      "title": "裁判服务器连接失败",
      "body": "控制器亮灯了，演示电脑上却一条消息都没有。",
      "choices": [
        {
          "label": "换线并记录联检顺序",
          "effects": [
            {
              "op": "cash",
              "amount": -180,
              "kind": "part"
            },
            {
              "op": "docScore",
              "amount": 5
            },
            {
              "op": "pilotSync",
              "amount": 6
            },
            {
              "op": "flag",
              "id": "ft232_fixed"
            }
          ]
        },
        {
          "label": "恢复键鼠方案",
          "effects": [
            {
              "op": "pts",
              "target": "engineer",
              "amount": -9
            },
            {
              "op": "pilotSync",
              "amount": -5
            }
          ]
        }
      ],
      "immune": "ft232_fixed"
    },
    {
      "id": "v3_arena_strobe_whiteout",
      "phase": "sprint",
      "squad": "cv",
      "title": "场馆顶光把回放照白了",
      "body": "换进体育馆以后，昨天的演示录像只剩一片白。",
      "choices": [
        {
          "label": "借场馆重新跑验收",
          "effects": [
            {
              "op": "temp",
              "target": "cv",
              "amount": 10
            },
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "pts",
              "target": "vision",
              "amount": 10
            },
            {
              "op": "flag",
              "id": "low_exposure_ok"
            }
          ]
        },
        {
          "label": "采购适配件复验",
          "effects": [
            {
              "op": "cash",
              "amount": -450,
              "kind": "part"
            },
            {
              "op": "pts",
              "target": "vision",
              "amount": 8
            },
            {
              "op": "flag",
              "id": "low_exposure_ok"
            }
          ]
        },
        {
          "label": "用临时遮光罩",
          "effects": [
            {
              "op": "curse",
              "id": "glue"
            },
            {
              "op": "pilotSync",
              "amount": -4
            }
          ]
        }
      ],
      "immune": "low_exposure_ok"
    },
    {
      "id": "v3_vision_latency_100ms",
      "phase": "mid",
      "squad": "cv",
      "title": "视觉回放总慢半拍",
      "body": "日志时间戳总是晚过记分台，实车演示看着像在放重播。",
      "choices": [
        {
          "label": "给算法组一个排查窗口",
          "effects": [
            {
              "op": "temp",
              "target": "cv",
              "amount": 9
            },
            {
              "op": "eff",
              "target": "cv",
              "amount": 5
            },
            {
              "op": "docScore",
              "amount": 4
            },
            {
              "op": "flag",
              "id": "fps120_ok"
            }
          ]
        },
        {
          "label": "缩小本次展示规模",
          "effects": [
            {
              "op": "pts",
              "target": "vision",
              "amount": -5
            },
            {
              "op": "pilotSync",
              "amount": -3
            }
          ]
        }
      ],
      "immune": "fps120_ok"
    },
    {
      "id": "v3_handeye_near_ok_far_miss",
      "phase": "sprint",
      "squad": "cv",
      "title": "手眼标定复测失分",
      "body": "场地换了，近端和远端的验收表对不上。",
      "choices": [
        {
          "label": "协调场地重新标定验收",
          "effects": [
            {
              "op": "cash",
              "amount": -150,
              "kind": "normal"
            },
            {
              "op": "temp",
              "target": "cv",
              "amount": 6
            },
            {
              "op": "pts",
              "target": "vision",
              "amount": 9
            },
            {
              "op": "flag",
              "id": "ekf_calibrated"
            }
          ]
        },
        {
          "label": "操作手先记住偏差",
          "effects": [
            {
              "op": "curse",
              "id": "handEyeErr"
            },
            {
              "op": "pilotSync",
              "amount": 4
            }
          ]
        }
      ],
      "immune": "ekf_calibrated"
    },
    {
      "id": "v3_rune_sine_diverge",
      "phase": "sprint",
      "squad": "cv",
      "title": "能量机关展示丢帧",
      "body": "回放在同一段动作里跳帧，评审老师要求再来一遍。",
      "choices": [
        {
          "label": "补录数据，重新验收",
          "effects": [
            {
              "op": "temp",
              "target": "cv",
              "amount": 8
            },
            {
              "op": "pts",
              "target": "vision",
              "amount": 10
            },
            {
              "op": "docScore",
              "amount": 3
            }
          ]
        },
        {
          "label": "保留基础展示项目",
          "effects": [
            {
              "op": "pts",
              "target": "vision",
              "amount": -6
            }
          ]
        }
      ]
    },
    {
      "id": "v3_jetson_thermal_throttle",
      "phase": "mid",
      "squad": "cv",
      "title": "哨兵计算机热降频",
      "body": "连续演示第三轮，哨兵在场地中央停住了。",
      "choices": [
        {
          "label": "加购散热套件",
          "effects": [
            {
              "op": "cash",
              "amount": -380,
              "kind": "part"
            },
            {
              "op": "pts",
              "target": "sentry",
              "amount": 11
            },
            {
              "op": "temp",
              "target": "cv",
              "amount": -6
            }
          ]
        },
        {
          "label": "缩小任务规模",
          "effects": [
            {
              "op": "pts",
              "target": "sentry",
              "amount": -8
            },
            {
              "op": "eff",
              "target": "cv",
              "amount": 3
            }
          ]
        }
      ]
    },
    {
      "id": "v3_recruit_boot_camp",
      "phase": "early",
      "squad": "ops",
      "title": "新生实操考核",
      "body": "招新一个月了，是时候让新人独立认领一次台架任务了。",
      "choices": [
        {
          "label": "按实操作业分流",
          "effects": [
            {
              "op": "quit",
              "amount": 3
            },
            {
              "op": "eff",
              "target": "all",
              "amount": 6
            },
            {
              "op": "docScore",
              "amount": 5
            },
            {
              "op": "risk",
              "target": "all",
              "amount": -8
            }
          ]
        },
        {
          "label": "留下大家接着轮训",
          "effects": [
            {
              "op": "eff",
              "target": "all",
              "amount": -4
            },
            {
              "op": "temp",
              "target": "all",
              "amount": 6
            }
          ]
        }
      ]
    },
    {
      "id": "v3_feishu_weekly_review",
      "phase": "mid",
      "squad": "ops",
      "title": "周会到底聊什么",
      "body": "汇报念了两个小时，机械和电控还是在等对方交接口。",
      "choices": [
        {
          "label": "只讨论卡点和负责人",
          "effects": [
            {
              "op": "temp",
              "target": "ops",
              "amount": 4
            },
            {
              "op": "docScore",
              "amount": 10
            },
            {
              "op": "eff",
              "target": "all",
              "amount": 4
            }
          ]
        },
        {
          "label": "散会吃饭，明天再说",
          "effects": [
            {
              "op": "temp",
              "target": "all",
              "amount": -5
            },
            {
              "op": "docScore",
              "amount": -6
            },
            {
              "op": "eff",
              "target": "all",
              "amount": -3
            }
          ]
        }
      ]
    },
    {
      "id": "v3_sponsor_voucher_deal",
      "phase": "early",
      "squad": "ops",
      "title": "加工厂想赞助工时",
      "body": "老板问，车壳上留得出贴纸的位置吗？",
      "choices": [
        {
          "label": "带样车去谈加工和耗材",
          "effects": [
            {
              "op": "cash",
              "amount": -150,
              "kind": "normal"
            },
            {
              "op": "voucher",
              "target": "cnc",
              "amount": 2
            },
            {
              "op": "voucher",
              "target": "filament",
              "amount": 1
            },
            {
              "op": "docScore",
              "amount": 4
            }
          ]
        },
        {
          "label": "优先争取打板券",
          "effects": [
            {
              "op": "voucher",
              "target": "pcb",
              "amount": 2
            },
            {
              "op": "voucher",
              "target": "cnc",
              "amount": 1
            },
            {
              "op": "temp",
              "target": "ops",
              "amount": 4
            }
          ]
        },
        {
          "label": "让运营组先忙校内活动",
          "effects": [
            {
              "op": "eff",
              "target": "ops",
              "amount": -2
            }
          ]
        }
      ],
      "extraPhase": "mid"
    },
    {
      "id": "v3_last_day_code_curse",
      "phase": "sprint",
      "squad": "ctrl",
      "title": "最后一晚的新版本",
      "body": "小周发来一条消息：刚跑通的新版本，要不要现在换？",
      "choices": [
        {
          "label": "锁定稳定版",
          "effects": [
            {
              "op": "pilotSync",
              "amount": 8
            },
            {
              "op": "docScore",
              "amount": 4
            }
          ]
        },
        {
          "label": "押一次新版本",
          "effects": [
            {
              "op": "gamble",
              "id": "lastDayCode"
            }
          ]
        }
      ]
    },
    {
      "id": "v3_senior_handover_gap",
      "phase": "mid",
      "squad": "hw",
      "title": "老焊下周就去实习",
      "body": "师兄走之前，原理图和 BOM 的交接只剩半周。",
      "choices": [
        {
          "label": "安排录屏和现场交接",
          "effects": [
            {
              "op": "slow",
              "target": "hw",
              "amount": -30,
              "months": 0.25,
              "label": "专项复核"
            },
            {
              "op": "docScore",
              "amount": 16
            },
            {
              "op": "heads",
              "target": "hw",
              "amount": -1
            }
          ]
        },
        {
          "label": "让他先把板子焊完",
          "effects": [
            {
              "op": "pts",
              "target": "supercap",
              "amount": 8
            },
            {
              "op": "heads",
              "target": "hw",
              "amount": -1
            },
            {
              "op": "docScore",
              "amount": -12
            },
            {
              "op": "curse",
              "id": "noDocLegacy"
            }
          ]
        }
      ]
    },
    {
      "id": "v3_season_plan_submit",
      "phase": "fixed",
      "squad": "ops",
      "title": "十月赛季规划书",
      "body": "学院等着看你们这学年要把哪台车送进赛场。",
      "choices": [
        {
          "label": "核对排期与风险预案",
          "effects": [
            {
              "op": "temp",
              "target": "all",
              "amount": 4
            },
            {
              "op": "docScore",
              "amount": 12
            },
            {
              "op": "bonus",
              "id": "plan"
            }
          ]
        },
        {
          "label": "沿用去年模板",
          "effects": [
            {
              "op": "docScore",
              "amount": -5
            }
          ]
        }
      ]
    },
    {
      "id": "v3_full_form_video_crunch",
      "phase": "fixed",
      "squad": "mech",
      "title": "完整形态视频倒计时 48 小时",
      "body": "借来的场地只剩今晚，队长得决定最后一条拍什么。",
      "choices": [
        {
          "label": "保两台主力一镜到底",
          "effects": [
            {
              "op": "temp",
              "target": "all",
              "amount": 8
            },
            {
              "op": "ledger",
              "target": "allNighters",
              "amount": 1
            },
            {
              "op": "pts",
              "target": "closest",
              "amount": 10
            },
            {
              "op": "pilotSync",
              "amount": 4
            }
          ]
        },
        {
          "label": "加急物流抢齐备件",
          "effects": [
            {
              "op": "cash",
              "amount": -480,
              "kind": "order"
            },
            {
              "op": "pts",
              "target": "focus",
              "amount": 12
            },
            {
              "op": "temp",
              "target": "all",
              "amount": 3
            }
          ],
          "voucherDiscount": {
            "kind": "cnc,filament",
            "waivePct": 1
          }
        },
        {
          "label": "拼接现有静态素材",
          "effects": [
            {
              "op": "inspectMod",
              "amount": -6
            },
            {
              "op": "docScore",
              "amount": -6
            }
          ]
        }
      ]
    },
    {
      "id": "midterm_review",
      "phase": "fixed",
      "squad": "ops",
      "title": "中期技术评审",
      "body": "评审组来查看可运行样车，请提交本期进度。",
      "choices": [
        {
          "label": "提交两车测试记录",
          "effects": [
            {
              "op": "bonus",
              "id": "review"
            }
          ]
        }
      ]
    },
    {
      "id": "captain_burnout",
      "phase": "fixed",
      "squad": "ops",
      "title": "队长累倒在周会上",
      "body": "连续两个月亲自救火，队长的手机终于落在了实验室。",
      "choices": [
        {
          "label": "副队接手，安排轮休",
          "effects": [
            {
              "op": "temp",
              "target": "all",
              "amount": -8
            },
            {
              "op": "slow",
              "target": "ops",
              "amount": -30,
              "months": 0.25,
              "label": "专项复核"
            },
            {
              "op": "docScore",
              "amount": -4
            }
          ]
        },
        {
          "label": "请骨干顶岗救急",
          "effects": [
            {
              "op": "quit",
              "amount": 1
            },
            {
              "op": "eff",
              "target": "all",
              "amount": -4
            }
          ]
        }
      ]
    },
    {
      "id": "cad_infantry",
      "phase": "gate",
      "squad": "mech",
      "title": "步兵 · 首次方案评审",
      "body": "路线突破 40 分，组员等你签加工单。",
      "choices": [
        {
          "label": "先做 CAD、仿真和 BOM 核对，文档 +6",
          "effects": []
        },
        {
          "label": "跳过复核，抢 16 分进度",
          "effects": []
        }
      ],
      "gate": "cad",
      "route": "infantry"
    },
    {
      "id": "generation_infantry",
      "phase": "gate",
      "squad": "ops",
      "title": "步兵 · 二代车定型",
      "body": "突破 110 分后，一代车可以继续参赛，也可以申请新一代样车。",
      "choices": [
        {
          "label": "使用加工券或拨款迭代二代",
          "effects": []
        },
        {
          "label": "保留一代车，留足周转资金",
          "effects": []
        }
      ],
      "gate": "generation",
      "route": "infantry"
    },
    {
      "id": "cad_hero",
      "phase": "gate",
      "squad": "mech",
      "title": "英雄 · 首次方案评审",
      "body": "路线突破 40 分，组员等你签加工单。",
      "choices": [
        {
          "label": "先做 CAD、仿真和 BOM 核对，文档 +6",
          "effects": []
        },
        {
          "label": "跳过复核，抢 16 分进度",
          "effects": []
        }
      ],
      "gate": "cad",
      "route": "hero"
    },
    {
      "id": "generation_hero",
      "phase": "gate",
      "squad": "ops",
      "title": "英雄 · 二代车定型",
      "body": "突破 110 分后，一代车可以继续参赛，也可以申请新一代样车。",
      "choices": [
        {
          "label": "使用加工券或拨款迭代二代",
          "effects": []
        },
        {
          "label": "保留一代车，留足周转资金",
          "effects": []
        }
      ],
      "gate": "generation",
      "route": "hero"
    },
    {
      "id": "cad_engineer",
      "phase": "gate",
      "squad": "mech",
      "title": "工程 · 首次方案评审",
      "body": "路线突破 40 分，组员等你签加工单。",
      "choices": [
        {
          "label": "先做 CAD、仿真和 BOM 核对，文档 +6",
          "effects": []
        },
        {
          "label": "跳过复核，抢 16 分进度",
          "effects": []
        }
      ],
      "gate": "cad",
      "route": "engineer"
    },
    {
      "id": "generation_engineer",
      "phase": "gate",
      "squad": "ops",
      "title": "工程 · 二代车定型",
      "body": "突破 110 分后，一代车可以继续参赛，也可以申请新一代样车。",
      "choices": [
        {
          "label": "使用加工券或拨款迭代二代",
          "effects": []
        },
        {
          "label": "保留一代车，留足周转资金",
          "effects": []
        }
      ],
      "gate": "generation",
      "route": "engineer"
    },
    {
      "id": "cad_sentry",
      "phase": "gate",
      "squad": "mech",
      "title": "哨兵 · 首次方案评审",
      "body": "路线突破 40 分，组员等你签加工单。",
      "choices": [
        {
          "label": "先做 CAD、仿真和 BOM 核对，文档 +6",
          "effects": []
        },
        {
          "label": "跳过复核，抢 16 分进度",
          "effects": []
        }
      ],
      "gate": "cad",
      "route": "sentry"
    },
    {
      "id": "generation_sentry",
      "phase": "gate",
      "squad": "ops",
      "title": "哨兵 · 二代车定型",
      "body": "突破 110 分后，一代车可以继续参赛，也可以申请新一代样车。",
      "choices": [
        {
          "label": "使用加工券或拨款迭代二代",
          "effects": []
        },
        {
          "label": "保留一代车，留足周转资金",
          "effects": []
        }
      ],
      "gate": "generation",
      "route": "sentry"
    },
    {
      "id": "generation_vision",
      "phase": "gate",
      "squad": "ops",
      "title": "视觉 · 二代车定型",
      "body": "突破 110 分后，一代车可以继续参赛，也可以申请新一代样车。",
      "choices": [
        {
          "label": "使用加工券或拨款迭代二代",
          "effects": []
        },
        {
          "label": "保留一代车，留足周转资金",
          "effects": []
        }
      ],
      "gate": "generation",
      "route": "vision"
    },
    {
      "id": "generation_supercap",
      "phase": "gate",
      "squad": "ops",
      "title": "超电 · 二代车定型",
      "body": "突破 110 分后，一代车可以继续参赛，也可以申请新一代样车。",
      "choices": [
        {
          "label": "使用加工券或拨款迭代二代",
          "effects": []
        },
        {
          "label": "保留一代车，留足周转资金",
          "effects": []
        }
      ],
      "gate": "generation",
      "route": "supercap"
    },
    {
      "id": "generation_dart",
      "phase": "gate",
      "squad": "ops",
      "title": "飞镖 · 二代车定型",
      "body": "突破 110 分后，一代车可以继续参赛，也可以申请新一代样车。",
      "choices": [
        {
          "label": "使用加工券或拨款迭代二代",
          "effects": []
        },
        {
          "label": "保留一代车，留足周转资金",
          "effects": []
        }
      ],
      "gate": "generation",
      "route": "dart"
    }
  ],
  "facilities": [
    {
      "id": "coffee",
      "name": "全自动咖啡机",
      "price": 650,
      "desc": "全组每月降温 1°C，主攻升温减少 25%",
      "slot": [
        114,
        151
      ]
    },
    {
      "id": "cot",
      "name": "折叠行军床",
      "price": 850,
      "desc": "通宵升温减半，每月恢复效率与学业状态",
      "slot": [
        268,
        159
      ]
    },
    {
      "id": "blanket",
      "name": "灭火毯与沙桶",
      "price": 1000,
      "desc": "硬件事故损失减半，可免一次封条，检录有安全加分",
      "slot": [
        197,
        78
      ]
    },
    {
      "id": "scope",
      "name": "二手泰克示波器",
      "price": 1400,
      "desc": "视觉、超电、飞镖提速 20%，每场抵消一张轻度故障",
      "slot": [
        55,
        51
      ]
    },
    {
      "id": "printer2",
      "name": "备用高速 3D 打印机",
      "price": 1600,
      "desc": "步兵、英雄、工程提速 22%，炒面事件权重降至四分之一",
      "slot": [
        166,
        49
      ]
    }
  ],
  "match_pool": {
    "stages": {
      "qualification": {
        "name": "完整形态考核",
        "arena": "实验室 · 完整形态录像",
        "clock": "春季技术评审",
        "opponent": "评审组",
        "results": [
          {
            "min": 48,
            "id": "qualified",
            "title": "完整形态考核通过",
            "sub": "录像通过审核，回实验室准备区域赛。",
            "passed": true
          },
          {
            "min": 0,
            "id": "fail_qual",
            "title": "完整形态考核未通过",
            "sub": "样车展示未通过，本届赛季封车。",
            "end": true
          }
        ]
      },
      "regional": {
        "name": "区域赛 · 南部赛区",
        "arena": "南部赛区 B 馆主场地",
        "clock": "区域赛 · 赛场回放",
        "opponent": "风暴战队",
        "results": [
          {
            "min": 78,
            "id": "direct",
            "title": "区域赛直通全国赛",
            "sub": "已拿到深圳春茧入场券，回实验室备战。",
            "passed": true
          },
          {
            "min": 60,
            "id": "revival_slot",
            "title": "进入复活赛",
            "sub": "还有一次机会，回实验室准备两台主力车。",
            "passed": true
          },
          {
            "min": 0,
            "id": "fail_regional",
            "title": "止步区域赛",
            "sub": "本届区域赛止步，回实验室整理交接。",
            "end": true
          }
        ]
      },
      "revival": {
        "name": "全国复活赛",
        "arena": "复活赛技术检阅区",
        "clock": "复活赛 · 赛场回放",
        "opponent": "雁阵战队",
        "results": [
          {
            "min": 72,
            "id": "revived",
            "title": "复活赛突围",
            "sub": "队伍拿到春茧入场券，回实验室备战全国赛。",
            "passed": true
          },
          {
            "min": 0,
            "id": "fail_revival",
            "title": "止步复活赛",
            "sub": "抢修后的样车没能取得出线席位。",
            "end": true
          }
        ]
      },
      "national": {
        "name": "深圳春茧全国总决赛",
        "arena": "深圳春茧 · 主赛场",
        "clock": "全国赛 · 赛场回放",
        "opponent": "南海雷霆",
        "results": [
          {
            "min": 90,
            "id": "champ",
            "title": "全国总冠军",
            "sub": "领奖台上，队长举起了本届冠军奖杯。",
            "passed": true,
            "end": true
          },
          {
            "min": 83,
            "id": "top4",
            "title": "全国四强",
            "sub": "春茧四强席位上，留下了这一届队员的名字。",
            "passed": true,
            "end": true
          },
          {
            "min": 75,
            "id": "top8",
            "title": "全国八强",
            "sub": "从实验室一路打到深圳春茧八强。",
            "passed": true,
            "end": true
          },
          {
            "min": 0,
            "id": "top16",
            "title": "全国十六强",
            "sub": "队旗第一次挂在了今年春茧的主赛场。",
            "passed": true,
            "end": true
          }
        ]
      }
    },
    "moments": [
      {
        "id": "hero_shot",
        "kind": "highlight",
        "tag": "高光时刻",
        "title": "英雄极限吊射破前哨",
        "desc": "英雄压住坡面，从掩体后把 42mm 弹丸送到了前哨顶部。",
        "condition": {
          "key": "hero",
          "min": 75
        }
      },
      {
        "id": "chassis_dodge",
        "kind": "highlight",
        "tag": "底盘高光",
        "title": "小陀螺横穿中路",
        "desc": "机械组调顺了舵轮零位，步兵绕开障碍后还能贴着掩体急停。",
        "condition": {
          "key": "infantry",
          "min": 72
        }
      },
      {
        "id": "vision_lead",
        "kind": "highlight",
        "tag": "视觉高光",
        "title": "提前量正好落在灯条中心",
        "desc": "云台跟住移动装甲板，操作手松开鼠标后照样命中了两次。",
        "condition": {
          "key": "vision",
          "min": 75
        }
      },
      {
        "id": "cap_sprint",
        "kind": "highlight",
        "tag": "电控高光",
        "title": "过坡最后一脚电正好够用",
        "desc": "电容放电波形稳稳贴着限值，底盘爬坡时裁判系统一直亮着绿灯。",
        "condition": {
          "key": "supercap",
          "min": 70
        }
      },
      {
        "id": "clean_inspect",
        "kind": "highlight",
        "tag": "检录记录",
        "title": "裁判一次签字放行",
        "desc": "队长递上完整的检录表，收车时连外壳上的胶布都没动。",
        "condition": {
          "key": "inspect",
          "min": 12
        }
      },
      {
        "id": "rulebook",
        "kind": "highlight",
        "tag": "赛前记录",
        "title": "规则题库终于派上用场",
        "desc": "运营把对应条款和日志摆到同一页，评审当场点头。",
        "condition": {
          "key": "discount",
          "min": 1
        }
      },
      {
        "id": "scope_trace",
        "kind": "highlight",
        "tag": "硬件记录",
        "title": "示波器留下了关键波形",
        "desc": "电控把调试时的波形和现场日志逐帧对上，答复了评委的追问。",
        "condition": {
          "key": "scope",
          "min": 1
        }
      },
      {
        "id": "video",
        "kind": "highlight",
        "tag": "队内留档",
        "title": "操作手第一视角存下来了",
        "desc": "操作手把本场回放交给组长。下次联调终于有画面可以逐帧对照。"
      },
      {
        "id": "pit",
        "kind": "highlight",
        "tag": "场边纪实",
        "title": "最后一张检查单传到了车手手上",
        "desc": "发车前五组各签了一次字，工具和备件按次序装回机箱。"
      },
      {
        "id": "radio",
        "kind": "highlight",
        "tag": "场边纪实",
        "title": "队长把关键时间点念给了操作手",
        "desc": "频道里的组长依次报到，运营把出场顺序和裁判手势记进赛后复盘。"
      },
      {
        "id": "vision_glare",
        "kind": "blunder",
        "tag": "裁判判罚",
        "title": "自瞄锁住裁判反光条",
        "desc": "场边一条反光带划过画面，云台瞬间转错方向。视觉组在回放里圈出了误检框。",
        "condition": {
          "key": "vision",
          "below": 68
        }
      },
      {
        "id": "sentry_drift",
        "kind": "blunder",
        "tag": "故障事故",
        "title": "哨兵在家门口逛街",
        "desc": "供电波动让导航重新初始化，哨兵错过了第一段进攻窗口。",
        "condition": {
          "key": "supercap",
          "below": 65
        }
      },
      {
        "id": "grinder",
        "kind": "blunder",
        "tag": "检录记录",
        "title": "检录口凌晨上角磨机",
        "desc": "机械组拿出磨过的铝板，评委指了指刀痕，要求复查防护间隙。",
        "condition": {
          "key": "grinder",
          "min": 1
        }
      },
      {
        "id": "glue_shock",
        "kind": "blunder",
        "tag": "故障事故",
        "title": "热熔胶接线颠过接缝就松了",
        "desc": "底盘一抖，云台反馈断了一拍。工程师从线束里摸出成块的热熔胶。",
        "condition": {
          "key": "curses",
          "min": 3
        }
      },
      {
        "id": "hot_cv",
        "kind": "blunder",
        "tag": "故障事故",
        "title": "视觉组的热保护先到了",
        "desc": "镜头曝光来不及重设，操作手接管了最后一段瞄准。",
        "condition": {
          "key": "cvTemp",
          "min": 85
        }
      },
      {
        "id": "weak_hero",
        "kind": "blunder",
        "tag": "火力复盘",
        "title": "英雄第二发偏出了靶面",
        "desc": "射表只校了近端距离，换到远端之后弹道明显偏低。",
        "condition": {
          "key": "hero",
          "below": 50
        }
      },
      {
        "id": "yellow_card",
        "kind": "blunder",
        "tag": "检录判罚",
        "title": "带着黄牌开局",
        "desc": "检录记录随车带到了赛场，裁判要求本队接受追加合规复查。",
        "condition": {
          "key": "inspectionPenalty",
          "min": 1
        }
      },
      {
        "id": "feeder_ok",
        "kind": "highlight",
        "tag": "高光",
        "title": "四分钟演示一次跑完",
        "desc": "机械组举起通过验收的工单。",
        "condition": {
          "key": "double_brush_ok",
          "min": 1
        }
      },
      {
        "id": "second_gen",
        "kind": "highlight",
        "tag": "高光",
        "title": "一代探坑，二代夺旗",
        "desc": "二代样车扛住了连续回合。",
        "condition": {
          "key": "gen2",
          "min": 1
        }
      },
      {
        "id": "pilot_show",
        "kind": "highlight",
        "tag": "高光",
        "title": "封车后的操作手秀场",
        "desc": "队里把最后一段工期换成了实车训练。",
        "condition": {
          "key": "trained",
          "min": 1
        }
      },
      {
        "id": "revival_pair",
        "kind": "highlight",
        "tag": "高光",
        "title": "复活赛两车接力",
        "desc": "缩编后的两台车配合紧凑。",
        "condition": {
          "key": "pair",
          "min": 1
        }
      },
      {
        "id": "feeder_jam",
        "kind": "blunder",
        "tag": "现场",
        "title": "演示中途卡住了",
        "desc": "队员对着倒计时干瞪眼。",
        "condition": {
          "key": "jam",
          "min": 1
        }
      },
      {
        "id": "handeye",
        "kind": "blunder",
        "tag": "现场",
        "title": "近端全过，远端全偏",
        "desc": "场馆复测记录里留着一项空白。",
        "condition": {
          "key": "handEyeErr",
          "min": 1
        }
      },
      {
        "id": "pass_torn",
        "kind": "blunder",
        "tag": "现场",
        "title": "撕下 PASS 卡跑回修车区",
        "desc": "候场区的意外占用了热身时间。",
        "condition": {
          "key": "torn",
          "min": 1
        }
      },
      {
        "id": "power_card",
        "kind": "blunder",
        "tag": "现场",
        "title": "BO3 功率判罚断电",
        "desc": "记分台亮出了功率警告。",
        "condition": {
          "key": "trip",
          "min": 1
        }
      },
      {
        "id": "last_day",
        "kind": "blunder",
        "tag": "现场",
        "title": "最后一天的新代码原地自旋",
        "desc": "操作手喊了暂停，大家想起了那个深夜提交。",
        "condition": {
          "key": "lastDay",
          "min": 1
        }
      },
      {
        "id": "smoke",
        "kind": "blunder",
        "tag": "现场",
        "title": "检录口一缕白烟",
        "desc": "硬件组拎起备件箱跑来。",
        "condition": {
          "key": "hotplug",
          "min": 1
        }
      }
    ],
    "judges": [
      {
        "name": "裁判长",
        "role": "规则合规监督",
        "weights": {
          "rule": 0.7,
          "mech": 0.3
        },
        "quotes": {
          "high": [
            "从检录单到裁判日志，都经得起再查一遍。",
            "这份合规记录，下一届可以拿来当范本。"
          ],
          "mid": [
            "基本项过线，接线和防护最好再复查一遍。"
          ],
          "low": [
            "先把裁判日志逐项对上，再谈场上表现。"
          ]
        },
        "specific": [
          {
            "moment": "yellow_card",
            "band": "low",
            "text": "检录的黄牌一直记在案上，下届先把车送来早检。"
          },
          {
            "moment": "power_card",
            "band": "low",
            "text": "记分台已经记下了功率告警，把场上日志和整备记录对起来。"
          }
        ]
      },
      {
        "name": "激情解说",
        "role": "主舞台演播席",
        "weights": {
          "fire": 0.6,
          "chassis": 0.4
        },
        "quotes": {
          "high": [
            "看到没有！火力窗口一开，底盘刚好跟上。"
          ],
          "mid": [
            "有火力也有位置，就差把两个时间点对上。"
          ],
          "low": [
            "屏幕上的射击窗口过去了，车还在找位置。"
          ]
        },
        "specific": [
          {
            "moment": "hero_shot",
            "band": "high",
            "text": "我站起来了！那一发吊射，进攻窗口只剩一眨眼。"
          },
          {
            "moment": "handeye",
            "band": "mid",
            "text": "近端测得漂亮，远端那张验收单呢？"
          }
        ]
      },
      {
        "name": "毒舌友队老登",
        "role": "隔壁理工退役队长",
        "weights": {
          "chassis": 0.5,
          "cv": 0.5
        },
        "quotes": {
          "high": [
            "底盘和视觉都敢放手跑，我当年可没这个胆。"
          ],
          "mid": [
            "看回放时把误检框画出来，这问题我当年也吃过。"
          ],
          "low": [
            "小陀螺和自瞄还各忙各的，回实验室先共用一条时间轴。"
          ]
        },
        "specific": [
          {
            "moment": "vision_glare",
            "band": "mid",
            "text": "那条反光带我都替你记住了，下届先拿它做回归。"
          }
        ]
      },
      {
        "name": "官方技术评审",
        "role": "研发与工程评审",
        "weights": {
          "ctrl": 0.6,
          "mech": 0.4
        },
        "quotes": {
          "high": [
            "负载变化的几个瞬间都稳住了，技术记录也完整。"
          ],
          "mid": [
            "机构能工作，供电和线束的裕量还值得再看。"
          ],
          "low": [
            "下一轮联调先把机械卡顿和电流尖峰放到一张图上。"
          ]
        },
        "specific": [
          {
            "moment": "glue_shock",
            "band": "low",
            "text": "录像和断电时间对上了。胶能固定导线，承担不了连接器的工作。"
          }
        ]
      }
    ],
    "danmaku": [
      {
        "text": "开了开了，先看底盘",
        "cls": "cyan"
      },
      {
        "text": "老登在实验室看转播",
        "cls": ""
      },
      {
        "text": "把裁判日志备份一下！",
        "cls": ""
      },
      {
        "text": "导播切到操作手了",
        "cls": "cyan"
      },
      {
        "text": "最后一轮，稳住",
        "cls": ""
      },
      {
        "text": "技术组也在等分数",
        "cls": ""
      },
      {
        "text": "这发吊射太准了！",
        "cls": "gold",
        "moment": "hero_shot"
      },
      {
        "text": "谁把反光条贴在这儿了",
        "cls": "",
        "moment": "vision_glare"
      },
      {
        "text": "哨兵又在自家门口转圈",
        "cls": "",
        "moment": "sentry_drift"
      },
      {
        "text": "波形都截图了，讲究",
        "cls": "cyan",
        "moment": "scope_trace"
      },
      {
        "moment": "feeder_ok",
        "text": "四分钟演示一次跑完！",
        "cls": "cyan"
      },
      {
        "moment": "second_gen",
        "text": "一代探坑，二代夺旗！",
        "cls": "cyan"
      },
      {
        "moment": "pilot_show",
        "text": "封车后的操作手秀场！",
        "cls": "cyan"
      },
      {
        "moment": "revival_pair",
        "text": "复活赛两车接力！",
        "cls": "cyan"
      },
      {
        "moment": "feeder_jam",
        "text": "演示中途卡住了！",
        "cls": "gold"
      },
      {
        "moment": "handeye",
        "text": "近端全过，远端全偏！",
        "cls": "gold"
      },
      {
        "moment": "pass_torn",
        "text": "撕下 PASS 卡跑回修车区！",
        "cls": "gold"
      },
      {
        "moment": "power_card",
        "text": "BO3 功率判罚断电！",
        "cls": "gold"
      },
      {
        "moment": "last_day",
        "text": "最后一天的新代码原地自旋！",
        "cls": "gold"
      },
      {
        "moment": "smoke",
        "text": "检录口一缕白烟！",
        "cls": "gold"
      }
    ]
  },
  "origins": [
    {
      "id": "startup",
      "name": "草台初创队",
      "tag": "预算紧 氛围好",
      "desc": "全靠一腔热血和淘宝包邮，工具箱里一半是借来的。",
      "stats": [
        1,
        2,
        2,
        6,
        1
      ],
      "buff": "采购和设施省 15%，现金低于 ¥1,500 时研发提速 18%。",
      "debuff": "前四个月无学院补贴，答辩心态 −3，报销更容易被驳回。"
    },
    {
      "id": "chill",
      "name": "快乐养老队",
      "tag": "人多 不内耗",
      "desc": "十一点准时收工吃夜宵，成绩随缘但五组从不炸锅。",
      "stats": [
        3,
        5,
        2,
        7,
        3
      ],
      "buff": "正常排期免日常退队，夜宵降温 44°C，红线再高 5°C。",
      "debuff": "强行复工收益打 65 折，主攻倍率上限 1.20。"
    },
    {
      "id": "grind",
      "name": "铁血卷王队",
      "tag": "出车快 高压",
      "desc": "通宵干活出车快，代价是五组温度天天逼近红线。",
      "stats": [
        4,
        5,
        4,
        2,
        4
      ],
      "buff": "主攻提速 22%，强行复工时效率保持。",
      "debuff": "开局温度 +15°C、挂科风险 +16，高负荷升温加快 30%。"
    },
    {
      "id": "dynasty",
      "name": "老牌豪门队",
      "tag": "资源厚 包袱重",
      "desc": "奖杯摆满柜子，全校都盯着你今年还能不能进春茧。",
      "stats": [
        6,
        6,
        5,
        3,
        5
      ],
      "buff": "开局各领一张加工券、打板券，知识库加一级，校友更常来。",
      "debuff": "开局带 KPI 与无文档两张债，校办和院长压力增加 45%。"
    },
    {
      "id": "geek",
      "name": "极客黑科技队",
      "tag": "人少 硬核",
      "desc": "敢在区域赛前一周推翻底盘代码，成了封神不成回家。",
      "stats": [
        3,
        2,
        6,
        4,
        2
      ],
      "buff": "研发有机会跳出 2.5 倍分，四条高阶路线提速 25%，免费重构。",
      "debuff": "少两个工位，节点评审可能延期，现金赞助减少四分之一。"
    }
  ],
  "routes": [
    {
      "id": "infantry",
      "name": "步兵底盘",
      "cost": 4200,
      "start": 0,
      "end": 6.5,
      "squads": [
        "mech",
        "ctrl"
      ]
    },
    {
      "id": "hero",
      "name": "英雄 42mm 发射",
      "cost": 3800,
      "start": 0.5,
      "end": 7,
      "squads": [
        "mech",
        "hw"
      ]
    },
    {
      "id": "engineer",
      "name": "工程兑矿与无线充",
      "cost": 3600,
      "start": 1,
      "end": 7.5,
      "squads": [
        "mech",
        "hw"
      ]
    },
    {
      "id": "sentry",
      "name": "哨兵双云台自主车",
      "cost": 3400,
      "start": 1.5,
      "end": 8,
      "squads": [
        "cv",
        "ctrl"
      ]
    },
    {
      "id": "vision",
      "name": "视觉自瞄与打符",
      "cost": 2600,
      "start": 0,
      "end": 7.5,
      "squads": [
        "cv",
        "ctrl"
      ]
    },
    {
      "id": "supercap",
      "name": "超级电容与功率控",
      "cost": 2400,
      "start": 1.5,
      "end": 6.5,
      "squads": [
        "hw",
        "ctrl"
      ]
    },
    {
      "id": "dart",
      "name": "飞镖制导系统",
      "cost": 2800,
      "start": 2.5,
      "end": 8.2,
      "squads": [
        "mech",
        "cv"
      ]
    }
  ],
  "rules": [
    {
      "id": "hero_up",
      "title": "英雄远程展示",
      "desc": "本季英雄项目更难验收，评委关注与视觉组的配合。",
      "difficultyRoute": "hero"
    },
    {
      "id": "strict_cap",
      "title": "严查超电能量上限",
      "desc": "裁判将重点复核供电与整车记录。"
    },
    {
      "id": "vision_nav",
      "title": "哨兵巡逻区扩编",
      "desc": "赛场加入更多自主巡逻任务。",
      "route": "sentry"
    },
    {
      "id": "chassis_power",
      "title": "底盘功率收紧",
      "desc": "步兵要重新完成整车功率验收。",
      "difficultyRoute": "infantry"
    },
    {
      "id": "ramp",
      "title": "越障路线改版",
      "desc": "落地稳定和底盘机动成为本季看点。"
    },
    {
      "id": "referee_mount",
      "title": "裁判系统装贴新规",
      "desc": "赛前将加查灯条与接线自检记录。"
    },
    {
      "id": "mining",
      "title": "矿区任务扩建",
      "desc": "工程操作手与机械组的配合更受关注。",
      "route": "engineer"
    },
    {
      "id": "auto_sentry",
      "title": "自主哨兵专项",
      "desc": "评委会观察自主巡逻的完整性。",
      "route": "sentry"
    },
    {
      "id": "dart_target",
      "title": "飞镖展示专场",
      "desc": "飞镖项目与视觉组的协作进入评审。",
      "route": "dart"
    },
    {
      "id": "field_service",
      "title": "场边换件时限收紧",
      "desc": "修车区要求团队提交更完整的整备记录。",
      "route": "engineer"
    }
  ]
};
