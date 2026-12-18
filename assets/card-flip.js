function updateSpot(event) {
  if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;
  const scene = event.target.closest('.flip-scene');
  const back = scene?.querySelector(':scope > .flip-card > .flip-back');
  if (!back) return;

  const { left, top } = scene.getBoundingClientRect();
  back.style.setProperty('--spot-x', `${event.clientX - left}px`);
  back.style.setProperty('--spot-y', `${event.clientY - top}px`);
}

if (typeof document !== 'undefined') {
  document.addEventListener('click', event => {
    const scene = event.target;
    if (scene instanceof Element && scene.matches('.flip-scene')) {
      scene.querySelector(':scope > .flip-card')?.click();
    }
  });
  document.addEventListener('pointermove', updateSpot);
  document.addEventListener('pointerover', updateSpot);
}

export function flipFace(target, { title, cta, inScene = false }) {
  const back = document.createElement('span');
  back.className = 'flip-back';
  back.setAttribute('aria-hidden', 'true');
  const label = document.createElement('span');
  label.className = 'flip-title';
  label.textContent = title;
  const action = document.createElement('span');
  action.className = 'flip-cta';
  const arrow = document.createElement('span');
  arrow.className = 'flip-arrow';
  arrow.textContent = '→';
  action.append(cta + ' ', arrow);
  back.append(label, action);
  target.classList.add('flip-card');
  target.append(back);

  if (inScene) return target;
  const scene = document.createElement('div');
  scene.className = 'flip-scene';
  scene.append(target);
  return scene;
}
