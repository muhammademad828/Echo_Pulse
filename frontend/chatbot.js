// Chatbot specific JavaScript

// Knowledge base for smart responses (English & Arabic)
const knowledgeBase = {
    'aqi': {
        en: `<strong>Air Quality Index (AQI)</strong> is a scale that measures air pollution levels:\n\n• <strong>0-50 (Good):</strong> Air quality is satisfactory\n• <strong>51-100 (Moderate):</strong> Acceptable for most people\n• <strong>101-150 (Unhealthy for Sensitive):</strong> Sensitive groups may experience health effects\n• <strong>151-200 (Unhealthy):</strong> Everyone may begin to experience health effects\n• <strong>201-300 (Very Unhealthy):</strong> Health alert\n• <strong>301+ (Hazardous):</strong> Emergency conditions`,
        ar: `<strong>مؤشر جودة الهواء (AQI)</strong> هو مقياس لمستويات تلوث الهواء:\n\n• <strong>0-50 (جيد):</strong> جودة الهواء مرضية\n• <strong>51-100 (معتدل):</strong> مقبول لمعظم الناس\n• <strong>101-150 (غير صحي للحساسين):</strong> قد تتأثر المجموعات الحساسة\n• <strong>151-200 (غير صحي):</strong> قد يبدأ الجميع بالشعور بآثار صحية\n• <strong>201-300 (غير صحي جداً):</strong> تحذير صحي\n• <strong>301+ (خطر):</strong> ظروف طوارئ`
    },
    'pm25': {
        en: `<strong>PM2.5</strong> are fine particles with diameter ≤ 2.5 micrometers:\n\n• <strong>Sources:</strong> Vehicle emissions, industrial processes, wildfires\n• <strong>Health Effects:</strong> Can penetrate deep into lungs and bloodstream\n• <strong>Risks:</strong> Respiratory issues, heart disease, premature death\n• <strong>Protection:</strong> Use N95 masks, stay indoors on high pollution days`,
        ar: `<strong>PM2.5</strong> هي جسيمات دقيقة قطرها ≤ 2.5 ميكرومتر:\n\n• <strong>المصادر:</strong> انبعاثات المركبات، العمليات الصناعية، حرائق الغابات\n• <strong>التأثيرات الصحية:</strong> يمكن أن تخترق عمق الرئتين ومجرى الدم\n• <strong>المخاطر:</strong> مشاكل تنفسية، أمراض القلب، الوفاة المبكرة\n• <strong>الحماية:</strong> استخدم أقنعة N95، ابق في الداخل في أيام التلوث العالي`
    },
    'protection': {
        en: `<strong>Protection Tips:</strong>\n\n• <strong>Monitor AQI:</strong> Check daily air quality levels\n• <strong>Stay Indoors:</strong> When AQI > 150\n• <strong>Use Masks:</strong> N95 or N99 masks filter particles\n• <strong>Air Purifiers:</strong> Use HEPA filters at home\n• <strong>Avoid Exercise:</strong> Don't exercise outdoors on polluted days\n• <strong>Close Windows:</strong> Keep windows closed during high pollution`,
        ar: `<strong>نصائح الحماية:</strong>\n\n• <strong>راقب AQI:</strong> تحقق من مستويات جودة الهواء يومياً\n• <strong>ابق في الداخل:</strong> عندما يكون AQI > 150\n• <strong>استخدم الأقنعة:</strong> أقنعة N95 أو N99 تفلتر الجسيمات\n• <strong>أجهزة تنقية الهواء:</strong> استخدم فلاتر HEPA في المنزل\n• <strong>تجنب التمارين:</strong> لا تمارس الرياضة في الخارج في الأيام الملوثة\n• <strong>أغلق النوافذ:</strong> أبق النوافذ مغلقة أثناء التلوث العالي`
    },
    'health': {
        en: `<strong>Health Effects of Air Pollution:</strong>\n\n• <strong>Respiratory:</strong> Asthma, bronchitis, reduced lung function\n• <strong>Cardiovascular:</strong> Heart attacks, strokes, high blood pressure\n• <strong>Children:</strong> Impaired lung development, increased infections\n• <strong>Elderly:</strong> Higher risk of complications\n• <strong>Long-term:</strong> Cancer, premature death, chronic diseases`,
        ar: `<strong>التأثيرات الصحية لتلوث الهواء:</strong>\n\n• <strong>التنفسية:</strong> الربو، التهاب الشعب الهوائية، انخفاض وظائف الرئة\n• <strong>القلب والأوعية:</strong> النوبات القلبية، السكتات الدماغية، ارتفاع ضغط الدم\n• <strong>الأطفال:</strong> ضعف نمو الرئة، زيادة الالتهابات\n• <strong>كبار السن:</strong> خطر أعلى للمضاعفات\n• <strong>طويل الأمد:</strong> السرطان، الوفاة المبكرة، الأمراض المزمنة`
    },
    'causes': {
        en: `<strong>Causes of Air Pollution:</strong>\n\n• <strong>Vehicles:</strong> Car and truck emissions (CO, NOx, PM)\n• <strong>Industry:</strong> Factories, power plants, refineries\n• <strong>Agriculture:</strong> Pesticides, livestock emissions\n• <strong>Natural:</strong> Dust storms, wildfires, volcanic eruptions\n• <strong>Household:</strong> Cooking, heating, smoking`,
        ar: `<strong>أسباب تلوث الهواء:</strong>\n\n• <strong>المركبات:</strong> انبعاثات السيارات والشاحنات (CO، NOx، PM)\n• <strong>الصناعة:</strong> المصانع، محطات الطاقة، المصافي\n• <strong>الزراعة:</strong> المبيدات، انبعاثات الماشية\n• <strong>طبيعية:</strong> العواصف الترابية، حرائق الغابات، الانفجارات البركانية\n• <strong>منزلية:</strong> الطبخ، التدفئة، التدخين`
    }
};

let sessionId = null;

// Initialize chatbot
document.addEventListener('DOMContentLoaded', function() {
    sessionId = generateSessionId();
    loadChatHistory();
});

// Generate session ID
function generateSessionId() {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Load chat history
async function loadChatHistory() {
    const token = getToken();
    if (!token) return;
    
    try {
        const response = await fetch(`${API_BASE_URL}/chat/history?session_id=${sessionId}`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Accept': 'application/json'
            }
        });
        
        const result = await response.json();
        
        if (result.success && result.data && result.data.length > 0) {
            const messagesContainer = document.getElementById('chatMessages');
            messagesContainer.innerHTML = ''; // Clear welcome message
            
            result.data.forEach(msg => {
                addMessageToChat(msg.message, 'user');
                addMessageToChat(msg.response, 'bot');
            });
        }
    } catch (error) {
        console.error('Error loading chat history:', error);
    }
}

// Get smart response from knowledge base
function getSmartResponse(message) {
    const msg = message.toLowerCase();
    
    // Detect language (Arabic or English)
    const isArabic = /[\u0600-\u06FF]/.test(message);
    const lang = isArabic ? 'ar' : 'en';
    
    // Check for keywords
    if (msg.includes('aqi') || msg.includes('مؤشر') || msg.includes('جودة الهواء')) {
        return knowledgeBase.aqi[lang];
    }
    if (msg.includes('pm2.5') || msg.includes('pm 2.5') || msg.includes('جسيمات')) {
        return knowledgeBase.pm25[lang];
    }
    if (msg.includes('protect') || msg.includes('safety') || msg.includes('حماية') || msg.includes('أحمي')) {
        return knowledgeBase.protection[lang];
    }
    if (msg.includes('health') || msg.includes('effect') || msg.includes('صحة') || msg.includes('تأثير')) {
        return knowledgeBase.health[lang];
    }
    if (msg.includes('cause') || msg.includes('source') || msg.includes('سبب') || msg.includes('مصدر')) {
        return knowledgeBase.causes[lang];
    }
    
    return null;
}

// Send message
async function sendMessage() {
    const input = document.getElementById('messageInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addMessageToChat(message, 'user');
    
    // Clear input
    input.value = '';
    
    // Show loading
    const sendBtn = document.getElementById('sendBtn');
    const sendIcon = document.getElementById('sendIcon');
    const sendLoader = document.getElementById('sendLoader');
    
    sendBtn.disabled = true;
    sendIcon.style.display = 'none';
    sendLoader.style.display = 'inline-block';
    
    // Check for smart response first
    const smartResponse = getSmartResponse(message);
    if (smartResponse) {
        setTimeout(() => {
            addMessageToChat(smartResponse, 'bot');
            sendBtn.disabled = false;
            sendIcon.style.display = 'inline';
            sendLoader.style.display = 'none';
        }, 500);
        return;
    }
    
    try {
        const token = getToken();
        const headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        };
        
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }
        
        const response = await fetch(`${API_BASE_URL}/chat`, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify({
                message: message,
                session_id: sessionId
            })
        });
        
        const result = await response.json();
        
        if (result.success && result.data) {
            addMessageToChat(result.data.response, 'bot');
        } else {
            const isArabic = /[\u0600-\u06FF]/.test(message);
            const fallback = isArabic ? 
                'عذراً، لم أفهم سؤالك. يمكنك سؤالي عن AQI، PM2.5، نصائح الحماية، أو التأثيرات الصحية.' :
                'Sorry, I didn\'t understand your question. You can ask me about AQI, PM2.5, protection tips, or health effects.';
            addMessageToChat(fallback, 'bot');
        }
    } catch (error) {
        console.error('Error sending message:', error);
        const isArabic = /[\u0600-\u06FF]/.test(message);
        const errorMsg = isArabic ?
            'عذراً، لم أتمكن من الاتصال بالخادم. يرجى التحقق من اتصالك.' :
            'Sorry, I could not connect to the server. Please check your connection.';
        addMessageToChat(errorMsg, 'bot');
    } finally {
        sendBtn.disabled = false;
        sendIcon.style.display = 'inline';
        sendLoader.style.display = 'none';
    }
}

// Add message to chat
function addMessageToChat(text, type) {
    const messagesContainer = document.getElementById('chatMessages');
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    
    if (type === 'bot') {
        const img = document.createElement('img');
        img.src = 'echopulse.jpg';
        img.style.width = '40px';
        img.style.height = '40px';
        img.style.borderRadius = '50%';
        avatar.appendChild(img);
    } else {
        const icon = document.createElement('i');
        icon.className = 'fas fa-user-circle';
        icon.style.fontSize = '40px';
        avatar.appendChild(icon);
    }
    
    const content = document.createElement('div');
    content.className = 'message-content';
    
    // Format text with line breaks
    const paragraphs = text.split('\n').filter(p => p.trim());
    paragraphs.forEach(p => {
        const para = document.createElement('p');
        para.innerHTML = p; // Use innerHTML to support HTML formatting
        content.appendChild(para);
    });
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    
    messagesContainer.appendChild(messageDiv);
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Send quick message
function sendQuickMessage(message) {
    const input = document.getElementById('messageInput');
    input.value = message;
    sendMessage();
}

// Handle chat keypress
function handleChatKeypress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}
