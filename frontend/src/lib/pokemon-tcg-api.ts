export interface PokemonCard {
  id: string;
  name: string;
  set: {
    id: string;
    name: string;
    series: string;
    printedTotal: number;
    total: number;
    releaseDate: string;
    updatedAt: string;
    images: {
      symbol: string;
      logo: string;
    };
  };
  number: string;
  artist: string;
  rarity: string;
  flavorText?: string;
  images: {
    small: string;
    large: string;
  };
  tcgplayer?: {
    url:string;
    updatedAt: string;
    prices: {
      normal?: {
        low: number;
        mid: number;
        high: number;
        market: number;
        directLow: number;
      };
      holofoil?: {
        low: number;
        mid: number;
        high: number;
        market: number;
        directLow: number;
      };
      reverseHolofoil?: {
        low: number;
        mid: number;
        high: number;
        market: number;
        directLow: number;
      };
    };
  };
}

const mockCards: PokemonCard[] = [
  {
    id: "base1-4",
    name: "Charizard",
    set: {
      id: "base1",
      name: "Base",
      series: "Base",
      printedTotal: 102,
      total: 102,
      releaseDate: "1999/01/09",
      updatedAt: "2020/08/14 09:35:00",
      images: {
        symbol: "https://images.pokemontcg.io/base1/symbol.png",
        logo: "https://images.pokemontcg.io/base1/logo.png",
      },
    },
    number: "4",
    artist: "Mitsuhiro Arita",
    rarity: "Holo Rare",
    flavorText: "Spits fire that is hot enough to melt boulders. Known to cause forest fires unintentionally.",
    images: {
      small: "https://images.pokemontcg.io/base1/4.png",
      large: "https://images.pokemontcg.io/base1/4_hires.png",
    },
    tcgplayer: {
      url: "https://prices.pokemontcg.io/tcgplayer/base1-4",
      updatedAt: "2020/08/14 09:35:00",
      prices: {
        holofoil: {
            low: 350.0,
            mid: 450.0,
            high: 1500.0,
            market: 499.99,
            directLow: 379.99
        }
      }
    }
  },
  {
    id: "base1-58",
    name: "Pikachu",
    set: {
      id: "base1",
      name: "Base",
      series: "Base",
      printedTotal: 102,
      total: 102,
      releaseDate: "1999/01/09",
      updatedAt: "2020/08/14 09:35:00",
      images: {
        symbol: "https://images.pokemontcg.io/base1/symbol.png",
        logo: "https://images.pokemontcg.io/base1/logo.png",
      },
    },
    number: "58",
    artist: "Mitsuhiro Arita",
    rarity: "Common",
    flavorText: "When several of these POKéMON gather, their electricity could build and cause lightning storms.",
    images: {
      small: "https://images.pokemontcg.io/base1/58.png",
      large: "https://images.pokemontcg.io/base1/58_hires.png",
    },
     tcgplayer: {
      url: "https://prices.pokemontcg.io/tcgplayer/base1-58",
      updatedAt: "2020/08/14 09:35:00",
      prices: {
        normal: {
            low: 1.0,
            mid: 2.5,
            high: 10.0,
            market: 2.25,
            directLow: 1.50
        }
      }
    }
  },
  {
    id: "base1-2",
    name: "Blastoise",
    set: {
      id: "base1",
      name: "Base",
      series: "Base",
      printedTotal: 102,
      total: 102,
      releaseDate: "1999/01/09",
      updatedAt: "2020/08/14 09:35:00",
      images: {
        symbol: "https://images.pokemontcg.io/base1/symbol.png",
        logo: "https://images.pokemontcg.io/base1/logo.png",
      },
    },
    number: "2",
    artist: "Ken Sugimori",
    rarity: "Holo Rare",
    images: {
      small: "https://images.pokemontcg.io/base1/2.png",
      large: "https://images.pokemontcg.io/base1/2_hires.png",
    },
    tcgplayer: {
      url: "https://prices.pokemontcg.io/tcgplayer/base1-2",
      updatedAt: "2020/08/14 09:35:00",
      prices: {
        holofoil: { low: 100.0, mid: 150.0, high: 500.0, market: 180.0, directLow: 120.0 }
      }
    }
  },
  {
    id: "base1-15",
    name: "Venusaur",
    set: {
      id: "base1",
      name: "Base",
      series: "Base",
      printedTotal: 102,
      total: 102,
      releaseDate: "1999/01/09",
      updatedAt: "2020/08/14 09:35:00",
      images: {
        symbol: "https://images.pokemontcg.io/base1/symbol.png",
        logo: "https://images.pokemontcg.io/base1/logo.png",
      },
    },
    number: "15",
    artist: "Mitsuhiro Arita",
    rarity: "Holo Rare",
    images: {
      small: "https://images.pokemontcg.io/base1/15.png",
      large: "https://images.pokemontcg.io/base1/15_hires.png",
    },
    tcgplayer: {
      url: "https://prices.pokemontcg.io/tcgplayer/base1-15",
      updatedAt: "2020/08/14 09:35:00",
      prices: {
        holofoil: { low: 80.0, mid: 120.0, high: 400.0, market: 130.0, directLow: 90.0 }
      }
    }
  },
  {
    id: "jungle1-10",
    name: "Scyther",
    set: {
        id: "jungle1",
        name: "Jungle",
        series: "Base",
        printedTotal: 64,
        total: 64,
        releaseDate: "1999/06/16",
        updatedAt: "2020/08/14 09:35:00",
        images: {
            symbol: "https://images.pokemontcg.io/ju/symbol.png",
            logo: "https://images.pokemontcg.io/ju/logo.png",
        },
    },
    number: "10",
    artist: "Kagemaru Himeno",
    rarity: "Holo Rare",
    images: {
      small: "https://images.pokemontcg.io/ju/10.png",
      large: "https://images.pokemontcg.io/ju/10_hires.png",
    },
    tcgplayer: {
      url: "https://prices.pokemontcg.io/tcgplayer/jungle1-10",
      updatedAt: "2020/08/14 09:35:00",
      prices: {
        holofoil: { low: 20.0, mid: 30.0, high: 100.0, market: 28.0, directLow: 22.0 }
      }
    }
  },
  {
    id: "neo1-9",
    name: "Lugia",
    set: {
        id: "neo1",
        name: "Neo Genesis",
        series: "Neo",
        printedTotal: 111,
        total: 111,
        releaseDate: "2000/12/16",
        updatedAt: "2020/08/14 09:35:00",
        images: {
            symbol: "https://images.pokemontcg.io/neo1/symbol.png",
            logo: "https://images.pokemontcg.io/neo1/logo.png",
        },
    },
    number: "9",
    artist: "Hironobu Yoshida",
    rarity: "Holo Rare",
    images: {
      small: "https://images.pokemontcg.io/neo1/9.png",
      large: "https://images.pokemontcg.io/neo1/9_hires.png",
    },
    tcgplayer: {
      url: "https://prices.pokemontcg.io/tcgplayer/neo1-9",
      updatedAt: "2020/08/14 09:35:00",
      prices: {
        holofoil: { low: 200.0, mid: 300.0, high: 1000.0, market: 250.0, directLow: 220.0 }
      }
    }
  }
];

export const getAllCards = async (): Promise<PokemonCard[]> => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(mockCards);
        }, 100);
    });
};

export const searchCards = async (query: string): Promise<PokemonCard[]> => {
  console.log("Searching for:", query);
  if (!query) {
    return getAllCards();
  }
  const lowerCaseQuery = query.toLowerCase();
  const results = mockCards.filter(card =>
    card.name.toLowerCase().includes(lowerCaseQuery) ||
    card.set.name.toLowerCase().includes(lowerCaseQuery) ||
    card.number.toLowerCase().includes(lowerCaseQuery)
  );

  return new Promise(resolve => {
    setTimeout(() => {
      resolve(results);
    }, 500); // Simulate network delay
  });
};
