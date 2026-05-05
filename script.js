// ============================================
// NAVEGACIÓN ACTIVA
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
});

// ============================================
// SCROLL SMOOTH MEJORADO
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ============================================
// ANIMACIÓN DE ENTRADA
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.project-card, .skill-category, .contact-item').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ============================================
// EFECTO PARALLAX EN HERO
// ============================================

const hero = document.querySelector('.hero-background');
if (hero) {
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        hero.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    });
}

// ============================================
// ANIMACIÓN DE BARRAS DE HABILIDADES
// ============================================

const skillBars = document.querySelectorAll('.skill-progress');
const skillSection = document.querySelector('.skills');

if (skillSection) {
    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach(bar => {
                    const width = bar.style.width;
                    bar.style.width = '0';
                    setTimeout(() => {
                        bar.style.transition = 'width 1.5s ease-out';
                        bar.style.width = width;
                    }, 100);
                });
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    skillObserver.observe(skillSection);
}

// ============================================
// FORMULARIO DE CONTACTO
// ============================================

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        if (name && email && message) {
            alert('¡Gracias por tu mensaje! Me pondré en contacto pronto.');
            this.reset();
        }
    });
}

// ============================================
// TOGGLE MENÚ MOBILE
// ============================================

const navToggle = document.querySelector('.nav-toggle');
const navLinksMenu = document.querySelector('.nav-links');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navLinksMenu.style.display = navLinksMenu.style.display === 'flex' ? 'none' : 'flex';
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinksMenu.style.display = 'none';
        });
    });
}
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos que debería animar
    document.querySelectorAll('.project-card, .feature, .example-box').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ================================================
// BÚSQUEDA EN TABLA DE CONTENIDOS (Opcional)
// ================================================

function searchInTOC(searchTerm) {
    const tocLinks = document.querySelectorAll('.toc a');
    
    tocLinks.forEach(link => {
        const text = link.textContent.toLowerCase();
        if (text.includes(searchTerm.toLowerCase())) {
            link.style.display = 'block';
        } else {
            link.style.display = 'none';
        }
    });
}

// ================================================
// COPY TO CLIPBOARD PARA CÓDIGO (Futuro)
// ================================================

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        console.log('Copiado al portapapeles');
    });
}

// ================================================
// TEMA OSCURO (Opcional - Futuro)
// ================================================

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Cargar preferencia de tema guardada
window.addEventListener('load', () => {
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
    }
});

// ================================================
// ANALYTICS (Opcional - Futuro)
// ================================================

function trackEvent(eventName, eventData) {
    console.log(`Evento: ${eventName}`, eventData);
    // Aquí irían llamadas a Google Analytics u otro servicio
}

// ================================================
// FORMULARIO DE CONTACTO (Futuro)
// ================================================

function submitContactForm(formElement) {
    const formData = new FormData(formElement);
    
    // Aquí iría la lógica para enviar el formulario
    console.log('Formulario enviado:', Object.fromEntries(formData));
    
    // Mostrar mensaje de éxito
    showNotification('Mensaje enviado con éxito', 'success');
}

// ================================================
// NOTIFICACIONES
// ================================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${type === 'success' ? '#10b981' : '#3b82f6'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ================================================
// ESTILOS DE ANIMACIÓN (CSS IN JS)
// ================================================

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
    
    .toc a.active {
        background-color: rgba(37, 99, 235, 0.1);
        color: #2563eb;
        font-weight: 600;
    }
`;
document.head.appendChild(style);

// ================================================
// FUNCIONES ÚTILES
// ================================================

// Obtener parámetro de URL
function getURLParameter(paramName) {
    const searchParams = new URLSearchParams(window.location.search);
    return searchParams.get(paramName);
}

// Scroll a elemento específico
function scrollToElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Detectar dispositivo móvil
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

console.log('Script.js cargado exitosamente');
