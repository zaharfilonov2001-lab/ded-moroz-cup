/* =========================================================
   Кубок Деда Мороза — новогодний футбольный квест
   Одностраничное приложение без зависимостей.
   ========================================================= */
(function () {
  'use strict';

  var STORAGE_KEY = 'ded-moroz-cup-quest-v1';
  var FINAL_STAGE = 6; // 0 = интро, 1..5 = локации, 6 = финал

  /* ---------------- Данные этапов ---------------- */

  var STAGES = [
    {
      n: 1,
      subtitle: 'Матч 1 · Пенальти',
      title: 'Точка первого удара',
      lead: 'Рассмотри фото-зацепку, найди это место и отыщи код из 6 цифр. А потом забьёшь Деду Морозу три гола из пяти попыток!',
      clue: '1_clue.jpg',
      clueAlt: 'Крупный план: красный логотип «А»',
      clueTag: '📸 Фото-зацепка №1',
      hint: '1_hint.jpg',
      hintAlt: 'Общий вид комнаты: шкаф и дверь',
      hintNote: 'Это общий вид комнаты с первой зацепкой. Если узнала место — иди туда за кодом!',
      inputmode: 'numeric',
      placeholder: '6 цифр',
      codeLabel: 'Секретный код',
      codeHint: '6 цифр',
      check: function (raw) {
        return raw.replace(/[^\d]/g, '') === '689520' && raw.replace(/\s+/g, '') !== '';
      },
      accepted: 'Свисток судьи! Тебя ждёт серия пенальти против Деда Мороза. Забей 3 гола из 5 ударов!',
      task: 'penalty'
    },
    {
      n: 2,
      subtitle: 'Матч 2 · Фото-челлендж',
      title: 'Кошачий патруль',
      lead: 'Найди место со второй зацепки и отыщи секретный код из букв и цифр. Регистр букв не важен.',
      clue: '2_clue.jpg',
      clueAlt: 'Крупный план: белая перфорированная поверхность с бежевым ободком',
      clueTag: '📸 Фото-зацепка №2',
      hint: '2_hint.jpg',
      hintAlt: 'Потолок и светильник в комнате с плиткой',
      hintNote: 'Подсказка показывает потолок и светильник. Присмотрись к комнате с плиткой — код где-то рядом.',
      inputmode: 'text',
      placeholder: 'Код',
      codeLabel: 'Секретный код',
      codeHint: 'буквы и цифры',
      check: function (raw) {
        return raw.toLowerCase().replace(/\s+/g, '') === 'al1na';
      },
      accepted: 'Код принят! Теперь задание посложнее любого пенальти…',
      task: 'photo'
    },
    {
      n: 3,
      subtitle: 'Матч 3 · Испытание',
      title: 'Носочный слалом',
      lead: 'Найди место с узкой щелью между белыми поверхностями и отыщи код. Регистр букв и символ @ не важны.',
      clue: '3_clue.jpg',
      clueAlt: 'Крупный план: узкая щель между белыми поверхностями',
      clueTag: '📸 Фото-зацепка №3',
      hint: '3_hint.jpg',
      hintAlt: 'Кухня: стол, холодильник с магнитами и шкафчики',
      hintNote: 'Подсказка показывает кухню: стол, холодильник с магнитами и шкафчики. Код ждёт где-то там.',
      inputmode: 'text',
      placeholder: 'Код',
      codeLabel: 'Секретный код',
      codeHint: 'буквы и цифры',
      check: function (raw) {
        return raw.toLowerCase().replace(/[\s@]+/g, '') === 'xeonixso2';
      },
      accepted: 'Есть! А вот и физическое испытание — разомнись как следует!',
      task: 'socks'
    },
    {
      n: 4,
      subtitle: 'Матч 4 · Поединок',
      title: 'Выход на татами',
      lead: 'Найди красно-белую пушистую отделку и отыщи код из 5 цифр. Он откроет путь на татами!',
      clue: '4_clue.jpg',
      clueAlt: 'Крупный план: красно-белая пушистая отделка',
      clueTag: '📸 Фото-зацепка №4',
      hint: '4_hint.jpg',
      hintAlt: 'Комната с фактурным потолком и люстрой',
      hintNote: 'Подсказка показывает комнату с фактурным потолком и люстрой. Код спрятан неподалёку.',
      inputmode: 'numeric',
      placeholder: '5 цифр',
      codeLabel: 'Секретный код',
      codeHint: '5 цифр',
      check: function (raw) {
        return raw.replace(/[^\d]/g, '') === '90011' && raw.replace(/\s+/g, '') !== '';
      },
      accepted: 'Татами ждёт! Соперник — боец с синим поясом. Покажи, чему ты научилась!',
      task: 'duel'
    },
    {
      n: 5,
      subtitle: 'Матч 5 · Финал',
      title: 'Последний рубеж',
      lead: 'Последняя зацепка — жалюзи. Найди их и отыщи финальный код из 6 цифр. Он откроет Кубок Деда Мороза!',
      clue: '5_clue.jpg',
      clueAlt: 'Крупный план: рулонная штора',
      clueTag: '📸 Фото-зацепка №5',
      hint: '5_hint.jpg',
      hintAlt: 'Кухня: стол, холодильник с магнитами и шкафчики',
      hintNote: 'Подсказка показывает кухню. Финальный код совсем рядом!',
      inputmode: 'numeric',
      placeholder: '6 цифр',
      codeLabel: 'Финальный код',
      codeHint: '6 цифр',
      check: function (raw) {
        return raw.replace(/[^\d]/g, '') === '481507' && raw.replace(/\s+/g, '') !== '';
      },
      accepted: 'Код принят! Ты дошла до финала…',
      task: null
    }
  ];

  /* ---------------- Состояние ---------------- */

  var state = loadState();

  function loadState() {
    var def = { stage: 0, hints: {}, sound: true };
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return def;
      var stage = parseInt(parsed.stage, 10);
      if (!(stage >= 0 && stage <= FINAL_STAGE)) stage = 0;
      return {
        stage: stage,
        hints: parsed.hints && typeof parsed.hints === 'object' ? parsed.hints : {},
        sound: parsed.sound !== false
      };
    } catch (err) {
      return def;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) { /* приватный режим — просто играем без сохранения */ }
  }

  function setStage(stage) {
    state.stage = stage;
    saveState();
    render();
    scrollTop();
  }

  /* ---------------- Утилиты ---------------- */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function scrollTop() {
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (err) { window.scrollTo(0, 0); }
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

  /* ---------------- Звук (WebAudio, без файлов) ---------------- */

  var audioCtx = null;
  function getAudio() {
    if (!state.sound) return null;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (err) { return null; }
  }

  function tone(freq, dur, type, gain, delay, slideTo) {
    var ctx = getAudio();
    if (!ctx) return;
    try {
      var t0 = ctx.currentTime + (delay || 0);
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain || 0.08, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.03);
    } catch (err) { /* звук не критичен */ }
  }

  var SFX = {
    tap: function () { tone(520, 0.07, 'triangle', 0.06); },
    kick: function () { tone(220, 0.12, 'square', 0.05, 0, 90); },
    goal: function () { tone(523, 0.12, 'triangle', 0.09); tone(659, 0.12, 'triangle', 0.09, 0.1); tone(784, 0.22, 'triangle', 0.1, 0.2); },
    save: function () { tone(200, 0.22, 'sawtooth', 0.06, 0, 110); },
    error: function () { tone(180, 0.16, 'square', 0.05, 0, 120); tone(140, 0.2, 'square', 0.05, 0.14, 100); },
    ok: function () { tone(440, 0.1, 'triangle', 0.08); tone(660, 0.16, 'triangle', 0.08, 0.09); },
    hit: function () { tone(140, 0.14, 'square', 0.09, 0, 60); },
    miss: function () { tone(300, 0.1, 'sine', 0.05, 0, 460); },
    win: function () { tone(523, 0.12, 'triangle', 0.1); tone(659, 0.12, 'triangle', 0.1, 0.11); tone(784, 0.12, 'triangle', 0.1, 0.22); tone(1047, 0.34, 'triangle', 0.11, 0.33); }
  };

  /* ---------------- Прогресс ---------------- */

  function renderProgress() {
    var box = $('#progress');
    var html = '';
    for (var i = 1; i <= 5; i++) {
      var cls = '';
      if (state.stage === FINAL_STAGE || i < state.stage) cls = 'done';
      else if (i === state.stage) cls = 'current';
      html += '<span class="progress-step ' + cls + '" title="Матч ' + i + '"><i></i></span>';
    }
    var label;
    if (state.stage === 0) label = 'СТАРТ';
    else if (state.stage === FINAL_STAGE) label = 'КУБОК 🏆';
    else label = 'МАТЧ ' + state.stage + '/5';
    html += '<span class="progress-label">' + label + '</span>';
    box.innerHTML = html;
  }

  /* ---------------- Роутер ---------------- */

  function render() {
    closeResetModal();
    renderProgress();
    var app = $('#app');
    if (state.stage === 0) renderIntro(app);
    else if (state.stage >= 1 && state.stage <= 5) renderStage(app, state.stage);
    else renderFinal(app);
    bindImageFallbacks(app);
  }

  function bindImageFallbacks(root) {
    $all('.photo-frame img', root).forEach(function (img) {
      var frame = img.closest('.photo-frame');
      if (!frame) return;
      var mark = function () { frame.classList.add('is-broken'); };
      if (img.complete && img.naturalWidth === 0) mark();
      img.addEventListener('error', mark);
      img.addEventListener('load', function () { frame.classList.remove('is-broken'); });
    });
  }

  /* ---------------- Интро ---------------- */

  function renderIntro(app) {
    app.innerHTML =
      '<section class="screen" data-screen="intro">' +
        '<div class="card hero">' +
          '<div class="hero-ball" aria-hidden="true">⚽</div>' +
          '<p class="eyebrow" style="justify-content:center"><span class="dot"></span>Новогодний квест</p>' +
          '<h1>Кубок <span>Деда Мороза</span></h1>' +
          '<p class="lead">Привет, звёздочка! ⭐ Дед Мороз спрятал твой подарок, а чтобы его найти, нужно пройти 5 матчей: искать коды, бить пенальти, фотографировать кота (да-да!) и даже выйти на татами. Вперёд за Кубком!</p>' +
          '<div class="chips">' +
            '<span class="chip">🎯 5 локаций</span>' +
            '<span class="chip">⚽ мини-игры</span>' +
            '<span class="chip">🎁 подарок в финале</span>' +
          '</div>' +
          '<button class="btn btn-primary btn-block" id="start-btn" type="button" style="margin-top:18px">Начать квест ⚽</button>' +
        '</div>' +
        '<div class="card">' +
          '<h3 style="margin-bottom:12px">Как играть</h3>' +
          '<div class="rules">' +
            '<div class="rule"><span class="rule-ico">📸</span><div><b>Смотри фото-зацепку</b><span>Найди это место дома — там спрятан секретный код.</span></div></div>' +
            '<div class="rule"><span class="rule-ico">💡</span><div><b>Не получается? Жми «Подсказка»</b><span>Откроется второе фото с общим видом.</span></div></div>' +
            '<div class="rule"><span class="rule-ico">🎮</span><div><b>Введи код — откроется задание</b><span>Пройди мини-игру или челлендж и двигайся дальше.</span></div></div>' +
            '<div class="rule"><span class="rule-ico">🏆</span><div><b>Собери все 5 матчей</b><span>В финале тебя ждут Кубок, подсказка о подарке и сюрприз!</span></div></div>' +
          '</div>' +
        '</div>' +
      '</section>';

    var btn = $('#start-btn', app);
    btn.addEventListener('click', function () {
      SFX.tap();
      setStage(1);
    });
  }

  /* ---------------- Экран локации ---------------- */

  function renderStage(app, n) {
    var st = STAGES[n - 1];
    var showHint = !!state.hints[n];

    var dots = '';
    for (var i = 1; i <= 5; i++) {
      var cls = i < n ? 'done' : (i === n ? 'now' : '');
      dots += '<i class="' + cls + '"></i>';
    }

    app.innerHTML =
      '<section class="screen" data-screen="stage" data-stage="' + n + '">' +
        '<div class="card stage-card">' +
          '<div class="stage-head">' +
            '<span class="stage-badge"><b>' + n + '</b> Локация №' + n + '</span>' +
            '<span class="stage-dots" aria-hidden="true">' + dots + '</span>' +
          '</div>' +
          '<p class="eyebrow"><span class="dot"></span>' + st.subtitle + '</p>' +
          '<h2>' + st.title + '</h2>' +
          '<p class="lead">' + st.lead + '</p>' +
          '<div class="photo-frame' + (st.tall ? ' tall' : '') + '" data-file="' + st.clue + '" style="margin-top:14px">' +
            '<span class="photo-tag">' + st.clueTag + '</span>' +
            '<img src="' + st.clue + '" alt="' + st.clueAlt + '" decoding="async">' +
          '</div>' +
          '<div class="hint-box" id="hint-box"' + (showHint ? '' : ' hidden') + '>' +
            '<div class="photo-frame" data-file="' + st.hint + '">' +
              '<span class="photo-tag">💡 Подсказка</span>' +
              '<img src="' + st.hint + '" alt="' + st.hintAlt + '" decoding="async" loading="lazy">' +
            '</div>' +
            '<p class="hint-note"><span aria-hidden="true">💡</span><span>' + st.hintNote + '</span></p>' +
          '</div>' +
        '</div>' +
        '<div class="card" id="code-card">' +
          '<form class="code-form" id="code-form" novalidate autocomplete="off">' +
            '<label class="field-label" for="code-input"><span>' + st.codeLabel + '</span><span>' + st.codeHint + '</span></label>' +
            '<input class="input" id="code-input" name="code" type="text" inputmode="' + st.inputmode + '" placeholder="' + st.placeholder + '" maxlength="24" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-describedby="form-msg" autofocus>' +
            '<p class="form-msg" id="form-msg" role="status" aria-live="polite"></p>' +
            '<div class="btn-row">' +
              '<button class="btn btn-ghost" type="button" id="hint-btn" aria-expanded="' + (showHint ? 'true' : 'false') + '" aria-controls="hint-box">' + (showHint ? '🙈 Скрыть подсказку' : '💡 Подсказка') + '</button>' +
              '<button class="btn btn-primary" type="submit" id="code-submit">Проверить код ✅</button>' +
            '</div>' +
          '</form>' +
        '</div>' +
        '<div class="card unlocked" id="task-slot" hidden></div>' +
      '</section>';

    bindStageEvents(app, st);
  }

  function bindStageEvents(app, st) {
    var n = st.n;
    var form = $('#code-form', app);
    var input = $('#code-input', app);
    var msg = $('#form-msg', app);
    var hintBtn = $('#hint-btn', app);
    var hintBox = $('#hint-box', app);

    hintBtn.addEventListener('click', function () {
      var open = hintBox.hasAttribute('hidden');
      if (open) {
        hintBox.removeAttribute('hidden');
        state.hints[n] = true;
        hintBtn.textContent = '🙈 Скрыть подсказку';
        hintBtn.setAttribute('aria-expanded', 'true');
        SFX.tap();
        setTimeout(function () { hintBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 60);
      } else {
        hintBox.setAttribute('hidden', '');
        hintBtn.textContent = '💡 Подсказка';
        hintBtn.setAttribute('aria-expanded', 'false');
        SFX.tap();
      }
      saveState();
    });

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var raw = input.value || '';
      if (!raw.trim()) {
        showFormError(form, msg, 'Сначала введи код 🙂');
        input.focus();
        return;
      }
      if (st.check(raw)) {
        input.blur();
        SFX.ok();
        msg.textContent = '';
        msg.className = 'form-msg ok';
        unlockTask(app, st);
      } else {
        showFormError(form, msg, 'Не подходит. Проверь код и попробуй ещё раз!');
        SFX.error();
        input.select();
      }
    });

    input.addEventListener('input', function () {
      form.classList.remove('is-error');
      msg.textContent = '';
      msg.className = 'form-msg';
    });
  }

  function showFormError(form, msg, text) {
    msg.textContent = text;
    msg.className = 'form-msg';
    form.classList.remove('is-error');
    // перезапуск анимации shake
    void form.offsetWidth;
    form.classList.add('is-error');
  }

  function unlockTask(app, st) {
    var codeCard = $('#code-card', app);
    var slot = $('#task-slot', app);
    codeCard.innerHTML = '<div class="code-result">✅ Код принят! ' + st.accepted + '</div>';
    slot.innerHTML = '';
    slot.removeAttribute('hidden');

    if (st.task === 'penalty') initPenalty(slot, function () { setStage(2); });
    else if (st.task === 'photo') initPhotoTask(slot, function () { setStage(3); });
    else if (st.task === 'socks') initSocksTask(slot, function () { setStage(4); });
    else if (st.task === 'duel') initDuel(slot, function () { setStage(5); });
    else if (st.n === 5) goFinale();

    setTimeout(function () {
      slot.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  }

  function goFinale() {
    state.stage = FINAL_STAGE;
    saveState();
    render();
    scrollTop();
    celebrate();
  }

  /* =========================================================
     Этап 1. Серия пенальти против Деда Мороза
     ========================================================= */

  var ZONES = ['tl', 'tr', 'c', 'bl', 'br'];
  var ZONE_TIPS = {
    c: 'В центр',
    tl: 'Левый верхний',
    tr: 'Правый верхний',
    bl: 'Левый нижний',
    br: 'Правый нижний'
  };
  // Куда встаёт вратарь (в % от размеров ворот)
  var KEEPER_POS = {
    c: { x: 50, y: 50 },
    tl: { x: 27, y: 36 },
    tr: { x: 73, y: 36 },
    bl: { x: 25, y: 62 },
    br: { x: 75, y: 62 }
  };
  // Куда летит мяч (в % от размеров ворот)
  var SHOT_TARGET = {
    c: { x: 50, y: 35 },
    tl: { x: 15, y: 21 },
    tr: { x: 85, y: 21 },
    bl: { x: 16, y: 67 },
    br: { x: 84, y: 67 }
  };

  function initPenalty(slot, onWin) {
    var html =
      '<div class="penalty-card">' +
        '<p class="eyebrow" style="justify-content:center"><span class="dot"></span>Серия пенальти</p>' +
        '<h3>Забей 3 гола из 5 ударов!</h3>' +
        '<p class="lead" style="margin-top:6px">Выбирай зону удара — Дед Мороз будет пытаться угадать, куда полетит мяч.</p>' +
        '<div class="hud" style="margin-top:12px">' +
          '<span class="hud-pill">⚽ Голы: <b id="p-goals">0</b>/3</span>' +
          '<span class="hud-pill red">🎯 Осталось ударов: <b id="p-left">5</b></span>' +
        '</div>' +
        '<div class="pitch">' +
          '<div class="pitch-snow" aria-hidden="true"></div>' +
          '<div class="goal locked" id="goal" aria-label="Футбольные ворота">' +
            '<div class="goal-frame" aria-hidden="true"></div>' +
            '<div class="keeper" id="keeper" aria-hidden="true" style="left:50%;top:50%"><div class="keeper-art">🎅</div></div>' +
            ZONES.map(function (z) {
              return '<button class="zone tip" type="button" data-zone="' + z + '" data-tip="' + ZONE_TIPS[z] + '" aria-label="Удар: ' + ZONE_TIPS[z] + '" disabled></button>';
            }).join('') +
            '<div class="ball-shot" id="ball" aria-hidden="true" style="left:50%;top:112%;right:auto;bottom:auto;transform:translate(-50%,-50%) scale(.95)">⚽</div>' +
            '<div class="result-flash" id="flash" aria-hidden="true"></div>' +
          '</div>' +
          '<div class="shot-dots" id="shot-dots" aria-hidden="true">' +
            '<span class="shot-dot"></span><span class="shot-dot"></span><span class="shot-dot"></span><span class="shot-dot"></span><span class="shot-dot"></span>' +
          '</div>' +
          '<p class="attempt-info" id="p-info">Выбери зону удара на воротах</p>' +
        '</div>' +
        '<p class="penalty-msg" id="p-msg" role="status" aria-live="polite"></p>' +
        '<div class="penalty-actions" id="p-actions"></div>' +
      '</div>';

    slot.innerHTML = html;

    var root = $('.penalty-card', slot);
    var goal = $('#goal', root);
    var keeper = $('#keeper', root);
    var ball = $('#ball', root);
    var flash = $('#flash', root);
    var dotsBox = $('#shot-dots', root);
    var info = $('#p-info', root);
    var msg = $('#p-msg', root);
    var actions = $('#p-actions', root);
    var hudGoals = $('#p-goals', root);
    var hudLeft = $('#p-left', root);
    var zoneBtns = $all('.zone', root);

    var g = { goals: 0, shots: 0, busy: false, over: false, log: [] };

    var GOAL_WORDS = ['Красава! Мяч в сетке! 🔥', 'Неотразимый удар! ⚽', 'Дед Мороз даже не шелохнулся! 😄', 'Точно в цель! 🎯', 'Бах — и гол! 💥'];
    var SAVE_WORDS = ['Дед Мороз угадал угол! 🧤', 'Сейв! Попробуй другую зону.', 'Мяч пойман! Дед хитрый 😅', 'Чуть-чуть не повезло — давай ещё!', 'Дед прыгнул куда надо! 🎅'];

    function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

    function resetKeeper(instant) {
      keeper.style.left = '50%';
      keeper.style.top = '50%';
      if (instant) {
        keeper.style.transition = 'none';
        keeper.classList.remove('diving');
        void keeper.offsetWidth;
        keeper.style.transition = '';
      } else {
        keeper.classList.remove('diving');
      }
    }

    function resetBall() {
      ball.style.transition = 'none';
      ball.style.left = '50%';
      ball.style.top = '112%';
      ball.style.transform = 'translate(-50%,-50%) scale(.95) rotate(0deg)';
      void ball.offsetWidth;
      ball.style.transition = '';
    }

    function setZonesEnabled(on) {
      zoneBtns.forEach(function (b) { b.disabled = !on; });
      if (on) goal.classList.remove('locked');
      else goal.classList.add('locked');
    }

    function updateHud() {
      hudGoals.textContent = String(g.goals);
      hudLeft.textContent = String(Math.max(0, 5 - g.shots));
    }

    function resetGame() {
      g.goals = 0; g.shots = 0; g.busy = false; g.over = false; g.log = [];
      msg.textContent = '';
      msg.style.color = '';
      actions.innerHTML = '';
      $all('.shot-dot', dotsBox).forEach(function (d) {
        d.className = 'shot-dot';
        d.textContent = '';
      });
      info.textContent = 'Выбери зону удара на воротах';
      flash.className = 'result-flash';
      flash.textContent = '';
      resetKeeper(true);
      resetBall();
      updateHud();
      setZonesEnabled(true);
    }

    function finish(win) {
      g.over = true;
      g.busy = false;
      setZonesEnabled(false);
      if (win) {
        SFX.win();
        msg.textContent = '🏆 Ты забила 3 гола и обыграла Деда Мороза!';
        msg.style.color = 'var(--gold-2)';
        info.textContent = 'Серия пенальти пройдена!';
        actions.innerHTML = '<button class="btn btn-primary btn-block" type="button" id="p-next">Дальше → Локация №2</button>';
        var next = $('#p-next', actions);
        next.addEventListener('click', function () { SFX.tap(); onWin(); });
      } else {
        msg.textContent = '😅 Дед Мороз сегодня в ударе! Но ты же не сдаёшься?';
        msg.style.color = 'var(--red-2)';
        info.textContent = 'Попробуй ещё раз — у тебя обязательно получится!';
        actions.innerHTML = '<button class="btn btn-red btn-block" type="button" id="p-retry">🔄 Реванш</button>';
        var retry = $('#p-retry', actions);
        retry.addEventListener('click', function () { SFX.tap(); resetGame(); });
      }
    }

    function shoot(zone) {
      if (g.busy || g.over) return;
      g.busy = true;
      setZonesEnabled(false);
      SFX.kick();

      // Дед Мороз «полуумный»: с вероятностью 40% угадывает зону удара,
      // иначе прыгает в случайный угол.
      var others = ZONES.filter(function (z) { return z !== zone; });
      var guess = Math.random() < 0.4 ? zone : others[Math.floor(Math.random() * others.length)];
      var saved = guess === zone;

      var kp = KEEPER_POS[guess];
      setTimeout(function () {
        keeper.style.left = kp.x + '%';
        keeper.style.top = kp.y + '%';
        keeper.classList.add('diving');
      }, 150);

      var target = SHOT_TARGET[zone];
      setTimeout(function () {
        if (saved) {
          // мяч летит прямо в руки вратарю
          var kp2 = KEEPER_POS[guess];
          ball.style.left = kp2.x + '%';
          ball.style.top = (kp2.y + 2) + '%';
        } else {
          ball.style.left = target.x + '%';
          ball.style.top = target.y + '%';
        }
        ball.style.transform = 'translate(-50%,-50%) scale(.6) rotate(540deg)';
      }, 30);

      setTimeout(function () {
        flash.textContent = saved ? 'СЕЙВ!' : 'ГОЛ!';
        flash.className = 'result-flash ' + (saved ? 'save' : 'goal') + ' show';
      }, 400);

      if (saved) SFX.save(); else SFX.goal();

      setTimeout(function () {
        g.shots++;
        var dot = $all('.shot-dot', dotsBox)[g.shots - 1];
        if (saved) {
          g.log.push(0);
          if (dot) { dot.classList.add('save'); dot.textContent = '✕'; }
          msg.textContent = pick(SAVE_WORDS);
          msg.style.color = 'var(--muted)';
        } else {
          g.goals++;
          g.log.push(1);
          if (dot) { dot.classList.add('goal'); dot.textContent = '✓'; }
          msg.textContent = pick(GOAL_WORDS);
          msg.style.color = 'var(--gold-2)';
        }
        updateHud();

        var remaining = 5 - g.shots;
        if (g.goals >= 3) {
          info.textContent = 'Голы: ' + g.goals + ' из ' + g.shots + ' ударов.';
          finish(true);
          return;
        }
        if (g.goals + remaining < 3) {
          info.textContent = 'Голы: ' + g.goals + ' из ' + g.shots + ' ударов.';
          finish(false);
          return;
        }
        // продолжаем серию
        info.textContent = 'Удар ' + g.shots + ' из 5. Осталось забить: ' + (3 - g.goals) + '.';
        setTimeout(function () {
          resetKeeper(false);
          resetBall();
          g.busy = false;
          setZonesEnabled(true);
        }, 480);
      }, 900);
    }

    zoneBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.disabled) return;
        shoot(b.getAttribute('data-zone'));
      });
    });

    resetGame();
  }

  /* =========================================================
     Этап 2. Фото-челлендж с котом
     ========================================================= */

  function initPhotoTask(slot, onNext) {
    slot.innerHTML =
      '<p class="eyebrow"><span class="dot"></span>Задание · Фото-челлендж</p>' +
      '<h3>Найди кота!</h3>' +
      '<div class="challenge-box" style="margin-top:12px">' +
        '<div class="challenge-emoji" aria-hidden="true">🐱</div>' +
        '<p class="challenge-text">«Найти кошку, сфотографировать её в смешном положении и прикрепить фото сюда»</p>' +
        '<ul class="challenge-steps">' +
          '<li><b>1</b><span>Найди кошку и поймай самый смешной момент 📸</span></li>' +
          '<li><b>2</b><span>Сфотографируй её на телефон</span></li>' +
          '<li><b>3</b><span>Прикрепи фото сюда — и задание засчитано!</span></li>' +
        '</ul>' +
      '</div>' +
      '<label class="upload-zone" id="upload-zone" for="photo-input" style="margin-top:12px">' +
        '<span class="upload-ico" aria-hidden="true">📷</span>' +
        '<span class="upload-title">Сделать фото или выбрать из галереи</span>' +
        '<span class="upload-sub">Нажми здесь, чтобы открыть камеру</span>' +
        '<input id="photo-input" type="file" accept="image/*" capture="environment" aria-label="Прикрепить фото кота">' +
      '</label>' +
      '<div class="upload-preview" id="upload-preview" hidden>' +
        '<img id="upload-img" alt="Фото кота в смешном положении">' +
        '<span class="upload-caption">Кот в смешном положении 😹</span>' +
      '</div>' +
      '<div class="upload-actions" id="upload-actions" hidden>' +
        '<button class="btn btn-ghost btn-sm" type="button" id="photo-change">🔄 Сменить фото</button>' +
        '<button class="btn btn-primary btn-sm" type="button" id="photo-next">Дальше → Локация №3</button>' +
      '</div>' +
      '<p class="form-msg" id="photo-msg" role="status" aria-live="polite" style="margin-top:8px"></p>';

    var input = $('#photo-input', slot);
    var zone = $('#upload-zone', slot);
    var preview = $('#upload-preview', slot);
    var img = $('#upload-img', slot);
    var actions = $('#upload-actions', slot);
    var msg = $('#photo-msg', slot);
    var changeBtn = $('#photo-change', slot);
    var nextBtn = $('#photo-next', slot);
    var objectUrl = null;
    var attached = false;

    function setPhoto(file) {
      if (!file) return;
      if (!/^image\//.test(file.type)) {
        msg.textContent = 'Это не похоже на фото. Выбери картинку 🙂';
        return;
      }
      if (objectUrl) {
        try { URL.revokeObjectURL(objectUrl); } catch (err) { /* ignore */ }
      }
      objectUrl = URL.createObjectURL(file);
      img.src = objectUrl;
      preview.hidden = false;
      zone.hidden = true;
      actions.hidden = false;
      attached = true;
      msg.textContent = 'Фото прикреплено! Задание выполнено ✅';
      msg.className = 'form-msg ok';
      SFX.ok();
      setTimeout(function () {
        preview.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    }

    input.addEventListener('change', function () {
      setPhoto(input.files && input.files[0]);
    });

    changeBtn.addEventListener('click', function () {
      SFX.tap();
      input.value = '';
      input.click();
    });

    nextBtn.addEventListener('click', function () {
      if (!attached) return;
      SFX.tap();
      onNext();
    });
  }

  /* =========================================================
     Этап 3. Физическое испытание с носками
     ========================================================= */

  function initSocksTask(slot, onNext) {
    slot.innerHTML =
      '<p class="eyebrow"><span class="dot"></span>Задание · Физкультминутка</p>' +
      '<h3>Носочный слалом</h3>' +
      '<div class="challenge-box" style="margin-top:12px">' +
        '<div class="challenge-emoji" aria-hidden="true">🧦</div>' +
        '<p class="challenge-text">«Скрути носки в клубок и набей его ногами минимум 3 раза подряд, не уронив на пол!»</p>' +
        '<ul class="challenge-steps">' +
          '<li><b>1</b><span>Скрути носки в плотный клубок 🧦</span></li>' +
          '<li><b>2</b><span>Набей клубок ногами 3 раза подряд — и не урони его на пол!</span></li>' +
          '<li><b>3</b><span>Получилось? Жми кнопку ниже 👇</span></li>' +
        '</ul>' +
      '</div>' +
      '<button class="btn btn-primary btn-block" type="button" id="socks-done" style="margin-top:14px">✅ Набила 3 раза! Дальше</button>' +
      '<p class="form-msg" role="status" aria-live="polite" style="margin-top:10px; color: var(--muted)">Честно-честно, без обмана: засчитывается только три раза подряд 😉</p>';

    var btn = $('#socks-done', slot);
    btn.addEventListener('click', function () {
      SFX.win();
      onNext();
    });
  }

  /* =========================================================
     Этап 4. Поединок на татами (2D-файтинг)
     ========================================================= */

  function initDuel(slot, onWin) {
    function fighterHtml(who, name) {
      return (
        '<div class="fighter ' + who + '" id="f-' + who + '" aria-hidden="true">' +
          '<div class="fighter-sprite">' +
            '<div class="fighter-ace"></div>' +
            '<div class="fighter-body"></div>' +
          '</div>' +
          '<div class="fighter-shadow"></div>' +
          '<span class="fighter-name">' + name + '</span>' +
        '</div>'
      );
    }

    slot.innerHTML =
      '<div class="duel-card">' +
        '<p class="eyebrow" style="justify-content:center"><span class="dot"></span>Поединок на татами</p>' +
        '<h3>Каратэ-дуэль: жёлтый пояс против синего</h3>' +
        '<div class="hp-row" style="margin-top:12px">' +
          '<div>' +
            '<div class="fighter-tag you">Ты · <b>жёлтый пояс</b></div>' +
            '<div class="hp-bar" id="bar-you"><i id="hp-you"></i></div>' +
          '</div>' +
          '<div class="vs-badge" aria-hidden="true">VS</div>' +
          '<div class="side-bot">' +
            '<div class="fighter-tag bot"><b>синий пояс</b> · соперник</div>' +
            '<div class="hp-bar" id="bar-bot"><i id="hp-bot"></i></div>' +
          '</div>' +
        '</div>' +
        '<div class="arena" id="arena" role="img" aria-label="Татами: ты с жёлтым поясом против соперника с синим поясом">' +
          '<div class="arena-lanterns" aria-hidden="true"></div>' +
          fighterHtml('you', 'Ты') +
          fighterHtml('bot', 'Соперник') +
          '<div class="arena-flash" id="arena-flash" aria-hidden="true"></div>' +
        '</div>' +
        '<p class="duel-log" id="duel-log" role="status" aria-live="polite">Бой начался! Выбирай действие: «Удар» или «Увернуться».</p>' +
        '<div class="duel-controls">' +
          '<button class="ippon-btn" id="ippon-btn" type="button" hidden>⚡ ИППОН!</button>' +
          '<div class="btn-row">' +
            '<button class="btn btn-red" id="act-attack" type="button"><span aria-hidden="true">👊</span> Удар</button>' +
            '<button class="btn btn-ghost" id="act-dodge" type="button"><span aria-hidden="true">💨</span> Увернуться</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    var root = $('.duel-card', slot);
    var arena = $('#arena', root);
    var fYou = $('#f-you', root);
    var fBot = $('#f-bot', root);
    var barYou = $('#bar-you', root);
    var barBot = $('#bar-bot', root);
    var hpYou = $('#hp-you', root);
    var hpBot = $('#hp-bot', root);
    var logEl = $('#duel-log', root);
    var ipponBtn = $('#ippon-btn', root);
    var attackBtn = $('#act-attack', root);
    var dodgeBtn = $('#act-dodge', root);
    var arenaFlash = $('#arena-flash', root);

    var YOU_MAX = 100;
    var BOT_MAX = 100;
    var IPPON_AT = 30;     // при таком HP соперника открывается ИППОН
    var BOT_ATTACK_P = 0.68;

    var s = { you: YOU_MAX, bot: BOT_MAX, busy: false, over: false, round: 0 };

    function refreshBars() {
      hpYou.style.transform = 'scaleX(' + Math.max(0, s.you / YOU_MAX) + ')';
      hpBot.style.transform = 'scaleX(' + Math.max(0, s.bot / BOT_MAX) + ')';
      barYou.classList.toggle('low', s.you <= 30 && s.you > 0);
      barBot.classList.toggle('low', s.bot <= IPPON_AT && s.bot > 0);
    }

    function setControls(on) {
      attackBtn.disabled = !on;
      dodgeBtn.disabled = !on;
      if (!on) ipponBtn.disabled = true;
      else ipponBtn.disabled = false;
    }

    function log(text) {
      logEl.textContent = text;
    }

    function anim(el, cls, ms) {
      el.classList.remove(cls);
      void el.offsetWidth;
      el.classList.add(cls);
      var key = '_timer_' + cls;
      if (el[key]) clearTimeout(el[key]);
      el[key] = setTimeout(function () { el.classList.remove(cls); }, ms);
    }

    function pop(text, who, kind) {
      var el = document.createElement('span');
      el.className = 'fx-pop ' + (kind || 'dmg');
      el.textContent = text;
      el.style.left = who === 'bot' ? '70%' : '30%';
      el.style.top = who === 'bot' ? '30%' : '30%';
      arena.appendChild(el);
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 900);
    }

    function flashArena() {
      arenaFlash.classList.remove('on');
      void arenaFlash.offsetWidth;
      arenaFlash.classList.add('on');
    }

    function hitBot(dmg, prefix, kind) {
      s.bot = Math.max(0, s.bot - dmg);
      refreshBars();
      pop((prefix || '') + '-' + dmg, 'bot', kind || 'dmg');
      SFX.hit();
      flashArena();
    }

    function hitYou(dmg) {
      s.you = Math.max(0, s.you - dmg);
      refreshBars();
      pop('-' + dmg, 'you', 'dmg');
      SFX.hit();
    }

    function finish(win, byIppon) {
      s.over = true;
      s.busy = false;
      setControls(false);
      ipponBtn.hidden = true;
      if (win) {
        fBot.classList.add('ko');
        SFX.win();
        log(byIppon ? '⚡ ИППОН! Один точный удар — и чистая победа!' : '🏆 Нокаут! Соперник повержен, татами твоё!');
        root.insertAdjacentHTML('beforeend',
          '<div class="penalty-actions" id="duel-actions">' +
            '<button class="btn btn-primary btn-block" type="button" id="duel-next">Дальше → Локация №5</button>' +
          '</div>');
        var next = $('#duel-next', root);
        next.addEventListener('click', function () {
          SFX.tap();
          onWin();
        });
        setTimeout(function () {
          if (next && next.scrollIntoView) next.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 120);
      } else {
        fYou.classList.add('ko');
        log('😵 Ты пропустила слишком много ударов. Но настоящие чемпионы не сдаются — попробуй реванш!');
        root.insertAdjacentHTML('beforeend',
          '<div class="penalty-actions" id="duel-actions">' +
            '<button class="btn btn-red btn-block" type="button" id="duel-retry">🔄 Реванш</button>' +
          '</div>');
        var retry = $('#duel-retry', root);
        retry.addEventListener('click', function () {
          SFX.tap();
          resetGame();
        });
        setTimeout(function () {
          if (retry && retry.scrollIntoView) retry.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 120);
      }
    }

    function removeActions() {
      var box = $('#duel-actions', root);
      if (box && box.parentNode) box.parentNode.removeChild(box);
    }

    function afterTurn() {
      if (s.you <= 0) { finish(false); return; }
      if (s.bot <= 0) { finish(true); return; }
      s.busy = false;
      ipponBtn.hidden = !(s.bot <= IPPON_AT);
      setControls(true);
    }

    function playerAttack() {
      if (s.busy || s.over) return;
      s.busy = true;
      s.round++;
      setControls(false);
      var botAttacks = Math.random() < BOT_ATTACK_P;
      anim(fYou, 'strike', 430);

      if (botAttacks) {
        var dmgOut = rand(12, 19);
        var dmgIn = rand(11, 18);
        setTimeout(function () {
          anim(fBot, 'hit', 400);
          hitBot(dmgOut, '', 'dmg');
        }, 170);
        setTimeout(function () {
          anim(fBot, 'strike', 430);
        }, 340);
        setTimeout(function () {
          anim(fYou, 'hit', 400);
          hitYou(dmgIn);
          if (s.you > 0 && s.bot > 0) {
            log('Размен ударами: ты сняла ' + dmgOut + ' HP, соперник — ' + dmgIn + ' HP.');
          }
        }, 530);
        setTimeout(afterTurn, 1250);
      } else {
        var dmgBlocked = rand(5, 9);
        setTimeout(function () {
          anim(fBot, 'hit', 320);
          hitBot(dmgBlocked, '🛡', 'dmg');
          if (s.bot > 0) {
            log('Соперник прикрылся блоком — удар прошёл частично: ' + dmgBlocked + ' урона.');
          }
        }, 170);
        setTimeout(afterTurn, 980);
      }
    }

    function playerDodge() {
      if (s.busy || s.over) return;
      s.busy = true;
      s.round++;
      setControls(false);
      var botAttacks = Math.random() < BOT_ATTACK_P;
      anim(fYou, 'dodge', 430);

      if (botAttacks) {
        var dmgCounter = rand(8, 13);
        setTimeout(function () {
          anim(fBot, 'strike', 430);
          pop('МИМО!', 'bot', 'miss');
          SFX.miss();
        }, 160);
        setTimeout(function () {
          anim(fYou, 'strike', 430);
        }, 470);
        setTimeout(function () {
          anim(fBot, 'hit', 380);
          hitBot(dmgCounter, '', 'dmg');
          if (s.bot > 0) {
            log('Уворот сработал! Контратака: ' + dmgCounter + ' урона.');
          }
        }, 640);
        setTimeout(afterTurn, 1260);
      } else {
        setTimeout(function () {
          anim(fBot, 'dodge', 420);
          pop('ЖДЁТ…', 'bot', 'miss');
          log('Соперник выжидает. Урона нет, но и ты не пострадала.');
        }, 180);
        setTimeout(afterTurn, 920);
      }
    }

    function ippon() {
      if (s.busy || s.over || s.bot > IPPON_AT || s.bot <= 0) return;
      s.busy = true;
      setControls(false);
      ipponBtn.hidden = true;
      SFX.kick();
      anim(fYou, 'strike', 460);
      setTimeout(function () {
        flashArena();
        anim(fBot, 'hit', 460);
        pop('ИППОН!', 'bot', 'dmg');
        hitBot(Math.max(1, s.bot), '', 'dmg');
      }, 200);
      setTimeout(function () {
        finish(true, true);
      }, 820);
    }

    function resetGame() {
      s.you = YOU_MAX;
      s.bot = BOT_MAX;
      s.busy = false;
      s.over = false;
      s.round = 0;
      [fYou, fBot].forEach(function (f) {
        f.classList.remove('ko', 'hit', 'strike', 'dodge');
      });
      removeActions();
      ipponBtn.hidden = true;
      ipponBtn.disabled = false;
      refreshBars();
      log('Бой начался! Выбирай действие: «Удар» или «Увернуться».');
      setControls(true);
    }

    attackBtn.addEventListener('click', playerAttack);
    dodgeBtn.addEventListener('click', playerDodge);
    ipponBtn.addEventListener('click', ippon);

    refreshBars();
  }

  /* =========================================================
     Этап 5. Финал: Кубок, подсказка, фото и поздравление
     ========================================================= */

  function renderFinal(app) {
    app.innerHTML =
      '<section class="screen final-screen" data-screen="final">' +
        '<div class="card final-hero">' +
          '<div class="trophy" aria-hidden="true">🏆</div>' +
          '<p class="eyebrow" style="justify-content:center"><span class="dot"></span>Кубок Деда Мороза твой!</p>' +
          '<h2>Победа! Все 5 матчей пройдены!</h2>' +
          '<p class="lead">Ты забила три гола Деду Морозу, сфотографировала кота, набила носочный клубок и победила на татами. Ты — настоящая чемпионка! 🥇</p>' +
          '<div class="hint-final" role="note">Вернись к Локации №1 и найди розовый подарок за чёрной коробкой!</div>' +
        '</div>' +
        '<div class="card greeting">' +
          '<p class="hand" style="font-size:30px;margin-bottom:8px">С Новым годом, сестрёнка! ✨</p>' +
          '<p>Ты не просто разгадала все коды — ты прошла настоящий турнир: била пенальти как чемпионка, охотилась за котом, крутила носки и победила на татами. Я очень тобой горжусь!</p>' +
          '<p>Пусть в новом году тебе покоряются любые вершины, тренировки приносят радость, а рядом всегда будут друзья и близкие. Мечтай смело и никогда не сдавайся — у тебя всё получится!</p>' +
          '<p>Ну а теперь — беги за подарком! 🎁</p>' +
          '<p class="sign">Твой брат ❤</p>' +
        '</div>' +
      '</section>';
  }

  /* =========================================================
     Снег и праздничный салют (canvas)
     ========================================================= */

  var reduceMotion = false;
  try {
    reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (err) { reduceMotion = false; }

  function setupCanvas(canvas) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(1, window.innerWidth);
    var h = Math.max(1, window.innerHeight);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w: w, h: h, ctx: ctx };
  }

  /* ---------- Снег ---------- */

  var snow = { canvas: null, ctx: null, w: 0, h: 0, flakes: [], raf: 0, last: 0 };

  function initSnow() {
    snow.canvas = document.getElementById('snow');
    if (!snow.canvas || reduceMotion) return;
    resizeSnow();
    snow.last = 0;
    snow.raf = requestAnimationFrame(snowLoop);
  }

  function resizeSnow() {
    if (!snow.canvas || reduceMotion) return;
    var s = setupCanvas(snow.canvas);
    snow.ctx = s.ctx;
    snow.w = s.w;
    snow.h = s.h;
    var count = Math.min(80, Math.round((s.w * s.h) / 24000));
    snow.flakes = [];
    for (var i = 0; i < count; i++) {
      snow.flakes.push(makeFlake(true));
    }
  }

  function makeFlake(anywhere) {
    return {
      x: Math.random() * snow.w,
      y: anywhere ? Math.random() * snow.h : -10,
      r: 1 + Math.random() * 2.2,
      vy: 0.25 + Math.random() * 0.7,
      sway: 14 + Math.random() * 26,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 0.9,
      alpha: 0.25 + Math.random() * 0.55
    };
  }

  function snowLoop(ts) {
    if (!snow.ctx) return;
    var dt = snow.last ? Math.min(2.5, (ts - snow.last) / 16.667) : 1;
    snow.last = ts;
    var ctx = snow.ctx;
    ctx.clearRect(0, 0, snow.w, snow.h);
    for (var i = 0; i < snow.flakes.length; i++) {
      var f = snow.flakes[i];
      f.phase += 0.012 * f.speed * dt;
      f.y += f.vy * f.speed * dt * 1.6;
      var x = f.x + Math.sin(f.phase) * f.sway;
      if (f.y > snow.h + 12) {
        snow.flakes[i] = makeFlake(false);
        snow.flakes[i].x = Math.random() * snow.w;
        continue;
      }
      ctx.beginPath();
      ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,' + f.alpha + ')';
      ctx.fill();
    }
    snow.raf = requestAnimationFrame(snowLoop);
  }

  /* ---------- Салют ---------- */

  var fx = { canvas: null, ctx: null, w: 0, h: 0, parts: [], raf: 0, running: false, endAt: 0, nextAt: 0 };

  var FX_COLORS = ['#f6c453', '#ffe08a', '#ff5a66', '#e63946', '#7fe3ff', '#9dffbf', '#ffffff', '#ff9ad5'];
  var CONFETTI_COLORS = ['#f6c453', '#e63946', '#7fe3ff', '#9dffbf', '#ff9ad5', '#ffffff', '#ffe08a'];

  function fxBurst(x, y, big) {
    var color = FX_COLORS[Math.floor(Math.random() * FX_COLORS.length)];
    var alt = FX_COLORS[Math.floor(Math.random() * FX_COLORS.length)];
    var count = big ? 56 : 30 + Math.floor(Math.random() * 18);
    for (var i = 0; i < count; i++) {
      var a = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      var sp = (big ? 2.2 : 1.4) + Math.random() * (big ? 3.6 : 3.0);
      fx.parts.push({
        type: 'spark',
        x: x, y: y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        gravity: 0.045,
        drag: 0.982,
        life: 1,
        decay: 0.011 + Math.random() * 0.012,
        size: 1.5 + Math.random() * 1.9,
        color: Math.random() < 0.24 ? '#fff7e8' : (Math.random() < 0.5 ? color : alt)
      });
    }
    var conf = big ? 26 : 12;
    for (var j = 0; j < conf; j++) {
      fx.parts.push({
        type: 'confetti',
        x: x + (Math.random() - 0.5) * 50,
        y: y + (Math.random() - 0.5) * 20,
        vx: (Math.random() - 0.5) * 4.2,
        vy: -1.2 - Math.random() * 3.2,
        gravity: 0.06,
        drag: 0.99,
        life: 1,
        decay: 0.0055 + Math.random() * 0.006,
        w: 4 + Math.random() * 4,
        h: 6 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.34,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]
      });
    }
  }

  function fxLoop(ts) {
    if (!fx.running) return;
    var ctx = fx.ctx;
    ctx.clearRect(0, 0, fx.w, fx.h);

    if (ts >= fx.nextAt && ts < fx.endAt) {
      var big = Math.random() < 0.28;
      fxBurst(fx.w * (0.14 + Math.random() * 0.72), fx.h * (0.12 + Math.random() * 0.4), big);
      fx.nextAt = ts + 240 + Math.random() * 420;
      if (Math.random() < 0.35) {
        // двойной залп
        fxBurst(fx.w * (0.2 + Math.random() * 0.6), fx.h * (0.14 + Math.random() * 0.34), false);
      }
    }

    for (var i = fx.parts.length - 1; i >= 0; i--) {
      var p = fx.parts[i];
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0 || p.y > fx.h + 30) {
        fx.parts.splice(i, 1);
        continue;
      }
      if (p.type === 'spark') {
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.5 + p.life * 0.6), 0, Math.PI * 2);
        ctx.fill();
      } else {
        p.rot += p.vr;
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 2.2));
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * (0.55 + 0.45 * Math.abs(Math.cos(p.rot))));
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;

    if (ts >= fx.endAt && fx.parts.length === 0) {
      fx.running = false;
      ctx.clearRect(0, 0, fx.w, fx.h);
      return;
    }
    fx.raf = requestAnimationFrame(fxLoop);
  }

  function celebrate() {
    fx.canvas = document.getElementById('fx');
    if (!fx.canvas) return;
    fx.canvas.style.display = 'block';
    var s = setupCanvas(fx.canvas);
    fx.ctx = s.ctx;
    fx.w = s.w;
    fx.h = s.h;

    if (reduceMotion) {
      // Без анимации — короткая праздничная вспышка не нужна, просто оставляем экран финала.
      return;
    }

    cancelAnimationFrame(fx.raf);
    fx.parts = [];
    fx.running = true;
    var now = (window.performance && performance.now) ? performance.now() : Date.now();
    fx.endAt = now + 9000;
    fx.nextAt = now;
    // стартовый залп
    fxBurst(fx.w * 0.5, fx.h * 0.26, true);
    fxBurst(fx.w * 0.22, fx.h * 0.36, false);
    fxBurst(fx.w * 0.78, fx.h * 0.36, false);
    fx.raf = requestAnimationFrame(fxLoop);
  }

  function stopCelebrate() {
    fx.running = false;
    cancelAnimationFrame(fx.raf);
    fx.parts = [];
    if (fx.ctx) fx.ctx.clearRect(0, 0, fx.w, fx.h);
  }

  /* =========================================================
     Сброс прогресса (скрытая кнопка), звук, запуск
     ========================================================= */

  var resetClicks = 0;
  var resetTimer = 0;

  function openResetModal() {
    var modal = $('#reset-modal');
    if (!modal) return;
    modal.removeAttribute('hidden');
    var cancel = $('#reset-cancel');
    if (cancel) cancel.focus();
  }

  function closeResetModal() {
    var modal = $('#reset-modal');
    if (modal) modal.setAttribute('hidden', '');
  }

  function confirmReset() {
    stopCelebrate();
    try { localStorage.removeItem(STORAGE_KEY); } catch (err) { /* ignore */ }
    var keepSound = state.sound;
    state = { stage: 0, hints: {}, sound: keepSound };
    saveState();
    closeResetModal();
    resetClicks = 0;
    render();
    scrollTop();
  }

  function bindGlobal() {
    var soundBtn = $('#sound-toggle');
    function paintSound() {
      if (!soundBtn) return;
      soundBtn.textContent = state.sound ? '🔊' : '🔇';
      soundBtn.setAttribute('aria-pressed', state.sound ? 'true' : 'false');
      soundBtn.setAttribute('aria-label', state.sound ? 'Выключить звук' : 'Включить звук');
      soundBtn.title = state.sound ? 'Звук включён' : 'Звук выключен';
    }
    paintSound();
    if (soundBtn) {
      soundBtn.addEventListener('click', function () {
        state.sound = !state.sound;
        saveState();
        paintSound();
        if (state.sound) SFX.tap();
      });
    }

    // Скрытая кнопка сброса: 5 быстрых нажатий на снежинку в подвале
    var dot = $('#reset-dot');
    if (dot) {
      dot.addEventListener('click', function () {
        resetClicks++;
        dot.classList.add('pulse');
        clearTimeout(dot._pulse);
        dot._pulse = setTimeout(function () { dot.classList.remove('pulse'); }, 260);
        clearTimeout(resetTimer);
        resetTimer = setTimeout(function () { resetClicks = 0; }, 2600);
        if (resetClicks >= 5) {
          resetClicks = 0;
          clearTimeout(resetTimer);
          openResetModal();
        }
      });
    }

    var cancelBtn = $('#reset-cancel');
    var confirmBtn = $('#reset-confirm');
    if (cancelBtn) cancelBtn.addEventListener('click', function () { SFX.tap(); closeResetModal(); });
    if (confirmBtn) confirmBtn.addEventListener('click', confirmReset);
    var modal = $('#reset-modal');
    if (modal) {
      modal.addEventListener('click', function (ev) {
        if (ev.target && ev.target.getAttribute && ev.target.getAttribute('data-close-modal') !== null) {
          closeResetModal();
        }
      });
    }
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' || ev.key === 'Esc') closeResetModal();
    });

    window.addEventListener('resize', function () {
      resizeSnow();
      if (fx.running && fx.canvas) {
        var s = setupCanvas(fx.canvas);
        fx.ctx = s.ctx;
        fx.w = s.w;
        fx.h = s.h;
      }
    });
  }

  function init() {
    bindGlobal();
    initSnow();
    render();
    if (state.stage === FINAL_STAGE) {
      // Если страницу обновили на финале — салют запускается заново.
      setTimeout(celebrate, 350);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
