/*
 * Interactive logic for the Valentine proposal page.
 *
 * - The “No” button evades the mouse and displays progressively pleading
 *   messages when clicked.
 * - The “Yes” button triggers a confetti shower and floating hearts when
 *   selected, then disables both buttons to avoid further interaction.
 */

const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const messageEl = document.getElementById('message');

// List of messages to cycle through whenever the "No" button is clicked.
const noMessages = [
  'Are you sure? 😢',
  "Please don't break my heart... 💔", 
  'It would mean the world to me! 🥺',
  'Give love a chance! 💞',
  'I promise endless chocolates and laughter 🍫',
  "You can't run from love! ❤️"
];

let noClickCount = 0;

// When the mouse hovers over or approaches the "No" button,
// move it to a random position within the container so it's hard to click.
function repositionNoButton() {
  const container = document.querySelector('.container');
  const containerRect = container.getBoundingClientRect();
  const btnWidth = noBtn.offsetWidth;
  const btnHeight = noBtn.offsetHeight;

  // Compute new random coordinates within the container bounds.
  const maxX = containerRect.width - btnWidth;
  const maxY = containerRect.height - btnHeight - 80; // leave room for message
  const newX = Math.random() * maxX;
  const newY = Math.random() * maxY;

  noBtn.style.position = 'absolute';
  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
}

// Handle clicking the "No" button: update the message and enlarge the "Yes" button.
function handleNoClick(event) {
  event.preventDefault();
  // Cycle through the predefined messages.
  messageEl.textContent = noMessages[noClickCount % noMessages.length];
  noClickCount += 1;
  // Encourage clicking "Yes" by slightly enlarging the yes button.
  const currentScale = parseFloat(yesBtn.dataset.scale || '1');
  const newScale = currentScale + 0.07;
  yesBtn.dataset.scale = newScale;
  yesBtn.style.transform = `scale(${newScale})`;
}

// Handle clicking the "Yes" button: celebrate with confetti and hearts, and disable further interaction.
function handleYesClick() {
  messageEl.textContent = 'Yay! You just made my day! 💖';
  yesBtn.disabled = true;
  noBtn.disabled = true;
  // Launch confetti using the imported canvas-confetti library.
  confetti({
    particleCount: 200,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#ff6b81', '#ff9a9e', '#fad0c4', '#fbc2eb', '#a18cd1']
  });
  // Start floating hearts animation for a limited time.
  startHeartRain();
}

// Continuously create heart elements that float upwards and fade away.
function startHeartRain() {
  const heartsContainer = document.getElementById('floatingHearts');
  // Generate hearts at regular intervals.
  const intervalId = setInterval(() => {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    // Randomize animation duration to vary the speed of hearts.
    heart.style.animationDuration = 4 + Math.random() * 3 + 's';
    heartsContainer.appendChild(heart);
    // Remove heart after it has floated off screen to avoid DOM bloat.
    setTimeout(() => heart.remove(), 8000);
  }, 400);
  // Stop creating new hearts after 8 seconds.
  setTimeout(() => {
    clearInterval(intervalId);
  }, 8000);
}

// Attach event listeners.
noBtn.addEventListener('mouseover', repositionNoButton);
noBtn.addEventListener('click', handleNoClick);
yesBtn.addEventListener('click', handleYesClick);