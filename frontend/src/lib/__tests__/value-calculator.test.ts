import { getCardAnalysis } from '../value-calculator';
import { getTcgPlayerMarketData, getEbayMarketData, getCardKingdomMarketData } from '../market-data';
import { PokemonCard } from '../pokemon-tcg-api';

jest.mock('../market-data', () => ({
  getTcgPlayerMarketData: jest.fn(),
  getEbayMarketData: jest.fn(),
  getCardKingdomMarketData: jest.fn(),
}));

const mockCharizard: PokemonCard = {
    id: "base1-4",
    name: "Charizard",
    set: { name: "Base", id: "base1", series: "Base", printedTotal: 102, total: 102, releaseDate: "1999/01/09", updatedAt: "", images: { symbol: "", logo: "" } },
    number: "4",
    artist: "Mitsuhiro Arita",
    rarity: "Holo Rare",
    images: { small: "", large: "" },
    tcgplayer: { url: "", updatedAt: "", prices: { holofoil: { low: 350.0, mid: 450.0, high: 1500.0, market: 500, directLow: 379.99 } } }
};

describe('getCardAnalysis', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should calculate all values correctly when all data is available', async () => {
    (getTcgPlayerMarketData as jest.Mock).mockResolvedValue({ marketPrice: 500, lowestListedPrice: 350 });
    (getEbayMarketData as jest.Mock).mockResolvedValue({
      raw: { averagePrice: 450, last90days: 150 },
      psa9: { averagePrice: 3500, last90days: 25 },
      psa10: { averagePrice: 25000, last90days: 10 },
    });
    (getCardKingdomMarketData as jest.Mock).mockResolvedValue({ buyPrice: 300, sellPrice: 550 });

    const analysis = await getCardAnalysis(mockCharizard);

    expect(analysis.currentRawAverageValue).toBeCloseTo((500 + 450 + 550) / 3);
    expect(analysis.gradedValues.psa9?.profitPotential).toBeCloseTo(3500 - ((500 + 450 + 550) / 3) - 25);
    expect(analysis.gradedValues.psa10?.profitPotential).toBeCloseTo(25000 - ((500 + 450 + 550) / 3) - 25);
  });

  it('should handle missing data gracefully', async () => {
    (getTcgPlayerMarketData as jest.Mock).mockResolvedValue({ marketPrice: 500, lowestListedPrice: 350 });
    (getEbayMarketData as jest.Mock).mockResolvedValue(null);
    (getCardKingdomMarketData as jest.Mock).mockResolvedValue({ buyPrice: 300, sellPrice: 550 });

    const analysis = await getCardAnalysis(mockCharizard);

    expect(analysis.currentRawAverageValue).toBeCloseTo((500 + 550) / 2);
    expect(analysis.gradedValues.psa9).toBeNull();
    expect(analysis.gradedValues.psa10).toBeNull();
  });
});
