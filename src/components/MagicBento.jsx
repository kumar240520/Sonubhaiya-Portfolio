import { useRef, useEffect, useCallback, useState } from 'react';
import { gsap } from 'gsap';
import './MagicBento.css';

const DEFAULT_PARTICLE_COUNT = 12;
const DEFAULT_SPOTLIGHT_RADIUS = 300;
const DEFAULT_GLOW_COLOR = '32, 178, 166'; // Tailored to your portfolio teal layout
const MOBILE_BREAKPOINT = 768;

const calculateSpotlightValues = radius => ({
  proximity: radius * 0.5,
  fadeDistance: radius * 0.75
});

const updateCardGlowProperties = (card, mouseX, mouseY, glow, radius) => {
  const rect = card.getBoundingClientRect();
  const relativeX = ((mouseX - rect.left) / rect.width) * 100;
  const relativeY = ((mouseY - rect.top) / rect.height) * 100;

  card.style.setProperty('--glow-x', `${relativeX}%`);
  card.style.setProperty('--glow-y', `${relativeY}%`);
  card.style.setProperty('--glow-intensity', glow.toString());
  card.style.setProperty('--glow-radius', `${radius}px`);
};

// =========================================================
// 1. REUSABLE CARD WRAPPER Component (EXPLICIT NAMED EXPORT)
// =========================================================
export const BentoCard = ({
  children,
  className = '',
  disableAnimations = false,
  style,
  particleCount = DEFAULT_PARTICLE_COUNT,
  glowColor = DEFAULT_GLOW_COLOR,
  enableTilt = true,
  clickEffect = true,
  enableMagnetism = true,
  enableStars = true,
  enableBorderGlow = true,
  onClick
}) => {
  const cardRef = useRef(null);
  const particlesRef = useRef([]);
  const timeoutsRef = useRef([]);
  const isHoveredRef = useRef(false);
  const memoizedParticles = useRef([]);
  const particlesInitialized = useRef(false);
  const mouseMoveFrameRef = useRef(null);
  const latestMouseEventRef = useRef(null);

  const initializeParticles = useCallback(() => {
    if (particlesInitialized.current || !cardRef.current) return;

    const { width, height } = cardRef.current.getBoundingClientRect();
    memoizedParticles.current = Array.from({ length: particleCount }, () => {
      const el = document.createElement('div');
      el.className = 'particle';
      el.style.cssText = `
        position: absolute; width: 4px; height: 4px; border-radius: 50%;
        background: rgba(${glowColor}, 1); box-shadow: 0 0 6px rgba(${glowColor}, 0.6);
        pointer-events: none; z-index: 100; left: ${Math.random() * width}px; top: ${Math.random() * height}px;
      `;
      return el;
    });
    particlesInitialized.current = true;
  }, [particleCount, glowColor]);

  const clearAllParticles = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    particlesRef.current.forEach(particle => {
      gsap.killTweensOf(particle);
      gsap.to(particle, {
        scale: 0,
        opacity: 0,
        duration: 0.22,
        ease: 'power2.in',
        onComplete: () => {
          particle.parentNode?.removeChild(particle);
        }
      });
    });
    particlesRef.current = [];
  }, []);

  const animateParticles = useCallback(() => {
    if (!cardRef.current || !isHoveredRef.current || !enableStars) return;

    if (!particlesInitialized.current) {
      initializeParticles();
    }

    memoizedParticles.current.forEach((particle, index) => {
      const timeoutId = setTimeout(() => {
        if (!isHoveredRef.current || !cardRef.current) return;

        const clone = particle.cloneNode(true);
        cardRef.current.appendChild(clone);
        particlesRef.current.push(clone);

        gsap.fromTo(
          clone,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' }
        );
        gsap.to(clone, {
          x: (Math.random() - 0.5) * 100,
          y: (Math.random() - 0.5) * 100,
          rotation: Math.random() * 360,
          duration: 2 + Math.random() * 2,
          ease: 'none',
          repeat: -1,
          yoyo: true
        });
        gsap.to(clone, {
          opacity: 0.3,
          duration: 1.5,
          ease: 'power2.inOut',
          repeat: -1,
          yoyo: true
        });
      }, index * 100);

      timeoutsRef.current.push(timeoutId);
    });
  }, [initializeParticles, enableStars]);

  useEffect(() => {
    if (disableAnimations || !cardRef.current) return;
    const element = cardRef.current;
    const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    const hasPointerEffects = (enableTilt || enableMagnetism) && !isTouchDevice;
    const hasHoverParticles = enableStars && particleCount > 0 && !isTouchDevice;

    const handleMouseEnter = () => {
      isHoveredRef.current = true;
      if (hasHoverParticles) animateParticles();
      if (enableTilt || enableMagnetism) {
        element.classList.add('magic-bento-card--interactive');
      }
    };

    const handleMouseLeave = () => {
      isHoveredRef.current = false;
      clearAllParticles();
      element.classList.remove('magic-bento-card--interactive');
      element.style.transform = '';
    };

    const updateMouseEffects = () => {
      const e = latestMouseEventRef.current;
      mouseMoveFrameRef.current = null;
      if (!e || !element || !hasPointerEffects) return;

      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const offsetX = (x - (rect.width / 2)) / (rect.width / 2);
      const offsetY = (y - (rect.height / 2)) / (rect.height / 2);
      const rotateX = enableTilt ? offsetY * -5 : 0;
      const rotateY = enableTilt ? offsetX * 5 : 0;
      const translateX = enableMagnetism ? offsetX * 5 : 0;
      const translateY = enableMagnetism ? offsetY * 5 : -4;

      element.style.transform = `perspective(900px) translate3d(${translateX}px, ${translateY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      element.style.setProperty('--glow-x', `${(x / rect.width) * 100}%`);
      element.style.setProperty('--glow-y', `${(y / rect.height) * 100}%`);

    };

    const handleMouseMove = e => {
      latestMouseEventRef.current = e;
      if (mouseMoveFrameRef.current) return;
      mouseMoveFrameRef.current = requestAnimationFrame(updateMouseEffects);
    };

    const handleClick = e => {
      if (onClick) {
        onClick();
        return; // Prioritize modal speed over ripple animation
      }
      if (!clickEffect) return;
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const maxDistance = Math.max(Math.hypot(x, y), Math.hypot(x - rect.width, y), Math.hypot(x, y - rect.height), Math.hypot(x - rect.width, y - rect.height));

      const ripple = document.createElement('span');
      ripple.className = 'magic-ripple';
      ripple.style.setProperty('--ripple-size', `${maxDistance * 2}px`);
      ripple.style.setProperty('--ripple-x', `${x - maxDistance}px`);
      ripple.style.setProperty('--ripple-y', `${y - maxDistance}px`);
      ripple.style.setProperty('--ripple-color', `rgba(${glowColor}, 0.28)`);
      element.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    };

    if (hasHoverParticles || enableTilt || enableMagnetism) {
      element.addEventListener('mouseenter', handleMouseEnter);
      element.addEventListener('mouseleave', handleMouseLeave);
    }
    if (hasPointerEffects) {
      element.addEventListener('mousemove', handleMouseMove);
    }
    if (clickEffect || onClick) {
      element.addEventListener('click', handleClick);
    }

    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('click', handleClick);
      if (mouseMoveFrameRef.current) {
        cancelAnimationFrame(mouseMoveFrameRef.current);
      }
      clearAllParticles();
    };
  }, [animateParticles, clearAllParticles, disableAnimations, enableTilt, enableMagnetism, enableStars, clickEffect, glowColor, particleCount, onClick]);

  const baseClassName = `magic-bento-card magic-bento-card--text-autohide ${enableBorderGlow ? 'magic-bento-card--border-glow' : ''} ${className}`;

  return (
    <div
      ref={cardRef}
      className={`${baseClassName} particle-container cursor-pointer`}
      style={{ ...style, position: 'relative', '--glow-color': glowColor }}
    >
      {children}
    </div>
  );
};

// ============================================================
// 2. GLOBAL PARENT SPOTLIGHT CONTEXT (INTERNAL HELPER COMPONENT)
// ============================================================
const GlobalSpotlight = ({ gridRef, disableAnimations = false, spotlightRadius, glowColor }) => {
  useEffect(() => {
    if (disableAnimations || !gridRef?.current) return;
    const grid = gridRef.current;

    const spotlight = document.createElement('div');
    spotlight.className = 'global-spotlight';
    spotlight.style.cssText = `position: fixed; width: 800px; height: 800px; border-radius: 50%; pointer-events: none; background: radial-gradient(circle, rgba(${glowColor}, 0.15) 0%, rgba(${glowColor}, 0.08) 15%, rgba(${glowColor}, 0.04) 25%, rgba(${glowColor}, 0.02) 40%, rgba(${glowColor}, 0.01) 65%, transparent 70%); z-index: 200; opacity: 0; transform: translate(-50%, -50%); mix-blend-mode: screen; transition: opacity 180ms ease;`;
    document.body.appendChild(spotlight);

    let frameId = null;
    let latestEvent = null;

    const updateSpotlight = () => {
      const e = latestEvent;
      frameId = null;
      if (!gridRef.current || !e) return;

      const cards = gridRef.current.querySelectorAll('.magic-bento-card');

      const { proximity, fadeDistance } = calculateSpotlightValues(spotlightRadius);
      let minDistance = Infinity;

      cards.forEach(card => {
        const cardRect = card.getBoundingClientRect();
        const distance = Math.hypot(e.clientX - (cardRect.left + cardRect.width / 2), e.clientY - (cardRect.top + cardRect.height / 2)) - Math.max(cardRect.width, cardRect.height) / 2;
        const effectiveDistance = Math.max(0, distance);
        minDistance = Math.min(minDistance, effectiveDistance);

        let glowIntensity = effectiveDistance <= proximity ? 1 : effectiveDistance <= fadeDistance ? (fadeDistance - effectiveDistance) / (fadeDistance - proximity) : 0;
        updateCardGlowProperties(card, e.clientX, e.clientY, glowIntensity, spotlightRadius);
      });

      spotlight.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      const targetOpacity = minDistance <= proximity ? 0.8 : minDistance <= fadeDistance ? ((fadeDistance - minDistance) / (fadeDistance - proximity)) * 0.8 : 0;
      spotlight.style.opacity = targetOpacity.toString();
    };

    const handleMouseMove = e => {
      latestEvent = e;
      if (frameId) return;
      frameId = requestAnimationFrame(updateSpotlight);
    };

    const handleMouseLeave = () => {
      const cards = grid.querySelectorAll('.magic-bento-card');
      spotlight.style.opacity = '0';
      cards.forEach(card => card.style.setProperty('--glow-intensity', '0'));
    };

    grid.addEventListener('mousemove', handleMouseMove);
    grid.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      grid.removeEventListener('mousemove', handleMouseMove);
      grid.removeEventListener('mouseleave', handleMouseLeave);
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
      spotlight.parentNode?.removeChild(spotlight);
    };
  }, [gridRef, disableAnimations, spotlightRadius, glowColor]);

  return null;
};

// ========================================================
// 3. REUSABLE GRID WRAPPER Component (EXPLICIT NAMED EXPORT)
// ========================================================
export const BentoGrid = ({
  children,
  className = '',
  enableSpotlight = true,
  spotlightRadius = DEFAULT_SPOTLIGHT_RADIUS,
  glowColor = DEFAULT_GLOW_COLOR,
  disableAnimations = false
}) => {
  const gridRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const shouldDisable = disableAnimations || isMobile;

  return (
    <div className={`card-grid bento-section ${className}`} ref={gridRef}>
      {enableSpotlight && (
        <GlobalSpotlight
          gridRef={gridRef}
          disableAnimations={shouldDisable}
          spotlightRadius={spotlightRadius}
          glowColor={glowColor}
        />
      )}
      {children}
    </div>
  );
};
