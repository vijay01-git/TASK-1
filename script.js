document.addEventListener('DOMContentLoaded', () => {
    const chatToggle = document.getElementById('chat-toggle');
    const chatWidget = document.getElementById('chat-widget');
    const closeChat = document.getElementById('close-chat');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');
    const toggleImg = document.getElementById('toggle-img');
    const toggleClose = document.getElementById('toggle-close');
    const quickActions = document.getElementById('quick-actions');

    const typingIndicator = document.getElementById('typing-indicator');
    const clearChat = document.getElementById('clear-chat');

    // Toggle Chat visibility
    chatToggle.addEventListener('click', () => {
        const isHidden = chatWidget.classList.toggle('hidden');
        if (isHidden) {
            toggleImg.classList.remove('hidden');
            toggleClose.classList.add('hidden');
        } else {
            toggleImg.classList.add('hidden');
            toggleClose.classList.remove('hidden');
            chatInput.focus();
        }
    });

    closeChat.addEventListener('click', () => {
        chatWidget.classList.add('hidden');
        toggleImg.classList.remove('hidden');
        toggleClose.classList.add('hidden');
    });

    // Clear Chat Functionality
    clearChat.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear the conversation?')) {
            chatMessages.innerHTML = `
                <div class="message assistant-message">
                    <div class="message-content">
                        Conversation cleared. How else can I help you today?
                    </div>
                </div>
            `;
        }
    });

    // Handle Chat Form Submission
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = chatInput.value.trim();
        if (text) {
            addMessage(text, 'user');
            chatInput.value = '';

            // Show typing indicator
            showTyping(true);

            // Simulate AI response delay
            setTimeout(() => {
                showTyping(false);
                const response = getAIResponse(text);
                addMessage(response, 'assistant', true); // true for streaming effect
            }, 1500);
        }
    });

    // Handle Quick Actions
    quickActions.addEventListener('click', (e) => {
        if (e.target.classList.contains('quick-btn')) {
            const text = e.target.textContent;
            addMessage(text, 'user');

            showTyping(true);
            setTimeout(() => {
                showTyping(false);
                const response = getAIResponse(text);
                addMessage(response, 'assistant', true);
            }, 1000);
        }
    });

    function showTyping(show) {
        if (show) {
            typingIndicator.classList.remove('hidden');
            chatMessages.appendChild(typingIndicator);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        } else {
            typingIndicator.classList.add('hidden');
        }
    }

    function addMessage(text, role, stream = false) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(role === 'user' ? 'user-message' : 'assistant-message');

        const contentDiv = document.createElement('div');
        contentDiv.classList.add('message-content');

        messageDiv.appendChild(contentDiv);
        chatMessages.appendChild(messageDiv);

        if (stream && role === 'assistant') {
            typeWriter(text, contentDiv);
        } else {
            contentDiv.textContent = text;
        }

        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function typeWriter(text, element) {
        let i = 0;
        element.textContent = '';
        const speed = 30; // ms between characters

        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                chatMessages.scrollTop = chatMessages.scrollHeight;
                setTimeout(type, speed);
            }
        }
        type();
    }

    function getAIResponse(input) {
        const text = input.toLowerCase();

        if (text.includes('leadership')) {
            return "Our Leadership Programs are designed for women at various career stages. We focus on executive presence, strategic decision-making, and building a powerful professional network. We have cohorts starting next month. Would you like to see the curriculum?";
        } else if (text.includes('career') || text.includes('restart') || text.includes('return')) {
            return "The Career Restart program helps women returning to the workforce after a break. We provide skill refreshing, confidence building, and direct connections to diversity-focused recruiters. Over 5,000 women have successfully restarted their careers through Iron Lady.";
        } else if (text.includes('mentor')) {
            return "Mentorship is at the core of Iron Lady. We match you with senior leaders in your industry for 1-on-1 coaching. Our mentors help navigate glass ceilings, salary negotiations, and long-term career strategy.";
        } else if (text.includes('hello') || text.includes('hi') || text.includes('hey')) {
            return "Hello! I'm your Iron Lady assistant. I'm here to support your journey to leadership and success. What's on your mind today?";
        } else if (text.includes('price') || text.includes('cost') || text.includes('fee')) {
            return "We offer various pricing tiers and scholarships to ensure our programs are accessible. Generally, foundation workshops start at $299. I can send you a detailed brochure with all the plan details if you provide your email!";
        } else if (text.includes('thank') || text.includes('thanks')) {
            return "You're very welcome! I'm here whenever you need guidance. Is there anything else you'd like to explore?";
        } else if (text.includes('who are you') || text.includes('what do you do')) {
            return "I am the Iron Lady Assistant, an AI designed to help women achieve their professional goals through leadership training, mentorship, and career support.";
        }

        return "That's an interesting point! I'd love to help you explore that further. You might find our Leadership Programs or Mentorship options particularly useful. Is there a specific area of your career you're focusing on right now?";
    }

    // Theme Toggle Implementation
    const themeBtn = document.getElementById('theme-toggle');
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');

    // Check for saved theme preference or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        sunIcon.classList.add('hidden');
        moonIcon.classList.remove('hidden');
    }

    themeBtn.addEventListener('click', () => {
        const isLight = document.body.classList.toggle('light-theme');

        if (isLight) {
            localStorage.setItem('theme', 'light');
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        } else {
            localStorage.setItem('theme', 'dark');
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
        }
    });
});
