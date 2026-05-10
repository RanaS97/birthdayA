// Reasons database
const reasons = [
    {
        text: "You're such a kind and wonderful person, and I feel lucky to be with you. 💖",
        emoji: "🌟",
        gif: "gif1.gif"
    },
    {
        text: "May your day be filled with love, laughter, and endless joy. 🌸",
        emoji: "💗",
        gif: "gif2.gif"
    },
    {
        text: "Wishing you success, happiness, and everything your heart desires. ✨",
        emoji: "💕",
        gif: "gif1.gif"
    },
    {
        text: "Stay the amazing girl you are always spreading positivity around ( D.R PARNA CHOR DOOO ). Have the happiest year ahead! 🥳",
        emoji: "🌟",
        gif: "gif2.gif"
    }
];

// State management
let currentReasonIndex = 0;
let isTransitioning = false;
let isStoryMode = false;

const reasonsContainer = document.getElementById('reasons-container');
const shuffleButton = document.querySelector('.shuffle-button');
const reasonCounter = document.querySelector('.reason-counter');
const cursor = document.querySelector('.custom-cursor');

function createReasonCard(reason) {
    const card = document.createElement('div');
    card.className = 'reason-card';

    const text = document.createElement('div');
    text.className = 'reason-text';
    text.textContent = `${reason.emoji} ${reason.text}`;

    const gifOverlay = document.createElement('div');
    gifOverlay.className = 'gif-overlay';
    gifOverlay.innerHTML = `<img src="${reason.gif}" alt="Birthday memory">`;

    card.appendChild(text);
    card.appendChild(gifOverlay);

    gsap.from(card, {
        opacity: 0,
        y: 50,
        duration: 0.5,
        ease: "back.out"
    });

    return card;
}

function activateStoryMode() {
    isStoryMode = true;

    gsap.to(shuffleButton, {
        scale: 1.1,
        duration: 0.5,
        ease: "elastic.out",
        onComplete: () => {
            shuffleButton.textContent = "Enter My World 💫";
            shuffleButton.classList.add('story-mode');
            reasonCounter.textContent = "All reasons revealed. Tap again for the final surprise.";
            isTransitioning = false;
        }
    });
}

function goToFinalPage() {
    if (isTransitioning) {
        return;
    }

    isTransitioning = true;

    gsap.to('body', {
        opacity: 0,
        duration: 1,
        onComplete: () => {
            window.location.href = 'last.html';
        }
    });
}

function displayNewReason() {
    if (isTransitioning || isStoryMode || currentReasonIndex >= reasons.length) {
        return;
    }

    isTransitioning = true;

    const card = createReasonCard(reasons[currentReasonIndex]);
    reasonsContainer.appendChild(card);
    reasonCounter.textContent = `Reason ${currentReasonIndex + 1} of ${reasons.length}`;
    currentReasonIndex += 1;

    createFloatingElement();

    if (currentReasonIndex === reasons.length) {
        activateStoryMode();
        return;
    }

    window.setTimeout(() => {
        isTransitioning = false;
    }, 500);
}

function createFloatingElement() {
    const elements = ['🌸', '✨', '💖', '🦋', '⭐'];
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = elements[Math.floor(Math.random() * elements.length)];
    element.style.left = `${Math.random() * window.innerWidth}px`;
    element.style.top = `${Math.random() * window.innerHeight}px`;
    element.style.fontSize = `${Math.random() * 20 + 10}px`;
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        duration: Math.random() * 10 + 10,
        opacity: 0,
        onComplete: () => element.remove()
    });
}

shuffleButton.addEventListener('click', () => {
    if (isTransitioning) {
        return;
    }

    gsap.to(shuffleButton, {
        scale: 0.9,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });

    if (isStoryMode) {
        goToFinalPage();
        return;
    }

    displayNewReason();
});

document.addEventListener('mousemove', (event) => {
    gsap.to(cursor, {
        x: event.clientX - 15,
        y: event.clientY - 15,
        duration: 0.2
    });
});

window.setInterval(createFloatingElement, 2000);
