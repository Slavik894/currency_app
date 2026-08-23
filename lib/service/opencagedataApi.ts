import axios from 'axios';

// results[0].annotations.currency.iso_code

interface Result{
  annotations: {
    currency:{
      iso_code: string
    }
  }
}

interface OpenCageDataResponse{
  results: Result[]
}

interface UserCoordinates{
  latitude: number;
  longitude: number;
}

export const getUserInfo = async ({ latitude, longitude }: UserCoordinates): Promise<OpenCageDataResponse> => {
  const apiKey = process.env.NEXT_PUBLIC_OPENCAGE_API_KEY;
  const urlPosition = `https://api.opencagedata.com/geocode/v1/json?q=${latitude}+${longitude}`;

  const { data } = await axios.get<OpenCageDataResponse>(urlPosition, {
    params: {
      key: apiKey,
      language: 'en',
    },
  });

  return data;
};
