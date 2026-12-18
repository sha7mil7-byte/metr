{
const $ = s => document.querySelector(s), app = $('#app'), view = $('#view'), sheet = $('#sheet');
const rub = n => n.toLocaleString('ru-RU') + ' ₽', find = id => ITEMS.find(i => i.id === id);
const P = {
  home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', catalog: '<path d="M12 7a2 2 0 1 1 2-2M12 7v2L3 16v2h18v-2l-9-7"/>', fitting: '<path d="M5 21V4h14v17M3 21h18M12 4v17M9 12v2M15 12v2"/>',
  fav: '<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>', store: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  back: '<path d="M15 5l-7 7 7 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', truck: '<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>', down: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', share: '<path d="M12 15V3M8 7l4-4 4 4M6 11H5v10h14V11h-1"/>', plus: '<path d="M12 5v14M5 12h14"/>', go: '<path d="M9 5l7 7-7 7"/>', bell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l2 1H4zM10 21h4"/>'
};
const ic = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;

/* состояние хранится в телефоне клиента */
const S = { fav: ['doucals'], bag: [], cat: 'all', q: '', set: 0, wear: 'L', foot: '43', mode: 'shop', day: 1, time: '18:00', h: 180, w: 82, color: 0, size: {} };
try { Object.assign(S, JSON.parse(localStorage.getItem('metr') || '{}')); } catch {}
const save = () => { try { localStorage.setItem('metr', JSON.stringify(S)); } catch {} };

const photo = (i, n = 0) => `img-${i.colors ? i.colors[S.color][2] : i.img[n]}.jpg`;
const price = i => `<p class="price">${rub(i.price)}${i.old ? `<s>${rub(i.old)}</s>` : ''}</p>`;
const heart = i => `<button class="ico" data-a="fav" data-v="${i.id}" aria-pressed="${S.fav.includes(i.id)}" aria-label="В избранное: ${i.name}">${ic('fav')}</button>`;
const card = i => `<div class="card">${heart(i)}<a href="#p-${i.id}" style="text-decoration:none"><div class="ph"><img src="${photo(i)}" alt="" loading="lazy" style="object-position:${i.pos}">${i.isNew ? '<span class="new">Новинка</span>' : ''}</div>${i.brand ? `<p class="brand" style="margin-top:10px">${i.brand}</p>` : ''}<h3${i.brand ? ' style="margin-top:0"' : ''}>${i.name}</h3>${price(i)}</a></div>`;
const days = [...Array(7)].map((_, n) => { const d = new Date(); d.setDate(d.getDate() + n); return d; });
const sizeFor = () => { const n = S.w < 66 ? 0 : S.w < 76 ? 1 : S.w < 87 ? 2 : S.w < 99 ? 3 : 4; return WEAR[Math.min(4, n + (S.h > 190 && n < 3 ? 1 : 0))]; };
const film = (n, label) => `<video src="media-${n}.mp4" poster="media-${n}.jpg" muted loop playsinline preload="metadata" aria-label="${label}"${matchMedia('(prefers-reduced-motion:reduce)').matches ? '' : ' autoplay'}></video>`;
const note = '<p class="fine">Макет. Цены, размеры и наличие — пример. Часть иллюстраций и видео созданы нейросетью.</p>';

const pages = {
  home: () => `<section class="hero"><img src="img-hero.jpg" alt="Мужчина в бордовой рубашке у входа в магазин МЭТР">
      <div class="top"><button class="ico" data-a="install" aria-label="Поставить приложение на экран">${ic('down')}</button></div>
      <div class="txt"><h1>Одеваем мужчин тридцать лет</h1><div class="two"><a class="btn" href="#catalog">В каталог</a><a class="btn ghost" href="#fitting">Примерочная</a></div></div></section>
    <div class="row stories">${CATS.slice(1).map(c => `<a href="#catalog" data-a="cat" data-v="${c[0]}"><img src="img-${c[2]}.jpg" alt="" style="object-position:${c[0] === 'shoes' ? '50% 40%' : c[0] === 'pants' ? '50% 70%' : '50% 45%'}">${c[1]}</a>`).join('')}</div>
    <section class="sec"><div class="head"><h2>Новинки</h2><a href="#catalog" data-a="cat" data-v="all">Все вещи</a></div><div class="row">${[...ITEMS].sort((a, b) => (b.isNew || 0) - (a.isNew || 0)).slice(0, 7).map(card).join('')}</div></section>
    <a class="winter" href="#catalog" data-a="cat" data-v="jackets"><img src="img-winter.jpg" alt="Шерстяное пальто и бордовый шарф на деревянных плечиках" loading="lazy"><span><b>Зима начинается с&nbsp;пальто</b>Куртки, пальто и жилеты</span></a>
    <section class="sec"><div class="head"><h2>Соберём образ за вас</h2></div><div class="pad"><div class="flat"><img src="img-flatlay.jpg" alt="Рубашка, брюки, ремень и лоферы на зелёной коже" loading="lazy"></div></div><div class="row" style="margin-top:14px">${SETS.map((x, n) => `<button class="chip" data-a="set" data-v="${n}" aria-pressed="${S.set === n}">${x[0]}</button>`).join('')}</div><div id="set" class="pad"></div></section>
    <section class="sec"><div class="head"><h2>Нажмите на вещь</h2></div><div class="look"><img src="img-polo.jpg" alt="Мужчина в красном поло, тёмных брюках и синих лоферах выходит из магазина">
      ${PINS.map(p => `<button class="pin" style="left:${p[1]}%;top:${p[2]}%" data-a="pin" data-v="${p[0]}" aria-label="${find(p[0]).name}"></button>`).join('')}<a class="tag" id="tag"></a></div></section>
    <section class="sec"><div class="head"><h2>775 тысяч лайков одному рилсу</h2></div><div class="row reels">${REELS.map(r => `<a href="https://www.instagram.com/metr_men/reel/${r[2]}/" target="_blank" rel="noopener" aria-label="Рилс, ${r[1]} лайков"><img src="img-${r[0]}.jpg" alt="" loading="lazy"><span>${ic('fav')}${r[1]}</span></a>`).join('')}</div></section>
    <section class="film">${film('neon', 'В магазине загорается неон и включается свет')}<h2>Каждый день в десять утра включаем свет</h2></section>
    <section class="store" style="margin-top:0"><img src="img-facade.jpg" alt="Фасад магазина МЭТР boutique" loading="lazy"><div class="in"><h2 style="font-size:30px">Приходите примерить</h2><p>${SHOP.addr}<br>${SHOP.hours}, без выходных</p><a class="btn" href="#fitting">Записаться на примерку</a>${note}</div></section>`,

  catalog: () => `<header class="bar"><h1>Каталог</h1><label class="find">${ic('search')}<input id="q" type="search" placeholder="Куртка, bugatti, лоферы" aria-label="Поиск по каталогу" autocomplete="off"></label>
      <div class="row">${CATS.map(c => `<button class="chip" data-a="cat" data-v="${c[0]}" aria-pressed="${S.cat === c[0]}">${c[1]}</button>`).join('')}</div></header><div id="list"></div>`,

  fitting: () => {
    if (!S.bag.length) return `<header class="bar"><h1>Примерочная</h1></header><div class="empty"><div class="room">${film('room', 'Примерочная: бархатная штора, пиджак и туфли ждут гостя')}</div><h2>Выберите вещи, мы приготовим</h2><p>Добавьте то, что хотите примерить. К&nbsp;вашему приходу всё будет ждать в нужном размере.</p><a class="btn" href="#catalog" style="width:100%">Выбрать вещи</a></div>`;
    const sum = S.bag.reduce((n, b) => n + find(b.id).price, 0);
    return `<header class="bar"><h1>Примерочная</h1></header><div class="pad">${S.bag.map((b, n) => { const i = find(b.id); return `<div class="line"><img src="img-${i.colors ? i.colors[b.c][2] : i.img[0]}.jpg" alt="" style="object-position:${i.pos}"><div><h3>${i.brand ? i.brand + ', ' + i.name.toLowerCase() : i.name}</h3><p class="fine">Размер ${b.s}${i.colors ? ', ' + i.colors[b.c][0].toLowerCase() : ''}</p><p class="price">${rub(i.price)}</p></div><button data-a="del" data-v="${n}" aria-label="Убрать: ${i.name}">${ic('x')}</button></div>`; }).join('')}
      <div class="block"><h2>Как удобнее</h2><div class="seg"><button data-a="mode" data-v="shop" aria-pressed="${S.mode === 'shop'}">В магазине</button><button data-a="mode" data-v="ship" aria-pressed="${S.mode === 'ship'}">Доставка</button></div></div></div>
      ${S.mode === 'shop' ? `<div class="block"><h2 class="pad">Когда придёте</h2><div class="row">${days.map((d, n) => `<button class="chip day" data-a="day" data-v="${n}" aria-pressed="${S.day === n}"><b>${d.getDate()}</b>${n ? d.toLocaleDateString('ru-RU', { weekday: 'short' }) : 'сегодня'}</button>`).join('')}</div><div class="row">${['11:00', '13:00', '15:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'].filter(t => S.day || +t.slice(0, 2) > new Date().getHours()).map(t => `<button class="chip" data-a="time" data-v="${t}" aria-pressed="${S.time === t}">${t}</button>`).join('')}</div></div>`
        : `<div class="block pad"><p>Продавец уточнит адрес и назовёт стоимость доставки.</p></div>`}
      <div class="block pad"><div class="price" style="display:flex;justify-content:space-between;font-size:22px"><span>Всего</span><span>${rub(sum)}</span></div><button class="btn" data-a="send">Отправить заявку</button><p class="fine">Платить сейчас не нужно. ${S.mode === 'shop' ? 'Купите только то, что подойдёт.' : ''}</p></div>`;
  },

  favorites: () => { const f = ITEMS.filter(i => S.fav.includes(i.id)); return `<header class="bar"><h1>Избранное</h1></header>${f.length ? `<div class="grid">${f.map(card).join('')}</div>` : `<div class="empty"><img src="img-rail.jpg" alt="Вещи на вешалках"><h2>Здесь будут вещи, которые понравились</h2><p>Нажмите на сердце у любой вещи, и она сохранится в телефоне.</p><a class="btn" href="#catalog" style="width:100%">В каталог</a></div>`}`; },

  store: () => `<div class="gal"><div class="row"><img src="img-facade.jpg" alt="Фасад МЭТР boutique"></div></div><div class="prod"><h1>МЭТР на Ирчи Казака</h1>
    <div class="facts" style="border:0;padding:0"><div>${ic('store')}<span>${SHOP.addr}</span></div><div>${ic('clock')}<span>${SHOP.hours}, без выходных</span></div><div>${ic('truck')}<span>Есть доставка</span></div></div>
    <a class="btn" href="${SHOP.map}" target="_blank" rel="noopener">Открыть в 2ГИС</a><a class="btn ghost" href="tel:${SHOP.tel.replace(/[^+\d]/g, '')}">${SHOP.tel}</a>
    <button class="btn ghost" data-a="install">${ic('down')}Поставить приложение на экран</button>
    <img src="img-reel4.jpg" alt="Зелёная стена магазина с неоновой вывеской МЭТР" style="border-radius:20px;aspect-ratio:1;object-fit:cover;object-position:50% 12%;width:100%">
    ${note}</div>`,

  product: id => {
    const i = find(id), shoe = i.cat === 'shoes', sizes = shoe ? FEET : WEAR, n = i.colors ? 1 : i.img.length, sel = S.size[id];
    return `<div class="gal"><div class="top"><button class="ico" data-a="back" aria-label="Назад">${ic('back')}</button>${heart(i)}</div><div class="row" id="gal">${[...Array(n)].map((_, k) => `<img id="ph${k}" src="${photo(i, k)}" alt="${i.name}" style="object-position:${i.pos}">`).join('')}</div>${n > 1 ? `<span class="count" id="cnt">1 из ${n}</span>` : ''}</div>
    <div class="prod"><div>${i.brand ? `<p class="brand" style="color:var(--brass);font-weight:600">${i.brand}</p>` : ''}<h1>${i.name}</h1>${price(i)}</div>
      ${i.colors ? `<div><p class="lab"><span>Цвет: <span id="cname">${i.colors[S.color][0].toLowerCase()}</span></span></p><div class="dots">${i.colors.map((c, k) => `<button style="--c:${c[1]}" data-a="color" data-v="${k}" aria-pressed="${S.color === k}" aria-label="${c[0]}"></button>`).join('')}</div></div>` : ''}
      <div><div class="lab"><span>Размер</span>${shoe ? '' : '<button data-a="sizer">Подобрать мой</button>'}</div><div class="wrap">${sizes.map(s => `<button class="chip${i.out.includes(s) ? ' no' : ''}" data-a="size" data-v="${s}" aria-pressed="${sel === s}"${i.out.includes(s) ? ` aria-label="${s}, нет в наличии"` : ''}>${s}</button>`).join('')}</div></div>
      <div class="facts"><div>${ic('fitting')}<span>Отложим к вашему приходу, примерите на месте</span></div><div>${ic('truck')}<span>Есть доставка</span></div><div>${ic('store')}<span>Ирчи Казака, 40, до 23:00</span></div></div>${note}</div>
      <section class="sec" style="margin-top:0"><div class="head"><h2>К этому подойдёт</h2></div><div class="row">${ITEMS.filter(x => x.cat !== i.cat).slice(0, 5).map(card).join('')}</div></section>`;
  }
};

const tabs = [['home', 'Главная', 'home'], ['catalog', 'Каталог', 'catalog'], ['fitting', 'Примерка', 'fitting'], ['favorites', 'Избранное', 'fav'], ['store', 'Магазин', 'store']];
let route = '', came = false;
const drawTabs = () => {
  const p = route.startsWith('p-');
  $('#tabs').innerHTML = tabs.map(t => `<a href="#${t[0]}"${t[0] === route ? ' aria-current="page"' : ''}>${ic(t[2])}${t[1]}${t[0] === 'fitting' && S.bag.length ? `<b>${S.bag.length}</b>` : ''}</a>`).join('');
  $('#tabs').style.display = p ? 'none' : '';
  app.querySelector('.buy')?.remove();
  if (p) view.insertAdjacentHTML('afterend', `<div class="buy"><button class="btn" style="width:100%" data-a="add">В примерочную</button></div>`);
};
const drawList = () => {
  const q = S.q.trim().toLowerCase(), l = ITEMS.filter(i => (S.cat === 'all' || i.cat === S.cat) && `${i.name} ${i.brand || ''}`.toLowerCase().includes(q));
  $('#list').innerHTML = l.length ? `<div class="grid">${l.map(card).join('')}</div><div class="pad">${note}</div>` : `<div class="empty" style="padding-top:50px"><h2>Такого пока нет</h2><p>Попробуйте другое слово или посмотрите весь каталог.</p><button class="btn" data-a="reset" style="width:100%">Показать всё</button></div>`;
};
const drawSet = () => { const l = SETS[S.set][1].map(find); $('#set').innerHTML = `${l.map(i => `<a class="mini" href="#p-${i.id}"><img src="${photo(i)}" alt="" style="object-position:${i.pos}"><span>${i.brand ? i.brand + ', ' : ''}${i.brand ? i.name.toLowerCase() : i.name}</span><b>${rub(i.price)}</b></a>`).join('')}<button class="btn" style="width:100%;margin-top:14px" data-a="takeset">Примерить образ, ${rub(l.reduce((n, i) => n + i.price, 0))}</button>`; };
const chips = (a, list, on) => `<div class="wrap">${list.map(s => `<button class="chip" data-a="${a}" data-v="${s}" aria-pressed="${s === on}">${s}</button>`).join('')}</div>`;
const pin = id => { const i = find(id); $('#tag').href = '#p-' + id; $('#tag').innerHTML = `<span>${i.name}<br><b>${rub(i.price)}</b></span>${ic('go').replace('<svg', '<svg width="22"')}`; };
const draw = keep => {
  const y = view.scrollTop, r = location.hash.slice(1), id = r.slice(2);
  route = r.startsWith('p-') && find(id) ? r : pages[r] && r !== 'product' ? r : 'home';
  view.innerHTML = route.startsWith('p-') ? pages.product(id) : pages[route]();
  if (route === 'home') { pin('polo'); drawSet(); }
  view.querySelectorAll('video[autoplay]').forEach(v => { v.muted = true; v.play().catch(() => {}); });
  if (route === 'catalog') { $('#q').value = S.q; $('#q').oninput = e => { S.q = e.target.value; save(); drawList(); }; drawList(); }
  const g = $('#gal'), c = $('#cnt'); if (c) g.onscroll = () => c.textContent = `${Math.round(g.scrollLeft / g.clientWidth) + 1} из ${g.children.length}`;
  drawTabs(); view.scrollTop = keep ? y : 0;
  view.querySelectorAll('.row').forEach(r => { const on = r.querySelector('.chip[aria-pressed=true]'); if (on) r.scrollLeft = on.offsetLeft - r.clientWidth / 2 + on.offsetWidth / 2; });
};

let tT, pT, last;
const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => e.classList.remove('on'), 2400); };
const push = t => { const e = $('#push'); e.innerHTML = `<img src="icons-192.png" alt=""><div><b>МЭТР</b><br>${t}<br><small>Пример уведомления</small></div>`; e.classList.add('on'); clearTimeout(pT); pT = setTimeout(() => e.classList.remove('on'), 5500); };
const open = h => { if (!app.classList.contains('open')) last = document.activeElement; sheet.innerHTML = h + `<button class="ico" data-a="close" aria-label="Закрыть" style="position:absolute;top:16px;right:14px">${ic('x')}</button>`; app.classList.add('open'); sheet.scrollTop = 0; sheet.focus({ preventScroll: true }); };
const close = () => { app.classList.remove('open'); last?.focus?.({ preventScroll: true }); };

let prompt0; addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt0 = e; });
const message = () => `Здравствуйте! ${S.mode === 'shop' ? 'Хочу примерить' : 'Хочу заказать с доставкой'}:\n${S.bag.map(b => { const i = find(b.id); return `• ${i.brand ? i.brand + ', ' : ''}${i.name.toLowerCase()}, размер ${b.s}${i.colors ? ', ' + i.colors[b.c][0].toLowerCase() : ''}`; }).join('\n')}${S.mode === 'shop' ? `\nПриду: ${days[S.day].toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' })}, ${S.time}.` : ''}`;
const go = h => { if (location.hash === '#' + h) draw(); else location.hash = h; };

const act = {
  fav: v => { const on = S.fav.includes(v); S.fav = on ? S.fav.filter(x => x !== v) : [...S.fav, v]; document.querySelectorAll(`[data-a=fav][data-v="${v}"]`).forEach(b => b.setAttribute('aria-pressed', !on)); if (route === 'favorites') draw(true); toast(on ? 'Убрали из избранного' : 'Сохранили в избранное'); },
  cat: v => { S.cat = v; S.q = ''; if (route === 'catalog') { const x = view.querySelector('.bar .row').scrollLeft; draw(); view.querySelector('.bar .row').scrollLeft = x; } },
  reset: () => { S.cat = 'all'; S.q = ''; draw(); },
  pin: v => pin(v),
  set: v => { S.set = +v; pick('set', v); drawSet(); },
  takeset: () => open(`<h2>Ваши размеры</h2><p>Одежда</p>${chips('wear', WEAR, S.wear)}<p>Обувь</p>${chips('foot', FEET, S.foot)}<button class="btn" data-a="addset">Отнести в примерочную</button>`),
  wear: v => { S.wear = v; pick('wear', v); }, foot: v => { S.foot = v; pick('foot', v); },
  addset: () => { SETS[S.set][1].forEach(id => { const s = find(id).cat === 'shoes' ? S.foot : S.wear; if (!S.bag.some(b => b.id === id && b.s === s)) S.bag.push({ id, s, c: 0 }); }); close(); go('fitting'); },
  back: () => came ? history.back() : go('catalog'),
  color: v => { S.color = +v; const c = find('tee').colors[v]; $('#ph0').src = `img-${c[2]}.jpg`; $('#cname').textContent = c[0].toLowerCase(); view.querySelectorAll('.dots button').forEach((b, k) => b.setAttribute('aria-pressed', k === +v)); },
  size: v => { const i = find(route.slice(2)); if (i.out.includes(v)) return open(`<h2>Размера ${v} сейчас нет</h2><p>Пришлём уведомление в телефон, как только он появится.</p><button class="btn" data-a="wait" data-v="${v}">${ic('bell')}Сообщить мне</button>`); S.size[i.id] = v; draw(true); },
  wait: v => { const n = find(route.slice(2)).name; close(); toast('Запомнили'); setTimeout(() => push(`${n}: размер ${v} снова в магазине`), 1800); },
  sizer: () => { open(`<h2>Подберём размер</h2><label for="hh">Рост: <b id="ho">${S.h}</b> см</label><input id="hh" type="range" min="160" max="205" value="${S.h}"><label for="ww">Вес: <b id="wo">${S.w}</b> кг</label><input id="ww" type="range" min="55" max="120" value="${S.w}"><p class="big" id="so" aria-live="polite">${sizeFor()}</p><button class="btn" data-a="take">Выбрать этот размер</button><p class="fine">Ориентир для начала. Точно покажет примерка.</p>`);
    sheet.oninput = () => { S.h = +$('#hh').value; S.w = +$('#ww').value; $('#ho').textContent = S.h; $('#wo').textContent = S.w; $('#so').textContent = sizeFor(); save(); }; },
  take: () => { close(); act.size(sizeFor()); },
  add: () => { const i = find(route.slice(2)), s = S.size[i.id]; if (!s) { toast('Сначала выберите размер'); view.querySelector('.wrap').scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    if (S.bag.some(b => b.id === i.id && b.s === s && (!i.colors || b.c === S.color))) { toast('Эта вещь уже в примерочной'); return; }
    S.bag.push({ id: i.id, s, c: S.color }); open(`<h2>Вещь в примерочной</h2><p>${i.name}, размер ${s}. Добавьте ещё что-нибудь или выберите время прихода.</p><a class="btn" href="#fitting">Выбрать время</a><a class="btn ghost" href="#catalog">Смотреть дальше</a>`); },
  del: v => { S.bag.splice(+v, 1); draw(true); }, mode: v => { S.mode = v; draw(true); },
  day: v => { S.day = +v; if (!S.day && +S.time.slice(0, 2) <= new Date().getHours()) S.time = new Date().getHours() < 22 ? '22:00' : (S.day = 1, S.time); draw(true); }, time: v => { S.time = v; pick('time', v); },
  send: () => open(`<h2>Заявка готова</h2><p>В рабочем приложении она сразу уйдёт продавцу. В макете можно посмотреть текст.</p><p class="msg"></p><button class="btn" data-a="copy">Скопировать текст</button>`) || (sheet.querySelector('.msg').textContent = message()),
  copy: () => navigator.clipboard.writeText(message()).then(() => toast('Скопировали'), () => toast('Выделите текст и скопируйте вручную')),
  install: async () => { if (prompt0) { prompt0.prompt(); prompt0 = null; return; }
    open(`<h2>Поставьте МЭТР на экран</h2><ul class="steps"><li>${ic('share')}<span>На iPhone откройте ссылку в Safari и нажмите «Поделиться»</span></li><li>${ic('plus')}<span>Выберите «На экран „Домой“»</span></li><li>${ic('down')}<span>На Android нажмите меню браузера и «Установить приложение»</span></li></ul><p class="fine">Установка работает, когда приложение открыто по своему адресу в интернете.</p>`); },
  close,
  demo: v => { close(); if (v === 'color') { go('p-tee'); let k = 0; const t = setInterval(() => { if (route !== 'p-tee' || ++k > 6) return clearInterval(t); act.color((S.color + 1) % 6); }, 750); }
    if (v === 'fit') { if (!S.bag.length) S.bag = [{ id: 'bugatti', s: 'L', c: 0 }, { id: 'boss', s: 'L', c: 0 }, { id: 'doucals', s: '43', c: 0 }]; go('fitting'); }
    if (v === 'push') push('Новая куртка bugatti в вашем размере уже в магазине'); if (v === 'install') act.install(); }
};
const pick = (a, v) => app.querySelectorAll(`[data-a=${a}]`).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(v)));
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (b) { act[b.dataset.a](b.dataset.v); save(); }
  if (e.target.closest('#sheet a')) close();
});
addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
addEventListener('hashchange', () => { came = true; draw(); });
/* заставка: один раз за запуск, закрывается касанием */
const sp = $('#splash'), seen = (() => { try { const x = sessionStorage.getItem('metr-start'); sessionStorage.setItem('metr-start', '1'); return x; } catch { return null; } })();
if (seen) sp.classList.add('off'); else { const v = sp.querySelector('video'); v.muted = true; v.play().catch(() => {}); sp.onclick = () => sp.classList.add('off'); setTimeout(() => sp.classList.add('off'), 3300); }
draw();
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
}
