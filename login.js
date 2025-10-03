document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    // Simulação de credenciais válidas
    const validUser = 'admin';
    const validPass = '1234';

    if (username === validUser && password === validPass) {
        // Simula gravação em arquivo temporário usando localStorage
        const loginData = {
            username: username,
            timestamp: new Date().toISOString()
        };
        localStorage.setItem('tempLogin', JSON.stringify(loginData));

        alert('Login realizado com sucesso!');
        // Redirecionar ou continuar
    } else {
        alert('Usuário ou senha inválidos.');
    }
});