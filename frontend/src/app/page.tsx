"use client";

import { useState } from "react";
import Image from "next/image";
import { searchCards, PokemonCard } from "@/lib/pokemon-tcg-api";
import { getCardAnalysis, CardAnalysis } from "@/lib/value-calculator";
import { useAuth } from "@/context/AuthContext";
import { useUserData } from "@/context/UserDataContext";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<PokemonCard[]>([]);
  const [analysisData, setAnalysisData] = useState<Record<string, CardAnalysis>>({});
  const [loading, setLoading] = useState(false);
  const [analysisLoading, setAnalysisLoading] = useState<Record<string, boolean>>({});

  const { user } = useAuth();
  const {
    addToCollection,
    removeFromCollection,
    isInCollection,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist
  } = useUserData();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery) return;

    setLoading(true);
    setSearchResults([]);
    setAnalysisData({});
    const results = await searchCards(searchQuery);
    setSearchResults(results);
    setLoading(false);

    if (results.length > 0) {
      setAnalysisLoading(results.reduce((acc, card) => ({ ...acc, [card.id]: true }), {}));
      const analysisPromises = results.map(card => getCardAnalysis(card));
      const analyses = await Promise.all(analysisPromises);

      const newAnalysisData: Record<string, CardAnalysis> = {};
      results.forEach((card, index) => {
        newAnalysisData[card.id] = analyses[index];
      });

      setAnalysisData(newAnalysisData);
      setAnalysisLoading({});
    }
  };

  const formatCurrency = (value: number | null | undefined) => {
    if (value === null || value === undefined) return "N/A";
    return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
  };

  return (
    <>
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold">Search for a Card</h1>
        <p className="text-lg text-gray-600">Find market data and profit potential instantly</p>
      </div>

      <form onSubmit={handleSearch} className="flex justify-center mb-8">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search for a Pokémon card..."
          className="w-full max-w-md p-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-r-md hover:bg-blue-600 disabled:bg-blue-300"
          disabled={loading}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {loading && <div className="text-center">Loading search results...</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {searchResults.map((card) => (
          <div key={card.id} className="border rounded-lg p-4 shadow-lg hover:shadow-xl transition-shadow flex flex-col bg-white">
            <h2 className="text-xl font-semibold mb-2 text-center">{card.name}</h2>
            <div className="relative h-60 mx-auto">
                <Image
                    src={card.images.small}
                    alt={card.name}
                    fill={true}
                    style={{objectFit: "contain"}}
                />
            </div>
            <p className="text-sm text-gray-500 mt-2 text-center">{card.set.name} - {card.number} ({card.rarity})</p>

            {user && (
              <div className="flex justify-center gap-4 mt-4">
                {isInCollection(card.id) ? (
                  <button onClick={() => removeFromCollection(card.id)} className="text-sm bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600">Remove from Collection</button>
                ) : (
                  <button onClick={() => addToCollection(card)} className="text-sm bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600">Add to Collection</button>
                )}
                {isInWatchlist(card.id) ? (
                  <button onClick={() => removeFromWatchlist(card.id)} className="text-sm bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600">Remove from Watchlist</button>
                ) : (
                  <button onClick={() => addToWatchlist(card)} className="text-sm bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600">Add to Watchlist</button>
                )}
              </div>
            )}

            {analysisLoading[card.id] && <div className="text-center mt-4">Loading analysis...</div>}

            {analysisData[card.id] && (
              <div className="mt-4 flex-grow flex flex-col">
                <div className="flex-grow">
                  <h3 className="font-bold text-lg mb-2">Raw Value Analysis</h3>
                  <div className="text-sm space-y-1">
                    <p>TCGPlayer Market: {formatCurrency(analysisData[card.id].rawValues.tcgPlayer?.marketPrice)}</p>
                    <p>eBay Sold Average: {formatCurrency(analysisData[card.id].rawValues.ebay?.averagePrice)}</p>
                    <p>Card Kingdom Sell: {formatCurrency(analysisData[card.id].rawValues.cardKingdom?.sellPrice)}</p>
                  </div>
                  <p className="font-bold mt-2">Avg. Raw Value: {formatCurrency(analysisData[card.id].currentRawAverageValue)}</p>
                </div>

                <div className="mt-4">
                  <h3 className="font-bold text-lg mb-2">Graded Profit Potential (vs. Raw Avg)</h3>
                  <div className="text-sm space-y-1">
                      <p>PSA 9 Profit: <span className={(analysisData[card.id].gradedValues.psa9?.profitPotential ?? 0) > 0 ? 'text-green-600' : 'text-red-600'}>{formatCurrency(analysisData[card.id].gradedValues.psa9?.profitPotential)}</span> (Avg. Price: {formatCurrency(analysisData[card.id].gradedValues.psa9?.averagePrice)})</p>
                      <p>PSA 10 Profit: <span className={(analysisData[card.id].gradedValues.psa10?.profitPotential ?? 0) > 0 ? 'text-green-600' : 'text-red-600'}>{formatCurrency(analysisData[card.id].gradedValues.psa10?.profitPotential)}</span> (Avg. Price: {formatCurrency(analysisData[card.id].gradedValues.psa10?.averagePrice)})</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
