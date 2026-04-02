// alternar abas
function switchTab(type) {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const tabLogin = document.getElementById('tab-login');
    const tabSignup = document.getElementById('tab-signup');
    const mensagem = document.getElementById('mensagem');

    mensagem.innerText = "";

    if (type === 'login') {
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
        tabLogin.classList.add('active');
        tabSignup.classList.remove('active');
    } else {
        loginForm.classList.remove('active');
        signupForm.classList.add('active');
        tabLogin.classList.remove('active');
        tabSignup.classList.add('active');
    }
}

// mostrar mensagem
function mostrarMensagem(texto, cor) {
    const msg = document.getElementById("mensagem");
    msg.innerHTML = `<p style="color:${cor}">${texto}</p>`;
}

// LOGIN
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('login-email').value;
    const senha = document.getElementById('login-senha').value;

    fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, senha })
    })
    .then(res => res.json())
    .then(data => {
        if (data.sucesso) {
            mostrarMensagem("✨ Bem-vindo " + data.nome, "green");
            this.reset();
        } else {
            mostrarMensagem(data.erro, "red");
        }
    });
});

// CADASTRO
document.getElementById('signup-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('cadastro-nome').value;
    const email = document.getElementById('cadastro-email').value;
    const senha = document.getElementById('cadastro-senha').value;

    fetch("http://localhost:3000/cadastro", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ nome, email, senha })
    })
    .then(res => res.json())
    .then(data => {
        if (data.sucesso) {
            const primeiroNome = nome.split(" ")[0];
            mostrarMensagem(`Conta criada! Bem-vindo, ${primeiroNome}`, "green");
            switchTab("login");
            this.reset();
        } else {
            mostrarMensagem(data.erro, "red");
        }
    });
});