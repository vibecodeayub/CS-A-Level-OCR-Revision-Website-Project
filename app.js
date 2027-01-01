document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const p1Cells = document.querySelectorAll('.col-p1');
    const p2Cells = document.querySelectorAll('.col-p2');
    
    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            filterButtons.forEach((btn) => btn.classList.remove('active'));
            button.classList.add('active');

            const selected = button.dataset.filter;

            p1Cells.forEach((cell) => {
                cell.style.display = (selected === 'all' || selected === 'p1') ? '' : 'none';
            });
            
            p2Cells.forEach((cell) => {
                cell.style.display = (selected === 'all' || selected === 'p2') ? '' : 'none';
            });
        });
    });

const WEBHOOK_URL = 'https://raspberrypi.tailc49d06.ts.net/webhook/cs-bot';

const toggleBtn = document.createElement('button');
toggleBtn.className = 'chat-toggle';
toggleBtn.textContent = 'Ask a Question';

const chatBox = document.createElement('div');
chatBox.className = 'chat-box';
chatBox.innerHTML = `
    <div class="chat-header">
        <span>Chat with StudyHelper</span>
        <span style="font-weight:normal; font-size:12px;"> (Powered by Ayub's Homelab)</span>
    </div>
    <div class="chat-messages">
        <div class="chat-msg bot">Ask me a quick CS question.</div>
    </div>
    <form class="chat-form">
        <input type="text" placeholder="Type your question..." required />
        <button type="submit">Send</button>
    </form>
`;

document.body.appendChild(toggleBtn);
document.body.appendChild(chatBox);

const messagesDiv = chatBox.querySelector('.chat-messages');
const chatForm = chatBox.querySelector('.chat-form');
const chatInput = chatForm.querySelector('input');
const chatSubmitBtn = chatForm.querySelector('button');

chatInput.setAttribute('aria-label', 'Type your question');
toggleBtn.setAttribute('aria-expanded', 'false');

toggleBtn.addEventListener('click', () => {
    const isOpen = chatBox.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) chatInput.focus();
});

function appendMessage(text, sender) {
    const msg = document.createElement('div');
    msg.className = `chat-msg ${sender}`;
    msg.textContent = text;
    messagesDiv.appendChild(msg);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
    return msg;
}

chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const question = chatInput.value.trim();
    if (!question || chatInput.disabled) return;

    appendMessage(question, 'user');
    chatInput.value = '';
    chatInput.disabled = true;
    chatSubmitBtn.disabled = true;

    const loadingMsg = appendMessage('thinking...', 'bot');
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
        const res = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller.signal,
            body: JSON.stringify({
                message: question,
                page: document.title,
            })
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        loadingMsg.textContent = data.reply || 'No response from server.';
    } catch (error) {
        if (error.name === 'AbortError') {
            loadingMsg.textContent = 'Request timed out — the homelab model took too long to respond.';
        } else {
            loadingMsg.textContent = 'Homelab server offline right now — check the topic notes or past papers!';
        }
    } finally {
        clearTimeout(timeoutId);
        chatInput.disabled = false;
        chatSubmitBtn.disabled = false;
        chatInput.focus();
    }
});
});
