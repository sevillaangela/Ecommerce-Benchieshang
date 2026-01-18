// Éléments DOM
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const showRegisterBtn = document.getElementById('show-register');
const showLoginBtn = document.getElementById('show-login');
const togglePasswordBtns = document.querySelectorAll('.toggle-password');
const registerPassword = document.getElementById('register-password');
const strengthBar = document.querySelector('.strength-bar');

// Basculer entre les formulaires
showRegisterBtn.addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.classList.add('hidden');
    registerForm.classList.remove('hidden');
});

showLoginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    registerForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
});

// Toggle visibilité du mot de passe
togglePasswordBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const input = btn.previousElementSibling;
        const icon = btn.querySelector('i');
        
        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    });
});

// Vérification de la force du mot de passe
if (registerPassword && strengthBar) {
    registerPassword.addEventListener('input', (e) => {
        const password = e.target.value;
        const strength = checkPasswordStrength(password);
        
        strengthBar.className = 'strength-bar';
        
        if (strength.score === 1) {
            strengthBar.classList.add('weak');
        } else if (strength.score === 2) {
            strengthBar.classList.add('medium');
        } else if (strength.score === 3) {
            strengthBar.classList.add('strong');
        }
    });
}

// Fonction pour vérifier la force du mot de passe
function checkPasswordStrength(password) {
    let score = 0;
    
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/\d/.test(password) && /[!@#$%^&*(),.?":{}|<>]/.test(password)) score++;
    
    return {
        score: score,
        feedback: score === 1 ? 'Weak' : score === 2 ? 'Medium' : 'Strong'
    };
}

// Gestion de la soumission du formulaire de connexion
loginForm.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const rememberMe = document.getElementById('remember-me').checked;
    
    // Validation basique
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Ici, vous ajouterez l'appel API pour la connexion
    console.log('Login attempt:', { email, password, rememberMe });
    
    // Simulation de connexion
    showNotification('Login successful! Redirecting...', 'success');
    
    // Stocker l'utilisateur (simulation)
    localStorage.setItem('user', JSON.stringify({ email, loggedIn: true }));
    
    // Redirection après 2 secondes
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 2000);
});

// Gestion de la soumission du formulaire d'inscription
registerForm.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const firstname = document.getElementById('register-firstname').value;
    const lastname = document.getElementById('register-lastname').value;
    const email = document.getElementById('register-email').value;
    const phone = document.getElementById('register-phone').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm').value;
    const acceptTerms = document.getElementById('accept-terms').checked;
    
    // Validations
    if (!firstname || !lastname || !email || !phone || !password || !confirmPassword) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    if (!acceptTerms) {
        showNotification('Please accept the terms and conditions', 'error');
        return;
    }
    
    if (password.length < 8) {
        showNotification('Password must be at least 8 characters', 'error');
        return;
    }
    
    // Validation email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email', 'error');
        return;
    }
    
    // Ici, vous ajouterez l'appel API pour l'inscription
    console.log('Register attempt:', { 
        firstname, 
        lastname, 
        email, 
        phone, 
        password 
    });
    
    // Simulation d'inscription
    showNotification('Account created successfully! Please login.', 'success');
    
    // Basculer vers le formulaire de connexion après 2 secondes
    setTimeout(() => {
        registerForm.classList.add('hidden');
        loginForm.classList.remove('hidden');
    }, 2000);
});

// Fonction pour afficher les notifications
function showNotification(message, type = 'info') {
    // Créer l'élément de notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fa-solid ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Ajouter le style inline (ou créer une classe CSS)
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#ff4444' : '#2196F3'};
        color: white;
        border-radius: 12px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Retirer la notification après 3 secondes
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Ajouter les animations CSS pour les notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);