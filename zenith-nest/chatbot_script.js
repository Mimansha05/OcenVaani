document.addEventListener('DOMContentLoaded', function() {
    /* ===== DOM Elements ===== */
    const menuButton = document.getElementById('menu-button');
    const faqButton = document.getElementById('faq-button');
    const shareButton = document.getElementById('share-button');
    const themeToggle = document.getElementById('theme-toggle');
    const closeSidebar = document.getElementById('close-sidebar');
    const closeFaq = document.getElementById('close-faq');
    const sidebar = document.getElementById('sidebar');
    const faqPanel = document.getElementById('faq-panel');
    const overlay = document.getElementById('overlay');
    const messageInput = document.getElementById('message-input');
    const sendButton = document.getElementById('send-button');
    const micButton = document.getElementById('mic-button');
    const chatMessages = document.getElementById('chat-messages');
    const greetingContainer = document.getElementById('greeting-container');
    const logoContainer = document.getElementById('logo-container');
    const newChatButton = document.getElementById('new-chat');
    const faqQuestions = document.querySelectorAll('.faq-question');
    const loadingContainer = document.getElementById('loading-container');
    // Dock buttons
    const dockNew = document.getElementById('dock-new');
    const dockHistory = document.getElementById('dock-history');
    const dockSaved = document.getElementById('dock-saved');
    const dockSettings = document.getElementById('dock-settings');
    const dockHelp = document.getElementById('dock-help');
    const dockGlobe = document.getElementById('dock-globe');
    const dockLayers = document.getElementById('dock-layers');

    let conversationStarted = false;

    /* ===== Helpers ===== */
    function wheelSVG(size = 18, color = '#0a192f') {
        return `\n<svg width="${size}" height="${size}" viewBox="0 0 24 24" class="mini-wheel" aria-hidden="true">\n  <circle cx="12" cy="12" r="1.8" fill="${color}"/>\n  <g stroke="${color}" stroke-linecap="round" stroke-width="1.6">\n    <line x1="12" y1="2.8" x2="12" y2="6.5"/>\n    <line x1="12" y1="21.2" x2="12" y2="17.5"/>\n    <line x1="2.8" y1="12" x2="6.5" y2="12"/>\n    <line x1="21.2" y1="12" x2="17.5" y2="12"/>\n    <line x1="5.6" y1="5.6" x2="8.2" y2="8.2"/>\n    <line x1="18.4" y1="18.4" x2="15.8" y2="15.8"/>\n    <line x1="18.4" y1="5.6" x2="15.8" y2="8.2"/>\n    <line x1="5.6" y1="18.4" x2="8.2" y2="15.8"/>\n  </g>\n</svg>`;
    }

    /* ===== Sidebar & FAQ Toggle ===== */
    menuButton.addEventListener('click', () => {
        sidebar.classList.add('open');
        overlay.classList.add('active');
    });

    faqButton.addEventListener('click', () => {
        faqPanel.classList.add('open');
        overlay.classList.add('active');
    });

    shareButton.addEventListener('click', () => {
        navigator.clipboard.writeText(window.location.href)
            .then(() => alert('Chat link copied!'))
            .catch(() => alert('Failed to copy link.'));
    });

    // Theme toggle
    const THEME_KEY = 'ov_theme';
    const root = document.body;
    function applyTheme(theme) {
        if (theme === 'light') {
            root.classList.add('theme-light');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            root.classList.remove('theme-light');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    }
    const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
    applyTheme(savedTheme);
    themeToggle.addEventListener('click', () => {
        const newTheme = root.classList.contains('theme-light') ? 'dark' : 'light';
        localStorage.setItem(THEME_KEY, newTheme);
        applyTheme(newTheme);
    });

    closeSidebar.addEventListener('click', () => {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
    });

    closeFaq.addEventListener('click', () => {
        faqPanel.classList.remove('open');
        overlay.classList.remove('active');
    });

    overlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        faqPanel.classList.remove('open');
        overlay.classList.remove('active');
    });

    /* ===== New Chat ===== */
    newChatButton.addEventListener('click', () => {
        chatMessages.innerHTML = '';
        greetingContainer.classList.remove('hidden');
        logoContainer.classList.remove('hidden');
        conversationStarted = false;
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
        loadingContainer.classList.add('hidden');
    });
    // Dock: New Chat mirrors button
    if (dockNew) dockNew.addEventListener('click', () => newChatButton.click());
    if (dockHistory) dockHistory.addEventListener('click', () => {
        // open sidebar and simulate clicking history option
        sidebar.classList.add('open');
        overlay.classList.add('active');
        document.getElementById('chat-history-btn')?.scrollIntoView({ block: 'center' });
    });
    if (dockSaved) dockSaved.addEventListener('click', () => {
        sidebar.classList.add('open');
        overlay.classList.add('active');
    });
    if (dockSettings) dockSettings.addEventListener('click', () => {
        sidebar.classList.add('open');
        overlay.classList.add('active');
    });
    if (dockHelp) dockHelp.addEventListener('click', () => {
        faqPanel.classList.add('open');
        overlay.classList.add('active');
    });

    // Active state toggle for dock buttons
    const dockButtons = [dockNew, dockHistory, dockSaved, dockSettings, dockHelp, dockGlobe, dockLayers].filter(Boolean);
    dockButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            dockButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            setTimeout(() => btn.classList.remove('active'), 1200);
        });
    });

    if (dockGlobe) dockGlobe.addEventListener('click', () => {
        // Placeholder: could open data explore panel
    });
    if (dockLayers) dockLayers.addEventListener('click', () => {
        // Placeholder: could toggle layer controls
    });

    /* ===== FAQ Questions ===== */
    faqQuestions.forEach(q => {
        q.addEventListener('click', function() {
            messageInput.value = this.getAttribute('data-question');
            faqPanel.classList.remove('open');
            overlay.classList.remove('active');
            sendMessage();
        });
    });

    /* ===== Send Message ===== */
    const sendMessage = () => {
        const msg = messageInput.value.trim();
        if (!msg) return;
        if (!conversationStarted) {
            greetingContainer.classList.add('hidden');
            logoContainer.classList.add('hidden');
            conversationStarted = true;
        }
        addMessage(msg, 'user');
        messageInput.value = '';
        simulateBotResponse(msg);
    };

    sendButton.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', e => {
        if (e.key === 'Enter') sendMessage();
    });

    /* ===== Microphone Button ===== */
    micButton.addEventListener('click', () => {
        if (!('webkitSpeechRecognition' in window)) {
            alert('Speech recognition not supported');
            return;
        }
        const recognition = new webkitSpeechRecognition();
        recognition.lang = 'en-US';
        recognition.start();
        recognition.onresult = function(event) {
            messageInput.value = event.results[0][0].transcript;
            sendMessage();
        };
    });

    /* ===== Add Message ===== */
    function addMessage(text, sender) {
        const messageEl = document.createElement('div');
        messageEl.classList.add('message', sender);

        const avatar = document.createElement('div');
        avatar.classList.add('message-avatar');
        avatar.innerHTML = sender === 'bot' ? wheelSVG(18) : `<i class="fas fa-user"></i>`;

        const content = document.createElement('div');
        content.classList.add('message-content');
        content.textContent = text;

        if (sender === 'bot') {
            messageEl.appendChild(avatar);
            messageEl.appendChild(content);
        } else {
            messageEl.appendChild(content);
            messageEl.appendChild(avatar);
        }

        chatMessages.appendChild(messageEl);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    /* ===== Simulate Bot Response ===== */
    function showTypingIndicator() {
        const wrap = document.createElement('div');
        wrap.classList.add('message', 'bot', 'typing');
        const avatar = document.createElement('div');
        avatar.classList.add('message-avatar');
        avatar.innerHTML = wheelSVG(18);
        const content = document.createElement('div');
        content.classList.add('message-content');
        content.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
        wrap.appendChild(avatar);
        wrap.appendChild(content);
        chatMessages.appendChild(wrap);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return wrap;
    }

    // Real backend integration with your OceanVaani API
    async function callOceanVaaniAPI(userMsg) {
        try {
            const response = await fetch('http://127.0.0.1:8001/ask', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    question: userMsg
                })
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            return data.answer;
        } catch (error) {
            console.error('Error calling OceanVaani API:', error);
            return 'Sorry, I\'m having trouble connecting to the ocean data service. Please try again.';
        }
    }

    async function simulateBotResponse(userMsg) {
        const typingEl = showTypingIndicator();
        
        try {
            // Call your real backend instead of mock responses
            const botReply = await callOceanVaaniAPI(userMsg);
            
            setTimeout(() => {
                typingEl.remove();
                addMessage(botReply, 'bot');
            }, 500); // Reduced delay since we're getting real responses
            
        } catch (error) {
            console.error('Bot response error:', error);
            setTimeout(() => {
                typingEl.remove();
                addMessage('Sorry, I encountered an error processing your request.', 'bot');
            }, 500);
        }
    }

    /* ===== Mock Bot Reply Logic (Fallback - now using real backend) ===== */
    function generateBotReply(msg) {
        // This function is kept as fallback but we now use real backend
        msg = msg.toLowerCase();
        if (msg.includes('hello') || msg.includes('hi')) return 'Hello! How can I assist you with ocean data today?';
        if (msg.includes('argo')) return 'Argo floats are autonomous instruments that collect ocean temperature, salinity, and pressure.';
        if (msg.includes('temperature')) return 'Ocean temperature varies with depth and location. Surface temps average 17°C globally.';
        if (msg.includes('salinity')) return 'Average ocean salinity is about 35 PSU (parts per thousand).';
        if (msg.includes('current') || msg.includes('climate')) return 'Ocean currents affect climate by distributing heat across the globe.';
        if (msg.includes('visualization')) return 'I can generate visualizations of ocean data including temperature, salinity, and currents.';
        return 'I am not sure about that. Could you ask something else related to ocean data?';
    }

    /* ===== Loader on Page Load ===== */
    window.addEventListener('load', () => {
        loadingContainer.style.display = 'flex';
        greetingContainer.style.display = 'none';
        logoContainer.style.display = 'none';

        setTimeout(() => {
            loadingContainer.classList.add('hidden'); // fade out
            setTimeout(() => loadingContainer.style.display = 'none', 600);
            greetingContainer.style.display = 'block';
            logoContainer.style.display = 'flex';
        }, 2000); // 2s loader before showing chat UI
    });
});