'use client';

import { RiExchangeDollarFill } from 'react-icons/ri';

import styles from './ExchangeForm.module.css';
import { exchangeCurrency } from '@/lib/service/exchangeAPI';
import { useCurrencyStore } from '@/lib/stores/currencyStore';

export default function ExchangeForm() {
  const setExchangeInfo = useCurrencyStore(state => state.setExchangeInfo)
  const handleFormSumbit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const currency = form.elements.namedItem('currency') as HTMLInputElement;
    const currencyValue = currency.value.trim();
    if (currencyValue === '') {
      return;
    }
    const [amount, from, , to] = currencyValue.split(' ');
    try {
      const res = await exchangeCurrency({amount: Number(amount),from,to});
      setExchangeInfo(res)
    } catch (error) {
      console.log('Something went wrong.', 'error code:', error);
    }
  };
  return (
    <form className={styles.form} onSubmit={handleFormSumbit}>
      <button className={styles.button} type="submit">
        <RiExchangeDollarFill className={styles.icon} />
      </button>

      <input
        type="text"
        pattern="^\d+(\.\d{1,2})?\s[a-zA-Z]{3}\sin\s[a-zA-Z]{3}$"
        placeholder="15 USD in UAH"
        title="Request format 15 USD in UAH"
        className={styles.input}
        name="currency"
        required
      />
    </form>
  );
}
