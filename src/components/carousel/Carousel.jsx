import { useRef, useState, useEffect, useCallback } from 'react';
import styles from './Carousel.module.css';

export default function Carousel({ slides, autoPlayInterval = 0 }) {
  const sliderRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const handleScroll = () => {
    if (!sliderRef.current) return;
    const { scrollLeft, clientWidth } = sliderRef.current;
    const index = Math.round(scrollLeft / clientWidth);
    setActiveIndex(index);
  };

  const scrollToSlide = useCallback((index) => {
    if (!sliderRef.current) return;
    const { clientWidth } = sliderRef.current;
    sliderRef.current.scrollTo({
      left: index * clientWidth,
      behavior: 'smooth',
    });
  }, []);

  const handlePrev = () => {
    const prevIndex = activeIndex === 0 ? slides.length - 1 : activeIndex - 1;
    scrollToSlide(prevIndex);
  };

  const handleNext = useCallback(() => {
    const nextIndex = activeIndex === slides.length - 1 ? 0 : activeIndex + 1;
    scrollToSlide(nextIndex);
  }, [activeIndex, slides.length, scrollToSlide]);

  // Auto-scroll effect
  useEffect(() => {
    // Do not auto-scroll if disabled, paused, or only 1 slide exists
    if (!autoPlayInterval || autoPlayInterval <= 0 || isPaused || slides.length <= 1) {
      return;
    }

    const timer = setInterval(() => {
      handleNext();
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [autoPlayInterval, isPaused, slides.length, handleNext]);

  if (!slides || slides.length === 0) return null;

  return (
    <div
      className={styles.wrapper}
      role="region"
      aria-label="Hero Carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* Scrollable Track */}
      <div
        className={styles.track}
        ref={sliderRef}
        onScroll={handleScroll}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.key || index}
            className={styles.slide}
            aria-hidden={activeIndex !== index}
          >
            {slide}
          </div>
        ))}
      </div>

      {/* Navigation Arrows & Dots */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            className={`${styles.btn} ${styles.prev}`}
            onClick={handlePrev}
            aria-label="Previous slide"
          >
            &#10094;
          </button>
          <button
            type="button"
            className={`${styles.btn} ${styles.next}`}
            onClick={handleNext}
            aria-label="Next slide"
          >
            &#10095;
          </button>

          <div className={styles.dots}>
            {slides.map((_, index) => (
              <button
                type="button"
                tabIndex={-1}
                key={index}
                className={`${styles.dot} ${activeIndex === index ? styles.active : ''}`}
                onClick={() => scrollToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
