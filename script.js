const form = document.getElementById('supportForm');
const aiResponse = document.getElementById('aiResponse');
const aiSummary = document.getElementById('aiSummary');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    const originalText = btn.innerText;
    
    btn.innerText = 'AI Processing...';
    btn.disabled = true;

    setTimeout(() => {
        const role = document.getElementById('role').value;
        const message = document.getElementById('message').value;
        const name = document.getElementById('name').value;

        let summary = '';
        if (role === 'volunteer') {
            summary = `Thank you ${name}. Our system has identified you as a potential volunteer. Based on your message "${message}", we will match you with patients needing similar assistance shortly.`;
        } else {
            summary = `Hello ${name}. We have logged your request for help. Our AI triage system has flagged this as 'High Priority'. A volunteer will contact you within 15 minutes regarding "${message}".`;
        }

        aiSummary.innerText = summary;
        aiResponse.classList.remove('hidden');
        
        btn.innerText = 'Submitted';
        btn.disabled = false;
        
        form.reset();
    }, 1500);
});

const toggleChat = document.getElementById('toggleChat');
const chatWindow = document.getElementById('chatWindow');
const closeChat = document.getElementById('closeChat');
const sendChat = document.getElementById('sendChat');
const userChatInput = document.getElementById('userChatInput');
const chatMessages = document.getElementById('chatMessages');

function toggleChatWindow() {
    chatWindow.classList.toggle('hidden');
}

toggleChat.addEventListener('click', toggleChatWindow);
closeChat.addEventListener('click', toggleChatWindow);

function addMessage(text, sender) {
    const div = document.createElement('div');
    div.classList.add('message', sender);
    div.innerText = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handleChat() {
    const text = userChatInput.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    userChatInput.value = '';

    setTimeout(() => {
        let response = "I'm still learning, but I can help you register via the form!";
        const lowerText = text.toLowerCase();

        if (lowerText.includes('hi') || lowerText.includes('hello')) {
            response = "Hi there! I'm Dr. Bot. How can I assist you today?";
        } else if (lowerText.includes('help') || lowerText.includes('sick')) {
            response = "I understand you need help. Please fill out the form on the left so a human can assist you immediately.";
        } else if (lowerText.includes('volunteer') || lowerText.includes('join')) {
            response = "That's great! We always need more hands. Select 'Volunteer' in the form to get started.";
        }

        addMessage(response, 'bot');
    }, 1000);
}

sendChat.addEventListener('click', handleChat);
userChatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleChat();
});
