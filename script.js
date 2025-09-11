// script.js — hover-scroll & drag for every .carousel
const carousels = document.querySelectorAll('.carousel');

carousels.forEach((carousel) => {
  let scrollInterval = null;
  let isDragging = false;
  let dragStartX = 0;

  // ensure the carousel's parent (container) is positioned so absolute zones align
  const container = carousel.parentElement;
  if (getComputedStyle(container).position === 'static') {
    container.style.position = 'relative';
  }

  // helper functions
  function startScrolling(direction) {
    stopScrolling();
    scrollInterval = setInterval(() => {
      // small increments for smooth slow scroll
      carousel.scrollLeft += direction * 16;
    }, 10);
  }

  function stopScrolling() {
    if (scrollInterval) {
      clearInterval(scrollInterval);
      scrollInterval = null;
    }
  }

  // create left/right hover zones attached to this container
  const leftZone = document.createElement('div');
  leftZone.className = 'hover-zone left';
  Object.assign(leftZone.style, {
    position: 'absolute',
    top: '0',
    left: '0',
    height: '100%',
    width: '10%',        // adjust size of hover area here
    zIndex: 999,
    background: 'transparent',
    cursor: 'pointer'
  });
  container.appendChild(leftZone);

  const rightZone = document.createElement('div');
  rightZone.className = 'hover-zone right';
  Object.assign(rightZone.style, {
    position: 'absolute',
    top: '0',
    right: '0',
    height: '100%',
    width: '10%',
    zIndex: 999,
    background: 'transparent',
    cursor: 'pointer'
  });
  container.appendChild(rightZone);

  // hover events for auto scroll
  leftZone.addEventListener('mouseenter', () => startScrolling(-2)); // negative = scroll left
  leftZone.addEventListener('mouseleave', stopScrolling);
  rightZone.addEventListener('mouseenter', () => startScrolling(2)); // positive = scroll right
  rightZone.addEventListener('mouseleave', stopScrolling);

  // pointer (mouse/touch) drag support — basic, snappy
  carousel.addEventListener('pointerdown', (e) => {
    isDragging = true;
    dragStartX = e.clientX;
    carousel.style.scrollBehavior = 'auto'; // immediate while dragging
    // prevent other interactions
    carousel.setPointerCapture && carousel.setPointerCapture(e.pointerId);
  });

  carousel.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = dragStartX - e.clientX;
    carousel.scrollLeft += dx;
    dragStartX = e.clientX; // continue from new point
  });

  function endDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    carousel.style.scrollBehavior = 'smooth'; // snap back to smooth
    try { carousel.releasePointerCapture && carousel.releasePointerCapture(e.pointerId); } catch (_) {}
  }

  carousel.addEventListener('pointerup', endDrag);
  carousel.addEventListener('pointercancel', endDrag);
  // also listen on window to be safe
  window.addEventListener('pointerup', endDrag);

  // prevent default image dragging which can be annoying while swiping
  carousel.addEventListener('dragstart', (ev) => ev.preventDefault());

function checkOverflow() {
    if (carousel.scrollWidth > carousel.clientWidth) {
      container.classList.add('has-overflow');
    } else {
      container.classList.remove('has-overflow');
    }
  }

  checkOverflow();                 // run now
  window.addEventListener('resize', checkOverflow); // run on resize
});

document.querySelectorAll('.carousel-wrapper').forEach(wrapper => {
  const carousel = wrapper.querySelector('.carousel');
  const items = carousel.querySelectorAll('.carousel-item');
  const btnLeft = wrapper.querySelector('.scroll-btn.left');
  const btnRight = wrapper.querySelector('.scroll-btn.right');

  // Only show buttons if there are more than 4 items
  if (items.length > 4) {
    btnLeft.style.display = 'block';
    btnRight.style.display = 'block';
  }

  // Scroll amount = width of one item (or adjust as you like)
  const scrollAmount = items[0]?.offsetWidth || 200;

  btnLeft.addEventListener('click', () => {
    carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  btnRight.addEventListener('click', () => {
    carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });
});
