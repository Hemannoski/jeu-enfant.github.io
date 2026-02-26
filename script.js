
const shapes = ['circle', 'square', 'rectangle', 'triangle'];
const colors = ['yellow', 'blue', 'red', 'green'];
let attempts = 3;
let targetShape = null;

const gameContainer = document.getElementById('game-container');
const attemptsSpan = document.getElementById('attempts');
const currentSoundText = document.getElementById('current-sound');
const targetColorText = document.getElementById('target-color');

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
const colorFrequencies = {
yellow: 523.25,
blue: 392.00,
red: 261.63,
green: 329.63
};
const errorFrequency = 150;
const winFrequency = 880;

function playSound(freq, duration = 0.5) {
const oscillator = audioCtx.createOscillator();
const gainNode = audioCtx.createGain();
oscillator.connect(gainNode);
gainNode.connect(audioCtx.destination);
oscillator.type = 'sine';
oscillator.frequency.value = freq;
gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
oscillator.start();
oscillator.stop(audioCtx.currentTime + duration);
}

function generateShapes() {
return shapes.map(shape => {
const color = colors[Math.floor(Math.random() * colors.length)];
return { type: shape, color, id: Math.random().toString(36).substr(2, 5) };
});
}

function displayShapes(shapeObjects) {
gameContainer.innerHTML = '';
shapeObjects.forEach(obj => {
const div = document.createElement('div');
div.classList.add('shape', obj.type);
div.style.backgroundColor = obj.type !== 'triangle' ? obj.color : 'transparent';
if(obj.type === 'triangle') div.style.borderBottomColor = obj.color;
div.dataset.color = obj.color;
div.dataset.id = obj.id;
gameContainer.appendChild(div);
});
}

function playSoundFromShapes() {
const shapesElements = Array.from(document.querySelectorAll('.shape'));
if(shapesElements.length === 0) return;

targetShape = shapesElements[Math.floor(Math.random() * shapesElements.length)];
const color = targetShape.dataset.color;

// Jouer le son correspondant
playSound(colorFrequencies[color]);

// Afficher clairement la couleur cible en texte
targetColorText.textContent = `CHOISIS : ${color.toUpperCase()}`;
}

let currentShapes = generateShapes();
displayShapes(currentShapes);
playSoundFromShapes();

gameContainer.addEventListener('click', (e) => {
if (!e.target.classList.contains('shape')) return;
if (!targetShape) return;

const clickedColor = e.target.dataset.color;
const correctColor = targetShape.dataset.color;

if (clickedColor === correctColor) {
e.target.classList.add('correct');
setTimeout(() => {
    currentShapes = currentShapes.filter(s => s.id !== e.target.dataset.id);
    displayShapes(currentShapes);
    if (currentShapes.length === 0) {
    playSound(winFrequency, 1);
    alert("Bravo ! Tu as gagné !");
    resetGame();
    } else {
    playSoundFromShapes();
    }
}, 500);
} else {
playSound(errorFrequency, 0.5);
attempts--;
attemptsSpan.textContent = attempts;
currentShapes = generateShapes();
displayShapes(currentShapes);

if (attempts === 0) {
    alert("Tu as perdu ! Le jeu va recommencer.");
    resetGame();
} else {
    playSoundFromShapes();
}
}
});

function resetGame() {
attempts = 3;
attemptsSpan.textContent = attempts;
currentShapes = generateShapes();
displayShapes(currentShapes);
playSoundFromShapes();
}
