//Espera o carregamento do DOM.
document.addEventListener('DOMContentLoaded', () => {
  // public/script.js

const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');
const messageDiv = document.getElementById('message');
const changePasswordForm = document.getElementById('changePasswordForm');
const deleteAccountModal = document.getElementById('deleteAccountModal');
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');



const showMessage = (msg, isError = false) => {
    messageDiv.textContent = msg;
    messageDiv.className = `message ${isError ? 'error' : 'success'}`;
};

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('regUser').value;
    const password = document.getElementById('regPass').value;

    const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    if (res.ok) {
        showMessage(data.message, false);
        // Limpa os inputs do formulário de registro
        registerForm.reset();
    } else {
        showMessage(data.message, true);
    }
});

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('loginUser').value;
    const password = document.getElementById('loginPass').value;

    const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();
    if (res.ok) { // res.ok verifica status 200-299
    // Salva o token no localStorage
    localStorage.setItem('authToken', data.token);
    // Redireciona para o dashboard
    window.location.href = `dashboard.html?user=${data.username}`;
    } else {
        showMessage(data.message, true);
    }
});

changePasswordForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const username = document.getElementById('changeUsername').value;
  const currentPassword = document.getElementById('currentPassword').value;
  const newPassword = document.getElementById('newPassword').value;

  const res = await fetch('/api/change-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, currentPassword, newPassword })
  });

  const data = await res.json();
  if (res.ok) {
    showMessage(data.message, false);
    // Limpa os inputs do formulário de alteração de senha
    changePasswordForm.reset();
  } else {
    showMessage(data.message, true);
  }
});

const showDeleteModal = () => {
  deleteAccountModal.style.display = 'flex';
};

const hideDeleteModal = () => {
  deleteAccountModal.style.display = 'none';
};

cancelDeleteBtn.addEventListener('click', hideDeleteModal);

confirmDeleteBtn.addEventListener('click', async () => {
  const username = document.getElementById('deleteUser').value;  // A mesma lógica usada no login
  const password = document.getElementById('deletePassword').value;

  const res = await fetch('/api/delete-account', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  const data = await res.json();
  if (res.ok) {
    showMessage(data.message, false);
    hideDeleteModal();  // Fecha o modal
    // Redireciona ou faz logout, dependendo da sua lógica
    window.location.href = 'index.html';  // Redireciona para a página de login
  } else {
    showMessage(data.message, true);
  }
});

// Exibir o modal de confirmação quando o usuário clicar no botão de deletar conta
document.getElementById('deleteAccountBtn').addEventListener('click', showDeleteModal);

})