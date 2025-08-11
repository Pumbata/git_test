"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { PokemonCard, getAllCards } from "@/lib/pokemon-tcg-api";
import { CardAnalysis, getCardAnalysis } from "@/lib/value-calculator";
import { useAuth } from "@/context/AuthContext";

interface CardWithAnalysis extends PokemonCard {
    analysis: CardAnalysis;
}

export default function DashboardPage() {
    const { user } = useAuth();
    const [allCards, setAllCards] = useState<CardWithAnalysis[]>([]);
    const [loading, setLoading] = useState(true);
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
    const [nameFilter, setNameFilter] = useState('');
    const [setFilter, setSetFilter] = useState('');

    useEffect(() => {
        const fetchAllCardData = async () => {
            setLoading(true);
            const cards = await getAllCards();
            const analyses = await Promise.all(cards.map(c => getCardAnalysis(c)));

            const cardsWithAnalysis = cards.map((card, index) => ({
                ...card,
                analysis: analyses[index],
            })).filter(c => c.analysis.gradedValues.psa10?.profitPotential !== null && c.analysis.gradedValues.psa10?.profitPotential !== undefined);

            setAllCards(cardsWithAnalysis);
            setLoading(false);
        };

        fetchAllCardData();
    }, []);

    const filteredAndSortedCards = useMemo(() => {
        return allCards
            .filter(card =>
                card.name.toLowerCase().includes(nameFilter.toLowerCase()) &&
                card.set.name.toLowerCase().includes(setFilter.toLowerCase())
            )
            .sort((a, b) => {
                const profitA = a.analysis.gradedValues.psa10!.profitPotential!;
                const profitB = b.analysis.gradedValues.psa10!.profitPotential!;
                return sortOrder === 'desc' ? profitB - profitA : profitA - profitB;
            })
            .slice(0, 25);
    }, [allCards, sortOrder, nameFilter, setFilter]);

    const formatCurrency = (value: number | null | undefined) => {
        if (value === null || value === undefined) return "N/A";
        return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
    };

    if (loading) {
        return <div className="text-center mt-8">Loading dashboard...</div>;
    }

    if (!user) {
        return (
            <div className="text-center mt-8">
                <p>Please log in to view the dashboard.</p>
                <Link href="/" className="text-blue-500 hover:underline">Go to Homepage</Link>
            </div>
        );
    }

    return (
        <>
            <header className="text-center mb-8">
                <h1 className="text-4xl font-bold">Top 25 Profit Potential Cards (PSA 10)</h1>
            </header>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
                <input
                    type="text"
                    placeholder="Filter by name..."
                    value={nameFilter}
                    onChange={e => setNameFilter(e.target.value)}
                    className="p-2 border rounded text-black"
                />
                <input
                    type="text"
                    placeholder="Filter by set..."
                    value={setFilter}
                    onChange={e => setSetFilter(e.target.value)}
                    className="p-2 border rounded text-black"
                />
                <button
                    onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
                    className="p-2 border rounded bg-gray-200 text-black"
                >
                    Sort {sortOrder === 'desc' ? 'Ascending' : 'Descending'}
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full bg-white shadow-md rounded-lg">
                    <thead className="bg-gray-800 text-white">
                        <tr>
                            <th className="py-3 px-6 text-left">#</th>
                            <th className="py-3 px-6 text-left">Card</th>
                            <th className="py-3 px-6 text-left">Set</th>
                            <th className="py-3 px-6 text-center">Avg. Raw Value</th>
                            <th className="py-3 px-6 text-center">PSA 10 Avg. Price</th>
                            <th className="py-3 px-6 text-center">PSA 10 Profit Potential</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-600 text-sm font-light">
                        {filteredAndSortedCards.map((card, index) => (
                            <tr key={card.id} className="border-b border-gray-200 hover:bg-gray-100">
                                <td className="py-3 px-6 text-left whitespace-nowrap font-bold">{index + 1}</td>
                                <td className="py-3 px-6 text-left">{card.name}</td>
                                <td className="py-3 px-6 text-left">{card.set.name}</td>
                                <td className="py-3 px-6 text-center">{formatCurrency(card.analysis.currentRawAverageValue)}</td>
                                <td className="py-3 px-6 text-center">{formatCurrency(card.analysis.gradedValues.psa10?.averagePrice)}</td>
                                <td className={`py-3 px-6 text-center font-bold ${(card.analysis.gradedValues.psa10!.profitPotential! > 0) ? 'text-green-600' : 'text-red-600'}`}>
                                    {formatCurrency(card.analysis.gradedValues.psa10?.profitPotential)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
}
