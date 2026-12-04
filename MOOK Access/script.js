const courseModules = [
  {
    num: "Модуль 01.",
    title: "Введение в СУБД MS Access и создание таблиц",
    theoryTitle: "Лекция 1. Архитектура реляционных баз данных и проектирование таблиц",
    theory: `
      <p style="margin-bottom:10px;"><b>1. Понятие базы данных и СУБД.</b> База данных (БД) — это организованная структура, предназначенная для хранения, изменения и обработки взаимосвязанной информации. Система управления базами данных (СУБД) Microsoft Access является настольной реляционной СУБД, в которой все данные хранятся в виде двумерных связанных таблиц.</p>
      <p style="margin-bottom:10px;"><b>2. Основные объекты MS Access:</b></p>
      <ul style="margin-left:20px; margin-bottom:10px;">
        <li><b>Таблицы</b> — базовый объект, хранящий все данные. Состоит из <i>полей</i> (столбцов, определяющих атрибуты объекта) и <i>записей</i> (строк, содержащих сведения об одном экземпляре объекта).</li>
        <li><b>Запросы</b> — инструмент для выборки, фильтрации, сортировки и вычисления данных из одной или нескольких таблиц.</li>
        <li><b>Формы</b> — графический интерфейс для удобного ввода, просмотра и редактирования записей пользователями.</li>
        <li><b>Отчёты</b> — инструмент для форматирования, группировки и вывода итоговой информации на печать или в PDF.</li>
        <li><b>Макросы и модули (VBA)</b> — средства автоматизации повторяющихся операций.</li>
      </ul>
      <p style="margin-bottom:10px;"><b>3. Типы данных полей и первичный ключ.</b> При проектировании таблицы в режиме <i>Конструктора</i> каждому полю задаётся строгий тип данных: <b>Короткий текст</b> (до 255 символов), <b>Длинный текст</b>, <b>Числовой</b>, <b>Денежный</b>, <b>Дата и время</b>, <b>Логический</b> (Да/Нет) и <b>Счётчик</b> (автоматически генерирует уникальное целое число). Чтобы исключить дублирование строк, в каждой таблице назначается <b>Первичный ключ (Primary Key)</b> — поле или набор полей, однозначно определяющих каждую запись.</p>
    `,
    practiceTitle: "Практическая работа №1: «Проектирование таблиц»",
    practice: "1. Создайте БД «Библиотека.accdb».<br>2. Создайте таблицы «Книги» и «Читатели» в режиме Конструктора.<br>3. Назначьте ключевые поля и заполните по 5 записей.",
    quiz: [
      { q: "1. Какой тип данных автоматически присваивает уникальный номер новой записи?", opts: ["Числовой", "Счётчик", "Короткий текст"], ans: 1 },
      { q: "2. Как называется строка в таблице реляционной базы данных?", opts: ["Поле", "Запись", "Ключ"], ans: 1 },
      { q: "3. Как называется столбец в таблице MS Access?", opts: ["Поле", "Запись", "Форма"], ans: 0 },
      { q: "4. Какое расширение имеют файлы баз данных современных версий MS Access?", opts: [".xlsx", ".accdb", ".docx"], ans: 1 },
      { q: "5. Для чего нужен первичный ключ (Primary Key)?", opts: ["Для уникальной идентификации каждой записи", "Для шифрования паролем", "Для красоты таблицы"], ans: 0 }
    ]
  },
  {
    num: "Модуль 02.",
    title: "Схема данных и связи между таблицами",
    theoryTitle: "Лекция 2. Нормализация, типы связей и целостность данных",
    theory: `
      <p style="margin-bottom:10px;"><b>1. Зачем разделять данные на несколько таблиц?</b> Хранение всей информации в одной большой таблице приводит к избыточности (повторению одних и тех же данных) и аномалиям при обновлении или удалении. Процесс разбиения данных на логически связанные таблицы называется <b>нормализацией</b>.</p>
      <p style="margin-bottom:10px;"><b>2. Основные типы связей в MS Access:</b></p>
      <ul style="margin-left:20px; margin-bottom:10px;">
        <li><b>Один-ко-многим (1:∞)</b> — самый распространённый тип связи. Одной записи в главной таблице (например, «Читатель») может соответствовать множество записей в подчинённой таблице («Выдача_книг»). Связь строится между <i>Первичным ключом</i> главной таблицы и <i>Внешним ключом (Foreign Key)</i> подчинённой.</li>
        <li><b>Один-к-одному (1:1)</b> — каждой записи первой таблицы соответствует не более одной записи второй таблицы. Используется для разделения больших таблиц или защиты конфиденциальных полей.</li>
        <li><b>Многие-ко-многим (∞:∞)</b> — реализуется в реляционной модели только через создание третьей (промежуточной) связующей таблицы, содержащей внешние ключи обеих таблиц.</li>
      </ul>
      <p><b>3. Обеспечение целостности данных.</b> При настройке связи на вкладке <i>Работа с базами данных → Схема данных</i> включается флажок «Обеспечение целостности данных». Это не позволяет добавить в подчинённую таблицу запись с несуществующим ключом, а также защищает от случайного удаления записей, на которые ссылаются другие таблицы (либо включает <i>каскадное обновление и удаление</i>).</p>
    `,
    practiceTitle: "Практическая работа №2: «Схема данных»",
    practice: "1. Добавьте таблицу «Выдача_книг» с внешними ключами.<br>2. Откройте Работа с базами данных → Схема данных.<br>3. Установите связи «один-ко-многим» с проверкой целостности.",
    quiz: [
      { q: "1. Какой тип связи чаще всего используется между главной и подчинённой таблицами?", opts: ["Один-ко-многим", "Многие-ко-многим напрямую", "Без связи"], ans: 0 },
      { q: "2. На какой вкладке ленты MS Access находится кнопка «Схема данных»?", opts: ["Главная", "Работа с базами данных", "Внешние данные"], ans: 1 },
      { q: "3. Что обеспечивает параметр «Обеспечение целостности данных»?", opts: ["Автосохранение на флешку", "Запрет на удаление связанной записи и защиту от ошибок", "Увеличение шрифта"], ans: 1 },
      { q: "4. Как организуется связь «многие-ко-многим» в реляционной БД?", opts: ["Через промежуточную связующую таблицу", "Никак", "Одной стрелкой"], ans: 0 },
      { q: "5. Какие поля обычно связывают между двумя таблицами?", opts: ["Любые текстовые поля", "Первичный ключ одной и внешний ключ другой", "Только поля с датой"], ans: 1 }
    ]
  }
];
courseModules.push(
  {
    num: "Модуль 03.",
    title: "Конструктор запросов и основы SQL",
    theoryTitle: "Лекция 3. Запросы на выборку, вычисления и язык SQL",
    theory: `
      <p style="margin-bottom:10px;"><b>1. Назначение и виды запросов.</b> Запрос не хранит данные самостоятельно — он формирует виртуальную динамическую таблицу на основе актуальных данных из базовых таблиц. В MS Access различают <i>запросы на выборку</i>, <i>перекрёстные запросы</i>, <i>запросы с параметрами</i> и <i>запросы на изменение</i> (добавление, обновление, удаление).</p>
      <p style="margin-bottom:10px;"><b>2. Условия отбора и вычисляемые поля.</b> В бланке Конструктора запросов можно задавать логические критерии фильтрации (например, <code>&gt;= 85</code>, <code>Between #01.01.2025# And #31.12.2025#</code>, <code>Like "А*"</code>). Также поддерживаются вычисляемые поля формата <code>ЦенаСоСкидкой: [Цена] * 0.9</code> и итоговые агрегатные функции: <b>Sum</b> (сумма), <b>Avg</b> (среднее), <b>Count</b> (количество), <b>Min/Max</b>.</p>
      <p><b>3. Основы языка SQL.</b> Любой запрос в Access автоматически транслируется в код на языке структурированных запросов SQL. Базовая конструкция выборки состоит из четырёх ключевых операторов: <b>SELECT</b> (перечень выводимых полей), <b>FROM</b> (имя таблицы или объединения таблиц <code>JOIN</code>), <b>WHERE</b> (условие фильтрации строк) и <b>ORDER BY</b> (сортировка результата по возрастанию <code>ASC</code> или убыванию <code>DESC</code>).</p>
    `,
    practiceTitle: "Практическая работа №3: «Запросы на выборку»",
    practice: "1. Создайте запрос, выводящий книги, изданные после 2020 года.<br>2. Добавьте вычисляемое поле со скидкой 10%.<br>3. Проверьте SQL-код запроса.",
    quiz: [
      { q: "1. Какое ключевое слово в SQL задаёт условие фильтрации записей?", opts: ["SELECT", "FROM", "WHERE"], ans: 2 },
      { q: "2. Какой оператор SQL отвечает за выборку нужных полей?", opts: ["SELECT", "DELETE", "UPDATE"], ans: 0 },
      { q: "3. Какой символ в условии отбора заменяет любое количество символов (маска)?", opts: ["#", "*", "@"], ans: 1 },
      { q: "4. Какой оператор SQL сортирует результаты запроса?", opts: ["GROUP BY", "ORDER BY", "SORT BY"], ans: 1 },
      { q: "5. Хранит ли обычный запрос на выборку собственные данные отдельно от таблиц?", opts: ["Да, создаёт копию базы", "Нет, он динамически берёт данные из таблиц", "Только по пятницам"], ans: 1 }
    ]
  },
  {
    num: "Модуль 04.",
    title: "Создание пользовательских форм и макросов",
    theoryTitle: "Лекция 4. Проектирование экранных форм и автоматизация интерфейса",
    theory: `
      <p style="margin-bottom:10px;"><b>1. Роль форм в пользовательском приложении.</b> Непосредственная работа в таблицах неудобна и небезопасна для конечного пользователя. Формы позволяют создать понятный графический интерфейс для пошагового просмотра, поиска, добавления и редактирования записей с проверкой корректности вводимых значений.</p>
      <p style="margin-bottom:10px;"><b>2. Структура и элементы управления формы.</b> Форма состоит из трёх основных разделов: <i>Заголовок формы</i>, <i>Область данных</i> (где размещаются поля) и <i>Примечание формы</i>. На форму помещаются интерактивные элементы управления: <b>Поле</b> (для привязки к данным таблицы), <b>Надпись</b> (статический текст), <b>Поле со списком (ComboBox)</b> для выбора значений из связанной таблицы и <b>Кнопка</b> для запуска действий.</p>
      <p><b>3. Подчинённые формы и макросы.</b> Для работы со связью «один-ко-многим» используют <b>подчинённые формы</b> — например, в верхней части отображается карточка читателя, а в нижней таблице показываются все выданные ему книги. Автоматизация навигации (переход к следующей записи, сохранение, открытие отчётов) реализуется с помощью встроенного конструктора <b>макросов</b> без необходимости писать сложный программный код.</p>
    `,
    practiceTitle: "Практическая работа №4: «Форма ввода данных»",
    practice: "1. Создайте форму для таблицы «Читатели» с подчинённой формой выданных книг.<br>2. Добавьте кнопки «Добавить запись» и «Сохранить».<br>3. Настройте главную кнопочную форму.",
    quiz: [
      { q: "1. Для чего предназначены формы в MS Access?", opts: ["Только для печати", "Для удобного ввода и редактирования данных", "Для резервных копий"], ans: 1 },
      { q: "2. Как называется форма, встроенная внутрь другой формы (для связанных таблиц)?", opts: ["Подчинённая форма", "Скрытая форма", "Макроформа"], ans: 0 },
      { q: "3. Какой элемент управления удобнее всего использовать для выбора значения из справочника?", opts: ["Надпись", "Поле со списком", "Линия"], ans: 1 },
      { q: "4. Для чего в формах используют макросы?", opts: ["Для автоматизации действий при нажатии кнопок", "Для сжатия картинок", "Для проверки орфографии"], ans: 0 },
      { q: "5. В каком режиме настраивают расположение кнопок и полей на форме?", opts: ["Режим таблицы", "Режим Конструктора / Макета", "Режим SQL"], ans: 1 }
    ]
  },
  {
    num: "Модуль 05.",
    title: "Генерация отчётов и защита итоговой БД",
    theoryTitle: "Лекция 5. Построение отчётов, аналитические итоги и экспорт данных",
    theory: `
      <p style="margin-bottom:10px;"><b>1. Отличие отчётов от форм.</b> Если формы предназначены для интерактивной работы на экране, то <b>отчёты</b> служат для структурирования, оформления и вывода информации на печать или в электронные документы (PDF, XPS). Редактировать данные внутри отчёта невозможно.</p>
      <p style="margin-bottom:10px;"><b>2. Разделы отчёта в режиме Конструктора:</b></p>
      <ul style="margin-left:20px; margin-bottom:10px;">
        <li><b>Заголовок отчёта</b> — печатается один раз в самом начале документа (название, логотип, дата формирования).</li>
        <li><b>Верхний и нижний колонтитулы</b> — выводятся на каждой странице (заголовки столбцов, нумерация страниц).</li>
        <li><b>Заголовок и примечание группы</b> — позволяют объединять записи по общему признаку (например, по отделу или группе) и выводить промежуточные итоги.</li>
        <li><b>Область данных</b> — основная секция, повторяющаяся для каждой записи источника.</li>
        <li><b>Примечание отчёта</b> — печатается в конце документа и содержит общие итоги (<code>=Sum([Сумма])</code>, <code>=Count(*)</code>).</li>
      </ul>
      <p><b>3. Защита и распространение базы данных.</b> Перед передачей базы данных пользователям рекомендуется выполнить <i>сжатие и восстановление БД</i> для оптимизации размера файла, установить пароль на базу данных с шифрованием либо скомпилировать проект в закрытый исполняемый файл формата <b>.accde</b>, блокирующий изменение структуры форм и кода.</p>
    `,
    practiceTitle: "Практическая работа №5: «Итоговый отчёт»",
    practice: "1. Сформируйте отчёт по выдаче книг с группировкой по читателям.<br>2. Выведите общее количество выданных книг.<br>3. Экспортируйте отчёт в формат PDF.",
    quiz: [
      { q: "1. В чём главное отличие отчёта от формы в MS Access?", opts: ["Отчёт предназначен для форматирования и печати", "В отчёте меняют структуру таблиц", "Отчёты не поддерживают группировку"], ans: 0 },
      { q: "2. В каком разделе отчёта выводятся основные записи из таблицы или запроса?", opts: ["Заголовок отчёта", "Область данных", "Нижний колонтитул"], ans: 1 },
      { q: "3. Какая функция используется в отчёте для подсчёта количества записей?", opts: ["SUM", "COUNT", "AVG"], ans: 1 },
      { q: "4. В какие популярные форматы можно экспортировать готовый отчёт?", opts: ["PDF и Excel", "MP3 и AVI", "EXE и DLL"], ans: 0 },
      { q: "5. Можно ли в готовом отчёте отредактировать данные в базе?", opts: ["Да, как в форме", "Нет, отчёт работает только на просмотр и печать", "Только числовые поля"], ans: 1 }
    ]
  }
);
const container = document.getElementById('modulesContainer');
courseModules.forEach((m, i) => {
  const quizHTML = m.quiz.map((item) => `
    <div style="margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid #1e293b;">
      <p class="quiz-q"><b>${item.q}</b></p>
      <div class="quiz-options" data-correct="${item.ans}">
        ${item.opts.map((opt, idx) => `<button class="opt-btn" data-idx="${idx}">${opt}</button>`).join('')}
      </div>
      <div class="quiz-result"></div>
    </div>
  `).join('');

  const item = document.createElement('div');
  item.className = 'module-item' + (i === 0 ? ' active' : '');
  item.innerHTML = `
    <div class="module-header">
      <div><span>${m.num}</span> ${m.title}</div>
      <div class="arrow">▼</div>
    </div>
    <div class="module-body">
      <div class="tabs">
        <button class="tab-btn active" data-target="t${i}">📖 Теория</button>
        <button class="tab-btn" data-target="p${i}">💻 Практика</button>
        <button class="tab-btn" data-target="q${i}">✅ Контрольный тест (5 вопросов)</button>
      </div>
      <div class="tab-pane active" id="t${i}"><h4>${m.theoryTitle}</h4><div>${m.theory}</div></div>
      <div class="tab-pane" id="p${i}"><h4>${m.practiceTitle}</h4><p>${m.practice}</p></div>
      <div class="tab-pane" id="q${i}">${quizHTML}</div>
    </div>
  `;
  container.appendChild(item);
});

window.addEventListener('scroll', () => document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40));

let filtered = false;
document.getElementById('runQueryBtn').onclick = function() {
  filtered = !filtered;
  document.querySelectorAll('#dbTable tr').forEach(r => {
    const ok = Number(r.dataset.score) >= 85;
    r.classList.toggle('highlighted', filtered && ok);
    r.classList.toggle('filtered-out', filtered && !ok);
  });
  this.textContent = filtered ? '↺ Сбросить фильтр' : '▶ Выполнить запрос (Балл ≥ 85)';
};

document.querySelectorAll('.module-header').forEach(h => h.onclick = () => h.parentElement.classList.toggle('active'));

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.onclick = () => {
    const body = btn.closest('.module-body');
    body.querySelectorAll('.tab-btn, .tab-pane').forEach(el => el.classList.remove('active'));
    btn.classList.add('active');
    body.querySelector('#' + btn.dataset.target).classList.add('active');
  };
});

document.querySelectorAll('.quiz-options').forEach(group => {
  const res = group.nextElementSibling;
  group.querySelectorAll('.opt-btn').forEach(opt => {
    opt.onclick = () => {
      group.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('correct', 'wrong'));
      if (opt.dataset.idx === group.dataset.correct) {
        opt.classList.add('correct');
        res.textContent = '✓ Верно!';
        res.style.color = '#34d399';
      } else {
        opt.classList.add('wrong');
        res.textContent = '✕ Неверно, попробуйте ещё раз.';
        res.style.color = '#f87171';
      }
    };
  });
});

const modal = document.getElementById('enrollModal');
document.getElementById('openModalBtn').onclick = () => modal.classList.add('open');
document.getElementById('navEnroll').onclick = (e) => { e.preventDefault(); modal.classList.add('open'); };
document.getElementById('closeModalBtn').onclick = () => modal.classList.remove('open');
document.getElementById('enrollForm').onsubmit = (e) => { e.preventDefault(); alert('Вы записаны на курс!'); modal.classList.remove('open'); };
// 1. Рендер на главной странице (index.html)
const listContainer = document.getElementById('modulesContainer');
if (listContainer) {
  courseModules.forEach((m, i) => {
    const card = document.createElement('div');
    card.className = 'module-item';
    card.innerHTML = `
      <div class="module-header" style="cursor:default;">
        <div>
          <span>${m.num}</span> ${m.title}
          <div style="font-size:0.85rem; color:#94a3b8; font-weight:400; margin-top:4px;">
            📖 Лекция • 💻 Практическая работа • ✅ Тест (5 вопросов)
          </div>
        </div>
        <a href="module.html?id=${i}" class="btn-primary" style="padding:10px 20px; text-decoration:none; font-size:0.9rem; white-space:nowrap;">
          Открыть модуль →
        </a>
      </div>
    `;
    listContainer.appendChild(card);
  });
}

// 2. Рендер отдельной страницы модуля (module.html)
const singleContainer = document.getElementById('singleModuleContainer');
if (singleContainer) {
  const params = new URLSearchParams(window.location.search);
  const idx = Math.min(Math.max(Number(params.get('id')) || 0, 0), courseModules.length - 1);
  const m = courseModules[idx];
  document.title = `${m.num} ${m.title}`;

  const quizHTML = m.quiz.map((item, qIdx) => {
    const globalQIndex = idx * 5 + qIdx; // Уникальный индекс вопроса для сохранения в профиль
    return `
      <div style="margin-bottom: 18px; padding-bottom: 14px; border-bottom: 1px solid #1e293b;">
        <p class="quiz-q"><b>${item.q}</b></p>
        <div class="quiz-options" data-correct="${item.ans}" data-qindex="${globalQIndex}">
          ${item.opts.map((opt, oIdx) => `<button class="opt-btn" data-idx="${oIdx}">${opt}</button>`).join('')}
        </div>
        <div class="quiz-result"></div>
      </div>
    `;
  }).join('');

  singleContainer.innerHTML = `
    <div class="module-item active">
      <div class="module-header" style="cursor:default; border-bottom:1px solid #1e293b;">
        <div><span>${m.num}</span> ${m.title}</div>
      </div>
      <div class="module-body" style="display:block;">
        <div class="tabs">
          <button class="tab-btn active" data-target="t">📖 Теория</button>
          <button class="tab-btn" data-target="p">💻 Практика</button>
          <button class="tab-btn" data-target="q">✅ Контрольный тест (5 вопросов)</button>
        </div>
        <div class="tab-pane active" id="t"><h4>${m.theoryTitle}</h4><div style="line-height:1.75;">${m.theory}</div></div>
        <div class="tab-pane" id="p"><h4>${m.practiceTitle}</h4><p style="line-height:1.75;">${m.practice}</p></div>
        <div class="tab-pane" id="q">${quizHTML}</div>
      </div>
    </div>
  `;

  // Кнопки перехода между модулями
  const navBtns = document.getElementById('moduleNavBtns');
  if (idx > 0) navBtns.innerHTML += `<a href="module.html?id=${idx - 1}" class="btn-outline" style="padding:10px 16px; font-size:0.9rem;">← Модуль 0${idx}</a>`;
  if (idx < courseModules.length - 1) navBtns.innerHTML += `<a href="module.html?id=${idx + 1}" class="btn-primary" style="padding:10px 16px; font-size:0.9rem; text-decoration:none;">Модуль 0${idx + 2} →</a>`;
}

// 3. Общие обработчики (шапка, SQL-демо, вкладки, тесты)
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav && !singleContainer) nav.classList.toggle('scrolled', window.scrollY > 40);
});

const runBtn = document.getElementById('runQueryBtn');
if (runBtn) {
  let filtered = false;
  runBtn.onclick = function() {
    filtered = !filtered;
    document.querySelectorAll('#dbTable tr').forEach(r => {
      const ok = Number(r.dataset.score) >= 85;
      r.classList.toggle('highlighted', filtered && ok);
      r.classList.toggle('filtered-out', filtered && !ok);
    });
    this.textContent = filtered ? '↺ Сбросить фильтр' : '▶ Выполнить запрос (Балл ≥ 85)';
  };
}

document.querySelectorAll('.tab-btn[data-target]').forEach(btn => {
  btn.onclick = () => {
    const body = btn.closest('.module-body');
    body.querySelectorAll('.tab-btn, .tab-pane').forEach(el => el.classList.remove('active'));
    btn.classList.add('active');
    body.querySelector('#' + btn.dataset.target).classList.add('active');
  };
});

document.querySelectorAll('.quiz-options').forEach(group => {
  const res = group.nextElementSibling;
  group.querySelectorAll('.opt-btn').forEach(opt => {
    opt.onclick = () => {
      group.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('correct', 'wrong'));
      if (opt.dataset.idx === group.dataset.correct) {
        opt.classList.add('correct');
        res.textContent = '✓ Верно!';
        res.style.color = '#34d399';
      } else {
        opt.classList.add('wrong');
        res.textContent = '✕ Неверно, попробуйте ещё раз.';
        res.style.color = '#f87171';
      }
    };
  });
});
