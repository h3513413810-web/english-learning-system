// 项目管理离线版 · app-modules.js
// 与 index.html 同文件夹的 assets/ 里, 保持在一起打开; 拆出来是为了让开屏先显示, 不再白屏等全部脚本。
/* 模块数据: 计算机速记 / 听力 / 写作模板 / 口语跟读 / 高数计算 / 证明题 */
var MOD_COMP = [
{ id: "keys", title: "快捷键速记", sub: "Windows 与 Office 高频快捷键",
  cards: [["Ctrl + C / V / X","复制 / 粘贴 / 剪切"],["Ctrl + Z / Y","撤销 / 重做"],["Ctrl + S","保存"],["Ctrl + A","全选"],["Ctrl + F / H","查找 / 替换"],["Alt + Tab","切换窗口"],["Win + D","显示桌面"],["Win + E","打开文件资源管理器"],["Ctrl + Shift + Esc","打开任务管理器"],["F2","重命名"],["Ctrl + P","打印"],["Alt + F4","关闭当前窗口"]],
  quiz: [
    { q: "撤销上一步操作的快捷键是？", options: ["Ctrl + Y", "Ctrl + Z", "Ctrl + X", "Ctrl + A"], answer: 1, explain: "Ctrl+Z 撤销，Ctrl+Y 是重做（恢复撤销）。" },
    { q: "快速打开任务管理器用？", options: ["Win + D", "Alt + Tab", "Ctrl + Shift + Esc", "F2"], answer: 2, explain: "Ctrl+Shift+Esc 直接打开任务管理器。" },
    { q: "查找并替换的快捷键是？", options: ["Ctrl + F", "Ctrl + H", "Ctrl + G", "Ctrl + R"], answer: 1, explain: "Ctrl+F 只查找，Ctrl+H 是替换。" },
    { q: "Win + E 打开的是？", options: ["设置", "文件资源管理器", "浏览器", "任务管理器"], answer: 1, explain: "E 是 Explorer，文件资源管理器。" } ] },
{ id: "base", title: "进制换算", sub: "二、八、十、十六进制互转",
  cards: [["二进制转十进制","按权展开：1011₂ = 8+0+2+1 = 11"],["十进制转二进制","除 2 取余，逆序读：13 → 1101₂"],["十六进制数码","0-9, A=10, B=11, C=12, D=13, E=14, F=15"],["二进制转十六进制","从右每 4 位一组：1111₂ = F"],["1 Byte","= 8 bit"],["1 KB","= 1024 B（逐级乘 1024）"],["ASCII：A / a / 0","65 / 97 / 48，大小写差 32"],["原码/反码/补码","正数三码相同；负数补码 = 反码 + 1"]],
  quiz: [
    { q: "二进制 1010 等于十进制多少？", options: ["8", "10", "12", "5"], answer: 1, explain: "1010₂ = 8+0+2+0 = 10。" },
    { q: "十进制 13 转二进制是？", options: ["1011", "1101", "1110", "1001"], answer: 1, explain: "13 = 8+4+0+1 → 1101₂。" },
    { q: "十六进制 2F 等于十进制？", options: ["31", "47", "45", "215"], answer: 1, explain: "2×16 + 15 = 47。" },
    { q: "2 GB 等于多少 MB？", options: ["2000 MB", "2048 MB", "1024 MB", "256 MB"], answer: 1, explain: "1 GB = 1024 MB，2 GB = 2048 MB。" } ] },
{ id: "office", title: "Office 高频", sub: "Word / Excel / PowerPoint 考点",
  cards: [["Excel 求和","=SUM(A1:A10)"],["Excel 平均","=AVERAGE(A1:A10)"],["Excel 条件判断","=IF(条件, 真值, 假值)"],["Excel 计数","=COUNT 数值个数；COUNTA 非空个数"],["绝对引用","$A$1 复制公式时不变；A1 会相对变化"],["Word 分节/分页","Ctrl + Enter 插入分页符"],["Excel 排序筛选","数据选项卡；筛选不删数据只隐藏"],["PPT 放映","F5 从头放映；Shift+F5 从当前页"],["Word 页眉页脚","插入选项卡；首页不同可单独设置"],["Excel 填充柄","拖动单元格右下角小方块复制/递增"]],
  quiz: [
    { q: "Excel 中求 A1 到 A10 平均值的公式是？", options: ["=SUM(A1:A10)", "=AVERAGE(A1:A10)", "=COUNT(A1:A10)", "=MAX(A1:A10)"], answer: 1, explain: "AVERAGE 是平均值函数。" },
    { q: "公式中 $A$1 表示？", options: ["相对引用", "绝对引用", "混合引用", "错误引用"], answer: 1, explain: "行列都加 $ 是绝对引用，复制时不变。" },
    { q: "PPT 从当前幻灯片开始放映按？", options: ["F5", "Shift + F5", "Ctrl + F5", "Alt + F5"], answer: 1, explain: "F5 从头，Shift+F5 从当前页。" },
    { q: "Word 中插入分页符的快捷键是？", options: ["Ctrl + Enter", "Shift + Enter", "Alt + Enter", "Enter 两次"], answer: 0, explain: "Ctrl+Enter 分页；Shift+Enter 是换行不分段。" } ] },
{ id: "netdb", title: "网络与数据库", sub: "网络基础、数据库高频考点",
  cards: [["OSI 七层","物数网输会表应（物理→应用）"],["TCP / UDP","TCP 可靠面向连接；UDP 快不可靠"],["IP 地址","IPv4 32 位，点分十进制，如 192.168.1.1"],["DNS","域名解析：把域名翻译成 IP"],["HTTP / HTTPS","80 / 443 端口；HTTPS 加密"],["数据库三级模式","外模式、概念模式、内模式"],["主键","唯一标识一条记录，不能为空"],["SQL 查询","SELECT 列 FROM 表 WHERE 条件"],["SQL 增删改","INSERT / DELETE / UPDATE"],["关系运算","选择（行）、投影（列）、连接"]],
  quiz: [
    { q: "把域名翻译成 IP 地址的是？", options: ["DHCP", "DNS", "FTP", "SMTP"], answer: 1, explain: "DNS 是域名系统，负责域名解析。" },
    { q: "下列哪种协议是可靠传输？", options: ["UDP", "TCP", "IP", "ICMP"], answer: 1, explain: "TCP 面向连接、可靠；UDP 不保证到达。" },
    { q: "SQL 中查询数据用哪个语句？", options: ["INSERT", "UPDATE", "SELECT", "DELETE"], answer: 2, explain: "SELECT 查询，INSERT 插入，UPDATE 修改，DELETE 删除。" },
    { q: "主键的特点是？", options: ["可以重复", "可以为空", "唯一且非空", "必须是数字"], answer: 2, explain: "主键唯一标识记录，不能重复、不能为空。" } ] }
];

var MOD_LISTEN = [
{ id: "l1", title: "校园对话：借书", level: "基础", lines: [
  ["W", "Excuse me, can I borrow this dictionary?"],
  ["M", "Sure. You can keep it for two weeks."],
  ["W", "Great. Do I need to show my student card?"],
  ["M", "Yes, please. And remember to return it on time."],
  ["W", "What if I need it for a longer time?"],
  ["M", "You can renew it online before it is due."],
  ["W", "That is convenient. Where can I find English novels?"],
  ["M", "On the third floor, near the window."],
  ["W", "Thank you very much for your help."],
  ["M", "You are welcome. Enjoy your reading."] ],
  dict: { text: "You can keep it for two weeks.", blank: "two weeks", hint: "借多久？" },
  quiz: [
    { q: "What does the woman want to borrow?", options: ["A notebook", "A dictionary", "A student card", "A magazine"], optZh: ["笔记本", "词典", "学生卡", "杂志"], answer: 1, explain: "第一句 can I borrow this dictionary，借词典。" },
    { q: "How long can she keep it?", options: ["Two days", "One week", "Two weeks", "One month"], optZh: ["两天", "一周", "两周", "一个月"], answer: 2, explain: "keep it for two weeks，两周。" },
    { q: "Where are the English novels?", options: ["On the first floor", "Near the door", "On the third floor", "In the office"], optZh: ["一楼", "门边", "三楼", "办公室"], answer: 2, explain: "On the third floor, near the window，三楼窗边。" } ] },
{ id: "l2", title: "日常对话：天气与计划", level: "基础", lines: [
  ["M", "It looks like rain. Shall we take an umbrella?"],
  ["W", "Good idea. The weather report said it would rain in the afternoon."],
  ["M", "Then let's go to the library instead of the park."],
  ["W", "OK. I need to review my English notes anyway."],
  ["M", "We can also finish our homework there."],
  ["W", "Yes, and the library is quiet and warm."],
  ["M", "Shall we meet at the school gate at two?"],
  ["W", "Two o'clock is fine. Don't forget your notebook."],
  ["M", "I won't. See you then."] ],
  dict: { text: "The weather report said it would rain in the afternoon.", blank: "in the afternoon", hint: "什么时候下雨？" },
  quiz: [
    { q: "What will they take?", options: ["A coat", "An umbrella", "A map", "Some food"], optZh: ["外套", "雨伞", "地图", "食物"], answer: 1, explain: "Shall we take an umbrella，带雨伞。" },
    { q: "Where will they go instead?", options: ["The park", "The library", "Home", "The cinema"], optZh: ["公园", "图书馆", "家", "电影院"], answer: 1, explain: "go to the library instead of the park，去图书馆。" },
    { q: "When will they meet?", options: ["At one", "At two", "At three", "At four"], optZh: ["一点", "两点", "三点", "四点"], answer: 1, explain: "meet at the school gate at two，两点校门口见。" } ] },
{ id: "l3", title: "短文：我的学习习惯", level: "强化", lines: [
  ["N", "I get up at six every morning and read English for thirty minutes."],
  ["N", "After breakfast, I review the words I learned yesterday."],
  ["N", "In class, I listen carefully and take notes."],
  ["N", "After school, I finish my homework before dinner."],
  ["N", "In the evening, I do some exercises and check my mistakes."],
  ["N", "I write the wrong answers in a small notebook."],
  ["N", "Every Sunday, I read my notebook again."],
  ["N", "Step by step, my English is getting better."] ],
  dict: { text: "I review the words I learned yesterday.", blank: "learned yesterday", hint: "复习哪些单词？" },
  quiz: [
    { q: "When does the speaker read English?", options: ["At night", "In the morning", "After lunch", "On weekends"], optZh: ["晚上", "早上", "午饭后", "周末"], answer: 1, explain: "get up at six and read English，早上读。" },
    { q: "What does the speaker do in the evening?", options: ["Watch TV", "Play games", "Do exercises and check mistakes", "Go shopping"], optZh: ["看电视", "玩游戏", "做练习查错题", "购物"], answer: 2, explain: "In the evening, I do some exercises and check my mistakes。" },
    { q: "Where does the speaker write wrong answers?", options: ["On the wall", "In a notebook", "On the phone", "In a letter"], optZh: ["墙上", "笔记本里", "手机上", "信里"], answer: 1, explain: "write the wrong answers in a small notebook。" } ] },
{ id: "l4", title: "对话：问路", level: "基础", lines: [
  ["W", "Excuse me, how can I get to the railway station?"],
  ["M", "Go straight along this road and turn left at the second crossing."],
  ["W", "Is it far from here?"],
  ["M", "No, about ten minutes' walk. You can't miss it."],
  ["W", "Is there a bus stop near the station?"],
  ["M", "Yes, bus number twelve stops right in front of it."],
  ["W", "That is good. I have a heavy bag with me."],
  ["M", "Then taking the bus is a better idea."],
  ["W", "Thank you. You are very kind."],
  ["M", "No problem. Have a nice trip."] ],
  dict: { text: "Turn left at the second crossing.", blank: "second crossing", hint: "在第几个路口左转？" },
  quiz: [
    { q: "Where does the woman want to go?", options: ["The bus stop", "The railway station", "The airport", "The hospital"], optZh: ["公交站", "火车站", "机场", "医院"], answer: 1, explain: "how can I get to the railway station，去火车站。" },
    { q: "How long does it take to walk there?", options: ["Five minutes", "Ten minutes", "Twenty minutes", "Half an hour"], optZh: ["五分钟", "十分钟", "二十分钟", "半小时"], answer: 1, explain: "about ten minutes' walk，步行约十分钟。" },
    { q: "Which bus stops in front of the station?", options: ["Number two", "Number ten", "Number twelve", "Number twenty"], optZh: ["2路", "10路", "12路", "20路"], answer: 2, explain: "bus number twelve，12路公交。" } ] },
{ id: "l5", title: "短文：健康生活", level: "强化", lines: [
  ["N", "Many students stay up late and feel tired in class."],
  ["N", "Doctors suggest sleeping at least seven hours every night."],
  ["N", "Regular exercise also helps us study better."],
  ["N", "We should eat more vegetables and less fast food."],
  ["N", "Drinking enough water is important too."],
  ["N", "When we feel stressed, we can take a walk outside."],
  ["N", "A healthy body is the foundation of good study."],
  ["N", "So let us take care of ourselves every day."] ],
  dict: { text: "Doctors suggest sleeping at least seven hours every night.", blank: "seven hours", hint: "至少睡多久？" },
  quiz: [
    { q: "Why do many students feel tired in class?", options: ["They exercise too much", "They stay up late", "They eat too little", "They study too hard"], optZh: ["锻炼太多", "熬夜", "吃太少", "学习太努力"], answer: 1, explain: "stay up late and feel tired，熬夜导致累。" },
    { q: "What is the foundation of good study?", options: ["Good books", "A healthy body", "A quiet room", "More time"], optZh: ["好书", "健康的身体", "安静的房间", "更多时间"], answer: 1, explain: "A healthy body is the foundation，健康身体是基础。" },
    { q: "What can we do when we feel stressed?", options: ["Stay up late", "Take a walk outside", "Eat fast food", "Skip class"], optZh: ["熬夜", "出去散步", "吃快餐", "逃课"], answer: 1, explain: "take a walk outside，出去散步减压。" } ] },
{ id: "l6", title: "对话：兼职面试", level: "冲刺", lines: [
  ["M", "Why do you want this part-time job?"],
  ["W", "I want to gain some work experience and improve my communication skills."],
  ["M", "Can you work on weekends?"],
  ["W", "Yes, I am free on Saturdays and Sundays."],
  ["M", "Have you ever worked in a shop before?"],
  ["W", "Yes, I helped in a bookstore last summer."],
  ["M", "Good. We need someone who is patient and careful."],
  ["W", "I think I can do the job well."],
  ["M", "We will call you this Friday. Thank you for coming."],
  ["W", "Thank you. I hope to hear from you soon."] ],
  dict: { text: "I want to gain some work experience.", blank: "work experience", hint: "想获得什么？" },
  quiz: [
    { q: "Why does the woman want the job?", options: ["For money only", "For experience and skills", "To meet friends", "To travel"], optZh: ["只为钱", "为经验和技能", "交朋友", "旅行"], answer: 1, explain: "gain work experience and improve communication skills。" },
    { q: "When can she work?", options: ["On weekdays", "On weekends", "Every evening", "Only on Mondays"], optZh: ["工作日", "周末", "每天晚上", "只周一"], answer: 1, explain: "free on Saturdays and Sundays，周末有空。" },
    { q: "Where did she work last summer?", options: ["In a restaurant", "In a bookstore", "In a school", "In a hotel"], optZh: ["餐馆", "书店", "学校", "酒店"], answer: 1, explain: "helped in a bookstore last summer，去年夏天在书店帮忙。" } ] },
{ id: "l7", title: "对话：看医生", level: "基础", lines: [
  ["M", "Good morning, doctor. I have a bad cold."],
  ["W", "When did it start?"],
  ["M", "Two days ago. I cough a lot at night."],
  ["W", "Let me take your temperature first."],
  ["M", "Is it serious?"],
  ["W", "Not really. You have a slight fever."],
  ["M", "Do I need to stay in hospital?"],
  ["W", "No. Take this medicine three times a day and rest at home."],
  ["M", "Can I go to school tomorrow?"],
  ["W", "You had better rest for two days. Drink more water."] ],
  dict: { text: "Take this medicine three times a day.", blank: "three times a day", hint: "一天吃几次药？" },
  quiz: [
    { q: "What is wrong with the man?", options: ["A headache", "A bad cold", "A toothache", "A broken leg"], optZh: ["头疼", "重感冒", "牙疼", "腿骨折"], answer: 1, explain: "I have a bad cold，重感冒。" },
    { q: "How often should he take the medicine?", options: ["Once a day", "Twice a day", "Three times a day", "Four times a day"], optZh: ["一天一次", "一天两次", "一天三次", "一天四次"], answer: 2, explain: "three times a day，一天三次。" },
    { q: "What does the doctor ask him to do?", options: ["Stay in hospital", "Rest at home", "Go to school", "Do more exercise"], optZh: ["住院", "在家休息", "去上学", "多锻炼"], answer: 1, explain: "rest at home，在家休息两天。" } ] },
{ id: "l8", title: "对话：购物", level: "基础", lines: [
  ["W", "Excuse me, how much is this blue shirt?"],
  ["M", "It is eighty yuan. But today it is on sale."],
  ["W", "How much is it now?"],
  ["M", "Only sixty yuan. Would you like to try it on?"],
  ["W", "Yes, please. Where is the fitting room?"],
  ["M", "Over there, next to the shoes."],
  ["W", "It fits me well. I will take it."],
  ["M", "Would you like anything else?"],
  ["W", "No, thanks. Here is the money."],
  ["M", "Thank you. Here is your change."] ],
  dict: { text: "It is eighty yuan, but today it is on sale.", blank: "on sale", hint: "今天有什么优惠？" },
  quiz: [
    { q: "How much is the shirt today?", options: ["Eighty yuan", "Sixty yuan", "Sixteen yuan", "Eighteen yuan"], optZh: ["80元", "60元", "16元", "18元"], answer: 1, explain: "Only sixty yuan，今天只要60元。" },
    { q: "Where is the fitting room?", options: ["Next to the shoes", "Near the door", "On the second floor", "Behind the desk"], optZh: ["鞋子旁边", "门边", "二楼", "柜台后面"], answer: 0, explain: "next to the shoes，在鞋子旁边。" },
    { q: "Does the shirt fit the woman?", options: ["No, it is too big", "No, it is too small", "Yes, it fits well", "She does not try it"], optZh: ["太大了", "太小了", "很合身", "她没试"], answer: 2, explain: "It fits me well，很合身。" } ] },
{ id: "l9", title: "对话：订餐", level: "基础", lines: [
  ["M", "Hello, I would like to book a table for two."],
  ["W", "Sure. What time will you come?"],
  ["M", "At seven this evening, please."],
  ["W", "Would you like a table near the window?"],
  ["M", "Yes, that would be nice."],
  ["W", "May I have your name and phone number?"],
  ["M", "My name is Tom Brown. My number is five five five, one two three four."],
  ["W", "Thank you, Mr. Brown. We will keep the table for you."],
  ["M", "Great. See you at seven."] ],
  dict: { text: "I would like to book a table for two.", blank: "a table for two", hint: "订几人的桌？" },
  quiz: [
    { q: "How many people is the table for?", options: ["One", "Two", "Three", "Four"], optZh: ["一人", "两人", "三人", "四人"], answer: 1, explain: "a table for two，两人桌。" },
    { q: "What time will they come?", options: ["At six", "At seven", "At eight", "At nine"], optZh: ["六点", "七点", "八点", "九点"], answer: 1, explain: "At seven this evening，今晚七点。" },
    { q: "Where does the man want to sit?", options: ["Near the door", "Near the window", "In the corner", "Outside"], optZh: ["门边", "窗边", "角落", "外面"], answer: 1, explain: "a table near the window，窗边的桌子。" } ] },
{ id: "l10", title: "对话：课程与考试", level: "强化", lines: [
  ["W", "Have you finished your math homework?"],
  ["M", "Not yet. The last problem is really hard."],
  ["W", "I can help you after class if you like."],
  ["M", "That would be great. When is the math exam?"],
  ["W", "Next Monday morning. We still have four days."],
  ["M", "I plan to review one chapter every day."],
  ["W", "Good plan. Don't forget the formulas on page fifty."],
  ["M", "Thanks for reminding me. Let's study together tonight."],
  ["W", "OK. Meet me in the classroom at seven."] ],
  dict: { text: "I plan to review one chapter every day.", blank: "one chapter every day", hint: "复习计划是什么？" },
  quiz: [
    { q: "Why hasn't the man finished his homework?", options: ["He forgot it", "The last problem is hard", "He was ill", "He lost his book"], optZh: ["他忘了", "最后一题很难", "他病了", "书丢了"], answer: 1, explain: "The last problem is really hard，最后一题很难。" },
    { q: "When is the math exam?", options: ["This Friday", "Next Monday morning", "Next Sunday", "Tomorrow"], optZh: ["这周五", "下周一上午", "下周日", "明天"], answer: 1, explain: "Next Monday morning，下周一上午。" },
    { q: "Where will they study tonight?", options: ["In the library", "At home", "In the classroom", "In the park"], optZh: ["图书馆", "家里", "教室", "公园"], answer: 2, explain: "Meet me in the classroom at seven，七点教室见。" } ] },
{ id: "l11", title: "短文：我的家乡", level: "强化", lines: [
  ["N", "My hometown is a small city near the river."],
  ["N", "There are green mountains around it."],
  ["N", "In spring, flowers open everywhere and the air is fresh."],
  ["N", "People there are friendly and helpful."],
  ["N", "When I was young, I often played by the river."],
  ["N", "Now I study in a big city far from home."],
  ["N", "I miss my hometown very much."],
  ["N", "I hope to go back and work there one day."] ],
  dict: { text: "My hometown is a small city near the river.", blank: "near the river", hint: "家乡在哪里？" },
  quiz: [
    { q: "Where is the speaker's hometown?", options: ["Near the sea", "Near the river", "In the desert", "On an island"], optZh: ["海边", "河边", "沙漠里", "岛上"], answer: 1, explain: "a small city near the river，河边的小城。" },
    { q: "What are the people there like?", options: ["Busy", "Friendly and helpful", "Quiet", "Rich"], optZh: ["忙碌", "友好热心", "安静", "富有"], answer: 1, explain: "friendly and helpful，友好又乐于助人。" },
    { q: "What does the speaker hope to do one day?", options: ["Travel abroad", "Go back and work there", "Buy a house in the big city", "Open a shop"], optZh: ["出国旅行", "回去工作", "在大城市买房", "开店"], answer: 1, explain: "go back and work there one day，将来回去工作。" } ] },
{ id: "l12", title: "对话：运动与爱好", level: "基础", lines: [
  ["M", "Do you like playing basketball?"],
  ["W", "Yes, I play with my friends every Saturday."],
  ["M", "I prefer running. I run in the park every morning."],
  ["W", "How long do you run each time?"],
  ["M", "About thirty minutes. It keeps me healthy."],
  ["W", "Maybe I should try running too."],
  ["M", "You can join me tomorrow morning at six."],
  ["W", "Six is a little early, but I will try."],
  ["M", "Great. Remember to wear comfortable shoes."] ],
  dict: { text: "I run in the park every morning.", blank: "every morning", hint: "什么时候跑步？" },
  quiz: [
    { q: "When does the woman play basketball?", options: ["Every day", "Every Saturday", "Every Sunday", "Every morning"], optZh: ["每天", "每周六", "每周日", "每天早上"], answer: 1, explain: "every Saturday，每周六打篮球。" },
    { q: "How long does the man run each time?", options: ["Ten minutes", "Twenty minutes", "Thirty minutes", "One hour"], optZh: ["10分钟", "20分钟", "30分钟", "1小时"], answer: 2, explain: "About thirty minutes，大约30分钟。" },
    { q: "What should the woman wear?", options: ["A hat", "Comfortable shoes", "A coat", "Glasses"], optZh: ["帽子", "舒服的鞋", "外套", "眼镜"], answer: 1, explain: "wear comfortable shoes，穿舒服的鞋。" } ] },
{ id: "l13", title: "对话：旅行计划", level: "强化", lines: [
  ["W", "Where are you going this summer holiday?"],
  ["M", "I am going to visit my uncle in the countryside."],
  ["W", "How will you get there?"],
  ["M", "By train. It takes about three hours."],
  ["W", "What will you do there?"],
  ["M", "I will help him pick apples and feed the chickens."],
  ["W", "That sounds interesting. Take some photos for me."],
  ["M", "Sure. I will also bring you some fresh apples."],
  ["W", "Thank you. Have a good trip!"] ],
  dict: { text: "It takes about three hours by train.", blank: "about three hours", hint: "火车要多久？" },
  quiz: [
    { q: "Who will the man visit?", options: ["His friend", "His uncle", "His teacher", "His sister"], optZh: ["朋友", "叔叔", "老师", "姐姐"], answer: 1, explain: "visit my uncle，去看叔叔。" },
    { q: "How will he get there?", options: ["By bus", "By car", "By train", "By plane"], optZh: ["公交", "汽车", "火车", "飞机"], answer: 2, explain: "By train，坐火车约三小时。" },
    { q: "What will he bring for the woman?", options: ["Photos only", "Fresh apples", "Chickens", "A book"], optZh: ["只有照片", "新鲜苹果", "鸡", "一本书"], answer: 1, explain: "bring you some fresh apples，带新鲜苹果。" } ] },
{ id: "l14", title: "短文：网络学习", level: "冲刺", lines: [
  ["N", "Online learning has become popular among college students."],
  ["N", "Students can watch lessons at home at any time."],
  ["N", "They can also ask teachers questions on the Internet."],
  ["N", "However, online learning needs strong self-control."],
  ["N", "Some students play games instead of studying."],
  ["N", "To learn well, we should make a clear plan."],
  ["N", "We should also take notes and review them often."],
  ["N", "Used in the right way, the Internet is a good teacher."] ],
  dict: { text: "Online learning needs strong self-control.", blank: "strong self-control", hint: "网上学习需要什么？" },
  quiz: [
    { q: "What can students do online?", options: ["Only play games", "Watch lessons and ask questions", "Sleep in class", "Borrow books"], optZh: ["只能玩游戏", "看课和提问", "上课睡觉", "借书"], answer: 1, explain: "watch lessons at home, ask teachers questions。" },
    { q: "What does online learning need?", options: ["More money", "Strong self-control", "A big classroom", "New books"], optZh: ["更多钱", "强自制力", "大教室", "新书"], answer: 1, explain: "needs strong self-control，需要强自制力。" },
    { q: "What is the speaker's advice?", options: ["Give up online learning", "Make a plan and review notes", "Study all night", "Never use the Internet"], optZh: ["放弃网课", "做计划复习笔记", "通宵学习", "不用网络"], answer: 1, explain: "make a clear plan, take notes and review them often。" } ] }
];

var MOD_WRITE = [
{ id: "open", title: "作文开头句", sub: "引出话题，表明观点",
  sents: [
    ["With the development of society, more and more people pay attention to health.", "随着社会发展，越来越多的人关注健康。"],
    ["In recent years, online learning has become very popular among students.", "近年来，在线学习在学生中非常流行。"],
    ["As far as I am concerned, reading is one of the best ways to learn.", "就我而言，阅读是最好的学习方式之一。"],
    ["It is widely believed that practice makes perfect.", "人们普遍认为，熟能生巧。"],
    ["Nowadays, many college students choose to take part-time jobs.", "如今，许多大学生选择做兼职。"],
    ["When it comes to success, hard work plays an important role.", "谈到成功，努力起着重要作用。"] ],
  quiz: [
    { q: "With the ______ of society, people's life has changed a lot.", options: ["develop", "development", "developed", "developing"], answer: 1, explain: "the 后面跟名词 development。" },
    { q: "As far as I am ______, exercise is necessary every day.", options: ["concern", "concerned", "concerning", "concerns"], answer: 1, explain: "固定搭配 as far as I am concerned，就我而言。" },
    { q: "It is widely ______ that honesty is the best policy.", options: ["believe", "believed", "believing", "believes"], answer: 1, explain: "It is believed that... 人们认为，被动结构。" } ] },
{ id: "body", title: "论证与举例句", sub: "分点论述，有理有据",
  sents: [
    ["First of all, it can help us save a lot of time.", "首先，它能帮我们节省大量时间。"],
    ["What's more, it is good for our health.", "此外，它对我们的健康有益。"],
    ["For example, many students review their lessons every day.", "例如，许多学生每天复习功课。"],
    ["On the one hand, it is convenient; on the other hand, it may waste time.", "一方面它方便；另一方面它可能浪费时间。"],
    ["As a result, his English has improved greatly.", "结果，他的英语有了很大进步。"],
    ["In my opinion, we should make a plan and stick to it.", "在我看来，我们应该制定计划并坚持下去。"] ],
  quiz: [
    { q: "______ the one hand, reading is fun; on the other hand, it takes time.", options: ["In", "On", "At", "For"], answer: 1, explain: "固定搭配 on the one hand... on the other hand..." },
    { q: "He worked hard. As a ______, he passed the exam.", options: ["result", "reason", "cause", "matter"], answer: 0, explain: "as a result 结果；as a reason 不是固定搭配。" },
    { q: "We should make a plan and stick ______ it.", options: ["at", "to", "with", "for"], answer: 1, explain: "stick to 坚持。" } ] },
{ id: "end", title: "作文结尾句", sub: "总结全文，升华主题",
  sents: [
    ["In conclusion, we should develop good habits from now on.", "总之，我们应该从现在起养成好习惯。"],
    ["All in all, health is more important than wealth.", "总的来说，健康比财富更重要。"],
    ["Only in this way can we achieve our goals.", "只有这样，我们才能实现目标。"],
    ["I believe that where there is a will, there is a way.", "我相信，有志者事竟成。"],
    ["Let's take action now and make our life better.", "让我们现在就行动起来，让生活更美好。"],
    ["In a word, practice is the key to success.", "一句话，练习是成功的关键。"] ],
  quiz: [
    { q: "Only in this way ______ we learn English well.", options: ["can", "we can", "could we to", "we could"], answer: 0, explain: "Only + 状语开头，部分倒装 can we。" },
    { q: "In ______, we should protect the environment.", options: ["conclude", "conclusion", "concluded", "concluding"], answer: 1, explain: "in conclusion 总之，名词。" },
    { q: "Where there is a will, there ______ a way.", options: ["is", "are", "be", "has"], answer: 0, explain: "there be 句型，a way 单数用 is。" } ] },
{ id: "trans", title: "翻译常用句式", sub: "汉译英高频结构",
  sents: [
    ["It takes me half an hour to get to school.", "我到学校要花半小时。（It takes sb. time to do）"],
    ["The more you practice, the better you will be.", "你练得越多，就会越好。（the more... the more...）"],
    ["He is too young to go to school.", "他太小了，还不能上学。（too...to...）"],
    ["Not only does he study hard, but he also helps others.", "他不但学习努力，还帮助别人。（not only 倒装）"],
    ["It is important for us to learn English well.", "学好英语对我们很重要。（It is adj. for sb. to do）"],
    ["I have been learning English for three years.", "我学英语已经三年了。（现在完成进行时）"] ],
  quiz: [
    { q: "It ______ me two hours to finish the work.", options: ["spends", "takes", "costs", "pays"], answer: 1, explain: "It takes sb. time to do sth. 固定句型。" },
    { q: "The harder you work, ______ you will get.", options: ["the more", "more", "the most", "most"], answer: 0, explain: "the + 比较级，the + 比较级。" },
    { q: "It is necessary ______ us to review every day.", options: ["of", "for", "to", "with"], answer: 1, explain: "It is adj. for sb. to do，用 for。" } ] }
];

var MOD_SPEAK = [
{ id: "daily", title: "日常交流", sub: "打招呼、感谢、告别",
  sents: [
    ["Good morning! How are you today?", "早上好！你今天怎么样？", "morning 重音在前，how are you 连读"],
    ["Thank you very much for your help.", "非常感谢你的帮助。", "thank you 中 th 咬舌"],
    ["Excuse me, could you say that again?", "不好意思，你能再说一遍吗？", "could you 弱读连读"],
    ["I am a student from Chongqing.", "我是来自重庆的一名学生。", "student 重音在前"],
    ["Nice to meet you. See you tomorrow.", "很高兴见到你。明天见。", "nice to 连读"],
    ["Sorry, I don't understand. Please speak slowly.", "对不起，我没听懂。请说慢一点。", "slowly 尾音拖长"] ] },
{ id: "travel", title: "旅行出行", sub: "问路、订票、点餐",
  sents: [
    ["Excuse me, where is the nearest bus stop?", "打扰一下，最近的公交站在哪？", "nearest 重音在前"],
    ["How much is a ticket to the city center?", "去市中心的票多少钱？", "how much 连读"],
    ["I would like a cup of tea, please.", "请给我一杯茶。", "would like 弱读"],
    ["Can you show me the way on the map?", "你能在地图上给我指一下路吗？", "show me 连读"],
    ["What time does the train leave?", "火车几点出发？", "what time 连读"],
    ["Thank you. That is very kind of you.", "谢谢，你太好了。", "kind of 连读"] ] },
{ id: "campus", title: "校园学习", sub: "课堂、图书馆、考试",
  sents: [
    ["Could you explain this question again?", "你能再讲一遍这道题吗？", "explain 重音在后"],
    ["I need to review my notes before the exam.", "考试前我需要复习笔记。", "review 重音在后"],
    ["Where can I find books about mathematics?", "我在哪能找到数学方面的书？", "mathematics 重音在 ma"],
    ["Let's study together in the library.", "我们一起在图书馆学习吧。", "together 重音在中间"],
    ["I have a question about this grammar point.", "我对这个语法点有个问题。", "grammar 重音在前"],
    ["Good luck with your exam tomorrow!", "祝你明天考试顺利！", "good luck 连读"] ] }
];

var MOD_CALC = [
{ id: "limit", title: "极限计算", sub: "重要极限、等价无穷小、洛必达", per: 60,
  probs: [
    { q: "lim (x→0) sinx / x = ?", options: ["0", "1", "∞", "不存在"], answer: 1, steps: ["第一重要极限：lim sinx/x = 1（x→0）。", "直接套用，答案 1。"] },
    { q: "lim (x→∞) (1 + 1/x)^x = ?", options: ["1", "e", "∞", "0"], answer: 1, steps: ["第二重要极限：lim (1+1/x)^x = e（x→∞）。"] },
    { q: "lim (x→0) (e^x − 1) / x = ?", options: ["0", "e", "1", "∞"], answer: 2, steps: ["等价无穷小：e^x − 1 ~ x（x→0）。", "原式 = lim x/x = 1。"] },
    { q: "lim (x→0) (1 − cosx) / x² = ?", options: ["1", "1/2", "0", "2"], answer: 1, steps: ["等价无穷小：1 − cosx ~ x²/2。", "原式 = lim (x²/2)/x² = 1/2。"] },
    { q: "lim (x→1) (x² − 1) / (x − 1) = ?", options: ["1", "2", "0", "∞"], answer: 1, steps: ["因式分解：x²−1 = (x−1)(x+1)。", "约去 (x−1)，得 lim (x+1) = 2。"] },
    { q: "lim (x→∞) (2x² + x) / (x² + 1) = ?", options: ["0", "1", "2", "∞"], answer: 2, steps: ["分子分母同除 x²：(2 + 1/x) / (1 + 1/x²)。", "x→∞ 时 1/x→0，结果 2/1 = 2。"] } ] },
{ id: "deriv", title: "求导计算", sub: "复合函数、隐函数、参数方程", per: 60,
  probs: [
    { q: "y = x³ + 2x，y′ = ?", options: ["3x² + 2", "x² + 2", "3x²", "3x + 2"], answer: 0, steps: ["(x³)′ = 3x²，(2x)′ = 2。", "相加得 3x² + 2。"] },
    { q: "y = sin(2x)，y′ = ?", options: ["cos(2x)", "2cos(2x)", "−2cos(2x)", "2sin(2x)"], answer: 1, steps: ["复合求导：外层 cos(2x)，再乘内层导数 2。", "y′ = 2cos(2x)。"] },
    { q: "y = e^(x²)，y′ = ?", options: ["e^(x²)", "2x·e^(x²)", "x·e^(x²)", "2e^(x²)"], answer: 1, steps: ["外层 e^u 导数是 e^u，内层 u=x² 导数 2x。", "y′ = 2x·e^(x²)。"] },
    { q: "y = ln(x + 1)，y′ = ?", options: ["1/x", "1/(x+1)", "ln x", "x+1"], answer: 1, steps: ["(ln u)′ = u′/u，u = x+1，u′ = 1。", "y′ = 1/(x+1)。"] },
    { q: "y = x·e^x，y′ = ?", options: ["e^x", "x·e^x", "(x+1)e^x", "(x−1)e^x"], answer: 2, steps: ["乘积法则：(x)′e^x + x(e^x)′ = e^x + x·e^x。", "提取 e^x 得 (x+1)e^x。"] },
    { q: "曲线 y = x² 在 x = 1 处切线斜率是？", options: ["1", "2", "0", "4"], answer: 1, steps: ["y′ = 2x。", "x=1 时斜率 = 2。"] } ] },
{ id: "integral", title: "积分计算", sub: "凑微分、分部积分、定积分", per: 90,
  probs: [
    { q: "∫ x² dx = ?", options: ["x³ + C", "x³/3 + C", "2x + C", "x²/2 + C"], answer: 1, steps: ["幂函数积分：∫xⁿdx = xⁿ⁺¹/(n+1) + C。", "n=2，得 x³/3 + C。"] },
    { q: "∫ cosx dx = ?", options: ["sinx + C", "−sinx + C", "cosx + C", "−cosx + C"], answer: 0, steps: ["(sinx)′ = cosx，所以 ∫cosx dx = sinx + C。"] },
    { q: "∫₀¹ x dx = ?", options: ["1", "1/2", "2", "0"], answer: 1, steps: ["原函数 x²/2。", "代入上下限：1/2 − 0 = 1/2。"] },
    { q: "∫ e^(2x) dx = ?", options: ["e^(2x) + C", "e^(2x)/2 + C", "2e^(2x) + C", "e^x + C"], answer: 1, steps: ["凑微分：∫e^(2x)dx = (1/2)∫e^(2x)d(2x)。", "= e^(2x)/2 + C。"] },
    { q: "∫ x·e^x dx = ?", options: ["x·e^x + C", "(x−1)e^x + C", "(x+1)e^x + C", "e^x + C"], answer: 1, steps: ["分部积分：u=x，dv=e^x dx。", "= x·e^x − ∫e^x dx = (x−1)e^x + C。"] },
    { q: "∫₋₁¹ x³ dx = ?", options: ["1/2", "0", "1/4", "2"], answer: 1, steps: ["x³ 是奇函数，积分区间关于原点对称。", "奇函数对称区间定积分 = 0。"] } ] },
{ id: "ode", title: "微分方程", sub: "可分离变量、一阶线性、二阶常系数", per: 90,
  probs: [
    { q: "y′ = 2x 的通解是？", options: ["y = x² + C", "y = 2x² + C", "y = x + C", "y = 2 + C"], answer: 0, steps: ["两边积分：y = ∫2x dx = x² + C。"] },
    { q: "y′ = y 的通解是？", options: ["y = e^x + C", "y = C·e^x", "y = x² + C", "y = C·x"], answer: 1, steps: ["分离变量 dy/y = dx，积分 ln|y| = x + C₁。", "y = C·e^x。"] },
    { q: "y′′ − y = 0 的特征根是？", options: ["r = ±1", "r = 1（重根）", "r = ±i", "r = 0"], answer: 0, steps: ["特征方程 r² − 1 = 0。", "r = ±1。"] },
    { q: "y′′ + y = 0 的通解是？", options: ["C₁e^x + C₂e^(−x)", "C₁cosx + C₂sinx", "C₁ + C₂x", "C₁e^x + C₂xe^x"], answer: 1, steps: ["特征方程 r² + 1 = 0，r = ±i。", "通解 C₁cosx + C₂sinx。"] },
    { q: "方程 y′ + y = e^x 属于？", options: ["可分离变量", "一阶线性", "二阶常系数", "齐次方程"], answer: 1, steps: ["形如 y′ + P(x)y = Q(x)，是一阶线性微分方程。"] },
    { q: "y′ = 3y² 分离变量后是？", options: ["dy/y² = 3dx", "dy = 3y²dx 不能分离", "y dy = 3dx", "dy/y = 3y dx"], answer: 0, steps: ["把 y 移到左边：dy/y² = 3dx。", "两边积分即可。"] } ] },
{ id: "series", title: "级数与多元", sub: "收敛判别、偏导数", per: 60,
  probs: [
    { q: "几何级数 Σ(1/2)ⁿ（n 从 1）收敛于？", options: ["1", "2", "1/2", "发散"], answer: 0, steps: ["首项 1/2，公比 1/2。", "和 = (1/2)/(1−1/2) = 1。"] },
    { q: "p 级数 Σ1/n^p 收敛的条件是？", options: ["p > 0", "p > 1", "p ≥ 1", "p < 1"], answer: 1, steps: ["p 级数 p>1 收敛，p≤1 发散。"] },
    { q: "z = x²y，∂z/∂x = ?", options: ["2xy", "x²", "2x", "xy"], answer: 0, steps: ["对 x 求偏导，y 看作常数：2x·y。"] },
    { q: "z = e^(xy)，∂z/∂y = ?", options: ["e^(xy)", "x·e^(xy)", "y·e^(xy)", "xy·e^(xy)"], answer: 1, steps: ["对 y 求偏导：e^(xy) 乘内层对 y 导数 x。"] },
    { q: "调和级数 Σ1/n 是？", options: ["收敛", "发散", "条件收敛", "绝对收敛"], answer: 1, steps: ["调和级数发散（p=1）。"] },
    { q: "函数 z = x² + y² 在 (0,0) 处是？", options: ["极大值", "极小值", "鞍点", "无极值"], answer: 1, steps: ["z ≥ 0，(0,0) 处 z=0 最小，是极小值点。"] } ] }
];

var MOD_PROOF = [
{ id: "mvt", title: "中值定理证明", sub: "罗尔、拉格朗日、柯西",
  routine: ["先看结论里有没有 f′(ξ) 或 f(b)−f(a)：有就是中值定理题。", "构造辅助函数 F(x)，让结论变成 F′(ξ)=0（罗尔）或斜率形式（拉格朗日）。", "验证三条件：闭区间连续、开区间可导、端点值相等（罗尔）。", "写结论：存在 ξ∈(a,b) 使……"],
  example: { q: "设 f 在 [0,1] 连续、(0,1) 可导，f(0)=f(1)=0。证明存在 ξ∈(0,1) 使 f′(ξ)=0。",
    steps: ["第一步：f 在 [0,1] 连续、(0,1) 可导，满足罗尔定理前两条。", "第二步：f(0)=f(1)=0，端点值相等，第三条满足。", "第三步：由罗尔定理，存在 ξ∈(0,1) 使 f′(ξ)=0。证毕。"] },
  quiz: [
    { q: "罗尔定理要求 f(a) 与 f(b) 满足？", options: ["f(a) > f(b)", "f(a) = f(b)", "f(a) < f(b)", "无要求"], answer: 1, explain: "罗尔定理三条件：连续、可导、端点值相等。" },
    { q: "结论出现 [f(b)−f(a)]/(b−a) = f′(ξ)，用哪个定理？", options: ["罗尔定理", "拉格朗日中值定理", "介值定理", "泰勒公式"], answer: 1, explain: "这正是拉格朗日中值定理的结论形式。" } ] },
{ id: "mono", title: "单调性与不等式", sub: "求导判单调，构造差函数",
  routine: ["要证 f(x) > g(x)（x>a）：构造 F(x)=f(x)−g(x)。", "算 F(a)：通常 F(a)=0。", "求 F′(x) 并判符号：F′>0 说明 F 递增。", "由 F(x) > F(a) = 0 得结论。"],
  example: { q: "证明 x > 0 时，e^x > 1 + x。",
    steps: ["第一步：构造 F(x) = e^x − 1 − x。", "第二步：F(0) = 1 − 1 − 0 = 0。", "第三步：F′(x) = e^x − 1，x>0 时 e^x>1，所以 F′>0，F 递增。", "第四步：x>0 时 F(x) > F(0) = 0，即 e^x > 1+x。证毕。"] },
  quiz: [
    { q: "证不等式 f(x)>g(x) 的第一步通常是？", options: ["求二阶导", "构造差函数 F=f−g", "用洛必达", "画图像"], answer: 1, explain: "构造差函数，把不等式变成 F(x)>0。" },
    { q: "F(a)=0 且 x>a 时 F′(x)>0，则？", options: ["F(x)<0", "F(x)>0", "F(x)=0", "不能确定"], answer: 1, explain: "F 递增，x>a 时 F(x)>F(a)=0。" } ] },
{ id: "root", title: "方程根的存在唯一", sub: "介值定理 + 单调性",
  routine: ["存在性：找两点函数值异号，用介值定理（零点定理）。", "唯一性：证函数严格单调（导数恒正或恒负）。", "两步合起来：有且只有一个根。"],
  example: { q: "证明方程 x³ + x − 1 = 0 在 (0,1) 内有唯一实根。",
    steps: ["第一步：设 f(x)=x³+x−1，f(0)=−1<0，f(1)=1>0。", "第二步：f 连续，由零点定理，(0,1) 内至少有一根。", "第三步：f′(x)=3x²+1>0，f 严格递增，至多一根。", "第四步：故方程在 (0,1) 内有唯一实根。证毕。"] },
  quiz: [
    { q: "证根存在主要用？", options: ["罗尔定理", "零点定理（介值）", "洛必达法则", "泰勒公式"], answer: 1, explain: "两端异号 + 连续 → 中间有零点。" },
    { q: "证根唯一主要用？", options: ["函数单调性", "函数周期性", "函数奇偶性", "函数有界性"], answer: 0, explain: "严格单调的函数至多穿过横轴一次。" } ] },
{ id: "integral-proof", title: "积分等式与估值", sub: "换元、奇偶性、积分中值",
  routine: ["证积分等式：先想换元（x→a+b−x 对称换元最常用）。", "被积函数奇偶性：奇函数对称区间积分为 0，偶函数翻倍。", "估值：用被积函数最大最小值乘区间长度夹逼。"],
  example: { q: "证明 ∫₀^π sinx dx = 2。",
    steps: ["第一步：sinx 的原函数是 −cosx。", "第二步：代入上下限：(−cosπ) − (−cos0) = 1 − (−1) = 2。", "证毕。"] },
  quiz: [
    { q: "∫₋₂² x⁵ dx = ?", options: ["64/3", "0", "32", "16"], answer: 1, explain: "x⁵ 奇函数，对称区间积分 0。" },
    { q: "证明 ∫₀¹ f(x)dx = ∫₀¹ f(1−x)dx 用什么方法？", options: ["分部积分", "换元 u=1−x", "洛必达", "求导"], answer: 1, explain: "对称换元 u=1−x，上下限互换再变号抵消。" } ] }
];

/* ===== 模块列表 + 计算机速记/听力/写作/口语/模考/高数计算/证明 ===== */
(function () {
  "use strict";
  var LS_KEY = "modules-v1";
  var DB_KEY = "xiangmu-guanli-offline-db-v1";
  var overlay = null, dirtyDb = false;
  var view = { name: "hub" };
  var answered = {};
  var calcState = null, calcTimer = null;
  var recorder = null, recChunks = [], recUrl = null, recogText = "";

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function loadProg() {
    try {
      var p = JSON.parse(localStorage.getItem(LS_KEY) || "null");
      if (p && typeof p === "object") return p;
    } catch (e) {}
    return { quizRight: {}, done: {}, calcBest: {}, lastModule: "" };
  }
  var prog = loadProg();
  function saveProg() { try { localStorage.setItem(LS_KEY, JSON.stringify(prog)); } catch (e) {} }
  function loadDb() {
    try { return JSON.parse(localStorage.getItem(DB_KEY) || "null"); } catch (e) { return null; }
  }
  function recordMistake(key, lessonTitle, q, correct, errLabel) {
    try {
      var db = loadDb();
      if (!db || !Array.isArray(db.mistakes)) return;
      if (!db.nextIds) db.nextIds = {};
      var found = null;
      db.mistakes.forEach(function (m) { if (m.key === key) found = m; });
      var t = today();
      if (!correct) {
        if (found) {
          found.wrongCount = (found.wrongCount || 0) + 1;
          found.correctStreak = 0; found.dueDate = t; found.mastered = false; found.lastDate = t;
        } else {
          db.mistakes.push({
            id: db.nextIds.mistake = (db.nextIds.mistake || 1) + 1, key: key,
            projectName: "重庆专升本备考", stageTitle: "模块练习", lessonTitle: lessonTitle,
            question: q.q, options: q.options, answer: q.answer, explain: q.explain || "",
            wrongWhy: "", detail: "", wrongCount: 1, correctStreak: 0, dueDate: t,
            mastered: false, lastDate: t, errTag: "module", errLabel: errLabel || "模块练习"
          });
        }
        dirtyDb = true;
      } else if (found && !found.mastered) {
        found.correctStreak = (found.correctStreak || 0) + 1;
        var mastered = found.correctStreak >= 2;
        var d = new Date(t + "T00:00:00");
        d.setDate(d.getDate() + (mastered ? 30 : 3));
        found.dueDate = d.toISOString().slice(0, 10);
        found.mastered = mastered; found.lastDate = t;
        dirtyDb = true;
      }
      if (dirtyDb) localStorage.setItem(DB_KEY, JSON.stringify(db));
    } catch (e) {}
  }
  function speak(text, rate) {
    try {
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US"; u.rate = rate || 0.95;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  function quizHtml(prefix, q, qi, showOptZh) {
    var qid = prefix + ":" + qi;
    var sel = answered[qid];
    var done = typeof sel === "number";
    var h = '<section class="gr-card"><h3>自测 ' + (qi + 1) +
      (prog.quizRight[qid] ? ' <span class="gr-right-tag">已答对</span>' : "") + "</h3>" +
      '<p class="gr-q">' + esc(q.q) + '</p><div class="gr-opts">';
    q.options.forEach(function (opt, oi) {
      var cls = "gr-opt";
      if (done && oi === q.answer) cls += " correct";
      else if (done && oi === sel) cls += " wrong";
      h += '<button type="button" class="' + cls + '" data-mod-quiz="' + esc(qid) + '" data-mod-opt="' + oi + '"' +
        (done ? " disabled" : "") + '><span class="gr-opt-letter">' + "ABCD"[oi] + "</span><span>" + esc(opt) +
        (done && showOptZh && q.optZh && q.optZh[oi] ? '<small class="gr-opt-zh">' + esc(q.optZh[oi]) + "</small>" : "") +
        "</span></button>";
    });
    h += "</div>";
    if (done) {
      var right = sel === q.answer;
      h += '<div class="gr-feedback ' + (right ? "ok" : "bad") + '">' +
        (right ? "答对了。" : "答错了，已进错题本。") + esc(q.explain || "") +
        (right ? "" : ' <button type="button" class="gr-retry" data-mod-retry="' + esc(qid) + '">再试一次</button>') + "</div>";
    }
    return h + "</section>";
  }
  var quizRegistry = {};
  function bindQuizzes() {
    overlay.querySelectorAll("[data-mod-quiz]").forEach(function (b) {
      b.addEventListener("click", function () {
        var qid = b.getAttribute("data-mod-quiz");
        var oi = Number(b.getAttribute("data-mod-opt"));
        var reg = quizRegistry[qid];
        if (!reg) return;
        answered[qid] = oi;
        var correct = oi === reg.q.answer;
        if (correct) { prog.quizRight[qid] = true; saveProg(); }
        recordMistake("mod-" + qid.replace(/:/g, "-"), reg.lesson, reg.q, correct, reg.errLabel);
        render(true);
      });
    });
    overlay.querySelectorAll("[data-mod-retry]").forEach(function (b) {
      b.addEventListener("click", function () {
        delete answered[b.getAttribute("data-mod-retry")];
        render(true);
      });
    });
  }
  function registerQuizzes(prefix, quiz, lesson, errLabel) {
    quiz.forEach(function (q, qi) {
      quizRegistry[prefix + ":" + qi] = { q: q, lesson: lesson, errLabel: errLabel };
    });
  }
  function topBar(title, sub) {
    return '<div class="gr-top"><div><h1>' + esc(title) + '</h1><div class="gr-sub">' + esc(sub) + "</div></div>" +
      '<button type="button" class="gr-close" id="mod-close" aria-label="关闭">✕</button></div>' +
      '<div class="gr-tabs"><button type="button" class="gr-tab" id="mod-hub">← 模块列表</button></div>';
  }
  function bindTop() {
    document.getElementById("mod-close").addEventListener("click", closePanel);
    document.getElementById("mod-hub").addEventListener("click", function () {
      stopCalcTimer(); view = { name: "hub" }; render();
    });
  }
  function ensureOverlay() {
    if (overlay) return overlay;
    overlay = document.createElement("div");
    overlay.id = "mod-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", "模块列表");
    document.body.appendChild(overlay);
    return overlay;
  }
  function openPanel(name) {
    prog = loadProg();
    view = { name: name || "hub" };
    ensureOverlay().style.display = "block";
    document.body.style.overflow = "hidden";
    render();
  }
  function closePanel() {
    stopCalcTimer();
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    if (overlay) overlay.style.display = "none";
    document.body.style.overflow = "";
    if (dirtyDb) { dirtyDb = false; setTimeout(function () { location.reload(); }, 60); }
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay && overlay.style.display !== "none") closePanel();
  });

  /* ---------- 模块列表 ---------- */
  function grammarProgress() {
    try {
      var p = JSON.parse(localStorage.getItem("grammar-module-v1") || "null");
      if (!p || !p.quizRight) return "9 章 · 从词性到虚拟倒装";
      var ids = ["pos", "components", "be-present", "past-future", "progressive-modal", "passive", "nonfinite-relative", "clauses", "virtual"];
      var done = 0;
      ids.forEach(function (id) {
        var n = 0;
        Object.keys(p.quizRight).forEach(function (k) { if (k.indexOf(id + ":") === 0) n++; });
        if (n >= 6) done++;
      });
      return "已完成 " + done + " / 9 章";
    } catch (e) { return "9 章 · 从词性到虚拟倒装"; }
  }
  function formulaProgress() {
    try {
      if (window.__fxTest) {
        var c = window.__fxTest.counts();
        return "已掌握 " + c.known + " · 还不熟 " + c.weak + " · 共 " + window.__fxTest.total + " 条";
      }
    } catch (e) {}
    return "高数公式速查";
  }
  function examSummary() {
    var db = loadDb();
    var attempts = (db && db.examAttempts) || [];
    var best = {};
    attempts.forEach(function (a) {
      if (!best[a.subject] || a.score > best[a.subject]) best[a.subject] = a.score;
    });
    var sum = (best.math || 0) + (best.english || 0) + (best.computer || 0);
    return { attempts: attempts, best: best, sum: sum };
  }
  function renderHub() {
    var db = loadDb();
    var dueMistakes = 0, t = today();
    ((db && db.mistakes) || []).forEach(function (m) { if (!m.mastered && m.dueDate <= t) dueMistakes++; });
    var dwTodo = 0;
    try { dwTodo = window.__dwTodoCount ? window.__dwTodoCount() : 0; } catch (e) {}
    var ex = examSummary();
    var cards = [
      { id: "grammar", icon: "Aa", title: "英语语法", sub: grammarProgress(), act: "grammar" },
      { id: "formula", icon: "∑", title: "高数公式", sub: formulaProgress(), act: "formula" },
      { id: "comp", icon: "⌘", title: "计算机速记", sub: "快捷键 · 进制 · Office · 网络数据库", act: "comp" },
      { id: "listen", icon: "🎧", title: "英语听力专项", sub: "慢速精听 · 听写填空 · 原文对照", act: "listen" },
      { id: "write", icon: "✎", title: "写作模板", sub: "作文模板句 · 翻译句式 · 背诵自测", act: "write" },
      { id: "exam", icon: "卷", title: "整卷模考中心", sub: ex.attempts.length ? "已考 " + ex.attempts.length + " 套 · 三科最好合计 " + ex.sum + " / 310 目标" : "48 套 120 分卷 · 计时判分", act: "exam" },
      { id: "speak", icon: "🎙", title: "口语跟读", sub: "日常 / 旅行 / 校园 · 录音对比", act: "speak" },
      { id: "calc", icon: "∫", title: "高数计算专项", sub: "极限 / 求导 / 积分 / 微分方程限时练", act: "calc" },
      { id: "proof", icon: "∵", title: "证明题专项", sub: "中值定理 · 单调性 · 不等式套路", act: "proof" },
      { id: "words", icon: "词", title: "每日单词", sub: dwTodo ? "今日待学 " + dwTodo + " 个" : "今日单词已完成", act: "words" },
      { id: "reading", icon: "文", title: "短文阅读", sub: "分级短文 · 逐句精讲", act: "reading" },
      { id: "vocab", icon: "库", title: "词库", sub: "专升本核心词 · 间隔复习", act: "vocab" },
      { id: "review", icon: "↺", title: "复习错题", sub: dueMistakes ? dueMistakes + " 道到期错题待重做" : "暂无到期错题", act: "review" }
    ];
    var h = '<div class="gr-wrap"><div class="gr-top"><div><h1>模块列表</h1>' +
      '<div class="gr-sub">点一个模块进入学习，进度都在这台电脑里</div></div>' +
      '<button type="button" class="gr-close" id="mod-close" aria-label="关闭模块列表">✕</button></div>';
    h += '<div class="mod-grid">' + cards.map(function (c) {
      return '<button type="button" class="mod-card" data-mod-open="' + c.act + '">' +
        '<span class="mod-icon">' + esc(c.icon) + '</span><span class="mod-card-title">' + esc(c.title) + "</span>" +
        '<span class="mod-card-sub">' + esc(c.sub) + "</span></button>";
    }).join("") + "</div>";
    h += '<p class="gr-note">底部只留「模块」一个入口，所有专项都收在这里，不占地方。刷课、项目、复习等主功能还在底部导航。</p></div>';
    overlay.innerHTML = h;
    overlay.scrollTop = 0;
    document.getElementById("mod-close").addEventListener("click", closePanel);
    overlay.querySelectorAll("[data-mod-open]").forEach(function (b) {
      b.addEventListener("click", function () { openModule(b.getAttribute("data-mod-open")); });
    });
  }
  function clickNav(label) {
    var btns = Array.prototype.slice.call(document.querySelectorAll("button"));
    var target = btns.filter(function (b) {
      return (b.textContent || "").replace(/[\s\d]/g, "") === label;
    })[0];
    if (target) target.click();
    return !!target;
  }
  /* 整卷直达: 整卷区在「重庆专升本备考」项目详情里, 项目列表页没有。
     自动走 项目 → 打开专升本备考 → 点该科「做卷子」(主程序会切科目并滚到整卷区),
     全程中文提示, 找不到也给明确说法, 不静默。 */
  var examToastTimer = null;
  function examToast(msg, ms) {
    var el = document.getElementById("mod-exam-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "mod-exam-toast";
      el.setAttribute("role", "status");
      el.style.cssText = "position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:100000;" +
        "background:#0a5a68;color:#fff;font-size:14px;font-weight:600;padding:10px 18px;border-radius:999px;" +
        "box-shadow:0 2px 10px rgba(0,0,0,.3);max-width:88vw;text-align:center";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.display = "block";
    if (examToastTimer) clearTimeout(examToastTimer);
    examToastTimer = setTimeout(function () { el.style.display = "none"; }, ms || 4000);
  }
  function goExamSteps(subject) {
    examToast("正在打开" + subject + "整卷…", 9000);
    var tries = 0, clickedNavAt = -99, clickedProjectAt = -99;
    var step = function () {
      tries++;
      var btns = Array.prototype.slice.call(document.querySelectorAll("button"));
      var paperBtn = btns.filter(function (b) {
        return (b.getAttribute("aria-label") || "") === "看" + subject + "试卷";
      })[0];
      if (paperBtn) {
        paperBtn.click();
        examToast("已打开" + subject + "整卷，选一套开始", 3500);
        return;
      }
      var sec = document.getElementById("zsb-exam-section");
      if (sec) { sec.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      var card = btns.filter(function (b) {
        var a = b.getAttribute("aria-label") || "";
        return a.indexOf("打开项目：") === 0 && a.indexOf("专升本") >= 0;
      })[0];
      if (card && tries - clickedProjectAt >= 8) { clickedProjectAt = tries; card.click(); }
      else if (!card && tries - clickedNavAt >= 8 && tries - clickedProjectAt >= 8) {
        if (clickNav("项目")) clickedNavAt = tries;
      }
      if (tries < 40) { setTimeout(step, 250); return; }
      examToast("没找到整卷入口，请点「重庆专升本备考」进去，再点科目卡片上的「做卷子」", 6000);
    };
    setTimeout(step, 300);
  }
  function goExam(subject) {
    if (dirtyDb) {
      /* 关闭模块会刷新页面同步错题数据, 先记下要去的科目, 刷新后自动续跳 */
      try { localStorage.setItem("els-pending-exam", subject); } catch (e) {}
      examToast("正在打开" + subject + "整卷…", 9000);
      closePanel();
      return;
    }
    closePanel();
    goExamSteps(subject);
  }
  function openModule(act) {
    prog.lastModule = act; saveProg();
    if (act === "grammar") { closePanel(); if (window.__grOpen) window.__grOpen(); return; }
    if (act === "formula") { closePanel(); if (window.__fxOpen) window.__fxOpen(); return; }
    if (act === "words") { closePanel(); if (window.__dwOpen) window.__dwOpen(); return; }
    if (act === "reading") { closePanel(); clickNav("短文"); return; }
    if (act === "vocab") { closePanel(); clickNav("词库"); return; }
    if (act === "review") { closePanel(); clickNav("复习"); return; }
    view = { name: act };
    render();
  }

  /* ---------- 通用: 分类列表页 ---------- */
  function renderCats(title, sub, cats, catView, progressOf) {
    var h = '<div class="gr-wrap">' + topBar(title, sub);
    cats.forEach(function (c, i) {
      h += '<button type="button" class="gr-chapter" data-mod-cat="' + i + '">' +
        '<span class="gr-step">' + (i + 1) + '</span><span class="gr-ch-main">' +
        '<span class="gr-ch-title">' + esc(c.title) + '</span>' +
        '<span class="gr-ch-sub">' + esc(c.sub || "") + (progressOf ? " · " + esc(progressOf(c)) : "") + "</span></span>" +
        '<span class="gr-ch-go">进入 →</span></button>';
    });
    h += "</div>";
    overlay.innerHTML = h;
    overlay.scrollTop = 0;
    bindTop();
    overlay.querySelectorAll("[data-mod-cat]").forEach(function (b) {
      b.addEventListener("click", function () {
        view = { name: catView, cat: Number(b.getAttribute("data-mod-cat")) };
        render();
      });
    });
  }
  function catTabs(cats, current, viewName) {
    return '<div class="gr-tabs" role="group">' + cats.map(function (c, i) {
      return '<button type="button" class="gr-tab' + (i === current ? " on" : "") + '" data-mod-tab="' + i + '">' + esc(c.title) + "</button>";
    }).join("") + "</div>";
  }
  function bindTabs(viewName) {
    overlay.querySelectorAll("[data-mod-tab]").forEach(function (b) {
      b.addEventListener("click", function () {
        view = { name: viewName, cat: Number(b.getAttribute("data-mod-tab")) };
        render();
      });
    });
  }

  /* ---------- 计算机速记 ---------- */
  function renderComp() {
    if (typeof view.cat !== "number") {
      renderCats("计算机速记", "速记卡翻一翻，再自测", MOD_COMP, "comp", function (c) {
        var n = c.quiz.filter(function (_, qi) { return prog.quizRight["comp-" + c.id + ":" + qi]; }).length;
        return "自测已对 " + n + " / " + c.quiz.length;
      });
      return;
    }
    var c = MOD_COMP[view.cat];
    registerQuizzes("comp-" + c.id, c.quiz, "计算机速记 · " + c.title, "计算机 · " + c.title);
    var h = '<div class="gr-wrap">' + topBar("计算机速记", c.title) + catTabs(MOD_COMP, view.cat, "comp");
    h += '<section class="gr-card"><h2>' + esc(c.title) + '速记卡</h2><p class="gr-explain">点卡片翻面看答案，先在心里想一遍。</p><div class="mod-flash-grid">';
    c.cards.forEach(function (card, i) {
      var flipped = answered["flip-comp-" + c.id + ":" + i];
      h += '<button type="button" class="mod-flash' + (flipped ? " flipped" : "") + '" data-mod-flip="' + i + '">' +
        (flipped ? '<b>' + esc(card[1]) + "</b><small>" + esc(card[0]) + "</small>"
                 : '<b>' + esc(card[0]) + "</b><small>点开看答案</small>") + "</button>";
    });
    h += "</div></section>";
    c.quiz.forEach(function (q, qi) { h += quizHtml("comp-" + c.id, q, qi, false); });
    h += "</div>";
    overlay.innerHTML = h;
    overlay.scrollTop = 0;
    bindTop(); bindTabs("comp"); bindQuizzes();
    overlay.querySelectorAll("[data-mod-flip]").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = "flip-comp-" + c.id + ":" + b.getAttribute("data-mod-flip");
        answered[k] = !answered[k];
        render(true);
      });
    });
  }

  /* ---------- 听力 ---------- */
  function renderListen() {
    if (typeof view.cat !== "number") {
      renderCats("英语听力专项", "先听后看原文，听写填空练耳朵", MOD_LISTEN.map(function (l) {
        return { title: l.title, sub: l.level + " · " + l.lines.length + " 句" };
      }), "listen", function (_, i) { return ""; });
      return;
    }
    var item = MOD_LISTEN[view.cat];
    registerQuizzes("listen-" + item.id, item.quiz, "听力 · " + item.title, "听力 · " + item.title);
    var fullText = item.lines.map(function (l) { return l[1]; }).join(" ");
    var showText = answered["listen-show:" + item.id];
    var dictKey = "listen-dict:" + item.id;
    var dictState = answered[dictKey];
    var h = '<div class="gr-wrap">' + topBar("英语听力专项", item.title + " · " + item.level);
    h += '<div class="gr-tabs">' + MOD_LISTEN.map(function (l, i) {
      return '<button type="button" class="gr-tab' + (i === view.cat ? " on" : "") + '" data-mod-tab="' + i + '">' + esc(l.title) + "</button>";
    }).join("") + "</div>";
    h += '<section class="gr-card"><h2>精听</h2><p class="gr-explain">先不看原文听两遍，再慢速听，最后对照原文。</p>' +
      '<div class="mod-btn-row"><button type="button" class="gr-nav-btn" id="listen-play">▶ 常速播放（男女分角色）</button>' +
      '<button type="button" class="gr-nav-btn ghost" id="listen-slow">慢速播放</button>' +
      '<button type="button" class="gr-nav-btn ghost" id="listen-female">女声对照</button>' +
      '<button type="button" class="gr-nav-btn ghost" id="listen-male">男声对照</button>' +
      '<button type="button" class="gr-nav-btn ghost" id="listen-toggle">' + (showText ? "隐藏原文" : "看原文对照") + "</button></div>";
    if (showText) {
      h += '<div class="gr-ex">' + item.lines.map(function (l) {
        return '<div class="mod-line"><b>' + esc(l[0]) + ":</b> " + esc(l[1]) +
          ' <button type="button" class="gr-speak" data-mod-gender="' + (l[0] === "M" ? "male" : "female") + '" data-mod-line="' + esc(l[1]) + '">朗读</button></div>';
      }).join("") + "</div>";
    }
    h += "</section>";
    var blanked = item.dict.text.replace(item.dict.blank, "______");
    h += '<section class="gr-card"><h2>听写填空</h2><p class="gr-explain">听这句，把空缺部分打出来。提示：' + esc(item.dict.hint) + "</p>" +
      '<p class="gr-q">' + esc(blanked) + '</p><div class="mod-btn-row">' +
      '<button type="button" class="gr-nav-btn ghost" id="dict-play">▶ 播放这句</button>' +
      '<button type="button" class="gr-nav-btn ghost" id="dict-slow">慢速</button></div>' +
      '<div class="mod-dict-row"><input id="dict-input" class="mod-input" type="text" autocomplete="off" placeholder="输入听到的内容（英文）" value="' + esc(dictState && dictState.value || "") + '">' +
      '<button type="button" class="gr-nav-btn" id="dict-check">检查</button></div>';
    if (dictState && dictState.checked) {
      h += '<div class="gr-feedback ' + (dictState.ok ? "ok" : "bad") + '">' +
        (dictState.ok ? "听写正确！" : "还不对。正确答案是「" + esc(item.dict.blank) + "」，再慢速听一遍。") + "</div>";
    }
    h += "</section>";
    item.quiz.forEach(function (q, qi) { h += quizHtml("listen-" + item.id, q, qi, true); });
    h += "</div>";
    overlay.innerHTML = h;
    overlay.scrollTop = 0;
    bindTop(); bindTabs("listen"); bindQuizzes();
    /* 打开听力就按男女角色预取整篇(原文隐藏也预取), 点整篇时男声已缓存 */
    try { var nt0 = window.__neuralTts;
      if (nt0 && nt0.prefetch) nt0.prefetch(item.lines.map(function (l) {
        return { text: l[1], gender: l[0] === "M" ? "male" : "female" };
      }), true, null, true);
    } catch (e) {}
    function speakLines(rate, forceGender) {
      var nt = window.__neuralTts;
      if (nt && nt.speakLines) {
        nt.speakLines(item.lines.map(function (l) {
          return [forceGender ? (forceGender === "male" ? "M" : "W") : l[0], l[1]];
        }), rate);
      } else speak(fullText, rate);
    }
    document.getElementById("listen-play").addEventListener("click", function () { speakLines(0.95); });
    document.getElementById("listen-slow").addEventListener("click", function () { speakLines(0.7); });
    document.getElementById("listen-female").addEventListener("click", function () { speakLines(0.95, "female"); });
    document.getElementById("listen-male").addEventListener("click", function () { speakLines(0.95, "male"); });
    document.getElementById("listen-toggle").addEventListener("click", function () {
      answered["listen-show:" + item.id] = !showText; render(true);
    });
    overlay.querySelectorAll("[data-mod-line]").forEach(function (b, bi) {
      b.addEventListener("click", function () {
        var nt = window.__neuralTts, role = item.lines[bi] && item.lines[bi][0];
        if (nt && nt.speakGender) nt.speakGender(b.getAttribute("data-mod-line"), 0.9, role === "M" ? "male" : "female");
        else speak(b.getAttribute("data-mod-line"), 0.9);
      });
    });
    document.getElementById("dict-play").addEventListener("click", function () { speak(item.dict.text, 0.95); });
    document.getElementById("dict-slow").addEventListener("click", function () { speak(item.dict.text, 0.65); });
    document.getElementById("dict-check").addEventListener("click", function () {
      var v = document.getElementById("dict-input").value.trim().toLowerCase().replace(/\s+/g, " ");
      var ok = v === item.dict.blank.toLowerCase();
      answered[dictKey] = { value: document.getElementById("dict-input").value, checked: true, ok: ok };
      if (ok) { prog.done["listen-" + item.id] = true; saveProg(); }
      render(true);
    });
  }

  /* ---------- 写作模板 ---------- */
  function renderWrite() {
    if (typeof view.cat !== "number") {
      renderCats("写作模板", "模板句背下来，作文和翻译直接套", MOD_WRITE, "write", function (c) {
        var n = c.quiz.filter(function (_, qi) { return prog.quizRight["write-" + c.id + ":" + qi]; }).length;
        return "自测已对 " + n + " / " + c.quiz.length;
      });
      return;
    }
    var c = MOD_WRITE[view.cat];
    registerQuizzes("write-" + c.id, c.quiz, "写作模板 · " + c.title, "写作 · " + c.title);
    var h = '<div class="gr-wrap">' + topBar("写作模板", c.title) + catTabs(MOD_WRITE, view.cat, "write");
    h += '<section class="gr-card"><h2>' + esc(c.title) + '</h2><p class="gr-explain">先朗读跟读，再遮住英文在心里默写一遍。</p>';
    c.sents.forEach(function (s) {
      h += '<div class="mod-sent"><div class="gr-ex-en">' + esc(s[0]) +
        ' <button type="button" class="gr-speak" data-mod-say="' + esc(s[0]) + '">朗读</button></div>' +
        '<div class="gr-ex-zh">' + esc(s[1]) + "</div></div>";
    });
    h += "</section>";
    c.quiz.forEach(function (q, qi) { h += quizHtml("write-" + c.id, q, qi, false); });
    h += "</div>";
    overlay.innerHTML = h;
    overlay.scrollTop = 0;
    bindTop(); bindTabs("write"); bindQuizzes();
    overlay.querySelectorAll("[data-mod-say]").forEach(function (b) {
      b.addEventListener("click", function () { speak(b.getAttribute("data-mod-say"), 0.9); });
    });
  }

  /* ---------- 口语跟读 ---------- */
  function renderSpeak() {
    if (typeof view.cat !== "number") {
      renderCats("口语跟读", "听一句、录一句、回放对比", MOD_SPEAK, "speak", function () { return ""; });
      return;
    }
    var c = MOD_SPEAK[view.cat];
    var idx = typeof view.idx === "number" ? view.idx : 0;
    var s = c.sents[idx];
    var hasRecog = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
    var h = '<div class="gr-wrap">' + topBar("口语跟读", c.title + " · 第 " + (idx + 1) + " / " + c.sents.length + " 句") +
      catTabs(MOD_SPEAK, view.cat, "speak");
    h += '<section class="gr-card"><div class="gr-ex-en" style="font-size:20px">' + esc(s[0]) + "</div>" +
      '<div class="gr-ex-zh">' + esc(s[1]) + '</div><div class="gr-trap"><span class="gr-trap-tag">发音提示</span>' + esc(s[2]) + "</div>" +
      '<div class="mod-btn-row"><button type="button" class="gr-nav-btn" id="sp-play">▶ 常速</button>' +
      '<button type="button" class="gr-nav-btn ghost" id="sp-slow">慢速</button></div>' +
      '<div class="mod-btn-row"><button type="button" class="gr-nav-btn" id="sp-rec">' +
      (recorder && recorder.state === "recording" ? "■ 停止录音" : "● 开始录音跟读") + "</button></div>";
    if (recUrl) h += '<div class="mod-rec"><span>你的录音：</span><audio controls src="' + recUrl + '"></audio></div>';
    if (recogText) h += '<div class="gr-feedback ok">识别到的文本：' + esc(recogText) + "<br>和原句对照看看，差在哪就是发音要改的地方。</div>";
    h += '<p class="gr-note">' + (hasRecog
      ? "录音时浏览器会尝试语音识别，给出识别文本对照；识别不准不代表发音差，以回放对比为主。"
      : "当前浏览器不支持语音识别，这里只做录音回放对比，不假装评分。录下自己的声音，和原声轮流听，差别最明显。") + "</p>";
    h += '<div class="mod-btn-row">' +
      (idx > 0 ? '<button type="button" class="gr-nav-btn ghost" id="sp-prev">← 上一句</button>' : "") +
      (idx < c.sents.length - 1 ? '<button type="button" class="gr-nav-btn" id="sp-next">下一句 →</button>' : "") +
      "</div></section></div>";
    overlay.innerHTML = h;
    overlay.scrollTop = 0;
    bindTop(); bindTabs("speak");
    document.getElementById("sp-play").addEventListener("click", function () { speak(s[0], 0.95); });
    document.getElementById("sp-slow").addEventListener("click", function () { speak(s[0], 0.65); });
    var prev = document.getElementById("sp-prev");
    if (prev) prev.addEventListener("click", function () { view.idx = idx - 1; recUrl = null; recogText = ""; render(); });
    var next = document.getElementById("sp-next");
    if (next) next.addEventListener("click", function () { view.idx = idx + 1; recUrl = null; recogText = ""; render(); });
    document.getElementById("sp-rec").addEventListener("click", function () { toggleRecord(); });
  }
  function toggleRecord() {
    if (recorder && recorder.state === "recording") { recorder.stop(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
      recogText = "";
      alertMod("当前浏览器不支持录音。可以先用朗读跟读，录音对比在 Edge 里打开本页再试。");
      return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      recChunks = []; recogText = "";
      recorder = new MediaRecorder(stream);
      recorder.ondataavailable = function (e) { if (e.data.size) recChunks.push(e.data); };
      recorder.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        var blob = new Blob(recChunks, { type: recorder.mimeType || "audio/webm" });
        if (recUrl) URL.revokeObjectURL(recUrl);
        recUrl = URL.createObjectURL(blob);
        render(true);
      };
      recorder.start();
      startRecognition();
      render(true);
    }).catch(function () {
      alertMod("没拿到麦克风权限。请在浏览器地址栏允许麦克风后再试；不录音也可以先听读跟读。");
    });
  }
  function startRecognition() {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    try {
      var r = new SR();
      r.lang = "en-US";
      r.interimResults = false;
      r.onresult = function (e) {
        recogText = e.results[0][0].transcript;
        if (recorder && recorder.state !== "recording") render(true);
      };
      r.onerror = function () {};
      r.start();
      setTimeout(function () { try { r.stop(); } catch (e) {} }, 8000);
    } catch (e) {}
  }
  function alertMod(msg) {
    var note = document.createElement("div");
    note.className = "mod-alert";
    note.textContent = msg;
    document.body.appendChild(note);
    setTimeout(function () { note.remove(); }, 4200);
  }

  /* ---------- 整卷模考中心 ---------- */
  function renderExam() {
    var ex = examSummary();
    var db = loadDb();
    var goal = ((db && db.examGoals) || [])[0] || { targetMath: 110, targetEnglish: 90, targetComputer: 110 };
    var targets = { math: goal.targetMath || 110, english: goal.targetEnglish || 90, computer: goal.targetComputer || 110 };
    var names = { math: "高等数学", english: "大学英语", computer: "计算机基础" };
    var totalTarget = targets.math + targets.english + targets.computer;
    var h = '<div class="gr-wrap">' + topBar("整卷模考中心", "48 套 · 每套 120 分 / 120 分钟 · 计时判分，错题进错题本");
    h += '<section class="gr-card"><h2>与 ' + totalTarget + ' 目标的差距</h2>';
    ["math", "english", "computer"].forEach(function (k) {
      var best = ex.best[k];
      h += '<div class="mod-exam-row"><span>' + names[k] + "</span><b>" +
        (best != null ? "最好 " + best + " / 目标 " + targets[k] + (best >= targets[k] ? " · 已达标" : " · 还差 " + (targets[k] - best)) : "还没考过 · 目标 " + targets[k]) +
        "</b></div>";
    });
    h += '<p class="gr-explain">三科最好成绩合计 ' + ex.sum + " 分，离 " + totalTarget + " 目标" +
      (ex.sum >= totalTarget ? "已经达到，保持状态。" : "还差 " + (totalTarget - ex.sum) + " 分。") + "</p></section>";
    if (ex.attempts.length) {
      var recent = ex.attempts.slice(-12);
      var maxScore = 120;
      var pts = recent.map(function (a, i) {
        var x = recent.length === 1 ? 150 : 10 + i * (280 / (recent.length - 1));
        var y = 90 - (a.score / maxScore) * 75;
        return x.toFixed(1) + "," + y.toFixed(1);
      }).join(" ");
      h += '<section class="gr-card"><h2>成绩趋势（最近 ' + recent.length + ' 套）</h2>' +
        '<svg viewBox="0 0 300 100" class="mod-trend" role="img" aria-label="模考成绩趋势图">' +
        '<polyline points="' + pts + '" fill="none" stroke="#0a5a68" stroke-width="2.5"/>' +
        recent.map(function (a, i) {
          var x = recent.length === 1 ? 150 : 10 + i * (280 / (recent.length - 1));
          var y = 90 - (a.score / maxScore) * 75;
          return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="3.5" fill="#ffc65c" stroke="#0a5a68"/>';
        }).join("") + "</svg>" +
        '<div class="mod-exam-list">' + ex.attempts.slice(-6).reverse().map(function (a) {
          return '<div class="mod-exam-row"><span>' + esc(a.title || names[a.subject] || a.subject) + "</span><b>" +
            a.score + " / " + (a.total || 120) + "</b></div>";
        }).join("") + "</div></section>";
    } else {
      h += '<section class="gr-card"><h2>还没考过整卷</h2><p class="gr-explain">先从基础卷开始：三科各 16 套，按基础 → 强化 → 冲刺 → 考前综合排列，阶段过关逐步解锁。计时作答、自动判分、逐题讲解，客观错题自动进错题本。</p></section>';
    }
    h += '<section class="gr-card"><h2>选一套开始</h2><p class="gr-explain">点下面按钮直达该科整卷列表（在「重庆专升本备考」项目详情里），按难度（基础 / 强化 / 冲刺 / 考前综合）列出。</p>' +
      '<div class="mod-btn-row">' +
      '<button type="button" class="gr-nav-btn" data-mod-exam="高等数学">高数卷子</button>' +
      '<button type="button" class="gr-nav-btn" data-mod-exam="大学英语">英语卷子</button>' +
      '<button type="button" class="gr-nav-btn" data-mod-exam="计算机基础">计算机卷子</button></div></section></div>';
    overlay.innerHTML = h;
    overlay.scrollTop = 0;
    bindTop();
    overlay.querySelectorAll("[data-mod-exam]").forEach(function (b) {
      b.addEventListener("click", function () {
        goExam(b.getAttribute("data-mod-exam"));
      });
    });
  }

  /* ---------- 高数计算专项 ---------- */
  function stopCalcTimer() {
    if (calcTimer) { clearInterval(calcTimer); calcTimer = null; }
  }
  function renderCalc() {
    if (typeof view.cat !== "number") {
      renderCats("高数计算专项", "分类限时训练，分步解析", MOD_CALC, "calc", function (c) {
        var best = prog.calcBest[c.id];
        return best ? "最好 " + best.correct + "/" + c.probs.length + " · " + best.seconds + " 秒" : c.probs.length + " 题";
      });
      return;
    }
    var c = MOD_CALC[view.cat];
    if (!calcState || calcState.cat !== view.cat) {
      calcState = { cat: view.cat, startedAt: Date.now(), finished: false, seconds: 0 };
    }
    var answeredCount = c.probs.filter(function (_, qi) {
      return typeof answered["calc-" + c.id + ":" + qi] === "number";
    }).length;
    var correctCount = c.probs.filter(function (p, qi) {
      return answered["calc-" + c.id + ":" + qi] === p.answer;
    }).length;
    var h = '<div class="gr-wrap">' + topBar("高数计算专项", c.title + " · 建议每题 " + c.per + " 秒") +
      catTabs(MOD_CALC, view.cat, "calc");
    h += '<section class="gr-card mod-calc-bar"><span>已答 ' + answeredCount + " / " + c.probs.length +
      " · 答对 " + correctCount + '</span><b id="calc-clock">用时 0 秒</b>' +
      '<button type="button" class="gr-retry" id="calc-restart">重新计时</button></section>';
    c.probs.forEach(function (p, qi) {
      var qid = "calc-" + c.id + ":" + qi;
      quizRegistry[qid] = {
        q: { q: p.q, options: p.options, answer: p.answer, explain: p.steps.join(" ") },
        lesson: "高数计算 · " + c.title, errLabel: "高数计算 · " + c.title
      };
      h += quizHtml("calc-" + c.id, { q: p.q, options: p.options, answer: p.answer, explain: "" }, qi, false)
        .replace("</section>", (typeof answered[qid] === "number"
          ? '<div class="gr-ex"><div class="gr-ex-zh"><b>分步解析：</b><br>' +
            p.steps.map(function (s, i) { return (i + 1) + ". " + esc(s); }).join("<br>") + "</div></div>"
          : "") + "</section>");
    });
    if (answeredCount === c.probs.length) {
      var seconds = calcState.finished ? calcState.seconds : Math.round((Date.now() - calcState.startedAt) / 1000);
      if (!calcState.finished) {
        calcState.finished = true; calcState.seconds = seconds;
        stopCalcTimer();
        var best = prog.calcBest[c.id];
        if (!best || correctCount > best.correct || (correctCount === best.correct && seconds < best.seconds)) {
          prog.calcBest[c.id] = { correct: correctCount, seconds: seconds };
          saveProg();
        }
      }
      h += '<section class="gr-card"><h2>本组完成</h2><p class="gr-explain">答对 ' + correctCount + " / " + c.probs.length +
        "，准确率 " + Math.round(correctCount / c.probs.length * 100) + "%，用时 " + seconds + " 秒。" +
        (correctCount === c.probs.length ? "全对，换下一类继续。" : "错题已进错题本，看完分步解析再重做。") + "</p></section>";
    }
    h += "</div>";
    var savedScroll = overlay.scrollTop;
    overlay.innerHTML = h;
    overlay.scrollTop = savedScroll;
    bindTop(); bindTabs("calc"); bindQuizzes();
    document.getElementById("calc-restart").addEventListener("click", function () {
      c.probs.forEach(function (_, qi) { delete answered["calc-" + c.id + ":" + qi]; });
      calcState = { cat: view.cat, startedAt: Date.now(), finished: false, seconds: 0 };
      render();
    });
    stopCalcTimer();
    if (!calcState.finished) {
      var tickClock = function () {
        var el = document.getElementById("calc-clock");
        if (!el) { stopCalcTimer(); return; }
        el.textContent = "用时 " + Math.round((Date.now() - calcState.startedAt) / 1000) + " 秒";
      };
      tickClock();
      calcTimer = setInterval(tickClock, 1000);
    } else {
      var el = document.getElementById("calc-clock");
      if (el) el.textContent = "用时 " + calcState.seconds + " 秒";
    }
  }

  /* ---------- 证明题专项 ---------- */
  function renderProof() {
    if (typeof view.cat !== "number") {
      renderCats("证明题专项", "套路拆解 + 例题分步 + 练习", MOD_PROOF, "proof", function (c) {
        var n = c.quiz.filter(function (_, qi) { return prog.quizRight["proof-" + c.id + ":" + qi]; }).length;
        return "自测已对 " + n + " / " + c.quiz.length;
      });
      return;
    }
    var c = MOD_PROOF[view.cat];
    registerQuizzes("proof-" + c.id, c.quiz, "证明题 · " + c.title, "证明 · " + c.title);
    var h = '<div class="gr-wrap">' + topBar("证明题专项", c.title) + catTabs(MOD_PROOF, view.cat, "proof");
    h += '<section class="gr-card"><h2>证明套路</h2><ol class="mod-steps">' +
      c.routine.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ol></section>";
    h += '<section class="gr-card"><h2>例题分步</h2><p class="gr-q">' + esc(c.example.q) + '</p><ol class="mod-steps">' +
      c.example.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol></section>";
    c.quiz.forEach(function (q, qi) { h += quizHtml("proof-" + c.id, q, qi, false); });
    h += "</div>";
    overlay.innerHTML = h;
    overlay.scrollTop = 0;
    bindTop(); bindTabs("proof"); bindQuizzes();
  }

  function render(keepScroll) {
    if (!overlay) return;
    var saved = keepScroll ? overlay.scrollTop : 0;
    if (view.name === "hub") renderHub();
    else if (view.name === "comp") renderComp();
    else if (view.name === "listen") renderListen();
    else if (view.name === "write") renderWrite();
    else if (view.name === "speak") renderSpeak();
    else if (view.name === "exam") renderExam();
    else if (view.name === "calc") renderCalc();
    else if (view.name === "proof") renderProof();
    else renderHub();
    if (keepScroll && view.name !== "calc") overlay.scrollTop = saved;
  }

  /* ---------- 底部导航: 只留一个「模块」入口 ---------- */
  function navButtons() {
    return Array.prototype.slice.call(document.querySelectorAll("button")).filter(function (b) {
      var t = (b.textContent || "").replace(/[\s\d]/g, "");
      return ["刷课", "项目", "词库", "单词", "短文", "复习", "任务"].indexOf(t) >= 0;
    });
  }
  function ensureNavEntry() {
    if (document.getElementById("mod-nav-btn")) return;
    var btns = navButtons();
    if (btns.length < 5) return;
    var parent = btns[0].parentElement;
    if (!parent || btns.some(function (b) { return b.parentElement !== parent; })) return;
    var ref = btns.filter(function (b) { return (b.textContent || "").indexOf("任务") >= 0; })[0] || null;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "mod-nav-btn";
    btn.className = btns[0].className;
    btn.setAttribute("aria-label", "模块, 打开模块列表");
    btn.innerHTML =
      '<span style="display:flex;height:2rem;width:2.75rem;align-items:center;justify-content:center;border-radius:999px;font-size:16px;font-weight:700;color:#0a5a68">▦</span>' +
      '<span style="font-size:12px;line-height:1.2;color:#40606c">模块</span>';
    btn.addEventListener("click", function () { openPanel("hub"); });
    if (ref) parent.insertBefore(btn, ref); else parent.appendChild(btn);
  }
  var tickTimer = null;
  function tick() {
    if (tickTimer) return;
    tickTimer = setTimeout(function () {
      tickTimer = null;
      try { ensureNavEntry(); } catch (e) {}
    }, 300);
  }
  try { new MutationObserver(tick).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  setInterval(tick, 3000);
  tick();
  /* 关闭模块刷新后, 续跳之前点的整卷科目 */
  try {
    var pendingExam = localStorage.getItem("els-pending-exam");
    if (pendingExam) {
      localStorage.removeItem("els-pending-exam");
      setTimeout(function () { goExamSteps(pendingExam); }, 800);
    }
  } catch (e) {}
  window.__modOpen = openPanel;
  window.__modTest = {
    comp: MOD_COMP.length, listen: MOD_LISTEN.length, write: MOD_WRITE.length,
    speak: MOD_SPEAK.length, calc: MOD_CALC.length, proof: MOD_PROOF.length
  };
})();
