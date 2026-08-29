'use client';

import { Wave } from 'react-animated-text';

import Container from '@/components/Container/Container';
import Section from '@/components/Section/Section';
import Heading from '@/components/Heading/Heading';

import css from './RatesPage.module.css';
import { useEffect } from 'react';
import { latestRates } from '@/lib/service/exchangeAPI';
import { useCurrencyStore } from '@/lib/stores/currencyStore';
import RatesList from '@/components/RatesList/RatesList';

export default function RatesPage() {
  const isError = false;
  const baseCurrency = useCurrencyStore((state) => state.baseCurrency);
  const rates = useCurrencyStore((state) => state.rates);
  const setRates = useCurrencyStore((state) => state.setRates);

  useEffect(() => {
    const getRates = async () => {
      try {
        const res = await latestRates(baseCurrency);
        setRates(res);
      } catch (err) {
        console.log(err);
      }
    };
    getRates();
  }, [baseCurrency, setRates]);
  const filteredRates = rates
    .filter(([key]) => key !== baseCurrency)
    .map(([key, value]) => ({ key, value: (1 / value).toFixed(2) }));
  return (
    <main className={css.main}>
      <Section>
        <Container>
          {filteredRates.length > 0 && <RatesList rates={filteredRates} />}
          <Heading
          
            info
            bottom
            title={
              <Wave
                text={`$ $ $ Current exchange rate for 1 ${'UAH'} $ $ $`}
                effect="fadeOut"
                effectChange={4.0}
              />
            }
          />

          {isError && (
            <Heading error title="Something went wrong...😐 We cannot show current rates!" />
          )}
        </Container>
      </Section>
    </main>
  );
}
