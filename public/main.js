document.addEventListener('DOMContentLoaded', () => {
  Telegram.WebApp.ready();
  const user = Telegram.WebApp.initDataUnsafe.user;

  if (user?.username) {
    document.getElementById('user-info').textContent = `@${user.username}`;
  }

  const introLogo = document.getElementById('intro-logo');
  const container = document.querySelector('.container');
  setTimeout(() => introLogo.classList.add('animate'), 300);
  setTimeout(() => {
    introLogo.style.display = 'none';
    document.getElementById('main-logo').classList.remove('hidden');
    container.classList.add('fade-in');
  }, 1000);

  fetch('/api/combos')
    .then(res => res.json())
    .then(data => renderCombos(data))
    .catch(err => {
      document.getElementById('result').innerHTML = "❌ Ошибка загрузки наборов";
      console.error(err);
    });

  function renderCombos(sets) {
    const resultEl = document.getElementById('result');
    resultEl.innerHTML = '';

    sets.forEach(set => {
      const dishesHTML = set.Блюда.map(b => {
        const ingr = b.Ингредиенты.map(i => {
          const links = productMap[i.Продукт] || [`https://5ka.ru/search/?value=${encodeURIComponent(i.Продукт)}`];
          return `• ${i.Продукт} — ${i.Количество} (<a href="${links[0]}" target="_blank">купить</a>)`;
        }).join('<br>');

        return `<p><strong>${b.Название}</strong><br>${ingr}<br><em>${b.Рецепт}</em></p>`;
      }).join('<hr>');

      resultEl.innerHTML += `
        <div class="combo-card">
          <h3>${set.Название}</h3>
          <p>📅 ${set.Дни} дней</p>
          <p>💰 ${set["Общая цена"]} ₽</p>
          <div>${dishesHTML}</div>
        </div>
      `;
    });
  }
});