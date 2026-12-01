<script>
  // Валюты и коды стран для флагов
  const flags = {
    USD: 'us', EUR: 'eu', GBP: 'gb', JPY: 'jp', SGD: 'sg',
    CNY: 'cn', INR: 'in', AUD: 'au', CAD: 'ca', CHF: 'ch',
    TRY: 'tr', RUB: 'ru', KZT: 'kz', KGS: 'kg', AED: 'ae'
  };

  let fromCode = 'SGD';   // верхняя валюта
  let toCode = 'USD';     // нижняя валюта
  let rates = {};         // курсы

  // Короткое имя, чтобы не писать длинное document.getElementById
  function get(id) {
    return document.getElementById(id);
  }

  // Ссылка на флаг для CSS-фона
  function flagUrl(code) {
    return 'url(https://flagcdn.com/' + flags[code] + '.svg)';
  }

  // 1. Показать флаги и коды валют
  function show() {
    get('fromBall').style.backgroundImage = flagUrl(fromCode);
    get('toBall').style.backgroundImage = flagUrl(toCode);
    get('fromName').textContent = fromCode + ' ▾';
    get('toName').textContent = toCode + ' ▾';
  }

  // 2. Посчитать результат
  function convert() {
    const rate = rates[toCode];
    if (!rate) return;   // курсов ещё нет, считать нечего

    get('result').textContent = (get('amount').value * rate).toFixed(2);
    get('rate').textContent = '1 ' + fromCode + ' = ' + rate.toFixed(4) + ' ' + toCode;
  }

  // 3. Загрузить курсы из интернета
  async function getRates() {
    const response = await fetch('https://open.er-api.com/v6/latest/' + fromCode);
    const data = await response.json();
    rates = data.rates;
    convert();
  }

  // 4. Список валют сверху: пункт на каждую валюту
  for (const code in flags) {
    const item = document.createElement('div');
    item.className = 'item';
    item.innerHTML =
      '<div class="countryball" style="background-image:' + flagUrl(code) + '"></div>' +
      '<div class="countryname">' + code + '</div>';

    item.onclick = function () {
      fromCode = code;
      get('fromList').style.display = 'none';
      show();
      getRates();   // верхняя валюта сменилась: нужны новые курсы
    };

    get('fromList').appendChild(item);
  }

  // 5. Список валют снизу: то же самое
  for (const code in flags) {
    const item = document.createElement('div');
    item.className = 'item';
    item.innerHTML =
      '<div class="countryball" style="background-image:' + flagUrl(code) + '"></div>' +
      '<div class="countryname">' + code + '</div>';

    item.onclick = function () {
      toCode = code;
      get('toList').style.display = 'none';
      show();
      convert();    // курсы уже есть, просто пересчитываем
    };

    get('toList').appendChild(item);
  }

  // 6. Нажали на флаг: открыть список
  get('fromHead').onclick = function () {
    get('toList').style.display = 'none';
    get('fromList').style.display = 'block';
  };

  get('toHead').onclick = function () {
    get('fromList').style.display = 'none';
    get('toList').style.display = 'block';
  };

  // 7. Нажали в другом месте: закрыть списки
  document.onclick = function (event) {
    if (!event.target.closest('.pick')) {
      get('fromList').style.display = 'none';
      get('toList').style.display = 'none';
    }
  };

  // 8. Ввели сумму: пересчитать
  get('amount').oninput = convert;

  // 9. Кнопка обмена: поменять валюты местами
  get('swap').onclick = function () {
    const temp = fromCode;
    fromCode = toCode;
    toCode = temp;
    show();
    getRates();
  };

  // Старт
  show();
  getRates();
</script>