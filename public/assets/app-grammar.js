// 项目管理离线版 · app-grammar.js
// 与 index.html 同文件夹的 assets/ 里, 保持在一起打开; 拆出来是为了让开屏先显示, 不再白屏等全部脚本。
/* 语法模块数据: 9 步体系, 每章 3 个知识点, 每点讲解+例句逐词拆解+易错对照+2 道练习 */
var GR_CHAPTERS=[
{id:"pos",step:1,title:"词性是什么",sub:"先认清每个词是干什么的",feedKey:"zsb-e1-pos",points:[
{h:"名词、动词、形容词、副词",explain:"大白话：名词是「东西或人」(book 书、student 学生)；动词是「动作」(read 读、go 去)；形容词是「形容东西什么样的」(big 大的、happy 开心的)，放在名词前面；副词是「形容动作怎么做的」(quickly 快速地、carefully 小心地)，常以 -ly 结尾。选词填空第一步就是看空里缺哪种词。",
ex:{en:"The careful student reads books quickly.",zh:"这个认真的学生读书很快。",parts:[["The","冠词"],["careful","形容词：形容 student"],["student","名词：主语"],["reads","动词：谓语"],["books","名词：宾语"],["quickly","副词：形容 reads 怎么读"]]},
trap:"careful（形容词，修饰名词）和 carefully（副词，修饰动词）别混：a careful student（认真的学生）/ read carefully（认真地读）。",
quiz:[{q:"She is a ______ girl.",options:["carefully","careful","care","cares"],optZh:["小心地（副词）","小心的（形容词）","关心（名词/动词）","关心（动词三单）"],answer:1,explain:"空在名词 girl 前面，需要形容词 careful。副词 carefully 不能直接修饰名词。"},
{q:"He drives ______.",options:["careful","care","carefully","caring"],optZh:["小心的（形容词）","关心","小心地（副词）","关心的"],answer:2,explain:"空修饰动词 drives（怎么开），需要副词 carefully。"}]},
{h:"代词、介词、连词",explain:"代词代替名词，免得重复：I 我、you 你、he 他、she 她、it 它、we 我们、they 他们；宾格 me/him/her/us/them 放在动词或介词后面。介词表示位置关系：in 在里面、on 在上面、at 在某点、for 为了、with 和……一起，后面跟名词或代词宾格。连词把两句话连起来：and 和、but 但是、because 因为、so 所以。",
ex:{en:"She gave the book to me because I needed it.",zh:"她把书给了我，因为我需要它。",parts:[["She","代词主格：主语"],["gave","动词：给"],["the book","名词：宾语"],["to me","介词+代词宾格"],["because","连词：因为"],["I needed it","完整小句：it 代替 the book"]]},
trap:"介词后面用宾格：with him（和他一起），不能说 with he。动词后面也用宾格：help me（帮我）。",
quiz:[{q:"Please give the pen to ______.",options:["he","him","his","himself"],optZh:["他（主格）","他（宾格）","他的","他自己"],answer:1,explain:"介词 to 后面用宾格 him。"},
{q:"______ is my friend. I often study with ______.",options:["He; he","Him; him","He; him","Him; he"],optZh:["他；他（都主格）","他；他（都宾格）","他（主格）；他（宾格）","他（宾格）；他（主格）"],answer:2,explain:"第一空作主语用主格 He；第二空在介词 with 后用宾格 him。"}]},
{h:"冠词 a / an / the",explain:"a/an 是「一个」，第一次提到、泛指时用；元音音素开头用 an（an apple 一个苹果、an hour 一小时，h 不发音），其余用 a（a book）。the 是「这个/那个」，双方都知道指哪个、或第二次提到时用。独一无二的也用 the：the sun 太阳。",
ex:{en:"I saw a dog. The dog was very big.",zh:"我看见一条狗。那条狗很大。",parts:[["a dog","第一次提到：一条（泛指）"],["The dog","第二次提到：那条（特指）"],["was","be 动词过去式"],["very big","形容词作表语"]]},
trap:"看发音不看字母：an hour（h 不发音，元音开头）、a university（u 发 /juː/，辅音开头）。",
quiz:[{q:"It takes me ______ hour to get there.",options:["a","an","the","/"],optZh:["一个","一个（元音前）","这个","不填"],answer:1,explain:"hour 的 h 不发音，以元音音素开头，用 an。"},
{q:"Look at ______ sun. It is very bright today.",options:["a","an","the","/"],optZh:["一个","一个","这个（特指）","不填"],answer:2,explain:"太阳独一无二，用 the。"}]}]},
{id:"components",step:2,title:"句子成分",sub:"谁 + 做什么 + 什么",feedKey:"zsb-e1-components",points:[
{h:"主语、谓语、宾语：句子骨架",explain:"一句话最少要有「谁（主语）+ 做什么（谓语动词）」。动作落到谁身上，那个就是宾语。找骨架的方法：先找动词（谓语），问「谁做的」→ 主语；问「做什么/对谁做」→ 宾语。长句再长，骨架就这一条。",
ex:{en:"My brother bought a new bike yesterday.",zh:"我哥哥昨天买了一辆新自行车。",parts:[["My brother","主语：谁"],["bought","谓语：买了"],["a new bike","宾语：买了什么"],["yesterday","时间状语：昨天"]]},
trap:"谓语只能是动词，而且一个简单句只有一个谓语。中文可以说「他很高」，英文必须有 be 动词：He is tall. 不能漏 is。",
quiz:[{q:"Which part is the subject? \"The students in our class study English.\"",options:["study","English","The students in our class","in our class"],optZh:["学习","英语","我们班的学生","在我们班"],answer:2,explain:"谁在学习？The students in our class 是主语，in our class 只是修饰 students。"},
{q:"He ______ a teacher.",options:["is","are","be","/"],optZh:["是（单数）","是（复数）","是（原形）","不填"],answer:0,explain:"英文句子必须有谓语动词，He 是单数，用 is。"}]},
{h:"定语、状语、表语",explain:"定语修饰名词（什么样的东西）：a big house 大房子，big 是定语。状语修饰动词（什么时候、在哪里、怎么样）：He runs fast. fast 是状语。表语在 be 动词后面说明主语是什么样：She is happy. happy 是表语，用形容词。",
ex:{en:"The tall boy runs very fast.",zh:"那个高个子男孩跑得非常快。",parts:[["The tall boy","主语（tall 是定语）"],["runs","谓语"],["very fast","状语：跑得多快"]]},
trap:"be 动词后用形容词作表语，不用副词：She is happy. 不能说 She is happily.",
quiz:[{q:"The soup smells ______.",options:["well","good","nicely","badly"],optZh:["好（副词）","好（形容词）","好地","坏地"],answer:1,explain:"smell 是系动词，后面用形容词 good 作表语，意思是闻起来香。"},
{q:"In \"She sings beautifully.\", \"beautifully\" is ______.",options:["定语","状语","表语","宾语"],optZh:["修饰名词","修饰动词","说明主语","动作对象"],answer:1,explain:"beautifully 修饰动词 sings（唱得怎么样），是状语。"}]},
{h:"主谓一致：动词随主语变",explain:"主语是单数（he/she/it 或单数名词），现在时动词加 -s：He likes music. 主语是复数或 I/you，动词用原形：They like music. be 动词：I am, he/she/it is, we/you/they are。就近原则：There is/are 看后面最近的名词；either...or / neither...nor 看离动词最近的主语。",
ex:{en:"There is a book and two pens on the desk.",zh:"桌子上有一本书和两支笔。",parts:[["There is","就近原则：看 a book（单数）"],["a book and two pens","并列主语"],["on the desk","地点状语"]]},
trap:"主语后面跟的修饰语不算数：The students in our class study... 主语是 students（复数），动词用 study 不加 s，别被 class 骗了。",
quiz:[{q:"Neither he nor I ______ wrong.",options:["is","am","are","be"],optZh:["是（单数）","是（I 用）","是（复数）","是（原形）"],answer:1,explain:"neither...nor 就近原则，离动词最近的是 I，用 am。"},
{q:"The teacher with his students ______ in the classroom.",options:["are","is","were","be"],optZh:["是（复数）","是（单数）","是（过去复数）","是（原形）"],answer:1,explain:"主语是 The teacher（单数），with his students 是修饰语，动词用 is。"}]}]},
{id:"be-present",step:3,title:"be 动词与一般现在时",sub:"现在的事、习惯的事",feedKey:"zsb-e1-grammar1",points:[
{h:"be 动词三兄弟 am / is / are",explain:"I am（我是），he/she/it is（他/她/它是），we/you/they are（我们/你/他们是）。否定在 be 后加 not：is not = isn't。疑问把 be 提到主语前面：Are you a student? 回答 Yes, I am. / No, I'm not.",
ex:{en:"She is not at home. Is she at school?",zh:"她不在家。她在学校吗？",parts:[["She is not","否定：be + not"],["at home","在家"],["Is she...?","疑问：be 提前"]]},
trap:"be 动词和实义动词不能叠用：不能说 He is likes music. 要么 He is happy.（be+形容词），要么 He likes music.（实义动词）。",
quiz:[{q:"______ your parents at home?",options:["Is","Are","Am","Be"],optZh:["是（单数）","是（复数）","是（I 用）","是（原形）"],answer:1,explain:"parents 是复数，用 Are 开头提问。"},
{q:"He ______ busy every day.",options:["is","are","does","do"],optZh:["是","是（复数）","做（助动词）","做"],answer:0,explain:"busy 是形容词，前面用 be 动词，He 用 is。"}]},
{h:"一般现在时：习惯与事实",explain:"经常发生的事、客观事实用一般现在时。标志词：always 总是、usually 通常、often 经常、every day 每天。主语单数动词加 -s/-es：watch→watches, study→studies（辅音+y 变 i 加 es），have→has。",
ex:{en:"He studies English every morning.",zh:"他每天早上学英语。",parts:[["He","主语（单数）"],["studies","动词加 -ies"],["English","宾语"],["every morning","标志词：每天早上"]]},
trap:"标志词 every day / usually 出现，基本就是一般现在时，先圈标志词再选动词形式。",
quiz:[{q:"She ______ to school by bus every day.",options:["go","goes","went","going"],optZh:["去（原形）","去（三单）","去了（过去）","正在去"],answer:1,explain:"every day 是标志词，一般现在时；She 单数，go 加 es。"},
{q:"Water ______ at 100 degrees.",options:["boil","boils","boiled","boiling"],optZh:["沸腾（原形）","沸腾（三单）","沸腾了","正在沸腾"],answer:1,explain:"客观事实用一般现在时，Water 是单数概念，动词加 s。"}]},
{h:"do / does 提问与否定",explain:"实义动词的疑问和否定要请助动词 do/does 帮忙：Do you like tea? He doesn't like tea. 关键：does 出现后，后面的实义动词变回原形：Does he like...? 不能说 Does he likes。",
ex:{en:"Does she speak English? Yes, she does.",zh:"她说英语吗？是的，她说。",parts:[["Does she speak","does 提问，speak 用原形"],["Yes, she does","简略回答用 does"]]},
trap:"doesn't 后面动词原形：He doesn't like coffee.（不是 likes）。这是专升本最爱考的坑之一。",
quiz:[{q:"He doesn't ______ football.",options:["likes","like","liked","liking"],optZh:["喜欢（三单）","喜欢（原形）","喜欢过","喜欢中"],answer:1,explain:"doesn't 后面用动词原形 like。"},
{q:"______ your brother work in a bank?",options:["Do","Does","Is","Are"],optZh:["助动词（复数）","助动词（单数）","是（单数）","是（复数）"],answer:1,explain:"brother 单数，实义动词 work 提问用 Does。"}]}]},
{id:"past-future",step:4,title:"一般过去时与将来时",sub:"昨天做了什么，明天做什么",feedKey:"zsb-e2-tense-past-future",points:[
{h:"一般过去时：过去发生并结束",explain:"标志词：yesterday 昨天、last night 昨晚、last week 上周、in 2020、two days ago 两天前。动词变过去式：规则加 -ed（played），不规则要背：go→went, see→saw, buy→bought, take→took, have→had, is→was, are→were。",
ex:{en:"We visited the museum last Sunday.",zh:"我们上周日参观了博物馆。",parts:[["We visited","过去式"],["the museum","宾语"],["last Sunday","标志词：上周日"]]},
trap:"did 出现后动词回原形：Did you go there? 不能说 Did you went。否定 didn't + 原形。",
quiz:[{q:"I ______ a film yesterday evening.",options:["see","sees","saw","seeing"],optZh:["看（原形）","看（三单）","看了（过去）","正在看"],answer:2,explain:"yesterday evening 标志过去时，see 的过去式是 saw。"},
{q:"Did he ______ his homework last night?",options:["finished","finish","finishes","finishing"],optZh:["完成了","完成（原形）","完成（三单）","完成中"],answer:1,explain:"Did 后面动词用原形 finish。"}]},
{h:"将来时 will 与 be going to",explain:"will + 动词原形：临时决定、预测（It will rain tomorrow. 明天会下雨）。be going to + 原形：事先计划、已有迹象（Look at the clouds! It is going to rain.）。标志词：tomorrow 明天、next week 下周、in the future 将来。",
ex:{en:"We are going to visit our teacher next week.",zh:"我们下周打算去看望老师。",parts:[["are going to visit","计划好：将要去看望"],["next week","标志词：下周"]]},
trap:"will 后面永远原形：will go（不是 will goes / will went）。be going to 里的 be 要随主语变：He is going to...",
quiz:[{q:"Look! The bus ______.",options:["comes","is coming","came","come"],optZh:["来（三单）","正在来/马上来","来了","来（原形）"],answer:1,explain:"Look! 提示动作正在发生/马上发生，用现在进行时 is coming。"},
{q:"I think it ______ tomorrow.",options:["rains","rained","will rain","rain"],optZh:["下雨（三单）","下过雨","将会下雨","下雨（原形）"],answer:2,explain:"tomorrow + 预测，用 will rain。"}]},
{h:"时间标志词定 时态（做题法）",explain:"语法题三步：①圈时间标志词（yesterday/every day/tomorrow/now/already）；②看主语单复数；③定动词形式。标志词和时态对号入座：yesterday→过去，every day→现在，tomorrow→将来，now→进行，already/yet→完成。",
ex:{en:"She usually walks to school, but yesterday she took a bus.",zh:"她通常走路去学校，但昨天坐了公交车。",parts:[["usually walks","通常：一般现在时"],["yesterday she took","昨天：一般过去时"]]},
trap:"同一句前后时间不同，时态也要跟着变，别全句用同一个时态。",
quiz:[{q:"He ______ his homework now. Don't disturb him.",options:["does","did","is doing","do"],optZh:["做（三单）","做了","正在做","做（原形）"],answer:2,explain:"now 标志现在进行时 is doing。"},
{q:"They ______ a meeting next Monday.",options:["have","had","will have","has"],optZh:["有（原形）","有过","将会有","有（三单）"],answer:2,explain:"next Monday 是将来，用 will have。"}]}]},
{id:"progressive-modal",step:5,title:"进行时、完成时与情态动词",sub:"正在做、已经做、能不能做",feedKey:"zsb-e2-tense-modal",points:[
{h:"现在进行时 be + doing",explain:"正在发生的动作：am/is/are + 动词-ing。标志词：now 现在、Look! 看、Listen! 听。动词加 ing 规则：write→writing（去 e），run→running（双写末字母），lie→lying。",
ex:{en:"Listen! Someone is singing in the next room.",zh:"听！隔壁有人在唱歌。",parts:[["Listen!","标志词"],["is singing","正在唱"]]},
trap:"表示状态的动词一般不用进行时：I know him.（不能说 I am knowing）。like/love/know/want 用一般现在时。",
quiz:[{q:"Be quiet! The baby ______.",options:["sleeps","is sleeping","slept","sleep"],optZh:["睡觉（三单）","正在睡觉","睡了","睡觉（原形）"],answer:1,explain:"Be quiet 提示正在发生，用 is sleeping。"},
{q:"I ______ the answer now.",options:["am knowing","know","knows","knew"],optZh:["正在知道","知道","知道（三单）","知道（过去）"],answer:1,explain:"know 是状态动词，不用进行时，用一般现在时 know。"}]},
{h:"现在完成时 have/has + done",explain:"过去发生、和现在有关的事：have/has + 过去分词。标志词：already 已经、yet 还（否定/疑问）、ever 曾经、never 从不、since 自从、for + 时间段（for three years 三年了）。since + 时间点，for + 时间段，这是高频考点。",
ex:{en:"I have lived here since 2020.",zh:"我从 2020 年起就住在这里。",parts:[["have lived","现在完成时"],["since 2020","since + 时间点"]]},
trap:"yesterday/last week 这种明确过去时间不能和现在完成时连用，要用一般过去时。have been to（去过已回来）和 have gone to（去了还没回）别混。",
quiz:[{q:"She has worked here ______ five years.",options:["since","for","in","at"],optZh:["自从","长达（时间段）","在","在（点）"],answer:1,explain:"five years 是时间段，用 for；since 后面跟时间点。"},
{q:"—Where is Tom? —He ______ to the library.",options:["has been","has gone","went to","goes"],optZh:["去过（已回）","去了（未回）","去了","去（三单）"],answer:1,explain:"问 Tom 在哪，说明他去了还没回来，用 has gone to。"}]},
{h:"情态动词 can / must / should / may",explain:"情态动词后面永远跟动词原形，自己不变形。can 能/会，must 必须，should 应该，may 可以/也许，need 需要。mustn't 是禁止（千万别），don't have to 是不必，意思完全不同。推测：must be 一定是，can't be 不可能是，may be 可能是。",
ex:{en:"You must finish it today, but you don't have to do it now.",zh:"你今天必须完成，但不必现在就做。",parts:[["must finish","必须完成"],["don't have to","不必"]]},
trap:"情态动词后不加 to（ought to 除外）、动词不加 s：He can swim. 不能说 He can swims / can to swim。",
quiz:[{q:"You ______ smoke here. It's a hospital.",options:["mustn't","don't have to","needn't","may"],optZh:["禁止","不必","不必","可以"],answer:0,explain:"医院禁止吸烟，用 mustn't（禁止）；don't have to 只是不必，语气不够。"},
{q:"He ______ speak English very well.",options:["cans","can","can to","coulds"],optZh:["能（三单）","能","能去","能（过去三单）"],answer:1,explain:"can 不变形，后面跟原形 speak。"}]}]},
{id:"passive",step:6,title:"被动语态",sub:"东西被怎么样",feedKey:"zsb-e3-passive",points:[
{h:"被动结构 be + 过去分词",explain:"主语是动作的承受者时用被动：be + 过去分词（+ by + 动作发出者，可省略）。The window was broken. 窗户被打破了。判断法：问主语是「做动作」还是「被动作」——被，就是被动。",
ex:{en:"English is spoken in many countries.",zh:"许多国家都说英语。",parts:[["English","主语（被说）"],["is spoken","be + 过去分词"],["in many countries","地点状语"]]},
trap:"被动里 be 不能丢、过去分词不能用原形：is made（被制造），不能说 is make。",
quiz:[{q:"The bridge ______ in 2010.",options:["built","was built","builds","is build"],optZh:["建造（过去）","被建造","建造（三单）","是建造（错）"],answer:1,explain:"桥是被建的，2010 是过去，用 was built。"},
{q:"These books ______ in that shop.",options:["sell","sells","are sold","is sold"],optZh:["卖（原形）","卖（三单）","被卖（复数）","被卖（单数）"],answer:2,explain:"书是被卖的，主语 books 复数，用 are sold。"}]},
{h:"各时态的被动",explain:"被动就是把 be 变成对应时态，后面永远跟过去分词：现在 is/are done，过去 was/were done，将来 will be done，完成 has/have been done，情态 can be done。记住公式：时态只变 be，done 不动。",
ex:{en:"The work will be finished tomorrow.",zh:"这项工作明天将被完成。",parts:[["will be finished","将来被动"],["tomorrow","明天"]]},
trap:"has been done 是完成被动，别漏 been：The room has been cleaned. 房间已经被打扫了。",
quiz:[{q:"The problem ______ already.",options:["has solved","has been solved","solved","is solve"],optZh:["已经解决（主动）","已经被解决","解决了","是解决（错）"],answer:1,explain:"问题是被解决的，already 提示完成时，用 has been solved。"},
{q:"A new school ______ here next year.",options:["builds","will build","will be built","built"],optZh:["建（三单）","将建（主动）","将被建","建了"],answer:2,explain:"学校被建，next year 将来，用 will be built。"}]},
{h:"主动变被动的方法",explain:"三步：①原宾语变主语；②动词变 be+过去分词（时态不变）；③原主语放 by 后面（不重要可省）。People speak English here. → English is spoken here. 双宾语（give sb. sth.）两种变法都可以。",
ex:{en:"He gave me a book. → I was given a book.",zh:"他给了我一本书。→ 我被给了一本书。",parts:[["He gave me a book","主动：他给我书"],["I was given a book","被动：我被给书"]]},
trap:"不及物动词没有被动：happen（发生）、arrive（到达）不能用被动。Great changes have taken place. 不能说 have been taken place。",
quiz:[{q:"Great changes ______ in our hometown.",options:["have taken place","have been taken place","took place by","are taken place"],optZh:["已经发生","已经被发生（错）","由…发生","被发生（错）"],answer:0,explain:"take place 是不及物短语，没有被动，用主动完成时。"},
{q:"The letter ______ yesterday.",options:["sent","was sent","sends","is send"],optZh:["寄了（主动）","被寄出","寄（三单）","是寄（错）"],answer:1,explain:"信被寄，yesterday 过去，用 was sent。"}]}]},
{id:"nonfinite-relative",step:7,title:"非谓语与定语从句",sub:"一个句子里第二个动词怎么办",feedKey:"zsb-e2-clause",points:[
{h:"to do / doing / done 怎么选",explain:"一个简单句只有一个谓语，第二个动词要变形：to do 表示目的/将来（I want to go. 我想去）；doing 表示主动/正在（I enjoy reading. 我喜欢读书）；done 表示被动/完成（the broken window 破窗户）。固定搭配：want/decide/hope + to do；enjoy/finish/practice + doing。",
ex:{en:"He decided to study harder and finished reading the book.",zh:"他决定更努力学习，并读完了这本书。",parts:[["decided to study","decide + to do"],["finished reading","finish + doing"]]},
trap:"stop to do 是停下来去做另一件事，stop doing 是停止正在做的事，意思相反，专升本常考。",
quiz:[{q:"She enjoys ______ music.",options:["listen to","listening to","to listen","listened"],optZh:["听（原形）","听（doing）","去听","听了"],answer:1,explain:"enjoy 后面跟 doing：enjoy listening to music。"},
{q:"He stopped ______ a rest because he was tired.",options:["have","having","to have","had"],optZh:["有（原形）","有（doing）","去休息一下","有过"],answer:2,explain:"停下来去休息，stop to do 表示目的。"}]},
{h:"非谓语作定语：doing 主动，done 被动",explain:"修饰名词时：doing 表示主动/进行（the boy standing there 站在那里的男孩），done 表示被动/完成（the book written by him 他写的书），to do 表示将来（the first student to come 第一个要来的学生）。判断：名词和动词是主动还是被动关系。",
ex:{en:"The letter written in English is from my friend.",zh:"那封用英语写的信是我朋友寄的。",parts:[["The letter","主语"],["written in English","done 作定语：信被写"],["is from my friend","谓语"]]},
trap:"先判断主动被动再选形式：the falling leaves（正在落的叶子，主动）vs the fallen leaves（已经落下的叶子，完成）。",
quiz:[{q:"The man ______ to our teacher is my father.",options:["talks","talking","talked","talk"],optZh:["谈话（三单）","正在谈话","谈过话","谈话（原形）"],answer:1,explain:"人主动谈话，用 doing 作定语：the man talking to..."},
{q:"This is the book ______ by Lu Xun.",options:["writes","writing","written","write"],optZh:["写（三单）","正在写","被写","写（原形）"],answer:2,explain:"书被写，用过去分词 written。"}]},
{h:"定语从句 who / which / that",explain:"用一句话修饰名词，就是定语从句。先行词是人用 who/that，是物用 which/that。关系词在从句里作宾语时可以省略：the book (that) I bought 我买的书。作主语不能省略。",
ex:{en:"The girl who is singing is my sister.",zh:"正在唱歌的那个女孩是我妹妹。",parts:[["The girl","先行词（人）"],["who is singing","定语从句修饰 girl"],["is my sister","主句谓语"]]},
trap:"先行词是人且关系词作宾语可用 whom/that；介词后只能用 whom/which，不能用 that：the man with whom I talked。",
quiz:[{q:"This is the house ______ I bought last year.",options:["who","which","whom","whose"],optZh:["谁","哪一个（物）","谁（宾格）","谁的"],answer:1,explain:"先行词 house 是物，用 which（也可用 that）。"},
{q:"The student ______ won the prize is from our class.",options:["which","whom","who","whose"],optZh:["哪一个（物）","谁（宾格）","谁（主格）","谁的"],answer:2,explain:"先行词 student 是人，关系词作主语，用 who。"}]}]},
{id:"clauses",step:8,title:"状语从句与名词性从句",sub:"把两句话连成一句",feedKey:"zsb-e4-clauses",points:[
{h:"时间、条件、原因状语从句",explain:"when/while 当……时，before 在……之前，after 在……之后，until 直到，as soon as 一……就。条件 if 如果；原因 because 因为。铁律：时间/条件状语从句里，将来用现在时代替（主将从现）：If it rains tomorrow, we will stay at home.",
ex:{en:"If it rains tomorrow, we will not go out.",zh:"如果明天下雨，我们就不出去了。",parts:[["If it rains tomorrow","条件从句：用现在时 rains"],["we will not go out","主句：将来时"]]},
trap:"主将从现是专升本必考：If you will come 是错的，要说 If you come。",
quiz:[{q:"I will call you as soon as I ______ home.",options:["will get","get","got","gets"],optZh:["将会到","到（原形）","到了","到（三单）"],answer:1,explain:"as soon as 引导时间从句，主将从现，用 get。"},
{q:"______ he was ill, he didn't go to school.",options:["Because","So","But","If"],optZh:["因为","所以","但是","如果"],answer:0,explain:"前后是因果关系：因为生病，所以没去学校，用 Because 开头。"}]},
{h:"让步与结果：although / so...that",explain:"although/though 虽然，后面跟句子；despite/in spite of 尽管，后面跟名词。so + 形容词 + that 如此……以至于；such + 名词 + that。too...to 太……而不能；enough to 足够……可以。",
ex:{en:"Although he was tired, he kept working.",zh:"虽然他累了，但还是继续工作。",parts:[["Although he was tired","让步从句"],["he kept working","主句：重点在后"]]},
trap:"although 和 but 不能同时用在一句里（中文可以，英文不行）。despite 后面不能跟句子，要跟名词：despite the rain。",
quiz:[{q:"______ the heavy rain, they went out.",options:["Although","Despite","Because","So"],optZh:["虽然","尽管（跟名词）","因为","所以"],answer:1,explain:"the heavy rain 是名词短语，用 Despite。"},
{q:"He is ______ young to go to school.",options:["so","too","very","such"],optZh:["如此","太……而不能","非常","如此（跟名词）"],answer:1,explain:"too...to 结构：太小了还不能上学。"}]},
{h:"名词性从句：that / whether / what",explain:"一句话当名词用：主语从句 What he said is true.（他说的是真的）；宾语从句 I know that he is right.（我知道他是对的）；whether 是否。宾语从句语序必须是陈述语序：Do you know where he lives?（不是 where does he live）。",
ex:{en:"Do you know where the library is?",zh:"你知道图书馆在哪里吗？",parts:[["Do you know","主句提问"],["where the library is","宾语从句：陈述语序 is 在后"]]},
trap:"宾语从句里疑问词后用陈述语序，这是最常考的坑：where he is（对）/ where is he（错，放在从句里）。",
quiz:[{q:"Can you tell me ______?",options:["where is the station","where the station is","the station is where","where does the station"],optZh:["车站在哪（疑问语序）","车站在哪（陈述语序）","车站是在哪","车站做哪"],answer:1,explain:"宾语从句用陈述语序：where the station is。"},
{q:"______ he will come or not is still unknown.",options:["That","Whether","What","If"],optZh:["那","是否","什么","如果"],answer:1,explain:"主语从句表示是否用 Whether，if 不能引导主语从句。"}]}]},
{id:"virtual",step:9,title:"虚拟语气与倒装",sub:"专升本考点，假设和强调",feedKey:"zsb-e5-virtual",points:[
{h:"虚拟条件句：与现在/过去相反",explain:"假设和事实相反：与现在相反 If I were you, I would...（如果我是你，我会……）从句用过去式（be 一律 were），主句 would + 原形。与过去相反：If I had known, I would have helped.（早知道我就帮忙了）从句 had + done，主句 would have + done。",
ex:{en:"If I were you, I would take the chance.",zh:"如果我是你，我会抓住这个机会。",parts:[["If I were you","虚拟：be 用 were"],["I would take","主句 would + 原形"]]},
trap:"虚拟里 be 动词一律 were，不管主语是谁：If he were here... 这是标志性考点。",
quiz:[{q:"If I ______ rich, I would travel around the world.",options:["am","was","were","be"],optZh:["是（现在）","是（过去单数）","是（虚拟）","是（原形）"],answer:2,explain:"与现在事实相反的虚拟，be 用 were。"},
{q:"If you had come earlier, you ______ him.",options:["would meet","would have met","will meet","meet"],optZh:["会见","本可以见到","将会见","见"],answer:1,explain:"与过去相反：主句 would have + 过去分词。"}]},
{h:"wish / suggest 的虚拟",explain:"wish 后面：希望现在不同用过去式（I wish I knew. 我要是知道就好了）；希望过去不同用 had done。suggest/insist/demand/order + that + 主语 + (should) + 原形，should 可省略：I suggest that he (should) go.",
ex:{en:"The teacher suggested that we read more books.",zh:"老师建议我们多读书。",parts:[["suggested that we read","suggest + that + 原形（should 省略）"]]},
trap:"suggest 表示建议时从句用原形；表示表明/暗示时用正常时态。insist 表示坚持认为用正常时态，坚持要求用虚拟。",
quiz:[{q:"I wish I ______ fly like a bird.",options:["can","could","will","may"],optZh:["能","能（虚拟过去）","将","可以"],answer:1,explain:"wish 后与现在相反，用过去式 could。"},
{q:"He insisted that she ______ with us.",options:["goes","went","go","going"],optZh:["去（三单）","去了","去（原形）","正在去"],answer:2,explain:"insist 表示坚持要求，从句用 (should) + 原形 go。"}]},
{h:"倒装：否定词开头与 only",explain:"否定词放句首要部分倒装（助动词提前）：Never have I seen such a film. 我从未看过这样的电影。Only + 状语放句首也倒装：Only in this way can we learn well. So do I. 我也是；Neither do I. 我也不。",
ex:{en:"Only by working hard can we succeed.",zh:"只有努力我们才能成功。",parts:[["Only by working hard","Only + 状语提前"],["can we succeed","部分倒装：can 提前"]]},
trap:"Only 修饰主语时不倒装：Only he knows.（只有他知道）不倒装。倒装只在 Only 修饰状语放句首时。",
quiz:[{q:"Never ______ such a beautiful place.",options:["I have seen","have I seen","I saw","did I saw"],optZh:["我看过（正常序）","我看过（倒装）","我看了","我看了（错）"],answer:1,explain:"Never 否定词开头，部分倒装 have I seen。"},
{q:"—I can't swim. —______.",options:["So can I","Neither can I","So I can","Neither I can"],optZh:["我也会","我也不会","我也会（错序）","我也不会（错序）"],answer:1,explain:"前面否定，我也不用 Neither can I。"}]}]}
];

/* ===== 英语语法模块: 独立入口, 9 步章节, 进度独立保存, 错题进主错题本 ===== */
(function () {
  "use strict";
  var LS_KEY = "grammar-module-v1";
  var DB_KEY = "xiangmu-guanli-offline-db-v1";
  var overlay = null, dirtyDb = false;
  var view = { name: "home", chapter: 0, point: 0 };
  var answered = {}; /* 本次打开内的答题状态 quizId -> selected index */

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function loadProgress() {
    try {
      var p = JSON.parse(localStorage.getItem(LS_KEY) || "null");
      if (p && typeof p === "object") return p;
    } catch (e) {}
    return { donePoints: {}, quizRight: {}, last: null };
  }
  function saveProgress(p) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(p)); } catch (e) {}
  }
  var prog = loadProgress();
  function pointKey(ci, pi) { return GR_CHAPTERS[ci].id + ":" + pi; }
  function quizKey(ci, pi, qi) { return GR_CHAPTERS[ci].id + ":" + pi + ":" + qi; }
  function pointDone(ci, pi) {
    var pts = GR_CHAPTERS[ci].points[pi];
    return pts.quiz.every(function (_, qi) { return prog.quizRight[quizKey(ci, pi, qi)]; });
  }
  function chapterDone(ci) {
    return GR_CHAPTERS[ci].points.every(function (_, pi) { return pointDone(ci, pi); });
  }
  function feedDoneKeys() {
    var set = {};
    try {
      var db = JSON.parse(localStorage.getItem(DB_KEY) || "null");
      (db && db.studyCompletions || []).forEach(function (c) { set[c.lessonKey] = true; });
    } catch (e) {}
    return set;
  }
  function dueGrammarMistakes() {
    var n = 0, t = today();
    try {
      var db = JSON.parse(localStorage.getItem(DB_KEY) || "null");
      (db && db.mistakes || []).forEach(function (m) {
        if (String(m.key || "").indexOf("grammar-") === 0 && !m.mastered && m.dueDate <= t) n++;
      });
    } catch (e) {}
    return n;
  }
  /* 错题写回主错题本(与刷课同一本), 关模块时刷新页面让主界面同步, 进度不丢 */
  function recordMistake(ci, pi, qi, correct) {
    try {
      var db = JSON.parse(localStorage.getItem(DB_KEY) || "null");
      if (!db || !Array.isArray(db.mistakes)) return;
      if (!db.nextIds) db.nextIds = {};
      var ch = GR_CHAPTERS[ci], pt = ch.points[pi], q = pt.quiz[qi];
      var key = "grammar-" + quizKey(ci, pi, qi).replace(/:/g, "-");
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
            projectName: "重庆专升本备考", stageTitle: "英语语法模块",
            lessonTitle: "语法第 " + ch.step + " 步：" + ch.title,
            question: q.q, options: q.options, answer: q.answer,
            explain: q.explain, wrongWhy: pt.trap, detail: "",
            wrongCount: 1, correctStreak: 0, dueDate: t, mastered: false, lastDate: t,
            errTag: "grammar", errLabel: "语法 · " + ch.title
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
  function speak(text) {
    try {
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US"; u.rate = 0.92;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function ensureOverlay() {
    if (overlay) return overlay;
    overlay = document.createElement("div");
    overlay.id = "gr-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", "英语语法模块");
    document.body.appendChild(overlay);
    return overlay;
  }
  function openPanel(ci, pi) {
    prog = loadProgress();
    if (typeof ci === "number") view = { name: "point", chapter: ci, point: pi || 0 };
    else view = { name: "home", chapter: 0, point: 0 };
    ensureOverlay().style.display = "block";
    document.body.style.overflow = "hidden";
    render();
  }
  function closePanel() {
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    if (overlay) overlay.style.display = "none";
    document.body.style.overflow = "";
    if (dirtyDb) { dirtyDb = false; setTimeout(function () { location.reload(); }, 60); }
  }
  function resumeTarget() {
    if (prog.last && GR_CHAPTERS[prog.last.chapter]) return prog.last;
    for (var ci = 0; ci < GR_CHAPTERS.length; ci++) {
      for (var pi = 0; pi < GR_CHAPTERS[ci].points.length; pi++) {
        if (!pointDone(ci, pi)) return { chapter: ci, point: pi };
      }
    }
    return { chapter: 0, point: 0 };
  }
  function renderHome() {
    var feed = feedDoneKeys();
    var doneCh = GR_CHAPTERS.filter(function (_, ci) { return chapterDone(ci); }).length;
    var rt = resumeTarget();
    var allDone = doneCh === GR_CHAPTERS.length;
    var h = '<div class="gr-wrap">';
    h += '<div class="gr-top"><div><h1>英语语法</h1><div class="gr-sub">9 步从词性走到虚拟倒装 · 已完成 ' + doneCh + ' / 9 章</div></div>' +
      '<button type="button" class="gr-close" id="gr-close" aria-label="关闭语法模块">✕</button></div>';
    h += '<div class="gr-hero"><h2>' + (allDone ? "9 章全部完成，定期回看错题" : "语法是英语的地基，一步一步来") + '</h2>' +
      '<p>每章 3 个知识点：通俗讲解、例句逐词拆解、易错对照，再做 2 道练习。答错的题自动进错题本，和刷课共用一本；刷课里学过的语法课，这里会标出来，不用重复学。</p>' +
      '<div class="gr-hero-btns"><button type="button" class="gr-hero-btn" id="gr-resume">' +
      (allDone ? "从第 1 章复习" : "继续学习：第 " + GR_CHAPTERS[rt.chapter].step + " 步 · " + esc(GR_CHAPTERS[rt.chapter].title)) + '</button></div></div>';
    GR_CHAPTERS.forEach(function (ch, ci) {
      var done = chapterDone(ci);
      var ptsDone = ch.points.filter(function (_, pi) { return pointDone(ci, pi); }).length;
      var feedLearned = !!feed[ch.feedKey];
      h += '<button type="button" class="gr-chapter" data-gr-chapter="' + ci + '">' +
        '<span class="gr-step">' + (done ? "✓" : ch.step) + '</span>' +
        '<span class="gr-ch-main"><span class="gr-ch-title">第 ' + ch.step + ' 步：' + esc(ch.title) + '</span>' +
        '<span class="gr-ch-sub">' + esc(ch.sub) + ' · 知识点 ' + ptsDone + ' / ' + ch.points.length +
        (done ? ' · 已完成' : feedLearned ? ' · 刷课已学过，可来巩固' : '') + '</span></span>' +
        '<span class="gr-ch-go">' + (done ? "复习" : ptsDone ? "继续" : "开始") + ' →</span></button>';
    });
    h += '<p class="gr-note">进度保存在这台电脑的浏览器里，关掉再打开会接着上次的位置。语法题做错进「复习」页的错题本，到期会提醒重做。</p>';
    h += '</div>';
    overlay.innerHTML = h;
    overlay.scrollTop = 0;
    document.getElementById("gr-close").addEventListener("click", closePanel);
    document.getElementById("gr-resume").addEventListener("click", function () {
      view = { name: "point", chapter: rt.chapter, point: rt.point }; render();
    });
    overlay.querySelectorAll("[data-gr-chapter]").forEach(function (b) {
      b.addEventListener("click", function () {
        var ci = Number(b.getAttribute("data-gr-chapter"));
        var pi = 0;
        for (var i = 0; i < GR_CHAPTERS[ci].points.length; i++) {
          if (!pointDone(ci, i)) { pi = i; break; }
        }
        view = { name: "point", chapter: ci, point: pi }; render();
      });
    });
  }
  function renderPoint(keepScroll) {
    var savedScroll = keepScroll && overlay ? overlay.scrollTop : 0;
    var ci = view.chapter, pi = view.point;
    var ch = GR_CHAPTERS[ci], pt = ch.points[pi];
    prog.last = { chapter: ci, point: pi };
    saveProgress(prog);
    var h = '<div class="gr-wrap">';
    h += '<div class="gr-top"><div><h1>第 ' + ch.step + ' 步：' + esc(ch.title) + '</h1>' +
      '<div class="gr-sub">知识点 ' + (pi + 1) + ' / ' + ch.points.length + (chapterDone(ci) ? ' · 本章已完成' : '') + '</div></div>' +
      '<button type="button" class="gr-close" id="gr-close" aria-label="关闭语法模块">✕</button></div>';
    h += '<div class="gr-tabs" role="group" aria-label="本章知识点">' + ch.points.map(function (p, i) {
      return '<button type="button" class="gr-tab' + (i === pi ? " on" : "") + '" data-gr-point="' + i + '">' +
        (pointDone(ci, i) ? "✓ " : "") + esc(p.h) + '</button>';
    }).join("") + '</div>';
    h += '<section class="gr-card"><h2>' + esc(pt.h) + '</h2><p class="gr-explain">' + esc(pt.explain) + '</p>';
    h += '<div class="gr-ex"><div class="gr-ex-en">' + esc(pt.ex.en) +
      ' <button type="button" class="gr-speak" id="gr-speak">朗读</button></div>' +
      '<div class="gr-ex-zh">' + esc(pt.ex.zh) + '</div><div class="gr-parts">' +
      pt.ex.parts.map(function (p) {
        return '<span class="gr-part"><b>' + esc(p[0]) + '</b><small>' + esc(p[1]) + '</small></span>';
      }).join("") + '</div></div>';
    h += '<div class="gr-trap"><span class="gr-trap-tag">易错</span>' + esc(pt.trap) + '</div></section>';
    pt.quiz.forEach(function (q, qi) {
      var qid = quizKey(ci, pi, qi);
      var sel = answered[qid];
      var done = typeof sel === "number";
      h += '<section class="gr-card"><h3>练习 ' + (qi + 1) + (prog.quizRight[qid] ? ' <span class="gr-right-tag">已答对</span>' : '') + '</h3>' +
        '<p class="gr-q">' + esc(q.q) + '</p><div class="gr-opts">';
      q.options.forEach(function (opt, oi) {
        var cls = "gr-opt";
        if (done && oi === q.answer) cls += " correct";
        else if (done && oi === sel) cls += " wrong";
        h += '<button type="button" class="' + cls + '" data-gr-quiz="' + qi + '" data-gr-opt="' + oi + '"' +
          (done ? " disabled" : "") + '><span class="gr-opt-letter">' + "ABCD"[oi] + '</span>' +
          '<span>' + esc(opt) + (done && q.optZh && q.optZh[oi] ? '<small class="gr-opt-zh">' + esc(q.optZh[oi]) + '</small>' : '') + '</span></button>';
      });
      h += '</div>';
      if (done) {
        var right = sel === q.answer;
        h += '<div class="gr-feedback ' + (right ? "ok" : "bad") + '">' +
          (right ? "答对了。" : "答错了，已进错题本，到期在「复习」里重做。") + esc(q.explain) +
          (right ? "" : ' <button type="button" class="gr-retry" data-gr-retry="' + qi + '">再试一次</button>') + '</div>';
      }
      h += '</section>';
    });
    var isLastPoint = pi === ch.points.length - 1;
    var isLastChapter = ci === GR_CHAPTERS.length - 1;
    h += '<div class="gr-nav"><button type="button" class="gr-nav-btn ghost" id="gr-home">← 全部章节</button>';
    if (!isLastPoint) h += '<button type="button" class="gr-nav-btn" id="gr-next">下一个知识点 →</button>';
    else if (!isLastChapter) h += '<button type="button" class="gr-nav-btn" id="gr-next-ch">下一章：第 ' + GR_CHAPTERS[ci + 1].step + ' 步 →</button>';
    else h += '<button type="button" class="gr-nav-btn" id="gr-home2">回到全部章节</button>';
    h += '</div></div>';
    overlay.innerHTML = h;
    overlay.scrollTop = savedScroll;
    document.getElementById("gr-close").addEventListener("click", closePanel);
    document.getElementById("gr-home").addEventListener("click", function () { view = { name: "home", chapter: 0, point: 0 }; render(); });
    var home2 = document.getElementById("gr-home2");
    if (home2) home2.addEventListener("click", function () { view = { name: "home", chapter: 0, point: 0 }; render(); });
    var next = document.getElementById("gr-next");
    if (next) next.addEventListener("click", function () { view.point++; render(); });
    var nextCh = document.getElementById("gr-next-ch");
    if (nextCh) nextCh.addEventListener("click", function () { view = { name: "point", chapter: ci + 1, point: 0 }; render(); });
    document.getElementById("gr-speak").addEventListener("click", function () { speak(pt.ex.en); });
    overlay.querySelectorAll("[data-gr-point]").forEach(function (b) {
      b.addEventListener("click", function () { view.point = Number(b.getAttribute("data-gr-point")); render(); });
    });
    overlay.querySelectorAll("[data-gr-quiz]").forEach(function (b) {
      b.addEventListener("click", function () {
        var qi = Number(b.getAttribute("data-gr-quiz"));
        var oi = Number(b.getAttribute("data-gr-opt"));
        var q = pt.quiz[qi], qid = quizKey(ci, pi, qi);
        answered[qid] = oi;
        var correct = oi === q.answer;
        if (correct) { prog.quizRight[qid] = true; saveProgress(prog); }
        recordMistake(ci, pi, qi, correct);
        render(true);
      });
    });
    overlay.querySelectorAll("[data-gr-retry]").forEach(function (b) {
      b.addEventListener("click", function () {
        delete answered[quizKey(ci, pi, Number(b.getAttribute("data-gr-retry")))];
        render(true);
      });
    });
  }
  function render(keepScroll) {
    if (!overlay) return;
    if (view.name === "point") renderPoint(keepScroll); else renderHome();
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay && overlay.style.display !== "none") closePanel();
  });

  /* ---------- 底部导航入口: 语法(与公式入口同一方式, 幂等补插) ---------- */
  function navButtons() {
    return Array.prototype.slice.call(document.querySelectorAll("button")).filter(function (b) {
      var t = (b.textContent || "").replace(/[\s\d]/g, "");
      return ["刷课", "项目", "词库", "单词", "短文", "复习", "任务", "公式"].indexOf(t) >= 0;
    });
  }
  function updateBadge() {
    var badge = document.getElementById("gr-nav-badge");
    if (!badge) return;
    var n = dueGrammarMistakes();
    badge.textContent = n > 0 ? String(n) : "";
    badge.style.display = n > 0 ? "flex" : "none";
  }
  function ensureNavEntry() {
    if (document.getElementById("gr-nav-btn")) { updateBadge(); return; }
    var btns = navButtons();
    if (btns.length < 5) return;
    var parent = btns[0].parentElement;
    if (!parent || btns.some(function (b) { return b.parentElement !== parent; })) return;
    var ref = btns.filter(function (b) { return (b.textContent || "").indexOf("任务") >= 0; })[0] || null;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "gr-nav-btn";
    btn.className = btns[0].className;
    btn.setAttribute("aria-label", "语法, 英语语法 9 步模块");
    btn.innerHTML =
      '<span style="position:relative;display:flex;height:2rem;width:2.75rem;align-items:center;justify-content:center;border-radius:999px;font-size:15px;font-weight:700;color:#0a5a68">Aa' +
      '<span id="gr-nav-badge" style="position:absolute;top:-4px;right:2px;display:none;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 4px;border-radius:999px;background:#c47b12;color:#fff;font-size:11px;font-weight:700"></span></span>' +
      '<span style="font-size:12px;line-height:1.2;color:#40606c">语法</span>';
    btn.addEventListener("click", function () { openPanel(); });
    if (ref) parent.insertBefore(btn, ref); else parent.appendChild(btn);
    updateBadge();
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
  window.__grOpen = openPanel;
  window.__grTest = {
    chapters: GR_CHAPTERS.length,
    points: GR_CHAPTERS.reduce(function (a, c) { return a + c.points.length; }, 0),
    quizzes: GR_CHAPTERS.reduce(function (a, c) {
      return a + c.points.reduce(function (x, p) { return x + p.quiz.length; }, 0);
    }, 0),
    progress: function () { return loadProgress(); }
  };
})();
