// Mood Tracking Messages
const moodMessages = {
    energetic: "🚀 That's awesome! Channel that energy into something creative!",
    good: "😊 Great to hear! Keep that positive vibe going!",
    okay: "😐 It's alright to have neutral days. Rest if you need to!",
    tired: "😴 That's normal. Listen to your body and take it easy today.",
    anxious: "😰 Breathe. You're safe here. Try some deep breathing techniques.",
    happy: "🥰 We love to see it! Your happiness matters!"
};

// Mood Tracker Function
function trackMood(mood) {
    const messageElement = document.getElementById('moodMessage');
    messageElement.textContent = moodMessages[mood];
    
    // Highlight selected button
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.style.opacity = '0.6';
    });
    document.querySelector(`[data-mood="${mood}"]`).style.opacity = '1';
    
    // Save to localStorage
    localStorage.setItem('lastMood', JSON.stringify({
        mood: mood,
        timestamp: new Date().toISOString()
    }));
    
    // Show animation
    messageElement.style.animation = 'slideInLeft 0.6s ease';
}

// Quiz Toggle
function toggleQuiz() {
    const quizContainer = document.getElementById('quizContainer');
    const isVisible = quizContainer.style.display !== 'none';
    quizContainer.style.display = isVisible ? 'none' : 'block';
    
    if (!isVisible) {
        quizContainer.scrollIntoView({ behavior: 'smooth' });
    }
}

// Quiz Score Tracker
let quizScore = 0;

function updateScore(points) {
    quizScore += points;
    const introScore = Math.round((quizScore / 1) * 100);
    
    const resultDiv = document.getElementById('quizResult');
    const scoreElement = document.getElementById('introScore');
    const messageElement = document.getElementById('resultMessage');
    
    scoreElement.textContent = Math.min(introScore, 100);
    
    if (introScore >= 80) {
        messageElement.textContent = "✨ You're a true introvert! Embrace it - your depth is your superpower!";
    } else if (introScore >= 50) {
        messageElement.textContent = "🌙 You have strong introverted traits. Balance is key!";
    } else {
        messageElement.textContent = "🎭 You're more extroverted, but everyone needs alone time!";
    }
    
    resultDiv.style.display = 'block';
    quizScore = 0; // Reset for next attempt
}

// Smooth Scrolling
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Open Game Zone
function openGameZone() {
    window.location.href = 'games.html';
}

// Open Anonymous Chat page
function openChatbot() {
    window.location.href = 'chatbot.html';
}

// Open Digital Art Studio page
function openArtStudio() {
    window.location.href = 'art.html';
}

// Open Wellness page
function openWellnessPage() {
    window.location.href = 'wellness.html';
}

// Form Submission
function handleSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const name = formData.get('text') || 'Friend';
    
    const messageElement = document.getElementById('formMessage');
    messageElement.textContent = '✅ Thank you for reaching out! We\'ll get back to you soon.';
    messageElement.style.color = '#FFD93D';
    
    form.reset();
    
    setTimeout(() => {
        messageElement.textContent = '';
    }, 4000);
}

// Load last mood on page load
window.addEventListener('load', () => {
    const lastMood = localStorage.getItem('lastMood');
    if (lastMood) {
        const { mood } = JSON.parse(lastMood);
        trackMood(mood);
    }
    
    // Add scroll animation for elements
    observeElements();
});

// Intersection Observer for scroll animations
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('.feature-card, .tip-card, .testimonial-card, .stat-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Add dynamic background particles effect (optional enhancement)
function createParticles() {
    const container = document.body;
    
    // Only add particles to specific sections for performance
    const sections = document.querySelectorAll('.hero, .mood-tracker, .quiz-section');
    
    sections.forEach((section, index) => {
        if (index === 0) { // Only add to hero for performance
            const particleCount = 5;
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.style.cssText = `
                    position: absolute;
                    width: ${Math.random() * 100 + 50}px;
                    height: ${Math.random() * 100 + 50}px;
                    background: radial-gradient(circle, rgba(107,76,230,0.1), transparent);
                    border-radius: 50%;
                    top: ${Math.random() * 100}%;
                    left: ${Math.random() * 100}%;
                    opacity: 0.3;
                    pointer-events: none;
                    animation: float ${5 + Math.random() * 5}s ease-in-out infinite;
                `;
                section.style.position = 'relative';
                section.appendChild(particle);
            }
        }
    });
}

// Initialize particles (commented out if performance is an issue)
// createParticles();

// ============ GAME FUNCTIONS ============

// 1. Dice Roller Game
function playDiceGame() {
    const result = Math.floor(Math.random() * 6) + 1;
    const diceEmojis = ['🎲', '🎲', '🎲', '🎲', '🎲', '🎲'];
    document.getElementById('diceResult').textContent = `You rolled a ${result}! ${diceEmojis[result - 1]}`;
}

// 2. Rock Paper Scissors Game
const rpsChoices = ['rock', 'paper', 'scissors'];
const rpsEmojis = { rock: '🪨', paper: '📄', scissors: '✂️' };

function playRPS(playerChoice) {
    const computerChoice = rpsChoices[Math.floor(Math.random() * 3)];
    let result = '';
    
    if (playerChoice === computerChoice) {
        result = `It's a tie! You both chose ${rpsEmojis[playerChoice]}`;
    } else if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        result = `You win! ${rpsEmojis[playerChoice]} beats ${rpsEmojis[computerChoice]} 🎉`;
    } else {
        result = `You lose! ${rpsEmojis[computerChoice]} beats ${rpsEmojis[playerChoice]} 😅`;
    }
    
    document.getElementById('rpsResult').textContent = result;
}

// 3. Memory Game
let memoryCards = [];
let memoryFlipped = [];
let memoryMatched = 0;

function initMemoryGame() {
    const emojis = ['🌙', '⭐', '🌙', '⭐', '🎮', '🎵', '🎮', '🎵', '📚', '💻', '📚', '💻', '🎨', '🎬', '🎨', '🎬'];
    memoryCards = emojis.sort(() => Math.random() - 0.5);
    memoryFlipped = new Array(16).fill(false);
    memoryMatched = 0;
    
    const grid = document.getElementById('memoryGrid');
    grid.innerHTML = '';
    
    memoryCards.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.textContent = '?';
        card.style.cursor = 'pointer';
        card.onclick = () => flipMemoryCard(index, card);
        grid.appendChild(card);
    });
    
    document.getElementById('memoryResult').textContent = 'Game started! Match the pairs!';
}

function flipMemoryCard(index, card) {
    if (memoryFlipped[index] || memoryFlipped.filter(Boolean).length > 1) return;
    
    memoryFlipped[index] = true;
    card.textContent = memoryCards[index];
    card.classList.add('flipped');
    
    const flippedIndices = memoryFlipped.map((f, i) => f ? i : null).filter(i => i !== null);
    
    if (flippedIndices.length === 2) {
        if (memoryCards[flippedIndices[0]] === memoryCards[flippedIndices[1]]) {
            memoryMatched++;
            if (memoryMatched === 8) {
                document.getElementById('memoryResult').textContent = '🎉 You won! All pairs matched!';
            }
        } else {
            setTimeout(() => {
                memoryFlipped[flippedIndices[0]] = false;
                memoryFlipped[flippedIndices[1]] = false;
                document.querySelectorAll('.memory-card')[flippedIndices[0]].textContent = '?';
                document.querySelectorAll('.memory-card')[flippedIndices[1]].textContent = '?';
                document.querySelectorAll('.memory-card')[flippedIndices[0]].classList.remove('flipped');
                document.querySelectorAll('.memory-card')[flippedIndices[1]].classList.remove('flipped');
            }, 1000);
        }
    }
}

// 4. Tic Tac Toe Game
let ticTacBoard = new Array(9).fill('');
let ticTacHuman = 'X';
let ticTacComputer = 'O';
let ticTacGameOver = false;

function initTicTacToe() {
    ticTacBoard = new Array(9).fill('');
    ticTacGameOver = false;
    
    const grid = document.getElementById('ticTacGrid');
    grid.innerHTML = '';
    
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.className = 'tictac-cell';
        cell.textContent = '';
        cell.onclick = () => playTicTacToe(i, cell);
        grid.appendChild(cell);
    }
    
    document.getElementById('ticTacResult').textContent = 'You are X, Computer is O. Your turn!';
}

function playTicTacToe(index, cell) {
    if (ticTacBoard[index] !== '' || ticTacGameOver) return;
    
    ticTacBoard[index] = ticTacHuman;
    cell.textContent = 'X';
    
    if (checkWinner(ticTacHuman)) {
        document.getElementById('ticTacResult').textContent = '🎉 You won!';
        ticTacGameOver = true;
        return;
    }
    
    if (ticTacBoard.every(cell => cell !== '')) {
        document.getElementById('ticTacResult').textContent = "It's a tie!";
        ticTacGameOver = true;
        return;
    }
    
    computerMove();
}

function computerMove() {
    const emptyCells = ticTacBoard.map((val, idx) => val === '' ? idx : null).filter(val => val !== null);
    const computerIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    
    ticTacBoard[computerIndex] = ticTacComputer;
    document.querySelectorAll('.tictac-cell')[computerIndex].textContent = 'O';
    
    if (checkWinner(ticTacComputer)) {
        document.getElementById('ticTacResult').textContent = '😅 Computer won!';
        ticTacGameOver = true;
        return;
    }
    
    if (ticTacBoard.every(cell => cell !== '')) {
        document.getElementById('ticTacResult').textContent = "It's a tie!";
        ticTacGameOver = true;
        return;
    }
    
    document.getElementById('ticTacResult').textContent = 'Your turn!';
}

function checkWinner(player) {
    const winningCombos = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];
    
    return winningCombos.some(combo => combo.every(idx => ticTacBoard[idx] === player));
}

// 5. Number Guessing Game
let secretNumber = 0;
let guessCount = 0;

function initGuessGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    guessCount = 0;
    document.getElementById('guessResult').textContent = 'Game started! Guess a number between 1-100!';
}

function guessNumber() {
    const input = document.getElementById('guessInput');
    const guess = parseInt(input.value);
    
    if (!secretNumber) initGuessGame();
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
        document.getElementById('guessResult').textContent = '❌ Please enter a valid number between 1-100!';
        return;
    }
    
    guessCount++;
    
    if (guess === secretNumber) {
        document.getElementById('guessResult').textContent = `🎉 Correct! You guessed it in ${guessCount} tries!`;
        input.value = '';
        secretNumber = 0;
    } else if (guess < secretNumber) {
        document.getElementById('guessResult').textContent = `📈 Too low! Try a higher number. Tries: ${guessCount}`;
    } else {
        document.getElementById('guessResult').textContent = `📉 Too high! Try a lower number. Tries: ${guessCount}`;
    }
    
    input.value = '';
}

// Initialize number guessing game on page load
window.addEventListener('load', () => {
    initGuessGame();
});

// ============ WELLNESS & MEDITATION FUNCTIONS ============

// Breathing Exercise
let breathingInterval = null;
let breathingActive = false;

function startBreathingExercise() {
    if (breathingActive) return;
    breathingActive = true;
    
    const phases = ['Inhale', 'Hold', 'Hold', 'Exhale', 'Pause'];
    const durations = [4, 4, 4, 4, 4]; // seconds each
    let currentPhase = 0;
    let phaseTime = 0;
    
    const circle = document.getElementById('breathingCircle');
    const text = document.getElementById('breathingText');
    const info = document.getElementById('breathingInfo');
    
    info.textContent = 'Exercise started. Follow the circle...';
    
    breathingInterval = setInterval(() => {
        phaseTime++;
        
        if (phaseTime >= durations[currentPhase]) {
            phaseTime = 0;
            currentPhase = (currentPhase + 1) % phases.length;
        }
        
        text.textContent = phases[currentPhase];
        
        // Update progress
        const progress = (currentPhase * 4 + phaseTime) / 20;
        updateWellnessProgress(progress * 100);
    }, 1000);
    
    // Auto stop after 4 minutes
    setTimeout(() => {
        stopBreathingExercise();
        info.textContent = '✅ Great job! You completed the breathing exercise.';
        updateWellnessProgress(25);
    }, 240000);
}

function stopBreathingExercise() {
    if (breathingInterval) {
        clearInterval(breathingInterval);
        breathingInterval = null;
        breathingActive = false;
        document.getElementById('breathingText').textContent = 'Breathe';
    }
}

// Grounding Technique
function startGrounding() {
    const groundingSteps = [
        { title: '5 Things You See', prompt: 'Look around and name 5 things you can see' },
        { title: '4 Things You Hear', prompt: 'Listen and identify 4 sounds you can hear' },
        { title: '3 Things You Touch', prompt: 'Find 3 things you can touch nearby' },
        { title: '2 Things You Smell', prompt: 'Notice 2 smells around you' },
        { title: '1 Thing You Taste', prompt: 'What can you taste?' }
    ];
    
    let step = 0;
    const updateGrounding = () => {
        if (step < groundingSteps.length) {
            alert(`${groundingSteps[step].title}\n\n${groundingSteps[step].prompt}\n\nClick OK when done.`);
            step++;
            setTimeout(updateGrounding, 500);
        } else {
            alert('🎉 Grounding complete! You should feel more present and calm now.');
            updateWellnessProgress(35);
        }
    };
    
    updateGrounding();
}

function scrollGroundingSteps() {
    startGrounding();
}

// Meditation Guide
function startMeditation(type) {
    const meditations = {
        'body-scan': {
            title: 'Body Scan Meditation',
            duration: '10 minutes',
            guide: 'Start from the top of your head and mentally scan down your entire body, noticing any tension or sensations without judgment.'
        },
        'loving-kindness': {
            title: 'Loving-Kindness Meditation',
            duration: '8 minutes',
            guide: 'Send compassion to yourself first, then gradually extend it to loved ones, neutral people, difficult people, and all beings.'
        },
        'sleep': {
            title: 'Sleep & Relaxation',
            duration: '15 minutes',
            guide: 'A gentle meditation to prepare your mind and body for restful sleep. Find a comfortable position and let go.'
        },
        'anxiety': {
            title: 'Anxiety Release',
            duration: '7 minutes',
            guide: 'Focus on releasing anxiety with each exhale. Visualize worries leaving your body as you breathe out.'
        },
        'focus': {
            title: 'Focus & Clarity',
            duration: '12 minutes',
            guide: 'Strengthen your concentration by focusing on your breath. Notice when your mind wanders and gently return to the breath.'
        }
    };
    
    const med = meditations[type];
    const status = document.getElementById('meditationStatus');
    
    status.innerHTML = `
        ✨ <strong>${med.title}</strong><br>
        Duration: ${med.duration}<br>
        <em>${med.guide}</em><br><br>
        🎧 Playing meditation...
    `;
    
    // Simulate meditation duration
    const durationMinutes = parseInt(med.duration);
    const durationMs = durationMinutes * 60 * 1000;
    
    setTimeout(() => {
        status.innerHTML = `
            ✅ <strong>Meditation Complete!</strong><br>
            You just practiced ${med.title.toLowerCase()}.<br>
            Well done! 🙏
        `;
        updateWellnessProgress(50);
    }, durationMs);
}

// Ambient Sounds
const activeSounds = {};

function toggleSound(sound) {
    const btn = document.querySelector(`[data-sound="${sound}"]`);
    const info = document.getElementById('soundInfo');
    
    if (activeSounds[sound]) {
        // Stop sound
        activeSounds[sound] = false;
        btn.classList.remove('active');
        
        const remaining = Object.values(activeSounds).some(v => v);
        if (!remaining) {
            info.textContent = 'No ambient sounds playing';
        } else {
            updateSoundInfo();
        }
    } else {
        // Start sound
        activeSounds[sound] = true;
        btn.classList.add('active');
        updateSoundInfo();
        updateWellnessProgress(70);
    }
}

function updateSoundInfo() {
    const active = Object.entries(activeSounds)
        .filter(([_, isActive]) => isActive)
        .map(([sound]) => {
            const soundNames = {
                rain: '🌧️ Rain',
                ocean: '🌊 Ocean Waves',
                forest: '🌲 Forest',
                fireplace: '🔥 Fireplace',
                birds: '🐦 Birds',
                wind: '💨 Wind Chimes'
            };
            return soundNames[sound];
        });
    
    const info = document.getElementById('soundInfo');
    if (active.length > 0) {
        info.textContent = `🔊 Now playing: ${active.join(', ')}`;
    }
}

// Wellness Progress Tracking
let wellnessScore = 0;

function updateWellnessProgress(value) {
    wellnessScore = Math.min(value, 100);
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    progressFill.style.width = wellnessScore + '%';
    
    if (wellnessScore >= 80) {
        progressText.textContent = '🌟 Excellent! You\'re taking great care of yourself today!';
    } else if (wellnessScore >= 60) {
        progressText.textContent = '😊 Great progress! Keep going with your wellness journey.';
    } else if (wellnessScore >= 40) {
        progressText.textContent = '👍 Good start! Try more exercises to improve your score.';
    } else if (wellnessScore > 0) {
        progressText.textContent = '🌱 You\'ve started your wellness journey. Keep it up!';
    } else {
        progressText.textContent = 'Complete exercises to track your wellness journey!';
    }
}

// Auto-reset progress at midnight
function scheduleProgressReset() {
    const now = new Date();
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
    const timeUntilMidnight = tomorrow - now;
    
    setTimeout(() => {
        wellnessScore = 0;
        updateWellnessProgress(0);
        scheduleProgressReset();
    }, timeUntilMidnight);
}

// Initialize on load
if (document.getElementById('progressFill')) {
    scheduleProgressReset();
}

// ============ SOLO QUEST SYSTEM ============

let playerXP = localStorage.getItem('playerXP') ? parseInt(localStorage.getItem('playerXP')) : 0;
let dailyStreak = localStorage.getItem('dailyStreak') ? parseInt(localStorage.getItem('dailyStreak')) : 0;
let completedQuests = localStorage.getItem('completedQuests') ? JSON.parse(localStorage.getItem('completedQuests')) : [];
let personalQuests = localStorage.getItem('personalQuests') ? JSON.parse(localStorage.getItem('personalQuests')) : [];

const XP_PER_LEVEL = 100;

function initQuestSystem() {
    updateXPDisplay();
    loadPersonalQuests();
}

function switchQuestTab(tab) {
    // Hide all containers
    document.getElementById('daily-quests').style.display = 'none';
    document.getElementById('weekly-quests').style.display = 'none';
    document.getElementById('personal-quests').style.display = 'none';
    
    // Remove active class from all tabs
    document.querySelectorAll('.quest-tab').forEach(t => t.classList.remove('active'));
    
    // Show selected container and mark tab as active
    document.getElementById(tab + '-quests').style.display = 'grid';
    event.target.classList.add('active');
}

function completeQuest(questId) {
    // Check if already completed today
    const today = new Date().toDateString();
    const questKey = `${questId}_${today}`;
    
    if (completedQuests.includes(questKey)) {
        alert('You\'ve already completed this quest today! Come back tomorrow for more.');
        return;
    }
    
    const xpRewards = {
        mindfulness: 10,
        writing: 15,
        selfcare: 10,
        reflection: 9,
        learning: 50,
        challenge: 70,
        creative: 55
    };
    
    const reward = xpRewards[questId] || 10;
    
    // Add XP
    playerXP += reward;
    completedQuests.push(questKey);
    
    // Update daily streak
    const lastCompleted = localStorage.getItem('lastQuestDate');
    const today2 = new Date().toDateString();
    
    if (lastCompleted !== today2) {
        dailyStreak++;
    }
    localStorage.setItem('lastQuestDate', today2);
    
    // Save to localStorage
    localStorage.setItem('playerXP', playerXP);
    localStorage.setItem('completedQuests', JSON.stringify(completedQuests));
    localStorage.setItem('dailyStreak', dailyStreak);
    
    updateXPDisplay();
    
    // Show celebration
    alert(`🎉 Quest Complete! You earned ${reward} XP!`);
}

function createPersonalQuest() {
    const name = document.getElementById('questName').value.trim();
    const description = document.getElementById('questDescription').value.trim();
    const xp = parseInt(document.getElementById('questXP').value) || 25;
    
    if (!name || !description) {
        alert('Please fill in all fields!');
        return;
    }
    
    const quest = {
        id: Date.now(),
        name,
        description,
        xp,
        completed: false
    };
    
    personalQuests.push(quest);
    localStorage.setItem('personalQuests', JSON.stringify(personalQuests));
    
    // Clear form
    document.getElementById('questName').value = '';
    document.getElementById('questDescription').value = '';
    document.getElementById('questXP').value = '25';
    
    loadPersonalQuests();
    alert('🎯 Personal quest created!');
}

function completePersonalQuest(questId) {
    const quest = personalQuests.find(q => q.id === questId);
    if (quest) {
        quest.completed = true;
        playerXP += quest.xp;
        localStorage.setItem('personalQuests', JSON.stringify(personalQuests));
        localStorage.setItem('playerXP', playerXP);
        updateXPDisplay();
        loadPersonalQuests();
        alert(`✅ Quest Complete! You earned ${quest.xp} XP!`);
    }
}

function deletePersonalQuest(questId) {
    if (confirm('Delete this quest?')) {
        personalQuests = personalQuests.filter(q => q.id !== questId);
        localStorage.setItem('personalQuests', JSON.stringify(personalQuests));
        loadPersonalQuests();
    }
}

function loadPersonalQuests() {
    const list = document.getElementById('personal-quest-list');
    
    if (personalQuests.length === 0) {
        list.innerHTML = '<p class="empty-state">No personal quests yet. Create one to get started!</p>';
        return;
    }
    
    list.innerHTML = personalQuests.map(quest => `
        <div class="personal-quest-item">
            <h4>${quest.name} ${quest.completed ? '✅' : '⏳'}</h4>
            <p>${quest.description}</p>
            <p style="color: var(--accent-color); font-weight: 600;">Reward: ${quest.xp} XP</p>
            <div class="personal-quest-buttons">
                ${!quest.completed ? `<button class="complete-personal-btn" onclick="completePersonalQuest(${quest.id})">Complete</button>` : '<button class="complete-personal-btn" style="opacity: 0.6;" disabled>Completed</button>'}
                <button class="delete-personal-btn" onclick="deletePersonalQuest(${quest.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

function updateXPDisplay() {
    const currentLevel = Math.floor(playerXP / XP_PER_LEVEL) + 1;
    const xpInLevel = playerXP % XP_PER_LEVEL;
    const progressPercent = (xpInLevel / XP_PER_LEVEL) * 100;
    
    document.getElementById('totalXP').textContent = playerXP;
    document.getElementById('playerLevel').textContent = currentLevel;
    document.getElementById('streak').textContent = dailyStreak + '🔥';
    document.getElementById('levelProgress').style.width = progressPercent + '%';
    document.getElementById('levelText').textContent = `${xpInLevel} / ${XP_PER_LEVEL} XP`;
}

// Initialize quest system on load
if (document.getElementById('daily-quests')) {
    initQuestSystem();
}

// ============ DIGITAL GARDEN SYSTEM ============

let garden = localStorage.getItem('garden') ? JSON.parse(localStorage.getItem('garden')) : [];
let gardenStats = localStorage.getItem('gardenStats') ? JSON.parse(localStorage.getItem('gardenStats')) : {
    health: 100,
    water: 100,
    sunlight: 100
};

const plantData = {
    sunflower: { emoji: '🌻', growth: [0.5, 0.8, 1], name: 'Sunflower', water: 1, sun: 1, growth_speed: 'fast' },
    rose: { emoji: '🌹', growth: [0.4, 0.7, 1], name: 'Rose', water: 0.8, sun: 0.8, growth_speed: 'medium' },
    tulip: { emoji: '🌷', growth: [0.3, 0.6, 1], name: 'Tulip', water: 0.7, sun: 0.9, growth_speed: 'medium' },
    cactus: { emoji: '🌵', growth: [0.6, 0.85, 1], name: 'Cactus', water: 0.3, sun: 1, growth_speed: 'slow' },
    tree: { emoji: '🌳', growth: [0.4, 0.7, 1], name: 'Tree', water: 0.8, sun: 1, growth_speed: 'slow' },
    clover: { emoji: '🍀', growth: [0.5, 0.75, 1], name: 'Clover', water: 0.7, sun: 0.7, growth_speed: 'fast' }
};

function initGarden() {
    renderGarden();
    updateGardenStats();
    scheduleGardenDecay();
}

function plantSeed(type) {
    if (garden.length >= 12) {
        showGardenMessage('🪴 Your garden is full! Remove some plants first.');
        return;
    }
    
    const plant = {
        id: Date.now(),
        type: type,
        health: 50,
        water: 60,
        sunlight: 70,
        growth_stage: 0,
        planted_time: Date.now(),
        happy_clicks: 0
    };
    
    garden.push(plant);
    saveGarden();
    renderGarden();
    updateGardenStats();
    showGardenMessage(`🌱 You planted a ${plantData[type].name}! Take care of it.`);
}

function renderGarden() {
    const grid = document.getElementById('gardenGrid');
    
    if (garden.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #B0B0C0; padding: 2rem;">Click a plant type to start your garden! 🌱</p>';
        document.getElementById('plantCount').textContent = '0';
        return;
    }
    
    grid.innerHTML = garden.map(plant => {
        const info = plantData[plant.type];
        const health_percent = Math.max(0, plant.health);
        const growth_stage = Math.min(2, Math.floor((Date.now() - plant.planted_time) / 30000)); // 30 sec per stage
        const emoji_size = info.growth[Math.min(growth_stage, 2)];
        
        return `
            <div class="plant-pot">
                <div class="plant-emoji" style="transform: scale(${emoji_size})">${info.emoji}</div>
                <div class="plant-name">${info.name}</div>
                <div class="plant-health ${health_percent < 30 ? 'low' : ''}">
                    <div class="plant-health-bar" style="width: ${health_percent}%"></div>
                </div>
            </div>
        `;
    }).join('');
    
    document.getElementById('plantCount').textContent = garden.length;
    
    // Add click handlers
    document.querySelectorAll('.plant-pot').forEach((pot, index) => {
        pot.onclick = () => clickPlant(index);
    });
}

function clickPlant(index) {
    const plant = garden[index];
    plant.health = Math.min(100, plant.health + 5);
    plant.happy_clicks++;
    
    // Animate
    const pots = document.querySelectorAll('.plant-pot');
    pots[index].querySelector('.plant-emoji').classList.add('happy');
    setTimeout(() => {
        pots[index].querySelector('.plant-emoji').classList.remove('happy');
    }, 600);
    
    const messages = [
        '😊 Your plant feels loved!',
        '💚 Keep it up!',
        '✨ Beautiful care!',
        '🥰 Your plant is thriving!',
        '🌟 Amazing gardener!'
    ];
    
    showGardenMessage(messages[Math.floor(Math.random() * messages.length)]);
    saveGarden();
    updateGardenStats();
}

function waterGarden() {
    if (garden.length === 0) {
        showGardenMessage('🌱 Plant something first!');
        return;
    }
    
    garden.forEach(plant => {
        const info = plantData[plant.type];
        plant.water = Math.min(100, plant.water + (20 * info.water));
        plant.health = Math.min(100, plant.health + 3);
    });
    
    gardenStats.water = Math.min(100, gardenStats.water + 15);
    saveGarden();
    updateGardenStats();
    renderGarden();
    showGardenMessage('💧 Your plants are drinking happily!');
}

function sunnifyGarden() {
    if (garden.length === 0) {
        showGardenMessage('🌱 Plant something first!');
        return;
    }
    
    garden.forEach(plant => {
        const info = plantData[plant.type];
        plant.sunlight = Math.min(100, plant.sunlight + (20 * info.sun));
        plant.health = Math.min(100, plant.health + 3);
    });
    
    gardenStats.sunlight = Math.min(100, gardenStats.sunlight + 15);
    saveGarden();
    updateGardenStats();
    renderGarden();
    showGardenMessage('☀️ Your plants are soaking up the sun!');
}

function clearGarden() {
    if (garden.length === 0) {
        showGardenMessage('🌱 Your garden is already empty!');
        return;
    }
    
    if (confirm(`Remove all ${garden.length} plants?`)) {
        garden = [];
        saveGarden();
        updateGardenStats();
        renderGarden();
        showGardenMessage('🧹 Garden cleared!');
    }
}

function randomGarden() {
    if (garden.length >= 12) {
        showGardenMessage('🪴 Your garden is full!');
        return;
    }
    
    const types = Object.keys(plantData);
    const randomType = types[Math.floor(Math.random() * types.length)];
    plantSeed(randomType);
}

function updateGardenStats() {
    gardenStats.water = Math.max(0, gardenStats.water - 0.5);
    gardenStats.sunlight = Math.max(0, gardenStats.sunlight - 0.3);
    
    if (garden.length > 0) {
        gardenStats.health = Math.round((garden.reduce((sum, p) => sum + p.health, 0) / garden.length));
    }
    
    document.getElementById('gardenHealth').textContent = Math.round(gardenStats.health);
    document.getElementById('gardenWater').textContent = Math.round(gardenStats.water);
    document.getElementById('gardenSunlight').textContent = Math.round(gardenStats.sunlight);
    
    saveGarden();
}

function showGardenMessage(msg) {
    const msgContainer = document.getElementById('gardenMessages');
    msgContainer.innerHTML = `<p class="garden-msg">${msg}</p>`;
}

function saveGarden() {
    localStorage.setItem('garden', JSON.stringify(garden));
    localStorage.setItem('gardenStats', JSON.stringify(gardenStats));
}

function scheduleGardenDecay() {
    setInterval(() => {
        garden.forEach(plant => {
            plant.water = Math.max(0, plant.water - Math.random() * 2);
            plant.sunlight = Math.max(0, plant.sunlight - Math.random() * 1);
            
            // Health decreases if needs aren't met
            if (plant.water < 30 || plant.sunlight < 30) {
                plant.health = Math.max(0, plant.health - 1);
            }
        });
        
        // Remove dead plants
        garden = garden.filter(p => p.health > 0);
        
        saveGarden();
        updateGardenStats();
        renderGarden();
    }, 5000); // Every 5 seconds update
}

// Initialize garden on load
if (document.getElementById('gardenGrid')) {
    initGarden();
}

// ============ KNOWLEDGE HUB SYSTEM ============

const facts = [
    "🧠 Introverts process sensory information more thoroughly, which makes them great observers and deep thinkers.",
    "😊 Spending time alone isn't lonely—it's productive. Solitude allows creativity and self-reflection to flourish.",
    "💪 Research shows that introverts often make better leaders because they listen more and speak less.",
    "🎯 The brain of an introverted person activates the prefrontal cortex—linked to planning and decision-making.",
    "🌟 Famous introverts include Bill Gates, Rosa Parks, J.K. Rowling, and Steve Wozniak.",
    "💭 Introversion is not shyness. You can be shy and extroverted, or confident and introverted.",
    "📚 Studies show that introverts have more active minds—they use their brain's reward centers less when faced with external stimuli.",
    "✨ Small talk doesn't come naturally to introverts because they prefer meaningful conversations.",
    "🧘 Mindfulness meditation is proven to reduce anxiety and improve mental health by 31% in regular practitioners.",
    "💚 Self-compassion increases resilience and reduces depression and anxiety significantly.",
    "🌙 Getting 7-9 hours of sleep improves mood, memory, and immune function dramatically.",
    "🎨 Creative activities like drawing, writing, or music can reduce anxiety and stress by 40%.",
    "🚶 A 20-minute walk in nature reduces cortisol levels and anxiety by up to 25%.",
    "💬 Journaling for just 15 minutes daily can significantly improve mental health and clarity.",
    "🧠 Deep breathing activates the parasympathetic nervous system, calming your mind instantly.",
    "🏃 Exercise releases endorphins, which are natural mood elevators 10x more effective than some medications.",
    "🌊 The sound of ocean waves triggers relaxation and reduces blood pressure within minutes.",
    "🍃 Plants in your room improve air quality and reduce stress by 37%.",
    "💤 Your brain actually needs downtime to consolidate memories and process emotions—rest isn't lazy, it's essential.",
    "🎭 Social anxiety affects about 7% of the population, but it's highly treatable with proper support.",
    "🌈 Positive self-talk rewires your brain and can change your mood in as little as 30 seconds.",
    "📱 Taking a digital detox for even 1 hour reduces anxiety and improves focus significantly.",
    "🎵 Listening to music you enjoy releases dopamine, the 'happiness' neurotransmitter.",
    "🕯️ Candles with calming scents like lavender reduce anxiety by up to 30%.",
    "💎 Your personality type shouldn't limit you—introverts can be just as charismatic and influential as extroverts.",
    "🌍 30% of the population is introverted, making it a normal and valid way of being.",
    "🎯 Setting boundaries is healthy, not selfish—it protects your mental health and energy.",
    "📖 Reading fiction improves empathy, reduces stress, and enhances emotional intelligence.",
    "🧩 Puzzle-solving activities engage the same brain regions as meditation and reduce stress.",
    "✍️ Writing down your worries actually helps your brain process and release them.",
    "🌺 Spending time with plants or in gardens reduces stress hormones by 20%.",
    "🎪 It takes an average of 66 days to form a new habit—be patient with yourself.",
    "💪 Saying 'no' to things that drain you creates space for things that energize you.",
    "🌙 Your productivity naturally fluctuates—honor your natural rhythms instead of forcing schedules.",
    "🧬 Mental health challenges are not personal failures—they're human experiences to be addressed with compassion.",
    "💻 Social media comparison increases anxiety—limiting it improves mental health by 50-60%.",
    "🎨 Coloring has been proven to calm the nervous system as much as meditation.",
    "🌊 Cold water exposure (even 30 seconds) activates your parasympathetic nervous system.",
    "🎧 White noise or nature sounds help your brain relax and fall asleep faster.",
    "🏡 Creating a personal sanctuary at home significantly improves mental health.",
    "💝 Acts of kindness boost your own happiness and mental well-being as much as receiving kindness.",
    "🧘 Just 5 minutes of deep breathing can lower your heart rate and reduce anxiety.",
    "📊 People who track their progress feel 20% more motivated and achieve goals faster.",
    "🌟 Your worth is not determined by productivity or how social you are.",
    "🎯 Setting one clear goal is more effective than setting multiple vague goals.",
    "💬 Talking to trusted friends about your feelings reduces emotional burden by up to 40%.",
    "🌱 Small consistent actions create bigger changes than occasional big efforts.",
    "🧠 Your brain's neuroplasticity means you can rewire negative thought patterns at any age.",
    "✨ Taking breaks actually improves productivity—rest is when your brain consolidates information.",
    "🌙 Nighttime is when your body heals and grows—sleep is not a luxury, it's a necessity.",
    "💚 You deserve rest without guilt, peace without permission, and joy without achievement."
];

let currentFactIndex = 0;

function showRandomFact() {
    currentFactIndex = Math.floor(Math.random() * facts.length);
    displayFact();
}

function displayFact() {
    const modal = document.getElementById('factModal');
    const content = document.getElementById('factContent');
    const counter = document.getElementById('factCounter');
    
    content.textContent = facts[currentFactIndex];
    counter.textContent = `${currentFactIndex + 1}/${facts.length}`;
    
    modal.classList.add('active');
    
    // Close modal when clicking outside
    modal.onclick = (e) => {
        if (e.target === modal) {
            closeFactModal();
        }
    };
}

function showNextFact() {
    currentFactIndex = (currentFactIndex + 1) % facts.length;
    displayFact();
}

function showPreviousFact() {
    currentFactIndex = (currentFactIndex - 1 + facts.length) % facts.length;
    displayFact();
}

function closeFactModal() {
    const modal = document.getElementById('factModal');
    modal.classList.remove('active');
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeFactModal();
    }
});

// ============ PEER CONNECT SYSTEM ============
let connectPosts = JSON.parse(localStorage.getItem('connectPosts')) || [];

function renderConnectPosts() {
    const list = document.getElementById('connectList');
    if (!list) return;
    if (connectPosts.length === 0) {
        list.innerHTML = '<p class="no-posts">No posts yet. Share something kind!</p>';
        return;
    }

    list.innerHTML = connectPosts.map(post => {
        const time = new Date(post.time).toLocaleString();
        return `
            <div class="post-card" id="post-${post.id}">
                <div class="post-meta">
                    <span>${post.nick || 'Anonymous'}</span>
                    <span>${time}</span>
                </div>
                <div class="post-text">${escapeHtml(post.text)}</div>
                <div class="post-actions">
                    <button onclick="likePost(${post.id})">❤️ ${post.likes || 0}</button>
                    <button onclick="deletePost(${post.id})">🗑️ Delete</button>
                </div>
            </div>
        `;
    }).join('');
}

function postConnectMessage(e) {
    e.preventDefault();
    const input = document.getElementById('connectInput');
    const nick = document.getElementById('connectNick');
    const msgEl = document.getElementById('connectMsg');
    const text = input.value.trim();
    if (!text) {
        showConnectMessage('Write something before posting.');
        return;
    }

    const post = {
        id: Date.now(),
        nick: nick.value ? nick.value.trim().slice(0,20) : 'Anonymous',
        text: text.slice(0,300),
        time: new Date().toISOString(),
        likes: 0
    };

    connectPosts.unshift(post);
    saveConnectPosts();
    renderConnectPosts();
    input.value = '';
    nick.value = '';
    showConnectMessage('Posted!');
}

function saveConnectPosts() {
    localStorage.setItem('connectPosts', JSON.stringify(connectPosts));
}

function likePost(id) {
    const p = connectPosts.find(x => x.id === id);
    if (p) { p.likes = (p.likes || 0) + 1; saveConnectPosts(); renderConnectPosts(); }
}

function deletePost(id) {
    if (!confirm('Delete this post?')) return;
    connectPosts = connectPosts.filter(x => x.id !== id);
    saveConnectPosts();
    renderConnectPosts();
}

function clearConnectForm() {
    const input = document.getElementById('connectInput');
    const nick = document.getElementById('connectNick');
    if (input) input.value = '';
    if (nick) nick.value = '';
}

function showConnectMessage(msg) {
    const el = document.getElementById('connectMsg');
    if (!el) return;
    el.textContent = msg;
    el.style.opacity = '1';
    setTimeout(() => { el.style.opacity = '0'; }, 1800);
}

function escapeHtml(str) {
    return str.replace(/[&<>"']/g, function (m) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"})[m]; });
}

// Initialize connect posts on load
if (document.getElementById('connectList')) {
    connectPosts = JSON.parse(localStorage.getItem('connectPosts')) || [];
    renderConnectPosts();
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Alt + H: Jump to Home
    if (e.altKey && e.key === 'h') {
        scrollToSection('home');
    }
    // Alt + F: Jump to Features
    if (e.altKey && e.key === 'f') {
        scrollToSection('features');
    }
    // Alt + C: Jump to Contact
    if (e.altKey && e.key === 'c') {
        scrollToSection('contact');
    }
});

// Performance optimization: Lazy load images if added in future
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// Add scroll-to-top button functionality
window.addEventListener('scroll', () => {
    const scrollButton = document.getElementById('scrollTop');
    if (scrollButton) {
        if (window.scrollY > 300) {
            scrollButton.style.display = 'block';
        } else {
            scrollButton.style.display = 'none';
        }
    }
});

// Analytics placeholder (for future implementation)
function trackEvent(eventName, data) {
    console.log(`Event: ${eventName}`, data);
    // Send to analytics service
}

// ============ CHATBOT FUNCTIONS ============

// Chatbot responses database
const chatbotResponses = {
    anxiety: [
        "It's okay to feel anxious. Take a deep breath with me. You're safe. 🌬️",
        "Anxiety is just your mind trying to protect you. Let's take things one step at a time. 💪",
        "What you're feeling is valid. Would you like some coping techniques?",
        "You've gotten through difficult moments before. You can do this too. 🌈"
    ],
    sad: [
        "I can hear that you're going through something tough. I'm here for you. 💙",
        "It's okay to feel sad sometimes. Let these feelings flow. They won't last forever.",
        "What you're experiencing matters. Thank you for trusting me with your feelings.",
        "Remember, sadness is temporary. This will pass. You're stronger than you think. 💪"
    ],
    lonely: [
        "Sometimes loneliness finds us, but you're never truly alone. I'm here. 🫂",
        "Being alone doesn't have to mean being lonely. You have yourself, and that's enough.",
        "Your feelings of loneliness are valid. Let's talk about what would help.",
        "Connection doesn't always mean being around others. Sometimes it's about self-connection. 💜"
    ],
    stressed: [
        "Stress is overwhelming, I know. Let's break things down into smaller pieces. 📝",
        "You're carrying a lot right now. It's okay to put some things down temporarily.",
        "Deep breaths. You don't have to deal with everything at once.",
        "What's one small thing you could do today to ease your stress?"
    ],
    happy: [
        "That makes me so happy to hear! You deserve all this joy! 🥰",
        "Your happiness is contagious! Keep spreading that light!",
        "I'm so glad you're feeling good! Celebrate this moment! 🎉",
        "This is wonderful! Hold onto this feeling. 💛"
    ],
    tired: [
        "Rest is not laziness; it's self-care. Listen to your body. 😴",
        "It's okay to feel tired. You deserve a break. Take care of yourself.",
        "Your exhaustion is telling you something important. Be kind to yourself.",
        "Maybe now is the time to slow down and just be. 🌙"
    ],
    grateful: [
        "Gratitude is beautiful. It reminds us of what truly matters. 🙏",
        "I love that you're appreciating the good things! Keep that energy going!",
        "Your gratitude shows your beautiful soul. Thank you for sharing that.",
        "Appreciate life's small moments. That's where the magic lives. ✨"
    ],
    alone: [
        "Alone time is precious. It's how we recharge and reconnect with ourselves.",
        "Introversion is a superpower. Enjoy your solitude! 🧘",
        "Being alone gives you space to think, create, and just be. Cherish it.",
        "Your company is enough for you. That's beautiful. 🌙"
    ],
    struggling: [
        "You're struggling, and that takes courage to admit. I'm proud of you. 💪",
        "Struggles don't define you; how you face them does.",
        "This difficult season is temporary. You will get through this.",
        "What's one small step you could take today?"
    ],
    default: [
        "That sounds important to you. Tell me more.",
        "I hear you. How does that make you feel?",
        "Thank you for sharing. What do you think you need right now?",
        "I'm listening. You matter. 💜",
        "That's interesting. What brought this up?"
    ]
};

// Emotion keywords mapping
const emotionKeywords = {
    anxiety: ['anxious', 'anxiety', 'panic', 'worried', 'nervous', 'scared', 'fear', 'afraid'],
    sad: ['sad', 'sad', 'depressed', 'down', 'unhappy', 'blue', 'grief', 'heartbroken', 'disappointed'],
    lonely: ['lonely', 'alone', 'isolated', 'isolated', 'disconnected'],
    stressed: ['stressed', 'stressed', 'overwhelmed', 'pressure', 'tense', 'stressed out'],
    happy: ['happy', 'happy', 'great', 'awesome', 'wonderful', 'amazing', 'fantastic', 'love it'],
    tired: ['tired', 'exhausted', 'exhausted', 'drained', 'fatigue', 'worn out'],
    grateful: ['grateful', 'thankful', 'appreciate', 'blessed', 'grateful'],
    alone: ['introvert', 'solitude', 'quiet', 'silence', 'alone time', 'myself'],
    struggling: ['struggling', 'struggling', 'difficult', 'hard time', 'tough']
};

function getEmotionFromText(text) {
    const lowerText = text.toLowerCase();
    
    for (const [emotion, keywords] of Object.entries(emotionKeywords)) {
        for (const keyword of keywords) {
            if (lowerText.includes(keyword)) {
                return emotion;
            }
        }
    }
    
    return 'default';
}

function getChatbotResponse(userMessage) {
    const emotion = getEmotionFromText(userMessage);
    const responses = chatbotResponses[emotion];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

function sendChatMessage() {
    const chatInput = document.getElementById('chatInput');
    const userMessage = chatInput.value.trim();
    
    if (userMessage === '') return;
    
    // Add user message to chat
    addChatMessage(userMessage, 'user');
    chatInput.value = '';
    
    // Simulate bot typing and respond
    setTimeout(() => {
        const botResponse = getChatbotResponse(userMessage);
        addChatMessage(botResponse, 'bot');
    }, 500 + Math.random() * 500);
}

function addChatMessage(message, sender) {
    const chatBox = document.getElementById('chatBox');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}-message`;
    
    const p = document.createElement('p');
    p.textContent = message;
    
    messageDiv.appendChild(p);
    chatBox.appendChild(messageDiv);
    
    // Scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight;
}

function handleChatKeypress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function clearChat() {
    const chatBox = document.getElementById('chatBox');
    chatBox.innerHTML = `
        <div class="chat-message bot-message">
            <p>👋 Hi there! I'm here as your friend. How are you feeling today? Feel free to share anything on your mind.</p>
        </div>
    `;
    document.getElementById('chatInput').value = '';
}

// ============ DIGITAL ART STUDIO ============

// Art canvas setup
let artCanvas = null;
let artCtx = null;
let isDrawing = false;
let currentTool = 'pen';
let drawingHistory = [];

function initArtStudio() {
    artCanvas = document.getElementById('artCanvas');
    artCtx = artCanvas.getContext('2d');
    
    // Set canvas background to white
    artCtx.fillStyle = '#FFFFFF';
    artCtx.fillRect(0, 0, artCanvas.width, artCanvas.height);
    
    // Save initial state
    saveToHistory();
    
    // Event listeners
    artCanvas.addEventListener('mousedown', startDrawing);
    artCanvas.addEventListener('mousemove', draw);
    artCanvas.addEventListener('mouseup', stopDrawing);
    artCanvas.addEventListener('mouseout', stopDrawing);
    
    // Touch support for mobile
    artCanvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        startDrawing(e.touches[0]);
    });
    artCanvas.addEventListener('touchmove', (e) => {
        e.preventDefault();
        draw(e.touches[0]);
    });
    artCanvas.addEventListener('touchend', stopDrawing);
    
    // Brush size display
    document.getElementById('brushSize').addEventListener('input', (e) => {
        document.getElementById('sizeDisplay').textContent = e.target.value + 'px';
    });
    
    // Load gallery
    loadArtGallery();
}

function startDrawing(e) {
    isDrawing = true;
    const rect = artCanvas.getBoundingClientRect();
    const x = (e.clientX || e.pageX) - rect.left;
    const y = (e.clientY || e.pageY) - rect.top;
    
    const color = document.getElementById('colorPicker').value;
    const size = document.getElementById('brushSize').value;
    
    artCtx.beginPath();
    artCtx.moveTo(x, y);
    artCtx.strokeStyle = currentTool === 'eraser' ? '#FFFFFF' : color;
    artCtx.lineWidth = size;
    artCtx.lineCap = 'round';
    artCtx.lineJoin = 'round';
}

function draw(e) {
    if (!isDrawing) return;
    
    const rect = artCanvas.getBoundingClientRect();
    const x = (e.clientX || e.pageX) - rect.left;
    const y = (e.clientY || e.pageY) - rect.top;
    
    if (currentTool === 'eraser') {
        artCtx.clearRect(x - document.getElementById('brushSize').value / 2, 
                        y - document.getElementById('brushSize').value / 2,
                        document.getElementById('brushSize').value,
                        document.getElementById('brushSize').value);
    } else {
        artCtx.lineTo(x, y);
        artCtx.stroke();
    }
}

function stopDrawing() {
    if (isDrawing) {
        artCtx.closePath();
        isDrawing = false;
        saveToHistory();
    }
}

function selectTool(tool) {
    currentTool = tool;
    
    // Update active button
    document.querySelectorAll('.tool-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-tool="${tool}"]`).classList.add('active');
    
    // Change cursor
    artCanvas.style.cursor = tool === 'eraser' ? 'cell' : 'crosshair';
}

function saveToHistory() {
    drawingHistory.push(artCanvas.toDataURL());
    // Limit history to last 20 states to save memory
    if (drawingHistory.length > 20) {
        drawingHistory.shift();
    }
}

function undoDrawing() {
    if (drawingHistory.length > 1) {
        drawingHistory.pop();
        const previousState = drawingHistory[drawingHistory.length - 1];
        const img = new Image();
        img.src = previousState;
        img.onload = () => {
            artCtx.clearRect(0, 0, artCanvas.width, artCanvas.height);
            artCtx.drawImage(img, 0, 0);
        };
    }
}

function clearCanvas() {
    artCtx.fillStyle = '#FFFFFF';
    artCtx.fillRect(0, 0, artCanvas.width, artCanvas.height);
    drawingHistory = [];
    saveToHistory();
}

function drawPattern(pattern) {
    artCtx.fillStyle = '#FFFFFF';
    artCtx.fillRect(0, 0, artCanvas.width, artCanvas.height);
    
    artCtx.strokeStyle = document.getElementById('colorPicker').value;
    artCtx.lineWidth = 2;
    
    if (pattern === 'grid') {
        const spacing = 30;
        for (let x = 0; x < artCanvas.width; x += spacing) {
            artCtx.beginPath();
            artCtx.moveTo(x, 0);
            artCtx.lineTo(x, artCanvas.height);
            artCtx.stroke();
        }
        for (let y = 0; y < artCanvas.height; y += spacing) {
            artCtx.beginPath();
            artCtx.moveTo(0, y);
            artCtx.lineTo(artCanvas.width, y);
            artCtx.stroke();
        }
    } else if (pattern === 'circles') {
        const spacing = 40;
        artCtx.fillStyle = 'rgba(255, 107, 157, 0.1)';
        artCtx.strokeStyle = document.getElementById('colorPicker').value;
        for (let x = 0; x < artCanvas.width; x += spacing) {
            for (let y = 0; y < artCanvas.height; y += spacing) {
                artCtx.beginPath();
                artCtx.arc(x, y, 15, 0, Math.PI * 2);
                artCtx.fill();
                artCtx.stroke();
            }
        }
    } else if (pattern === 'mandala') {
        drawMandala(artCanvas.width / 2, artCanvas.height / 2, 100);
    }
    
    saveToHistory();
}

function drawMandala(centerX, centerY, maxRadius) {
    artCtx.strokeStyle = document.getElementById('colorPicker').value;
    artCtx.lineWidth = 2;
    
    const layers = 6;
    for (let layer = 0; layer < layers; layer++) {
        const radius = (maxRadius / layers) * (layer + 1);
        const points = 12 + layer * 2;
        
        for (let i = 0; i < points; i++) {
            const angle = (i / points) * Math.PI * 2;
            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;
            
            if (i === 0) {
                artCtx.beginPath();
                artCtx.moveTo(x, y);
            } else {
                artCtx.lineTo(x, y);
            }
        }
        artCtx.closePath();
        artCtx.stroke();
        
        // Draw rays from center
        artCtx.beginPath();
        for (let i = 0; i < points; i++) {
            const angle = (i / points) * Math.PI * 2;
            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;
            artCtx.moveTo(centerX, centerY);
            artCtx.lineTo(x, y);
        }
        artCtx.stroke();
    }
}

function saveArt() {
    const artworkData = {
        image: artCanvas.toDataURL(),
        timestamp: new Date().toLocaleString()
    };
    
    let artworks = JSON.parse(localStorage.getItem('artworks')) || [];
    artworks.push(artworkData);
    localStorage.setItem('artworks', JSON.stringify(artworks));
    
    loadArtGallery();
    
    // Show confirmation
    const originalText = event.target.textContent;
    event.target.textContent = '✅ Saved!';
    setTimeout(() => {
        event.target.textContent = originalText;
    }, 1500);
}

function loadArtGallery() {
    const gallery = document.getElementById('galleryGrid');
    const artworks = JSON.parse(localStorage.getItem('artworks')) || [];
    
    if (artworks.length === 0) {
        gallery.innerHTML = '<p class="gallery-hint">Your saved artworks will appear here</p>';
        return;
    }
    
    gallery.innerHTML = '';
    artworks.forEach((artwork, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <img src="${artwork.image}" alt="Artwork ${index + 1}">
            <button class="gallery-item-delete" onclick="deleteArtwork(${index})">✕</button>
        `;
        gallery.appendChild(item);
    });
}

function deleteArtwork(index) {
    let artworks = JSON.parse(localStorage.getItem('artworks')) || [];
    artworks.splice(index, 1);
    localStorage.setItem('artworks', JSON.stringify(artworks));
    loadArtGallery();
}

// Initialize art studio on page load
window.addEventListener('load', () => {
    if (document.getElementById('artCanvas')) {
        initArtStudio();
    }
});

// Service Worker Registration (for PWA features)
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(err => {
        console.log('Service Worker registration failed:', err);
    });
}
