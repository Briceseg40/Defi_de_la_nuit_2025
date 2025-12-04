// --- CONFIGURATION DES QUESTIONS ---
const steps = [
    { icon: "fa-school", label: "Départ", type: "start", color: "text-gray-400" },
    { 
        icon: "fa-triangle-exclamation", label: "Menace", type: "step",
        tag: "Obsolescence",
        q: "Windows 10 ne sera bientôt plus mis à jour. Quel est le danger immédiat ?",
        a: [
            { t: "Piratage et virus", ok: true },
            { t: "L'écran devient noir", ok: false, why: "Non, l'ordinateur s'allume, mais il n'est plus protégé contre les attaques." }
        ],
        info: "Exact ! Sans correctifs de sécurité, le réseau de l'école devient une passoire."
    },
    { 
        icon: "fa-money-bill-wave", label: "Coûts", type: "step",
        tag: "Budget",
        q: "Microsoft propose de racheter des PC neufs. Le problème ?",
        a: [
            { t: "C'est une bonne idée", ok: false, why: "Faux ! Ça coûte une fortune et c'est un désastre écologique." },
            { t: "C'est trop cher et polluant", ok: true }
        ],
        info: "Bravo ! Jeter du matériel fonctionnel est un non-sens."
    },
    { 
        icon: "fa-linux", label: "Liberté", type: "step",
        tag: "Solution",
        q: "Quel système d'exploitation LIBRE peut sauver ces PC ?",
        a: [
            { t: "Linux (Mint/Ubuntu)", ok: true },
            { t: "Android 15", ok: false, why: "Android n'est pas adapté aux PC de bureau pédagogiques." }
        ],
        info: "Oui ! Linux est léger, gratuit, sécurisé et prolonge la vie des PC."
    },
    { 
        icon: "fa-server", label: "La Forge", type: "step",
        tag: "Outils",
        q: "Où trouver des logiciels libres pour les profs ?",
        a: [
            { t: "Sur un forum inconnu", ok: false, why: "Dangereux ! Il faut utiliser les outils officiels." },
            { t: "La Forge des Communs", ok: true }
        ],
        info: "La Forge (apps.education.fr) est la référence."
    },
    { 
        icon: "fa-leaf", label: "Écologie", type: "step",
        tag: "N.I.R.D",
        q: "Que signifie le 'D' dans NIRD ?",
        a: [
            { t: "Durable", ok: true },
            { t: "Digital", ok: false, why: "Non. NIRD = Numérique Inclusif, Responsable et DURABLE." }
        ],
        info: "Durable, car on privilégie le réemploi."
    },
    { icon: "fa-flag-checkered", label: "NIRD", type: "end", color: "text-nird" }
];

// --- VARIABLES GLOBALES ---
let currentStep = 0;
const board = document.getElementById('board-container');
const sheet = document.getElementById('question-sheet');
const bar = document.getElementById('progress-bar');

// --- FONCTIONS ---

function startGame() {
    const home = document.getElementById('screen-home');
    const game = document.getElementById('screen-game');
    
    home.style.transform = "scale(1.1)";
    home.style.opacity = "0";
    
    setTimeout(() => {
        home.classList.add('hidden');
        game.classList.remove('hidden');
        game.classList.add('flex');
        
        setTimeout(() => {
            game.style.opacity = "1";
            initBoard();
        }, 100);
    }, 700);
}

function initBoard() {
    board.innerHTML = '<div class="path-line"></div>';
    
    steps.forEach((step, index) => {
        const node = document.createElement('div');
        node.id = `node-${index}`;
        
        let activeClass = index === 0 ? 'bg-nird border-nird scale-110 shadow-[0_0_20px_rgba(46,204,113,0.6)]' : 'bg-gray-800 border-gray-600 opacity-60';
        let iconColor = index === 0 ? 'text-white' : 'text-gray-400';

        node.className = `relative z-10 w-28 h-28 flex flex-col items-center justify-center rounded-2xl glass border-2 transition-all duration-700 transform ${activeClass}`;
        
        node.innerHTML = `
            <i class="fa-solid ${step.icon} text-4xl mb-2 transition-colors duration-500 ${iconColor}"></i>
            <span class="text-xs font-bold uppercase tracking-wider text-gray-300">${step.label}</span>
            ${index === 0 ? createPlayerHTML() : ''}
        `;

        board.appendChild(node);
    });

    updateProgress();
    setTimeout(nextMove, 1200);
}

function createPlayerHTML() {
    return `<div id="player" class="absolute -top-5 -right-5 w-14 h-14 bg-white rounded-full border-4 border-gray-900 flex items-center justify-center text-3xl animate-bounce shadow-xl z-20">🐧</div>`;
}

function nextMove() {
    if (currentStep >= steps.length - 1) {
        showVictory();
        return;
    }

    const targetIndex = currentStep + 1;
    const targetData = steps[targetIndex];

    if (targetData.type === 'end') {
        movePlayerVisual(targetIndex);
    } else {
        askQuestion(targetData);
    }
}

function askQuestion(data) {
    document.getElementById('q-title').innerText = data.label;
    document.getElementById('q-text').innerText = data.q;
    document.getElementById('q-tag').innerText = data.tag || "Question";
    document.getElementById('q-feedback').innerHTML = "";
    
    const answersDiv = document.getElementById('q-answers');
    answersDiv.innerHTML = "";

    data.a.forEach(ans => {
        const btn = document.createElement('button');
        btn.className = "group relative p-6 bg-gray-700 hover:bg-gray-600 rounded-2xl text-left font-bold transition-all border-2 border-transparent hover:border-gray-500 shadow-lg active:scale-95";
        
        btn.innerHTML = `
            <div class="flex items-center justify-between">
                <span class="text-lg">${ans.t}</span>
                <i class="fa-solid fa-chevron-right opacity-0 group-hover:opacity-100 transition-opacity"></i>
            </div>
        `;
        
        btn.onclick = (e) => checkAnswer(ans, data.info, btn, e);
        answersDiv.appendChild(btn);
    });

    sheet.classList.remove('translate-y-[120%]');
}

function checkAnswer(ans, info, btnElement, event) {
    const fb = document.getElementById('q-feedback');
    const sheetContainer = document.querySelector('#question-sheet > div');

    if (ans.ok) {
        // VICTOIRE
        btnElement.classList.remove('bg-gray-700', 'hover:bg-gray-600');
        btnElement.classList.add('bg-nird', 'border-nird', 'text-white');
        
        // Désactiver les autres boutons
        const allBtns = document.querySelectorAll('#q-answers button');
        allBtns.forEach(b => b.disabled = true);

        fb.innerHTML = `<span class="text-nird text-xl"><i class="fa-solid fa-circle-check mr-2"></i> Excellent ! ${info}</span>`;
        
        confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.8, x: event.clientX / window.innerWidth }
        });

        setTimeout(() => {
            sheet.classList.add('translate-y-[120%]');
            movePlayerVisual(currentStep + 1);
        }, 2000);

    } else {
        // ECHEC
        btnElement.classList.add('bg-red-500/20', 'border-red-500', 'text-red-200', 'animate-shake');
        
        fb.innerHTML = `<span class="text-red-400 text-xl"><i class="fa-solid fa-triangle-exclamation mr-2"></i> ${ans.why || "Mauvaise réponse, essaie encore !"}</span>`;
        
        sheetContainer.classList.add('animate-shake');
        setTimeout(() => {
            sheetContainer.classList.remove('animate-shake');
            btnElement.classList.remove('animate-shake');
        }, 500);
    }
}

function movePlayerVisual(newIndex) {
    const oldNode = document.getElementById(`node-${currentStep}`);
    const newNode = document.getElementById(`node-${newIndex}`);
    const player = document.getElementById('player');

    oldNode.classList.remove('scale-110', 'shadow-[0_0_20px_rgba(46,204,113,0.6)]');
    oldNode.classList.add('bg-nird/20', 'border-nird', 'opacity-100');
    oldNode.querySelector('i').classList.add('text-nird');
    
    newNode.appendChild(player);

    newNode.classList.remove('opacity-60', 'border-gray-600', 'bg-gray-800');
    newNode.classList.add('bg-nird', 'border-nird', 'scale-110', 'shadow-[0_0_20px_rgba(46,204,113,0.6)]', 'opacity-100');
    newNode.querySelector('i').classList.remove('text-gray-400');
    newNode.querySelector('i').classList.add('text-white');

    newNode.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'center' });

    currentStep = newIndex;
    updateProgress();

    setTimeout(nextMove, 1500);
}

function updateProgress() {
    const pct = (currentStep / (steps.length - 1)) * 100;
    bar.style.width = `${pct}%`;
}

function showVictory() {
    const player = document.getElementById('player');
    player.innerText = "🏆";
    player.classList.add('animate-spin');
    
    setTimeout(() => {
        document.getElementById('screen-end').classList.remove('hidden');
        launchConfetti();
    }, 800);
}

function launchConfetti() {
    var duration = 5 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    var interval = setInterval(function() {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: Math.random(), y: Math.random() - 0.2 } }));
    }, 250);
}