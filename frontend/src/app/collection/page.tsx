"use client";

import { useUserData } from "@/context/UserDataContext";
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";
import Link from "next/link";

export default function CollectionPage() {
    const { user } = useAuth();
    const { collection, loading, removeFromCollection } = useUserData();

    if (loading) {
        return <div className="text-center mt-8">Loading collection...</div>;
    }

    if (!user) {
        return (
            <div className="text-center mt-8">
                <p>Please log in to view your collection.</p>
                <Link href="/" className="text-blue-500 hover:underline">Go to Homepage</Link>
            </div>
        );
    }

    return (
        <>
            <header className="text-center mb-8">
                <h1 className="text-4xl font-bold">My Collection</h1>
            </header>
            {collection.length === 0 ? (
                <p className="text-center">Your collection is empty.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {collection.map(card => (
                        <div key={card.id} className="border rounded-lg p-4 shadow-lg bg-white flex flex-col">
                            <h2 className="text-xl font-semibold mb-2">{card.name}</h2>
                             <div className="relative h-60">
                                <Image
                                    src={card.images.small}
                                    alt={card.name}
                                    fill={true}
                                    style={{objectFit: "contain"}}
                                />
                            </div>
                            <p className="text-sm text-gray-500 mt-2">{card.set.name} - {card.number}</p>
                            <button
                                onClick={() => removeFromCollection(card.id)}
                                className="mt-4 text-sm bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 w-full"
                            >
                                Remove from Collection
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
}
