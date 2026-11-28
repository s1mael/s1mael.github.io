(function () {
  function build() {
    var header = document.getElementById('page-header');
    if (!header || header.classList.contains('post-bg')) return;
    if (header.querySelector('.wave-layer')) return;
    var back = document.createElement('div');
    back.className = 'wave-layer wave-back';
    var mid = document.createElement('div');
    mid.className = 'wave-layer wave-mid';
    header.appendChild(back);
    header.appendChild(mid);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();