// DOM Elements
const sign_in_btn = document.querySelector("#sign-in-btn");
const sign_up_btn = document.querySelector("#sign-up-btn");
const container = document.querySelector(".container");
const sign_in_form = document.querySelector(".sign-in-form");
const sign_up_form = document.querySelector(".sign-up-form");

// Event Listeners
sign_up_btn.addEventListener("click", () => {
    container.classList.add("sign-up-mode");
    animateFormTransition();
});

sign_in_btn.addEventListener("click", () => {
    container.classList.remove("sign-up-mode");
    animateFormTransition();
});

// Form submission handlers
sign_in_form.addEventListener("submit", handleSignIn);
sign_up_form.addEventListener("submit", handleSignUp);

// Animation function for smooth transitions
function animateFormTransition() {
    const forms = document.querySelectorAll("form");
    forms.forEach(form => {
        form.style.animation = "none";
        form.offsetHeight; // Trigger reflow
        form.style.animation = "fadeInUp 0.4s ease-out";
    });
}

// Handle Sign In
function handleSignIn(e) {
    e.preventDefault();
    const formData = new FormData(sign_in_form);
    const username = sign_in_form.querySelector('input[type="text"]').value;
    const password = sign_in_form.querySelector('input[type="password"]').value;
    
    // Add loading state
    const submitBtn = sign_in_form.querySelector('.btn');
    submitBtn.classList.add('loading');
    submitBtn.textContent = 'Signing in...';
    
    // Simulate API call
    setTimeout(() => {
        if (username && password) {
            showNotification('Successfully signed in!', 'success');
            // Reset form
            sign_in_form.reset();
        } else {
            showNotification('Please fill in all fields', 'error');
        }
        
        // Remove loading state
        submitBtn.classList.remove('loading');
        submitBtn.textContent = 'Login';
    }, 2000);
}

// Handle Sign Up
function handleSignUp(e) {
    e.preventDefault();
    const formData = new FormData(sign_up_form);
    const username = sign_up_form.querySelector('input[type="text"]').value;
    const email = sign_up_form.querySelector('input[type="email"]').value;
    const password = sign_up_form.querySelectorAll('input[type="password"]')[0].value;
    const confirmPassword = sign_up_form.querySelectorAll('input[type="password"]')[1].value;
    
    // Add loading state
    const submitBtn = sign_up_form.querySelector('.btn');
    submitBtn.classList.add('loading');
    submitBtn.textContent = 'Creating account...';
    
    // Validation
    if (!username || !email || !password || !confirmPassword) {
        showNotification('Please fill in all fields', 'error');
        submitBtn.classList.remove('loading');
        submitBtn.textContent = 'Sign up';
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        submitBtn.classList.remove('loading');
        submitBtn.textContent = 'Sign up';
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        submitBtn.classList.remove('loading');
        submitBtn.textContent = 'Sign up';
        return;
    }
    
    // Simulate API call
    setTimeout(() => {
        showNotification('Account created successfully!', 'success');
        // Reset form
        sign_up_form.reset();
        
        // Remove loading state
        submitBtn.classList.remove('loading');
        submitBtn.textContent = 'Sign up';
    }, 2000);
}

// Notification system
function showNotification(message, type) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4caf50' : '#f44336'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Input field animations
const inputFields = document.querySelectorAll('.input-field input');
inputFields.forEach(input => {
    input.addEventListener('focus', () => {
        input.parentElement.style.transform = 'scale(1.02)';
    });
    
    input.addEventListener('blur', () => {
        input.parentElement.style.transform = 'scale(1)';
    });
});

// Social media icons hover effect
const socialIcons = document.querySelectorAll('.social-icon');
socialIcons.forEach(icon => {
    icon.addEventListener('mouseenter', () => {
        icon.style.transform = 'translateY(-3px) scale(1.1)';
    });
    
    icon.addEventListener('mouseleave', () => {
        icon.style.transform = 'translateY(0) scale(1)';
    });
});

// Password visibility toggle
function addPasswordToggle() {
    const passwordFields = document.querySelectorAll('input[type="password"]');
    passwordFields.forEach(field => {
        const wrapper = field.parentElement;
        const toggleBtn = document.createElement('i');
        toggleBtn.className = 'fas fa-eye password-toggle';
        toggleBtn.style.cssText = `
            position: absolute;
            right: 15px;
            top: 50%;
            transform: translateY(-50%);
            cursor: pointer;
            color: #acacac;
            transition: color 0.3s;
        `;
        
        wrapper.style.position = 'relative';
        wrapper.appendChild(toggleBtn);
        
        toggleBtn.addEventListener('click', () => {
            if (field.type === 'password') {
                field.type = 'text';
                toggleBtn.className = 'fas fa-eye-slash password-toggle';
                toggleBtn.style.color = '#2196f3';
            } else {
                field.type = 'password';
                toggleBtn.className = 'fas fa-eye password-toggle';
                toggleBtn.style.color = '#acacac';
            }
        });
    });
}

// Initialize password toggles
addPasswordToggle();

// Add floating labels effect
function addFloatingLabels() {
    const inputs = document.querySelectorAll('.input-field input');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            if (!input.value) {
                input.parentElement.classList.remove('focused');
            }
        });
        
        // Check if input has value on load
        if (input.value) {
            input.parentElement.classList.add('focused');
        }
    });
}

// Initialize floating labels
addFloatingLabels();

// Add ripple effect to buttons
function addRippleEffect() {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize ripple effect
addRippleEffect();

// Add smooth scrolling for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open modals or notifications
        const notifications = document.querySelectorAll('.notification');
        notifications.forEach(notification => notification.remove());
    }
});

// Add form validation feedback
function addFormValidation() {
    const inputs = document.querySelectorAll('input[required]');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input.checkValidity()) {
                input.parentElement.style.borderColor = '#4caf50';
            } else {
                input.parentElement.style.borderColor = '#f44336';
            }
        });
    });
}

// Initialize form validation
addFormValidation();

// Add loading animation for page load
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.panel, .input-field, .btn').forEach(el => {
    observer.observe(el);
});
