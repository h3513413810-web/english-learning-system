// 项目管理离线版 · app-smart.js
// 与 index.html 同文件夹的 assets/ 里, 保持在一起打开; 拆出来是为了让开屏先显示, 不再白屏等全部脚本。
(function(){
"use strict";
function $(sel,root){return (root||document).querySelector(sel)}
function $all(sel,root){return Array.prototype.slice.call((root||document).querySelectorAll(sel))}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function typing(el){return el&&(el.tagName==="INPUT"||el.tagName==="TEXTAREA"||el.tagName==="SELECT"||el.isContentEditable)}
function dwOpen(){var o=document.getElementById("dw-overlay");return o&&o.style.display!=="none"}

/* ---------- global search: words / courses / mistakes ---------- */
var overlay=null,input=null,results=null;
function buildSearch(){
  if(overlay)return;
  overlay=document.createElement("div");overlay.id="smart-search";overlay.setAttribute("role","dialog");overlay.setAttribute("aria-label","全局搜索");
  overlay.innerHTML='<div class="ss-panel"><h2>全局搜索</h2><p class="ss-hint">搜单词、课程、错题。单词点开看释义和例句；课程和错题点一下直达对应页面。Esc 关闭。</p>'+
    '<input type="search" placeholder="输入英文单词、中文意思、课程名或错题关键词" aria-label="搜索单词、课程、错题"><div class="ss-results"></div></div>';
  document.body.appendChild(overlay);
  input=overlay.querySelector("input");results=overlay.querySelector(".ss-results");
  overlay.addEventListener("click",function(e){if(e.target===overlay)closeSearch()});
  input.addEventListener("input",function(){renderResults(input.value.trim())});
}
function openSearch(){buildSearch();overlay.classList.add("open");input.value="";renderResults("");setTimeout(function(){input.focus()},30)}
function closeSearch(){if(overlay)overlay.classList.remove("open")}
window.__smartSearchOpen=openSearch;

function loadDb(){try{return JSON.parse(localStorage.getItem("xiangmu-guanli-offline-db-v1")||"null")}catch(e){return null}}
function navTo(label){
  var btns=$all("button").filter(function(b){
    var r=b.getBoundingClientRect();
    return r.height>0&&r.bottom>window.innerHeight-130&&(b.textContent||"").replace(/\s+/g,"").indexOf(label)===0;
  });
  if(btns.length){btns[0].click();return true}
  return false;
}
function speakWord(text){
  if(!window.speechSynthesis)return;
  try{
    window.speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(text);
    var vs=(window.speechSynthesis.getVoices()||[]).filter(function(v){return /^en/i.test(v.lang||"")});
    var sel="";try{sel=localStorage.getItem("tts-voice-name")||""}catch(e){}
    var strat="human";try{strat=localStorage.getItem("tts-voice-strategy")||"human"}catch(e){}
    var v=vs.filter(function(x){return x.name===sel})[0]||
      (strat==="smooth"?vs.filter(function(x){return x.localService})[0]:vs.filter(function(x){return /natural|neural/i.test(x.name)})[0])||vs[0];
    if(v)u.voice=v;u.lang="en-US";u.rate=0.95;u.pitch=1;
    window.speechSynthesis.speak(u);
  }catch(e){}
}
function renderResults(q){
  if(!q){results.innerHTML='<p class="ss-empty">比如搜 successful（单词）、词性（课程）、successful student（错题）。</p>';return}
  var ql=q.toLowerCase(),html="";
  var bank=window.__dwBank||[];
  var words=bank.filter(function(w){return w[0].toLowerCase().indexOf(ql)>=0||(w[1]||"").indexOf(q)>=0}).slice(0,8);
  if(words.length){
    html+='<div class="ss-group">单词</div>';
    words.forEach(function(w,i){html+='<button type="button" class="ss-item" data-ss-word="'+i+'"><b>'+esc(w[0])+'</b> '+esc(w[2]||"")+'<br>'+esc(w[1]||"")+' <span class="sub">'+esc(w[3]||"")+'</span></button>'});
  }
  var courses=[],seen={};
  (window.__dwStages||[]).forEach(function(st){(st.lessons||[]).forEach(function(l){
    var t=l.title||"";if((t.indexOf(q)>=0||(l.subtitle||"").indexOf(q)>=0)&&!seen[t]){seen[t]=1;courses.push({title:t,sub:st.title||""})}
  })});
  var db=loadDb();
  if(db)(db.milestones||[]).forEach(function(m){
    var t=m.title||"";if(t.indexOf(q)>=0&&!seen[t]){seen[t]=1;courses.push({title:t,sub:"项目阶段"})}
  });
  courses=courses.slice(0,8);
  if(courses.length){
    html+='<div class="ss-group">课程 / 阶段（点一下去项目页）</div>';
    courses.forEach(function(c){html+='<button type="button" class="ss-item" data-ss-course="1"><b>'+esc(c.title)+'</b><br><span class="sub">'+esc(c.sub)+'</span></button>'});
  }
  var mistakes=db?(db.mistakes||[]).filter(function(m){
    return !m.mastered&&((m.question||"").toLowerCase().indexOf(ql)>=0||(m.lessonTitle||"").indexOf(q)>=0||(m.errLabel||"").indexOf(q)>=0);
  }).slice(0,8):[];
  if(mistakes.length){
    html+='<div class="ss-group">错题（点一下去复习页按错误点补学）</div>';
    mistakes.forEach(function(m){html+='<button type="button" class="ss-item" data-ss-mistake="1"><b>'+esc(m.errLabel||m.lessonTitle||"错题")+'</b><br><span class="sub">'+esc(String(m.question||"").slice(0,80))+'</span></button>'});
  }
  if(!html)html='<p class="ss-empty">没搜到「'+esc(q)+'」。换个关键词试试：单词拼写、中文意思、课程名的一部分都可以。</p>';
  results.innerHTML=html;
  $all("[data-ss-word]",results).forEach(function(b){
    b.addEventListener("click",function(){
      var w=words[Number(b.getAttribute("data-ss-word"))];if(!w)return;
      results.innerHTML='<div class="ss-detail"><b style="font-size:22px">'+esc(w[0])+'</b> '+esc(w[2]||"")+' '+esc(w[3]||"")+
        '<br>'+esc(w[1]||"")+(w[4]!==undefined?'<br><span class="sub">词库第 '+esc(w[4])+' 带</span>':"")+
        (w[6]?'<br>词形变化：'+esc(w[6]):"")+(w[7]?'<br>英文释义：'+esc(w[7]):"")+
        '<br><button type="button" class="ss-btn" id="ss-speak">朗读这个词</button>'+
        '<button type="button" class="ss-btn ghost" id="ss-daily">去每日单词</button>'+
        '<button type="button" class="ss-btn ghost" id="ss-back">返回搜索结果</button></div>';
      document.getElementById("ss-speak").addEventListener("click",function(){speakWord(w[0])});
      document.getElementById("ss-daily").addEventListener("click",function(){closeSearch();if(window.__dwOpen)window.__dwOpen()});
      document.getElementById("ss-back").addEventListener("click",function(){renderResults(q)});
      speakWord(w[0]);
    });
  });
  $all("[data-ss-course]",results).forEach(function(b){b.addEventListener("click",function(){closeSearch();navTo("项目")})});
  $all("[data-ss-mistake]",results).forEach(function(b){b.addEventListener("click",function(){closeSearch();navTo("复习")})});
}

/* ---------- keyboard shortcuts (desktop) ---------- */
var CTA_RE=/下一张|懂了，继续|记住了|复述完了|看懂了|知道了，开始学|方法记住了|原理复述完了|边界分清了|标准记住了|逻辑理清了|拆开了|拆完了|读透了|对照表过完了|做完了|盲听完了|精听完了|提纲想好了|这一项想好了|开放题完成|借用点记下了|继续 \+|开始学|学完了|打卡/;
var REVEAL_RE=/^看意思|揭示对照|显示中文|看答案|看解析|还是不懂/;
function visibleButtons(){
  return $all("button").filter(function(b){
    if(b.disabled)return false;
    var r=b.getBoundingClientRect();
    return r.width>0&&r.height>0&&r.bottom>0&&r.top<window.innerHeight;
  });
}
document.addEventListener("keydown",function(e){
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openSearch();return}
  if(overlay&&overlay.classList.contains("open")){if(e.key==="Escape")closeSearch();return}
  if(dwOpen()||typing(document.activeElement)||e.ctrlKey||e.metaKey||e.altKey)return;
  var btns=visibleButtons();
  if(e.key>="1"&&e.key<="4"){
    var opts=btns.filter(function(b){return (b.getAttribute("aria-label")||"").indexOf("选项：")===0});
    if(opts.length){var t=opts[Number(e.key)-1];if(t){e.preventDefault();t.click()}return}
    var ratings=["不认识：","有点模糊：","认识："].map(function(p){
      return btns.filter(function(b){return (b.getAttribute("aria-label")||"").indexOf(p)===0})[0];
    });
    var rb=ratings[Number(e.key)-1];
    if(rb){e.preventDefault();rb.click()}
    return;
  }
  if(e.key===" "||e.key==="Enter"){
    var reveal=btns.filter(function(b){return REVEAL_RE.test((b.textContent||"").trim())})[0];
    if(e.key===" "&&reveal){e.preventDefault();reveal.click();return}
    var ctas=btns.filter(function(b){return CTA_RE.test((b.textContent||"").trim())});
    if(ctas.length){e.preventDefault();ctas[ctas.length-1].click()}
  }
});


/* ---------- smart tip bar on feed top ---------- */
var tipDismissed=false;
try{tipDismissed=localStorage.getItem("smart-tip-dismissed")===new Date().toISOString().slice(0,10)}catch(e){}
function feedActive(){
  var b=$all("button").filter(function(x){return (x.textContent||"").replace(/\s+/g,"").indexOf("刷课")===0&&x.getAttribute("aria-pressed")==="true"})[0];
  return !!b;
}
function tipData(){
  var db=loadDb(),today=new Date().toISOString().slice(0,10);
  var dueM=db?(db.mistakes||[]).filter(function(m){return !m.mastered&&m.dueDate<=today}):[];
  var dueW=db&&db.game?(db.game.cardReviews||[]).filter(function(c){return c.dueDate<=today&&(/^(v:|w:)/.test(c.cardKey||""))}).length:0;
  var dw=0;try{dw=window.__dwTodoCount?window.__dwTodoCount():0}catch(e){}
  var exam=db&&(db.examGoals||[]).filter(function(g){return g.examDate})[0];
  var days=exam?Math.ceil((new Date(exam.examDate+"T00:00:00")-new Date(today+"T00:00:00"))/864e5):null;
  var weak=null,mp={};
  dueM.forEach(function(m){var k=window.__errTagLabel?window.__errTagLabel(m):(m.errLabel||m.lessonTitle||"错题");mp[k]=(mp[k]||0)+1});
  Object.keys(mp).forEach(function(k){if(!weak||mp[k]>weak[1])weak=[k,mp[k]]});
  var rec,act=null,actLabel=null;
  if(dueM.length){rec="先补到期错题 "+dueM.length+" 道"+(weak?"，最弱「"+weak[0]+"」":"");actLabel="去补错题";act=function(){navTo("复习")}}
  else if(dw>0){rec="每日单词还剩 "+dw+" 个";actLabel="去学单词";act=function(){if(window.__dwOpen)window.__dwOpen()}}
  else if(dueW>0){rec="到期单词 "+dueW+" 个待复习";actLabel="去复习";act=function(){navTo("复习")}}
  else rec="没有到期复习，按计划学下一课";
  return{text:rec,act:act,actLabel:actLabel,days:days,dw:dw,dueM:dueM.length};
}
function ensureFeedTip(){
  var existing=document.getElementById("smart-feed-tip");
  if(tipDismissed||!feedActive()){if(existing)existing.remove();return}
  var setBtn=$all("button").filter(function(b){return (b.getAttribute("aria-label")||"").indexOf("刷课设置")===0})[0];
  if(!setBtn){if(existing)existing.remove();return}
  var anchor=setBtn.closest("header")||setBtn.parentElement;
  if(!anchor)return;
  var d=tipData();
  var sig=d.text+"|"+d.days;
  var dismissedSig=null;
  try{dismissedSig=localStorage.getItem("smart-tip-dismissed-sig")}catch(e){}
  if(dismissedSig===sig){if(existing)existing.remove();return}
  if(existing&&existing.getAttribute("data-sig")===sig&&existing.parentNode===anchor.parentNode)return;
  if(existing)existing.remove();
  var bar=document.createElement("div");bar.id="smart-feed-tip";bar.setAttribute("data-sig",sig);
  bar.style.cssText="display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:#07424d;color:#fff;border-radius:16px;padding:10px 14px;margin:8px 0 2px;font-size:13.5px;line-height:1.5;font-family:'PingFang SC','Microsoft YaHei',system-ui,sans-serif";
  bar.innerHTML='<span style="flex:1;min-width:180px"><b style="color:#ffd98a">智能推荐：</b>'+esc(d.text)+(d.days!==null&&d.days>=0?' <span style="opacity:.8">· 距专升本考试 '+d.days+' 天</span>':"")+"</span>"+
    (d.actLabel?'<button type="button" id="smart-tip-act" style="border:0;border-radius:999px;background:#ffc65c;color:#07424d;font-weight:700;padding:8px 14px;min-height:40px;cursor:pointer">'+esc(d.actLabel)+"</button>":"")+
    '<button type="button" id="smart-tip-search" style="border:0;border-radius:999px;background:rgba(255,255,255,.16);color:#fff;padding:8px 14px;min-height:40px;cursor:pointer">搜单词/课程/错题</button>'+
    '<button type="button" id="smart-tip-close" aria-label="关闭智能推荐横幅并记住" style="border:0;background:transparent;color:rgba(255,255,255,.75);font-size:16px;min-height:40px;min-width:36px;cursor:pointer">✕</button>';
  anchor.parentNode.insertBefore(bar,anchor.nextSibling);
  if(d.act)bar.querySelector("#smart-tip-act").addEventListener("click",d.act);
  bar.querySelector("#smart-tip-search").addEventListener("click",openSearch);
  bar.querySelector("#smart-tip-close").addEventListener("click",function(){
    tipDismissed=true;try{localStorage.setItem("smart-tip-dismissed",new Date().toISOString().slice(0,10));localStorage.setItem("smart-tip-dismissed-sig",sig)}catch(e){}
    bar.remove();
  });
}
var tipTimer=null;
function scheduleTip(){if(tipTimer)return;tipTimer=setTimeout(function(){tipTimer=null;ensureFeedTip()},250)}
try{new MutationObserver(scheduleTip).observe(document.body,{childList:true,subtree:true})}catch(e){}
setInterval(ensureFeedTip,4000);
scheduleTip();

/* ---------- rest reminder after 45 min of visible study ---------- */
var visibleMs=0,lastTick=Date.now(),nextRemindAt=45*60*1000,restBar=null;
function showRest(mins){
  if(!restBar){
    restBar=document.createElement("div");restBar.id="smart-rest";restBar.setAttribute("role","status");
    restBar.innerHTML='<span id="smart-rest-text"></span><button type="button" class="go" id="smart-rest-ok">休息 5 分钟</button><button type="button" class="later" id="smart-rest-later">再学一会儿</button>';
    document.body.appendChild(restBar);
    document.getElementById("smart-rest-ok").addEventListener("click",function(){
      restBar.classList.remove("open");nextRemindAt=visibleMs+45*60*1000;
    });
    document.getElementById("smart-rest-later").addEventListener("click",function(){
      restBar.classList.remove("open");nextRemindAt=visibleMs+25*60*1000;
    });
  }
  document.getElementById("smart-rest-text").textContent="已经连续学了约 "+mins+" 分钟，站起来活动一下、看看远处，回来记得更牢。休息也是冲 310 的一部分。";
  restBar.classList.add("open");
}
setInterval(function(){
  var now=Date.now();
  if(!document.hidden)visibleMs+=now-lastTick;
  lastTick=now;
  if(visibleMs>=nextRemindAt)showRest(Math.round(visibleMs/60000));
},30000);
})();
