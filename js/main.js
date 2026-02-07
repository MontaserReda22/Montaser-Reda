// ===== DOM Content Loaded Event =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeNavigation();
    initializeScrollEffects();
    initializeSkillBars();
    initializeProjectFilters();
    initializeChatbot();
    initializeSmartRecommendations();
    initializeVisitorAnalytics();
    initializeContactForm();
    initializeAnimations();
});

// ===== Navigation Functions =====
function initializeNavigation() {
    const header = document.getElementById('header');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMobile = document.getElementById('navMobile');
    const navLinks = document.querySelectorAll('.nav-link');

    // Header scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', function() {
        this.classList.toggle('active');
        navMobile.classList.toggle('active');
    });

    // Navigation link clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Close mobile menu
            mobileMenuBtn.classList.remove('active');
            navMobile.classList.remove('active');
            
            // Smooth scroll to section
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Update active navigation on scroll
    window.addEventListener('scroll', updateActiveNavigation);
}

function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const headerHeight = document.getElementById('header').offsetHeight;
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - headerHeight - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// ===== Scroll Effects =====
function initializeScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    // Observe all elements with animate-on-scroll class
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));
}

// ===== Skill Bars Animation =====
function initializeSkillBars() {
    const skillBars = document.querySelectorAll('.skill-fill');
    
    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillFill = entry.target;
                const width = skillFill.getAttribute('data-width');
                
                setTimeout(() => {
                    skillFill.style.width = width + '%';
                }, 200);
                
                skillObserver.unobserve(skillFill);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => skillObserver.observe(bar));
}

// ===== Project Filters =====
function initializeProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active filter button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter projects
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    card.style.display = 'block';
                } else {
                    card.classList.add('hidden');
                    setTimeout(() => {
                        if (card.classList.contains('hidden')) {
                            card.style.display = 'none';
                        }
                    }, 300);
                }
            });
        });
    });
}

// ===== Chatbot Functionality =====
function initializeChatbot() {
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const suggestionBtns = document.querySelectorAll('.suggestion-btn');

    // Toggle chatbot window
    chatbotToggle.addEventListener('click', function() {
        chatbotWindow.classList.toggle('active');
    });

    // Close chatbot window
    chatbotClose.addEventListener('click', function() {
        chatbotWindow.classList.remove('active');
    });

    // Send message function
    function sendMessage(message) {
        if (!message.trim()) return;

        // Add user message
        addMessage(message, 'user');
        
        // Clear input
        chatbotInput.value = '';
        
        // Simulate bot response
        setTimeout(() => {
            const response = getBotResponse(message);
            addMessage(response, 'bot');
        }, 1000);
    }

    // Send button click
    chatbotSend.addEventListener('click', function() {
        const message = chatbotInput.value;
        sendMessage(message);
    });

    // Enter key press
    chatbotInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const message = this.value;
            sendMessage(message);
        }
    });

    // Suggestion buttons
    suggestionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const message = this.getAttribute('data-message');
            sendMessage(message);
        });
    });

    // Add message to chat
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = text;
        
        messageDiv.appendChild(contentDiv);
        chatbotMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    // Bot response logic
    function getBotResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('خدمات') || lowerMessage.includes('خدمة')) {
            return 'أقدم خدمات تطوير تطبيقات الويب، دمج الذكاء الاصطناعي، تصميم واجهات المستخدم، والاستشارات التقنية. يمكنك مراجعة قسم الخدمات للمزيد من التفاصيل.';
        } else if (lowerMessage.includes('تواصل') || lowerMessage.includes('اتصال')) {
            return 'يمكنك التواصل معي عبر البريد الإلكتروني: montaserrade8@gmail.com أو رقم الهاتف: 01011405732. كما يمكنك ملء نموذج التواصل في الموقع.';
        } else if (lowerMessage.includes('أسعار') || lowerMessage.includes('سعر') || lowerMessage.includes('تكلفة')) {
            return 'أسعار الخدمات تبدأ من 1500$ لتصميم واجهات المستخدم، 2000$ لتطوير تطبيقات الويب، و3500$ لدمج الذكاء الاصطناعي. الاستشارات التقنية 100$/ساعة.';
        } else if (lowerMessage.includes('مشاريع') || lowerMessage.includes('أعمال')) {
            return 'لدي خبرة في تطوير منصات التجارة الإلكترونية، المساعدات الافتراضية، أنظمة إدارة المحتوى، وتطبيقات تحليل البيانات. يمكنك مراجعة قسم المشاريع لرؤية أعمالي.';
        } else if (lowerMessage.includes('خبرة') || lowerMessage.includes('تجربة')) {
            return 'لدي أكثر من 5 سنوات خبرة في تطوير الويب والذكاء الاصطناعي. أنجزت أكثر من 50 مشروع وعملت مع أكثر من 20 عميل راضٍ.';
        } else if (lowerMessage.includes('تقنيات') || lowerMessage.includes('برمجة')) {
            return 'أتقن JavaScript/TypeScript، React.js، Node.js، Python، وتقنيات الذكاء الاصطناعي مثل TensorFlow وOpenAI API. كما أعمل مع قواعد البيانات المختلفة.';
        } else if (lowerMessage.includes('مرحبا') || lowerMessage.includes('السلام') || lowerMessage.includes('أهلا')) {
            return 'أهلاً وسهلاً بك! أنا المساعد الافتراضي لمنتصر رضا نصر. كيف يمكنني مساعدتك اليوم؟';
        } else if (lowerMessage.includes('شكرا') || lowerMessage.includes('شكراً')) {
            return 'العفو! سعيد لمساعدتك. إذا كان لديك أي أسئلة أخرى، لا تتردد في السؤال.';
        } else {
            return 'شكراً لك على رسالتك. يمكنني مساعدتك في معرفة المزيد عن خدماتي، مشاريعي، أو طرق التواصل. ما الذي تود معرفته؟';
        }
    }
}

// ===== Smart Recommendations =====
function initializeSmartRecommendations() {
    const recommendations = document.getElementById('smartRecommendations');
    const recommendationText = document.getElementById('recommendationText');
    const dismissBtn = document.getElementById('dismissRecommendation');
    
    let userInterests = [];
    let recommendationShown = false;

    // Track user interactions
    function trackInteraction(section) {
        if (!userInterests.includes(section)) {
            userInterests.push(section);
        }
        
        // Show recommendation after user shows interest in multiple sections
        if (userInterests.length >= 2 && !recommendationShown) {
            showRecommendation();
            recommendationShown = true;
        }
    }

    // Show recommendation
    function showRecommendation() {
        let message = '';
        
        if (userInterests.includes('projects') && userInterests.includes('services')) {
            message = 'بناءً على اهتمامك بالمشاريع والخدمات، قد تكون مهتماً بالتواصل معي لمناقشة مشروعك القادم.';
        } else if (userInterests.includes('projects')) {
            message = 'بناءً على اهتمامك بالمشاريع، قد تكون مهتماً بخدمات تطوير تطبيقات الويب.';
        } else if (userInterests.includes('about')) {
            message = 'بناءً على اهتمامك بخبراتي، قد تكون مهتماً بمراجعة مشاريعي السابقة.';
        } else {
            message = 'بناءً على تصفحك للموقع، قد تكون مهتماً بالتواصل معي لمناقشة احتياجاتك التقنية.';
        }
        
        recommendationText.textContent = message;
        recommendations.classList.add('active');
        
        // Auto hide after 10 seconds
        setTimeout(() => {
            recommendations.classList.remove('active');
        }, 10000);
    }

    // Dismiss recommendation
    dismissBtn.addEventListener('click', function() {
        recommendations.classList.remove('active');
    });

    // Track section visits
    const sections = document.querySelectorAll('section[id]');
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                trackInteraction(sectionId);
            }
        });
    }, { threshold: 0.5 });

    sections.forEach(section => sectionObserver.observe(section));
}

// ===== Visitor Analytics =====
function initializeVisitorAnalytics() {
    const analytics = document.getElementById('visitorAnalytics');
    const todayVisitors = document.getElementById('todayVisitors');
    const topPage = document.getElementById('topPage');
    const avgTime = document.getElementById('avgTime');
    
    // Simulate analytics data
    function updateAnalytics() {
        const visitors = Math.floor(Math.random() * 50) + 100;
        const pages = ['المشاريع', 'الخدمات', 'نبذة عني', 'التواصل'];
        const randomPage = pages[Math.floor(Math.random() * pages.length)];
        const minutes = Math.floor(Math.random() * 5) + 2;
        const seconds = Math.floor(Math.random() * 60);
        
        todayVisitors.textContent = visitors;
        topPage.textContent = randomPage;
        avgTime.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }

    // Update analytics every 30 seconds
    updateAnalytics();
    setInterval(updateAnalytics, 30000);
    
    // Show analytics for admin (hidden by default)
    // analytics.style.display = 'block';
}

// ===== Contact Form =====
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Validate form
        if (!name || !email || !subject || !message) {
            showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('يرجى إدخال بريد إلكتروني صحيح', 'error');
            return;
        }
        
        // Simulate form submission
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            showNotification('تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.', 'success');
            contactForm.reset();
            
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// ===== Utility Functions =====
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 16px 20px;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// ===== Animations =====
function initializeAnimations() {
    // Add animate-on-scroll class to elements
    const elementsToAnimate = [
        '.section-header',
        '.stat-item',
        '.skill-card',
        '.project-card',
        '.service-card',
        '.contact-item'
    ];
    
    elementsToAnimate.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el, index) => {
            el.classList.add('animate-on-scroll');
            el.style.animationDelay = `${index * 0.1}s`;
        });
    });
}

// ===== Smooth Scrolling for All Links =====
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        
        const targetId = e.target.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const headerHeight = document.getElementById('header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }
});

// ===== Performance Optimization =====
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll events
const debouncedScrollHandler = debounce(updateActiveNavigation, 100);
window.addEventListener('scroll', debouncedScrollHandler);

// ===== Error Handling =====
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    // You can add error reporting here
});

// ===== Service Worker Registration (Optional) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment to register service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(error => console.log('SW registration failed'));
    });
}

// ===== Additional CSS for Notifications =====
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 12px;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 4px;
        margin-left: 12px;
        opacity: 0.8;
        transition: opacity 0.2s;
    }
    
    .notification-close:hover {
        opacity: 1;
    }
`;
document.head.appendChild(notificationStyles);



// ===== Advanced AI Features =====

// Enhanced Chatbot with Better AI Responses
function enhanceChatbotAI() {
    // More sophisticated response patterns
    const responsePatterns = {
        greetings: {
            patterns: ['مرحبا', 'السلام', 'أهلا', 'صباح', 'مساء', 'hello', 'hi'],
            responses: [
                'أهلاً وسهلاً بك! أنا المساعد الذكي لمنتصر رضا نصر. كيف يمكنني مساعدتك اليوم؟',
                'مرحباً! سعيد بلقائك. أنا هنا لمساعدتك في أي استفسار حول خدمات منتصر أو مشاريعه.',
                'أهلاً بك! أنا المساعد الافتراضي الذكي. ما الذي تود معرفته عن منتصر وخدماته؟'
            ]
        },
        services: {
            patterns: ['خدمات', 'خدمة', 'ماذا تقدم', 'services', 'what do you offer'],
            responses: [
                'منتصر يقدم خدمات متنوعة:\n• تطوير تطبيقات الويب (ابتداءً من 2000$)\n• دمج الذكاء الاصطناعي (ابتداءً من 3500$)\n• تصميم واجهات المستخدم (ابتداءً من 1500$)\n• استشارات تقنية (100$/ساعة)\n\nأي خدمة تهمك أكثر؟'
            ]
        },
        projects: {
            patterns: ['مشاريع', 'أعمال', 'portfolio', 'projects', 'work'],
            responses: [
                'منتصر أنجز أكثر من 50 مشروع متنوع:\n• منصات التجارة الإلكترونية الذكية\n• مساعدات افتراضية متقدمة\n• أنظمة إدارة المحتوى\n• تطبيقات تحليل البيانات\n• منصات التعلم الإلكتروني\n\nهل تريد معرفة تفاصيل أكثر عن مشروع معين؟'
            ]
        },
        contact: {
            patterns: ['تواصل', 'اتصال', 'contact', 'reach', 'email', 'phone'],
            responses: [
                'يمكنك التواصل مع منتصر بعدة طرق:\n📧 البريد الإلكتروني: montaserrade8@gmail.com\n📱 الهاتف: 01011405732\n📍 الموقع: المنصوره مصر\n\nكما يمكنك ملء نموذج التواصل في الموقع وسيتم الرد عليك خلال 24 ساعة.'
            ]
        },
        pricing: {
            patterns: ['أسعار', 'سعر', 'تكلفة', 'price', 'cost', 'pricing'],
            responses: [
                'إليك تفاصيل الأسعار:\n\n🌐 تطوير تطبيقات الويب: ابتداءً من 2000$\n🤖 دمج الذكاء الاصطناعي: ابتداءً من 3500$\n🎨 تصميم واجهات المستخدم: ابتداءً من 1500$\n💡 استشارات تقنية: 100$/ساعة\n\nالأسعار تختلف حسب تعقيد المشروع. هل تريد عرض سعر مخصص لمشروعك؟'
            ]
        },
        technologies: {
            patterns: ['تقنيات', 'برمجة', 'لغات', 'technologies', 'programming', 'tech stack'],
            responses: [
                'منتصر يتقن مجموعة واسعة من التقنيات:\n\n💻 Frontend: React.js, Vue.js, JavaScript/TypeScript\n⚙️ Backend: Node.js, Python, Django, FastAPI\n🤖 AI/ML: TensorFlow, PyTorch, OpenAI API\n🗄️ قواعد البيانات: PostgreSQL, MongoDB, Redis\n☁️ Cloud: AWS, Google Cloud\n\nأي تقنية تهمك أكثر؟'
            ]
        },
        experience: {
            patterns: ['خبرة', 'تجربة', 'experience', 'background'],
            responses: [
                'منتصر لديه خبرة واسعة:\n\n⏰ أكثر من 5 سنوات في تطوير الويب\n🎓 بكالوريوس هندسة الحاسوب\n🏆 أكثر من 50 مشروع منجز\n😊 أكثر من 20 عميل راضٍ\n📜 شهادات مهنية متعددة\n\nبدأ رحلته في البرمجة منذ الجامعة وتخصص في دمج الذكاء الاصطناعي مع تطوير الويب.'
            ]
        },
        thanks: {
            patterns: ['شكرا', 'شكراً', 'thank', 'thanks'],
            responses: [
                'العفو! سعيد لمساعدتك. إذا كان لديك أي أسئلة أخرى، لا تتردد في السؤال.',
                'لا شكر على واجب! أنا هنا دائماً لمساعدتك.',
                'أهلاً وسهلاً! هذا واجبي. هل تحتاج لأي مساعدة أخرى؟'
            ]
        }
    };

    // Enhanced response function
    window.getEnhancedBotResponse = function(message) {
        const lowerMessage = message.toLowerCase();
        
        // Find matching pattern
        for (const [category, data] of Object.entries(responsePatterns)) {
            for (const pattern of data.patterns) {
                if (lowerMessage.includes(pattern)) {
                    const responses = data.responses;
                    return responses[Math.floor(Math.random() * responses.length)];
                }
            }
        }
        
        // Default responses for unmatched queries
        const defaultResponses = [
            'شكراً لك على سؤالك. يمكنني مساعدتك في معرفة المزيد عن خدمات منتصر، مشاريعه، أو طرق التواصل معه. ما الذي تود معرفته تحديداً؟',
            'أعتذر، لم أفهم سؤالك بوضوح. يمكنك سؤالي عن الخدمات، المشاريع، الأسعار، أو طرق التواصل. كيف يمكنني مساعدتك؟',
            'أنا هنا لمساعدتك! يمكنني الإجابة على أسئلة حول خبرة منتصر، مشاريعه، خدماته، أو أي معلومات أخرى تحتاجها. ما هو سؤالك؟'
        ];
        
        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    };
}

// Smart User Behavior Analysis
function initializeUserBehaviorAnalysis() {
    let userSession = {
        startTime: Date.now(),
        pageViews: [],
        interactions: [],
        interests: [],
        scrollDepth: 0,
        timeSpent: {}
    };

    // Track page sections viewed
    function trackSectionView(sectionId, timeSpent) {
        if (!userSession.timeSpent[sectionId]) {
            userSession.timeSpent[sectionId] = 0;
        }
        userSession.timeSpent[sectionId] += timeSpent;
        
        // Determine user interests based on time spent
        if (userSession.timeSpent[sectionId] > 5000) { // 5 seconds
            if (!userSession.interests.includes(sectionId)) {
                userSession.interests.push(sectionId);
            }
        }
    }

    // Track scroll depth
    function trackScrollDepth() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        userSession.scrollDepth = Math.max(userSession.scrollDepth, scrollPercent);
    }

    // Track interactions
    function trackInteraction(type, element) {
        userSession.interactions.push({
            type: type,
            element: element,
            timestamp: Date.now()
        });
    }

    // Generate personalized recommendations
    function generateRecommendations() {
        const recommendations = [];
        
        if (userSession.interests.includes('projects') && userSession.interests.includes('services')) {
            recommendations.push({
                type: 'contact',
                message: 'يبدو أنك مهتم بالمشاريع والخدمات. هل تريد مناقشة مشروعك القادم؟',
                action: 'تواصل الآن',
                link: '#contact'
            });
        } else if (userSession.timeSpent.projects > 10000) {
            recommendations.push({
                type: 'services',
                message: 'أعجبتك المشاريع؟ تعرف على الخدمات التي يمكنني تقديمها لك.',
                action: 'استكشف الخدمات',
                link: '#services'
            });
        } else if (userSession.timeSpent.about > 8000) {
            recommendations.push({
                type: 'projects',
                message: 'بناءً على اهتمامك بخبراتي، قد تود مراجعة مشاريعي السابقة.',
                action: 'شاهد المشاريع',
                link: '#projects'
            });
        } else if (userSession.scrollDepth > 70) {
            recommendations.push({
                type: 'contact',
                message: 'لقد تصفحت معظم الموقع. هل تريد بدء مشروع معي؟',
                action: 'ابدأ مشروعك',
                link: '#contact'
            });
        }
        
        return recommendations;
    }

    // Show smart recommendation
    function showSmartRecommendation() {
        const recommendations = generateRecommendations();
        if (recommendations.length > 0) {
            const rec = recommendations[0];
            const recommendationElement = document.getElementById('smartRecommendations');
            const textElement = document.getElementById('recommendationText');
            
            if (recommendationElement && textElement) {
                textElement.textContent = rec.message;
                
                // Update action button
                const actionBtn = recommendationElement.querySelector('.btn-primary');
                if (actionBtn) {
                    actionBtn.textContent = rec.action;
                    actionBtn.href = rec.link;
                }
                
                recommendationElement.classList.add('active');
            }
        }
    }

    // Event listeners
    window.addEventListener('scroll', debounce(trackScrollDepth, 100));
    
    // Track clicks
    document.addEventListener('click', function(e) {
        if (e.target.matches('a, button')) {
            trackInteraction('click', e.target.textContent || e.target.className);
        }
    });

    // Section observation for time tracking
    const sections = document.querySelectorAll('section[id]');
    const sectionTimes = {};
    
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            const sectionId = entry.target.id;
            
            if (entry.isIntersecting) {
                sectionTimes[sectionId] = Date.now();
            } else if (sectionTimes[sectionId]) {
                const timeSpent = Date.now() - sectionTimes[sectionId];
                trackSectionView(sectionId, timeSpent);
                delete sectionTimes[sectionId];
            }
        });
    }, { threshold: 0.5 });

    sections.forEach(section => sectionObserver.observe(section));

    // Show recommendations after user engagement
    setTimeout(() => {
        if (userSession.interests.length > 0 || userSession.scrollDepth > 50) {
            showSmartRecommendation();
        }
    }, 30000); // After 30 seconds

    // Store user session data
    window.userSession = userSession;
}

// Advanced Analytics Dashboard
function initializeAdvancedAnalytics() {
    const analytics = {
        pageViews: 0,
        uniqueVisitors: 0,
        bounceRate: 0,
        avgSessionDuration: 0,
        topPages: ['المشاريع', 'الخدمات', 'نبذة عني'],
        deviceTypes: { desktop: 65, mobile: 30, tablet: 5 },
        trafficSources: { direct: 40, search: 35, social: 15, referral: 10 }
    };

    function updateAnalyticsDisplay() {
        // Simulate real-time data updates
        analytics.pageViews += Math.floor(Math.random() * 3) + 1;
        analytics.uniqueVisitors += Math.floor(Math.random() * 2);
        
        const elements = {
            todayVisitors: document.getElementById('todayVisitors'),
            topPage: document.getElementById('topPage'),
            avgTime: document.getElementById('avgTime')
        };

        if (elements.todayVisitors) {
            elements.todayVisitors.textContent = analytics.uniqueVisitors + 127;
        }
        
        if (elements.topPage) {
            const randomPage = analytics.topPages[Math.floor(Math.random() * analytics.topPages.length)];
            elements.topPage.textContent = randomPage;
        }
        
        if (elements.avgTime) {
            const minutes = Math.floor(Math.random() * 3) + 3;
            const seconds = Math.floor(Math.random() * 60);
            elements.avgTime.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }
    }

    // Update every 15 seconds
    setInterval(updateAnalyticsDisplay, 15000);
    updateAnalyticsDisplay();
}

// AI-Powered Content Suggestions
function initializeContentSuggestions() {
    const contentSuggestions = {
        'projects': [
            'هل تريد رؤية مشروع مشابه لفكرتك؟',
            'تعرف على التقنيات المستخدمة في هذا المشروع',
            'شاهد دراسة حالة مفصلة لهذا المشروع'
        ],
        'services': [
            'احصل على استشارة مجانية لمشروعك',
            'تعرف على الباقة المناسبة لاحتياجاتك',
            'شاهد أمثلة على مشاريع مشابهة'
        ],
        'about': [
            'تعرف على مشاريعي السابقة',
            'شاهد شهادات العملاء',
            'تصفح مهاراتي التقنية'
        ]
    };

    function showContentSuggestion(section) {
        const suggestions = contentSuggestions[section];
        if (suggestions && suggestions.length > 0) {
            const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
            
            // Create suggestion popup
            const suggestionPopup = document.createElement('div');
            suggestionPopup.className = 'content-suggestion';
            suggestionPopup.innerHTML = `
                <div class="suggestion-content">
                    <p>${randomSuggestion}</p>
                    <button class="btn btn-small btn-primary">نعم، أهتم</button>
                    <button class="btn btn-small btn-outline">لا، شكراً</button>
                </div>
            `;
            
            // Add styles
            suggestionPopup.style.cssText = `
                position: fixed;
                bottom: 100px;
                right: 20px;
                background: white;
                border: 1px solid #e2e8f0;
                border-radius: 12px;
                padding: 16px;
                box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
                z-index: 1001;
                max-width: 300px;
                animation: slideInUp 0.3s ease-out;
            `;
            
            document.body.appendChild(suggestionPopup);
            
            // Handle button clicks
            const buttons = suggestionPopup.querySelectorAll('button');
            buttons.forEach(btn => {
                btn.addEventListener('click', () => {
                    suggestionPopup.remove();
                });
            });
            
            // Auto remove after 8 seconds
            setTimeout(() => {
                if (suggestionPopup.parentNode) {
                    suggestionPopup.remove();
                }
            }, 8000);
        }
    }

    // Show suggestions based on user behavior
    window.showContentSuggestion = showContentSuggestion;
}

// Initialize all AI features
document.addEventListener('DOMContentLoaded', function() {
    enhanceChatbotAI();
    initializeUserBehaviorAnalysis();
    initializeAdvancedAnalytics();
    initializeContentSuggestions();
    
    // Replace the original bot response function
    if (window.getBotResponse) {
        window.getBotResponse = window.getEnhancedBotResponse;
    }
});

// Add additional CSS for AI features
const aiStyles = document.createElement('style');
aiStyles.textContent = `
    @keyframes slideInUp {
        from {
            transform: translateY(100%);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    .content-suggestion {
        font-family: 'Cairo', sans-serif;
    }
    
    .suggestion-content p {
        margin-bottom: 12px;
        color: #1e293b;
        font-size: 14px;
    }
    
    .suggestion-content {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }
    
    .suggestion-content button {
        font-size: 12px;
        padding: 6px 12px;
    }
`;
document.head.appendChild(aiStyles);

