(function () {
  const homeEl = document.getElementById('home-score');
  const guestEl = document.getElementById('guest-score');
  const newGameBtn = document.getElementById('new-game');

  let home = 0;
  let guest = 0;

  function render() {
    homeEl.textContent = home;
    guestEl.textContent = guest;
    updateLeader();
  }
  
    function updateLeader() {
    homeEl.classList.remove('leader');
    guestEl.classList.remove('leader');

    if (home > guest) {
      homeEl.classList.add('leader');
    } else if (guest > home) {
      guestEl.classList.add('leader');
    }
    // if tie, no highlight
  }

  function add(team, amount) {
    if (team === 'home') {
      home += amount;
    } else {
      guest += amount;
    }
    render();
  }

  // Delegate clicks for all six buttons
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('button.btn');
    if (!btn || btn.id === 'new-game') return;
    const team = btn.getAttribute('data-team');
    if (!team) return;
    const amount = parseInt(btn.getAttribute('data-amount'), 10);
    add(team, amount);
  });

  // NEW: Start a New Game (reset)
  newGameBtn.addEventListener('click', () => {
    home = 0;
    guest = 0;
    render();
  });

  render();
})();