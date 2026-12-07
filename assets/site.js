{
const LANGS=['fr','en','de'];
const page=document.body.dataset.page||'home';
const links=[['index.html','nav.home','home'],['modele.html','nav.model','model'],['application.html','nav.app','app'],['tarifs.html','nav.price','price'],['contact.html','nav.contact','contact']];
const logo='<img src="assets/logo.svg" alt="" width="36" height="36"><span>limpide</span>';

const head=document.createElement('div');
head.innerHTML=`<div class="testbar" data-i18n="test"></div>
<header class="top"><div class="wrap">
<a class="brand" href="index.html" aria-label="Limpide">${logo}</a>
<nav class="nav" id="nav">${links.map(([h,k,p])=>`<a href="${h}" data-i18n="${k}"${p===page?' aria-current="page"':''}></a>`).join('')}</nav>
<div class="langs" role="group" aria-label="Langue / Language / Sprache">${LANGS.map(l=>`<button type="button" data-lang="${l}">${l.toUpperCase()}</button>`).join('')}</div>
<button class="menu" type="button" aria-controls="nav" aria-expanded="false" data-i18n-aria="nav.menu"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
</div></header>`;
document.body.prepend(...head.childNodes);

const foot=document.createElement('footer');
foot.className='foot';
foot.innerHTML=`<div class="wrap">
<div><a class="brand" href="index.html" aria-label="Limpide">${logo}</a><p data-i18n="foot.tag"></p></div>
<div><h3 data-i18n="foot.site"></h3><ul>${links.map(([h,k])=>`<li><a href="${h}" data-i18n="${k}"></a></li>`).join('')}</ul></div>
<div><h3 data-i18n="foot.us"></h3><ul><li data-i18n="addr"></li><li>+352 00 00 00 00</li><li>contact@limpide.lu</li><li data-i18n="hours"></li></ul></div>
<div><h3 data-i18n="foot.legal"></h3><ul><li><a href="mentions.html" data-i18n="foot.mentions"></a></li><li><a href="mentions.html#privacy" data-i18n="foot.privacy"></a></li></ul></div>
</div><div class="legal" data-i18n="foot.rights"></div>`;
document.body.append(foot);

let lang='fr';
try{lang=localStorage.getItem('limpide-lang')||''}catch(e){}
if(!LANGS.includes(lang)){const n=(navigator.language||'fr').slice(0,2);lang=LANGS.includes(n)?n:'fr'}

function apply(l){
  lang=l;const d=I18N[l];
  document.documentElement.lang=l;
  document.querySelectorAll('[data-i18n]').forEach(el=>{const v=d[el.dataset.i18n];if(v!=null)el.innerHTML=v});
  document.querySelectorAll('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',d[el.dataset.i18nAria]||''));
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));
  const t=document.querySelector('h1');
  document.title=(t?t.textContent+' · ':'')+'Limpide';
  try{localStorage.setItem('limpide-lang',l)}catch(e){}
  calc();
}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>apply(b.dataset.lang)));

const top=document.querySelector('.top'),menu=document.querySelector('.menu');
menu.addEventListener('click',()=>{const o=top.classList.toggle('open');menu.setAttribute('aria-expanded',o)});

/* price calculator */
const PRICE=18,PRICE2=12,TIER=15,MIN=90,VAT=.17;
const range=document.getElementById('lots-range'),num=document.getElementById('lots');
function money(v){return new Intl.NumberFormat(lang==='en'?'en-GB':lang==='de'?'de-LU':'fr-LU',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(v)}
function calc(){
  if(!num)return;
  const n=Math.max(1,Math.min(500,parseInt(num.value,10)||1));
  const m=Math.max(MIN,Math.min(n,TIER)*PRICE+Math.max(0,n-TIER)*PRICE2);
  document.getElementById('o1').textContent=money(m);
  document.getElementById('o2').textContent=money(m*12);
  document.getElementById('o3').textContent=money(m*12*(1+VAT));
  document.getElementById('o4').textContent=new Intl.NumberFormat(lang==='en'?'en-GB':lang==='de'?'de-LU':'fr-LU',{style:'currency',currency:'EUR',maximumFractionDigits:2}).format(m/n);
}
if(num){
  num.addEventListener('input',()=>{range.value=Math.min(60,num.value||1);calc()});
  range.addEventListener('input',()=>{num.value=range.value;calc()});
}

/* contact form: test only, nothing is sent */
const form=document.getElementById('contact-form');
if(form)form.addEventListener('submit',e=>{e.preventDefault();const n=document.getElementById('sent');n.classList.add('show');n.focus()});

apply(lang);
}
