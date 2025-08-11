import { PokemonCard } from './pokemon-tcg-api';
import {
    getTcgPlayerMarketData,
    getEbayMarketData,
    getCardKingdomMarketData,
    TcgPlayerMarketData,
    EbaySoldData,
    CardKingdomData
} from './market-data';

const GRADING_FEE = 25;

export interface CardAnalysis {
  rawValues: {
    tcgPlayer: TcgPlayerMarketData | null;
    ebay: { averagePrice: number; } | null;
    cardKingdom: { sellPrice: number; } | null;
  };
  currentRawAverageValue: number | null;
  gradedValues: {
    psa9: {
      averagePrice: number;
      profitPotential: number | null;
    } | null;
    psa10: {
      averagePrice: number;
      profitPotential: number | null;
    } | null;
  };
}

export const getCardAnalysis = async (card: PokemonCard): Promise<CardAnalysis> => {
    const [tcgPlayerData, ebayData, cardKingdomData] = await Promise.all([
        getTcgPlayerMarketData(card),
        getEbayMarketData(card.id),
        getCardKingdomMarketData(card.id)
    ]);

    const rawPrices: number[] = [];
    if (tcgPlayerData?.marketPrice) {
        rawPrices.push(tcgPlayerData.marketPrice);
    }
    if (ebayData?.raw.averagePrice) {
        rawPrices.push(ebayData.raw.averagePrice);
    }
    if (cardKingdomData?.sellPrice) {
        rawPrices.push(cardKingdomData.sellPrice);
    }

    const currentRawAverageValue = rawPrices.length > 0
        ? rawPrices.reduce((acc, price) => acc + price, 0) / rawPrices.length
        : null;

    const calculateProfit = (gradedPrice: number) => {
        if (currentRawAverageValue === null) return null;
        return gradedPrice - currentRawAverageValue - GRADING_FEE;
    }

    return {
        rawValues: {
            tcgPlayer: tcgPlayerData,
            ebay: ebayData ? { averagePrice: ebayData.raw.averagePrice } : null,
            cardKingdom: cardKingdomData ? { sellPrice: cardKingdomData.sellPrice } : null,
        },
        currentRawAverageValue,
        gradedValues: {
            psa9: ebayData?.psa9 ? {
                averagePrice: ebayData.psa9.averagePrice,
                profitPotential: calculateProfit(ebayData.psa9.averagePrice),
            } : null,
            psa10: ebayData?.psa10 ? {
                averagePrice: ebayData.psa10.averagePrice,
                profitPotential: calculateProfit(ebayData.psa10.averagePrice),
            } : null,
        }
    };
};
