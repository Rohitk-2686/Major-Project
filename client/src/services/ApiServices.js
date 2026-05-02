import {apikey} from './apikey';
import {apikeyPH} from './apikey';

export const getCurrentStocks = () => {

    // If the API key is missing/invalid the API returns 401 or a non-array payload.
    // The UI expects an array; return [] on any failure to avoid crashing.
    if (!apikey) return Promise.resolve([]);

    // Legacy /api/v3 stock endpoints now return 403 for non-legacy plans.
    // Use the newer stable screener endpoint instead.
    return fetch(
      `https://financialmodelingprep.com/stable/company-screener?exchange=NYSE,NASDAQ&isEtf=false&marketCapMoreThan=1000000&limit=200&apikey=${apikey}`
    )
    .then(async (res) => {
      const body = await res.json().catch(() => null);
      if (!res.ok) return [];
      return Array.isArray(body) ? body : [];
    })
    .catch(() => []);
};

// export const getStockItemDetails = (symbol) => {
//     const url = `https://financialmodelingprep.com/api/v3/profile/${symbol}?apikey=${apikey}`
//     debugger
//     return fetch(url)
//     .then(res => {
//         debugger
//         console.log(res.json())})
//     .then(res => res.json());
// };