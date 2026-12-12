// Simulation simplifiée : une attaque fait monter la pression de la cuve.
// Avec la défense active, des valeurs sûres sont appliquées dès le seuil franchi.
(function () {
  const REST = 2690, LIMIT = 2900, BURST = 3114, POINTS = 141;
  const panel = document.getElementById('panel');
  const trace = document.getElementById('trace');
  const value = document.getElementById('value');
  const status = document.getElementById('status');
  const button = document.getElementById('attack');
  const defence = document.getElementById('defence');
  let pressure = REST, history = Array(POINTS).fill(REST), timer = null;

  const y = p => 33 + (BURST - p) * 0.3;
  function draw() {
    trace.setAttribute('points', history.map((p, i) => i * 4 + ',' + y(p).toFixed(1)).join(' '));
    value.textContent = Math.round(pressure).toLocaleString('fr-FR');
  }
  function setState(state, text) {
    panel.dataset.state = state;
    status.textContent = text;
  }
  function stop(label) {
    clearInterval(timer);
    timer = null;
    button.textContent = label;
    button.disabled = false;
  }
  function tick() {
    if (panel.dataset.state === 'attack') {
      pressure += 6;
      if (defence.checked && pressure >= LIMIT) {
        setState('defence', 'Attaque détectée, valeurs sûres appliquées');
      } else if (pressure >= BURST) {
        pressure = BURST;
        setState('burst', 'Rupture de la cuve');
      }
    } else {
      pressure = Math.max(REST, pressure - 5);
    }
    history.push(pressure);
    history.shift();
    draw();
    if (panel.dataset.state === 'burst') stop('Réinitialiser');
    if (panel.dataset.state === 'defence' && pressure === REST) {
      setState('normal', "Procédé stable, l'automate a repris la main");
      stop("Relancer l'attaque");
    }
  }
  button.addEventListener('click', function () {
    if (panel.dataset.state === 'burst') {
      pressure = REST;
      history.fill(REST);
      setState('normal', 'Procédé stable');
      button.textContent = "Lancer l'attaque";
      draw();
      return;
    }
    setState('attack', 'Attaque en cours, la pression monte');
    button.disabled = true;
    timer = setInterval(tick, 50);
  });
  draw();
})();