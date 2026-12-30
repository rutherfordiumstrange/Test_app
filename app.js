// Bobur Usta mini app
const API = window.SHOP_API || '';
const SHOP = [41.56617736287332, 64.1952118941229];
const DEFAULT = {mechanic:'Bobur Usta', phone:'+998 00 000 00 00', hours:[9,10,11,12,13,14,15,16,17,18,19], prices:{oil:0,filter:0}, oilReminderDays:180};
const T = {
home:['Asosiy','Главная','Home'],book:['Navbat','Запись','Book'],me:['Profil','Профиль','Profile'],loc:['Manzil','Адрес','Location'],
access:['Google skript javob bermadi. Ruxsat: Anyone bo‘lishi kerak.','Скрипт Google не отвечает. Доступ должен быть Anyone.','The Google script did not answer. Access must be Anyone.'],
old:['Google skript eski. Yangi versiyani joylang.','Скрипт Google устарел. Опубликуйте новую версию.','The Google script is out of date. Publish a new version.'],
num:['Usta raqami','Номер мастера','Mechanic’s number'],copy:['Raqamni nusxalash','Скопировать номер','Copy number'],copied:['Nusxalandi','Скопировано','Copied'],contact:['Raqamni chatga yuborish','Прислать номер в чат','Send number to my chat'],
deal:['Aksiya','Акция','Offer'],news:['Aksiya xabarlari','Сообщения об акциях','Promo messages'],on:['yoqilgan','включены','on'],off:['o‘chirilgan','выключены','off'],
auth:['Bot tasdiqlanmadi: ilovani botdan qayta oching yoki BOT_TOKEN ni tekshiring.','Бот не подтверждён: откройте приложение из бота заново или проверьте BOT_TOKEN.','Bot not verified: reopen the app from the bot, or check BOT_TOKEN.'],
cta:['Navbat olish','Записаться','Book a visit'],
cash:['Keshbek','Кешбэк','Cashback'],code:['Sizning kodingiz: ustaga ayting','Ваш код: назовите мастеру','Your code: tell the mechanic'],
qr:['Ustaga shu kodni ko‘rsating','Покажите этот код мастеру','Show this code to the mechanic'],scan:['Mijoz QR kodini skanerlash','Сканировать QR клиента','Scan customer QR'],admin:['Usta bo‘limi','Раздел мастера','Mechanic area'],
typecode:['yoki kodni yozing','или введите код','or type the code'],find:['Topish','Найти','Find'],date:['Sana','Дата','Date'],oilname:['Moy nomi','Название масла','Oil name'],km:['Probeg, km','Пробег, км','Mileage, km'],bonus:['Keshbek, so‘m (ixtiyoriy)','Кешбэк, сум (необязательно)','Cashback, UZS (optional)'],
sign:['Usta imzosi','Подпись мастера','Mechanic’s signature'],clear:['Tozalash','Очистить','Clear'],save:['Saqlash','Сохранить','Save'],saved:['Saqlandi','Сохранено','Saved'],fill:['Barcha kerakli maydonlarni to‘ldiring va imzo qo‘ying.','Заполните поля и поставьте подпись.','Fill in the fields and sign.'],
demo:['Sinov rejimi: ustaxonaga ulanmagan.','Демо-режим: сервис не подключён.','Demo mode: not connected to the shop.'],
hello:['Assalomu alaykum!','Здравствуйте!','Welcome!'],next:['Keyingi moy almashtirish','Следующая замена масла','Next oil change'],last:['Oxirgi moy almashtirish','Последняя замена масла','Last oil change'],
nodata:['Birinchi tashrifdan so‘ng shu yerda ko‘rinadi.','Появится после первого визита.','Shown after your first visit.'],days:['kun qoldi','дн. осталось','days left'],late:['Vaqti keldi','Пора менять','It is due now'],
otype:['Moy turi','Тип масла','Oil type'],master:['Usta','Мастер','Mechanic'],hist:['Tashriflar tarixi','История визитов','Visit history'],
oil:['Moy almashtirish','Замена масла','Oil change'],filter:['Filtr almashtirish','Замена фильтра','Filter change'],
s1:['Nima kerak?','Что нужно?','What do you need?'],s2:['Qachon kelasiz?','Когда приедете?','When will you come?'],s3:['Ma’lumotlaringiz','Ваши данные','Your details'],
next_:['Davom etish','Далее','Continue'],back:['Orqaga','Назад','Back'],busy:['Qizil — band','Красное — занято','Red means booked'],
car:['Mashina rusumi','Модель машины','Car model'],plate:['Davlat raqami','Гос. номер','Plate number'],other:['Boshqa raqam','Другой номер','Other plate'],phone:['Telefon raqamingiz','Ваш телефон','Your phone'],
badplate:['Raqamni tekshiring. Masalan: A 123 BC','Проверьте номер. Например: A 123 BC','Check the plate. Example: A 123 BC'],need:['Ma’lumotlarni to‘ldiring.','Заполните данные.','Fill in your details.'],
send:['Tasdiqlash','Подтвердить','Confirm'],ok:['Navbat olindi','Вы записаны','Booked'],wait:['Kuting…','Подождите…','Please wait…'],err:['Aloqa yo‘q. Qayta urinib ko‘ring.','Нет связи. Попробуйте ещё раз.','No connection. Try again.'],
mine:['Sizning navbatingiz','Ваша запись','Your booking'],cancel:['Bekor qilish','Отменить','Cancel'],again:['Yana bosing: bekor qilinadi','Нажмите ещё раз для отмены','Tap again to cancel'],call:['Qo‘ng‘iroq qilish','Позвонить','Call'],
pin:['Manzilni Telegramga yuborish','Прислать адрес в Telegram','Send the pin to my chat'],sent:['Yuborildi. Bot chatini oching.','Отправлено. Откройте чат бота.','Sent. Open the bot chat.'],
ya:['Yandex xaritada yo‘l','Маршрут в Яндекс Картах','Route in Yandex Maps'],gm:['Google xaritada yo‘l','Маршрут в Google Картах','Route in Google Maps']};
const tg = window.Telegram && Telegram.WebApp; if (tg) { tg.ready(); tg.expand(); }
const get = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
const set = (k,v) => { try { localStorage.setItem(k,v); } catch (e) {} };
let L = +get('lang') || 0, tab = 'home', step = 1, ready = !API;
let data = {config:DEFAULT, taken:[], mine:[], history:[]};
const $ = id => document.getElementById(id), t = k => T[k][L];
const el = (tag,text,cls,fn) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; if (fn) e.onclick = fn; return e; };
const add = (...a) => $('page').append(...a), say = s => { $('msg').textContent = s; if (s) $('msg').scrollIntoView({block:'nearest'}); };
const pad = n => String(n).padStart(2,'0'), iso = d => d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const sel = {services:[], date:iso(new Date(Date.now()+864e5)), time:''};
function link(text, href, cls){
  const a = el('a',text,'btn '+(cls||'')); a.href = href;
  if (href.startsWith('http')) { a.target = '_blank'; a.onclick = e => { if (tg && tg.initData) { e.preventDefault(); tg.openLink(href); } }; }
  return a;
}
function pick(items, on, fn, cls){
  const g = el('div',null,cls||'grid');
  items.forEach(([v,n]) => { const b = el('button',n,'',() => { fn(v); draw(); }); b.setAttribute('aria-pressed',on(v)); g.append(b); });
  return g;
}
function field(id){ const l = el('label',t(id)), i = el('input'); i.id = id; i.value = get(id); i.maxLength = 40; if (id==='phone') i.type = 'tel'; i.oninput = () => set(id,i.value); l.append(i); return l; }
let outdated = false, adm = {};
async function call(body, raw){
  let r, j;
  try { r = await fetch(API,{method:'POST',body:JSON.stringify({...body,initData:tg?tg.initData:''})}); } catch (e) { throw new Error(t('err')); }
  try { j = await r.json(); } catch (e) { throw new Error(t('access')); }
  if (j.error) throw new Error(j.error === 'Ilovani botdan qayta oching.' ? t('auth') : j.error);
  if (raw) return j;
  outdated = !j.history;
  return {config:{...DEFAULT,...j.config}, taken:j.taken||[], mine:j.mine||[], history:j.history||[], promo:j.promo||'', promoOn:j.promoOn!==false, code:j.code||'', cash:j.cash||0, admin:!!j.admin};
}
const REGIONS = ['85','01','10','20','25','30','40','50','60','70','75','80','90','95'];
function plateValue(){
  const v = get('pno').toUpperCase().replace(/[^A-Z0-9]/g,'');
  if (get('pother')) return v.length >= 4 ? v : '';
  return /^([A-Z]\d{3}[A-Z]{2}|\d{3}[A-Z]{3})$/.test(v) ? get('preg')+' '+v : '';
}
function plate(){
  const wrap = el('div'), row = el('div',null,'plate'), s = el('select'), i = el('input');
  if (!get('preg')) set('preg','85');
  REGIONS.forEach(r => s.append(el('option',r))); s.value = get('preg'); s.onchange = () => set('preg',s.value); s.hidden = !!get('pother');
  if (get('pother')) row.style.display = 'block';
  i.id = 'pno'; i.value = get('pno'); i.maxLength = 12; i.placeholder = 'A 123 BC'; i.autocapitalize = 'characters'; i.oninput = () => set('pno',i.value);
  const o = el('button',t('other'),'',() => { set('pother', get('pother') ? '' : '1'); draw(); }); o.setAttribute('aria-pressed',!!get('pother')); o.style.marginTop = '8px';
  row.append(s,i); wrap.append(el('label',t('plate')), row, o); return wrap;
}
function model(){
  const l = field('car'), d = el('datalist'); d.id = 'models';
  ['Cobalt','Gentra','Nexia','Spark','Damas','Lacetti','Matiz','Onix','Tracker'].forEach(m => d.append(el('option',m)));
  l.lastChild.setAttribute('list','models'); l.append(d); return l;
}
const fail = e => say(e.message);

const card = (...a) => { const d = el('div',null,'card'); d.append(...a); return d; };
const icon = k => { const P = {home:'M3 11l9-8 9 8v10h-6v-6H9v6H3z',book:'M4 5h16v16H4zM4 10h16M8 2v5M16 2v5',me:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-10 15-10 16 0',loc:'M12 22s-8-8-8-13a8 8 0 1116 0c0 5-8 13-8 13zM12 11a2 2 0 100-4 2 2 0 000 4z',call:'M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c-9 3-19-7-16-16z'};
  const s = document.createElementNS('http://www.w3.org/2000/svg','svg'), p = document.createElementNS(s.namespaceURI,'path');
  for (const [a,v] of Object.entries({viewBox:'0 0 24 24',width:30,height:30,fill:'none',stroke:'currentColor','stroke-width':2,'stroke-linejoin':'round','aria-hidden':'true'})) s.setAttribute(a,v);
  p.setAttribute('d',P[k]); s.append(p); return s; };
const lastOil = () => data.history.find(h => h.oil);
function oilCard(){
  const h = lastOil(); let d;
  if (!h) d = card(el('p',t('next'),'dim'), el('p',t('nodata'),'big'));
  else {
    const total = data.config.oilReminderDays, due = new Date(h.date+'T12:00'); due.setDate(due.getDate()+total);
    const left = Math.ceil((due-Date.now())/864e5), bar = el('div',null,'bar'), fill = el('i');
    fill.style.width = Math.max(0,Math.min(100,(total-left)/total*100))+'%'; bar.append(fill);
    const count = el('p'); if (left > 0) count.append(el('span',String(left),'num'), ' '+t('days')); else count.append(el('span',t('late'),'big'));
    d = card(el('p',t('next'),'dim'), count, bar, el('p',iso(due)+(h.oilType ? ' · '+h.oilType : '')));
  }
  d.classList.add('hero'); return d;
}
function qrBox(code){
  const box = el('div',null,'qr');
  if (window.QRCode) new QRCode(box, {text:'BU:'+code, width:200, height:200, correctLevel:QRCode.CorrectLevel.M});
  return box;
}
async function findCustomer(value){
  const code = String(value).trim().replace(/^BU:/,'');
  if (!/^\d{3,8}$/.test(code)) return say(t('need'));
  say(t('wait'));
  try {
    const c = (await call({action:'find',code}, true)).customer;
    adm = {...c, services:['oil'], date:iso(new Date()), oil:'', km:'', cashback:'', mechanic:get('mechanic') || data.config.mechanic, requestId:Date.now()+'-'+Math.random().toString(36).slice(2,8)};
    open('admin');
  } catch (e) { fail(e); }
}
function scan(){
  tg.showScanQrPopup({text:t('scan')}, v => { if (!/^BU:\d+$/.test(v)) return false; findCustomer(v); return true; });
}
function admInput(key, label, type, list){
  const l = el('label',t(label)), i = el('input'); i.id = 'a_'+key; i.type = type || 'text'; i.value = adm[key]||''; i.maxLength = 40; i.oninput = () => adm[key] = i.value; l.append(i);
  if (list) { const d = el('datalist'); d.id = 'dl_'+key; list.forEach(v => d.append(el('option',v))); i.setAttribute('list',d.id); l.append(d); }
  return l;
}
function signPad(){
  const c = el('canvas',null,'sign'), x = c.getContext('2d'); c.width = 300; c.height = 120;
  let down = false;
  const reset = () => { x.fillStyle = '#fff'; x.fillRect(0,0,300,120); x.lineWidth = 3; x.lineCap = 'round'; x.strokeStyle = '#064f6e'; adm.signed = false; };
  const at = e => { const r = c.getBoundingClientRect(); return [(e.clientX-r.left)*300/r.width, (e.clientY-r.top)*120/r.height]; };
  c.onpointerdown = e => { e.preventDefault(); down = true; try { c.setPointerCapture(e.pointerId); } catch (er) {} x.beginPath(); x.moveTo(...at(e)); };
  c.onpointermove = e => { if (!down) return; x.lineTo(...at(e)); x.stroke(); adm.signed = true; };
  c.onpointerup = c.onpointercancel = () => down = false;
  reset(); return {canvas:c, reset};
}
function signImg(src){ const i = el('img',null,'sign'); i.alt = t('sign'); i.src = src; return i; }
function cashCard(){
  return card(el('p',t('cash'),'dim'), el('p',Number(data.cash).toLocaleString('ru-RU')+' so‘m','big'), el('p',t('qr'),'dim'), qrBox(data.code), el('p',data.code,'big'));
}
function upcoming(){
  data.mine.forEach(b => {
    let armed = false;
    const x = el('button',t('cancel'),'',async () => {
      if (!armed) { armed = true; x.textContent = t('again'); return; }
      x.disabled = true;
      try {
        if (API) data = await call({action:'cancel',id:b.id});
        else { data.mine = data.mine.filter(m => m!==b); data.taken = data.taken.filter(s => s!==b.date+'|'+b.time); }
        say(''); draw();
      } catch (e) { x.disabled = false; fail(e); }
    });
    add(card(el('p',t('mine'),'dim'), el('p',b.date+', '+b.time,'big'), el('p',b.services), x));
  });
}
const PAGES = {
  home(){
    add(el('p',t('hello'))); add(oilCard());
    const b = el('button',t('cta'),'main cta',() => open('book')); b.prepend(icon('book')); add(b);
    if (data.admin) add(el('p'), el('button',t('admin'),'main',() => open('admin')));
    upcoming();
    if (data.code) add(cashCard());
    const g = el('div',null,'tiles');
    ['me','loc'].forEach(k => { const x = el('button',t(k),'',() => open(k)); x.prepend(icon(k)); g.append(x); });
    add(g);
    if (data.promo) { const o = card(el('p',t('deal'),'dim'), el('p',data.promo)); o.classList.add('offer'); add(o); }
    add(el('p'), callBtn());
  },
  book(){
    const c = data.config, now = new Date(), dots = el('div',null,'dots');
    [1,2,3].forEach(n => dots.append(el('i',null,n<=step?'on':'')));
    add(dots, el('h2',t('s'+step)));
    const next = ok => { const b = el('button',t('next_'),'main',() => { step++; say(''); draw(); scrollTo(0,0); }); b.disabled = !ok; add(el('p'),b); };
    if (step === 1) {
      add(pick(['oil','filter'].map(k => [k, t(k)+(c.prices[k] ? ' · '+c.prices[k].toLocaleString('ru-RU')+' so‘m' : '')]), v => sel.services.includes(v), v => sel.services = sel.services.includes(v) ? sel.services.filter(x => x!==v) : [...sel.services,v], 'col'));
      next(sel.services.length);
    } else if (step === 2) {
      add(pick([...Array(6)].map((_,i) => { const d = new Date(Date.now()+i*864e5); return [iso(d), pad(d.getDate())+'.'+pad(d.getMonth()+1)]; }), v => v===sel.date, v => { sel.date = v; sel.time = ''; }));
      const times = el('div',null,'grid');
      c.hours.forEach(n => {
        const v = n+':00', taken = data.taken.includes(sel.date+'|'+v), past = sel.date <= iso(now) && n <= now.getHours();
        if ((taken || past) && sel.time === v) sel.time = '';
        const x = el('button',v,taken?'busy':'',() => { sel.time = v; draw(); }); x.disabled = taken || past; x.setAttribute('aria-pressed',sel.time===v); times.append(x);
      });
      add(el('p',t('busy'),'dim'), times); next(sel.time);
    } else {
      const b = el('button',t('send'),'main',() => submit(b)); b.id = 'send';
      add(card(model(), plate(), field('phone')), el('p'), b);
    }
    if (step > 1) add(el('p'), el('button',t('back'),'',() => { step--; say(''); draw(); }));
  },
  me(){
    const u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user, h = lastOil();
    add(card(el('p',(u && u.first_name) || t('me'),'big'), el('p',[get('car'),plateValue()].filter(Boolean).join(' · ')), el('p',get('phone'))));
    if (data.code) add(cashCard());
    add(oilCard());
    if (h) add(card(el('p',t('last'),'dim'), el('p',h.date,'big'), el('p',t('otype')+': '+(h.oilType||'—')), el('p',t('master')+': '+h.mechanic), ...(h.km ? [el('p',t('km')+': '+h.km)] : []), ...(String(h.sign).startsWith('data:image/png;base64,') ? [signImg(h.sign)] : []), callBtn()));
    else add(card(el('p',t('master'),'dim'), el('p',data.config.mechanic,'big'), callBtn()));
    upcoming();
    if (data.history.length) add(card(el('p',t('hist'),'dim'), ...data.history.map(x => el('p',x.date+' · '+x.services+' · '+x.plate))));
    if (API && ready) add(el('p'), el('button',t('news')+': '+t(data.promoOn?'on':'off'),'',async () => { try { data = await call({action:'promo',on:!data.promoOn}); draw(); } catch (e) { fail(e); } }));
    if (u) add(el('p','ID: '+u.id,'dim'));
  },
  loc(){
    const [a,o] = SHOP, f = el('iframe'); f.title = t('loc');
    f.src = `https://www.openstreetmap.org/export/embed.html?bbox=${o-.008},${a-.005},${o+.008},${a+.005}&layer=mapnik&marker=${a},${o}`;
    const photo = el('img',null,'photo'); photo.alt = 'Bobur Usta'; photo.src = 'shop.jpg'; photo.onerror = () => photo.remove();
    add(photo, f, el('p'));
    if (API) add(el('button',t('pin'),'main',async () => { say(t('wait')); try { data = await call({action:'pin'}); say(t('sent')); } catch (e) { fail(e); } }));
    add(link(t('ya'),`https://yandex.com/maps/?rtext=~${a},${o}&rtt=auto`), link(t('gm'),`https://www.google.com/maps/dir/?api=1&destination=${a},${o}`), callBtn());
  }
};
async function submit(btn){
  const q = {action:'book', ...sel, car:get('car').trim(), plate:plateValue(), phone:get('phone').trim()};
  if (!q.car || !q.phone) return say(t('need'));
  if (!q.plate) return say(t('badplate'));
  btn.disabled = true; say(t('wait'));
  try {
    if (API) data = await call(q);
    else { data.mine.push({id:String(Date.now()), date:q.date, time:q.time, services:q.services.map(s => T[s][0]).join(', ')}); data.taken.push(q.date+'|'+q.time); }
    sel.services = []; sel.time = ''; step = 1; open('home'); say('✅ '+t('ok')+': '+q.date+' '+q.time);
  } catch (e) { btn.disabled = false; fail(e); }
}
const callBtn = () => el('button',t('call'),'',() => open('call'));
PAGES.call = () => {
  const n = data.config.phone, tel = link(t('call'),'tel:'+n.replace(/\s/g,''));
  add(card(el('p',t('num'),'dim'), el('p',n,'big')));
  if (API) add(el('p'), el('button',t('contact'),'main',async () => { say(t('wait')); try { data = await call({action:'contact'}); draw(); say(t('sent')); } catch (e) { fail(e); } }));
  add(el('p'), el('button',t('copy'),'',async () => { try { await navigator.clipboard.writeText(n); say(t('copied')); } catch (e) { say(n); } }), tel);
};
PAGES.admin = () => {
  if (!data.admin) return;
  if (tg && tg.disableVerticalSwipes) tg.disableVerticalSwipes();
  add(el('h2',t('admin')));
  if (tg && tg.showScanQrPopup && tg.isVersionAtLeast && tg.isVersionAtLeast('6.4')) add(el('button',t('scan'),'main cta',scan));
  const i = el('input'); i.id = 'codein'; i.inputMode = 'numeric';
  const l = el('label',t('typecode')); l.append(i); add(l, el('p'), el('button',t('find'),'',() => findCustomer(i.value)));
  if (!adm.code) return;
  const pad = signPad();
  const save = el('button',t('save'),'main cta', async () => {
    if (!adm.services.length || !adm.car || !adm.plate || !adm.mechanic || (adm.services.includes('oil') && !adm.oil) || !adm.signed) return say(t('fill'));
    save.disabled = true; say(t('wait'));
    try {
      set('mechanic', adm.mechanic);
      data = await call({action:'visit', ...adm, signature:pad.canvas.toDataURL('image/png')});
      adm = {}; draw(); say('✅ '+t('saved')); scrollTo(0,0);
    } catch (e) { save.disabled = false; fail(e); }
  });
  save.id = 'save';
  add(card(el('p',adm.name,'big'), el('p',[adm.phone, t('cash')+': '+adm.cash].filter(Boolean).join(' · '))),
    pick(['oil','filter'].map(k => [k,t(k)]), v => adm.services.includes(v), v => adm.services = adm.services.includes(v) ? adm.services.filter(y => y!==v) : [...adm.services,v], 'col'),
    card(admInput('date','date','date'), admInput('oil','oilname','text',data.config.oilTypes||[]), admInput('km','km','number'), admInput('car','car'), admInput('plate','plate'), admInput('mechanic','master'), admInput('cashback','bonus','number'),
      el('label',t('sign')), pad.canvas, el('button',t('clear'),'',pad.reset)), el('p'), save);
};
function open(x){ tab = x; say(''); draw(); scrollTo(0,0); }
function draw(){
  document.documentElement.lang = ['uz','ru','en'][L];
  $('lang').replaceChildren(...['O‘z','Ру','En'].map((n,i) => { const b = el('button',n,'',() => { L = i; set('lang',i); say(''); draw(); }); b.setAttribute('aria-pressed',i===L); return b; }));
  $('nav').replaceChildren(...['home','book','me','loc'].map(k => { const b = el('button',t(k),'',() => open(k)); b.prepend(icon(k)); b.setAttribute('aria-pressed',k===tab); return b; }));
  $('page').replaceChildren(); if (!API) add(el('p',t('demo'),'dim'));
  if (outdated) add(card(el('p',t('old'))));
  PAGES[tab]();
}
draw();
if (API) call({action:'state'}).then(j => { data = j; ready = true; draw(); }).catch(fail);
