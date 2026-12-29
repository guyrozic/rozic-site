// העבודות. להוספת עבודה: תמונות ל-img ול-img/s, ושורה כאן. תמונה שנגמרת ב-x היא 'לפני'.
const DIM={"01a":1.33333,"01b":0.75,"01c":0.75,"01d":0.75,"02a":0.75,"02b":1.33333,"02x":1.33333,"04a":0.75,"04b":0.75,"04c":0.75,"08a":0.75,"08b":1.77976,"11a":1.33333,"11b":0.75,"11c":1.33333,"11d":1.33333,"11e":1.33333,"11f":1.33333,"14a":0.75,"14b":1.33333,"15a":1.77778,"15b":1.77778,"15c":0.75,"16a":1.33333,"16b":0.75,"17a":0.75,"19a":1.33333,"19b":0.75,"21a":0.75,"24c":0.564,"30a":1.33333,"30b":1.33333,"30c":1.33333,"31a":0.75,"31b":0.75,"31c":1.33333,"32a":1.33333,"32b":0.75,"33b":1};
const TYPES=["גינות","פרגולות","דקים","בנייה קלה","מדשאות"];
// [מספר, סוג, שם, יישוב, שנה, תמונות, מובילה]
const WORKS=[
[11,1,"פרגולה, ומעליה מרפסת דק","",2026,"11a 11b 11c 11d 11e 11f",1],
[1,0,"הקמת גינה מלאה","",2025,"01c 01b 01a 01d",1],
[17,1,"גגון ברזל ועץ לכניסה","",2024,"17a",1],
[2,0,"דשא חדש וגינה","",2026,"02a 02x 02b",1],
[21,2,"חידוש דק","",2026,"21a",1],
[4,0,"גינה עם נוף","",2025,"04b 04a 04c",1],
[24,2,"דק ופרגולה לבנה","",2026,"24c",1],
[15,1,"פרגולת ברזל ועץ","",2024,"15a 15b 15c"],
[30,4,"מדשאות מול הים","",2025,"30a 30c 30b"],
[19,1,"פרגולה לגפן ורצפת אבן","",2026,"19a 19b"],
[16,1,"פינת מנגל מקורה","",2024,"16b 16a"],
[31,4,"כיסוח פארקים","",2026,"31a 31c 31b"],
[8,0,"אדניות למרפסת","",2026,"08b 08a"],
[14,1,"פרגולה בכניסה ליחידה","",2024,"14b 14a"],
[32,4,"כרסום גדמים","",2026,"32a 32b"]
].map(([id,t,name,place,year,im,top])=>({id,t,name,place,year,top,im:im.split(" "),where:[place,year].filter(Boolean).join(", ")}));
// ביקורות אמיתיות מפרופיל העסק בגוגל, נקראו ב-29.12.2026
const REV=[["הפך לי את הגינה ממזבלה אחת גדולה לגינת פאר", "אבישג בן אלול"], ["הרבה יותר טוב ממה שיכולתי לדמיין", "אסף גואלמן"]];
const WA="https://wa.me/message/XP7BADEE6UPJE1";
const pic=(f,alt,sizes,eager)=>`<img src="img/s/${f}.jpg" srcset="img/s/${f}.jpg ${DIM[f]>1?820:Math.round(820*DIM[f])}w, img/${f}.jpg ${DIM[f]>1?1600:Math.round(1600*DIM[f])}w" sizes="${sizes}" alt="${alt}" style="--r:${DIM[f]};aspect-ratio:${DIM[f]}" ${eager?'fetchpriority="high"':'loading="lazy"'}>`;
const count=t=>WORKS.filter(w=>t<0||w.t==t).length;
document.querySelectorAll("a.wa").forEach(a=>{a.href=WA;a.target="_blank";a.rel="noopener"});
// חלון עבודה
{
const d=document.createElement("dialog");d.id="work";d.setAttribute("aria-labelledby","wt");document.body.append(d);
let cur;
window.openWork=(id,photo)=>{const w=WORKS.find(x=>x.id==id);cur=id;const ba=w.im.some(f=>f.endsWith("x"));
d.innerHTML=`<div class="wh"><div><h2 id="wt">${w.name}</h2><p>${w.where}</p></div><button class="wc" autofocus>סגירה</button></div><div class="wp" tabindex="0" aria-label="תמונות">${w.im.map(f=>`<figure id="p${f}">${pic(f,w.name,"90vw",1)}${ba&&f!="02b"?`<figcaption>${f.endsWith("x")?"לפני":"אחרי"}</figcaption>`:""}</figure>`).join("")}</div><div class="wf"><a class="wa" href="https://wa.me/972508811891?text=${encodeURIComponent(`היי, ראיתי באתר את "${w.name}". אשמח לשמוע על משהו דומה`)}" target="_blank" rel="noopener">וואטסאפ</a><button class="wn">לעבודה הבאה</button></div>`;
if(!d.open)d.showModal();if(photo)d.querySelector("#p"+photo)?.scrollIntoView({inline:"center",block:"nearest"})};
d.addEventListener("click",e=>{if(e.target==d||e.target.closest(".wc"))d.close();if(e.target.closest(".wn")){const i=WORKS.findIndex(x=>x.id==cur);openWork(WORKS[(i+1)%WORKS.length].id);d.querySelector(".wn").focus()}});
document.addEventListener("click",e=>{const b=e.target.closest("[data-w]");if(b)openWork(b.dataset.w,b.dataset.p)});
}
