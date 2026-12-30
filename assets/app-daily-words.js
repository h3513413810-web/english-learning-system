// 项目管理离线版 · app-daily-words.js
// 与 index.html 同文件夹的 assets/ 里, 保持在一起打开; 拆出来是为了让开屏先显示, 不再白屏等全部脚本。
(function(){
"use strict";
var LS_KEY="daily-words-v1", DB_KEY="xiangmu-guanli-offline-db-v1";
var BAND_LABEL=["核心一 · 最高频","核心二 · 高频","核心三 · 高频","核心四 · 中高频","核心五 · 中高频","核心六 · 核心收官","拓展一","拓展二","拓展三","拓展四"];
var EXAMPLES={
sit:["Please sit here and rest.","请坐在这里休息一下。"],away:["He is away from home this week.","他这周不在家。"],until:["We waited until nine o'clock.","我们一直等到九点。"],power:["Knowledge is power.","知识就是力量。"],hour:["The trip takes one hour.","这趟路程需要一小时。"],game:["We watched a football game last night.","我们昨晚看了一场足球比赛。"],line:["Please stand in line.","请排队站好。"],political:["He is interested in political news.","他对政治新闻感兴趣。"],end:["At the end of the road is a school.","这条路的尽头是一所学校。"],among:["She is popular among her classmates.","她在同学中很受欢迎。"],ever:["Have you ever been to Beijing?","你曾经去过北京吗？"],stand:["Please stand up and read the sentence.","请站起来读这个句子。"],bad:["Smoking is bad for your health.","吸烟对你的健康有害。"],lose:["Do not lose your key again.","别再把钥匙弄丢了。"],member:["He is a member of the English club.","他是英语俱乐部的一名成员。"],pay:["How much do you pay for the book?","你买这本书花了多少钱？"],law:["Everyone must obey the law.","每个人都必须遵守法律。"],car:["My father drives a car to work.","我父亲开车去上班。"],include:["The price includes breakfast.","这个价格包括早餐。"],continue:["Please continue reading.","请继续读下去。"],
later:["I will call you later.","我稍后给你打电话。"],community:["Our community is clean and quiet.","我们的社区干净又安静。"],least:["At least ten students came.","至少来了十名学生。"],president:["The president gave a speech yesterday.","总统昨天发表了讲话。"],minute:["Wait a minute, please.","请等一分钟。"],several:["I have several questions to ask.","我有几个问题想问。"],kid:["The kid is playing in the park.","那个孩子正在公园里玩。"],body:["Exercise is good for your body.","运动对你的身体有好处。"],nothing:["There is nothing in the box.","盒子里什么也没有。"],ago:["I met him two years ago.","我两年前见过他。"],lead:["Hard work can lead to success.","努力可以带来成功。"],watch:["We watch English videos every day.","我们每天看英语视频。"],parent:["Every parent loves their child.","每一位父母都爱自己的孩子。"],stop:["Please stop talking and listen.","请停止说话，认真听。"],
face:["Wash your face before breakfast.","早餐前先洗脸。"],anything:["Do you need anything else?","你还需要别的东西吗？"],create:["We can create a better future.","我们可以创造更美好的未来。"],public:["This is a public library.","这是一座公共图书馆。"],add:["Add some water to the cup.","往杯子里加一些水。"],spend:["I spend two hours on English every day.","我每天花两小时学英语。"],art:["She likes art and music.","她喜欢艺术和音乐。"],sure:["Are you sure about the answer?","你确定这个答案吗？"],war:["War brings pain to many families.","战争给许多家庭带来痛苦。"],party:["We had a birthday party last Sunday.","我们上周日办了一个生日聚会。"],result:["Hard work brings good results.","努力会带来好结果。"],reason:["Tell me the reason for your choice.","告诉我你这样选择的理由。"],low:["The price is low today.","今天的价格很低。"],win:["Our team won the game.","我们队赢得了比赛。"],girl:["The girl in red is my sister.","穿红衣服的女孩是我妹妹。"],guy:["That guy is my best friend.","那个小伙子是我最好的朋友。"],early:["I get up early every morning.","我每天早上起得很早。"],himself:["He taught himself English.","他自学了英语。"],moment:["Wait a moment, please.","请稍等片刻。"],force:["Wind is a strong force of nature.","风是大自然的一种强大力量。"],offer:["The school offers free English classes.","学校提供免费的英语课程。"],
foot:["My left foot hurts after running.","跑步后我的左脚疼。"],boy:["The boy is reading a story book.","那个男孩正在读故事书。"],maybe:["Maybe it will rain tomorrow.","明天也许会下雨。"],toward:["We walked toward the station.","我们朝车站走去。"],able:["You will be able to speak English well.","你将能够说好英语。"],policy:["The school has a new policy.","学校有一项新政策。"],music:["I listen to music when I rest.","我休息时听音乐。"],consider:["Please consider my advice.","请考虑一下我的建议。"],actually:["Actually, the test was not difficult.","事实上，这次考试并不难。"],buy:["I want to buy a new dictionary.","我想买一本新词典。"],probably:["He will probably come tomorrow.","他明天大概会来。"],wait:["Please wait for me at the gate.","请在校门口等我。"],die:["Plants die without water.","植物没有水就会死。"],send:["Please send me the file tonight.","请今晚把文件发给我。"],expect:["We expect good news soon.","我们期待很快有好消息。"],fall:["Leaves fall in autumn.","秋天树叶会落下。"],nation:["China is a great nation.","中国是一个伟大的国家。"],cut:["Cut the paper into two parts.","把纸剪成两部分。"],college:["He studies at a college in Chongqing.","他在重庆的一所学院学习。"],death:["The news of his death made us sad.","他去世的消息让我们很难过。"],
course:["I take an English course every week.","我每周上一门英语课程。"],someone:["Someone is knocking at the door.","有人在敲门。"],experience:["Work experience is very important.","工作经验非常重要。"],behind:["The library is behind the school.","图书馆在学校后面。"],kill:["Smoking can kill people slowly.","吸烟会慢慢害死人。"],suggest:["I suggest reading English every morning.","我建议每天早上读英语。"],class:["Our class has forty students.","我们班有四十名学生。"],care:["Take care of your health.","照顾好你的健康。"],perhaps:["Perhaps he is busy today.","也许他今天很忙。"],field:["He works in the field of engineering.","他在工程领域工作。"],else:["What else do you need?","你还需要别的什么吗？"],pass:["I hope I can pass the exam.","我希望能通过考试。"],former:["He is a former teacher of mine.","他是我以前的老师。"],sell:["This shop sells books and pens.","这家店卖书和钢笔。"],major:["My major is mechanical engineering.","我的专业是机械工程。"],sometimes:["Sometimes I ride a bike to school.","有时我骑自行车去学校。"],require:["This job requires patience.","这份工作需要耐心。"],development:["The development of technology is fast.","科技的发展很快。"],themselves:["They finished the work themselves.","他们自己完成了这项工作。"],report:["Please write a report about the trip.","请写一篇关于这次旅行的报告。"],
role:["Teachers play an important role in our life.","老师在我们的生活中起着重要作用。"],economic:["Economic growth brings more jobs.","经济增长带来更多工作机会。"],rate:["The rate of growth is high.","增长的速度很快。"],strong:["He is strong and healthy.","他强壮又健康。"],drug:["Do not take this drug without a doctor.","没有医生指导不要吃这种药。"],leader:["A good leader listens to others.","好的领导者会倾听他人。"],light:["Turn on the light, please.","请把灯打开。"],voice:["Her voice is clear and sweet.","她的声音清晰又甜美。"],wife:["His wife is a teacher.","他的妻子是一名老师。"],police:["The police helped us find the way.","警察帮我们找到了路。"],mind:["Reading opens your mind.","阅读能开阔你的思想。"],pull:["Pull the door open, please.","请把门拉开。"],free:["The class is free for students.","这门课对学生免费。"],military:["He joined the military after college.","他大学毕业后参军了。"],price:["The price of the phone is high.","这部手机的价格很高。"],decision:["It was a difficult decision.","这是一个艰难的决定。"],explain:["Please explain the word to me.","请给我解释一下这个词。"],son:["Their son studies in Chongqing.","他们的儿子在重庆读书。"],develop:["We should develop good study habits.","我们应该养成良好的学习习惯。"],view:["From here we can see a beautiful view.","从这里我们能看到美丽的景色。"],
relationship:["They have a good relationship.","他们的关系很好。"],road:["This road leads to the station.","这条路通往车站。"],arm:["He hurt his arm in the game.","他在比赛中伤了手臂。"],federal:["It is a federal law.","这是一项联邦法律。"],break:["Let's take a break for ten minutes.","我们休息十分钟吧。"],receive:["I received a letter from my friend.","我收到了一封朋友的信。"],international:["English is an international language.","英语是一门国际语言。"],action:["Action speaks louder than words.","行动胜于言语。"],model:["He made a model of a bridge.","他做了一个桥梁模型。"],join:["Would you like to join our club?","你想加入我们的俱乐部吗？"],season:["Spring is my favorite season.","春天是我最喜欢的季节。"],tax:["Everyone should pay tax.","每个人都应该纳税。"],director:["The director will meet us tomorrow.","主任明天会见我们。"],position:["What is your position in the company?","你在公司是什么职位？"],player:["He is a good football player.","他是一名优秀的足球运动员。"],agree:["I agree with you.","我同意你的看法。"],especially:["I like fruit, especially bananas.","我喜欢水果，尤其是香蕉。"],pick:["Pick the right answer.","选出正确的答案。"],wear:["Students wear uniforms at school.","学生在学校穿校服。"],paper:["Write your name on the paper.","把你的名字写在纸上。"],
special:["Today is a special day.","今天是一个特别的日子。"],space:["There is space for one more chair.","还有放一把椅子的空间。"],ground:["The ground is wet after rain.","雨后地面是湿的。"],form:["Please fill in this form.","请填写这张表格。"],support:["My family supports my study.","我的家人支持我的学习。"],event:["The sports event starts tomorrow.","运动会明天开始。"],official:["This is an official letter.","这是一封正式信件。"],everyone:["Everyone in class passed the test.","班里每个人都通过了考试。"],center:["The library is in the center of the school.","图书馆在学校中心。"],couple:["A couple of students are waiting outside.","几个学生在外面等着。"],site:["This is the site of the new school.","这是新学校的选址。"],project:["We finished the project together.","我们一起完成了这个项目。"],hit:["The ball hit the wall.","球撞到了墙上。"],base:["The base of the machine is heavy.","这台机器的底座很重。"],activity:["Reading is a good activity.","阅读是一项很好的活动。"],star:["We can see stars at night.","我们晚上能看到星星。"],table:["Put the book on the table.","把书放在桌子上。"],court:["The court will decide the case.","法院将裁决这个案件。"],produce:["This factory produces cars.","这家工厂生产汽车。"],teach:["She teaches English at our school.","她在我们学校教英语。"],
oil:["We need oil to cook the food.","我们做饭需要油。"],half:["Half of the students are girls.","一半的学生是女生。"],situation:["The situation is getting better.","情况正在好转。"],industry:["The car industry is growing fast.","汽车工业发展很快。"],figure:["Please write the figure clearly.","请把数字写清楚。"],image:["The image on the screen is clear.","屏幕上的图像很清晰。"],itself:["The machine can stop itself.","这台机器能自己停下来。"],cover:["The book covers many topics.","这本书涵盖许多话题。"],quite:["The test was quite easy.","这次考试相当容易。"],picture:["Draw a picture of your school.","画一幅你学校的图画。"],piece:["I ate a piece of bread.","我吃了一块面包。"],land:["Farmers work on the land.","农民在土地上劳作。"],recent:["In recent years, the city has changed a lot.","近年来，这座城市变化很大。"],describe:["Please describe your hometown.","请描述一下你的家乡。"],product:["This product is made in China.","这个产品是中国制造的。"],doctor:["The doctor told me to rest.","医生让我休息。"],wall:["There is a map on the wall.","墙上有一张地图。"],patient:["The patient needs more rest.","这位病人需要多休息。"],movie:["We watched a movie last night.","我们昨晚看了一部电影。"],certain:["I am certain about the answer.","我对这个答案很确定。"],
north:["Beijing is in the north of China.","北京在中国北方。"],catch:["Catch the ball, please.","请接住这个球。"],baby:["The baby is sleeping now.","宝宝现在正在睡觉。"],computer:["I study English on the computer.","我在电脑上学英语。"],type:["What type of music do you like?","你喜欢什么类型的音乐？"],draw:["He can draw very well.","他画画画得很好。"],republican:["He is a Republican voter.","他是一名共和党选民。"],organization:["She works for an international organization.","她为一个国际组织工作。"],tree:["There is a big tree near my home.","我家附近有一棵大树。"],nearly:["It is nearly nine o'clock.","快到九点了。"],cause:["Smoking is a cause of illness.","吸烟是疾病的一个原因。"],hair:["She has long black hair.","她有一头乌黑的长发。"],soon:["I will come back soon.","我很快就回来。"],billion:["China has over one billion people.","中国有十多亿人口。"],chance:["This is a good chance to learn.","这是一个学习的好机会。"],brother:["My brother is two years older than me.","我哥哥比我大两岁。"],realize:["I realized my mistake at once.","我立刻意识到了自己的错误。"],hundred:["There are one hundred students here.","这里有一百名学生。"],plant:["Water the plant every day.","每天给植物浇水。"],term:["This term we have four subjects.","这学期我们有四门课。"],
letter:["I wrote a letter to my friend.","我给朋友写了一封信。"],condition:["The machine is in good condition.","这台机器状况良好。"],choice:["You made a good choice.","你做了一个很好的选择。"],rule:["Follow the rules in class.","在课堂上要遵守规则。"],daughter:["Their daughter is a doctor.","他们的女儿是一名医生。"],administration:["He works in school administration.","他在学校行政部门工作。"],south:["Chongqing is in the south-west of China.","重庆在中国西南部。"],husband:["Her husband works in a factory.","她的丈夫在一家工厂工作。"],congress:["Congress passed a new law.","国会通过了一项新法律。"],floor:["Please clean the floor.","请打扫地板。"],campaign:["The campaign starts next week.","这场活动下周开始。"],
necessary:["Sleep is necessary for good health.","睡眠对健康是必需的。"],improve:["Reading every day can improve your English.","每天阅读能提高你的英语。"],environment:["We should protect the environment.","我们应该保护环境。"],opportunity:["This is a good opportunity to learn.","这是一个学习的好机会。"],benefit:["Exercise benefits your health.","运动有益于你的健康。"],available:["The book is available in the library.","这本书在图书馆可以借到。"],achieve:["You can achieve your goal with hard work.","通过努力，你能实现目标。"],challenge:["Learning English is a challenge, but I enjoy it.","学英语是个挑战，但我乐在其中。"],successful:["He is a successful student.","他是一名成功的学生。"],believe:["I believe you can pass the exam.","我相信你能通过考试。"],simple:["The question is simple.","这个问题很简单。"],predict:["It is hard to predict the weather.","天气很难预测。"],international:["English is an international language.","英语是一门国际语言。"],unavailable:["The teacher is unavailable now.","老师现在没空。"],careless:["A careless mistake cost him marks.","一个粗心的错误让他丢了分。"],rewrite:["Please rewrite the sentence.","请重写这个句子。"]
};
var todayOverride=null, state=null, stateRaw=null, overlay=null, sess=null, dirty=false, searchText="";
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function pad(n){return (n<10?"0":"")+n}
function fmtDate(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())}
function today(){if(todayOverride)return todayOverride;return fmtDate(new Date())}
function addDays(ds,n){var d=new Date(ds+"T00:00:00");d.setDate(d.getDate()+n);return fmtDate(d)}
function nowISO(){return new Date().toISOString()}
function loadState(){
  var raw=null;
  try{raw=localStorage.getItem(LS_KEY)}catch(e){}
  if(state&&raw===stateRaw)return state;
  if(raw){try{var p=JSON.parse(raw);if(p&&p.v===1&&p.words&&p.days){state=p;stateRaw=raw;if(!state.xpEvents)state.xpEvents=[];if(!state.checkins)state.checkins=[];return state}}catch(e){}}
  if(state)return state;
  state={v:1,dailyNew:20,autoplay:true,words:{},days:{},checkins:[],xpEvents:[]};
  stateRaw=raw;
  return state;
}
function saveState(){try{var raw=JSON.stringify(loadState());localStorage.setItem(LS_KEY,raw);stateRaw=raw}catch(e){}}
function bank(){
  var raw=window.__dwBank||[];
  return raw.map(function(t,i){return{en:t[0],zh:t[1],ipa:t[2],pos:t[3],band:t[4],kaoyan:t[5]===1,forms:t[6]||"",definition:t[7]||"",index:i}});
}
var _bankCache=null,_wordMap=null,_exMap=null;
function words(){if(!_bankCache){_bankCache=bank();_wordMap={};_bankCache.forEach(function(w){_wordMap[w.en.toLowerCase()]=w})}return _bankCache}
function wordOf(en){words();return _wordMap[String(en).toLowerCase()]||null}
function firstZh(zh){return String(zh||"").split("；")[0].replace(/\(.*?\)/g,"").replace(/（.*?）/g,"").trim()}
function exampleMap(){
  if(_exMap)return _exMap;
  var map={};
  try{
    if(window.__dwCourseMap){var cm=window.__dwCourseMap();cm.forEach(function(v,k){if(v&&v.example)map[k]={en:v.example,zh:v.exampleZh||"",real:true}})}
  }catch(e){}
  try{
    (window.__dwPassages||[]).forEach(function(p){
      (p.sentences||[]).forEach(function(s){
        var toks=String(s.en).toLowerCase().match(/[a-z']+/g)||[];
        toks.forEach(function(t){if(!map[t])map[t]={en:s.en,zh:s.zh,real:true}});
      });
    });
  }catch(e){}
  Object.keys(EXAMPLES).forEach(function(k){map[k]={en:EXAMPLES[k][0],zh:EXAMPLES[k][1],real:true}});
  _exMap=map;return map;
}
function frameExample(w){
  var pos=String(w.pos||"").split("/")[0], zh=firstZh(w.zh), en=w.en;
  if(pos==="动词")return{en:"We need to "+en+" it in the right way.",zh:"我们需要用正确的方法"+zh+"它。",real:false};
  if(pos==="名词")return{en:"The "+en+" is important in daily life.",zh:"这个"+zh+"在日常生活中很重要。",real:false};
  if(pos==="形容词"){var art=/^[aeiou]/i.test(en)?"an":"a";return{en:"It is "+art+" "+en+" example.",zh:"这是一个"+zh.replace(/的$/,"")+"的例子。",real:false}}
  if(pos==="副词")return{en:"He did the work "+en+".",zh:"他"+zh.replace(/地$/,"")+"地完成了这项工作。",real:false};
  if(pos==="介词")return{en:"The book is "+en+" the table.",zh:"这本书在桌子"+zh+"。",real:false};
  return{en:"We use the word \""+en+"\" very often.",zh:"我们经常用 "+en+" 这个词，意思是「"+zh+"」。",real:false};
}
function exampleOf(w){
  var m=exampleMap(), ex=m[w.en.toLowerCase()];
  if(ex)return ex;
  return frameExample(w);
}
function loadDb(){
  try{var raw=localStorage.getItem(DB_KEY);if(!raw)return null;var db=JSON.parse(raw);if(db&&db.version===1&&Array.isArray(db.cardReviews)&&Array.isArray(db.events))return db}catch(e){}
  return null;
}
var _syncSig=null,_syncDb=null;
function syncDb(db,force){
  try{
    if(!db||!Array.isArray(db.cardReviews)||!Array.isArray(db.events))return false;
    var st=loadState();
    var maxUp="", count=0;
    Object.keys(st.words).forEach(function(en){count++;var u=st.words[en].updatedAt||"";if(u>maxUp)maxUp=u});
    var sig=count+":"+(st.xpEvents||[]).length+":"+maxUp;
    if(!force&&db===_syncDb&&sig===_syncSig)return false;
    _syncDb=db;_syncSig=sig;
    var byKey={};
    db.cardReviews.forEach(function(r){byKey[r.cardKey]=r});
    Object.keys(st.words).forEach(function(en){
      var rec=st.words[en], key="v:"+en, found=byKey[key];
      if(!found){
        var nr={cardKey:key,rating:rec.rating,dueDate:rec.due,reps:rec.reps||1,updatedAt:rec.updatedAt||nowISO()};
        db.cardReviews.push(nr);byKey[key]=nr;
      }else if(String(rec.updatedAt||"")>String(found.updatedAt||"")){
        found.rating=rec.rating;found.dueDate=rec.due;found.reps=Math.max(found.reps||0,rec.reps||0);found.updatedAt=rec.updatedAt;
      }
    });
    var seen={};
    db.events.forEach(function(e){if(e.dwId)seen[e.dwId]=true});
    (st.xpEvents||[]).forEach(function(x){
      if(!seen[x.id]){db.events.push({kind:x.kind,xp:x.xp,date:x.date,dwId:x.id});seen[x.id]=true}
    });
    return true;
  }catch(e){return false}
}
function dbMerge(en,rating,due,xpList){
  en=en.toLowerCase();
  var st=loadState();
  if(!st.xpEvents)st.xpEvents=[];
  (xpList||[]).forEach(function(x){
    var id=x.id||(en+":"+x.kind+":"+today());
    if(!st.xpEvents.some(function(e){return e.id===id}))st.xpEvents.push({id:id,kind:x.kind,xp:x.xp,date:today()});
  });
  saveState();
  var db=loadDb();if(!db)return false;
  syncDb(db,true);
  try{localStorage.setItem(DB_KEY,JSON.stringify(db));dirty=true;return true}catch(e){return false}
}
function effectiveRecords(){
  var map={}, db=loadDb();
  if(db){
    db.cardReviews.forEach(function(r){
      var en=null;
      if(r.cardKey.indexOf("v:")===0)en=r.cardKey.slice(2);
      else if(r.cardKey.indexOf("w:")===0){var parts=r.cardKey.split(":");en=parts[parts.length-1]}
      if(!en||!wordOf(en))return;
      en=en.toLowerCase();
      var prev=map[en];
      if(!prev||String(r.updatedAt||"")>=String(prev.updatedAt||"")){
        map[en]={rating:r.rating,due:r.dueDate,reps:r.reps||0,streak:r.rating==="known"?(r.reps||1):0,interval:0,last:String(r.updatedAt||"").slice(0,10),updatedAt:r.updatedAt||"",fromDb:true};
      }
    });
  }
  var st=loadState();
  Object.keys(st.words).forEach(function(en){
    var rec=st.words[en], prev=map[en];
    if(!prev||String(rec.updatedAt||"")>=String(prev.updatedAt||""))map[en]=rec;
  });
  return map;
}
function learnedSet(eff){
  var set={}, db=loadDb();
  Object.keys(eff).forEach(function(en){set[en]=true});
  if(db){
    var doneKeys={};
    (db.studyCompletions||[]).forEach(function(c){doneKeys[c.lessonKey]=true});
    try{
      (window.__dwStages||[]).forEach(function(stage){
        (stage.lessons||[]).forEach(function(lesson){
          if(!doneKeys[lesson.key])return;
          (lesson.words||[]).forEach(function(w){var en=(w.en||w.w||"").toLowerCase();if(en&&wordOf(en))set[en]=true});
        });
      });
    }catch(e){}
    var all=words();
    (db.vocabSubstages||[]).forEach(function(s){
      if(!s.passed)return;
      var start=(s.band-1)*580+(s.unit-1)*20;
      all.slice(start,start+20).forEach(function(w){set[w.en.toLowerCase()]=true});
    });
  }
  return set;
}
var INDEF={everyone:1,everything:1,someone:1,something:1,anything:1,nothing:1,anyone:1,everybody:1,somebody:1,anybody:1,nobody:1};
function tierOf(w){
  var pos=String(w.pos||"");
  var sole=pos.indexOf("/")<0;
  if(w.band<=6&&w.index>=240){
    if(sole&&(pos==="数词"||pos==="感叹词"||pos==="冠词"||pos==="助动词"))return 2;
    if(sole&&pos==="代词"&&!INDEF[w.en.toLowerCase()])return 2;
    return 0;
  }
  if(w.band>6)return 1;
  return 2;
}
function newQueue(eff,learned,exclude){
  return words().filter(function(w){
    var en=w.en.toLowerCase();
    return !learned[en]&&!eff[en]&&!(exclude&&exclude[en]);
  }).sort(function(a,b){return tierOf(a)-tierOf(b)||a.index-b.index});
}
function dueQueue(eff,exclude){
  var t=today();
  return Object.keys(eff).filter(function(en){
    var r=eff[en];
    return r.due&&r.due<=t&&wordOf(en)&&!(exclude&&exclude[en]);
  }).sort(function(a,b){
    var ra=eff[a],rb=eff[b], rank={unknown:0,fuzzy:1,known:2};
    return String(ra.due).localeCompare(String(rb.due))||(rank[ra.rating]-rank[rb.rating])||(wordOf(a).index-wordOf(b).index);
  });
}
function dayRecord(){
  var st=loadState(), t=today();
  if(!st.days[t])st.days[t]={targetNew:st.dailyNew||20,plannedNew:[],plannedReview:[],cardDone:{},quizPassed:{},quizFailed:{},xpWords:{},checked:false,planned:false};
  return st.days[t];
}
function ensurePlan(){
  var st=loadState(), day=dayRecord();
  if(day.planned)return day;
  var eff=effectiveRecords(), learned=learnedSet(eff);
  var due=dueQueue(eff,day.cardDone);
  day.dueTotal=due.length;
  day.plannedReview=due.slice(0,40);
  var excl={};day.plannedReview.forEach(function(en){excl[en]=true});
  Object.keys(day.cardDone).forEach(function(en){excl[en]=true});
  var fresh=newQueue(eff,learned,excl);
  day.plannedNew=fresh.slice(0,day.targetNew).map(function(w){return w.en.toLowerCase()});
  day.planned=true;
  saveState();
  return day;
}
function setDailyNew(n){
  var st=loadState();st.dailyNew=n;
  var day=dayRecord();day.targetNew=n;
  if(day.planned){
    var doneNew=day.plannedNew.filter(function(en){return day.cardDone[en]});
    var undoneNew=day.plannedNew.filter(function(en){return !day.cardDone[en]});
    if(doneNew.length+undoneNew.length>n){
      day.plannedNew=doneNew.concat(undoneNew.slice(0,Math.max(0,n-doneNew.length)));
    }else if(doneNew.length+undoneNew.length<n){
      var eff=effectiveRecords(), learned=learnedSet(eff), excl={};
      day.plannedNew.concat(day.plannedReview).forEach(function(en){excl[en]=true});
      Object.keys(day.cardDone).forEach(function(en){excl[en]=true});
      var fresh=newQueue(eff,learned,excl).slice(0,n-doneNew.length-undoneNew.length).map(function(w){return w.en.toLowerCase()});
      day.plannedNew=day.plannedNew.concat(fresh);
    }
  }
  dirty=true;saveState();
}
function remainingCount(day){
  var seen={}, n=0;
  day.plannedReview.concat(day.plannedNew).forEach(function(en){
    if(seen[en])return;seen[en]=true;
    if(!day.cardDone[en]||(!day.quizPassed[en]&&!day.quizFailed[en]))n++;
  });
  return n;
}
function todoCount(){
  try{
    var st=loadState(), t=today(), day=st.days[t];
    if(day&&day.planned)return remainingCount(day);
    var eff=effectiveRecords();
    var due=dueQueue(eff,day?day.cardDone:null).length;
    return Math.min(due,40)+(st.dailyNew||20);
  }catch(e){return 0}
}
function streakDays(){
  var st=loadState(), set={};
  (st.checkins||[]).forEach(function(d){set[d]=true});
  var cur=today();
  if(!set[cur])cur=addDays(cur,-1);
  var n=0;
  while(set[cur]){n++;cur=addDays(cur,-1)}
  return n;
}
function nextIntervalLabel(en,rating){
  if(rating!=="known")return "明天复习";
  var eff=effectiveRecords(), prev=eff[en];
  var streak=prev&&prev.rating==="known"?(prev.streak||1)+1:1;
  var iv=[3,7,14,30,60][Math.min(streak-1,4)];
  return iv+" 天后复习";
}
function applyRating(en,rating,xpKind){
  en=en.toLowerCase();
  var st=loadState(), t=today(), eff=effectiveRecords(), prev=eff[en];
  var sameDay=prev&&prev.last===t;
  var streak, interval;
  if(rating==="known"){
    streak=sameDay?(prev.streak||1):(prev&&prev.rating==="known"?(prev.streak||1)+1:1);
    interval=[3,7,14,30,60][Math.min(streak-1,4)];
    if(sameDay&&prev.interval)interval=Math.max(interval,prev.interval);
  }else{streak=0;interval=1}
  var due=addDays(t,interval);
  var old=st.words[en];
  st.words[en]={rating:rating,due:due,interval:interval,streak:streak,
    reps:(prev?prev.reps||0:0)+(sameDay?0:1),
    first:(old&&old.first)||(prev&&prev.first)||t,last:t,updatedAt:nowISO(),
    wrong:(old&&old.wrong)||0};
  saveState();
  var xp=[];
  var day=dayRecord();
  if(xpKind&&!day.xpWords[en+":"+xpKind]){
    day.xpWords[en+":"+xpKind]=true;saveState();
    xp.push({kind:"card",xp:rating==="known"?2:1,id:en+":card:"+t});
  }
  dbMerge(en,rating,due,xp);
  dirty=true;
  return st.words[en];
}
function quizWrongDowngrade(en){
  en=en.toLowerCase();
  var st=loadState(), t=today(), eff=effectiveRecords(), prev=eff[en];
  var old=st.words[en];
  st.words[en]={rating:"fuzzy",due:addDays(t,1),interval:1,streak:0,
    reps:prev?prev.reps||1:1,first:(old&&old.first)||t,last:t,updatedAt:nowISO(),
    wrong:((old&&old.wrong)||0)+1};
  saveState();
  dbMerge(en,"fuzzy",addDays(t,1),[]);
  dirty=true;
}
function checkCompletion(){
  var st=loadState(), day=dayRecord();
  if(remainingCount(day)===0&&(day.plannedNew.length+day.plannedReview.length)>0){
    if(!day.checked){
      day.checked=true;
      if((st.checkins||[]).indexOf(today())<0)st.checkins.push(today());
      saveState();dirty=true;
    }
    return true;
  }
  return false;
}
function dwTtsGet(k,d){try{var v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}}
function dwIsNatural(v){return /natural|neural/i.test((v&&v.name)||"")}
function dwScore(v,prefer,pref){
  var a=(v.name||"").toLowerCase(),s=(v.lang||"").toLowerCase().replace("_","-"),n=0;
  if(s.indexOf("en")!==0)return-1000;
  if(prefer==="natural"){if(dwIsNatural(v))n+=90;if(!v.localService)n+=20;if(a.indexOf("google")>=0)n+=25;if(/ava|aria|andrew|emma|brian|jenny|guy|christopher|eric|michelle/.test(a))n+=18}
  else{if(v.localService)n+=90;else n-=60;if(dwIsNatural(v))n+=v.localService?40:-30;if(a.indexOf("online")>=0)n-=40}
  if(pref==="kokoro-gb"){if(s.indexOf("en-gb")===0)n+=45}
  else if(s.indexOf("en-us")===0)n+=30;else if(s.indexOf("en-gb")===0)n+=12;
  if(pref==="kokoro-male"){if(/david|guy|christopher|daniel|andrew|brian|eric|ryan|george|arthur/.test(a))n+=40;if(/zira|aria|jenny|ava|emma|michelle|samantha/.test(a))n-=40}
  else{if(/zira|aria|jenny|ava|emma|michelle|samantha|karen|libby|sonia/.test(a))n+=40;if(/david|guy|christopher|daniel|andrew|brian|eric|ryan|george|arthur/.test(a))n-=40}
  return n;
}
function pickVoice(preferOverride){
  if(!window.speechSynthesis)return null;
  var vs=window.speechSynthesis.getVoices()||[];
  var en=vs.filter(function(v){return /^en/i.test((v.lang||"").replace("_","-"))});
  if(!en.length)return null;
  var pref=dwTtsGet("tts-voice-pref","kokoro-female");
  var sel=dwTtsGet("tts-voice-name","");
  if(sel&&!preferOverride){var ex=en.filter(function(v){return v.name===sel})[0];if(ex)return ex}
  var prefer=preferOverride||(dwTtsGet("tts-voice-strategy","human")==="smooth"?"local":"natural");
  var pool=en;
  if(prefer==="local"){var loc=en.filter(function(v){return v.localService});if(loc.length)pool=loc}
  if(prefer==="natural"){var nat=en.filter(dwIsNatural);if(nat.length)pool=nat}
  return pool.slice().sort(function(x,y){return dwScore(y,prefer,pref)-dwScore(x,prefer,pref)})[0]||null;
}
function dwToast(msg){
  try{
    var host=overlay||document.body;if(!host)return;
    var old=document.getElementById("dw-voice-toast");if(old)old.remove();
    var d=document.createElement("div");d.id="dw-voice-toast";d.setAttribute("role","status");d.textContent=msg;
    d.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:96px;z-index:9999;max-width:88vw;background:#123c44;color:#fff;padding:10px 16px;border-radius:999px;font-size:13px;box-shadow:0 8px 24px rgba(0,0,0,.25)";
    host.appendChild(d);setTimeout(function(){if(d.parentNode)d.remove()},3200);
  }catch(e){}
}
function speak(text,rate){
  if(!window.speechSynthesis||!text)return false;
  var mul=parseFloat(dwTtsGet("tts-rate-mul","1"));if(!isFinite(mul))mul=1;mul=Math.min(1.15,Math.max(0.8,mul));
  var pitch=parseFloat(dwTtsGet("tts-pitch","1"));if(!isFinite(pitch))pitch=1;pitch=Math.min(1.15,Math.max(0.85,pitch));
  var clean=String(text).replace(/[“”"]/g,"").trim();
  if(clean&&!/[.!?…]$/.test(clean))clean+=".";
  var retried=false;
  function attempt(forceLocal){
    try{
      window.speechSynthesis.cancel();
      var u=new SpeechSynthesisUtterance(clean);
      var v=pickVoice(forceLocal?"local":null);if(v)u.voice=v;
      u.lang=v?(v.lang||"en-US"):"en-US";
      u.rate=Math.min(1.4,Math.max(0.45,(rate||0.95)*mul));u.pitch=pitch;u.volume=1;
      var started=false;
      u.onstart=function(){started=true};
      u.onerror=function(ev){
        var err=ev&&ev.error?String(ev.error):"";
        if(err==="canceled"||err==="interrupted")return;
        if(!started&&!retried&&v&&!v.localService){retried=true;dwToast("在线自然语音没响应，已自动切本地语音");attempt(true)}
      };
      window.speechSynthesis.speak(u);
      setTimeout(function(){
        if(started||retried||!v||v.localService)return;
        var busy=false;try{busy=!!(window.speechSynthesis.speaking||window.speechSynthesis.pending)}catch(e){}
        if(!busy){retried=true;dwToast("在线自然语音没响应，已自动切本地语音");attempt(true)}
      },3500);
      return true;
    }catch(e){return false}
  }
  return attempt(false);
}
function voiceLabel(){
  if(!window.speechSynthesis)return "这台设备没有可用语音合成";
  var v=pickVoice();
  if(!v)return "正在加载语音，稍等再试听";
  var kind=dwIsNatural(v)?(v.localService?"本地自然语音":"在线自然语音，像真人"):(v.localService?"本地语音":"在线语音");
  return kind;
}
function familyWords(w){
  var en=w.en.toLowerCase();
  function stem(s){
    return s.replace(/(ingly|edly|ness|ment|tion|sion|ity|ies|ied|ing|edly|ed|ly|ful|less|ous|ive|able|ible|al|ic|er|or|ist|ism|ize|ise|ify|y|e|s)$/,"");
  }
  var st=stem(en), out=[];
  if(st.length<4)return out;
  words().forEach(function(x){
    var xe=x.en.toLowerCase();
    if(xe===en)return;
    if(stem(xe)===st&&Math.abs(xe.length-en.length)<=5)out.push(x);
  });
  return out.slice(0,4);
}
var AFFIX_NOTES={
successful:"success（成功）+ -ful（形容词后缀）",carefully:"careful（小心的）+ -ly（副词后缀）",development:"develop（发展）+ -ment（名词后缀）",government:"govern（治理）+ -ment（名词后缀）",education:"educate（教育）+ -ion（名词后缀）",information:"inform（通知）+ -ation（名词后缀）",decision:"decide（决定）→ decision（名词，拼写变化）",relationship:"relation（关系）+ -ship（名词后缀）",international:"inter-（之间）+ national（国家的）",unavailable:"un-（否定）+ available（可获得的）",rewrite:"re-（再次）+ write（写）",teacher:"teach（教）+ -er（表示人）",worker:"work（工作）+ -er（表示人）",player:"play（玩 / 比赛）+ -er（表示人）",leader:"lead（领导）+ -er（表示人）",friendly:"friend（朋友）+ -ly（形容词后缀）",finally:"final（最后的）+ -ly（副词后缀）",usually:"usual（通常的）+ -ly（副词后缀）",actually:"actual（实际的）+ -ly（副词后缀）",recently:"recent（最近的）+ -ly（副词后缀）",certainly:"certain（确定的）+ -ly（副词后缀）",nearly:"near（接近）+ -ly（副词后缀）",simply:"simple（简单的）→ simply（副词，拼写变化）",probably:"probable（很可能的）→ probably（副词，拼写变化）",especially:"special（特别的）+ -ly（副词后缀）",importance:"important（重要的）→ importance（名词，拼写变化）",difference:"different（不同的）→ difference（名词，拼写变化）",activity:"active（活跃的）→ activity（名词，拼写变化）",opportunity:"opportune（合适的）+ -ity（名词后缀）",security:"secure（安全的）+ -ity（名词后缀）",ability:"able（能干的）→ ability（名词，拼写变化）",business:"busy（忙碌的）+ -ness（名词后缀，拼写变化）",movement:"move（移动）+ -ment（名词后缀）",agreement:"agree（同意）+ -ment（名词后缀）",treatment:"treat（对待 / 治疗）+ -ment（名词后缀）",organization:"organize（组织）+ -ation（名词后缀）",situation:"situate（使位于）+ -ion（名词后缀）",action:"act（行动）+ -ion（名词后缀）",direction:"direct（指导 / 方向）+ -ion（名词后缀）",population:"populate（居住于）+ -ion（名词后缀）",relation:"relate（关联）+ -ion（名词后缀）",creation:"create（创造）+ -ion（名词后缀）",discussion:"discuss（讨论）+ -ion（名词后缀）",available:"avail（有用）+ -able（能……的）",comfortable:"comfort（舒适）+ -able（形容词后缀）",valuable:"value（价值）+ -able（形容词后缀）",suitable:"suit（适合）+ -able（形容词后缀）",reasonable:"reason（理由）+ -able（形容词后缀）",careful:"care（小心）+ -ful（形容词后缀）",useful:"use（使用）+ -ful（形容词后缀）",helpful:"help（帮助）+ -ful（形容词后缀）",powerful:"power（力量）+ -ful（形容词后缀）",beautiful:"beauty（美）→ beautiful（形容词，拼写变化）",wonderful:"wonder（奇迹）+ -ful（形容词后缀）",careless:"care（小心）+ -less（没有……的）",homeless:"home（家）+ -less（没有……的）",useless:"use（使用）+ -less（没有……的）",writer:"write（写）+ -er（表示人）",driver:"drive（驾驶）+ -er（表示人）",singer:"sing（唱歌）+ -er（表示人）",farmer:"farm（农场）+ -er（表示人）",visitor:"visit（拜访）+ -or（表示人）",actor:"act（表演）+ -or（表示人）",director:"direct（指导）+ -or（表示人）",unhappy:"un-（否定）+ happy（开心的）",unable:"un-（否定）+ able（能干的）",impossible:"im-（否定）+ possible（可能的）",incorrect:"in-（否定）+ correct（正确的）",independent:"in-（否定）+ dependent（依赖的）",interview:"inter-（之间）+ view（看）",underground:"under（在……下）+ ground（地面）",disappear:"dis-（否定）+ appear（出现）",review:"re-（再次）+ view（看）",preview:"pre-（预先）+ view（看）",happiness:"happy（开心的）+ -ness（名词后缀，拼写变化）",illness:"ill（生病的）+ -ness（名词后缀）",darkness:"dark（黑暗的）+ -ness（名词后缀）",weakness:"weak（虚弱的）+ -ness（名词后缀）",production:"produce（生产）+ -ion（名词后缀，拼写变化）",expression:"express（表达）+ -ion（名词后缀）",impression:"impress（留下印象）+ -ion（名词后缀）",conclusion:"conclude（得出结论）→ conclusion（名词，拼写变化）",permission:"permit（允许）→ permission（名词，拼写变化）",admission:"admit（承认 / 准许进入）→ admission（名词，拼写变化）"
};
function affixHint(w){
  var note=AFFIX_NOTES[w.en.toLowerCase()];
  return note?[note]:[];
}
function notesOf(en){
  var n=(window.__dwNotes||{})[en.toLowerCase()];
  return n||null;
}
function wordDetailHtml(w,revealed){
  var ex=exampleOf(w), notes=notesOf(w.en), fam=familyWords(w);
  var h="";
  h+='<div class="dw-card dw-word">';
  h+='<span class="dw-tag">'+esc(BAND_LABEL[w.band-1]||("第 "+w.band+" 带"))+(w.band<=6?" · 专升本核心词":" · 拓展词")+'</span>';
  h+='<div class="dw-en">'+esc(w.en)+'</div>';
  h+='<div class="dw-ipa">'+esc(w.ipa||"")+(w.pos?" · "+esc(w.pos):"")+'</div>';
  h+='<div class="dw-audio"><button type="button" data-dw-speak="'+esc(w.en)+'" data-rate="0.95">常速朗读</button>';
  h+='<button type="button" data-dw-speak="'+esc(w.en)+'" data-rate="0.68">慢速朗读</button></div>';
  if(revealed){
    h+='<div class="dw-meaning"><p class="dw-zh">'+esc(w.zh)+'</p>';
    h+='<div class="dw-ex"><div class="en">'+esc(ex.en)+'</div><div class="zh">'+esc(ex.zh)+'</div>';
    h+='<div class="dw-audio" style="justify-content:flex-start;margin-top:10px"><button type="button" data-dw-speak="'+esc(ex.en)+'" data-rate="0.88">朗读例句</button></div></div>';
    var meta="";
    if(w.forms)meta+="<div><b>词形变化：</b>"+esc(w.forms)+"</div>";
    if(fam.length&&(AFFIX_NOTES[w.en.toLowerCase()]||(notes&&notes.root)))meta+="<div><b>词族：</b>"+fam.map(function(f){return esc(f.en)+"（"+esc(firstZh(f.zh))+"）"}).join(" · ")+"</div>";
    var aff=affixHint(w);
    if(aff.length)meta+="<div><b>词缀提示：</b>"+aff.map(esc).join("；")+"</div>";
    if(notes&&notes.collocations&&notes.collocations.length)meta+="<div><b>常见搭配：</b>"+notes.collocations.map(esc).join("；")+"</div>";
    if(notes&&notes.note)meta+="<div><b>辨析：</b>"+esc(notes.note)+"</div>";
    if(notes&&notes.root)meta+="<div><b>记忆：</b>"+esc(notes.root)+"</div>";
    if(w.definition)meta+="<div><b>英文释义：</b>"+esc(w.definition)+"</div>";
    if(meta)h+='<div class="dw-meta">'+meta+"</div>";
    h+="</div>";
  }
  h+="</div>";
  return h;
}
function bindSpeak(root){
  root.querySelectorAll("[data-dw-speak]").forEach(function(b){
    b.addEventListener("click",function(){speak(b.getAttribute("data-dw-speak"),parseFloat(b.getAttribute("data-rate")||"0.95"))});
  });
}
function stats(){
  var eff=effectiveRecords(), learned=learnedSet(eff), all=words();
  var coreLearned=0, mastered=0;
  all.forEach(function(w){
    var en=w.en.toLowerCase();
    if(w.band<=6&&learned[en])coreLearned++;
  });
  Object.keys(eff).forEach(function(en){
    var r=eff[en];
    if(r.rating==="known"&&((r.interval||0)>=14||(r.reps||0)>=3))mastered++;
  });
  return{eff:eff,learned:learned,learnedCount:Object.keys(learned).length,coreLearned:coreLearned,coreTotal:3480,mastered:mastered,total:all.length};
}
function renderHome(){
  sess=null;
  var st=loadState(), day=ensurePlan(), s=stats();
  var newDone=day.plannedNew.filter(function(en){return day.cardDone[en]}).length;
  var revDone=day.plannedReview.filter(function(en){return day.cardDone[en]}).length;
  var remain=remainingCount(day);
  var totalPlan=day.plannedNew.length+day.plannedReview.length;
  var donePlan=totalPlan-remain;
  var pct=totalPlan?Math.round(donePlan/totalPlan*100):100;
  var corePct=Math.round(s.coreLearned/s.coreTotal*1000)/10;
  var fuzzyList=Object.keys(s.eff).filter(function(en){return s.eff[en].rating==="fuzzy"||s.eff[en].rating==="unknown"})
    .sort(function(a,b){return String(s.eff[a].due||"").localeCompare(String(s.eff[b].due||""))});
  if(searchText){
    var q=searchText.toLowerCase();
    fuzzyList=fuzzyList.filter(function(en){var w=wordOf(en);return en.indexOf(q)>=0||(w&&w.zh.indexOf(searchText)>=0)});
  }
  var h="";
  h+='<div class="dw-wrap"><div class="dw-top"><div><h1>每日单词</h1><div class="dw-date">'+esc(today())+" · 语法会了，单词也要跟上</div></div>";
  h+='<button type="button" class="dw-close" id="dw-close" aria-label="关闭每日单词">✕</button></div>';
  var ringC=2*Math.PI*34, ringOff=ringC*(1-pct/100);
  h+='<section class="dw-hero"><div class="dw-hero-flex"><div class="dw-hero-main"><h2>'+(day.checked?"今日已打卡":remain>0?"今日任务还没完成":"今日任务已完成")+"</h2>";
  h+="<p>新词 "+newDone+" / "+day.plannedNew.length+" · 到期复习 "+revDone+" / "+day.plannedReview.length;
  if(day.dueTotal>day.plannedReview.length)h+="（还有 "+(day.dueTotal-day.plannedReview.length)+" 个到期词，明天继续）";
  h+=" · 连续打卡 "+streakDays()+" 天</p></div>";
  h+='<div class="dw-ring" role="img" aria-label="今日进度 '+pct+'%"><svg width="84" height="84" viewBox="0 0 84 84"><circle cx="42" cy="42" r="34" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="9"/><circle cx="42" cy="42" r="34" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+ringC.toFixed(1)+'" stroke-dashoffset="'+ringOff.toFixed(1)+'" transform="rotate(-90 42 42)"/><text class="pct" x="42" y="44" text-anchor="middle">'+pct+'%</text><text class="cap" x="42" y="60" text-anchor="middle">今日进度</text></svg></div></div>';
  h+='<button type="button" class="dw-start" id="dw-start" '+(remain===0?"disabled":"")+">"+(remain===0?"今日单词已学完，明天见":(donePlan>0?"继续今日单词（还剩 "+remain+" 个）":"开始今日单词（"+totalPlan+" 个）"))+"</button></section>";
  h+='<section class="dw-card"><h3>每天新词数量</h3><div class="dw-row"><div class="dw-seg" role="group" aria-label="每天新词数量">';
  [10,20,30].forEach(function(n){h+='<button type="button" data-dw-target="'+n+'" class="'+(st.dailyNew===n?"on":"")+'">'+n+" 个</button>"});
  h+='</div><button type="button" class="dw-chipbtn" id="dw-autoplay">自动朗读：'+(st.autoplay?"开":"关")+"</button>";
  h+='<button type="button" class="dw-chipbtn" id="dw-voice-test">试听语音</button></div>';
  h+='<p class="dw-note" style="margin-top:10px">朗读：'+esc(voiceLabel())+"。单词和例句短，默认用自然语音像真人；换语音、调语速音调在「设置 → 朗读声音」里。</p></section>";
  h+='<div class="dw-stats">';
  h+='<div class="dw-stat"><b>'+s.learnedCount+"</b><span>累计已学</span></div>";
  h+='<div class="dw-stat"><b>'+s.mastered+"</b><span>已掌握</span></div>";
  h+='<div class="dw-stat"><b>'+corePct+"%</b><span>核心词进度</span></div>";
  h+='<div class="dw-stat"><b>'+streakDays()+" 天</b><span>连续打卡</span></div></div>";
  h+='<section class="dw-card"><h3>专升本核心词进度</h3><div class="dw-bar light"><i style="width:'+Math.min(100,corePct)+'%"></i></div>';
  h+='<p class="dw-note" style="margin-top:8px">已学核心词 '+s.coreLearned+" / "+s.coreTotal+" · 词库共 "+s.total+" 词。新词按核心词频从易到难推进，已学词不重复作新词；最基础的 240 词和拓展词排在后面，可在词库页随时学。</p></section>";
  var calWindowStart=addDays(today(),-27);
  var calChecked=(st.checkins||[]).filter(function(d){return d>=calWindowStart&&d<=today()}).length;
  h+='<section class="dw-card"><h3>打卡日历（最近 28 天 · 已打卡 '+calChecked+' 天 · 累计 '+(st.checkins||[]).length+' 天）</h3><div class="dw-cal">';
  ["一","二","三","四","五","六","日"].forEach(function(wd){h+='<div class="wd">'+wd+"</div>"});
  var calStart=addDays(today(),-27);
  var startDow=(new Date(calStart+"T00:00:00").getDay()+6)%7;
  for(var b=0;b<startDow;b++)h+="<div></div>";
  var checkSet={};(st.checkins||[]).forEach(function(d){checkSet[d]=true});
  for(var ci=0;ci<28;ci++){
    var cd=addDays(calStart,ci);
    h+='<div class="day'+(checkSet[cd]?" checked":"")+(cd===today()?" today":"")+'" title="'+cd+(checkSet[cd]?" 已打卡":"")+'">'+parseInt(cd.slice(8),10)+"</div>";
  }
  h+="</div></section>";
  if(day.plannedNew.length){
    h+='<section class="dw-card"><h3>今日新词</h3><div class="dw-chips">';
    day.plannedNew.forEach(function(en){h+='<span class="dw-chip'+(day.cardDone[en]?" done":"")+'">'+esc(en)+"</span>"});
    h+="</div></section>";
  }
  h+='<section class="dw-card"><h3>模糊 / 不认识（'+fuzzyList.length+'）</h3>';
  h+='<input class="dw-search" id="dw-search" type="search" placeholder="搜索英文或中文" value="'+esc(searchText)+'" aria-label="搜索模糊词">';
  if(fuzzyList.length){
    h+='<div style="margin-top:8px">';
    fuzzyList.slice(0,80).forEach(function(en){
      var w=wordOf(en), r=s.eff[en];
      h+='<button type="button" class="dw-wordrow" data-dw-detail="'+esc(en)+'"><span class="en">'+esc(en)+'</span><span class="zh">'+esc(w?w.zh:"")+'</span><span class="dw-badge '+r.rating+'">'+(r.rating==="unknown"?"不认识":"模糊")+"</span><span class=\"dw-date\">"+esc(r.due||"")+"</span></button>";
    });
    h+="</div>";
    if(fuzzyList.length>80)h+='<p class="dw-note">只显示前 80 个，用搜索找具体的词。</p>';
    h+='<button type="button" class="dw-ghost" id="dw-practice-fuzzy">练一练这些模糊词</button>';
  }else{
    h+='<p class="dw-note">还没有模糊或不认识的词，学完今日单词后这里会列出来。</p>';
  }
  h+="</section>";
  h+='<p class="dw-note">复习节奏：不认识 / 模糊明天再见，认识后按 3 → 7 → 14 → 30 天拉长间隔，连续答对间隔更长。学过的词会同步进词汇本，进度保存在本机，导出备份包含每日单词进度。</p>';
  h+="</div>";
  overlay.innerHTML=h;
  overlay.scrollTop=0;
  document.getElementById("dw-close").addEventListener("click",closePanel);
  var startBtn=document.getElementById("dw-start");
  if(startBtn&&remain>0)startBtn.addEventListener("click",function(){startSession()});
  overlay.querySelectorAll("[data-dw-target]").forEach(function(b){
    b.addEventListener("click",function(){setDailyNew(parseInt(b.getAttribute("data-dw-target"),10));renderHome()});
  });
  document.getElementById("dw-autoplay").addEventListener("click",function(){
    var s2=loadState();s2.autoplay=!s2.autoplay;saveState();renderHome();
  });
  document.getElementById("dw-voice-test").addEventListener("click",function(){speak("Practice makes perfect.",0.95)});
  var search=document.getElementById("dw-search");
  search.addEventListener("input",function(){
    searchText=search.value;
    var pos=search.selectionStart;
    renderHome();
    var again=document.getElementById("dw-search");
    if(again){again.focus();try{again.setSelectionRange(pos,pos)}catch(e){}}
  });
  overlay.querySelectorAll("[data-dw-detail]").forEach(function(b){
    b.addEventListener("click",function(){renderDetail(b.getAttribute("data-dw-detail"))});
  });
  var pf=document.getElementById("dw-practice-fuzzy");
  if(pf)pf.addEventListener("click",function(){
    var list=Object.keys(stats().eff).filter(function(en){var r=stats().eff[en];return r.rating==="fuzzy"||r.rating==="unknown"})
      .sort(function(a,b){return String(stats().eff[a].due||"").localeCompare(String(stats().eff[b].due||""))}).slice(0,20);
    startPractice(list);
  });
}
function renderDetail(en){
  var w=wordOf(en);if(!w){renderHome();return}
  var h='<div class="dw-wrap"><div class="dw-sesshead"><button type="button" class="dw-exit" id="dw-back">← 返回</button><span class="lab">单词详情</span></div>';
  h+=wordDetailHtml(w,true);
  h+='<div class="dw-rates">';
  h+='<button type="button" class="dw-r-unknown" data-dw-rate="unknown">不认识<small>明天复习</small></button>';
  h+='<button type="button" class="dw-r-fuzzy" data-dw-rate="fuzzy">模糊<small>明天复习</small></button>';
  h+='<button type="button" class="dw-r-known" data-dw-rate="known">认识<small>'+esc(nextIntervalLabel(en,"known"))+"</small></button></div></div>";
  overlay.innerHTML=h;overlay.scrollTop=0;bindSpeak(overlay);
  document.getElementById("dw-back").addEventListener("click",renderHome);
  overlay.querySelectorAll("[data-dw-rate]").forEach(function(b){
    b.addEventListener("click",function(){
      applyRating(en,b.getAttribute("data-dw-rate"),"card");
      var day=dayRecord();
      if((day.plannedNew.indexOf(en)>=0||day.plannedReview.indexOf(en)>=0)&&!day.cardDone[en]){
        day.cardDone[en]=b.getAttribute("data-dw-rate");saveState();
      }
      renderHome();
    });
  });
}
function chunk(arr,n){var out=[];for(var i=0;i<arr.length;i+=n)out.push(arr.slice(i,i+n));return out}
function startSession(){
  var day=ensurePlan();
  var pendingQuiz=day.plannedReview.concat(day.plannedNew).filter(function(en){
    return day.cardDone[en]&&!day.quizPassed[en]&&!day.quizFailed[en];
  });
  var rev=day.plannedReview.filter(function(en){return !day.cardDone[en]});
  var fresh=day.plannedNew.filter(function(en){return !day.cardDone[en]});
  var groups=[];
  chunk(pendingQuiz,10).forEach(function(g){groups.push({kind:"quiz",label:"补上小测",words:g})});
  chunk(rev,10).forEach(function(g){groups.push({kind:"review",label:"到期复习",words:g})});
  chunk(fresh,10).forEach(function(g){groups.push({kind:"new",label:"今日新词",words:g})});
  if(!groups.length){renderHome();return}
  sess={groups:groups,gi:0,phase:"cards",idx:0,revealed:false,wrong:[],relearnRound:0,quiz:[],qIdx:0,answered:null,mode:"daily",totalWords:pendingQuiz.length+rev.length+fresh.length,doneWords:0};
  beginGroup();
}
function startPractice(list){
  if(!list.length)return;
  var groups=chunk(list,10).map(function(g){return{kind:"practice",label:"模糊词练习",words:g}});
  sess={groups:groups,gi:0,phase:"cards",idx:0,revealed:false,wrong:[],relearnRound:0,quiz:[],qIdx:0,answered:null,mode:"practice",totalWords:list.length,doneWords:0};
  beginGroup();
}
function beginGroup(){
  var g=sess.groups[sess.gi];
  sess.idx=0;sess.revealed=false;sess.wrong=[];sess.relearnRound=0;sess.answered=null;
  if(g.kind==="quiz"){sess.phase="quiz";sess.quiz=buildQuiz(g.words,0);sess.qIdx=0;renderQuiz()}
  else{sess.phase="cards";renderCard(false)}
}
function sessHead(label){
  var g=sess.groups[sess.gi];
  var pos=sess.phase==="quiz"||sess.phase==="relearnQuiz"?sess.qIdx+1:sess.idx+1;
  var total=sess.phase==="quiz"||sess.phase==="relearnQuiz"?sess.quiz.length:g.words.length;
  if(sess.phase==="relearnCards")total=sess.wrong.length;
  return '<div class="dw-sesshead"><button type="button" class="dw-exit" id="dw-exit">保存并退出</button><span class="lab">'+esc(label)+'</span><span class="cnt">第 '+(sess.gi+1)+"/"+sess.groups.length+" 组 · "+pos+"/"+total+"</span></div>";
}
function bindExit(){
  var b=document.getElementById("dw-exit");
  if(b)b.addEventListener("click",function(){if(window.speechSynthesis)window.speechSynthesis.cancel();renderHome()});
}
function renderCard(studyOnly){
  var g=sess.groups[sess.gi];
  var list=sess.phase==="relearnCards"?sess.wrong:g.words;
  var en=list[sess.idx], w=wordOf(en);
  if(!w){advanceCard(studyOnly);return}
  var label=sess.phase==="relearnCards"?"错词回练 · 再看一遍":g.label;
  var h='<div class="dw-wrap">'+sessHead(label);
  h+=wordDetailHtml(w,studyOnly||sess.revealed);
  if(studyOnly||sess.phase==="relearnCards"){
    h+='<button type="button" class="dw-next" id="dw-card-next">记住了，下一个</button>';
  }else if(!sess.revealed){
    h+='<p class="dw-note" style="text-align:center">先在心里想一想这个词的意思，再看答案。</p>';
    h+='<button type="button" class="dw-reveal" id="dw-reveal">看意思</button>';
  }else{
    h+='<div class="dw-rates">';
    h+='<button type="button" class="dw-r-unknown" data-dw-rate="unknown">不认识<small>本轮再练 · 明天复习</small></button>';
    h+='<button type="button" class="dw-r-fuzzy" data-dw-rate="fuzzy">模糊<small>明天复习</small></button>';
    h+='<button type="button" class="dw-r-known" data-dw-rate="known">认识<small>'+esc(nextIntervalLabel(en,"known"))+"</small></button></div>";
  }
  h+="</div>";
  overlay.innerHTML=h;overlay.scrollTop=0;bindSpeak(overlay);bindExit();
  if(loadState().autoplay&&!studyOnly)speak(w.en,0.95);
  var reveal=document.getElementById("dw-reveal");
  if(reveal)reveal.addEventListener("click",function(){sess.revealed=true;renderCard(false)});
  var next=document.getElementById("dw-card-next");
  if(next)next.addEventListener("click",function(){advanceCard(true)});
  overlay.querySelectorAll("[data-dw-rate]").forEach(function(b){
    b.addEventListener("click",function(){
      var rating=b.getAttribute("data-dw-rate");
      applyRating(en,rating,"card");
      var day=dayRecord();
      if(sess.mode==="daily"&&(day.plannedNew.indexOf(en)>=0||day.plannedReview.indexOf(en)>=0)){
        day.cardDone[en]=rating;saveState();
      }
      if(rating!=="known"&&sess.wrong.indexOf(en)<0)sess.wrong.push(en);
      advanceCard(false);
    });
  });
}
function advanceCard(studyOnly){
  var g=sess.groups[sess.gi];
  var list=sess.phase==="relearnCards"?sess.wrong:g.words;
  sess.idx++;sess.revealed=false;
  if(sess.idx<list.length){renderCard(studyOnly);return}
  if(sess.phase==="relearnCards"){
    sess.phase="relearnQuiz";
    sess.quiz=buildQuiz(sess.wrong.slice(),sess.relearnRound+1);
    sess.qIdx=0;sess.answered=null;
    renderQuiz();return;
  }
  sess.phase="quiz";
  sess.quiz=buildQuiz(g.words,0);
  sess.qIdx=0;sess.answered=null;
  renderQuiz();
}
function hashSeed(str){
  var h=2166136261;
  for(var i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}
  return Math.abs(h);
}
function seededShuffle(arr,seed){
  var a=arr.slice(), s=seed||1;
  function rnd(){s=(Math.imul(s,1103515245)+12345)&0x7fffffff;return s/0x7fffffff}
  for(var i=a.length-1;i>0;i--){var j=Math.floor(rnd()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}
  return a;
}
function distractors(w,need){
  var all=words();
  var pool=all.filter(function(x){
    return x.en!==w.en&&x.band===w.band&&Math.abs(x.index-w.index)<=160;
  });
  if(pool.length<20)pool=all.filter(function(x){return x.en!==w.en&&x.band===w.band});
  var seed=hashSeed(today()+w.en);
  pool=seededShuffle(pool,seed);
  var samePos=pool.filter(function(x){return String(x.pos).split("/")[0]===String(w.pos).split("/")[0]});
  var ordered=samePos.concat(pool.filter(function(x){return samePos.indexOf(x)<0}));
  var out=[], seenZh={};
  seenZh[firstZh(w.zh)]=true;
  for(var i=0;i<ordered.length&&out.length<need;i++){
    var x=ordered[i], fz=firstZh(x.zh);
    if(seenZh[fz])continue;
    seenZh[fz]=true;out.push(x);
  }
  return out;
}
function buildQuiz(list,round){
  return list.map(function(en,i){
    var w=wordOf(en);
    var types=["meaning","reverse","cloze","spelling"];
    var type=types[(i+round)%4];
    var ex=exampleOf(w);
    var clozeText=null;
    if(type==="cloze"){
      if(ex.real){
        var re=new RegExp("\\b"+en.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b","i");
        if(re.test(ex.en))clozeText=ex.en.replace(re,"______");
      }
      if(!clozeText)type=(i%2===0)?"meaning":"reverse";
    }
    if(type==="spelling")return{en:en,type:type,options:[],cloze:null,example:ex};
    var ds=distractors(w,3);
    var opts;
    if(type==="meaning"){
      opts=[{text:w.zh,en:w.en,zh:w.zh,correct:true}].concat(ds.map(function(d){return{text:d.zh,en:d.en,zh:d.zh,correct:false}}));
    }else{
      opts=[{text:w.en,en:w.en,zh:w.zh,correct:true}].concat(ds.map(function(d){return{text:d.en,en:d.en,zh:d.zh,correct:false}}));
    }
    opts=seededShuffle(opts,hashSeed(today()+en+type+round));
    return{en:en,type:type,options:opts,cloze:clozeText,example:ex};
  });
}
function renderQuiz(){
  var q=sess.quiz[sess.qIdx];
  if(!q){finishQuizPhase();return}
  var w=wordOf(q.en);
  var label=sess.phase==="relearnQuiz"?"错词回练 · 小测":"学完立刻小测";
  var typeLabel=q.type==="meaning"?"英译中：这个词是什么意思？":q.type==="reverse"?"中选英：哪个单词是这个意思？":q.type==="spelling"?"拼写练习：看中文、听发音，拼出英文":"例句填空：空格里填哪个词？";
  var h='<div class="dw-wrap">'+sessHead(label);
  h+='<section class="dw-card"><span class="dw-tag">'+esc(typeLabel)+"</span>";
  if(q.type==="meaning"){
    h+='<div class="dw-q">'+esc(w.en)+'</div><div class="dw-qsub">'+esc(w.ipa||"")+(w.pos?" · "+esc(w.pos):"")+"</div>";
    h+='<div class="dw-audio" style="justify-content:flex-start"><button type="button" data-dw-speak="'+esc(w.en)+'" data-rate="0.95">听发音</button></div>';
  }else if(q.type==="reverse"){
    h+='<div class="dw-q">'+esc(w.zh)+"</div>";
  }else if(q.type==="spelling"){
    h+='<div class="dw-q">'+esc(w.zh)+'</div><div class="dw-qsub">'+esc(w.ipa||"")+(w.pos?" · "+esc(w.pos):"")+" · "+w.en.length+" 个字母</div>";
    h+='<div class="dw-audio" style="justify-content:flex-start"><button type="button" data-dw-speak="'+esc(w.en)+'" data-rate="0.8">听发音拼写</button></div>';
  }else{
    h+='<div class="dw-q" style="font-size:clamp(20px,5vw,26px)">'+esc(q.cloze)+'</div><div class="dw-qsub">中文：'+esc(q.example.zh)+"</div>";
  }
  if(q.type==="spelling"&&sess.answered===null){
    h+='<input class="dw-spell" id="dw-spell-input" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="在这里拼写英文" aria-label="拼写英文">';
    h+='<button type="button" class="dw-next" id="dw-spell-check">检查拼写</button>';
  }
  h+='<div class="dw-opts">';
  q.options.forEach(function(o,i){
    var cls="dw-opt";
    if(sess.answered!==null){
      if(o.correct)cls+=" right";
      else if(sess.answered===i)cls+=" wrong";
    }
    h+='<button type="button" class="'+cls+'" data-dw-opt="'+i+'" '+(sess.answered!==null?"disabled":"")+">"+esc(o.text);
    if(sess.answered!==null&&q.type!=="meaning")h+="<small>"+esc(o.zh)+"</small>";
    if(sess.answered!==null&&q.type==="meaning")h+="<small>"+esc(o.en)+"</small>";
    h+="</button>";
  });
  h+="</div>";
  if(sess.answered!==null&&q.type==="spelling"){
    var spellOk=sess.answered===0;
    h+='<div class="dw-feedback '+(spellOk?"ok":"no")+'">'+(spellOk?"拼对了。":"拼错了，这个词会回到本轮再练。");
    h+="<br>正确拼写：<b>"+esc(w.en)+"</b> "+esc(w.ipa||"")+" · "+esc(w.pos||"")+" · "+esc(w.zh);
    h+="<br>"+esc(q.example.en)+"（"+esc(q.example.zh)+"）</div>";
    if(!spellOk&&!sess.spellRetryDone){
      h+='<input class="dw-spell" id="dw-spell-retry" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="照着正确拼写再拼一遍" aria-label="再拼一遍">';
      h+='<button type="button" class="dw-next" id="dw-spell-retry-check">再拼一遍，检查</button>';
    }else{
      h+='<button type="button" class="dw-next" id="dw-q-next">'+(sess.qIdx+1<sess.quiz.length?"下一题":"看本组结果")+"</button>";
    }
  }else if(sess.answered!==null){
    var correct=q.options[sess.answered].correct;
    h+='<div class="dw-feedback '+(correct?"ok":"no")+'">'+(correct?"答对了。":"答错了，这个词会回到本轮再练。");
    h+="<br><b>"+esc(w.en)+"</b> "+esc(w.ipa||"")+" · "+esc(w.pos||"")+" · "+esc(w.zh);
    h+="<br>"+esc(q.example.en)+"（"+esc(q.example.zh)+"）</div>";
    h+='<button type="button" class="dw-next" id="dw-q-next">'+(sess.qIdx+1<sess.quiz.length?"下一题":"看本组结果")+"</button>";
  }
  h+="</section></div>";
  overlay.innerHTML=h;overlay.scrollTop=0;bindSpeak(overlay);bindExit();
  overlay.querySelectorAll("[data-dw-opt]").forEach(function(b){
    b.addEventListener("click",function(){answerQuiz(parseInt(b.getAttribute("data-dw-opt"),10))});
  });
  var spellCheck=document.getElementById("dw-spell-check");
  if(spellCheck){
    var spellInput=document.getElementById("dw-spell-input");
    spellInput.focus();
    var doCheck=function(){answerSpelling(spellInput.value)};
    spellCheck.addEventListener("click",doCheck);
    spellInput.addEventListener("keydown",function(e){if(e.key==="Enter")doCheck()});
  }
  var retryCheck=document.getElementById("dw-spell-retry-check");
  if(retryCheck){
    var retryInput=document.getElementById("dw-spell-retry");
    retryInput.focus();
    var doRetry=function(){
      if(retryInput.value.trim().toLowerCase()===q.en.toLowerCase()){sess.spellRetryDone=true;renderQuiz()}
      else{retryInput.value="";retryInput.placeholder="还不对，看清正确拼写再试一次";retryInput.focus()}
    };
    retryCheck.addEventListener("click",doRetry);
    retryInput.addEventListener("keydown",function(e){if(e.key==="Enter")doRetry()});
  }
  var next=document.getElementById("dw-q-next");
  if(next)next.addEventListener("click",function(){
    sess.qIdx++;sess.answered=null;sess.spellRetryDone=false;
    if(sess.qIdx<sess.quiz.length)renderQuiz();else finishQuizPhase();
  });
}
function answerSpelling(value){
  if(sess.answered!==null)return;
  var q=sess.quiz[sess.qIdx], en=q.en;
  var correct=String(value||"").trim().toLowerCase()===en.toLowerCase();
  sess.answered=correct?0:1;
  sess.spellRetryDone=false;
  var day=dayRecord();
  if(correct){
    if(sess.mode==="daily"&&(day.plannedNew.indexOf(en)>=0||day.plannedReview.indexOf(en)>=0)){
      day.quizPassed[en]=true;delete day.quizFailed[en];saveState();
    }
    if(!day.xpWords[en+":quiz"]){
      day.xpWords[en+":quiz"]=true;saveState();
      var eff=effectiveRecords(), r=eff[en];
      if(r)dbMerge(en,r.rating,r.due,[{kind:"quiz_correct",xp:2,id:en+":quiz:"+today()}]);
    }
    var wi=sess.wrong.indexOf(en);
    if(sess.phase==="relearnQuiz"&&wi>=0)sess.wrong.splice(wi,1);
  }else{
    quizWrongDowngrade(en);
    if(sess.wrong.indexOf(en)<0)sess.wrong.push(en);
  }
  dirty=true;
  renderQuiz();
}
function answerQuiz(i){
  if(sess.answered!==null)return;
  sess.answered=i;
  var q=sess.quiz[sess.qIdx], correct=q.options[i].correct, en=q.en;
  var day=dayRecord();
  if(correct){
    if(sess.mode==="daily"&&(day.plannedNew.indexOf(en)>=0||day.plannedReview.indexOf(en)>=0)){
      day.quizPassed[en]=true;delete day.quizFailed[en];saveState();
    }
    if(!day.xpWords[en+":quiz"]){
      day.xpWords[en+":quiz"]=true;saveState();
      var eff=effectiveRecords(), r=eff[en];
      if(r)dbMerge(en,r.rating,r.due,[{kind:"quiz_correct",xp:2,id:en+":quiz:"+today()}]);
    }
    var wi=sess.wrong.indexOf(en);
    if(sess.phase==="relearnQuiz"&&wi>=0)sess.wrong.splice(wi,1);
  }else{
    quizWrongDowngrade(en);
    if(sess.wrong.indexOf(en)<0)sess.wrong.push(en);
  }
  dirty=true;
  renderQuiz();
}
function finishQuizPhase(){
  if(sess.wrong.length&&sess.relearnRound<2){
    sess.relearnRound++;
    sess.phase="relearnCards";
    sess.idx=0;sess.revealed=true;
    renderCard(true);
    return;
  }
  if(sess.wrong.length&&sess.mode==="daily"){
    var day=dayRecord();
    sess.wrong.forEach(function(en){
      if(day.plannedNew.indexOf(en)>=0||day.plannedReview.indexOf(en)>=0){
        if(!day.quizPassed[en])day.quizFailed[en]=true;
      }
    });
    saveState();
  }
  sess.gi++;
  if(sess.gi<sess.groups.length){beginGroup();return}
  renderSummary();
}
function renderSummary(){
  var day=dayRecord(), s=stats();
  var checked=sess.mode==="daily"&&checkCompletion();
  var eff=s.eff, tomorrow=addDays(today(),1);
  var dueTomorrow=Object.keys(eff).filter(function(en){return eff[en].due&&eff[en].due<=tomorrow}).length;
  var failed=Object.keys(day.quizFailed||{});
  var h='<div class="dw-wrap"><div class="dw-top"><div><h1>'+(checked?"今日打卡完成":"本轮完成")+'</h1><div class="dw-date">'+esc(today())+"</div></div>";
  h+='<button type="button" class="dw-close" id="dw-close2" aria-label="关闭">✕</button></div>';
  h+='<section class="dw-card" style="text-align:center"><div class="dw-bigcheck">✓</div>';
  if(sess.mode==="daily"){
    h+="<p style=\"font-size:17px;line-height:1.7;margin:0\">新词 "+day.plannedNew.filter(function(en){return day.cardDone[en]}).length+" / "+day.plannedNew.length+
       " · 复习 "+day.plannedReview.filter(function(en){return day.cardDone[en]}).length+" / "+day.plannedReview.length+
       "<br>连续打卡 "+streakDays()+" 天 · 累计已学 "+s.learnedCount+" 词 · 已掌握 "+s.mastered+" 词</p>";
  }else{
    h+="<p style=\"font-size:17px;line-height:1.7;margin:0\">模糊词练完了，答对的词间隔已经拉长，答错的明天再见。</p>";
  }
  h+='<p class="dw-note">明天到期复习约 '+dueTomorrow+" 个词。学过的词已同步进词汇本。</p>";
  if(failed.length&&sess.mode==="daily"){
    h+='<div class="dw-chips" style="justify-content:center;margin-top:10px">'+failed.map(function(en){return'<span class="dw-chip">'+esc(en)+"</span>"}).join("")+"</div>";
    h+='<p class="dw-note">上面这些词今天还没记牢，已经安排明天复习。</p>';
  }
  h+='<button type="button" class="dw-next" id="dw-done">完成，回到刷课</button>';
  h+='<button type="button" class="dw-ghost" id="dw-home">看今日单词总览</button>';
  h+="</section></div>";
  overlay.innerHTML=h;overlay.scrollTop=0;
  document.getElementById("dw-done").addEventListener("click",closePanel);
  document.getElementById("dw-close2").addEventListener("click",closePanel);
  document.getElementById("dw-home").addEventListener("click",renderHome);
  sess=null;
}
function openPanel(){
  if(!overlay){
    overlay=document.createElement("div");
    overlay.id="dw-overlay";
    overlay.setAttribute("role","dialog");
    overlay.setAttribute("aria-label","每日单词");
    document.body.appendChild(overlay);
  }
  overlay.style.display="block";
  document.body.style.overflow="hidden";
  renderHome();
}
function closePanel(){
  if(window.speechSynthesis)window.speechSynthesis.cancel();
  if(overlay)overlay.style.display="none";
  document.body.style.overflow="";
  sess=null;
  if(dirty){
    dirty=false;
    setTimeout(function(){location.reload()},60);
  }
}
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&overlay&&overlay.style.display!=="none")closePanel();
});
if(window.speechSynthesis&&window.speechSynthesis.onvoiceschanged!==undefined){
  window.speechSynthesis.onvoiceschanged=function(){};
}
window.__dwSyncDb=syncDb;
window.__dwOpen=openPanel;
window.__dwTodoCount=todoCount;
window.__dwTest={
  setToday:function(ds){todayOverride=ds||null;_exMap=_exMap;return today()},
  state:function(){return loadState()},
  todo:todoCount,
  plan:function(){return ensurePlan()},
  stats:function(){var s=stats();return{learned:s.learnedCount,core:s.coreLearned,mastered:s.mastered,total:s.total}},
  rate:function(en,r){return applyRating(en,r,"card")},
  due:function(){return dueQueue(effectiveRecords(),null)},
  sync:function(db){return syncDb(db,true)}
};
})();
