document.addEventListener('DOMContentLoaded', () => {
    const registrationForm = document.getElementById('registrationForm');
    if (!registrationForm) return;

    const nomeInput = document.getElementById('Nome');
    const nascInput = document.getElementById('Nasc');
    const cpfInput = document.getElementById('CPF');
    const sexoSelect = document.getElementById('Sexo');
    const emailInput = document.getElementById('Email');
    const telInput = document.getElementById('Tel');
    const termsCheckbox = document.getElementById('termsCheckbox');

    // --- Máscaras de entrada ---
    function formatCPF(value) {
        const digits = value.replace(/\D/g, '').slice(0, 11);
        return digits
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    }

    function formatPhone(value) {
        const digits = value.replace(/\D/g, '').slice(0, 11);
        if (!digits) return '';
        if (digits.length <= 10) {
            return digits
                .replace(/(\d{2})(\d)/, '($1) $2')
                .replace(/(\d{4})(\d)/, '$1-$2');
        }
        return digits
            .replace(/(\d{2})(\d)/, '($1) $2')
            .replace(/(\d{5})(\d)/, '$1-$2');
    }

    // --- Regras de validação ---
    function isValidCPF(value) {
        const digits = value.replace(/\D/g, '');
        if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) {
            return false;
        }

        let sum = 0;
        for (let i = 0; i < 9; i++) {
            sum += Number(digits[i]) * (10 - i);
        }
        let firstDigit = (sum * 10) % 11;
        if (firstDigit === 10) firstDigit = 0;
        if (firstDigit !== Number(digits[9])) {
            return false;
        }

        sum = 0;
        for (let i = 0; i < 10; i++) {
            sum += Number(digits[i]) * (11 - i);
        }
        let secondDigit = (sum * 10) % 11;
        if (secondDigit === 10) secondDigit = 0;

        return secondDigit === Number(digits[10]);
    }

    function isValidEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
    }

    function isValidPhone(value) {
        const digits = value.replace(/\D/g, '');
        return digits.length === 10 || digits.length === 11;
    }

    function validateBirthDate(value) {
        if (!value) {
            return { valid: false, message: 'Informe sua data de nascimento.' };
        }

        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
        if (!match) {
            return { valid: false, message: 'Insira uma data de nascimento válida.' };
        }

        const year = Number(match[1]);
        const month = Number(match[2]);
        const day = Number(match[3]);

        const parsedDate = new Date(year, month - 1, day);
        const dateExists =
            parsedDate.getFullYear() === year &&
            parsedDate.getMonth() === month - 1 &&
            parsedDate.getDate() === day;

        if (!dateExists) {
            return { valid: false, message: 'Insira uma data de nascimento válida.' };
        }

        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        if (parsedDate > today) {
            return { valid: false, message: 'A data de nascimento não pode ser uma data futura.' };
        }

        return { valid: true, message: '' };
    }

    // --- Exibição e limpeza de erros ---
    function showError(fieldName, message) {
        const errorElement = document.querySelector(`.error-message[data-field="${fieldName}"]`);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.add('visible');
        }
        const inputElement = registrationForm.querySelector(`[name="${fieldName}"]`);
        if (inputElement) {
            inputElement.classList.add('error');
        }

        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
        if (!match) {
            return { valid: false, message: 'Insira uma data de nascimento válida.' };
        }

        const year = Number(match[1]);
        const month = Number(match[2]);
        const day = Number(match[3]);

        const parsedDate = new Date(year, month - 1, day);
        const dateExists =
            parsedDate.getFullYear() === year &&
            parsedDate.getMonth() === month - 1 &&
            parsedDate.getDate() === day;

        if (!dateExists) {
            return { valid: false, message: 'Insira uma data de nascimento válida.' };
        }

        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        if (parsedDate > today) {
            return { valid: false, message: 'A data de nascimento não pode ser uma data futura.' };
        }

        return { valid: true, message: '' };
    }

    // --- Exibição e limpeza de erros ---
    function showError(fieldName, message) {
        const errorElement = document.querySelector(`.error-message[data-field="${fieldName}"]`);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
        const inputElement = registrationForm.querySelector(`[name="${fieldName}"]`);
        if (inputElement) {
            inputElement.classList.add('error');
        }
    }

    function hideError(fieldName) {
        const errorElement = document.querySelector(`.error-message[data-field="${fieldName}"]`);
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
        }
        const inputElement = registrationForm.querySelector(`[name="${fieldName}"]`);
        if (inputElement) {
            inputElement.classList.remove('error');
        }
    }

    // --- Listeners de máscaras e limpeza de erro ---
    cpfInput.addEventListener('input', (event) => {
        event.target.value = formatCPF(event.target.value);
    });

    telInput.addEventListener('input', (event) => {
        event.target.value = formatPhone(event.target.value);
    });

    const formFields = registrationForm.querySelectorAll('input, select');
    formFields.forEach((field) => {
        if (!field.name) return;
        field.addEventListener('input', () => hideError(field.name));
        field.addEventListener('change', () => hideError(field.name));
    });

    // --- Validação no envio do formulário ---
    registrationForm.addEventListener('submit', (event) => {
        event.preventDefault();

        formFields.forEach((field) => {
            if (field.name) hideError(field.name);
        });

        let isValid = true;

        const nome = nomeInput.value.trim();
        if (!nome) {
            showError('nomeCompleto', 'Informe seu nome completo.');
            isValid = false;
        }
    }

    function hideError(fieldName) {
        const errorElement = document.querySelector(`.error-message[data-field="${fieldName}"]`);
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.remove('visible');
        const dateCheck = validateBirthDate(nascInput.value.trim());
        if (!dateCheck.valid) {
            showError('dataNascimento', dateCheck.message);
            isValid = false;
        }
        const inputElement = registrationForm.querySelector(`[name="${fieldName}"]`);
        if (inputElement) {
            inputElement.classList.remove('error');
        }
    }

    // --- Validadores por campo ---
    function validateNome() {
        if (!nomeInput.value.trim()) {
            showError('nomeCompleto', 'Informe seu nome completo.');
            return false;
        const cpf = cpfInput.value.trim();
        if (!cpf) {
            showError('cpf', 'Informe seu CPF.');
            isValid = false;
        } else if (!isValidCPF(cpf)) {
            showError('cpf', 'Insira um CPF válido.');
            isValid = false;
        }
        hideError('nomeCompleto');
        return true;
    }

    function validateDataNascimento() {
        const dateCheck = validateBirthDate(nascInput.value.trim());
        if (!dateCheck.valid) {
            showError('dataNascimento', dateCheck.message);
            return false;
        if (!sexoSelect.value.trim()) {
            showError('sexo', 'Selecione uma opção.');
            isValid = false;
        }
        hideError('dataNascimento');
        return true;
    }

    function validateCPF() {
        const cpf = cpfInput.value.trim();
        if (!cpf) {
            showError('cpf', 'Informe seu CPF.');
            return false;
        }
        if (!isValidCPF(cpf)) {
            showError('cpf', 'Insira um CPF válido.');
            return false;
        const email = emailInput.value.trim();
        if (!email) {
            showError('email', 'Informe seu e-mail.');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showError('email', 'Insira um e-mail válido.');
            isValid = false;
        }
        hideError('cpf');
        return true;
    }

    function validateSexo() {
        if (!sexoSelect.value.trim()) {
            showError('sexo', 'Selecione uma opção.');
            return false;
        }
        hideError('sexo');
        return true;
    }

    function validateEmail() {
        const email = emailInput.value.trim();
        if (!email) {
            showError('email', 'Informe seu e-mail.');
            return false;
        }
        if (!isValidEmail(email)) {
            showError('email', 'Insira um e-mail válido.');
            return false;
        }
        hideError('email');
        return true;
    }

    function validateTelefone() {
        const telefone = telInput.value.trim();
        if (!telefone || !isValidPhone(telefone)) {
            showError('telefone', 'Insira um número de telefone válido');
            return false;
        }
        hideError('telefone');
        return true;
    }

    function validateTermos() {
        if (!termsCheckbox.checked) {
            showError('termosAceitos', 'Você precisa aceitar os Termos e Condições e a Política de Privacidade.');
            return false;
        const telefone = telInput.value.trim();
        if (!telefone || !isValidPhone(telefone)) {
            showError('telefone', 'Insira um número de telefone válido');
            isValid = false;
        }

        if (!termsCheckbox.checked) {
            showError('termosAceitos', 'Você precisa aceitar os Termos e Condições e a Política de Privacidade.');
            isValid = false;
        }
        hideError('termosAceitos');
        return true;
    }

    // --- Listeners de máscaras, limpeza e validação ao sair do campo (blur) ---
    cpfInput.addEventListener('input', (event) => {
        event.target.value = formatCPF(event.target.value);
    });

    telInput.addEventListener('input', (event) => {
        event.target.value = formatPhone(event.target.value);
    });

    const formFields = registrationForm.querySelectorAll('input, select');
    formFields.forEach((field) => {
        if (!field.name) return;
        field.addEventListener('input', () => hideError(field.name));
        field.addEventListener('change', () => hideError(field.name));
    });

    nomeInput.addEventListener('blur', validateNome);
    nascInput.addEventListener('blur', validateDataNascimento);
    cpfInput.addEventListener('blur', validateCPF);
    sexoSelect.addEventListener('blur', validateSexo);
    emailInput.addEventListener('blur', validateEmail);
    telInput.addEventListener('blur', validateTelefone);

    // --- Validação completa no envio do formulário ---
    registrationForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const results = [
            validateNome(),
            validateDataNascimento(),
            validateCPF(),
            validateSexo(),
            validateEmail(),
            validateTelefone(),
            validateTermos(),
        ];

        if (results.includes(false)) {
        if (!isValid) {
            return;
        }
    });
});
