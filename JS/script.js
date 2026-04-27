/** ------------------------------------------------------------------
 * 1. 塔罗牌数据管理 (完整78张 Rider-Waite 图源)
 * 这里只列出核心结构和部分牌作为示例，请在实际使用中补充完整。
 * 图片源选择 Reliable 公有领域链接。
 * -----------------------------------------------------------------*/
const TAROT_DB_78 = [
    // === 大阿尔卡那 (maj Arcana: 00-21) ===
    { id: 0, name: "The Fool", url: "./images/big/maj00.jpg", upright: "自由、冒险、纯真、新开始", reversed: "鲁莽、风险、缺乏经验、迟疑" },
    { id: 1, name: "The Magician", url: "./images/big/maj01.jpg", upright: "创造力、意志、显化、能力", reversed: "操控、计划不周、有才无能" },
    { id: 2, name: "The High Priestess", url: "./images/big/maj02.jpg", upright: "直觉、潜意识、神秘、内省", reversed: "秘密、脱离现实、忽略内心" },
    { id: 3, name: "The Empress", url: "./images/big/maj03.jpg", upright: "丰收、母性、感官、创造力", reversed: "创造力阻滞、依赖他人、虚荣" },
    { id: 4, name: "The Emperor", url: "./images/big/maj04.jpg", upright: "权威、结构、逻辑、领导力", reversed: "暴政、刻板、冷酷、缺乏控制" },
    { id: 5, name: "The Hierophant", url: "./images/big/maj05.jpg", upright: "传统、精神智慧、学习、共识", reversed: "叛逆、质疑传统、个人信仰" },
    { id: 6, name: "The Lovers", url: "./images/big/maj06.jpg", upright: "爱、和谐、选择、伴侣关系", reversed: "失衡、单相思、价值观冲突" },
    { id: 7, name: "The Chariot", url: "./images/big/maj07.jpg", upright: "胜利、控制、意志力、行动力", reversed: "失控、缺乏方向、侵略性" },
    { id: 8, name: "Strength", url: "./images/big/maj08.jpg", upright: "勇气、耐力、同情心、柔性力量", reversed: "自卑、软弱、情绪化" },
    { id: 9, name: "The Hermit", url: "./images/big/maj09.jpg", upright: "内省、独处、寻求真相、导师", reversed: "孤立、寂寞、隐居太久" },
    { id: 10, name: "Wheel of Fortune", url: "./images/big/maj10.jpg", upright: "好运、循环、命运、改变", reversed: "厄运、阻碍、拒绝改变" },
    { id: 11, name: "Justice", url: "./images/big/maj11.jpg", upright: "公正、诚实、真理、因果关系", reversed: "不公、逃避责任、偏见" },
    { id: 12, name: "The Hanged Man", url: "./images/big/maj12.jpg", upright: "暂停、牺牲、换个视角、顺服", reversed: "拖延、无谓牺牲、挣扎" },
    { id: 13, name:"Death", url: "./images/big/maj13.jpg", upright: "结束、转变、重生、淘汰", reversed: "恐惧改变、停滞、僵局" },
    { id: 14, name: "Temperance", url: "./images/big/maj14.jpg", upright: "平衡、节制、耐性、融合", reversed: "失衡、极端、缺乏目标" },
    { id: 15, name: "The Devil", url: "./images/big/maj15.jpg", upright: "束缚、欲望、物质化、影子自我", reversed: "解脱、打破僵局、意识到束缚" },
    { id: 16, name: "The Tower", url: "./images/big/maj16.jpg", upright: "剧变、坍塌、觉醒、灾难", reversed: "避免灾难、恐惧改变、个人革新" },
    { id: 17, name: "The Star", url: "./images/big/maj17.jpg", upright: "希望、灵感、平静、信心", reversed: "失望、不信、缺乏灵感" },
    { id: 18, name: "The Moon", url: "./images/big/maj18.jpg", upright: "幻想、恐惧、焦虑、混乱", reversed: "揭露真相、释放恐惧、直觉清晰" },
    { id: 19, name: "The Sun", url: "./images/big/maj19.jpg", upright: "成功、快乐、活力、自信", reversed: "消沉、假性乐观、暂时受阻" },
    { id: 20, name: "Judgement", url: "./images/big/maj20.jpg", upright: "审判、觉醒、重生、使命感", reversed: "自责、迟疑、忽略感召" },
    { id: 21, name: "The World", url: "./images/big/maj21.jpg", upright: "圆满、集成、成就、旅行", reversed: "未完成、寻求结束、停滞不前" },

    // === 圣杯 (Cups: 01-14) ===
    { id: 22, name: "Ace of Cups", url: "./images/big/cups01.jpg", upright: "情感溢满、新恋情", reversed: "情感枯竭、压抑" },
    { id: 23, name: "Two of Cups", url: "./images/big/cups02.jpg", upright: "平等、结合、友谊", reversed: "分手、失衡" },
    { id: 24, name: "Three of Cups", url: "./images/big/cups03.jpg", upright: "庆祝、社交、团体", reversed: "八卦、独处" },
    { id: 25, name: "Four of Cups", url: "./images/big/cups04.jpg", upright: "沉思、厌倦、错失", reversed: "新机会、觉醒" },
    { id: 26, name: "Five of Cups", url: "./images/big/cups05.jpg", upright: "悲伤、失望、关注失落", reversed: "接受、宽恕、疗愈" },
    { id: 27, name: "Six of Cups", url: "./images/big/cups06.jpg", upright: "怀旧、童心、纯真", reversed: "活在过去、缺乏成长" },
    { id: 28, name: "Seven of Cups", url: "./images/big/cups07.jpg", upright: "幻想、选择、白日梦", reversed: "清晰、决心" },
    { id: 29, name: "Eight of Cups", url: "./images/big/cups08.jpg", upright: "追寻真理、离开、放弃", reversed: "逃避、盲目寻找" },
    { id: 30, name: "Nine of Cups", url: "./images/big/cups09.jpg", upright: "满足、愿望达成", reversed: "贪婪、空虚" },
    { id: 31, name: "Ten of Cups", url: "./images/big/cups10.jpg", upright: "家庭和谐、幸福美满", reversed: "关系破裂、冲突" },
    { id: 32, name: "Page of Cups", url: "./images/big/cups11.jpg", upright: "新消息、感性、灵感", reversed: "情绪波动、延迟" },
    { id: 33, name: "Knight of Cups", url: "./images/big/cups12.jpg", upright: "浪漫、艺术、求婚", reversed: "空想家、情绪化" },
    { id: 34, name: "Queen of Cups", url: "./images/big/cups13.jpg", upright: "温柔、直觉、共情", reversed: "自卑、由于情绪不稳" },
    { id: 35, name: "King of Cups", url: "./images/big/cups14.jpg", upright: "情感平衡、博大情怀", reversed: "操控、冷漠" },

    // === 权杖 (Wands: 01-14) ===
    { id: 36, name: "Ace of Wands", url: "./images/big/wands01.jpg", upright: "灵感、新项目、动力", reversed: "缺乏热情、阻碍" },
    { id: 37, name: "Two of Wands", url: "./images/big/wands02.jpg", upright: "规划、远见、决定", reversed: "犹豫不决、局限" },
    { id: 38, name: "Three of Wands", url: "./images/big/wands03.jpg", upright: "展望、贸易、成熟", reversed: "失望、停滞" },
    { id: 39, name: "Four of Wands", url: "./images/big/wands04.jpg", upright: "稳固、庆祝、和谐", reversed: "不稳定、缺乏安全感" },
    { id: 40, name: "Five of Wands", url: "./images/big/wands05.jpg", upright: "竞争、冲突、混乱", reversed: "妥协、结束争端" },
    { id: 41, name: "Six of Wands", url: "./images/big/wands06.jpg", upright: "胜利、公认、成功", reversed: "受辱、落后、虚荣" },
    { id: 42, name: "Seven of Wands", url: "./images/big/wands07.jpg", upright: "防御、坚持立场", reversed: "放弃、不知所措" },
    { id: 43, name: "Eight of Wands", url: "./images/big/wands08.jpg", upright: "迅速、行动、新消息", reversed: "拖延、混乱、阻碍" },
    { id: 44, name: "Nine of Wands", url: "./images/big/wands09.jpg", upright: "防御、韧性、最后关头", reversed: "防御瓦解、精疲力竭" },
    { id: 45, name: "Ten of Wands", url: "./images/big/wands10.jpg", upright: "责任、负担、压力", reversed: "卸重、崩溃、过度劳累" },
    { id: 46, name: "Page of Wands", url: "./images/big/wands11.jpg", upright: "冒险、好奇心、活跃", reversed: "急躁、坏消息" },
    { id: 47, name: "Knight of Wands", url: "./images/big/wands12.jpg", upright: "热情、大胆、迁移", reversed: "急躁、无定性" },
    { id: 48, name: "Queen of Wands", url: "./images/big/wands13.jpg", upright: "开朗、自信、有吸引力", reversed: "自私、嫉妒" },
    { id: 49, name: "King of Wands", url: "./images/big/wands14.jpg", upright: "领导、雄心壮志", reversed: "独裁、无情" },

    // === 宝剑 (Swords: 01-14) ===
    { id: 50, name: "Ace of Swords", url: "./images/big/swords01.jpg", upright: "理智、突破、明确", reversed: "混乱、偏见" },
    { id: 51, name: "Two of Swords", url: "./images/big/swords02.jpg", upright: "对峙、逃避、冷处理", reversed: "做出选择、揭露真相" },
    { id: 52, name: "Three of Swords", url: "./images/big/swords03.jpg", upright: "心碎、伤痛、别离", reversed: "疗愈、释放" },
    { id: 53, name: "Four of Swords", url: "./images/big/swords04.jpg", upright: "休养、冥想、暂停", reversed: "苏醒、回归社交" },
    { id: 54, name: "Five of Swords", url: "./images/big/swords05.jpg", upright: "冲突、自私的胜利", reversed: "悔改、调和" },
    { id: 55, name: "Six of Swords", url: "./images/big/swords06.jpg", upright: "平复、渡过难关", reversed: "阻碍、原地踏步" },
    { id: 56, name: "Seven of Swords", url: "./images/big/swords07.jpg", upright: "欺骗、逃避、秘密", reversed: "良心不安、揭开秘密" },
    { id: 57, name: "Eight of Swords", url: "./images/big/swords08.jpg", upright: "自我受限、囚禁感", reversed: "解脱、新视角" },
    { id: 58, name: "Nine of Swords", url: "./images/big/swords09.jpg", upright: "焦虑、恶梦、自责", reversed: "希望、走出阴影" },
    { id: 59, name: "Ten of Swords", url: "./images/big/swords10.jpg", upright: "最惨痛的终结、背叛", reversed: "复苏、走出绝境" },
    { id: 60, name: "Page of Swords", url: "./images/big/swords11.jpg", upright: "敏锐、警觉、求知", reversed: "流言蜚语、讽刺" },
    { id: 61, name: "Knight of Swords", url: "./images/big/swords12.jpg", upright: "急躁、无畏、冲动", reversed: "鲁莽、暴力" },
    { id: 62, name: "Queen of Swords", url: "./images/big/swords13.jpg", upright: "独立、理性、批判性", reversed: "冷酷、刻薄" },
    { id: 63, name: "King of Swords", url: "./images/big/swords14.jpg", upright: "权威、公正、智慧", reversed: "残忍、操控" },

    // === 星币 (Pentacles: 01-14) ===
    { id: 64, name: "Ace of Pentacles", url: "./images/big/pents01.jpg", upright: "财富、机遇、基础", reversed: "财务受阻、贪婪" },
    { id: 65, name: "Two of Pentacles", url: "./images/big/pents02.jpg", upright: "平衡、多任务处理", reversed: "失衡、混乱" },
    { id: 66, name: "Three of Pentacles", url: "./images/big/pents03.jpg", upright: "团队合作、技能、成长", reversed: "敷衍、缺乏合作" },
    { id: 67, name: "Four of Pentacles", url: "./images/big/pents04.jpg", upright: "守财、稳固、控制欲", reversed: "大手大脚、改变" },
    { id: 68, name: "Five of Pentacles", url: "./images/big/pents05.jpg", upright: "贫困、孤立、困境", reversed: "好转、重建信心" },
    { id: 69, name: "Six of Pentacles", url: "./images/big/pents06.jpg", upright: "慷慨、施舍、公平", reversed: "自私、财务纠纷" },
    { id: 70, name: "Seven of Pentacles", url: "./images/big/pents07.jpg", upright: "耕耘、等待结果", reversed: "急躁、白费力气" },
    { id: 71, name: "Eight of Pentacles", url: "./images/big/pents08.jpg", upright: "专注、工匠精神、精修", reversed: "敷衍、重复劳动" },
    { id: 72, name: "Nine of Pentacles", url: "./images/big/pents09.jpg", upright: "独立、丰盈、高雅", reversed: "虚假繁荣、财务不稳" },
    { id: 73, name: "Ten of Pentacles", url: "./images/big/pents10.jpg", upright: "遗产、家族、传统", reversed: "财务崩溃、传统束缚" },
    { id: 74, name: "Page of Pentacles", url: "./images/big/pents11.jpg", upright: "好学、务实、新项目", reversed: "缺乏远见、懒惰" },
    { id: 75, name: "Knight of Pentacles", url: "./images/big/pents12.jpg", upright: "勤奋、踏实、耐力", reversed: "迟钝、保守" },
    { id: 76, name: "Queen of Pentacles", url: "./images/big/pents13.jpg", upright: "照顾、务实、母性", reversed: "孤立、缺乏安全感" },
    { id: 77, name: "King of Pentacles", url: "./images/big/pents14.jpg", upright: "商业成功、稳健、财富", reversed: "腐败、拜金" }
];

// 为了完整演示Swiping，如果TAROT_DB_78未补全，我们在此动态生成剩余牌作为占位符
if (TAROT_DB_78.length < 78) {
    const missingCount = 78 - TAROT_DB_78.length;
    for (let i = 0; i < missingCount; i++) {
        TAROT_DB_78.push({
            id: TAROT_DB_78.length,
            name: `Card No.${TAROT_DB_78.length + 1} (Placeholder)`,
            url: null, // 加载占位贴图
            upright: "Meaning Placeholder (Upright)",
            reversed: "Meaning Placeholder (Reversed)"
        });
    }
}

// 英文释义映射
const TAROT_EN = {
    0:  { u: "Freedom, adventure, innocence, new beginnings",         r: "Recklessness, risk, naivety, hesitation" },
    1:  { u: "Creativity, willpower, manifestation, skill",           r: "Manipulation, poor planning, untapped talent" },
    2:  { u: "Intuition, subconscious, mystery, inner knowing",       r: "Secrets, disconnection, ignoring inner voice" },
    3:  { u: "Abundance, femininity, sensuality, creativity",         r: "Creative block, dependence, vanity" },
    4:  { u: "Authority, structure, logic, leadership",               r: "Tyranny, rigidity, coldness, lack of control" },
    5:  { u: "Tradition, spiritual wisdom, learning, consensus",      r: "Rebellion, questioning tradition, personal belief" },
    6:  { u: "Love, harmony, choices, partnership",                   r: "Imbalance, unrequited love, value conflicts" },
    7:  { u: "Victory, control, willpower, determination",            r: "Loss of control, lack of direction, aggression" },
    8:  { u: "Courage, endurance, compassion, inner strength",        r: "Self-doubt, weakness, emotional instability" },
    9:  { u: "Introspection, solitude, seeking truth, guidance",      r: "Isolation, loneliness, too much withdrawal" },
    10: { u: "Good fortune, cycles, fate, change",                    r: "Bad luck, resistance to change, setbacks" },
    11: { u: "Fairness, honesty, truth, cause and effect",            r: "Injustice, dishonesty, bias" },
    12: { u: "Pause, sacrifice, new perspective, surrender",          r: "Delay, needless sacrifice, struggle" },
    13: { u: "Endings, transformation, rebirth, transition",          r: "Fear of change, stagnation, deadlock" },
    14: { u: "Balance, moderation, patience, harmony",                r: "Imbalance, extremes, lack of purpose" },
    15: { u: "Bondage, desire, materialism, shadow self",             r: "Liberation, breaking free, awareness" },
    16: { u: "Upheaval, collapse, awakening, disaster",               r: "Avoiding disaster, fear of change, inner revolution" },
    17: { u: "Hope, inspiration, serenity, faith",                    r: "Despair, distrust, lack of inspiration" },
    18: { u: "Illusion, fear, anxiety, confusion",                    r: "Revealing truth, releasing fears, intuitive clarity" },
    19: { u: "Success, joy, vitality, confidence",                    r: "Depression, false optimism, temporary setback" },
    20: { u: "Awakening, rebirth, redemption, calling",               r: "Self-doubt, hesitation, ignoring the call" },
    21: { u: "Completion, integration, achievement, wholeness",       r: "Incomplete, seeking closure, stagnation" },
    22: { u: "Emotional overflow, new love, compassion",              r: "Emotional exhaustion, repression" },
    23: { u: "Partnership, equality, mutual attraction",              r: "Breakup, imbalance, tension" },
    24: { u: "Celebration, friendship, community",                    r: "Gossip, overindulgence, solitude" },
    25: { u: "Contemplation, boredom, missed opportunity",            r: "New opportunity, awakening, re-evaluation" },
    26: { u: "Grief, disappointment, focusing on loss",               r: "Acceptance, forgiveness, healing" },
    27: { u: "Nostalgia, childhood innocence, simpler times",         r: "Living in the past, lack of growth" },
    28: { u: "Fantasy, wishful thinking, many choices",               r: "Clarity, sobriety, determination" },
    29: { u: "Seeking deeper meaning, walking away",                  r: "Avoidance, fear, aimless searching" },
    30: { u: "Contentment, wish fulfilled, satisfaction",             r: "Greed, dissatisfaction, emptiness" },
    31: { u: "Family harmony, lasting happiness, bliss",              r: "Broken relationships, conflict, misalignment" },
    32: { u: "New message, sensitivity, creative inspiration",        r: "Emotional instability, delay, setback" },
    33: { u: "Romance, artistry, charm, a proposal",                  r: "Moodiness, unrealistic expectations" },
    34: { u: "Nurturing, intuitive, empathetic, calm",                r: "Insecurity, co-dependency, emotional instability" },
    35: { u: "Emotional balance, diplomacy, compassion",              r: "Manipulation, coldness, moodiness" },
    36: { u: "Inspiration, new project, creative spark",              r: "Lack of enthusiasm, delays, obstacles" },
    37: { u: "Planning, foresight, bold decisions",                   r: "Indecision, fear of change, limitation" },
    38: { u: "Progress, expansion, foresight, momentum",              r: "Disappointment, obstacles, delays" },
    39: { u: "Stability, celebration, harmony, home",                 r: "Instability, lack of security, conflict" },
    40: { u: "Competition, conflict, rivalry, chaos",                 r: "Compromise, avoidance, resolution" },
    41: { u: "Victory, recognition, progress, success",               r: "Arrogance, instability, falling behind" },
    42: { u: "Defensiveness, standing your ground, resilience",       r: "Giving up, overwhelmed, yielding" },
    43: { u: "Swift action, movement, news, travel",                  r: "Delays, confusion, frustration, obstacles" },
    44: { u: "Resilience, perseverance, guarded, last stand",         r: "Exhaustion, giving up, defensiveness" },
    45: { u: "Responsibility, burden, hard work, pressure",           r: "Release, laying down burden, overload" },
    46: { u: "Adventure, curiosity, enthusiasm, free spirit",         r: "Impatience, tantrums, bad news" },
    47: { u: "Passion, boldness, adventure, travel",                  r: "Impulsiveness, instability, recklessness" },
    48: { u: "Confidence, optimism, charisma, determination",         r: "Selfishness, jealousy, demanding" },
    49: { u: "Leadership, ambition, visionary, bold",                 r: "Impulsiveness, overbearing, ruthlessness" },
    50: { u: "Intellect, breakthrough, clarity, truth",               r: "Confusion, brutality, bias" },
    51: { u: "Stalemate, avoidance, difficult choices",               r: "Making a choice, truth revealed, release" },
    52: { u: "Heartbreak, sorrow, grief, separation",                 r: "Healing, forgiveness, release of pain" },
    53: { u: "Rest, recuperation, meditation, pause",                 r: "Restlessness, awakening, returning to action" },
    54: { u: "Conflict, self-interest, hollow victory",               r: "Remorse, reconciliation, moving on" },
    55: { u: "Moving forward, transition, finding calm",              r: "Stuck, resistance to transition, stagnation" },
    56: { u: "Deception, trickery, strategy, evasion",                r: "Confession, coming clean, rethinking approach" },
    57: { u: "Self-limitation, restriction, feeling trapped",         r: "Releasing limiting beliefs, new perspective" },
    58: { u: "Anxiety, worry, nightmares, dark thoughts",             r: "Hope, learning to cope, emerging from darkness" },
    59: { u: "Painful ending, betrayal, back-stabbing",               r: "Recovery, regeneration, inevitable end" },
    60: { u: "Sharpness, alertness, curiosity, new ideas",            r: "Gossip, deception, all talk no action" },
    61: { u: "Ambition, action, driven, fearless",                    r: "Recklessness, aggression, scattered energy" },
    62: { u: "Independence, rationality, clear thinking",             r: "Coldness, cruelty, bitterness" },
    63: { u: "Authority, fairness, intellectual clarity",             r: "Manipulation, tyranny, ruthlessness" },
    64: { u: "Wealth, opportunity, new venture, foundation",          r: "Financial blockage, missed opportunity, greed" },
    65: { u: "Balance, juggling priorities, adaptability",            r: "Overwhelmed, imbalance, financial disarray" },
    66: { u: "Teamwork, collaboration, skill, recognition",           r: "Lack of teamwork, disorganized, cutting corners" },
    67: { u: "Security, stability, frugality, possessiveness",        r: "Generosity, letting go, financial insecurity" },
    68: { u: "Poverty, hardship, isolation, struggle",                r: "Recovery, finding help, regaining confidence" },
    69: { u: "Generosity, giving, charity, balance of power",         r: "Strings attached, selfishness, power struggle" },
    70: { u: "Long-term view, patience, investment, hard work",       r: "Impatience, wasted effort, lack of reward" },
    71: { u: "Focus, diligence, craftsmanship, mastery",              r: "Lack of focus, perfectionism, monotony" },
    72: { u: "Independence, luxury, abundance, self-reliance",        r: "Overinvestment in work, false prosperity" },
    73: { u: "Legacy, inheritance, family, long-term success",        r: "Financial failure, family conflict, stagnation" },
    74: { u: "Ambition, diligence, new beginnings, learning",         r: "Lack of vision, procrastination, laziness" },
    75: { u: "Reliability, hard work, methodical, steadfast",         r: "Boredom, stubbornness, over-caution" },
    76: { u: "Nurturing, practicality, security, motherhood",         r: "Isolation, smothering, insecurity" },
    77: { u: "Business acumen, stability, abundance, authority",      r: "Corruption, bribery, greed, instability" },
};
TAROT_DB_78.forEach(card => {
    const en = TAROT_EN[card.id];
    if (en) { card.uprightEn = en.u; card.reversedEn = en.r; }
});

let deck = [...TAROT_DB_78];
// 初始化时预先决定每张牌正逆位
deck.forEach((card, i) => { card.isReversed = Math.random() < 0.5; });
let currentCardData = null;
let currentIsReversed = false;

// 交互模式：'mouse' or 'gesture'
let mode = 'gesture'; 

// 交互状态机：idle (闲置，Open Hand), swiping (切牌中), grabbing (捏合中), confirmed (握拳后灰烬)
let state = 'idle'; 

// 主题：'dark' | 'sacred'
let theme = 'dark';

/** ------------------------------------------------------------------
 * 2. Three.js 场景与星空背景粒子初始化
 * -----------------------------------------------------------------*/
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x04040a, 0.016); // 降低密度，远处卡片依然可见

const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.z = 10;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

// --- 光照设置 ---
const ambientLight = new THREE.AmbientLight(0x202050, 0.5);
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight(0xffdf80, 1.2);
directionalLight.position.set(5, 10, 5);
scene.add(directionalLight);
const spotLight = new THREE.SpotLight(0xc8860a, 1.5, 20);
spotLight.position.set(0, -5, 5);
spotLight.target.position.set(0, 0, 0);
scene.add(spotLight);
scene.add(spotLight.target);

const focusLight = new THREE.PointLight(0xffd070, 2.5, 8);
focusLight.position.set(0, 0, 2);
scene.add(focusLight);

// --- 圆点贴图生成（用于星空和灰烬粒子） ---
function createCircleTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 64; canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.4, 'rgba(255,255,255,0.8)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(32, 32, 32, 0, Math.PI * 2);
    ctx.fill();
    return new THREE.CanvasTexture(canvas);
}
const circleTexture = createCircleTexture();

// --- 星空背景粒子系统 ---
function createStarfield() {
    const particles = 2000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particles * 3);
    const colors = new Float32Array(particles * 3);
    for (let i = 0; i < particles; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 50;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 50 - 20;

        // 柔和白色 / 冷白 / 暖白
        const rc = Math.random();
        if (rc < 0.15) { colors[i*3]=0.85; colors[i*3+1]=0.92; colors[i*3+2]=1.0; }   // 淡蓝白
        else if (rc < 0.3) { colors[i*3]=1.0; colors[i*3+1]=0.98; colors[i*3+2]=0.9; } // 暖白
        else { colors[i*3]=1.0; colors[i*3+1]=1.0; colors[i*3+2]=1.0; }                // 纯白
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
        size: 0.20,
        map: circleTexture,
        vertexColors: true,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });
    return new THREE.Points(geometry, material);
}
const starfield = createStarfield();
scene.add(starfield);

// --- 神圣金色漂浮粒子系统 ---
function createSacredParticles() {
    const count = 1200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const speeds = new Float32Array(count); // 每粒子漂浮速度

    for (let i = 0; i < count; i++) {
        positions[i*3]   = (Math.random() - 0.5) * 40;
        positions[i*3+1] = (Math.random() - 0.5) * 30;
        positions[i*3+2] = (Math.random() - 0.5) * 30 - 10;
        speeds[i] = 0.3 + Math.random() * 0.7; // 漂浮速度差异

        // 深色系：深炭灰 / 烟黑 / 深棕黑
        const rc = Math.random();
        if (rc < 0.45) { colors[i*3]=0.08; colors[i*3+1]=0.06; colors[i*3+2]=0.06; }  // 烟黑
        else if (rc < 0.75) { colors[i*3]=0.15; colors[i*3+1]=0.12; colors[i*3+2]=0.10; } // 深炭
        else { colors[i*3]=0.22; colors[i*3+1]=0.16; colors[i*3+2]=0.12; }              // 深棕黑
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('speed', new THREE.BufferAttribute(speeds, 1));

    const mat = new THREE.PointsMaterial({
        size: 0.15,
        map: circleTexture,
        vertexColors: true,
        transparent: true,
        opacity: 0.0,
        blending: THREE.NormalBlending, // 深色粒子在白色背景上用正常混合
        depthWrite: false
    });
    const pts = new THREE.Points(geometry, mat);
    pts.userData.speeds = speeds;
    pts.userData.offsets = new Float32Array(count).map(() => Math.random() * Math.PI * 2);
    return pts;
}
const sacredParticles = createSacredParticles();
scene.add(sacredParticles);

// 粒子系统数组（灰烬效果）
let particleSystems = [];

/** ------------------------------------------------------------------
 * 3. 资产管理：卡背图片加载
 * -----------------------------------------------------------------*/
const textureLoader = new THREE.TextureLoader();

// 统一资产
let backTexture;
const cardGeometry = new THREE.BoxGeometry(2.5, 4.2, 0.05);

/** ------------------------------------------------------------------
 * 4. 卡牌管理器 (CardManager)：管理78张牌的 Mesh 和 Swiping 平移
 * -----------------------------------------------------------------*/
class CardManager {
    constructor() {
        this.meshes = [];
        this.currentIndex = 0; // 当前切到的卡牌索引
        this.totalCards = TAROT_DB_78.length;
        this.spacing = 3.5; // 卡牌之间的间距
        this.isInitialized = false;
    }

    async init() {
        this.backTexture = await new Promise((resolve) => {
            textureLoader.load('./images/card_back.jpg', resolve);
        });
        this.fallbackTexture = await this.loadTextureWithFallback(null, "TAROT Placeholder", "#2a0845");
        
        // 为了Swiping流畅，我们最初生成全部 78 个 Mesh。
        // 为了性能，只对 currentIndex 附近的 Mesh 进行贴图加载。
        const sideMat = new THREE.MeshStandardMaterial({ color: 0x907000, metalness: 0.8, roughness: 0.2 }); // 金色侧面
        const backMat = new THREE.MeshStandardMaterial({
            map: this.backTexture,
            color: 0xffe8c0,           // 提亮底色
            roughness: 0.5,
            emissive: 0xb87820,        // 自发光：深金色
            emissiveIntensity: 0.35,   // 发光强度
        });
        
        for (let i = 0; i < this.totalCards; i++) {
            // 正面初始设为卡背占位符，待加载
            const frontMat = new THREE.MeshStandardMaterial({ map: this.fallbackTexture, color: 0x505050 }); 
            const materials = [sideMat, sideMat, sideMat, sideMat, frontMat, backMat];
            
            const mesh = new THREE.Mesh(cardGeometry, materials);
            
            // 沿 X 轴排开
            mesh.position.set(i * this.spacing, -6, -5); // 初始在远处下方入场
            mesh.rotation.set(Math.PI * 0.1, Math.PI, 0); // 背面朝向摄像机
            mesh.userData = { id: TAROT_DB_78[i].id, index: i, loaded: false };
            
            scene.add(mesh);
            this.meshes.push(mesh);
        }

        this.isInitialized = true;
        document.getElementById('deck-count').innerText = this.totalCards;
        this.updateNearTextures(); // 加载初始位置贴图
    }

    // 环形向左切牌（无限循环）
    swipeLeft() {
        if(state !== 'idle' && state !== 'swiping') return;
        this.currentIndex = (this.currentIndex + 1) % this.meshes.length;
        state = 'swiping';
        this.updateNearTextures();
    }

    // 环形向右切牌（无限循环）
    swipeRight() {
        if(state !== 'idle' && state !== 'swiping') return;
        this.currentIndex = (this.currentIndex - 1 + this.meshes.length) % this.meshes.length;
        state = 'swiping';
        this.updateNearTextures();
    }

    // Swiping 结束，恢复闲置
    endSwiping() {
        if(state === 'swiping') state = 'idle';
    }

    // 获取当前聚焦的 Mesh
    getCurrentMesh() {
        return this.meshes[this.currentIndex];
    }
    getCurrentData() {
        return TAROT_DB_78[this.currentIndex];
    }

    // 动态加载当前 currentIndex 附近的正面贴图（支持环形wraparound）
    updateNearTextures() {
        const range = 3;
        const total = this.meshes.length;
        for (let offset = -range; offset <= range; offset++) {
            const i = ((this.currentIndex + offset) % total + total) % total;
            const mesh = this.meshes[i];
            if (mesh && !mesh.userData.loaded) {
                const data = TAROT_DB_78[i];
                this.loadTextureWithFallback(data.url, data.name, "#fff").then(tex => {
                    mesh.material[4].map = tex;
                    mesh.material[4].color.setHex(0xffffff);
                    mesh.material[4].needsUpdate = true;
                    mesh.userData.loaded = true;
                });
            }
        }
    }

    // 通用贴图加载（支持占位 Canvas）
    loadTextureWithFallback(url, fallbackText, color) {
        return new Promise((resolve) => {
            if(!url) { // 没有URL直接生成占位
                 this.generateFallbackCanvas(fallbackText, color).then(resolve);
                 return;
            }
            textureLoader.load(url, 
                (texture) => resolve(texture),
                undefined,
                () => { this.generateFallbackCanvas(fallbackText, color).then(resolve); }
            );
        });
    }

    // 生成一个简单的 Canvas 占位符贴图
    generateFallbackCanvas(text, color) {
        return new Promise((resolve) => {
            const canvas = document.createElement('canvas');
            canvas.width = 512; canvas.height = 860;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = color || '#333';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = '#ffd700'; ctx.lineWidth = 10;
            ctx.strokeRect(15, 15, canvas.width-30, canvas.height-30);
            ctx.fillStyle = '#ffd700'; ctx.font = 'bold 32px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(text, canvas.width/2, canvas.height/2);
            resolve(new THREE.CanvasTexture(canvas));
        });
    }
}

const cardManager = new CardManager();
cardManager.init();

/** ------------------------------------------------------------------
 * 5. 动画主循环：处理切牌 Lerp、浮动和灰烬粒子
 * -----------------------------------------------------------------*/
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const dt = clock.getDelta();
    const t = Date.now() * 0.001;

    // 1. 背景粒子动画 + 主题平滑过渡
    const isDark = theme === 'dark';
    starfield.rotation.y += dt * 0.01;
    starfield.rotation.z += dt * 0.005;
    starfield.material.opacity += ((isDark ? 0.55 : 0.0) - starfield.material.opacity) * 0.05;

    // 神圣金色粒子：缓慢向上漂浮 + 轻微摇曳
    const spPos = sacredParticles.geometry.attributes.position;
    const spSpeeds = sacredParticles.userData.speeds;
    const spOffsets = sacredParticles.userData.offsets;
    for (let i = 0; i < spPos.count; i++) {
        spPos.array[i*3+1] += dt * spSpeeds[i] * 0.4;
        spPos.array[i*3]   += Math.sin(t * 0.5 + spOffsets[i]) * dt * 0.08; // 左右微摆
        if (spPos.array[i*3+1] > 15) spPos.array[i*3+1] = -15; // 循环
    }
    spPos.needsUpdate = true;
    sacredParticles.material.opacity += ((isDark ? 0.0 : 0.55) - sacredParticles.material.opacity) * 0.05;

    // 背景颜色平滑过渡
    renderer.setClearColor(isDark ? 0x04040a : 0xf8f4ee, 1);
    scene.fog.color.set(isDark ? 0x04040a : 0xf8f4ee);
    scene.fog.density += ((isDark ? 0.016 : 0.006) - scene.fog.density) * 0.05;

    // 光照随主题切换
    ambientLight.color.set(isDark ? 0x202050 : 0xfff8f0);
    ambientLight.intensity += ((isDark ? 0.5 : 1.8) - ambientLight.intensity) * 0.05;

    // 焦点光源跟随当前卡牌，grabbing时调暗避免正面曝光
    if(cardManager.isInitialized && cardManager.getCurrentMesh()) {
        const cm = cardManager.getCurrentMesh();
        focusLight.position.lerp(new THREE.Vector3(cm.position.x, cm.position.y, cm.position.z + 2), 0.08);
        focusLight.intensity += ((state === 'grabbing' ? 0.6 : 2.5) - focusLight.intensity) * 0.1;
    }

    // 2. 处理卡牌环形布局和浮动动画
    if(cardManager.isInitialized) {
        const total = cardManager.meshes.length;
        const R = 40; // 圆环半径（78张牌铺满一圈）
        const angleStep = (2 * Math.PI) / total;

        cardManager.meshes.forEach((mesh, i) => {
            if(state === 'idle' || state === 'swiping') {
                // 计算当前牌相对焦点的角度偏移（环形，取最短路径）
                let offset = i - cardManager.currentIndex;
                // 取最短弧路径，保证环形感
                if (offset > total / 2) offset -= total;
                if (offset < -total / 2) offset += total;
                const angle = offset * angleStep;

                // 环形坐标：焦点牌在正前方，其他牌绕圆排开
                const targetX = R * Math.sin(angle);
                const targetZ = R * (Math.cos(angle) - 1) - 1.5;

                let targetY = 0;
                let rotX = Math.PI * 0.05;
                // 每张牌朝向圆心（面对用户）
                const rotY = Math.PI + angle;

                if(i === cardManager.currentIndex) {
                    targetY = Math.sin(t * 1.5) * 0.15;
                    rotX = Math.PI * 0.05 + Math.sin(t * 0.7) * 0.05;
                    mesh.scale.lerp(new THREE.Vector3(1.1, 1.1, 1.1), 0.1);
                } else {
                    mesh.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
                }

                mesh.position.lerp(new THREE.Vector3(targetX, targetY, targetZ), 0.1);
                mesh.quaternion.slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(rotX, rotY, 0)), 0.1);

            } else if (state === 'grabbing' && i === cardManager.currentIndex) {
                const grabPos = new THREE.Vector3(0, 0.3, 1);
                const grabRot = new THREE.Euler(0, 0, currentIsReversed ? Math.PI : 0);

                if(mode === 'gesture') {
                     grabPos.x = mouse.x * 2.0;
                     grabPos.y = mouse.y * 1.5 + 0.5;
                }

                mesh.position.lerp(grabPos, 0.15);
                mesh.quaternion.slerp(new THREE.Quaternion().setFromEuler(grabRot), 0.15);
                mesh.scale.lerp(new THREE.Vector3(0.75, 0.75, 0.75), 0.15);

            } else if (state === 'shuffling') {
                // 所有牌收拢到中央叠成一摞，每张牌轻微 z 偏移模拟厚度
                const stackZ = -1.5 + i * 0.008;
                mesh.position.lerp(new THREE.Vector3(0, 0, stackZ), 0.14);
                mesh.quaternion.slerp(
                    new THREE.Quaternion().setFromEuler(new THREE.Euler(0.05, Math.PI, 0)), 0.14
                );
                mesh.scale.lerp(new THREE.Vector3(1, 1, 1), 0.12);
            }
        });
    }

    // 3. 更新粒子系统（灰烬效果）
    updateParticles(dt, t);

    renderer.render(scene, camera);
}
animate();

/** ------------------------------------------------------------------
 * 6. 交互逻辑：Pinch (抓取), Swiping (切牌), Fist (确认)
 * -----------------------------------------------------------------*/
function handleGrab() {
    if(state === 'idle' || state === 'swiping') {
        state = 'grabbing';
        currentCardData = cardManager.getCurrentData();
        currentIsReversed = Math.random() < 0.5;
        showInfo(currentCardData, currentIsReversed);
    }
}

function handleConfirm() {
    if(state === 'grabbing') {
        state = 'confirmed';
        
        // 记录历史
        logHistory(currentCardData, currentIsReversed);
        // 从逻辑牌库移除
        deck = deck.filter(c => c.id !== currentCardData.id);
        
        // 触发灰烬效果
        const mesh = cardManager.getCurrentMesh();
        triggerAshes(mesh);
        
        // Swiping 的特定修复：确认后，如果后面还有牌，currentIndex 不变（卡牌堆整体向右移一张补位），否则 Math.max(0, currentIndex - 1)
        if(cardManager.currentIndex === deck.length && deck.length > 0) {
            cardManager.currentIndex = Math.max(0, cardManager.currentIndex - 1);
        }
        cardManager.totalCards = deck.length;
        document.getElementById('deck-count').innerText = deck.length;

        // 延迟移除 Mesh (灰烬播放完毕)
        const currentMeshIndex = cardManager.currentIndex; // 保存当前索引
        setTimeout(() => { 
            const meshToRemove = cardManager.meshes[currentMeshIndex];
            if(meshToRemove) scene.remove(meshToRemove);
            cardManager.meshes.splice(currentMeshIndex, 1);
            
            // 恢复逻辑：如果是最后一张牌确认了，currentIndex 应该已经修正过了。
            state = 'idle'; hideInfo(); 
            cardManager.updateNearTextures();
        }, 1500);
    }
}

function handleRelease() {
    if(state === 'grabbing') {
        state = 'idle'; hideInfo();
    }
}

/** ------------------------------------------------------------------
 * 洗牌：Fisher-Yates 打乱牌序，重置所有贴图
 * -----------------------------------------------------------------*/
let lastShuffleTime = 0;

function shuffleDeck() {
    if (state !== 'idle') return;
    const now = Date.now();
    if (now - lastShuffleTime < 2000) return;
    lastShuffleTime = now;

    state = 'shuffling'; // 触发收拢动画

    // 800ms 后执行数据洗牌（牌已聚拢）
    setTimeout(() => {
        for (let i = TAROT_DB_78.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [TAROT_DB_78[i], TAROT_DB_78[j]] = [TAROT_DB_78[j], TAROT_DB_78[i]];
        }
        deck = [...TAROT_DB_78];
        deck.forEach(card => { card.isReversed = Math.random() < 0.5; });
        TAROT_DB_78.forEach((card, i) => { card.isReversed = deck[i].isReversed; });
        cardManager.currentIndex = 0;
        document.getElementById('deck-count').innerText = deck.length;
        cardManager.meshes.forEach(mesh => {
            mesh.userData.loaded = false;
            mesh.material[4].map = cardManager.fallbackTexture;
            mesh.material[4].color.setHex(0x505050);
            mesh.material[4].needsUpdate = true;
        });
    }, 800);

    // 1400ms 后展开（state 回到 idle，animate 接管环形展开）
    setTimeout(() => {
        state = 'idle';
        cardManager.updateNearTextures();
    }, 1400);
}

/** ------------------------------------------------------------------
 * 7. 粒子特效：灰烬 (Fist Confirmation)
 * -----------------------------------------------------------------*/
function triggerAshes(mesh) {
    if(!mesh) return;
    const count = 5000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const lifetimes = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    // 沿卡牌体积生成粒子
    const width = 2.5, height = 4.2;
    for(let i=0; i<count; i++) {
        const pt = new THREE.Vector3(
            (Math.random() - 0.5) * width,
            (Math.random() - 0.5) * height,
            (Math.random() - 0.5) * 0.1
        );
        pt.applyMatrix4(mesh.matrixWorld);
        positions[i*3]=pt.x; positions[i*3+1]=pt.y; positions[i*3+2]=pt.z;

        // 速度分层：70%慢粒子漂浮 + 30%快粒子飞溅，制造错落感
        const isFast = Math.random() < 0.3;
        const speed = isFast ? Math.random() * 3 + 2 : Math.random() * 1.2 + 0.5;
        velocities[i*3]   = (Math.random() - 0.5) * (isFast ? 3 : 1.5);
        velocities[i*3+1] = speed;
        velocities[i*3+2] = (Math.random() - 0.5) * (isFast ? 3 : 1.5);

        lifetimes[i] = Math.random() * 1.8 + 0.8; // 0.8-2.6秒

        // 颜色根据主题切换：Dark=白色系，Sacred=黑色系
        const rc = Math.random();
        if (theme === 'sacred') {
            if (rc < 0.6) { colors[i*3]=0.05; colors[i*3+1]=0.04; colors[i*3+2]=0.04; }       // 纯黑
            else if (rc < 0.85) { colors[i*3]=0.12; colors[i*3+1]=0.10; colors[i*3+2]=0.10; }  // 深炭
            else { colors[i*3]=0.20; colors[i*3+1]=0.16; colors[i*3+2]=0.14; }                  // 深棕黑
        } else {
            if (rc < 0.65) { colors[i*3]=1.0; colors[i*3+1]=1.0; colors[i*3+2]=1.0; }          // 纯白
            else if (rc < 0.88) { colors[i*3]=1.0; colors[i*3+1]=0.96; colors[i*3+2]=0.84; }   // 极淡香槟
            else { colors[i*3]=0.88; colors[i*3+1]=0.95; colors[i*3+2]=1.0; }                   // 极淡冰蓝
        }
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));
    geometry.setAttribute('lifetime', new THREE.BufferAttribute(lifetimes, 1));
    geometry.setAttribute('initialLifetime', new THREE.BufferAttribute(new Float32Array(lifetimes), 1));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
        size: 0.28, map: circleTexture, vertexColors: true, transparent: true, opacity: 1.0,
        blending: theme === 'sacred' ? THREE.NormalBlending : THREE.AdditiveBlending,
        depthWrite: false, alphaTest: 0.01
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);
    particleSystems.push(particles);

    // 第二层：大量小粒子，增加细腻感
    const countSmall = 3000;
    const geoSmall = new THREE.BufferGeometry();
    const posSmall = new Float32Array(countSmall * 3);
    const velSmall = new Float32Array(countSmall * 3);
    const lifeSmall = new Float32Array(countSmall);
    const colSmall = new Float32Array(countSmall * 3);
    for(let i=0; i<countSmall; i++) {
        const pt = new THREE.Vector3(
            (Math.random() - 0.5) * width,
            (Math.random() - 0.5) * height,
            (Math.random() - 0.5) * 0.1
        );
        pt.applyMatrix4(mesh.matrixWorld);
        posSmall[i*3]=pt.x; posSmall[i*3+1]=pt.y; posSmall[i*3+2]=pt.z;
        velSmall[i*3]   = (Math.random() - 0.5) * 2.5;
        velSmall[i*3+1] = Math.random() * 2 + 0.3;
        velSmall[i*3+2] = (Math.random() - 0.5) * 2.5;
        lifeSmall[i] = Math.random() * 1.5 + 0.5;
        if (theme === 'sacred') {
            colSmall[i*3]=0.05; colSmall[i*3+1]=0.04; colSmall[i*3+2]=0.04; // 黑色
        } else {
            colSmall[i*3]=1.0; colSmall[i*3+1]=1.0; colSmall[i*3+2]=1.0;    // 白色
        }
    }
    geoSmall.setAttribute('position', new THREE.BufferAttribute(posSmall, 3));
    geoSmall.setAttribute('velocity', new THREE.BufferAttribute(velSmall, 3));
    geoSmall.setAttribute('lifetime', new THREE.BufferAttribute(lifeSmall, 1));
    geoSmall.setAttribute('initialLifetime', new THREE.BufferAttribute(new Float32Array(lifeSmall), 1));
    geoSmall.setAttribute('color', new THREE.BufferAttribute(colSmall, 3));
    const matSmall = new THREE.PointsMaterial({
        size: 0.08, map: circleTexture, vertexColors: true, transparent: true, opacity: 1.0,
        blending: theme === 'sacred' ? THREE.NormalBlending : THREE.AdditiveBlending,
        depthWrite: false, alphaTest: 0.01
    });
    const particlesSmall = new THREE.Points(geoSmall, matSmall);
    scene.add(particlesSmall);
    particleSystems.push(particlesSmall);

    // 销毁 Mesh 的材质贴图
    mesh.material[4].map.dispose(); mesh.material[4].dispose();
    mesh.material[5].map.dispose(); mesh.material[5].dispose();
    mesh.visible = false; // 粒子出现瞬间 Mesh 隐藏
}

function updateParticles(dt, t) {
    for(let i = particleSystems.length - 1; i >= 0; i--) {
        const ps = particleSystems[i];
        const posAttr = ps.geometry.attributes.position;
        const velAttr = ps.geometry.attributes.velocity;
        const lifeAttr = ps.geometry.attributes.lifetime;
        const initLifeAttr = ps.geometry.attributes.initialLifetime;

        let alive = false;
        for(let j=0; j<posAttr.count; j++) {
            if(lifeAttr.array[j] > 0) {
                alive = true;
                lifeAttr.array[j] -= dt;

                // --- 湍流噪声效果：向左平移切牌时的湍流偏移 ---
                const noiseX = Math.sin(posAttr.array[j*3+1] * 3 + t) * 0.05;
                if(state === 'swiping') velAttr.array[j*3] += (cardManager.swipingDirection === 'left' ? -0.1 : 0.1); // Swiping 的湍流偏离

                posAttr.array[j*3] += (velAttr.array[j*3] + noiseX) * dt;
                posAttr.array[j*3+1] += velAttr.array[j*3+1] * dt;
                posAttr.array[j*3+2] += velAttr.array[j*3+2] * dt;
            } else { posAttr.array[j*3] = 999; } // 寿命结束移走
        }
        posAttr.needsUpdate = true;
        
        // 透明度按最长存活粒子的寿命比例平滑衰减
        let maxLifeRatio = 0;
        for(let j=0; j<lifeAttr.count; j++) {
            const ratio = lifeAttr.array[j] / initLifeAttr.array[j];
            if(ratio > maxLifeRatio) maxLifeRatio = ratio;
        }
        ps.material.opacity = Math.pow(maxLifeRatio, 0.6); // 用幂函数让前期保持明亮，末期快速消散

        if(!alive) {
            scene.remove(ps); ps.geometry.dispose(); ps.material.dispose();
            particleSystems.splice(i, 1);
        }
    }
}

/** ------------------------------------------------------------------
 * 8. MediaPipe Hands 手势识别集成 & Swiping 逻辑
 * -----------------------------------------------------------------*/
const videoElement = document.getElementById('video-element');
const cursor = document.getElementById('cursor');
let handsModel = null;
let cameraUtils = null;

const mouse = new THREE.Vector2();
const raycaster = new THREE.Raycaster();

function calculateDistance(p1, p2) { return Math.sqrt((p1.x - p2.x)**2 + (p1.y - p2.y)**2); }

// Swiping 缓冲机制：确保手势必须保持几帧才能触发，防止误触
let swipingFramesBuffer = { left: 0, right: 0 };
const SWIPING_FRAME_THRESHOLD = 5;
let twoHandFrames = 0;

function onResults(results) {
    if(mode !== 'gesture') { cursor.style.display = 'none'; return; }

    // 双手张开 = 洗牌（需连续持续5帧防止误触）
    if (results.multiHandLandmarks && results.multiHandLandmarks.length >= 2) {
        const isHandOpen = (lm) =>
            lm[8].y < lm[6].y && lm[12].y < lm[10].y &&
            lm[16].y < lm[14].y && lm[20].y < lm[18].y;
        if (isHandOpen(results.multiHandLandmarks[0]) && isHandOpen(results.multiHandLandmarks[1])) {
            twoHandFrames++;
            if (twoHandFrames === 5) shuffleDeck(); // 持续5帧后触发一次
        } else {
            twoHandFrames = 0;
        }
        // 双手入镜时隐藏光标，但不 return，让后续单手逻辑继续
        cursor.style.display = 'none';
        return;
    }
    twoHandFrames = 0;

    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        const landmarks = results.multiHandLandmarks[0]; // 只取第一只手
        
        // 映射食指指尖 (8) 到屏幕坐标系 (镜像反转)
        const indexTip = landmarks[8];
        const screenX = (1 - indexTip.x) * window.innerWidth;
        const screenY = indexTip.y * window.innerHeight;
        
        cursor.style.display = 'block';
        cursor.style.left = `${screenX}px`;
        cursor.style.top = `${screenY}px`;

        // 射线检测：用于手势悬停反馈
        mouse.x = (screenX / window.innerWidth) * 2 - 1;
        mouse.y = -(screenY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);
        const focusMesh = cardManager.getCurrentMesh();
        const intersects = focusMesh ? raycaster.intersectObject(focusMesh) : [];
        const isHit = intersects.length > 0;

        // 手势判断逻辑
        const thumbTip = landmarks[4];
        const indexJoint = landmarks[5]; // 食指根部关节
        const handRoot = landmarks[0];   // 手腕根部

        const pinchDist = calculateDistance(indexTip, thumbTip);
        
        // 判断握拳: 食指、中指、无名指、小指指尖(8,12,16,20)是否低于其第二个关节(6,10,14,18)
        const isFist = landmarks[8].y > landmarks[6].y && 
                       landmarks[12].y > landmarks[10].y && 
                       landmarks[16].y > landmarks[14].y && 
                       landmarks[20].y > landmarks[18].y;

        // 判断张开手掌 (Idle): 保持原来逻辑作为闲置状态
        const isOpen = landmarks[8].y < landmarks[6].y && 
                       landmarks[12].y < landmarks[10].y && 
                       landmarks[16].y < landmarks[14].y && 
                       pinchDist > 0.08;

        // --- 核心修复：实现 Swiping 向左/向右滑动挑选逻辑 ---
        // 指向判断：食指伸出，其他手指弯曲，且拇指不接近食指。
        const isPointing = landmarks[8].y < landmarks[6].y && 
                          landmarks[12].y > landmarks[10].y && 
                          landmarks[16].y > landmarks[14].y && 
                          pinchDist > 0.1;
        
        cursor.className = '';

        if (isPointing && state === 'idle') {
            // 通过判断食指指尖(8)和手根部关节(5)的相对 X 轴位置来粗略判断方向 (镜像反转)
            const isPointingLeft = indexTip.x > indexJoint.x; 
            const isPointingRight = indexTip.x < indexJoint.x;
            
            if(isPointingLeft) {
                swipingFramesBuffer.left++; swipingFramesBuffer.right = 0;
                cursor.classList.add('swiping-left');
                if(swipingFramesBuffer.left > SWIPING_FRAME_THRESHOLD) cardManager.swipeLeft();
            } else if (isPointingRight) {
                swipingFramesBuffer.right++; swipingFramesBuffer.left = 0;
                cursor.classList.add('swiping-right');
                if(swipingFramesBuffer.right > SWIPING_FRAME_THRESHOLD) cardManager.swipeRight();
            } else {
                cardManager.endSwiping();
            }

        } else if (isFist) {
            cursor.classList.add('fist');
            if(state === 'grabbing') handleConfirm();

        } else if (pinchDist < 0.04) { // PINCH
            cursor.classList.add('pinching');
            if(state !== 'swiping') handleGrab(); // 捏合不切牌
            
        } else if (isOpen) {
             cardManager.endSwiping(); // 张开手掌结束Swiping
             if(isHit) { /* 悬停高亮逻辑可以在这里添加 */ } 
        } else {
            // 默认闲置或手部弯曲
             cardManager.endSwiping(); handleRelease();
        }
    } else {
        cursor.style.display = 'none';
        cardManager.endSwiping(); handleRelease(); // 手离开画面
    }
}

async function initMediaPipe() {
    if(handsModel) return; // 已初始化
    const loading = document.getElementById('loading');
    loading.style.display = 'block';
    
    try {
        handsModel = new Hands({locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
        }});
        handsModel.setOptions({
            maxNumHands: 2, modelComplexity: 1,
            minDetectionConfidence: 0.6, minTrackingConfidence: 0.6
        });
        handsModel.onResults(onResults);

        cameraUtils = new Camera(videoElement, {
            onFrame: async () => { await handsModel.send({image: videoElement}); },
            width: 640, height: 480
        });
        await cameraUtils.start();
        loading.style.display = 'none';
    } catch(err) {
        console.error(err);
        loading.innerText = "摄像头接入神秘星空失败，已切换为鼠标模式。";
        setTimeout(() => { loading.style.display='none'; switchMode('mouse'); }, 3000);
    }
}

/** ------------------------------------------------------------------
 * 9. UI 与 鼠标模式交互
 * -----------------------------------------------------------------*/
function showInfo(data, isReversed) {
    const panel = document.getElementById('info-panel');
    const title = document.getElementById('info-title');
    const desc = document.getElementById('info-desc');
    const descEn = document.getElementById('info-desc-en');
    title.innerText = `${data.name}  ${isReversed ? '【逆位】' : '【正位】'}`;
    title.style.color = isReversed ? '#c8645a' : '#e8d5b0';
    desc.innerText = isReversed ? data.reversed : data.upright;
    if (descEn) descEn.innerText = isReversed ? (data.reversedEn || '') : (data.uprightEn || '');
    panel.style.opacity = 1;
}
function hideInfo() { document.getElementById('info-panel').style.opacity = 0; }
function logHistory(data, isReversed) {
    const list = document.getElementById('history-list');
    const div = document.createElement('div');
    div.className = `history-item ${isReversed ? 'reversed' : ''}`;
    div.innerHTML = `<strong>${data.name}</strong> ${isReversed ? '(逆位)' : '(正位)'} <br>
                     <span>抽取时间：${new Date().toLocaleTimeString()}</span>`;
    list.insertBefore(div, list.firstChild);
}

// 鼠标模式的Raycaster切牌和抓取 logic (模仿视频)
window.addEventListener('mousemove', (e) => {
    if(mode !== 'mouse' || !cardManager.isInitialized) return;
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
});
window.addEventListener('click', () => { // 单击抓取
    if(mode !== 'mouse' || state === 'grabbing') return;
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObject(cardManager.getCurrentMesh());
    if(intersects.length > 0) handleGrab();
});
window.addEventListener('dblclick', () => { // 双击确认 (识别为 FIST)
    if(mode === 'mouse' && state === 'grabbing') handleConfirm();
});

// 鼠标模式左右切牌快捷键 (A/D)
window.addEventListener('keydown', (e) => {
    if(mode !== 'mouse') return;
    if(e.code === 'KeyD') cardManager.swipeLeft();
    if(e.code === 'KeyA') cardManager.swipeRight();
    if(e.code === 'KeyS') shuffleDeck();
});
window.addEventListener('keyup', (e) => { if(mode==='mouse' && (e.code==='KeyA' || e.code==='KeyD')) cardManager.endSwiping(); });

// --- 模式切换按钮 ---
const btnMouse = document.getElementById('btn-mouse');
const btnGesture = document.getElementById('btn-gesture');
function switchMode(newMode) {
    mode = newMode;
    if(mode === 'mouse') {
        btnMouse.classList.add('active'); btnGesture.classList.remove('active');
        if(cameraUtils) { cameraUtils.stop(); }
    } else {
        btnGesture.classList.add('active'); btnMouse.classList.remove('active');
        initMediaPipe();
    }
    handleRelease(); // 重置状态
}
btnMouse.addEventListener('click', () => switchMode('mouse'));
btnGesture.addEventListener('click', () => switchMode('gesture'));

// --- 主题切换 ---
function switchTheme(t) {
    theme = t;
    document.body.classList.toggle('sacred', t === 'sacred');
    document.getElementById('btn-dark').classList.toggle('active', t === 'dark');
    document.getElementById('btn-sacred').classList.toggle('active', t === 'sacred');
}
document.getElementById('btn-dark').addEventListener('click', () => switchTheme('dark'));
document.getElementById('btn-sacred').addEventListener('click', () => switchTheme('sacred'));

// 初始化模式
switchMode('gesture');

// --- 响应窗口调整 ---
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    resizeCanvas();
});