import type { PokemonCard } from './pokemon-tcg-api';

export interface TcgPlayerMarketData {
    marketPrice: number;
    lowestListedPrice: number;
}

export interface EbaySoldData {
  raw: {
    averagePrice: number;
    last90days: number; // number of sales
  };
  psa9: {
    averagePrice: number;
    last90days: number;
  };
  psa10: {
    averagePrice: number;
    last90days: number;
  };
}

export interface CardKingdomData {
  buyPrice: number;
  sellPrice: number;
}

const mockEbayData: Record<string, EbaySoldData> = {
  "base1-4": { // Charizard
    raw: {
      averagePrice: 450,
      last90days: 150,
    },
    psa9: {
      averagePrice: 3500,
      last90days: 25,
    },
    psa10: {
      averagePrice: 25000,
      last90days: 10,
    },
  },
  "base1-58": { // Pikachu
    raw: {
      averagePrice: 5,
      last90days: 500,
    },
    psa9: {
      averagePrice: 50,
      last90days: 100,
    },
    psa10: {
      averagePrice: 200,
      last90days: 40,
    },
  },
  "base1-2": { // Blastoise
    raw: { averagePrice: 150, last90days: 80 },
    psa9: { averagePrice: 800, last90days: 20 },
    psa10: { averagePrice: 4000, last90days: 8 },
  },
  "base1-15": { // Venusaur
    raw: { averagePrice: 100, last90days: 100 },
    psa9: { averagePrice: 600, last90days: 30 },
    psa10: { averagePrice: 3000, last90days: 12 },
  },
  "jungle1-10": { // Scyther
    raw: { averagePrice: 25, last90days: 200 },
    psa9: { averagePrice: 150, last90days: 50 },
    psa10: { averagePrice: 500, last90days: 20 },
  },
  "neo1-9": { // Lugia
    raw: { averagePrice: 220, last90days: 60 },
    psa9: { averagePrice: 1200, last90days: 15 },
    psa10: { averagePrice: 6000, last90days: 5 },
  },
};

const mockCardKingdomData: Record<string, CardKingdomData> = {
    "base1-4": { // Charizard
        buyPrice: 300,
        sellPrice: 550,
    },
    "base1-58": { // Pikachu
        buyPrice: 1,
        sellPrice: 4,
    },
    "base1-2": { buyPrice: 80, sellPrice: 160 },
    "base1-15": { buyPrice: 70, sellPrice: 140 },
    "jungle1-10": { buyPrice: 15, sellPrice: 35 },
    "neo1-9": { buyPrice: 180, sellPrice: 280 },
};

export const getTcgPlayerMarketData = async (card: PokemonCard): Promise<TcgPlayerMarketData | null> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const prices = card.tcgplayer?.prices;
            if (!prices) {
                resolve(null);
                return;
            }

            const priceData = prices.holofoil || prices.reverseHolofoil || prices.normal;
            if (!priceData) {
                resolve(null);
                return;
            }

            resolve({
                marketPrice: priceData.market,
                lowestListedPrice: priceData.low,
            });
        }, 200); // Simulate network delay
    });
};

export const getEbayMarketData = async (cardId: string): Promise<EbaySoldData | null> => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(mockEbayData[cardId] || null);
        }, 300); // Simulate network delay
    });
};

export const getCardKingdomMarketData = async (cardId: string): Promise<CardKingdomData | null> => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(mockCardKingdomData[cardId] || null);
        }, 400); // Simulate network delay
    });
};
