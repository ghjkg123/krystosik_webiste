/**
 * Custom interactions script - replaces React hydration for hover/cursor effects
 */

(function() {
  'use strict';

  // Custom cursor element
  let cursor = null;
  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;
  let isHovering = false;

  // Initialize custom cursor (Framer-style)
  function initCursor() {
    // Create cursor element
    cursor = document.createElement('div');
    cursor.id = 'custom-cursor';
    document.body.appendChild(cursor);

    // Add cursor styles - simple circle, no background effects
    const style = document.createElement('style');
    style.textContent = `
      #custom-cursor {
        position: fixed;
        top: 0;
        left: 0;
        width: 20px;
        height: 20px;
        background: transparent;
        border: 1.5px solid #282828;
        border-radius: 50%;
        pointer-events: none;
        z-index: 99999;
        transition: width 0.2s ease, height 0.2s ease, border-color 0.2s ease;
        transform: translate(-50%, -50%);
      }

      #custom-cursor.hover {
        width: 50px;
        height: 50px;
        border-color: rgba(40, 40, 40, 0.5);
      }

      #custom-cursor.clicking {
        transform: translate(-50%, -50%) scale(0.85);
      }

      #custom-cursor.hidden {
        opacity: 0;
      }

      /* Hide default cursor globally */
      *, *::before, *::after {
        cursor: none !important;
      }

      /* Fallback for touch devices */
      @media (hover: none) and (pointer: coarse) {
        #custom-cursor {
          display: none !important;
        }
        *, *::before, *::after {
          cursor: auto !important;
        }
        a, button, [data-k-cursor] {
          cursor: pointer !important;
        }
      }
    `;
    document.head.appendChild(style);

    // Track mouse movement
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    // Animate cursor with smooth lerp
    function animateCursor() {
      const speed = isHovering ? 0.15 : 0.2;
      cursorX += (mouseX - cursorX) * speed;
      cursorY += (mouseY - cursorY) * speed;

      if (cursor) {
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
      }

      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Click effects
    document.addEventListener('mousedown', () => {
      cursor?.classList.add('clicking');
    });

    document.addEventListener('mouseup', () => {
      cursor?.classList.remove('clicking');
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
      cursor?.classList.add('hidden');
    });

    document.addEventListener('mouseenter', () => {
      cursor?.classList.remove('hidden');
    });
  }

  // Add hover effects to interactive elements (only cursor change, no page effects)
  function initHoverEffects() {
    const interactiveElements = document.querySelectorAll('[data-k-cursor], a, button, [role="button"]');

    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        isHovering = true;
        cursor?.classList.add('hover');
      });

      el.addEventListener('mouseleave', () => {
        isHovering = false;
        cursor?.classList.remove('hover');
      });
    });
  }

  // Make navigation sticky
  function initStickyNav() {
    const navContainer = document.querySelector('.k-1daxxzu');

    if (navContainer) {
      const style = document.createElement('style');
      style.textContent = `
        .k-1daxxzu {
          position: fixed !important;
          top: 0 !important;
          left: 0 !important;
          right: 0 !important;
          z-index: 1000 !important;
        }
      `;
      document.head.appendChild(style);
    }
  }

  // Initialize videos to autoplay
  function initVideoAutoplay() {
    const videos = document.querySelectorAll('video');

    videos.forEach(video => {
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.autoplay = true;
      video.preload = 'auto';

      video.play().catch(e => console.log('Video autoplay failed:', e));
    });
  }

  // Add hover effects to navigation items
  function initNavEffects() {
    const navItems = document.querySelectorAll('.k-o33yl6, .k-1vg28ex, .k-1xuw9r9, .k-1ojauty');

    navItems.forEach(item => {
      item.style.transition = 'opacity 0.2s ease';

      item.addEventListener('mouseenter', () => {
        item.style.opacity = '0.6';
      });

      item.addEventListener('mouseleave', () => {
        item.style.opacity = '1';
      });
    });
  }

  // Add hover effects to project cards/images
  function initProjectEffects() {
    const projectContainers = document.querySelectorAll('[data-k-cursor="kcu7pu"], [data-k-cursor="pu1piy"], [data-k-cursor="1y4y6qb"]');

    projectContainers.forEach(container => {
      const img = container.querySelector('img');
      const video = container.querySelector('video');
      const media = img || video;

      if (media) {
        container.style.overflow = 'hidden';
        media.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';

        container.addEventListener('mouseenter', () => {
          media.style.transform = 'scale(1.05)';
        });

        container.addEventListener('mouseleave', () => {
          media.style.transform = 'scale(1)';
        });
      }
    });
  }

  // Smooth scroll for anchor links
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"], a[href^="./#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        const targetId = href.replace('./', '').replace('#', '');
        const target = document.getElementById(targetId) || document.querySelector(`[id="${targetId}"]`);

        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  // Initialize everything when DOM is ready
  function init() {
    initCursor();
    initHoverEffects();
    initStickyNav();
    initVideoAutoplay();
    initNavEffects();
    initProjectEffects();
    initSmoothScroll();

    console.log('Custom interactions initialized');
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
