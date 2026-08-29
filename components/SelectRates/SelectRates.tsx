import Select from 'react-select';

import styles from './SelectRates.module.css';

export default function SelectRates({}) {
  

  return (
    <div className={styles.box}>
      <p className={styles.text}>Your base currency:&nbsp;</p>
      <Select className={styles.select} classNamePrefix="react-select" isSearchable />
    </div>
  );
}
