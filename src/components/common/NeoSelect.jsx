import { useEffect, useId, useRef, useState } from 'react';
import '../../styles/NeoSelect.css';

function NeoSelect({ label, options, value, onChange, ariaLabel }) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const optionRefs = useRef([]);
  const suppressTriggerClickRef = useRef(false);
  const suppressTimerRef = useRef(null);
  const listboxId = useId();
  const triggerId = useId();

  const selectedIndex = Math.max(
    0,
    options.findIndex((opt) => opt.value === value)
  );
  const selectedOption = options[selectedIndex] || options[0];

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  useEffect(() => () => {
    if (suppressTimerRef.current) {
      window.clearTimeout(suppressTimerRef.current);
    }
  }, []);

  useEffect(() => {
    if (!isOpen || highlightedIndex < 0) return;
    optionRefs.current[highlightedIndex]?.scrollIntoView({ block: 'nearest' });
  }, [isOpen, highlightedIndex]);

  const markSuppressTriggerClick = () => {
    suppressTriggerClickRef.current = true;
    if (suppressTimerRef.current) {
      window.clearTimeout(suppressTimerRef.current);
    }
    suppressTimerRef.current = window.setTimeout(() => {
      suppressTriggerClickRef.current = false;
      suppressTimerRef.current = null;
    }, 100);
  };

  const handleToggle = () => {
    if (suppressTriggerClickRef.current) {
      suppressTriggerClickRef.current = false;
      if (suppressTimerRef.current) {
        window.clearTimeout(suppressTimerRef.current);
        suppressTimerRef.current = null;
      }
      return;
    }
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        setHighlightedIndex(selectedIndex);
      }
      return next;
    });
  };

  const handleSelect = (optionValue) => {
    setIsOpen(false);
    if (optionValue !== value) {
      onChange(optionValue);
    }
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (!isOpen) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (event.key === 'Enter' || event.key === ' ') {
          markSuppressTriggerClick();
        }
        setIsOpen(true);
        setHighlightedIndex(selectedIndex);
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % options.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev <= 0 ? options.length - 1 : prev - 1));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setHighlightedIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setHighlightedIndex(options.length - 1);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.stopPropagation();
      markSuppressTriggerClick();
      const target = options[highlightedIndex] || selectedOption;
      if (target) {
        handleSelect(target.value);
      }
    }
  };

  const handleKeyUp = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
    }
  };

  return (
    <div className="neo-select-wrapper" ref={containerRef} onKeyDown={handleKeyDown} onKeyUp={handleKeyUp}>
      {label && (
        <label htmlFor={triggerId} className="neo-select-label">
          {label}
        </label>
      )}

      <div className="neo-select-control">
        <button
          id={triggerId}
          ref={triggerRef}
          type="button"
          className={`neo-select-trigger ${isOpen ? 'is-open' : ''}`}
          onClick={handleToggle}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-label={ariaLabel || label || 'Select option'}
        >
          <span className="neo-select-trigger-text">
            {selectedOption?.icon && <span aria-hidden="true">{selectedOption.icon}</span>}
            <span>{selectedOption?.label}</span>
          </span>
          <span className="neo-select-chevron" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </button>

        {isOpen && (
          <div
            id={listboxId}
            role="listbox"
            className="neo-select-menu"
            aria-label={ariaLabel || label || 'Options'}
          >
            {options.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isHighlighted = idx === highlightedIndex;
              return (
                <button
                  key={opt.value}
                  ref={(el) => {
                    optionRefs.current[idx] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={[
                    'neo-select-option',
                    isSelected ? 'is-selected' : '',
                    isHighlighted ? 'is-highlighted' : ''
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  onClick={() => handleSelect(opt.value)}
                >
                  <span className="neo-select-option-label">
                    {opt.icon && <span aria-hidden="true">{opt.icon}</span>}
                    <span>{opt.label}</span>
                  </span>
                  {isSelected && (
                    <span className="neo-select-check" aria-hidden="true">
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default NeoSelect;
