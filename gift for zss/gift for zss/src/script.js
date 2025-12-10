// 基础状态
const pages = {
    home: document.getElementById('home-page'),
    start: document.getElementById('start-page'),
    memories: document.getElementById('memories-page'),
    promises: document.getElementById('promises-page'),
    surprise: document.getElementById('surprise-page'),
    game: document.getElementById('game-page'),
    ending: document.getElementById('ending-page')
};

const elements = {
    homeGo: document.getElementById('home-go'),
    startBtn: document.getElementById('start-btn'),
    navButtons: document.querySelectorAll('.nav-btn'),
    memoriesGrid: document.getElementById('memories-grid'),
    promiseList: document.getElementById('promise-list'),
    promiseAdd: document.getElementById('promise-add'),
    promiseFormModal: document.getElementById('promise-form-modal'),
    promiseFormBackdrop: document.getElementById('promise-form-backdrop'),
    promiseFormClose: document.getElementById('promise-form-close'),
    promiseFormSubmit: document.getElementById('promise-form-submit'),
    promiseFormTitleLabel: document.getElementById('promise-form-title'),
    promiseFormName: document.getElementById('promise-form-name'),
    promiseFormDetail: document.getElementById('promise-form-detail'),
    promiseFormImg: document.getElementById('promise-form-img'),
    promiseFormSteps: document.getElementById('promise-form-steps'),
    surpriseCard: document.getElementById('surprise-card'),
    surpriseBtn: document.getElementById('surprise-btn'),
    surpriseText: document.getElementById('surprise-text'),
    // 回忆弹窗
    memoryModal: document.getElementById('memory-modal'),
    memoryBackdrop: document.getElementById('memory-backdrop'),
    memoryClose: document.getElementById('memory-close'),
    modalImage: document.getElementById('modal-image'),
    modalText: document.getElementById('modal-text'),
    // 惊喜弹窗
    giftModal: document.getElementById('gift-modal'),
    giftBackdrop: document.getElementById('gift-backdrop'),
    giftClose: document.getElementById('gift-close'),
    giftImage: document.getElementById('gift-image'),
    giftCaption: document.getElementById('gift-caption'),
    // 心愿弹窗
    planModal: document.getElementById('plan-modal'),
    planBackdrop: document.getElementById('plan-backdrop'),
    planClose: document.getElementById('plan-close'),
    planModalBody: document.getElementById('plan-modal-body'),
    // 游戏元素
    progressBar: document.getElementById('progress-bar'),
    currentLevel: document.getElementById('current-level'),
    totalLevels: document.getElementById('total-levels'),
    score: document.getElementById('score'),
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    hintText: document.getElementById('hint-text'),
    effectArea: document.getElementById('effect-area'),
    finalMessage: document.getElementById('final-message'),
    loveLetter: document.getElementById('love-letter'),
    finalImage: document.getElementById('final-image'),
    backBtn: document.getElementById('back-btn'),
    restartBtn: document.getElementById('restart-btn')
};

let gameState = {
    currentLevel: 1,
    score: 0,
    selectedOptions: []
};

// 数据
const memoryMoments = [
    {
        title: '第一次心动',
        desc: '阳光落在你脸上，我看到世界最好看的光。',
        tag: '2023 春',
        img: 'images/memory-1.jpg',
        detail: '那天你的笑像把钥匙，轻轻打开了我的心。'
    },
    {
        title: '雨伞下的靠近',
        desc: '雨滴敲着伞面，我们的距离在一点点变近。',
        tag: '2023 夏',
        img: 'images/memory-2.jpg',
        detail: '伞很小，世界很安静，我们的心跳是最清晰的节奏。'
    },
    {
        title: '街角奶茶',
        desc: '半糖少冰的奶茶和你的笑，是我的心头好。',
        tag: '固定口味',
        img: 'images/memory-3.jpg',
        detail: '甜甜的奶茶配上你，味道刚刚好。'
    },
    {
        title: '一起看星星',
        desc: '把星星数成你的名字，一颗一颗都是心事。',
        tag: '夜晚',
        img: 'images/memory-4.jpg',
        detail: '那晚的风很温柔，像你对我说的每一句悄悄话。'
    }
];

let promiseItems = [
    {
        id: crypto.randomUUID(),
        title: '陪你吃遍好吃的',
        detail: '一起打卡新店，找到最懂你的味道。',
        steps: ['每月两次新店打卡', '记录评分做成小册子', '解锁你的“心头好”榜单'],
        img: 'images/promise-food.jpg'
    },
    {
        id: crypto.randomUUID(),
        title: '给你不间断的惊喜',
        detail: '节日、纪念日、小确幸，频率拉满。',
        steps: ['每月安排一次小惊喜', '重要日子提前准备礼物', '日常也要有随机拥抱和便签'],
        img: 'images/promise-surprise.jpg'
    },
    {
        id: crypto.randomUUID(),
        title: '说到做到的浪漫',
        detail: '你的愿望清单，我的行动清单。',
        steps: ['列出心愿清单', '逐项设定时间和预算', '完成后拍照存档并写下感受'],
        img: 'images/promise-romance.jpg'
    },
    {
        id: crypto.randomUUID(),
        title: '好好拍照存档',
        detail: '做你的专属摄影师，记录每个甜甜瞬间。',
        steps: ['学习 3 个新拍照角度', '每次约会至少拍 10 张好照片', '制作年度相册'],
        img: 'images/promise-photo.jpg'
    },
    {
        id: crypto.randomUUID(),
        title: '旅行计划官',
        detail: '给你规划一次只属于我们的目的地。',
        steps: ['选好目的地与季节', '查住宿/美食/交通', '准备一个只告诉你的隐藏行程'],
        img: 'images/promise-trip.jpg'
    }
];

let editingPromiseId = null;
const surpriseTips = [
    '今天的好运送给你，来一个大大的抱抱！',
    '想你了，等下发个可爱自拍给你看。',
    '给你一张兑换券：随时召唤我陪你吃饭逛街。',
    '偷偷告诉你，我又喜欢你多了一点点。'
];

// 初始化
function init() {
    elements.navButtons.forEach(btn => {
        btn.addEventListener('click', () => showPage(btn.dataset.target));
    });
    elements.homeGo.addEventListener('click', () => showPage('start'));
    elements.startBtn.addEventListener('click', startGame);
    elements.promiseAdd.addEventListener('click', () => openPromiseForm());
    elements.promiseFormSubmit.addEventListener('click', handlePromiseSubmit);
    elements.backBtn.addEventListener('click', goBackInGame);
    elements.restartBtn.addEventListener('click', restartGame);

    renderMemories();
    renderPromises();
    bindSurprise();
    bindModalClose();
    showPage('home');
}

// 页面切换
function showPage(pageName) {
    Object.values(pages).forEach(page => page.classList.remove('active'));
    if (pages[pageName]) pages[pageName].classList.add('active');
    elements.navButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.target === pageName);
    });
}

// 回忆渲染与弹窗
function renderMemories() {
    if (!elements.memoriesGrid) return;
    elements.memoriesGrid.innerHTML = '';
    memoryMoments.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = 'memory-card heart-card';
        card.innerHTML = `
            <div class="memory-photo" style="background-image:url('${item.img}')"></div>
            <div class="memory-info">
                <div class="memory-tag">${item.tag}</div>
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
            </div>
        `;
        card.addEventListener('click', () => openMemoryModal(item));
        card.addEventListener('click', () => focusMemoryCard(card));
        if (idx === 0) {
            card.classList.add('active');
            // 确保初始可见
            setTimeout(() => card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }), 30);
        }
        elements.memoriesGrid.appendChild(card);
    });
}

function openMemoryModal(item) {
    elements.modalImage.src = item.img;
    elements.modalText.innerHTML = `<h4>${item.title}</h4><p>${item.detail}</p>`;
    elements.memoryModal.classList.add('show');
}

function focusMemoryCard(card) {
    document.querySelectorAll('.memory-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}

// 心愿列表与计划
function renderPromises() {
    if (!elements.promiseList) return;
    elements.promiseList.innerHTML = '';
    promiseItems.forEach((item) => {
        const pill = document.createElement('div');
        pill.className = 'promise-pill selectable pure';
        pill.innerHTML = `
            <div class="pill-blank" aria-label="${item.title}"></div>
            <div class="pill-actions">
                <button class="pill-btn edit"><i class="fas fa-pen"></i></button>
                <button class="pill-btn delete"><i class="fas fa-trash"></i></button>
            </div>
        `;
        pill.querySelector('.pill-blank').addEventListener('click', () => openPlanModal(item, pill));
        pill.querySelector('.pill-btn.edit').addEventListener('click', (e) => { e.stopPropagation(); openPromiseForm(item); });
        pill.querySelector('.pill-btn.delete').addEventListener('click', (e) => { e.stopPropagation(); deletePromise(item.id); });
        elements.promiseList.appendChild(pill);
    });
}

function openPlanModal(item, pill) {
    document.querySelectorAll('.promise-pill').forEach(el => el.classList.remove('active'));
    pill.classList.add('active');
    elements.planModalBody.innerHTML = `
        <div class="plan-cover" style="background-image:url('${item.img || ''}')"></div>
        <h3>${item.title}</h3>
        <p class="plan-detail">${item.detail}</p>
        <div class="plan-title">执行清单</div>
        <ul class="plan-steps">
            ${item.steps.map(step => `<li><i class="fas fa-heart"></i>${step}</li>`).join('')}
        </ul>
    `;
    elements.planModal.classList.add('show');
}

function handlePromiseSubmit() {
    const title = elements.promiseFormName.value.trim();
    const detail = elements.promiseFormDetail.value.trim();
    const img = elements.promiseFormImg.value.trim();
    const stepsRaw = elements.promiseFormSteps.value.trim();
    if (!title || !detail) {
        alert('请填写标题和描述');
        return;
    }
    const steps = stepsRaw ? stepsRaw.split('\n').map(s => s.trim()).filter(Boolean) : ['准备好心情', '和你一起完成'];

    if (editingPromiseId) {
        const idx = promiseItems.findIndex(p => p.id === editingPromiseId);
        if (idx !== -1) promiseItems[idx] = { ...promiseItems[idx], title, detail, img, steps };
    } else {
        promiseItems.push({ id: crypto.randomUUID(), title, detail, img, steps });
    }
    closePromiseForm();
    renderPromises();
}

function deletePromise(id) {
    promiseItems = promiseItems.filter(p => p.id !== id);
    renderPromises();
}

function openPromiseForm(item) {
    editingPromiseId = item ? item.id : null;
    elements.promiseFormTitleLabel.textContent = item ? '修改心愿' : '新增心愿';
    elements.promiseFormName.value = item ? item.title : '';
    elements.promiseFormDetail.value = item ? item.detail : '';
    elements.promiseFormImg.value = item ? item.img || '' : '';
    elements.promiseFormSteps.value = item ? item.steps.join('\n') : '';
    elements.promiseFormModal.classList.add('show');
}

function closePromiseForm() {
    elements.promiseFormModal.classList.remove('show');
    editingPromiseId = null;
}

// ============== 小游戏 ==============
function startGame() {
    gameState = { currentLevel: 1, score: 0, selectedOptions: [] };
    elements.score.textContent = '0';
    elements.totalLevels.textContent = gameData.totalLevels;
    showPage('game');
    loadLevel(gameState.currentLevel);
}

function loadLevel(levelId) {
    const level = gameData.levels.find(l => l.id === levelId);
    if (!level) {
        showEnding();
        return;
    }
    elements.currentLevel.textContent = levelId;
    elements.questionText.textContent = level.question;
    elements.hintText.textContent = level.hint || '';
    elements.optionsContainer.innerHTML = '';

    level.options.forEach((option, index) => {
        const button = document.createElement('div');
        button.className = 'option';
        button.textContent = `${String.fromCharCode(65 + index)}. ${option.text}`;
        button.dataset.nextLevel = option.nextLevel;
        button.dataset.correct = option.correct;
        button.dataset.score = option.score || 0;
        button.dataset.hint = option.hint || '';
        button.addEventListener('click', () => selectOption(button));
        elements.optionsContainer.appendChild(button);
    });

    if (level.effect && effects[level.effect]) {
        effects[level.effect](elements.effectArea);
    } else {
        elements.effectArea.innerHTML = '';
    }

    updateProgress();
}

function selectOption(optionElement) {
    const isCorrect = optionElement.dataset.correct === 'true';
    const nextLevel = parseInt(optionElement.dataset.nextLevel, 10);
    const score = parseInt(optionElement.dataset.score, 10);
    const hint = optionElement.dataset.hint;

    elements.hintText.textContent = hint;
    if (isCorrect && score > 0) {
        gameState.score += score;
        elements.score.textContent = gameState.score;
    }

    optionElement.classList.add(isCorrect ? 'correct' : 'wrong');
    document.querySelectorAll('.option').forEach(opt => opt.style.pointerEvents = 'none');

    gameState.selectedOptions.push({
        level: gameState.currentLevel,
        option: optionElement.textContent,
        correct: isCorrect,
        score
    });

    setTimeout(() => {
        if (nextLevel > gameData.totalLevels) {
            gameState.currentLevel = nextLevel;
            showEnding();
        } else {
            gameState.currentLevel = nextLevel;
            loadLevel(nextLevel);
        }
    }, 1200);
}

function showEnding() {
    showPage('ending');
    const ending = gameState.currentLevel === 7
        ? gameData.endings.find(e => e.id === 7)
        : gameData.endings.find(e => e.id === 6);
    if (!ending) return;
    elements.finalMessage.innerHTML = `
        <h3>${ending.title || ''}</h3>
        <p>${ending.message.replace(/\n/g, '<br>')}</p>
    `;
    elements.loveLetter.innerHTML = ending.letter.replace(/\n/g, '<br>');
    elements.finalImage.innerHTML = '';
}

function updateProgress() {
    const progress = ((gameState.currentLevel - 1) / gameData.totalLevels) * 100;
    elements.progressBar.style.width = progress + '%';
}

function goBackInGame() {
    if (gameState.selectedOptions.length > 0) {
        gameState.selectedOptions.pop();
        gameState.currentLevel = Math.max(1, gameState.currentLevel - 1);
        gameState.score = 0;
        gameState.selectedOptions.forEach(sel => {
            if (sel.correct && sel.score) gameState.score += Number(sel.score);
        });
        elements.score.textContent = gameState.score;
        loadLevel(gameState.currentLevel);
    } else {
        showPage('start');
    }
}

function restartGame() {
    startGame();
}

// 惊喜交互
function bindSurprise() {
    if (!elements.surpriseBtn) return;
    elements.surpriseBtn.addEventListener('click', openGiftModal);
}

function openSurpriseModal() {
    elements.surpriseInput.value = '';
    elements.surpriseResult.textContent = '';
    elements.surpriseModal.classList.add('show');
}

function pullAnimation() {
    elements.pullIn.classList.remove('show');
    void elements.pullIn.offsetWidth; // reset animation
    elements.pullIn.classList.add('show');
}

// 通用弹窗关闭
function bindModalClose() {
    const closeMemory = () => elements.memoryModal.classList.remove('show');
    const closeGift = () => elements.giftModal.classList.remove('show');
    const closePlan = () => elements.planModal.classList.remove('show');
    const closePromiseFormModal = () => closePromiseForm();
    elements.memoryClose.addEventListener('click', closeMemory);
    elements.memoryBackdrop.addEventListener('click', closeMemory);
    elements.giftClose.addEventListener('click', closeGift);
    elements.giftBackdrop.addEventListener('click', closeGift);
    elements.planClose.addEventListener('click', closePlan);
    elements.planBackdrop.addEventListener('click', closePlan);
    elements.promiseFormClose.addEventListener('click', closePromiseFormModal);
    elements.promiseFormBackdrop.addEventListener('click', closePromiseFormModal);
}

function openGiftModal() {
    elements.giftModal.classList.add('show');
}

window.addEventListener('DOMContentLoaded', init);
