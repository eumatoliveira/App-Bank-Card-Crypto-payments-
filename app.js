// ===== APP STATE =====
const state = {
    currentScreen: 'home',
    balanceVisible: true,
    selectedCrypto: 'btc',
    selectedCard: null,
    cryptoRates: {
        btc: 325450.00,
        eth: 12850.00,
        usdt: 5.45
    }
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
});

function initializeApp() {
    console.log('PayGate App Initialized');
    showScreen('home');
}

// ===== EVENT LISTENERS =====
function setupEventListeners() {
    // Navigation
    setupNavigation();

    // Quick Actions
    setupQuickActions();

    // PIX Payment
    setupPixPayment();

    // Card Payment
    setupCardPayment();

    // Crypto Payment
    setupCryptoPayment();

    // Invoice
    setupInvoice();

    // Help
    setupHelp();

    // Balance Toggle
    setupBalanceToggle();
}

// ===== NAVIGATION =====
function setupNavigation() {
    // Bottom navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const screen = item.dataset.screen;
            if (screen === 'payment') {
                // Show payment options modal or default to PIX
                showScreen('pix');
            } else if (screen === 'profile') {
                showToast('Funcionalidade em desenvolvimento');
            } else if (screen) {
                showScreen(screen);
                updateNavigation(item);
            }
        });
    });

    // Back buttons
    const backButtons = document.querySelectorAll('.back-btn');
    backButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetScreen = btn.dataset.back || 'home';
            showScreen(targetScreen);
        });
    });

    // Help button in navbar
    const helpBtn = document.getElementById('helpBtn');
    if (helpBtn) {
        helpBtn.addEventListener('click', () => {
            showScreen('help');
        });
    }
}

function updateNavigation(activeItem) {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));
    activeItem.classList.add('active');
}

function showScreen(screenName) {
    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));

    // Show target screen
    const targetScreen = document.getElementById(`${screenName}Screen`);
    if (targetScreen) {
        targetScreen.classList.add('active');
        state.currentScreen = screenName;

        // Update bottom navigation
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            if (item.dataset.screen === screenName) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }
}

// ===== QUICK ACTIONS =====
function setupQuickActions() {
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.action;
            handleQuickAction(action);
        });
    });
}

function handleQuickAction(action) {
    const screenMap = {
        'pix': 'pix',
        'card': 'card',
        'crypto': 'crypto',
        'invoice': 'invoice'
    };

    const screen = screenMap[action];
    if (screen) {
        showScreen(screen);
    }
}

// ===== BALANCE TOGGLE =====
function setupBalanceToggle() {
    const toggleBtn = document.getElementById('toggleBalance');
    const balanceAmount = document.getElementById('balanceAmount');

    if (toggleBtn && balanceAmount) {
        toggleBtn.addEventListener('click', () => {
            state.balanceVisible = !state.balanceVisible;

            if (state.balanceVisible) {
                balanceAmount.textContent = 'R$ 12.450,80';
            } else {
                balanceAmount.textContent = '••••••';
            }

            // Add animation
            balanceAmount.style.transform = 'scale(0.95)';
            setTimeout(() => {
                balanceAmount.style.transform = 'scale(1)';
            }, 100);
        });
    }
}

// ===== PIX PAYMENT =====
function setupPixPayment() {
    // PIX type selection
    const pixOptions = document.querySelectorAll('.pix-option');
    pixOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Remove active class from all options
            pixOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');

            // Show corresponding content
            const pixType = option.dataset.pixType;
            showPixContent(pixType);
        });
    });

    // Confirm PIX payment
    const confirmPixBtn = document.getElementById('confirmPixBtn');
    if (confirmPixBtn) {
        confirmPixBtn.addEventListener('click', () => {
            const pixKey = document.getElementById('pixKeyInput')?.value;
            const amount = document.getElementById('pixAmountInput')?.value;

            if (!pixKey || !amount) {
                showToast('Preencha todos os campos', 'error');
                return;
            }

            processPayment('PIX', amount);
        });
    }
}

function showPixContent(type) {
    const qrCodeContent = document.getElementById('pixQRCode');
    const keyContent = document.getElementById('pixKey');

    if (type === 'qrcode') {
        qrCodeContent.classList.remove('hidden');
        keyContent.classList.add('hidden');
    } else {
        qrCodeContent.classList.add('hidden');
        keyContent.classList.remove('hidden');
    }
}

// ===== CARD PAYMENT =====
function setupCardPayment() {
    // Card selection
    const cardItems = document.querySelectorAll('.card-item');
    cardItems.forEach(card => {
        card.addEventListener('click', () => {
            // Remove selection from all cards
            cardItems.forEach(c => {
                const visual = c.querySelector('.card-visual');
                if (visual) {
                    visual.style.transform = 'scale(1)';
                    visual.style.boxShadow = 'var(--shadow-md)';
                }
            });

            // Select clicked card
            const visual = card.querySelector('.card-visual');
            if (visual) {
                visual.style.transform = 'scale(1.02)';
                visual.style.boxShadow = 'var(--shadow-lg)';
            }

            state.selectedCard = card.dataset.card;
        });
    });

    // Add card button
    const addCardBtn = document.getElementById('addCardBtn');
    if (addCardBtn) {
        addCardBtn.addEventListener('click', () => {
            showToast('Funcionalidade de adicionar cartão em desenvolvimento');
        });
    }

    // Confirm card payment
    const confirmCardBtn = document.getElementById('confirmCardBtn');
    if (confirmCardBtn) {
        confirmCardBtn.addEventListener('click', () => {
            const amount = document.getElementById('cardAmountInput')?.value;
            const cvv = document.getElementById('cardCVVInput')?.value;

            if (!state.selectedCard) {
                showToast('Selecione um cartão', 'error');
                return;
            }

            if (!amount || !cvv) {
                showToast('Preencha todos os campos', 'error');
                return;
            }

            if (cvv.length !== 3) {
                showToast('CVV inválido', 'error');
                return;
            }

            processPayment('Cartão', amount);
        });
    }
}

// ===== CRYPTO PAYMENT =====
function setupCryptoPayment() {
    // Crypto selection
    const cryptoOptions = document.querySelectorAll('.crypto-option');
    cryptoOptions.forEach(option => {
        option.addEventListener('click', () => {
            // Remove active class from all options
            cryptoOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');

            // Update selected crypto
            state.selectedCrypto = option.dataset.crypto;

            // Update conversion
            updateCryptoConversion();
        });
    });

    // Amount input listener
    const cryptoAmountInput = document.getElementById('cryptoAmountInput');
    if (cryptoAmountInput) {
        cryptoAmountInput.addEventListener('input', () => {
            updateCryptoConversion();
        });
    }

    // Confirm crypto payment
    const confirmCryptoBtn = document.getElementById('confirmCryptoBtn');
    if (confirmCryptoBtn) {
        confirmCryptoBtn.addEventListener('click', () => {
            const wallet = document.getElementById('cryptoWalletInput')?.value;
            const amount = document.getElementById('cryptoAmountInput')?.value;

            if (!wallet || !amount) {
                showToast('Preencha todos os campos', 'error');
                return;
            }

            processPayment('Crypto', amount);
        });
    }
}

function updateCryptoConversion() {
    const amountInput = document.getElementById('cryptoAmountInput');
    const conversionValue = document.getElementById('cryptoConversion');

    if (!amountInput || !conversionValue) return;

    const amount = parseFloat(amountInput.value.replace(/[^\d,]/g, '').replace(',', '.')) || 0;
    const rate = state.cryptoRates[state.selectedCrypto];
    const cryptoAmount = amount / rate;

    const cryptoSymbols = {
        btc: 'BTC',
        eth: 'ETH',
        usdt: 'USDT'
    };

    conversionValue.textContent = `${cryptoAmount.toFixed(8)} ${cryptoSymbols[state.selectedCrypto]}`;
}

// ===== INVOICE =====
function setupInvoice() {
    const downloadBtn = document.getElementById('downloadInvoiceBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            showToast('Download da fatura iniciado');
            // Simulate download
            setTimeout(() => {
                showToast('Fatura baixada com sucesso!');
            }, 1500);
        });
    }
}

// ===== HELP =====
function setupHelp() {
    // FAQ accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const isActive = faqItem.classList.contains('active');

            // Close all FAQ items
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
            });

            // Toggle current item
            if (!isActive) {
                faqItem.classList.add('active');
            }
        });
    });
}

// ===== PAYMENT PROCESSING =====
function processPayment(method, amount) {
    // Show loading state
    showToast('Processando pagamento...');

    // Simulate payment processing
    setTimeout(() => {
        // Clear form inputs
        clearPaymentForms();

        // Show success message
        showToast(`Pagamento de ${amount} via ${method} realizado com sucesso!`);

        // Return to home screen
        setTimeout(() => {
            showScreen('home');
        }, 1500);
    }, 2000);
}

function clearPaymentForms() {
    // Clear PIX form
    const pixKeyInput = document.getElementById('pixKeyInput');
    const pixAmountInput = document.getElementById('pixAmountInput');
    if (pixKeyInput) pixKeyInput.value = '';
    if (pixAmountInput) pixAmountInput.value = '';

    // Clear card form
    const cardAmountInput = document.getElementById('cardAmountInput');
    const cardCVVInput = document.getElementById('cardCVVInput');
    if (cardAmountInput) cardAmountInput.value = '';
    if (cardCVVInput) cardCVVInput.value = '';

    // Clear crypto form
    const cryptoWalletInput = document.getElementById('cryptoWalletInput');
    const cryptoAmountInput = document.getElementById('cryptoAmountInput');
    if (cryptoWalletInput) cryptoWalletInput.value = '';
    if (cryptoAmountInput) cryptoAmountInput.value = '';
}

// ===== TOAST NOTIFICATION =====
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = toast.querySelector('.toast-message');
    const toastIcon = toast.querySelector('.toast-icon');

    if (!toast || !toastMessage) return;

    // Update message
    toastMessage.textContent = message;

    // Update icon based on type
    if (type === 'error') {
        toastIcon.innerHTML = `
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
            <path d="M15 9L9 15M9 9L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        `;
        toastIcon.style.color = 'var(--color-error)';
    } else {
        toastIcon.innerHTML = `
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
            <path d="M8 12L11 15L16 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        `;
        toastIcon.style.color = 'var(--color-success-light)';
    }

    // Show toast
    toast.classList.add('show');

    // Hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ===== UTILITY FUNCTIONS =====
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    }).format(date);
}

// ===== ANIMATIONS =====
function addRippleEffect(element, event) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    element.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add ripple effect to buttons
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('button, .action-btn, .card-item');
    buttons.forEach(button => {
        button.addEventListener('click', function (e) {
            // Only add ripple if element has position relative or absolute
            const position = window.getComputedStyle(this).position;
            if (position === 'static') {
                this.style.position = 'relative';
            }
            this.style.overflow = 'hidden';

            addRippleEffect(this, e);
        });
    });
});

// ===== SMOOTH SCROLLING =====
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

// ===== PREVENT ZOOM ON DOUBLE TAP (Mobile) =====
let lastTouchEnd = 0;
document.addEventListener('touchend', (event) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// ===== SERVICE WORKER (PWA Support) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker registration would go here for PWA functionality
        console.log('App ready for PWA installation');
    });
}

console.log('PayGate App - All systems operational ✓');
