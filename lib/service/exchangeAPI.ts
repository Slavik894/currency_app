import axios from 'axios';

const apiKey = process.env.NEXT_PUBLIC_API_LAYER_API_KEY;

const instance = axios.create({
  baseURL: 'https://api.apilayer.com/exchangerates_data/',
  headers: { apikey: apiKey ?? '' },
});
interface Credentials {
  to: string;
  from: string;
  amount: number;
}
export interface ExchangeResponse {
  to: string;
  from: string;
  amount: number;
  rate: number;
  result: number;
}
interface ExchangeData {
  query: Credentials;
  info: { rate: number };
  result: number;
}
export const exchangeCurrency = async (credentials: Credentials): Promise<ExchangeResponse> => {
  const {
    data: { query, info, result },
  } = await instance.get<ExchangeData>('/convert', {
    params: credentials,
  });

  return { ...query, rate: info.rate, result };
};

export type Rate = [string, number];

export const latestRates = async (baseCurrency: string): Promise<Rate[]> => {
  const { data } = await instance.get(`/latest?symbols&base=${baseCurrency}`);

  return Object.entries(data.rates);
};
