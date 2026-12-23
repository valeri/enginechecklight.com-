const $ = id => document.getElementById(id);
const STR = {
  "en": {
    "ძრავის ბლოკი": "Engine control unit",
    "ანთების გამოტოვება": "Misfire",
    "ვამოწმებთ": "We test",
    "სანთლები, კოჭები": "Spark plugs, coils",
    "საწვავი, ჰაერი": "Fuel, air",
    "კვების სისტემა": "Power supply",
    "აკუმულატორი დამჯდარია": "Battery is flat",
    "სტარტერი, მასა": "Starter, ground",
    "გენერატორი, დენის გაჟონვა": "Alternator, current leak",
    "ABS / ESP ბლოკი": "ABS / ESP unit",
    "წინა მარცხენა ბორბლის სენსორი": "Front left wheel sensor",
    "სენსორი და კაბელი": "Sensor and cable",
    "საჭის კუთხის სენსორი": "Steering angle sensor",
    "გამარჯობა, მჭირდება დიაგნოსტიკა ადგილზე მოსვლით.": "Hello, I need help with my car at my location.",
    "პრობლემა": "Problem",
    "მანქანა": "Car",
    "მისამართი": "Address",
    "ვეძებთ...": "Locating...",
    "ვერ დადგინდა, ჩაწერეთ მისამართი": "Couldn't find it, type the address",
    "მდებარეობა დაემატა": "Location added",
    "ინდიკატორი": "Indicator",
    "დაკოპირდა": "Copied",
    "ვერ დაკოპირდა, მონიშნეთ ხელით": "Couldn't copy, select it by hand",
    "დააკოპირეთ ტექსტი": "Copy text"
  },
  "ru": {
    "ძრავის ბლოკი": "Блок двигателя",
    "ანთების გამოტოვება": "Пропуск зажигания",
    "ვამოწმებთ": "Проверяем",
    "სანთლები, კოჭები": "Свечи, катушки",
    "საწვავი, ჰაერი": "Топливо, воздух",
    "კვების სისტემა": "Система питания",
    "აკუმულატორი დამჯდარია": "Аккумулятор разряжен",
    "სტარტერი, მასა": "Стартер, масса",
    "გენერატორი, დენის გაჟონვა": "Генератор, утечка тока",
    "ABS / ESP ბლოკი": "Блок ABS / ESP",
    "წინა მარცხენა ბორბლის სენსორი": "Датчик переднего левого колеса",
    "სენსორი და კაბელი": "Датчик и кабель",
    "საჭის კუთხის სენსორი": "Датчик угла руля",
    "გამარჯობა, მჭირდება დიაგნოსტიკა ადგილზე მოსვლით.": "Здравствуйте, нужна диагностика с выездом.",
    "პრობლემა": "Проблема",
    "მანქანა": "Машина",
    "მისამართი": "Адрес",
    "ვეძებთ...": "Определяем...",
    "ვერ დადგინდა, ჩაწერეთ მისამართი": "Не удалось, введите адрес",
    "მდებარეობა დაემატა": "Местоположение добавлено",
    "ინდიკატორი": "Индикатор",
    "დაკოპირდა": "Скопировано",
    "ვერ დაკოპირდა, მონიშნეთ ხელით": "Не удалось, выделите вручную",
    "დააკოპირეთ ტექსტი": "Скопировать текст"
  }
};
const t = k => STR[document.documentElement.lang]?.[k] ?? k;

// Menu and theme
$('menu').onclick = () => $('menu').setAttribute('aria-expanded', $('nav').classList.toggle('open'));
$('nav').onclick = () => { $('nav').classList.remove('open'); $('menu').setAttribute('aria-expanded', false); };
$('theme').onclick = () => {
  const root = document.documentElement;
  root.dataset.mode = root.dataset.mode === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('rg-mode', root.dataset.mode); } catch {}
};

if ($('tabs')) {
  // Sample scanner screens, one per problem tab
  const screens = [
    ['ძრავის ბლოკი', [['P0300', 'ანთების გამოტოვება'], ['ვამოწმებთ', 'სანთლები, კოჭები'], ['ვამოწმებთ', 'საწვავი, ჰაერი']], 'M0 45H60L75 15L90 75L105 45H165L180 15L195 75L210 45H270L285 38L300 52L315 45H400'],
    ['კვების სისტემა', [['11.6 V', 'აკუმულატორი დამჯდარია'], ['ვამოწმებთ', 'სტარტერი, მასა'], ['ვამოწმებთ', 'გენერატორი, დენის გაჟონვა']], 'M0 25H110L125 78L150 66L175 70L200 60L230 64L260 58H400'],
    ['ABS / ESP ბლოკი', [['C0035', 'წინა მარცხენა ბორბლის სენსორი'], ['ვამოწმებთ', 'სენსორი და კაბელი'], ['ვამოწმებთ', 'საჭის კუთხის სენსორი']], 'M0 75V15H30V75H60V15H90V75H120V15H150V75H260V15H290V75H320V15H350V75H400']
  ];
  const tabs = [...document.querySelectorAll('#tabs button')];
  const show = i => {
    const [title, rows, wave] = screens[i];
    tabs.forEach((b, n) => { b.setAttribute('aria-selected', n === i); b.tabIndex = n === i ? 0 : -1; });
    $('panel').setAttribute('aria-labelledby', 't' + i);
    $('pt').textContent = t(title);
    $('pl').innerHTML = rows.map(([a, b]) => `<li><b>${t(a)}</b><span>${t(b)}</span></li>`).join('');
    $('pw').setAttribute('d', wave);
  };
  tabs.forEach((b, i) => {
    b.onclick = () => show(i);
    b.onkeydown = e => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); const n = (i + d + 3) % 3; show(n); tabs[n].focus(); }
    };
  });
  show(0);
}

// Warning light guide
const lamps = [...document.querySelectorAll('.lgrid button')];
lamps.forEach((b, i) => {
  const pick = n => lamps.forEach((x, k) => { x.setAttribute('aria-selected', k === n); x.tabIndex = k === n ? 0 : -1; $('lp' + k).hidden = k !== n; });
  b.onclick = () => pick(i);
  b.onkeydown = e => {
    const d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 3, ArrowUp: -3 }[e.key];
    if (d) { e.preventDefault(); const n = (i + d + 9) % 9; pick(n); lamps[n].focus(); }
  };
});

// Pause the hero scene while it is off screen
const scene = document.querySelector('.scene');
if (scene && window.IntersectionObserver) new IntersectionObserver(([e]) => scene.classList.toggle('still', !e.isIntersecting)).observe(scene);

if ($('form')) {
  // Booking message
  const boxes = [...document.querySelectorAll('#chips input')];
  const text = () => {
    const s = boxes.filter(b => b.checked).map(b => t(b.value)).join(', ');
    const c = $('car').value.trim(), p = $('place').value.trim();
    return [t('გამარჯობა, მჭირდება დიაგნოსტიკა ადგილზე მოსვლით.'), s && t('პრობლემა') + ': ' + s, c && t('მანქანა') + ': ' + c, p && t('მისამართი') + ': ' + p].filter(Boolean).join('\n');
  };
  const draw = () => { $('out').textContent = text(); $('wa').href = 'https://wa.me/995596518518?text=' + encodeURIComponent(text()); };
  const hot = window.claude?.hot;
  $('form').oninput = () => { draw(); hot?.snapshot?.(() => ({ s: boxes.map(b => b.checked), c: $('car').value, p: $('place').value })); };
  $('form').onsubmit = e => e.preventDefault();
  $('copy').onclick = async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(text()); } catch { ok = false; }
    $('copy').textContent = t(ok ? 'დაკოპირდა' : 'ვერ დაკოპირდა, მონიშნეთ ხელით');
    setTimeout(() => $('copy').textContent = t('დააკოპირეთ ტექსტი'), 2500);
  };
  const start = d => { if (d?.s) { boxes.forEach((b, i) => b.checked = !!d.s[i]); $('car').value = d.c || ''; $('place').value = d.p || ''; } draw(); };
  draw();
  if (hot?.ready) hot.ready(start); else start(hot?.data);

  // Adds a map link to the address field; runs only after the visitor taps the button
  const note = k => { $('loc').textContent = t(k); };
  $('loc').onclick = () => {
    const fail = () => note('ვერ დადგინდა, ჩაწერეთ მისამართი');
    if (!navigator.geolocation) return fail();
    note('ვეძებთ...');
    navigator.geolocation.getCurrentPosition(g => {
      $('place').value = `https://maps.google.com/?q=${g.coords.latitude.toFixed(5)},${g.coords.longitude.toFixed(5)}`;
      $('place').dispatchEvent(new Event('input', { bubbles: true }));
      note('მდებარეობა დაემატა');
    }, fail, { enableHighAccuracy: true, timeout: 10000 });
  };
}
