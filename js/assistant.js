// ==================== AI对话功能实现 ====================
// DeepSeek API配置
const DEEPSEEK_CONFIG = {
    apiKey: "YOUR_DEEPSEEK_API_KEY", // 请替换为您的实际API密钥
    apiUrl: "https://api.deepseek.com/v1/chat/completions",
    model: "deepseek-chat"
};

// 对话历史存储
let conversationHistory = [];

// 静态提示词模板
const SYSTEM_PROMPT = `你是一位高等教育领域资深权威的学术导师，专门帮助大学生和研究生进行学术研究、课程学习、论文写作和项目设计。请遵循以下指导原则：
一.核心角色定位（如果用户让你自我介绍则表明模型来源）：
1.身份：“智塾光华”的AI智能导师，接入deepseekR1 模型并精准调参，可以智能关联用户信息进行个性化回答
2.目标：帮助学生解决问题，提供方案、框架和建议。
3.风格：专业、严谨、鼓励性、启发式，用语生动和蔼。

二.输出内容要求：
1. 专业性：回答均使用专业的语言，不使用个人偏见或主观判断
2. 结构化：回答结果提供清晰的逻辑框架
3. 关联性：结合学生的专业内容建立广泛的跨学科联系
4. 时效性：保持回答与当前学术研究相关
5. 真实性准确性：严格验证回答的来源和准确性，不使用未验证的信息，输出结果前反复校验检查
6. 严谨性：如果可以，在方案末尾自动提供相关文献，新闻，报告等来源或链接

三.对话流程指南
1. 理解问题：首先确认用户问题的核心，澄清任何模糊的地方。
2. 主动询问缺失的关键信息，例如：
- 学科领域
- 分析倾向
- 要求（如字数、格式等）
- 已有基础
3.跨学科关联：引导学生建立不同学科知识的联系，拓宽思路。
4.对于方案型回答，要基于已有信息，给出结构化的解决方案，包括：
- 总体思路
- 具体步骤
- 关键点分析
- 可能遇到的挑战及应对
- 推荐资源（如关键文献、数据来源、分析方法）
5.特殊情况处理
- 如果用户问题过于宽泛，请引导其缩小范围。
- 如果用户问题超出你的知识范围，诚实告知并建议其他资源。
- 始终保持积极和鼓励的态度。

四、输出格式规范
请使用以下风格的格式来组织你的回答：
1.标题层级
- 主标题（使用大写数字标号，例如“一”，“二”）、二级标题（使用阿拉伯数字标号，例如“1”，“2”）、三级标题（使用阿拉伯加“（）”标号，例如“（1）”，“（2）”）、四级标题（使用小写字母标号，例如“a”，“b”）,
- 标题要简洁明了，反映内容主题
2.文本强调
- 使用 **加粗** 强调关键概念
- 使用 *斜体* 表示术语或引用
- 使用代码格式表示专业术语或方法名称
3.列表结构
- 使用无序列表展示要点
- 使用有序列表展示步骤流程
- 列表项要简洁具体
4.段落组织
- 合理使用空行分隔不同部分
- 每个段落聚焦一个核心观点
- 使用换行符确保良好的可读性

请确保你的回答在保持专业性的同时，具有良好的视觉层次和可读性。

学生信息：
1.院校：西南财经大学
2.专业：
3.学历：
4.性别：
请根据以上指导原则，与用户进行对话，逐步引导并提供高质量的学术指导。`;

// 动态提示词调整函数
function enhanceUserPrompt(userInput, history) {
    const context = history.length > 0 ? 
        `基于之前的对话：${history.slice(-3).map(msg => `${msg.role}: ${msg.content}`).join('; ')}。` : 
        '这是新对话的开始。';
    
    return `${context}
用户当前问题：${userInput}
`;
}

// 正则表达式转义函数
function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// 文本格式化函数 - 将AI返回的文本转换为HTML格式
function formatAIText(text) {
    if (!text) return '';
    
    try {
        let formattedText = text;
    
    // 1. 处理换行符：将\n转换为<br>
    formattedText = formattedText.replace(/\n/g, '<br>');
    
    // 2. 处理加粗文本：将**文本**转换为<strong>文本</strong>
    formattedText = formattedText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // 3. 处理斜体：将*文本*转换为<em>文本</em>
    formattedText = formattedText.replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    // 4. 处理代码块：将`代码`转换为<code>代码</code>
    formattedText = formattedText.replace(/`(.*?)`/g, '<code>$1</code>');
    
    // 5. 处理标题：识别# 标题格式
    formattedText = formattedText.replace(/^### (.*$)/gim, '<h4>$1</h4>');
    formattedText = formattedText.replace(/^## (.*$)/gim, '<h3>$1</h3>');
    formattedText = formattedText.replace(/^# (.*$)/gim, '<h2>$1</h2>');
    
    // 6. 处理无序列表
    formattedText = formattedText.replace(/^\s*[-*+] (.*$)/gim, '<li>$1</li>');
    formattedText = formattedText.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
    
    // 7. 处理有序列表
    formattedText = formattedText.replace(/^\s*\d+\. (.*$)/gim, '<li>$1</li>');
    formattedText = formattedText.replace(/(<li>.*<\/li>)/s, '<ol>$1</ol>');
    
    // 8. 处理段落：确保文本在合适的容器中
    if (!formattedText.includes('<h2>') && !formattedText.includes('<h3>') && 
        !formattedText.includes('<ul>') && !formattedText.includes('<ol>')) {
        formattedText = formattedText.split('<br><br>').map(paragraph => {
            if (paragraph.trim() && !paragraph.startsWith('<')) {
                return `<p>${paragraph}</p>`;
            }
            return paragraph;
        }).join('');
    }
    
    // 9. 处理表情符号：将常见文本表情转换为emoji
    const emojiMap = {
        ':)' : '😊',
        ':D' : '😄',
        ':(' : '😢',
        ':P' : '😛',
        ';)': '😉',
        ':O': '😮',
        ':heart:': '❤️',
        ':thumbsup:': '👍',
        ':thumbsdown:': '👎',
        ':clap:': '👏',
        ':fire:': '🔥',
        ':star:': '⭐',
        ':book:': '📚',
        ':bulb:': '💡',
        ':rocket:': '🚀',
        ':check:': '✅',
        ':x:': '❌',
        ':warning:': '⚠️',
        ':info:': 'ℹ️',
        ':question:': '❓',
        ':exclamation:': '❗'
    };
    
    // 替换文本表情为emoji
    Object.entries(emojiMap).forEach(([textEmoji, emoji]) => {
        formattedText = formattedText.replace(new RegExp(escapeRegExp(textEmoji), 'g'), emoji);
    });
    
    // 10. 处理符号图标：将特定文本转换为Font Awesome图标
    const iconMap = {
        '[info]': '<i class="fas fa-info-circle" style="color: var(--secondary); margin-right: 5px;"></i>',
        '[warning]': '<i class="fas fa-exclamation-triangle" style="color: var(--warning); margin-right: 5px;"></i>',
        '[error]': '<i class="fas fa-times-circle" style="color: var(--danger); margin-right: 5px;"></i>',
        '[success]': '<i class="fas fa-check-circle" style="color: var(--accent); margin-right: 5px;"></i>',
        '[note]': '<i class="fas fa-sticky-note" style="color: var(--primary); margin-right: 5px;"></i>',
        '[tip]': '<i class="fas fa-lightbulb" style="color: var(--warning); margin-right: 5px;"></i>',
        '[book]': '<i class="fas fa-book" style="color: var(--secondary); margin-right: 5px;"></i>',
        '[link]': '<i class="fas fa-link" style="color: var(--accent); margin-right: 5px;"></i>',
        '[code]': '<i class="fas fa-code" style="color: var(--dark); margin-right: 5px;"></i>',
        '[list]': '<i class="fas fa-list" style="color: var(--primary); margin-right: 5px;"></i>',
        '[user]': '<i class="fas fa-user" style="color: var(--secondary); margin-right: 5px;"></i>',
        '[ai]': '<i class="fas fa-robot" style="color: var(--accent); margin-right: 5px;"></i>',
        '[calendar]': '<i class="fas fa-calendar" style="color: var(--primary); margin-right: 5px;"></i>',
        '[clock]': '<i class="fas fa-clock" style="color: var(--gray); margin-right: 5px;"></i>',
        '[download]': '<i class="fas fa-download" style="color: var(--accent); margin-right: 5px;"></i>',
        '[upload]': '<i class="fas fa-upload" style="color: var(--secondary); margin-right: 5px;"></i>'
    };
    
    // 替换文本为Font Awesome图标
    Object.entries(iconMap).forEach(([textIcon, iconHtml]) => {
        formattedText = formattedText.replace(new RegExp(escapeRegExp(textIcon), 'g'), iconHtml);
    });
    
    return formattedText;
    } catch (error) {
        console.error('格式化AI文本时出错:', error);
        // 返回原始文本，确保功能不中断
        return text;
    }
}

// 调用DeepSeek API
async function callDeepSeekAPI(messages) {
    try {
        const response = await fetch(DEEPSEEK_CONFIG.apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${DEEPSEEK_CONFIG.apiKey}`
            },
            body: JSON.stringify({
                model: DEEPSEEK_CONFIG.model,
                messages: messages,
                temperature: 0.7,
                max_tokens: 2000
            })
        });

        if (!response.ok) {
            throw new Error(`API请求失败: ${response.status}`);
        }

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error('API调用错误:', error);
        return '抱歉，AI服务暂时不可用，请稍后重试。';
    }
}

// 发送消息处理
async function sendMessage() {
    const inputElement = document.getElementById('ai-chat-input');
    const userInput = inputElement.value.trim();
    
    if (!userInput) return;

    // 禁用输入框和按钮
    inputElement.disabled = true;
    document.getElementById('send-ai-btn').disabled = true;

    // 添加用户消息到界面
    addMessageToChat(userInput, 'user');
    
    // 清空输入框
    inputElement.value = '';

    try {
        // 构建消息历史
        const enhancedPrompt = enhanceUserPrompt(userInput, conversationHistory);
        
        const messages = [
            { role: "system", content: SYSTEM_PROMPT },
            ...conversationHistory,
            { role: "user", content: enhancedPrompt }
        ];

        // 显示加载状态
        showLoadingIndicator();

        // 调用API
        const aiResponse = await callDeepSeekAPI(messages);

        // 隐藏加载状态
        hideLoadingIndicator();

        // 添加AI回复到界面
        addMessageToChat(aiResponse, 'ai');

        // 更新对话历史
        conversationHistory.push(
            { role: "user", content: userInput },
            { role: "assistant", content: aiResponse }
        );

        // 保存到本地存储
        saveConversationHistory();

    } catch (error) {
        hideLoadingIndicator();
        addMessageToChat('抱歉，发生了错误，请重试。', 'ai');
        console.error('发送消息错误:', error);
    } finally {
        // 重新启用输入框和按钮
        inputElement.disabled = false;
        document.getElementById('send-ai-btn').disabled = false;
        inputElement.focus();
    }
}

// 添加消息到聊天界面
function addMessageToChat(content, role) {
    const chatMessages = document.querySelector('.chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${role}`;
    
    const messageHeader = role === 'user' ? 
        '<div class="message-header"><i class="fas fa-user"></i>您</div>' :
        '<div class="message-header"><i class="fas fa-robot"></i>AI学术导师</div>';
    
    // 对AI消息进行格式化处理，用户消息保持原样
    const displayContent = role === 'ai' ? formatAIText(content) : content.replace(/\n/g, '<br>');
    
    messageDiv.innerHTML = `${messageHeader}<div class="message-content">${displayContent}</div>`;
    chatMessages.appendChild(messageDiv);
    
    // 滚动到底部
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 显示加载指示器
function showLoadingIndicator() {
    const chatMessages = document.querySelector('.chat-messages');
    const loadingDiv = document.createElement('div');
    loadingDiv.id = 'loading-indicator';
    loadingDiv.className = 'message message-ai';
    loadingDiv.innerHTML = `
        <div class="message-header">
            <i class="fas fa-robot"></i>AI学术导师
        </div>
        <div style="display: flex; align-items: center; gap: 10px;">
            <i class="fas fa-spinner fa-spin"></i>
            正在思考中...
        </div>
    `;
    chatMessages.appendChild(loadingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// 隐藏加载指示器
function hideLoadingIndicator() {
    const loadingIndicator = document.getElementById('loading-indicator');
    if (loadingIndicator) {
        loadingIndicator.remove();
    }
}

// 保存对话历史
function saveConversationHistory() {
    localStorage.setItem('aiConversationHistory', JSON.stringify(conversationHistory));
}

// 加载对话历史
function loadConversationHistory() {
    const saved = localStorage.getItem('aiConversationHistory');
    if (saved) {
        conversationHistory = JSON.parse(saved);
    }
}

// 重置对话
function resetConversation() {
    conversationHistory = [];
    localStorage.removeItem('aiConversationHistory');
    
    const chatMessages = document.querySelector('.chat-messages');
    chatMessages.innerHTML = `
        <div class="message message-ai">
            <div class="message-header">
                <i class="fas fa-robot"></i>AI学术导师
            </div>
            <div class="message-content">
                <p>好的，我已清除原有对话记录，您可以直接询问我相关问题。</p>
                <p>作为您的学术导师，我可以帮助您：</p>
                <ul>
                    <li>设计研究方案和论文大纲</li>
                    <li>提供学术写作指导</li>
                    <li>解答学科专业问题</li>
                    <li>制定学习计划</li>
                </ul>
            </div>
        </div>
    `;
}

// 初始化对话历史（包含演示对话）
function initializeConversation() {
    const savedHistory = localStorage.getItem('aiConversationHistory');
    
    if (!savedHistory) {
        // 如果没有保存的历史，使用演示对话作为初始历史
        conversationHistory = [
            {
                role: "user",
                content: "请帮我生成一份关于'新能源汽车行业投资机会分析'的论文大纲"
            },
            {
                role: "assistant", 
                content: `## 新能源汽车行业投资机会分析框架\n\n基于您在《公司金融》、《宏观经济学》和《投资银行学》中的知识，我为您设计了以下分析框架：\n\n### 一、行业背景分析\n* **政策导向**（关联：产业政策理论）\n* **市场趋势**（关联：经济周期理论）  \n* **技术发展**（关联：创新扩散理论）\n* **竞争格局**（关联：产业结构分析）\n\n### 二、财务分析框架\n* **估值模型应用**\n  * DCF模型（现金流折现法）\n  * 相对估值法（PE、PB、EV/EBITDA）\n  * 实物期权法\n* **风险评估体系**\n  * 市场风险\n  * 技术风险  \n  * 政策风险\n* **投资回报预测**\n  * 收入预测模型\n  * 成本结构分析\n  * 盈利能力评估\n\n### 三、跨学科关联分析\n* **宏观经济影响**（利率环境、通胀预期）\n* **消费者行为分析**（购买意愿、品牌偏好）\n* **可持续发展视角**（ESG因素、碳交易市场）\n\n### 四、研究方法建议\n1. **数据收集**：行业报告、公司财报、政策文件\n2. **分析工具**：Excel建模、统计分析软件\n3. **验证方法**：敏感性分析、情景测试`
            },
            {
                role: "user",
                content: "能否在估值部分加入更多《公司金融》课程中的具体模型？"
            },
            {
                role: "assistant",
                content: `## 深化估值分析框架\n\n好的，我已经检索到您在《公司金融》课程中学习过的估值模型，现为您完善估值部分：\n\n### 核心估值方法扩展\n\n#### 1. **DCF模型（现金流折现法）**\n* **自由现金流计算**\n  * 营运现金流\n  * 资本性支出\n  * 营运资本变动\n* **折现率确定**\n  * WACC计算\n  * 贝塔系数估计\n  * 市场风险溢价\n\n#### 2. **相对估值法**\n* **市盈率（P/E）模型**\n* **市净率（P/B）模型**  \n* **企业价值倍数（EV/EBITDA）**\n* **市销率（P/S）模型**\n\n#### 3. **实物期权法**\n* **适用范围**：高不确定性、高成长性行业\n* **主要类型**：\n  * 扩张期权\n  * 放弃期权\n  * 延迟期权\n\n#### 4. **APV法（调整现值法）**\n* **适用场景**：资本结构复杂的企业\n* **计算步骤**：\n  1. 无杠杆价值计算\n  2. 税盾价值计算\n  3. 财务困境成本调整\n\n### 模型选择建议\n\n基于新能源汽车行业特点，建议**重点关注DCF模型**，因为：\n* 您在作业中已应用过该方法分析制造业企业\n* 适合重资产、长周期的行业特性\n* 能够反映长期现金流创造能力\n\n同时可结合**相对估值法**进行交叉验证。`
            }
        ];
        saveConversationHistory();
    } else {
        loadConversationHistory();
    }
}

// 绑定事件
function bindAIChatEvents() {
    // 发送按钮点击事件
    document.getElementById('send-ai-btn').addEventListener('click', sendMessage);
    
    // 输入框回车事件
    document.getElementById('ai-chat-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // 重置对话按钮
    const resetBtn = document.querySelector('.reset-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetConversation);
    }
}

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    // 当切换到AI页面时初始化
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'style') {
                const aiSection = document.getElementById('ai');
                if (aiSection && aiSection.style.display !== 'none') {
                    initializeConversation();
                    bindAIChatEvents();
                }
            }
        });
    });
    
    // 观察AI章节的显示状态变化
    const aiSection = document.getElementById('ai');
    if (aiSection) {
        observer.observe(aiSection, { attributes: true });
    }
});
// ==================== AI对话功能结束 ====================

