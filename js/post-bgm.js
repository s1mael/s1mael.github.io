(function () {
  var el = document.querySelector('.post-bgm')
  if (!el) return
  var audio = new Audio(el.dataset.src)
  audio.loop = true
  var btn = document.createElement('button')
  btn.type = 'button'
  btn.className = 'post-bgm-btn'
  btn.setAttribute('aria-label', '背景音乐')
  btn.innerHTML = '<i class="fas fa-music"></i>'
  var tip = document.createElement('span')
  tip.className = 'post-bgm-tip'
  tip.textContent = el.dataset.title || '背景音乐'
  el.appendChild(btn)
  el.appendChild(tip)
  function state (on) { el.classList.toggle('playing', on) }
  btn.addEventListener('click', function () {
    if (audio.paused) { audio.play().then(function () { state(true) }).catch(function () {}) }
    else { audio.pause(); state(false) }
  })
  audio.addEventListener('play', function () { state(true) })
  audio.addEventListener('pause', function () { state(false) })
  audio.play().catch(function () {})
})()