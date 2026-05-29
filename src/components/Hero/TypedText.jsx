import { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import { siteMeta } from '../../data/portfolio';
import styles from './TypedText.module.css';

export default function TypedText({ strings = siteMeta.typedStrings }) {
  const textRef = useRef(null);

  useEffect(() => {
    if (!textRef.current) return undefined;

    const typed = new Typed(textRef.current, {
      strings,
      typeSpeed: 50,
      backSpeed: 50,
      backDelay: 1500,
      startDelay: 300,
      loop: true,
      showCursor: true,
      cursorChar: '|',
    });

    return () => typed.destroy();
  }, [strings]);

  return (
    <h2 className={styles.subtitle}>
      <span ref={textRef} className={`auto-text ${styles.autoText}`} />
    </h2>
  );
}
