// ============================================
// SISTEMA DE LOGIN Y REGISTRO MODERNO
// ============================================
// 
// Autor: Gustavo Adolfo Alarcón Asencio
// GitHub: https://github.com/GustavoR1909
// LinkedIn: www.linkedin.com/in/gustavo-adolfo-alarcon-asencio
// Fecha: Octubre 2025
// 
// Características:
// - Validación en tiempo real
// - Animaciones 2D y 3D
// - Modo oscuro/claro
// - Modal de recuperación de contraseña
// - Indicador de fortaleza de contraseña
// - Efectos ripple y hover
// - Responsive design
// 
// ============================================

// ============================================
// GESTIÓN DE TEMA (Modo Oscuro/Claro)
// ============================================

// Obtener el tema guardado o usar el predeterminado
const getStoredTheme = () => localStorage.getItem('theme') || 'light';
const setStoredTheme = (theme) => localStorage.setItem('theme', theme);

// Aplicar tema al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    const currentTheme = getStoredTheme();
    // Usar 'dark' para Tailwind en lugar de 'dark-theme'
    document.documentElement.classList.toggle('dark', currentTheme === 'dark');
    updateThemeIcon(currentTheme);
});

// Toggle del tema
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
    // Usar 'dark' para Tailwind en lugar de 'dark-theme'
    const isDark = document.documentElement.classList.toggle('dark');
    const newTheme = isDark ? 'dark' : 'light';
    setStoredTheme(newTheme);
    updateThemeIcon(newTheme);
    
    // Animación del botón
    themeToggle.style.transform = 'rotate(360deg) scale(1.2)';
    setTimeout(() => {
        themeToggle.style.transform = '';
    }, 300);
});

// Actualizar icono del tema
function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// ============================================
// CAMBIO ENTRE FORMULARIOS (Login/Registro)
// ============================================

const showRegisterBtn = document.getElementById('showRegister');
const showLoginBtn = document.getElementById('showLogin');
const cardWrapper = document.getElementById('cardWrapper');
const loginCard = document.getElementById('loginCard');
const registerCard = document.getElementById('registerCard');

// Mostrar formulario de registro
showRegisterBtn.addEventListener('click', () => {
    cardWrapper.classList.add('flip');
    
    // Mostrar/ocultar cards correctamente
    setTimeout(() => {
        loginCard.classList.add('opacity-0', 'pointer-events-none');
        registerCard.classList.remove('opacity-0', 'pointer-events-none');
    }, 400); // Mitad de la animación de flip (0.8s)
    
    resetForm('loginForm');
});

// Mostrar formulario de login
showLoginBtn.addEventListener('click', () => {
    cardWrapper.classList.remove('flip');
    
    // Mostrar/ocultar cards correctamente
    setTimeout(() => {
        registerCard.classList.add('opacity-0', 'pointer-events-none');
        loginCard.classList.remove('opacity-0', 'pointer-events-none');
    }, 400); // Mitad de la animación de flip (0.8s)
    
    resetForm('registerForm');
});

// Resetear formulario
function resetForm(formId) {
    const form = document.getElementById(formId);
    form.reset();
    
    // Limpiar errores
    const errorMessages = form.querySelectorAll('.error-message');
    errorMessages.forEach(error => {
        error.textContent = '';
        error.classList.remove('show');
    });
    
    // Limpiar clases de error
    const inputGroups = form.querySelectorAll('.input-group');
    inputGroups.forEach(group => group.classList.remove('error'));
    
    // Limpiar mensaje de estado
    const statusMessage = form.querySelector('.status-message');
    if (statusMessage) {
        statusMessage.classList.remove('show', 'success', 'error');
    }
    
    // Resetear indicador de fortaleza de contraseña
    if (formId === 'registerForm') {
        const strengthFill = document.getElementById('strengthFill');
        const strengthText = document.getElementById('strengthText');
        strengthFill.className = 'strength-fill';
        strengthFill.style.width = '0%';
        strengthText.textContent = '';
    }
}

// ============================================
// TOGGLE PASSWORD VISIBILITY
// ============================================

const togglePasswordButtons = document.querySelectorAll('.toggle-password');

togglePasswordButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetId = button.getAttribute('data-target');
        const input = document.getElementById(targetId);
        const icon = button.querySelector('i');
        
        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
        
        // Animación del icono
        button.style.transform = 'scale(1.3)';
        setTimeout(() => {
            button.style.transform = '';
        }, 200);
    });
});

// ============================================
// EFECTO RIPPLE EN BOTONES
// ============================================

const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        // Agregar clase ripple
        this.classList.add('ripple');
        
        // Remover clase después de la animación
        setTimeout(() => {
            this.classList.remove('ripple');
        }, 600);
    });
});

// ============================================
// VALIDACIÓN EN TIEMPO REAL
// ============================================

// Expresiones regulares para validación
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{2,50}$/;
const passwordMinLength = 6;

// Validar email
function validateEmail(email) {
    if (!email) {
        return { valid: false, message: 'El email es requerido' };
    }
    if (!emailRegex.test(email)) {
        return { valid: false, message: 'Email inválido' };
    }
    return { valid: true, message: '' };
}

// Validar nombre
function validateName(name) {
    if (!name) {
        return { valid: false, message: 'El nombre es requerido' };
    }
    if (!nameRegex.test(name)) {
        return { valid: false, message: 'Nombre inválido (solo letras y espacios)' };
    }
    return { valid: true, message: '' };
}

// Validar contraseña
function validatePassword(password, isRegister = false) {
    if (!password) {
        return { valid: false, message: 'La contraseña es requerida' };
    }
    if (password.length < passwordMinLength) {
        return { valid: false, message: `Mínimo ${passwordMinLength} caracteres` };
    }
    if (isRegister && password.length < 8) {
        return { valid: false, message: 'La contraseña debe tener al menos 8 caracteres' };
    }
    return { valid: true, message: '' };
}

// Validar confirmación de contraseña
function validateConfirmPassword(password, confirmPassword) {
    if (!confirmPassword) {
        return { valid: false, message: 'Confirma tu contraseña' };
    }
    if (password !== confirmPassword) {
        return { valid: false, message: 'Las contraseñas no coinciden' };
    }
    return { valid: true, message: '' };
}

// Mostrar error en campo
function showError(inputId, errorId, message) {
    const inputGroup = document.getElementById(inputId).closest('.input-group');
    const errorElement = document.getElementById(errorId);
    
    inputGroup.classList.add('error');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

// Limpiar error en campo
function clearError(inputId, errorId) {
    const inputGroup = document.getElementById(inputId).closest('.input-group');
    const errorElement = document.getElementById(errorId);
    
    inputGroup.classList.remove('error');
    errorElement.textContent = '';
    errorElement.classList.remove('show');
}

// ============================================
// INDICADOR DE FORTALEZA DE CONTRASEÑA
// ============================================

const registerPasswordInput = document.getElementById('registerPassword');
const strengthFill = document.getElementById('strengthFill');
const strengthText = document.getElementById('strengthText');

registerPasswordInput.addEventListener('input', (e) => {
    const password = e.target.value;
    const strength = calculatePasswordStrength(password);
    
    // Limpiar clases previas
    strengthFill.className = 'h-full transition-all duration-400 rounded-full';
    
    if (password.length === 0) {
        strengthFill.style.width = '0%';
        strengthFill.style.backgroundColor = '';
        strengthText.textContent = '';
        strengthText.style.color = '';
    } else if (strength < 40) {
        // Débil - Rojo
        strengthFill.style.width = '33.33%';
        strengthFill.style.backgroundColor = '#ef4444'; // red-500
        strengthText.textContent = '🔴 Débil';
        strengthText.style.color = '#ef4444';
    } else if (strength < 70) {
        // Media - Amarillo
        strengthFill.style.width = '66.66%';
        strengthFill.style.backgroundColor = '#f59e0b'; // yellow-500
        strengthText.textContent = '🟡 Media';
        strengthText.style.color = '#f59e0b';
    } else {
        // Fuerte - Verde
        strengthFill.style.width = '100%';
        strengthFill.style.backgroundColor = '#10b981'; // green-500
        strengthText.textContent = '🟢 Fuerte';
        strengthText.style.color = '#10b981';
    }
});

// Calcular fortaleza de contraseña
function calculatePasswordStrength(password) {
    let strength = 0;
    
    if (password.length >= 8) strength += 25;
    if (password.length >= 12) strength += 15;
    if (/[a-z]/.test(password)) strength += 15;
    if (/[A-Z]/.test(password)) strength += 15;
    if (/[0-9]/.test(password)) strength += 15;
    if (/[^a-zA-Z0-9]/.test(password)) strength += 15;
    
    return strength;
}

// ============================================
// VALIDACIÓN EN TIEMPO REAL - LOGIN
// ============================================

const loginEmailInput = document.getElementById('loginEmail');
const loginPasswordInput = document.getElementById('loginPassword');

loginEmailInput.addEventListener('blur', () => {
    const validation = validateEmail(loginEmailInput.value);
    if (!validation.valid) {
        showError('loginEmail', 'loginEmailError', validation.message);
    } else {
        clearError('loginEmail', 'loginEmailError');
    }
});

loginEmailInput.addEventListener('input', () => {
    if (loginEmailInput.value) {
        clearError('loginEmail', 'loginEmailError');
    }
});

loginPasswordInput.addEventListener('blur', () => {
    const validation = validatePassword(loginPasswordInput.value);
    if (!validation.valid) {
        showError('loginPassword', 'loginPasswordError', validation.message);
    } else {
        clearError('loginPassword', 'loginPasswordError');
    }
});

loginPasswordInput.addEventListener('input', () => {
    if (loginPasswordInput.value) {
        clearError('loginPassword', 'loginPasswordError');
    }
});

// ============================================
// VALIDACIÓN EN TIEMPO REAL - REGISTRO
// ============================================

const registerNameInput = document.getElementById('registerName');
const registerEmailInput = document.getElementById('registerEmail');
const registerConfirmPasswordInput = document.getElementById('registerConfirmPassword');

registerNameInput.addEventListener('blur', () => {
    const validation = validateName(registerNameInput.value);
    if (!validation.valid) {
        showError('registerName', 'registerNameError', validation.message);
    } else {
        clearError('registerName', 'registerNameError');
    }
});

registerNameInput.addEventListener('input', () => {
    if (registerNameInput.value) {
        clearError('registerName', 'registerNameError');
    }
});

registerEmailInput.addEventListener('blur', () => {
    const validation = validateEmail(registerEmailInput.value);
    if (!validation.valid) {
        showError('registerEmail', 'registerEmailError', validation.message);
    } else {
        clearError('registerEmail', 'registerEmailError');
    }
});

registerEmailInput.addEventListener('input', () => {
    if (registerEmailInput.value) {
        clearError('registerEmail', 'registerEmailError');
    }
});

registerPasswordInput.addEventListener('blur', () => {
    const validation = validatePassword(registerPasswordInput.value, true);
    if (!validation.valid) {
        showError('registerPassword', 'registerPasswordError', validation.message);
    } else {
        clearError('registerPassword', 'registerPasswordError');
    }
});

registerPasswordInput.addEventListener('input', () => {
    if (registerPasswordInput.value) {
        clearError('registerPassword', 'registerPasswordError');
    }
});

registerConfirmPasswordInput.addEventListener('blur', () => {
    const validation = validateConfirmPassword(
        registerPasswordInput.value,
        registerConfirmPasswordInput.value
    );
    if (!validation.valid) {
        showError('registerConfirmPassword', 'registerConfirmPasswordError', validation.message);
    } else {
        clearError('registerConfirmPassword', 'registerConfirmPasswordError');
    }
});

registerConfirmPasswordInput.addEventListener('input', () => {
    if (registerConfirmPasswordInput.value) {
        clearError('registerConfirmPassword', 'registerConfirmPasswordError');
    }
});

// ============================================
// ENVÍO DEL FORMULARIO DE LOGIN
// ============================================

const loginForm = document.getElementById('loginForm');
const loginBtn = document.getElementById('loginBtn');
const loginMessage = document.getElementById('loginMessage');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Obtener valores
    const email = loginEmailInput.value.trim();
    const password = loginPasswordInput.value;
    const remember = document.getElementById('rememberMe').checked;
    
    // Validar campos
    let isValid = true;
    
    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
        showError('loginEmail', 'loginEmailError', emailValidation.message);
        isValid = false;
    }
    
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
        showError('loginPassword', 'loginPasswordError', passwordValidation.message);
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Mostrar estado de carga
    loginBtn.classList.add('loading');
    loginBtn.disabled = true;
    
    // Simular llamada a API (reemplazar con tu lógica real)
    try {
        await simulateAPICall(1500);
        
        // Éxito
        showStatusMessage(loginMessage, 'success', '¡Inicio de sesión exitoso! Redirigiendo...');
        
        // Guardar sesión si "recordarme" está marcado
        if (remember) {
            localStorage.setItem('rememberedEmail', email);
        }
        
        // Simular redirección
        setTimeout(() => {
            console.log('Redirigiendo al dashboard...');
            // window.location.href = '/dashboard';
        }, 1500);
        
    } catch (error) {
        // Error
        showStatusMessage(loginMessage, 'error', 'Email o contraseña incorrectos');
    } finally {
        loginBtn.classList.remove('loading');
        loginBtn.disabled = false;
    }
});

// ============================================
// ENVÍO DEL FORMULARIO DE REGISTRO
// ============================================

const registerForm = document.getElementById('registerForm');
const registerBtn = document.getElementById('registerBtn');
const registerMessage = document.getElementById('registerMessage');

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Obtener valores
    const name = registerNameInput.value.trim();
    const email = registerEmailInput.value.trim();
    const password = registerPasswordInput.value;
    const confirmPassword = registerConfirmPasswordInput.value;
    
    // Validar todos los campos
    let isValid = true;
    
    const nameValidation = validateName(name);
    if (!nameValidation.valid) {
        showError('registerName', 'registerNameError', nameValidation.message);
        isValid = false;
    }
    
    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
        showError('registerEmail', 'registerEmailError', emailValidation.message);
        isValid = false;
    }
    
    const passwordValidation = validatePassword(password, true);
    if (!passwordValidation.valid) {
        showError('registerPassword', 'registerPasswordError', passwordValidation.message);
        isValid = false;
    }
    
    const confirmPasswordValidation = validateConfirmPassword(password, confirmPassword);
    if (!confirmPasswordValidation.valid) {
        showError('registerConfirmPassword', 'registerConfirmPasswordError', confirmPasswordValidation.message);
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Mostrar estado de carga
    registerBtn.classList.add('loading');
    registerBtn.disabled = true;
    
    // Simular llamada a API (reemplazar con tu lógica real)
    try {
        await simulateAPICall(2000);
        
        // Éxito
        showStatusMessage(registerMessage, 'success', '¡Cuenta creada exitosamente! Iniciando sesión...');
        
        // Simular inicio de sesión automático
        setTimeout(() => {
            console.log('Usuario registrado:', { name, email });
            // window.location.href = '/dashboard';
        }, 1500);
        
    } catch (error) {
        // Error
        showStatusMessage(registerMessage, 'error', 'El email ya está registrado');
    } finally {
        registerBtn.classList.remove('loading');
        registerBtn.disabled = false;
    }
});

// ============================================
// FUNCIONES AUXILIARES
// ============================================

// Simular llamada a API
function simulateAPICall(delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simular éxito aleatorio (80% éxito, 20% error)
            Math.random() > 0.2 ? resolve() : reject();
        }, delay);
    });
}

// Mostrar mensaje de estado
function showStatusMessage(element, type, message) {
    element.className = 'status-message';
    element.classList.add('show', type);
    element.textContent = message;
    
    // Auto-ocultar después de 5 segundos
    setTimeout(() => {
        element.classList.remove('show');
    }, 5000);
}

// ============================================
// CARGAR EMAIL GUARDADO (SI EXISTE)
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        loginEmailInput.value = rememberedEmail;
        document.getElementById('rememberMe').checked = true;
    }
});

// ============================================
// MANEJO DEL ENLACE "¿Olvidaste tu contraseña?"
// ============================================

const forgotPasswordLink = document.querySelector('.forgot-password');
const forgotPasswordModal = document.getElementById('forgotPasswordModal');
const modalContent = document.getElementById('modalContent');
const closeModalBtn = document.getElementById('closeModal');
const cancelModalBtn = document.getElementById('cancelModal');

// Abrir modal
forgotPasswordLink.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
});

function openModal() {
    forgotPasswordModal.classList.remove('opacity-0', 'pointer-events-none');
    forgotPasswordModal.classList.add('opacity-100');
    
    setTimeout(() => {
        modalContent.classList.remove('scale-95');
        modalContent.classList.add('scale-100', 'animate-scale-in');
    }, 10);
    
    // Focus en el input de email
    setTimeout(() => {
        document.getElementById('forgotPasswordEmail').focus();
    }, 300);
}

// Cerrar modal
function closeModal() {
    modalContent.classList.remove('scale-100');
    modalContent.classList.add('scale-95');
    
    setTimeout(() => {
        forgotPasswordModal.classList.add('opacity-0', 'pointer-events-none');
        forgotPasswordModal.classList.remove('opacity-100');
        
        // Limpiar formulario
        document.getElementById('forgotPasswordForm').reset();
        clearError('forgotPasswordEmail', 'forgotPasswordEmailError');
        
        const message = document.getElementById('forgotPasswordMessage');
        message.classList.remove('show', 'success', 'error');
    }, 300);
}

closeModalBtn.addEventListener('click', closeModal);
cancelModalBtn.addEventListener('click', closeModal);

// Cerrar al hacer clic fuera del modal
forgotPasswordModal.addEventListener('click', (e) => {
    if (e.target === forgotPasswordModal) {
        closeModal();
    }
});

// Cerrar con tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !forgotPasswordModal.classList.contains('pointer-events-none')) {
        closeModal();
    }
});

// ============================================
// VALIDACIÓN Y ENVÍO DE RECUPERACIÓN DE CONTRASEÑA
// ============================================

const forgotPasswordForm = document.getElementById('forgotPasswordForm');
const forgotPasswordEmailInput = document.getElementById('forgotPasswordEmail');
const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
const forgotPasswordMessage = document.getElementById('forgotPasswordMessage');

// Validación en tiempo real
forgotPasswordEmailInput.addEventListener('blur', () => {
    const validation = validateEmail(forgotPasswordEmailInput.value);
    if (!validation.valid) {
        showError('forgotPasswordEmail', 'forgotPasswordEmailError', validation.message);
    } else {
        clearError('forgotPasswordEmail', 'forgotPasswordEmailError');
    }
});

forgotPasswordEmailInput.addEventListener('input', () => {
    if (forgotPasswordEmailInput.value) {
        clearError('forgotPasswordEmail', 'forgotPasswordEmailError');
    }
});

// Envío del formulario
forgotPasswordForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = forgotPasswordEmailInput.value.trim();
    
    // Validar email
    const emailValidation = validateEmail(email);
    if (!emailValidation.valid) {
        showError('forgotPasswordEmail', 'forgotPasswordEmailError', emailValidation.message);
        return;
    }
    
    // Mostrar estado de carga
    forgotPasswordBtn.classList.add('loading');
    forgotPasswordBtn.disabled = true;
    
    // Simular envío de email (reemplazar con tu lógica real)
    try {
        await simulateAPICall(2000);
        
        // Éxito
        showStatusMessage(
            forgotPasswordMessage, 
            'success', 
            '✓ Enlace enviado! Revisa tu correo electrónico.'
        );
        
        // Cerrar modal después de 3 segundos
        setTimeout(() => {
            closeModal();
        }, 3000);
        
    } catch (error) {
        // Error
        showStatusMessage(
            forgotPasswordMessage, 
            'error', 
            'No se pudo enviar el enlace. Intenta nuevamente.'
        );
    } finally {
        forgotPasswordBtn.classList.remove('loading');
        forgotPasswordBtn.disabled = false;
    }
});

// ============================================
// PREVENIR ENVÍO ACCIDENTAL CON ENTER
// ============================================

document.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && input.type !== 'submit') {
            e.preventDefault();
            // Mover al siguiente input
            const form = input.closest('form');
            const inputs = Array.from(form.querySelectorAll('.form-input'));
            const currentIndex = inputs.indexOf(input);
            if (currentIndex < inputs.length - 1) {
                inputs[currentIndex + 1].focus();
            }
        }
    });
});

// ============================================
// ANIMACIÓN DE FOCUS AUTOMÁTICO
// ============================================

// Focus automático en el primer input cuando se cambia de formulario
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
            const isFlipped = cardWrapper.classList.contains('flip');
            setTimeout(() => {
                if (isFlipped) {
                    registerNameInput.focus();
                } else {
                    loginEmailInput.focus();
                }
            }, 400);
        }
    });
});

observer.observe(cardWrapper, { attributes: true });

// ============================================
// EFECTOS DE SONIDO (OPCIONAL)
// ============================================

// Puedes agregar efectos de sonido para mejorar la experiencia
function playSound(type) {
    // Implementar con Web Audio API o etiquetas <audio>
    // Ejemplo: success sound, error sound, click sound
}

// ============================================
// CONSOLA DE BIENVENIDA
// ============================================

console.log('%c✨ Sistema de Login/Registro v1.0', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%c🔐 Creado con HTML, CSS y JavaScript Vanilla', 'color: #8b5cf6; font-size: 14px;');
console.log('%cCaracterísticas:', 'color: #ec4899; font-size: 14px; font-weight: bold;');
console.log('• Validación en tiempo real');
console.log('• Animaciones 2D y 3D');
console.log('• Modo oscuro/claro');
console.log('• Responsive design');
console.log('• Indicador de fortaleza de contraseña');
console.log('• Efectos ripple y hover');
