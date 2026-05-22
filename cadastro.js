// ===== CADASTRO =====
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-password').value;
    const confirm = document.getElementById('register-confirm').value;

    // Validações
    if (name.length < 3) {
        alert('Nome precisa ter pelo menos 3 caracteres!');
        return;
    }

    if (!validarEmail(email)) {
        alert('Digite um e-mail válido!');
        return;
    }
    
    if (password.length < 6) {
        alert('A senha precisa ter pelo menos 6 caracteres!');
        return;
    }

    if (password !== confirm) {
        alert('As senhas não coincidem!');
        return;
    }

    // Verifica se email já existe no localStorage
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const emailExiste = usuarios.find(user => user.email === email);
    
    if (emailExiste) {
        alert('Este e-mail já está cadastrado! Faça login.');
        return;
    }

    // Salva usuário no localStorage
    usuarios.push({ name, email, password });
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    
    alert('Cadastro realizado com sucesso! Faça login.');
    registerForm.reset();
    
    // Volta pro login
    registerForm.style.display = 'none';
    loginForm.style.display = 'block';
});