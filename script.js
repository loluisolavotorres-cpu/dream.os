const windows = document.querySelectorAll('.window');

windows.forEach((windowEl) => {
  const titlebar = windowEl.querySelector('.titlebar');
  let isDragging = false;
  let dragOffset = { x: 0, y: 0 };

  titlebar.addEventListener('mousedown', (event) => {
    isDragging = true;
    dragOffset.x = event.clientX - windowEl.offsetLeft;
    dragOffset.y = event.clientY - windowEl.offsetTop;
    windowEl.style.zIndex = 10;
  });

  document.addEventListener('mousemove', (event) => {
    if (!isDragging) return;
    windowEl.style.left = `${event.clientX - dragOffset.x}px`;
    windowEl.style.top = `${event.clientY - dragOffset.y}px`;
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
    windowEl.style.zIndex = 1;
  });

  windowEl.addEventListener('click', () => {
    windows.forEach((win) => win.classList.remove('active'));
    windowEl.classList.add('active');
  });

  const closeButton = windowEl.querySelector('.control.close');
  const minimizeButton = windowEl.querySelector('.control.minimize');
  const maximizeButton = windowEl.querySelector('.control.maximize');

  closeButton.addEventListener('click', (event) => {
    event.stopPropagation();
    windowEl.style.display = 'none';
  });

  minimizeButton.addEventListener('click', (event) => {
    event.stopPropagation();
    windowEl.classList.toggle('minimized');
  });

  maximizeButton.addEventListener('click', (event) => {
    event.stopPropagation();
    windowEl.classList.toggle('maximized');
  });
});
