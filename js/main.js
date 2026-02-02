/* ========================================
   PETROV.RU - Main JavaScript
   Version: 3.0
   ======================================== */

// ===== CONFIGURATION =====
const CONFIG = {
    baseLeads: 12500,
    baseHours: 4100,
    baseMoney: 8.5,
    dailyGrowth: 47,
    implementations: 1500 // Обновлено с 50 на 1500
};

// ===== GREETINGS =====
const GREETINGS = [
    "> Сканирование завершено...\n> Обнаружен предприниматель с высоким потенциалом\n> Инициализация персональных решений...\n> Система JARVIS к вашим услугам",
    "> Анализ посетителя...\n> Устал от рутины: 99.7%\n> Готов к автоматизации: подтверждено\n> Загружаю решения...",
    "> Каждая секунда без автоматизации = упущенная прибыль\n> Хорошая новость: вы нашли решение\n> Система JARVIS готова помочь"
];

// ===== REVIEWS DATA =====
const REVIEWS = [
    {n:"Алексей К.",r:"CEO, IT-агентство",c:"Москва",t:"AI Менеджер закрывает 70% входящих. За месяц сэкономили на одном менеджере. Максим, спасибо!"},
    {n:"Мария С.",r:"Онлайн-школа",c:"СПб",t:"Сначала думала, что это модная штука. Через неделю поняла, что без этого уже не могу. Конверсия +34%."},
    {n:"Дмитрий В.",r:"Недвижимость",c:"Казань",t:"AI Аналитика нашла проблему в скриптах, которую мы не замечали 2 года. После исправления +28% к продажам."},
    {n:"Елена Р.",r:"Интернет-магазин",c:"Новосибирск",t:"Максим попросил написать отзыв. Ну что сказать, деньги потратила, но вернулись х3 за первый месяц. Ладно, х2.5, но все равно круто."},
    {n:"Игорь М.",r:"Отдел продаж",c:"Екатеринбург",t:"Скептически относился к AI в продажах. Теперь мои менеджеры учатся у бота. Ирония? Нет, эффективность."},
    {n:"Анна Л.",r:"Маркетолог",c:"Краснодар",t:"SMM-модуль заменил мне одного сотрудника. Контент выходит каждый день, сторис реагируют. Красота."},
    {n:"Сергей Н.",r:"Предприниматель",c:"Воронеж",t:"Честно? Сначала не верил. Потом попробовал. Потом перевел всю команду. Петров знает свое дело."},
    {n:"Ольга Т.",r:"Студия дизайна",c:"Ростов",t:"За 3 месяца AI обработал больше заявок, чем мы за год вручную. И ни одного больничного!"},
    {n:"Павел Д.",r:"Консалтинг",c:"Самара",t:"Подключили AI Аналитику. Узнали много интересного о своих продажниках. Некоторые вещи лучше бы не знать, но продажи выросли."},
    {n:"Наталья К.",r:"Клиника",c:"Тюмень",t:"В медицине важна скорость ответа. AI отвечает за 2 минуты, раньше было 2 часа. Пациенты довольны."},
    {n:"Виктор Б.",r:"SaaS-стартап",c:"Москва",t:"Интегрировали через API за день. Работает стабильно, поддержка отвечает быстро. Рекомендую."},
    {n:"Татьяна М.",r:"HR-директор",c:"СПб",t:"Используем для скрининга кандидатов. Экономим 15 часов в неделю на первичных собеседованиях."},
    {n:"Андрей Г.",r:"Предприниматель",c:"Нижний Новгород",t:"Максим, ты гений или сумасшедший. Возможно, и то и другое. Но продукт работает, это факт."},
    {n:"Юлия В.",r:"Школа йоги",c:"Сочи",t:"Думала, AI это сложно и дорого. Оказалось, проще чем нанять администратора. И дешевле."},
    {n:"Роман К.",r:"Производство",c:"Челябинск",t:"Даже на производстве нашли применение. Анализируем звонки с поставщиками, находим точки для переговоров."},
    {n:"Светлана Ф.",r:"Салон красоты",c:"Уфа",t:"AI записывает клиентов, напоминает о визитах, собирает отзывы. Наконец-то могу заниматься развитием."},
    {n:"Михаил Л.",r:"Инвестор",c:"Москва",t:"Вложился в 50+ стартапов. Этот один из немногих, кто делает реальный продукт, а не презентации."},
    {n:"Ирина Б.",r:"Коуч",c:"Калининград",t:"AI ведет мой блог пока я работаю с клиентами. Подписчики растут, я не выгораю. Win-win."},
    {n:"Денис С.",r:"Доставка еды",c:"Омск",t:"Подключили за 2 дня, окупили за 2 недели. Математика простая: 30к вложил, 90к сэкономил."},
    {n:"Екатерина Р.",r:"PR-директор",c:"Владивосток",t:"AI отвечает журналистам лучше, чем некоторые мои сотрудники. Это не шутка."},
    {n:"Артем Н.",r:"Диджитал-агентство",c:"Пермь",t:"Сначала думал развод. Через месяц понял, что развод это платить менеджерам за рутину."},
    {n:"Валерия Д.",r:"Кофейня",c:"Томск",t:"Даже для маленького бизнеса есть польза. AI отвечает в инсте пока я варю кофе. Идеально."},
    {n:"Олег П.",r:"CTO",c:"Иркутск",t:"API документация огонь. Интегрировали в свою CRM за день. Работает как часы."},
    {n:"Марина Ш.",r:"Бренд одежды",c:"Красноярск",t:"AI общается с клиентами так, будто это я. Даже лучше, у него больше терпения."},
    {n:"Константин Е.",r:"CFO",c:"Волгоград",t:"ROI посчитал сам. 340% за квартал. Такие цифры редко вижу даже в инвестициях."},
    {n:"Алина К.",r:"Блогер, 500к",c:"Сочи",t:"Наконец-то могу не отвечать на одинаковые вопросы. AI делает это за меня. Спасибо, Максим!"},
    {n:"Владислав Р.",r:"Стартап",c:"Москва",t:"В Y Combinator не прошли, но с AI Менеджером растем быстрее, чем некоторые выпускники. Факт."},
    {n:"Наталия О.",r:"Турагентство",c:"Анапа",t:"Сезон пережили без нервного срыва впервые за 7 лет. AI обрабатывал заявки ночью, мы спали."},
    {n:"Григорий Т.",r:"Предприниматель",c:"Тверь",t:"Честный отзыв: не все работает идеально. Но Максим быстро чинит. И общий результат в плюсе."},
    {n:"Полина М.",r:"Школа танцев",c:"Саратов",t:"Выручка +45% за 2 месяца. Единственное изменение: внедрили AI. Совпадение? Не думаю."},
    {n:"Станислав К.",r:"CEO, EdTech",c:"Москва",t:"Интегрировали AI во все процессы. Команда сократилась на 3 человека, выручка выросла. Жестко, но эффективно."},
    {n:"Кристина В.",r:"Бьюти-бренд",c:"СПб",t:"AI отвечает клиентам 24/7. Конверсия выросла просто потому, что перестали терять ночные заявки."},
    {n:"Николай Ж.",r:"Логистика",c:"Ростов",t:"Даже в B2B работает. Анализируем переговоры с клиентами, находим паттерны успешных сделок."},
    {n:"Вероника Л.",r:"Психолог",c:"Новосибирск",t:"Использую для записи и напоминаний клиентам. Меньше no-show, больше времени на важное."},
    {n:"Тимур А.",r:"Маркетплейс",c:"Казань",t:"Поддержка продавцов на AI. Экономия 200к в месяц. И качество выросло, потому что AI не устает."},
    {n:"Лариса Б.",r:"Ресторан",c:"Краснодар",t:"AI принимает брони, отвечает на вопросы о меню. Администратор теперь занимается гостями."},
    {n:"Евгений М.",r:"CTO",c:"Екатеринбург",t:"Техническая реализация на уровне. Видно, что делал человек, который понимает в продукте."},
    {n:"Диана С.",r:"Рекламное агентство",c:"Уфа",t:"Спасибо что сделал AI доступным для малого бизнеса. Наконец-то не только корпорации могут автоматизироваться."},
    {n:"Артур Г.",r:"Предприниматель",c:"Махачкала",t:"Подключил сначала себе, потом партнерам. Теперь все на AI. И все довольны."},
    {n:"Жанна К.",r:"HR-менеджер",c:"Самара",t:"AI проводит первичное интервью. Экономит мне 3 часа в день. Могу заняться стратегией."}
];

// ===== CASES DATA =====
const CASES = [
    {niche:"Онлайн-школа",badge:"EdTech",prob:"2 менеджера не справлялись с 80 заявками в день, теряли 40% лидов",res:[{v:"+140%",l:"Заявок",u:1},{v:"-₽80K",l:"На ЗП",u:0}]},
    {niche:"Недвижимость",badge:"Real Estate",prob:"Менеджеры не соблюдали скрипты, конверсия падала каждый месяц",res:[{v:"+31%",l:"Конверсия",u:1},{v:"-5ч/день",l:"Контроль",u:0}]},
    {niche:"Интернет-магазин",badge:"E-commerce",prob:"Ночные заявки терялись, клиенты уходили к конкурентам",res:[{v:"+65%",l:"Ночные",u:1},{v:"2мин",l:"Ответ",u:1}]},
    {niche:"Консалтинг",badge:"B2B",prob:"Долгий цикл продаж, сложная квалификация лидов",res:[{v:"+28%",l:"Конверсия",u:1},{v:"-40%",l:"Цикл",u:0}]},
    {niche:"Клиника",badge:"Healthcare",prob:"Администраторы не успевали обрабатывать звонки в пиковые часы",res:[{v:"+85%",l:"Записей",u:1},{v:"-70%",l:"No-show",u:0}]},
    {niche:"Фитнес-студия",badge:"Fitness",prob:"Сезонные колебания спроса, нестабильная загрузка залов",res:[{v:"+52%",l:"Продлений",u:1},{v:"24/7",l:"Запись",u:1}]}
];

// ===== CHAT DEMO MESSAGES =====
const CHAT_MESSAGES = [
    {t:'bot', m:'Здравствуйте! Вижу вы интересуетесь автоматизацией. Чем занимается ваша компания?', d:0},
    {t:'user', m:'Привет, у нас онлайн-школа английского', d:2000},
    {t:'bot', m:'Отлично! Сколько заявок получаете в месяц и сколько человек их обрабатывает?', d:4000},
    {t:'user', m:'Около 200 заявок, 2 менеджера', d:6500},
    {t:'bot', m:'С AI Менеджером вы сможете обрабатывать 500+ заявок силами одного человека. Хотите узнать подробнее?', d:8500},
    {t:'user', m:'Да, интересно!', d:11000}
];

// ===== AUDIO SYSTEM =====
let audioCtx = null;
let soundEnabled = false;

function initAudio() {
    const toggle = document.getElementById('soundToggle');
    toggle.onclick = () => {
        soundEnabled = !soundEnabled;
        if (soundEnabled && !audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        document.getElementById('soundIcon').innerHTML = soundEnabled ? getSVGIcon('volume-on') : getSVGIcon('volume-off');
        if (soundEnabled) playMorse('OK');
    };
}

function playSound(type) {
    if (!soundEnabled || !audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    if (type === 'click') {
        osc.frequency.setValueAtTime(800, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(400, audioCtx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.1);
    } else if (type === 'success') {
        osc.frequency.setValueAtTime(523, audioCtx.currentTime);
        osc.frequency.setValueAtTime(659, audioCtx.currentTime + 0.1);
        osc.frequency.setValueAtTime(784, audioCtx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.3);
    }
}

const MORSE_CODE = {'O':'---', 'K':'-.-'};

async function playMorse(text) {
    if (!soundEnabled || !audioCtx) return;
    for (const char of text) {
        const code = MORSE_CODE[char] || '';
        for (const symbol of code) {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.frequency.value = 700;
            gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
            osc.start();
            osc.stop(audioCtx.currentTime + (symbol === '.' ? 0.08 : 0.2));
            await new Promise(r => setTimeout(r, symbol === '.' ? 100 : 250));
        }
        await new Promise(r => setTimeout(r, 150));
    }
}

// ===== NEURAL CANVAS =====
let particles = [];
let mouse = { x: null, y: null };

function initNeuralCanvas() {
    const canvas = document.getElementById('neuralCanvas');
    const ctx = canvas.getContext('2d');
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    }
    
    function initParticles() {
        particles = [];
        const count = Math.min(80, Math.floor(window.innerWidth / 20));
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                r: Math.random() * 2 + 1
            });
        }
    }
    
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p, i) => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
            
            if (mouse.x && mouse.y) {
                const dx = mouse.x - p.x;
                const dy = mouse.y - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 150) {
                    p.x -= dx * 0.02;
                    p.y -= dy * 0.02;
                }
            }
            
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(212,175,55,0.6)';
            ctx.fill();
            
            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(212,175,55,${0.2 * (1 - dist / 120)})`;
                    ctx.stroke();
                }
            }
        });
        requestAnimationFrame(draw);
    }
    
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', e => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    
    resize();
    draw();
}

// ===== LOADING SCREEN =====
function initLoading() {
    const lines = [
        {t:'Инициализация JARVIS...', d:0},
        {t:'<span class="ok">✓</span> Ядро системы загружено', d:400},
        {t:'Подключение модулей...', d:800},
        {t:'<span class="ok">✓</span> AI Менеджер <span class="dm">v2.4</span>', d:1200},
        {t:'<span class="ok">✓</span> AI Аналитика <span class="dm">v1.3</span>', d:1500},
        {t:'<span class="cy">○</span> JARVIS <span class="dm">в разработке</span>', d:1800},
        {t:'<span class="ok">✓</span> <span class="gd">Система готова к работе</span>', d:2500}
    ];
    
    const termBody = document.getElementById('termBody');
    const loadFill = document.getElementById('loadFill');
    
    lines.forEach((line, i) => {
        setTimeout(() => {
            const div = document.createElement('div');
            div.className = 'tline';
            div.innerHTML = line.t;
            termBody.appendChild(div);
            loadFill.style.width = ((i + 1) / lines.length * 100) + '%';
        }, line.d);
    });
    
    setTimeout(() => {
        document.getElementById('loading').classList.add('hidden');
        initPage();
    }, 3500);
}

// ===== MAIN INIT =====
function initPage() {
    // Set greeting
    const greeting = GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
    document.getElementById('aiGreeting').innerHTML = greeting.split('\n').join('<br>');
    
    // Init all components
    startChatDemo();
    initWaveform();
    initCodeTerminal();
    initWaveCharts();
    renderCases();
    renderReviews();
    initScrollAnimations();
    
    // Update widgets periodically
    setInterval(updateWidgets, 5000);
}

// ===== ROI CALCULATOR =====
function calcROI() {
    const leads = parseInt(document.getElementById('leadsInp').value) || 50;
    const check = parseInt(document.getElementById('checkInp').value) || 30000;
    
    const hours = Math.round(leads * 1.2);
    const money = Math.round(leads * check * 0.08);
    const conversion = Math.min(35, 12 + Math.floor(leads / 30));
    const roi = Math.max(7, Math.round(30000 / (money / 30)));
    
    document.getElementById('resMoney').textContent = '₽' + money.toLocaleString();
    document.getElementById('resHours').textContent = hours + 'ч';
    document.getElementById('resConv').textContent = '+' + conversion + '%';
    document.getElementById('resROI').textContent = roi + ' дней';
    document.getElementById('aiRes').classList.add('show');
    
    playSound('success');
}

// ===== CHAT DEMO =====
let chatCounter = 0;

function startChatDemo() {
    const container = document.getElementById('managerChat');
    
    CHAT_MESSAGES.forEach((msg) => {
        setTimeout(() => {
            const div = document.createElement('div');
            div.className = 'chat-msg ' + msg.t;
            div.textContent = msg.m;
            container.appendChild(div);
            container.scrollTop = container.scrollHeight;
        }, msg.d);
    });
    
    setInterval(() => {
        chatCounter++;
        document.getElementById('chatCnt').textContent = chatCounter;
    }, 8000);
}

// ===== WAVEFORM =====
function initWaveform() {
    const waveform = document.getElementById('waveform');
    for (let i = 0; i < 50; i++) {
        const bar = document.createElement('div');
        bar.className = 'wbar';
        bar.style.animationDelay = (i * 0.04) + 's';
        bar.style.height = (20 + Math.random() * 50) + 'px';
        waveform.appendChild(bar);
    }
    
    // Analysis tags
    const tags = [
        {t:'Приветствие ✓', c:'gr', d:1000},
        {t:'Выявление потребности ✓', c:'gr', d:2000},
        {t:'Возражение "дорого"', c:'gd', d:3000},
        {t:'Пропущен вопрос о бюджете', c:'rd', d:4000},
        {t:'Закрытие на встречу ✓', c:'gr', d:5000}
    ];
    
    const tagsContainer = document.getElementById('aTags');
    tags.forEach(tag => {
        setTimeout(() => {
            const span = document.createElement('span');
            span.className = 'atag ' + tag.c;
            span.textContent = tag.t;
            tagsContainer.appendChild(span);
        }, tag.d);
    });
}

// ===== CODE TERMINAL =====
function initCodeTerminal() {
    const lines = [
        '<span class="cmt">// JARVIS Personal Assistant</span>',
        '<span class="kw">class</span> <span class="fn">Jarvis</span> {',
        '  <span class="kw">async</span> <span class="fn">processVoice</span>(audio) {',
        '    <span class="kw">const</span> text = <span class="kw">await</span> <span class="fn">transcribe</span>(audio);',
        '    <span class="kw">return</span> <span class="fn">executeTask</span>(text);',
        '  }',
        '}',
        '',
        '<span class="cmt">// Статус: в разработке...</span>',
        '<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"@petrovecosystem"</span>);'
    ];
    
    const container = document.getElementById('codeTerm');
    lines.forEach((line, i) => {
        setTimeout(() => {
            const div = document.createElement('div');
            div.className = 'code-line';
            div.innerHTML = line || '&nbsp;';
            container.appendChild(div);
        }, i * 150);
    });
}

// ===== WAVE CHARTS (instead of ugly bar charts) =====
function initWaveCharts() {
    const chart1 = document.getElementById('waveChart1');
    const chart2 = document.getElementById('waveChart2');
    
    const data1 = [30, 45, 35, 55, 40, 65, 50, 70, 55, 75, 60, 80, 65, 85, 70];
    const data2 = [40, 55, 45, 60, 50, 70, 55, 75, 60, 80, 65, 85, 70, 90, 75];
    
    data1.forEach((val, i) => {
        const bar = document.createElement('div');
        bar.className = 'wave-bar';
        bar.style.height = val + '%';
        bar.style.animationDelay = (i * 0.1) + 's';
        chart1.appendChild(bar);
    });
    
    data2.forEach((val, i) => {
        const bar = document.createElement('div');
        bar.className = 'wave-bar';
        bar.style.height = val + '%';
        bar.style.animationDelay = (i * 0.1 + 0.5) + 's';
        chart2.appendChild(bar);
    });
}

// ===== CASES =====
function renderCases() {
    const grid = document.getElementById('casesGrid');
    CASES.forEach(c => {
        const card = document.createElement('div');
        card.className = 'case-card';
        card.innerHTML = `
            <div class="case-head">
                <div class="case-niche">${c.niche}</div>
                <div class="case-badge">${c.badge}</div>
            </div>
            <div class="case-prob">${c.prob}</div>
            <div class="case-res">
                ${c.res.map(r => `
                    <div class="case-r">
                        <div class="case-r-val ${r.u ? 'up' : 'dn'}">${r.v}</div>
                        <div class="case-r-lbl">${r.l}</div>
                    </div>
                `).join('')}
            </div>
        `;
        grid.appendChild(card);
    });
}

// ===== REVIEWS =====
function renderReviews() {
    const track = document.getElementById('reviewsTrack');
    const allReviews = [...REVIEWS, ...REVIEWS]; // Duplicate for infinite scroll
    
    allReviews.forEach(r => {
        const card = document.createElement('div');
        card.className = 'review';
        const initials = r.n.split(' ').map(n => n[0]).join('');
        card.innerHTML = `
            <div class="review-head">
                <div class="review-avatar">${initials}</div>
                <div class="review-info">
                    <h4>${r.n}</h4>
                    <span>${r.r}, ${r.c}</span>
                </div>
            </div>
            <div class="review-text">${r.t}</div>
        `;
        track.appendChild(card);
    });
}

// ===== UPDATE WIDGETS =====
function updateWidgets() {
    const dialogs = document.getElementById('wDialogs');
    const leads = document.getElementById('wLeads');
    if (dialogs) dialogs.textContent = Math.floor(Math.random() * 20) + 40;
    if (leads) leads.textContent = Math.floor(Math.random() * 8) + 8;
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const elements = document.querySelectorAll('.fade-up');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('vis');
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(el => observer.observe(el));
}

// ===== JARVIS CHAT =====
let jarvisOpen = false;
let jarvisCount = 0;

function initJarvisChat() {
    document.getElementById('jarvisBtn').onclick = openJarvis;
    document.getElementById('jarvisClose').onclick = closeJarvis;
    document.getElementById('jSubmit').onclick = submitJarvisForm;
}

function openJarvis() {
    document.getElementById('jarvisChat').classList.add('open');
    jarvisOpen = true;
    playSound('click');
}

function closeJarvis() {
    document.getElementById('jarvisChat').classList.remove('open');
    jarvisOpen = false;
}

function submitJarvisForm() {
    const name = document.getElementById('jName').value;
    const biz = document.getElementById('jBiz').value;
    const leads = document.getElementById('jLeads').value;
    
    if (!name || !biz) {
        alert('Заполните имя и сферу');
        return;
    }
    
    jarvisCount++;
    document.getElementById('jcForm').style.display = 'none';
    
    const body = document.getElementById('jcBody');
    
    // User message
    const userMsg = document.createElement('div');
    userMsg.className = 'jc-msg user';
    userMsg.textContent = `${name}, ${biz}, ~${leads || '?'} заявок/мес`;
    body.appendChild(userMsg);
    
    // Bot response
    setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'jc-msg bot';
        const ln = parseInt(leads) || 50;
        const savings = Math.round(ln * 1500);
        const hours = Math.round(ln * 1.2);
        
        botMsg.innerHTML = `
            <strong>${name}</strong>, вот что предложу для ${biz}:<br><br>
            <strong>AI Менеджер:</strong><br>
            Экономия: ~₽${savings.toLocaleString()}/мес<br>
            Освободит: ~${hours} часов/мес<br><br>
            <strong>AI Аналитика:</strong><br>
            Рост конверсии: +15-30%<br><br>
            Детали: <a href="https://t.me/petrovecosystem" target="_blank" style="color:#00f5ff">@petrovecosystem</a>
        `;
        body.appendChild(botMsg);
        body.scrollTop = body.scrollHeight;
        playSound('success');
    }, 1500);
    
    // Limit reached
    if (jarvisCount >= 5) {
        setTimeout(() => {
            const limitMsg = document.createElement('div');
            limitMsg.className = 'jc-msg bot';
            limitMsg.innerHTML = 'Продолжим в Telegram: <a href="https://t.me/petrovecosystem" target="_blank" style="color:#00f5ff">@petrovecosystem</a>';
            body.appendChild(limitMsg);
        }, 3000);
    }
}

// ===== SVG ICONS =====
function getSVGIcon(name) {
    const icons = {
        'robot': '<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="12" rx="2"/><circle cx="9" cy="14" r="2"/><circle cx="15" cy="14" r="2"/><path d="M12 2v4M7 8V6M17 8V6"/></svg>',
        'chart': '<svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="M18 9l-5 5-4-4-3 3"/></svg>',
        'brain': '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z"/><path d="M9 21h6M12 17v4"/></svg>',
        'target': '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
        'phone': '<svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
        'message': '<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
        'radar': '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 10 10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
        'mic': '<svg viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',
        'clock': '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
        'calendar': '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
        'zap': '<svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
        'search': '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
        'book': '<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
        'bar-chart': '<svg viewBox="0 0 24 24"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
        'volume-on': '<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
        'volume-off': '<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
        'send': '<svg viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>'
    };
    return icons[name] || '';
}

// ===== DOCUMENT READY =====
document.addEventListener('DOMContentLoaded', () => {
    try {
        initNeuralCanvas();
    } catch(e) { console.log('Canvas error:', e); }
    
    try {
        initAudio();
    } catch(e) { console.log('Audio error:', e); }
    
    initLoading();
    initJarvisChat();
});

// Fallback - скрыть загрузку через 5 секунд в любом случае
setTimeout(() => {
    const loading = document.getElementById('loading');
    if (loading && !loading.classList.contains('hidden')) {
        loading.classList.add('hidden');
        initPage();
    }
}, 5000);

// Export for global access
window.calcROI = calcROI;
window.openJarvis = openJarvis;
