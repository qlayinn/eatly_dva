// Глобальные переменные
let telegramId = null;
let requestCount = 0;
const maxRequests = 3;
let platform = null;

// Обработчики сегментов
document.querySelectorAll(".segment").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.parentElement.querySelectorAll(".segment").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

// Счётчики: человек
document.getElementById("plus").onclick = () => {
  let count = parseInt(document.getElementById("people-count").textContent);
  if (count < 10) document.getElementById("people-count").textContent = count + 1;
};
document.getElementById("minus").onclick = () => {
  let count = parseInt(document.getElementById("people-count").textContent);
  if (count > 1) document.getElementById("people-count").textContent = count - 1;
};

// Счётчики: дни
document.getElementById("days-plus").onclick = () => {
  let count = parseInt(document.getElementById("days-count").textContent);
  if (count < 7) document.getElementById("days-count").textContent = count + 1;
};
document.getElementById("days-minus").onclick = () => {
  let count = parseInt(document.getElementById("days-count").textContent);
  if (count > 1) document.getElementById("days-count").textContent = count - 1;
};

// Счётчики: приёмов пищи
document.getElementById("meals-plus").onclick = () => {
  let count = parseInt(document.getElementById("meals-count").textContent);
  if (count < 5) document.getElementById("meals-count").textContent = count + 1;
};
document.getElementById("meals-minus").onclick = () => {
  let count = parseInt(document.getElementById("meals-count").textContent);
  if (count > 1) document.getElementById("meals-count").textContent = count - 1;
};

// Генерация меню
document.getElementById("generate").addEventListener("click", async () => {
  if (!telegramId) {
    alert("⚠ Использование доступно только через Telegram Mini App");
    return;
  }

  const goal = document.querySelector(".segment[data-goal].active")?.dataset.goal || "мозг";
  const cuisine = document.getElementById("cuisine").value;
  const people = document.getElementById("people-count").textContent;
  const days = document.getElementById("days-count").textContent;
  const meals = document.getElementById("meals-count").textContent;
  const allergies = document.getElementById("allergies").value.trim();

  let prompt = `
  Составь полезное меню строго на ${days} дней, ровно по ${meals} приёмов пищи в день (не больше и не меньше), 
  ровно для ${people} человек, строго в стиле ${cuisine} кухни, с акцентом на здоровье ${goal}. 
  Ответ уложи в 200 токенов. 
  В начале сообщения уведомляешь какие вводные получил
  Формат строго такой:
  
  День 1
  Прием пищи 1: Название блюда
  Ингредиенты: 1. продукт — количество, 2. продукт — количество, ...
  Рецепт: Краткое описание приготовления
  
  ...
   И такая структура на каждый день. Не применяй форматирование (*, **, -).
  `;
  
  if (allergies) {
    prompt += ` Исключи продукты: ${allergies}.`;
  }

  document.getElementById("result").innerText = "⏳ Генерация...";
  document.getElementById("products").innerHTML = "";
  document.getElementById("product-links").style.display = "none";
  document.getElementById("store-buttons").style.display = "none";

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, initData: Telegram.WebApp.initData })
    });

    if (!response.ok) {
      const error = await response.json();
      if (response.status === 403 && error.error === 'No free requests left') {
        document.getElementById("payment-button").style.display = "block";
        document.getElementById("result").innerText = "У вас закончились бесплатные запросы. Оформите подписку для безлимитного доступа.";
        return;
      }
      throw new Error(error.error || "Ошибка API");
    }

    const data = await response.json();
    document.getElementById("result").innerText = data.result;
    document.getElementById("store-buttons").style.display = "block";

    await updateRemaining();
  } catch (error) {
    console.error("Ошибка генерации:", error);
    document.getElementById("result").innerText = "❌ Ошибка при генерации ответа: " + error.message;
  }
});

// Остальной код (подписка, init, updateRemaining, searchStore) — без изменений

// ...

// Инициализация при загрузке
window.onload = async () => {
  if (window.Telegram && Telegram.WebApp) {
    Telegram.WebApp.ready();
    platform = Telegram.WebApp.platform;

    const user = Telegram.WebApp.initDataUnsafe?.user;
    
    if (user && user.id) {
      telegramId = user.id;
      document.getElementById("user-info").textContent = `👤 @${user.username || "id" + user.id}`;

      // Подгружаем данные подписки
      try {
        const response = await fetch("/api/check-subscription", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ initData: Telegram.WebApp.initData })
        });

        const data = await response.json();
        requestCount = data.requestCount || 0;
        await updateRemaining();

        if (requestCount >= maxRequests && !data.access) {
          document.getElementById("payment-button").style.display = "block";
        }
      } catch (err) {
        console.error("Ошибка получения данных:", err);
        requestCount = 0;
        await updateRemaining();
      }

    } else {
      // Нет Telegram-пользователя — блокируем
      const generateBtn = document.getElementById("generate");
      generateBtn.disabled = true;
      generateBtn.innerHTML = `<a href="https://t.me/eatly_robot" target="_blank" style="color:white;text-decoration:none;">🔒 Доступно только в Telegram (@eatly_robot)</a>`;
    }

  } else {
    // Не Telegram WebApp — блокируем
    document.getElementById("generate").disabled = true;
    document.getElementById("generate").innerText = "Откройте в Telegram";
  }

  if (isPremium()) {
    document.getElementById("payment-button").style.display = "none";
    updateRemaining();
  }
};

// Хранилище
function saveRequestCount() {
  if (telegramId) {
    localStorage.setItem("user_" + telegramId, JSON.stringify({ requests: requestCount }));
  }
}

async function updateRemaining() {
  const el = document.getElementById("remaining");
  if (el) {
    // Проверяем статус подписки в БД
    fetch("/api/check-subscription", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ initData: Telegram.WebApp.initData })
    })
      .then(res => res.json())
      .then(data => {
        const hasAccess = data.access === true;
        
        if (hasAccess) {
          el.textContent = "∞";
          document.getElementById("payment-button").style.display = "none";
        } else {
          el.textContent = data.free_requests;
          if (data.free_requests <= 0) {
            document.getElementById("payment-button").style.display = "block";
          }
        }
      })
      .catch(err => {
        console.error("Ошибка проверки подписки:", err);
        el.textContent = "0";
      });
  }
}

function searchStore(store) {
  const text = document.getElementById("result").innerText.toLowerCase();
  const words = text.split(/\s+/).filter(w => w.length > 3);
  const unique = [...new Set(words)];

  const baseUrls = {
    metro: "https://online.metro-cc.ru/search?text=",
    samokat: "https://samokat.ru/search?value=",
    lenta: "https://lenta.com/search/"
  };

  const links = unique.map(word => {
    const url = baseUrls[store] + encodeURIComponent(word);
    return `<li><a href="${url}" target="_blank">${word}</a></li>`;
  }).join("");

  document.getElementById("products").innerHTML = links;
  document.getElementById("product-links").style.display = "block";
}