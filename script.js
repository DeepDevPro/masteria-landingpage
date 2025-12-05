document.getElementById('leadForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const nome = this.nome.value.trim();
    const email = this.email.value.trim();
    const messageDiv = document.getElementById('formMessage');

    if (nome && email) {
        messageDiv.textContent = 'Obrigado! Seu cadastro foi recebido.';
        messageDiv.style.color = '#00ffd0';
        this.reset();
    } else {
        messageDiv.textContent = 'Por favor, preencha todos os campos.';
        messageDiv.style.color = '#ff4c4c';
    }
});
