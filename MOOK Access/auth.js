const authModal = document.getElementById('enrollModal');
const loginForm = document.getElementById('loginForm');
const regForm = document.getElementById('regForm');
const tabLoginBtn = document.getElementById('tabLoginBtn');
const tabRegBtn = document.getElementById('tabRegBtn');
const authMsg = document.getElementById('authMsg');
const navAuthBtn = document.getElementById('navAuthBtn');
const userProgress = document.getElementById('userProgress');

// Переключение вкладок Вход / Регистрация
tabLoginBtn.onclick = () => {
  tabLoginBtn.classList.add('active');
  tabRegBtn.classList.remove('active');
  loginForm.style.display = 'block';
  regForm.style.display = 'none';
  authMsg.textContent = '';
};

tabRegBtn.onclick = () => {
  tabRegBtn.classList.add('active');
  tabLoginBtn.classList.remove('active');
  regForm.style.display = 'block';
  loginForm.style.display = 'none';
  authMsg.textContent = '';
};

// Открытие модального окна или выход из аккаунта
function handleAuthClick(e) {
  if (e) e.preventDefault();
  const currentUser = JSON.parse(localStorage.getItem('mooc_current_user'));
  if (currentUser) {
    if (confirm(`Выйти из аккаунта (${currentUser.name})?`)) {
      localStorage.removeItem('mooc_current_user');
      updateUI();
    }
  } else {
    authModal.classList.add('open');
  }
}

navAuthBtn.onclick = handleAuthClick;
document.getElementById('openModalBtn').onclick = handleAuthClick;
document.getElementById('closeModalBtn').onclick = () => authModal.classList.remove('open');

// Регистрация нового аккаунта
regForm.onsubmit = (e) => {
  e.preventDefault();
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const pass = document.getElementById('regPass').value;

  const users = JSON.parse(localStorage.getItem('mooc_users') || '{}');
  if (users[email]) {
    authMsg.style.color = '#f87171';
    authMsg.textContent = 'Пользователь с таким Email уже зарегистрирован!';
    return;
  }

  users[email] = { name, email, pass, solved: {} };
  localStorage.setItem('mooc_users', JSON.stringify(users));
  localStorage.setItem('mooc_current_user', JSON.stringify(users[email]));

  authMsg.style.color = '#34d399';
  authMsg.textContent = 'Аккаунт создан! Выполняется вход...';
  setTimeout(() => {
    authModal.classList.remove('open');
    updateUI();
  }, 700);
};

// Вход в существующий аккаунт
loginForm.onsubmit = (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const pass = document.getElementById('loginPass').value;

  const users = JSON.parse(localStorage.getItem('mooc_users') || '{}');
  if (!users[email] || users[email].pass !== pass) {
    authMsg.style.color = '#f87171';
    authMsg.textContent = 'Неверный Email или пароль!';
    return;
  }

  localStorage.setItem('mooc_current_user', JSON.stringify(users[email]));
  authMsg.style.color = '#34d399';
  authMsg.textContent = 'Успешный вход!';
  setTimeout(() => {
    authModal.classList.remove('open');
    updateUI();
  }, 600);
};

// Сохранение прогресса тестов в аккаунт
document.querySelectorAll('.quiz-options').forEach((group, qIndex) => {
  group.querySelectorAll('.opt-btn').forEach(opt => {
    opt.addEventListener('click', () => {
      const currentUser = JSON.parse(localStorage.getItem('mooc_current_user'));
      if (!currentUser) return;

      const users = JSON.parse(localStorage.getItem('mooc_users') || '{}');
      if (opt.dataset.idx === group.dataset.correct) {
        users[currentUser.email].solved[qIndex] = true;
        localStorage.setItem('mooc_users', JSON.stringify(users));
        localStorage.setItem('mooc_current_user', JSON.stringify(users[currentUser.email]));
        updateUI();
      }
    });
  });
});

// Обновление интерфейса под текущего пользователя
function updateUI() {
  const currentUser = JSON.parse(localStorage.getItem('mooc_current_user'));
  const allGroups = document.querySelectorAll('.quiz-options');

  if (currentUser) {
    const solvedCount = Object.keys(currentUser.solved || {}).length;
    navAuthBtn.textContent = `👤 ${currentUser.name} (Выйти)`;
    document.getElementById('openModalBtn').textContent = `Профиль: ${currentUser.name}`;
    userProgress.textContent = `Баллы: ${solvedCount} / ${allGroups.length}`;

    // Подсветка ранее решённых вопросов
    allGroups.forEach((group, idx) => {
      if (currentUser.solved && currentUser.solved[idx]) {
        const correctBtn = group.querySelector(`.opt-btn[data-idx="${group.dataset.correct}"]`);
        if (correctBtn) correctBtn.classList.add('correct');
        group.nextElementSibling.textContent = '✓ Зачтено в профиле';
        group.nextElementSibling.style.color = '#34d399';
      }
    });
  } else {
    navAuthBtn.textContent = 'Войти / Регистрация';
    document.getElementById('openModalBtn').textContent = 'Личный кабинет';
    userProgress.textContent = '';
    allGroups.forEach(group => {
      group.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('correct', 'wrong'));
      group.nextElementSibling.textContent = '';
    });
  }
}

updateUI();
