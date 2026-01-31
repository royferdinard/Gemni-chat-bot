function displayMenu() {
    const links = document.getElementById('head-link');
    const menuBtn = document.querySelector('.menu-btn');

    links.classList.toggle("show");
    menuBtn.classList.toggle("active");

    if (links.classList.contains("show")) {
        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        menuBtn.style.transition = "0.5s";
        menuBtn.style.color = "#4CAF50";
    } else {
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        menuBtn.style.transition = "1s";
        menuBtn.style.color = "#000000";
    }
}
document.querySelector('.menu-btn').addEventListener('click', displayMenu);



/*const chatSection = document.getElementById("chat-section");
const messageInput = document.getElementById("message");
const sendBtn = document.getElementById("send-btn");

sendBtn.addEventListener("click", sendMessage);

function sendMessage() {
    const userMessage = messageInput.value.trim();
    if (!userMessage) return;

    appendMessage("user", userMessage);
    messageInput.value = "";

    setTimeout(() => {
        const botReply = getBotReply(userMessage);
        appendMessage("bot", botReply);
    }, 800);
}*/

/*function sendMessage(){
    let output = document.querySelector('.question');
let result= message.value.trim();
   output.textContent = result;
  document.querySelector('.message').value = "";

}*/

const message = document.querySelector('.message');
const chatbody = document.querySelector('.chat-section');
const sendingbutton = document.querySelector('#send-btn');
const creatMessageElement = (content, classes) => {
    const div = document.createElement("div");
    div.classList.add("user-message");
    if (classes) div.classList.add(classes);
    div.innerHTML = content;
    return div;
}
// Create bot message element
const createBotMessageElement = (text) => {
    const div = document.createElement("div");
    div.classList.add("bot-message");
    div.innerHTML = `<i class="fa-solid fa-robot"></i><p>${text}</p>`;
    return div;
}

// Show typing indicator
const appendTyping = () => {
    const div = document.createElement("div");
    div.classList.add("bot-message");
    div.innerHTML = `<i class=\"fa-solid fa-robot\"></i><p>Thinking...</p>`;
    chatbody.appendChild(div);
    chatbody.scrollTop = chatbody.scrollHeight;
    return div;
}

// Minimum delay helper
const sleep = (ms) => new Promise(res => setTimeout(res, ms));

// Prompt-once for Gemini API key and store in session
const getGeminiKey = async () => {
    try {
        let key = sessionStorage.getItem('GEMINI_API_KEY');
        if (!key) {
            key = prompt('Enter your Google Gemini API key (stored for this session)');
            if (key) sessionStorage.setItem('GEMINI_API_KEY', key.trim());
        }
        return key ? key.trim() : null;
    } catch (_) {
        return null;
    }
}

// Fetch a reply from Gemini (client-side; note: exposes key in browser session)
const fetchGeminiReply = async (promptText) => {
    const apiKey = await getGeminiKey();
    if (!apiKey) return null;
    try {
        const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${encodeURIComponent(apiKey)}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [ { parts: [ { text: promptText } ] } ]
                })
            }
        );
        if (!resp.ok) return null;
        const data = await resp.json();
        const candidate = data?.candidates?.[0];
        const part = candidate?.content?.parts?.[0];
        return part?.text || null;
    } catch (err) {
        return null;
    }
}

// Quick local intents (prefer these even if AI is available)
const getQuickReply = (msg) => {
    const text = (msg || '').toLowerCase();
    if (!text) return null;
    if (/\b(hi|hello|hey|good\s*(morning|afternoon|evening))\b/.test(text)) return "Hello! 👋 How can I help you today?";
    if (/(your name|who are you|what are you)/.test(text)) return "I'm Gemni, your AI chatbot 🤖";
    if (/(help|assist|support|ask|guide)/.test(text)) return "Sure. Ask me about features, settings, or general info!";
    if (/(time|date|day)\b/.test(text)) {
        const now = new Date();
        return `It's ${now.toLocaleTimeString()} on ${now.toLocaleDateString()}.`;
    }
    if (/thank(s| you)/.test(text)) return "You're welcome! 😊";
    return null;
}

// Rule-based fallback (broader)
const getBotReply = (msg) => {
    const text = (msg || '').toLowerCase();
    if (!text) return "I didn't catch that. Could you rephrase?";
    if (/\b(hi|hello|hey|good\s*(morning|afternoon|evening))\b/.test(text)) {
        return "Hello! 👋 How can I help you today?";
    }
    if (/(your name|name|who are you|what are you)/.test(text)) {
        return "I'm Gemni, your AI chatbot 🤖. How may I assist you today ?";
    }
    if (/(help|assist|support|ask|guide)/.test(text)) {
        return "Sure. Ask me about features, settings, or general info!";
    }
    
     if (/(cartoon|emojy|icon|toy)/.test(text)) {
        return "Do you mean this ones- 😅 😅 😅 😊 😊 😊 🤖 🤖 🤖 👋 👋 👋!!!";
    }
    if (/(software)/.test(text)) {
        return "A software is a set of instruction used to guide a computer on how to perform a task. Do you need more ifnformation ?";
    }
    if (/(computer)/.test(text)) {
        return "A computer is an electronic devece that is capable of receiving input data, perform sequences of operation to produce an out put known as information. Computer has several charateristics that include: deligent, fast, memory, versatile, reliable, accurate among others.";
    }
     if (/(mambo|aje|niaje)/.test(text)) {
        return "Poa, nikusadie vipi leo?";
    }
    if (/(time|date|day)\b/.test(text)) {
        const now = new Date();
        return `It's ${now.toLocaleTimeString()} on ${now.toLocaleDateString()}.`;
    }
     if (/(now|today|this time)\b/.test(text)) {
       const now = new Date(); 
    const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];  // Array of days
    const currentDay = daysOfWeek[now.getDay()];  

    return `Today is on ${currentDay}.`;
    }

    if (/weather|temperature|rain|sunny/.test(text)) {
        return "I can't fetch live weather yet, but you can tell me your city and I can suggest what to wear!";
    }
    if (/thank(s| you)/.test(text)) {
        return "You're welcome!😊";
    }
    return "I'm still learning 😅 Could you provide more details?";
}

const handoutgoingmessage = async (e) => {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    if (!message || !chatbody) return;
    const text = message.value.trim();
    if (!text) return;

    // append user bubble
    const messagecontent = `<div class=\"user-message\"><i class=\"fa-solid fa-user\"></i> <p class=\"question\">${text}</p></div>`;
    const outgoingmessagediv = creatMessageElement(messagecontent, "mymessage");
    chatbody.appendChild(outgoingmessagediv);
    chatbody.scrollTop = chatbody.scrollHeight;
    message.value = "";

    // typing indicator
    const typingNode = appendTyping();

    // wait for both AI and a minimum thinking time
    const MIN_THINK_MS = 1200;
    const replyPromise = (async () => {
        // prefer quick local intents (e.g., hello)
        const quick = getQuickReply(text);
        if (quick) return quick;
        // try AI, then fallback to rule-based
        let r = await fetchGeminiReply(text);
        if (!r) r = getBotReply(text);
        return r;
    })();
    const [reply] = await Promise.all([replyPromise, sleep(MIN_THINK_MS)]);

    // remove typing and append bot reply
    if (typingNode && typingNode.remove) typingNode.remove();
    const botNode = createBotMessageElement(reply);
    chatbody.appendChild(botNode);
    chatbody.scrollTop = chatbody.scrollHeight;
}

if (message) {
    message.addEventListener("keydown", (e) => {
        const usertext = e.target.value.trim();
        if (e.key === "Enter" && usertext) {
            handoutgoingmessage(e);
        }
    });
}

if (sendingbutton) {
    sendingbutton.addEventListener("click", (e) => handoutgoingmessage(e));
}






/*loader*/

window.addEventListener("load", () => {
    const percentage = document.querySelector(".percent");
    const bar = document.querySelector(".load-dot");
    let width = 0;
    const interval = setInterval(() => {
        if (width >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                document.querySelector(".loader").style.display = "none";
                document.querySelector(".bot-content").style.display = "block";
            }, 500);
        } else {
            width ++;
            bar.style.width = width + "%";
            percentage.textContent = width + "%";
        }
    }, 50);
});

/* Append message to chat section */

/*function appendMessage(sender, message) {
    const div = document.createElement("div");
    div.className = sender === "user" ? "user-message" : "bot-message";

    div.innerHTML = `
        <i class="fa-solid fa-${sender === "user" ? "user" : "robot"}"></i>
        <p>${message}</p>
    `;

    chatSection.appendChild(div);
    chatSection.scrollTop = chatSection.scrollHeight;
}

function getBotReply(message) {
    message = message.toLowerCase();

    if (message.includes("hi") || message.includes("hello")) {
        return "Hello! 👋 How can I help you?";
    }
    if (message.includes("name")) {
        return "I'm Gemni, your AI chatbot 🤖";
    }
    if (message.includes("help")) {
        return "Sure! Tell me what you need help with.";
    }

    return "I'm still learning 😅 Can you rephrase?";
}*/
