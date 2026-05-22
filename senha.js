document.getElementById('forgot-password').addEventListener('click', (e) => {
    e.preventDefault();
    const email = prompt('Digite seu e-mail cadastrado:');
    
    if (!email) return;
    
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const usuario = usuarios.find(user => user.email === email);
    
    if (usuario) {
        alert(`Sua senha é: ${usuario.password}\n\nEm produção, isso seria enviado por e-mail.`);
    } else {
        alert('E-mail não encontrado!');
    }
});

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function limparErros() {
    document.querySelectorAll('input').forEach(input => {
        input.style.borderColor = 'rgba(255, 255, 255, .2)';
    });
}

window.addEventListener('DOMContentLoaded', () => {
    const usuarioLogado = localStorage.getItem('usuarioLogado') || sessionStorage.getItem('usuarioLogado');
    
    if (usuarioLogado) {
        window.location.href = 'catalogo.html';
    }
});

document.querySelectorAll('.input-box').forEach(box => {
    const input = box.querySelector('input[type="password"]');
    const icon = box.querySelector('i');
    
    if (input && icon.classList.contains('bxs-lock-alt')) {
        icon.style.cursor = 'pointer';
        icon.style.pointerEvents = 'auto';
        
        icon.addEventListener('click', () => {
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.replace('bxs-lock-alt', 'bxs-lock-open-alt');
            } else {
                input.type = 'password';
                icon.classList.replace('bxs-lock-open-alt', 'bxs-lock-alt');
            }
        });
    }
});