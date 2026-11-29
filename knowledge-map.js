(() => {
const nodes=[
{id:"A",title:"熟悉感與好感",group:"blue",tag:"心動的開始",summary:"從一次注意開始，反覆接觸可能讓人逐漸熟悉某個聲音、形象或表演風格。但熟悉感不代表一定會喜歡。",evidence:["S010：一般心理學文獻回顧，整理單純接觸效應與好感形成。"],limit:"S010 不是 K-pop 粉絲專屬研究；不能把反覆接觸解讀成必然產生好感。",wiki:[["心動的開始：熟悉感與好感","02_KNOWLEDGE/01_心動的開始/心動的開始_熟悉感與好感.md"]],sources:["S010"]},
{id:"B",title:"擬社會互動／關係",group:"blue",tag:"想像中的連結",summary:"觀看當下感覺像正在互動，稱為 PSI；經過一段時間形成較持續的關係感，稱為 PSR。兩者都不等於現實中的雙向私人關係。",evidence:["S001：PSI／PSR 研究趨勢回顧。","S008：K-pop 直播情境中的問卷研究。"],limit:"S008 是特定直播情境的橫斷式問卷，無法單獨證明因果，也不能套用到所有平台。",wiki:[["擬社會互動與擬社會關係","02_KNOWLEDGE/02_想像中的連結/擬社會互動與擬社會關係.md"]],sources:["S001","S008"]},
{id:"C",title:"粉絲認同與社群",group:"blue",tag:"我們的粉絲宇宙",summary:"共同喜好可能連結出歸屬感、分享、應援與交流；社群也可能伴隨群體比較、排他感或衝突。",evidence:["S002：425 位菲律賓成年 K-pop 粉絲問卷。","S007：30 位曾有粉絲戰經驗的 Twitter K-pop 粉絲訪談。","S009：202 位 BTS 粉絲 Weverse 問卷。"],limit:"研究對象、平台與國家不同；問卷關聯不等於因果，質性訪談也不能估算所有粉絲的比例。",wiki:[["粉絲認同與正向心理社會結果","02_KNOWLEDGE/03_我們的粉絲宇宙/粉絲認同與正向心理社會結果.md"],["線上粉絲身分與 fandom 活動","02_KNOWLEDGE/03_我們的粉絲宇宙/線上粉絲身分與 fandom 活動.md"]],sources:["S002","S007","S009"]},
{id:"D",title:"FoMO：害怕錯過",group:"pink",tag:"喜歡的代價",summary:"擔心別人正在經歷有價值的事，而自己沒有參與；在追星情境中，可能出現在直播、活動、消息更新或社群討論。",evidence:["S004：3 位高 FoMO K-pop 粉絲訪談。","S005：一般心理學 FoMO 理論與量表研究。","S006：318 位印尼 K-pop 粉絲問卷。"],limit:"S005 不是 K-pop 專屬研究；S004 樣本很小；S006 為相關研究，不能證明因果，也不是臨床診斷。",wiki:[["FoMO 的心理學基礎與測量","02_KNOWLEDGE/04_喜歡的代價/FoMO的心理學基礎與測量.md"],["錯失恐懼與追星社群","02_KNOWLEDGE/04_喜歡的代價/錯失恐懼與追星社群.md"]],sources:["S004","S005","S006"]},
{id:"E",title:"問題性網路使用",group:"pink",tag:"日常生活的影響",summary:"研究會觀察 FoMO 與網路使用狀況是否一起變動；重要的是留意使用行為是否持續擠壓休息、課業或生活安排。",evidence:["S006：318 位印尼 K-pop 粉絲問卷，FoMO 與問題性網路使用分數呈正相關（ρ=.703）。"],limit:"相關不等於因果；量表分數不是診斷。不要只憑使用時間替自己或他人貼標籤。",wiki:[["FoMO 與問題性網路使用：K-pop 粉絲研究","02_KNOWLEDGE/04_喜歡的代價/FoMO與問題性網路使用_K-pop粉絲研究.md"]],sources:["S006"]},
{id:"F",title:"收藏與小卡意義",group:"pink",tag:"收藏的情感",summary:"專輯、小卡與周邊不只是商品，也可能承載記憶、驚喜、身分表達、支持與同好交流。每個人的收藏理由不一定相同。",evidence:["S003：11 位參與者的小卡收藏質性研究。","S013：116 位美國成年 K-pop CD 購買者問卷。"],limit:"S003 適合理解個人經驗，不適合估算比例；S013 的樣本與市場情境不能直接代表台灣粉絲。",wiki:[["小卡收藏的情感與社群意義","02_KNOWLEDGE/04_喜歡的代價/小卡收藏的情感與社群意義.md"]],sources:["S003","S013"]},
{id:"G",title:"稀缺感與消費心理",group:"pink",tag:"消費心理",summary:"限量或稀缺訊息可能與 FoMO、購買傾向出現在同一個統計模型中；理解這些線索，有助於做出符合自己需求與預算的選擇。",evidence:["S012：358 位印尼 K-pop 周邊購買者問卷。","S003、S013：補充收藏經驗與購買動機。"],limit:"S012 是橫斷式問卷，不能證明因果；作者對自我控制調節效果的文字解讀與表格係數存在疑點。",wiki:[["粉絲消費心理：稀缺感、FoMO 與收藏動機","02_KNOWLEDGE/04_喜歡的代價/粉絲消費心理_稀缺感_FoMO與收藏動機.md"]],sources:["S003","S012","S013"]},
{id:"H",title:"健康追星與心理界線",group:"green",tag:"如何好好地喜歡",summary:"健康追星不是要求自己少喜歡，而是保留選擇權、照顧基本生活，並讓情緒支持不只來自單一地方。",evidence:["S002、S009：粉絲認同、社會連結與社群歸屬的正向面向。","S004、S006、S011：補充 FoMO、網路使用與心理需求的研究線索。"],limit:"這些生活界線是根據多篇研究整理出的自我照顧提醒，不是單篇研究驗證的固定療法或診斷標準。",wiki:[["健康追星與心理界線","02_KNOWLEDGE/05_如何好好地喜歡/健康追星與心理界線.md"]],sources:["S002","S004","S006","S009","S011"]},
{id:"I",title:"研究方法與證據判讀",group:"green",tag:"小小研究員",summary:"理解一個研究前，先看研究找了誰、用了什麼方法，以及研究設計能支持多大的推論。樣本大不代表一定有代表性。",evidence:["S001–S013：涵蓋文獻回顧、質性訪談、量化問卷與統計模型。"],limit:"相關、模型路徑與中介分析都不能自動當成因果證據；一般心理學研究也不等於 K-pop 專屬研究。",wiki:[["研究方法與證據判讀","02_KNOWLEDGE/05_如何好好地喜歡/研究方法與證據判讀.md"]],sources:["S001","S002","S003","S004","S005","S006","S007","S008","S009","S010","S011","S012","S013"]}
];
const grid=document.getElementById("node-grid"),panel=document.getElementById("detail-panel"),relationList=document.getElementById("relation-list");
const palette={blue:"#d8eff9",pink:"#f8dfeb",green:"#dff1e7"};
function makeLink(label,url){if(url.endsWith(".md"))url=url.slice(0,-3)+".html";const a=document.createElement("a");a.href=url;a.textContent=label;const arrow=document.createElement("span");arrow.textContent="↗";a.appendChild(arrow);return a;}
function selectNode(node,button){grid.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
const wrap=document.createElement("div");wrap.className="detail-content";
const code=document.createElement("div");code.className="detail-code";code.textContent="NODE "+node.id+"  /  "+node.tag;wrap.appendChild(code);
const h=document.createElement("h2");h.textContent=node.title;wrap.appendChild(h);
const summary=document.createElement("p");summary.className="summary";summary.textContent=node.summary;wrap.appendChild(summary);
const eh=document.createElement("h3");eh.textContent="研究線索";wrap.appendChild(eh);
const ul=document.createElement("ul");ul.className="evidence-list";node.evidence.forEach(item=>{const li=document.createElement("li");li.textContent=item;ul.appendChild(li)});wrap.appendChild(ul);
const note=document.createElement("p");note.className="evidence-note";note.textContent="閱讀提醒｜"+node.limit;wrap.appendChild(note);
const wh=document.createElement("h3");wh.textContent="延伸閱讀 Wiki";wrap.appendChild(wh);
const wl=document.createElement("div");wl.className="link-list";node.wiki.forEach(([label,url])=>wl.appendChild(makeLink(label,url)));wrap.appendChild(wl);
const sh=document.createElement("h3");sh.textContent="研究來源卡";wrap.appendChild(sh);
const sl=document.createElement("div");sl.className="link-list";
node.sources.forEach(id=>{const n=Number(id.slice(1));sl.appendChild(makeLink(id+"｜開啟研究紀錄","01_SOURCES/source_"+String(n).padStart(3,"0")+".md"));});wrap.appendChild(sl);
panel.replaceChildren(wrap);
}
nodes.forEach(node=>{const b=document.createElement("button");b.type="button";b.className="node-card";b.style.setProperty("--node-color",palette[node.group]);b.setAttribute("aria-pressed","false");b.setAttribute("aria-controls","detail-panel");b.setAttribute("aria-label","查看節點 "+node.id+"："+node.title+"，"+node.tag);const code=document.createElement("span");code.className="node-code";code.textContent="NODE "+node.id;const title=document.createElement("strong");title.textContent=node.title;const sub=document.createElement("small");sub.textContent=node.tag;b.append(code,title,sub);b.addEventListener("click",()=>selectNode(node,b));grid.appendChild(b);});
const relations=[
{from:"A",to:"B",label:"A → B｜熟悉感延伸到擬社會連結",kind:"concept"},
{from:"B",to:"C",label:"B → C｜從個人連結走向粉絲社群",kind:"concept"},
{from:"C",to:"D",label:"C → D｜社群參與與錯失焦慮",kind:"concept"},
{from:"D",to:"E",label:"D — E｜S006：FoMO 與問題性網路使用正相關",kind:"stat"},
{from:"F",to:"G",label:"F → G｜從收藏意義延伸到消費心理",kind:"concept"},
{from:"C",to:"H",label:"C → H｜保留社群支持與生活界線",kind:"practice"},
{from:"E",to:"H",label:"E → H｜留意網路使用對生活的影響",kind:"practice"},
{from:"G",to:"H",label:"G → H｜把預算與自主選擇放回消費決定",kind:"practice"}
];
relations.forEach(rel=>{const b=document.createElement("button");b.type="button";b.className="relation-chip";b.dataset.kind=rel.kind;b.textContent=rel.label;b.setAttribute("aria-label","前往節點 "+rel.to+"；"+rel.label);b.addEventListener("click",()=>{const target=nodes.find(n=>n.id===rel.to);const targetButton=Array.from(grid.querySelectorAll("button")).find(el=>el.querySelector(".node-code")?.textContent==="NODE "+rel.to);if(target&&targetButton){selectNode(target,targetButton);targetButton.focus();}});relationList.appendChild(b);});
})();
