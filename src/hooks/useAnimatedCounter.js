import { useState, useEffect, useRef } from "react";

/**
 * Hook for animated counter effect
 * Triggers when element enters viewport using Intersection Observer
 * 
 * @param {number|string} targetValue - The target value to count to (e.g., 500, "100%", "34+")
 * @param {number} duration - Animation duration in milliseconds (default: 2000)
 * @param {Object} options - Additional options for Intersection Observer
 * @returns {string} - The current animated value
 */
export function useAnimatedCounter(targetValue, duration = 2000, options = {}) {
  const [displayValue, setDisplayValue] = useState("0");
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef(null);

  // Parse the target value to extract number and suffix
  const parseValue = (value) => {
    const str = String(value);
    const match = str.match(/^(\d+)(.*?)$/);
    if (match) {
      return {
        number: parseInt(match[1], 10),
        suffix: match[2],
      };
    }
    return { number: 0, suffix: "" };
  };

  const { number: targetNumber, suffix: targetSuffix } = parseValue(targetValue);

  useEffect(() => {
    if (!elementRef.current || hasStarted) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        ...options,
      }
    );

    observer.observe(elementRef.current);

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [hasStarted, options]);

  // Animate the counter
  useEffect(() => {
    if (!hasStarted) return;

    let animationFrameId;
    let startTime;
    let currentValue = 0;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function (ease-out)
      const easeProgress =
        1 - Math.pow(1 - progress, 3);

      currentValue = Math.floor(targetNumber * easeProgress);
      setDisplayValue(currentValue + targetSuffix);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        // Ensure final value is exactly target
        setDisplayValue(targetNumber + targetSuffix);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [hasStarted, targetNumber, targetSuffix, duration]);

  return { displayValue, elementRef };
}
