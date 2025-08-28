const rollDiceBtn = document.getElementById('rollDiceBtn');
const resultDiv = document.getElementById('result');
const diceContainer = document.getElementById('diceContainer');

// Dice faces using dot positions
const diceFaces = {
  1: ['center'],
  2: ['top-left', 'bottom-right'],
  3: ['top-left', 'center', 'bottom-right'],
  4: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
  5: ['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'],
  6: ['top-left', 'top-right', 'middle-left', 'middle-right', 'bottom-left', 'bottom-right']
};

rollDiceBtn.addEventListener('click', () => {
  // Roll number
  const roll = Math.floor(Math.random() * 6) + 1;

  // Show result text
  resultDiv.textContent = `You rolled a ${roll}!`;

  // Clear old dice face
  diceContainer.innerHTML = '';

  // Add new dice dots
  diceFaces[roll].forEach(pos => {
    const dot = document.createElement('span');
    dot.classList.add('dot', pos);
    diceContainer.appendChild(dot);
  });
});
