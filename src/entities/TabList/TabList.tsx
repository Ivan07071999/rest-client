import { useState } from 'react';
import styles from './TabList.module.css';

const TabList = () => {
  const buttons = ['Headers', 'Body', 'CodeSnippet'];
  const [activeButton, setActiveButton] = useState<string | null>();

  return (
    <div className={styles['tab-list-container']}>
      {buttons.map((button, index) => (
        <button
          key={index}
          onClick={() => setActiveButton(button)}
          className={`${styles['button']} ${
            activeButton === button ? styles.active : ''
          }`}
        >
          {button}
        </button>
      ))}
    </div>
  );
};

export default TabList;
