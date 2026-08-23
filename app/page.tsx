'use client';

import Section from '@/components/Section/Section';
import Container from '@/components/Container/Container';
import Heading from '@/components/Heading/Heading';

import css from './page.module.css';
import ExchangeForm from '@/components/ExchangeForm/ExchangeForm';
import ExchangeInfo from '@/components/ExchangeInfo/ExchangeInfo';
import { useCurrencyStore } from '@/lib/stores/currencyStore';

export default function Home() {
  const exchangeInfo = useCurrencyStore((state) => state.exchangeInfo);
  const isError = false;

  return (
    <main className={css.main}>
      <Section>
        <Container>
          {/* <Heading info title="What currencies do you want to exchange?🙂" />

          {isError && (
            <Heading
              error
              title="Something went wrong...😐 Check the data validity and try again!"
            />
          )} */}
          <ExchangeForm />
          {exchangeInfo && <ExchangeInfo {...exchangeInfo} />}
        </Container>
      </Section>
    </main>
  );
}
