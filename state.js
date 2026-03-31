const GameState = {
  KEY: 'hannah_progress',

  get progress() {
    return parseInt(localStorage.getItem(this.KEY) || '0', 10);
  },

  setProgress(val) {
    const p = Math.min(100, Math.max(0, parseInt(val, 10)));
    localStorage.setItem(this.KEY, String(p));
    _renderBar(p);
  },

  reset() {
    localStorage.removeItem(this.KEY);
    _renderBar(0);
  }
};

function _renderBar(val) {
  // Update the three line-fill segments between dots
  const lf1 = document.getElementById('lf-1');
  const lf2 = document.getElementById('lf-2');
  const lf3 = document.getElementById('lf-3');

  if (lf1) lf1.style.width = Math.min(100, Math.max(0, (val / 33) * 100)) + '%';
  if (lf2) lf2.style.width = Math.min(100, Math.max(0, ((val - 33) / 33) * 100)) + '%';
  if (lf3) lf3.style.width = Math.min(100, Math.max(0, ((val - 66) / 34) * 100)) + '%';

  // Toggle .reached on nodes that have data-milestone attribute
  document.querySelectorAll('[data-milestone]').forEach(function(el) {
    var threshold = parseInt(el.dataset.milestone, 10);
    el.classList.toggle('reached', val >= threshold);
    // Also update sibling label if present
    var lbl = el.parentElement && el.parentElement.querySelector('.pb-lbl');
    if (lbl) lbl.classList.toggle('reached', val >= threshold);
  });
}

// Navigate with fade-out transition
function goTo(url) {
  document.body.classList.add('page-exit');
  setTimeout(function() { window.location.href = url; }, 380);
}

// Spawn floating pastel orbs in the background
function spawnOrbs() {
  if (document.querySelector('.orb')) return;
  var colors = [
    'rgba(255,181,167,0.22)',
    'rgba(213,184,255,0.2)',
    'rgba(253,226,228,0.28)',
    'rgba(220,185,255,0.18)',
    'rgba(255,215,200,0.2)',
  ];
  for (var i = 0; i < 5; i++) {
    var orb = document.createElement('div');
    orb.className = 'orb';
    var s = 120 + Math.random() * 240;
    orb.style.cssText = [
      'width:' + s + 'px',
      'height:' + s + 'px',
      'background:radial-gradient(circle at 35% 35%, ' + colors[i % colors.length] + ', transparent 65%)',
      'top:' + (Math.random() * 120 - 10) + 'vh',
      'left:' + (Math.random() * 120 - 10) + 'vw',
      'animation-duration:' + (8 + Math.random() * 8) + 's',
      'animation-delay:-' + (Math.random() * 8) + 's',
    ].join(';');
    document.body.insertBefore(orb, document.body.firstChild);
  }
}

// Auto-init on every page
document.addEventListener('DOMContentLoaded', function() {
  _renderBar(GameState.progress);
  spawnOrbs();
});