document.addEventListener('DOMContentLoaded', () => {
  // COUNTERS
  const peopleEl = document.getElementById('people-count');
  document.getElementById('plus').addEventListener('click', () => {
    let v = Number(peopleEl.textContent);
    if (v < 10) peopleEl.textContent = v + 1;
  });
  document.getElementById('minus').addEventListener('click', () => {
    let v = Number(peopleEl.textContent);
    if (v > 1) peopleEl.textContent = v - 1;
  });

  const daysEl = document.getElementById('days-count');
  document.getElementById('days-plus').addEventListener('click', () => {
    let v = Number(daysEl.textContent);
    if (v < 7) daysEl.textContent = v + 1;
  });
  document.getElementById('days-minus').addEventListener('click', () => {
    let v = Number(daysEl.textContent);
    if (v > 1) daysEl.textContent = v - 1;
  });

  const mealsEl = document.getElementById('meals-count');
  document.getElementById('meals-plus').addEventListener('click', () => {
    let v = Number(mealsEl.textContent);
    if (v < 5) mealsEl.textContent = v + 1;
  });
  document.getElementById('meals-minus').addEventListener('click', () => {
    let v = Number(mealsEl.textContent);
    if (v > 1) mealsEl.textContent = v - 1;
  });

  // FLATTEN PRODUCT MAP (с устранением дублей)
  const flatProductMap = {};
  const seen = new Set();
  for (const cat of Object.values(productMap)) {
    for (const [name, links] of Object.entries(cat)) {
      const key = name.toLowerCase();
      if (!seen.has(key)) {
        flatProductMap[key] = links;
        seen.add(key);
      }
    }
  }

  // Telegram init
  Telegram.WebApp.ready();
  const user = Telegram.WebApp.initDataUnsafe.user;
  const telegramId = user?.id || null;
  updateRemaining();

  if (user && user.username) {
    const userInfoEl = document.getElementById('user-info');
    userInfoEl.textContent = `@${user.username}`;
  }

  if (!telegramId) {
    const generateBtn = document.getElementById('generate');
    generateBtn.outerHTML = `
    <div style="max-width: 600px; margin: 12px auto 0;">
      <a href="https://t.me/eatly_robot" target="_blank" style="
        display: block;
        width: 100%;
        text-align: center;
        background: linear-gradient(to right, #00d283, #00a3e0);
        color: white;
        padding: 16px;
        border-radius: 20px;
        font-weight: 700;
        font-size: 18px;
        text-decoration: none;
        box-shadow: 0 6px 16px rgba(0, 171, 197, 0.35);
      ">Открыть @eatly_robot</a>
    </div>`;
  }

  document.getElementById('generate').addEventListener('click', onGenerate);

  async function onGenerate() {
    if (!telegramId) {
      alert("⚠ Использование доступно только через Telegram Mini App");
      return;
    }

    // Проверяем доступные запросы ДО генерации
    const subCheck = await fetch('/api/check-subscription', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ initData: Telegram.WebApp.initData })
    });
    const subData = await subCheck.json();

    if (!subData.access && subData.free_requests <= 0) {
      document.getElementById('result').innerText = 'Закончились бесплатные попытки 🥺';
      if (document.getElementById('ai-settings').style.display !== 'none') {
        document.getElementById('payment-button').style.display = 'block';
      }
      return;
    }

    const people = peopleEl.textContent;
    const days = daysEl.textContent;
    const meals = mealsEl.textContent;
    const allergies = document.getElementById('allergies').value.trim();

    let prompt = `
    Составь уникальное, разнообразное и полезное меню строго на ${days} дней, ровно по ${meals} приёмов пищи в день (не больше и не меньше),
    ровно для ${people} человек, с акцентом на сбалансированное питание.
    Каждый ответ должен быть уникальным даже при одинаковых вводных.
    Не начинай меню с одних и тех же ингредиентов в разных сессиях. Избегай частых повторов.
    Добавляй преимущественное распространенные, но и изредка менее ожидаемые продукты. 
    Ответ уложи в 200 токенов. 
    Формат строго такой:
    В начале обязательно список всех необходимых продуктов через запятую — только конкретные продукты, не обобщения типа "фрукты" или "мясо".
    Далее в таком виде:
    День 1
    Блюдо 1: Название
    Ингредиенты: 1. продукт — количество, 2. продукт — количество, ...
    Рецепт: кратко

    ...
    И такая структура на каждый день. Не применяй форматирование (*, **, -).
    `;
    if (allergies) prompt += ` Исключи продукты: ${allergies}.`;

    document.getElementById('result').innerText = '⏳ Генерация…';
    document.getElementById('store-buttons').style.display = 'none';
    document.getElementById('product-links').style.display = 'none';
    document.getElementById('payment-button').style.display = 'none';

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ prompt, initData: Telegram.WebApp.initData })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Ошибка API');

      document.getElementById('result').innerText = data.result;
      setupStoreButton(data.result.toLowerCase());
      await updateRemaining();
    } catch (e) {
      document.getElementById('result').innerText = '❌ ' + e.message;
      console.error(e);
    }
  }

  function setupStoreButton(text) {
    const html = [];
    const match = text.match(/необходимые продукты\s*:?\s*(.+?)\n/i);
    const raw = match ? match[1].split(',').map(p => p.trim().toLowerCase()) : [];

    const forcedOverrides = {
      'соль': 'соль',
      'вода': 'вода',
      'перец — по вкусу': 'черный перец',
      'перец по вкусу': 'черный перец',
      'соевый соус': 'соевый соус',
      'куриное филе': 'куриное филе'
    };

    const synonymMap = {
      'черный перец': ['перец черный', 'молотый перец', 'перец — по вкусу'],
      соль: ['соль поваренная', 'поваренная соль', 'соль — по вкусу'],
      вода: ['вода питьевая', 'питьевая вода', 'кипяченая вода'],
      томат: ['помидор', 'помидоры', 'томаты'],
      морковь: ['морковка', 'моркови'],
      перец: ['болгарский перец', 'перец болгарский', 'красный перец'],
      'оливковое масло': ['масло оливковое'],
      'подсолнечное масло': ['масло подсолнечное'],
      'сливочное масло': ['масло сливочное'],
      кабачок: ['кабачки'],
      огурец: ['огурцы'],
      банан: ['бананы'],
      яблоко: ['яблоки'],
      виноград: ['виноградина']
    };

    const normalize = str => str.toLowerCase().replace(/ё/g, 'е').replace(/[.,!?]/g, '').trim();
    const lemmatize = str => str.slice(0, Math.max(2, str.length - 2));
    const getAllForms = word => {
      const norm = normalize(word);
      for (const [base, forms] of Object.entries(synonymMap)) {
        if (base === norm || forms.includes(norm)) {
          return [base, ...forms];
        }
      }
      return [norm];
    };

    for (let product of raw) {
      product = product
        .replace(/[–—-]\s*\d+.*$/, '')
        .replace(/\b\d+\s*(шт\.?|грамм[а]?|г|кг|мл|л|ч\.л\.|ст\.л\.|по вкусу)?\b/gi, '')
        .replace(/[-–—]?\s*(по вкусу|для жарки)?$/i, '')
        .replace(/[.,!?]/g, '')
        .trim();

      const normalized = normalize(product);
      const root = lemmatize(normalized);
      const synonyms = getAllForms(normalized);
      let matchedKey = forcedOverrides[normalized] || null;

      if (!matchedKey) {
        for (const key of Object.keys(flatProductMap)) {
          const normKey = normalize(key);
          const keyRoot = lemmatize(normKey);
          if (
            normKey === normalized ||
            keyRoot === root ||
            synonyms.includes(normKey) ||
            synonyms.some(s => lemmatize(s) === keyRoot)
          ) {
            matchedKey = key;
            break;
          }
        }
      }

      if (!matchedKey) {
        for (const key of Object.keys(flatProductMap)) {
          const normKey = normalize(key);
          if (normalized.length > 5 && (normalized.includes(normKey) || normKey.includes(normalized))) {
            matchedKey = key;
            break;
          }
        }
      }

      if (matchedKey && flatProductMap[matchedKey]) {
        const [first, second] = flatProductMap[matchedKey];
        html.push(`<li><strong>${capitalize(product)}</strong>: <a href="${first}" target="_blank">Ссылка 1</a>${second ? `, <a href="${second}" target="_blank">Ссылка 2</a>` : ''}</li>`);
      } else {
        html.push(`<li><strong>${capitalize(product)}</strong>: <a href="https://5ka.ru/search/?value=${encodeURIComponent(product)}" target="_blank">Поиск</a></li>`);
      }
    }

    document.getElementById('store-buttons').innerHTML = `
      <button id="pyaterochkaBtn" class="pyaterochka-btn">🛒 Пятёрочка</button>
    `;
    document.getElementById('store-buttons').style.display = 'block';
    document.getElementById('pyaterochkaBtn').addEventListener('click', () => {
      document.getElementById('products').innerHTML = html.join('');
      document.getElementById('product-links').style.display = 'block';
      document.getElementById('product-links').scrollIntoView({ behavior: 'smooth' });
    });
  }

  function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  async function updateRemaining() {
    const el = document.getElementById('remaining');
    if (!el) return;
    fetch('/api/check-subscription', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ initData: Telegram.WebApp.initData })
    })
      .then(r => r.json())
      .then(data => {
        if (data.access) {
          el.textContent = '∞';
          document.getElementById('payment-button').style.display = 'none';
        } else {
          el.textContent = data.free_requests;
          // Кнопку оплаты будем показывать вручную внутри onGenerate при необходимости
          document.getElementById('payment-button').style.display = 'none';
        }
      })
      .catch(() => { el.textContent = '0'; });
  }

  document.getElementById("payment-button").addEventListener("click", async () => {
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          telegramId,
          initData: Telegram.WebApp.initData
        })
      });

      if (!res.ok) throw new Error("Ошибка при запуске оплаты");

      const data = await res.json();
      if (data.confirmation_url) {
        window.location.href = data.confirmation_url;
      } else {
        alert("❌ Не удалось получить ссылку на оплату");
      }
    } catch (err) {
      console.error("Ошибка оплаты:", err);
      alert("❌ Ошибка при создании платежа");
    }
  });
  const introLogo = document.getElementById('intro-logo');
  const container = document.querySelector('.container');

  // Анимация: логотип съезжает в угол
  setTimeout(() => {
    introLogo.classList.add('animate');
  }, 300);

  // Показ интерфейса
  setTimeout(() => {
    introLogo.style.display = 'none'; // скрываем центрированный логотип
    document.getElementById('main-logo').classList.remove('hidden'); // показываем обычный
    container.classList.add('fade-in');
  
    document.querySelectorAll('.container > *').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  }, 1000);
  let comboDishes = [];

  fetch('/combo_dishes.json')
    .then(res => res.json())
    .then(data => {
      comboDishes = data;
    });

  document.getElementById('combo').addEventListener('click', () => {
    if (!comboDishes.length) {
      alert('Блюда ещё загружаются…');
      return;
    }

    const random = comboDishes[Math.floor(Math.random() * comboDishes.length)];
    const ingredients = random["Ингредиенты"].map(i => `• ${i["Продукт"]} — ${i["Количество"]}`).join('\n');
    const text = `🍽 ${random["Название"]}\n\nИнгредиенты:\n${ingredients}\n\n💰 Цена: ${random["Общая цена"]}₽\n⏱ Время: ${random["Время приготовления"]}\n\n📋 ${random["Способ приготовления"]}`;

    document.getElementById('description').style.display = 'none';
    document.getElementById('ai-settings').style.display = 'none';
    document.getElementById('result').style.display = 'block'; // показать блок
    document.getElementById('result').innerText = text;
    document.getElementById('store-buttons').style.display = 'none';
    document.getElementById('product-links').style.display = 'none';
  });

  document.getElementById('open-ai').addEventListener('click', () => {
    document.getElementById('description').style.display = 'none';
    document.getElementById('ai-settings').style.display = 'block';
    document.getElementById('result').innerText = ''; // очистить старый результат
    document.getElementById('store-buttons').style.display = 'none';
    document.getElementById('product-links').style.display = 'none';

    document.getElementById('combo').addEventListener('click', () => {
    document.getElementById('description').style.display = 'none';
    document.getElementById('ai-settings').style.display = 'none';

    if (!comboDishes.length) {
      alert('Блюда ещё загружаются…');
      return;
    }

    const random = comboDishes[Math.floor(Math.random() * comboDishes.length)];
    const ingredients = random["Ингредиенты"].map(i => `• ${i["Продукт"]} — ${i["Количество"]}`).join('\n');
    const text = `🍽 ${random["Название"]}\n\nИнгредиенты:\n${ingredients}\n\n💰 Цена: ${random["Общая цена"]}₽\n⏱ Время: ${random["Время приготовления"]}\n\n📋 ${random["Способ приготовления"]}`;

    const resultEl = document.getElementById('result');
    resultEl.innerText = text;
    resultEl.scrollIntoView({ behavior: 'smooth' });

    document.getElementById('store-buttons').style.display = 'none';
    document.getElementById('product-links').style.display = 'none';

  });
});
})