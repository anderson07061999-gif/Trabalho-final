// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyC-8SAclIHErA6xomtq0fNQA3Qw_-rmuD0",
  authDomain: "game-store-63c4f.firebaseapp.com",
  projectId: "game-store-63c4f",
  storageBucket: "game-store-63c4f.firebasestorage.app",
  messagingSenderId: "571801832061",
  appId: "1:571801832061:web:46fe689fd35c06961e7f14",
  measurementId: "G-93M7EG7JHS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Função Login
function login() {
    const email = document.getElementByld("email").value;
    const senha = document.getElementByld("senha").value;

    auth.signlnWithEmailAndPassword(email, senha).then(() => { msg.innerText = "Login realizado com sucesso!";
        msg.style.color = "green";
    })

    .cath(error => { msg.innerText = error.message;
        msg.style.color ="Red";
    });
}

// ===== TROCA ENTRE TELAS =====
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const showRegister = document.getElementById('show-register');
const showLogin = document.getElementById('show-login');

showRegister.addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
    limparErros();
});

showLogin.addEventListener('click', (e) => {
    e.preventDefault();
    registerForm.style.display = 'none';
    loginForm.style.display = 'block';
    limparErros();
});

// ===== LOGIN =====
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const rememberMe = document.getElementById('remember-me').checked;

    if (!validarEmail(email)) {
        alert('Digite um e-mail válido!');
        return;
    }

    if (!password) {
        alert('Digite sua senha!');
        return;
    }

    // Busca usuário no localStorage
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const usuario = usuarios.find(user => user.email === email && user.password === password);

    if (!usuario) {
        alert('E-mail ou senha incorretos!');
        return;
    }

    // Salva sessão
    if (rememberMe) {
        localStorage.setItem('usuarioLogado', JSON.stringify(usuario));
    } else {
        sessionStorage.setItem('usuarioLogado', JSON.stringify(usuario));
    }

    alert(`Bem-vindo, ${usuario.name}!`);
    
    // Redireciona pro catálogo
    window.location.href = 'catalogo.html';
});