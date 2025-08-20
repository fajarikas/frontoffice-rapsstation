interface Category {
  id: number;
  name: string;
}

interface Service {
  id: number;
  name: string;
  img: string;
  link: string;
  category: Category;
}

const dataGame: Service[] = [
  {
    id: 1,
    name: "Top Up Mobile Legends",
    img: "/images/CARD GAMES/mobile-legends.png",
    link: "/top-up/mobile-legends",
    category: {
      id: 1,
      name: "POPULER",
    },
  },
  {
    id: 2,
    name: "Top Up Mobile Legends",
    img: "/images/CARD GAMES/mobile-legends.png",
    link: "/top-up/mobile-legends",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 3,
    name: "Joki Ranked Mobile Legends",
    img: "/images/image/Rectangle 9354.png",
    link: "/jockey/ranked",
    category: {
      id: 1,
      name: "POPULER",
    },
  },
  {
    id: 4,
    name: "Top Up Free Fire",
    img: "/images/CARD GAMES/free-fire.png",
    link: "top-up/free-fire",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 5,
    name: "Joki Ranked Mobile Legends",
    img: "/images/image/Rectangle 9354.png",
    link: "/jockey/ranked",
    category: {
      id: 3,
      name: "Joki Games",
    },
  },

  {
    id: 7,
    name: "Top Up Valorant",
    img: "/images/CARD GAMES/valorant.png",
    link: "/top-up/valorant",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 8,
    name: "Top Up Growtopia",
    img: "/images/CARD GAMES/growtopia.png",
    link: "/top-up/growtopia",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 9,
    name: "Top Up PUBGM",
    img: "/images/CARD GAMES/pubg-mobile.png",
    link: "/top-up/pubg-mobile",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 10,
    name: "Top Up Genshin Impact",
    img: "/images/CARD GAMES/genshin-impact.png",
    link: "/top-up/genshin-impact",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 11,
    name: "Joki Gendong Mobile Legends",
    img: "/images/image/Rectangle 9356.png",
    link: "/jockey/carry",
    category: {
      id: 3,
      name: "Joki Games",
    },
  },
  {
    id: 12,
    name: "Joki Paket Mobile Legends",
    img: "/nav/ranked.webp",
    link: "/jockey/ranked",
    category: {
      id: 3,
      name: "Joki Games",
    },
  },
  {
    id: 13,
    name: "Joki Classic Mobile Legends",
    img: "/images/image/Rectangle 9359.png",
    link: "/jockey/classic",
    category: {
      id: 3,
      name: "Joki Games",
    },
  },
  {
    id: 14,
    name: "Joki Magic Chess Mobile Legends",
    img: "/images/image/magic-chess-go.png",
    link: "/jockey/magic-chess",
    category: {
      id: 3,
      name: "Joki Games",
    },
  },
  {
    id: 15,
    name: "Top Up Honor of Kings",
    img: "/images/CARD GAMES/honor-of-kings.png",
    link: "/top-up/honor-of-kings",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 16,
    name: "Top Up Football Master 2",
    img: "/images/CARD GAMES/fc-mobile.png",
    link: "/top-up/fc-mobile",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 17,
    name: "Top Up Arena of Valor",
    img: "/images/CARD GAMES/arena-of-valor.png",
    link: "/top-up/arena-of-valor",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 18,
    name: "Top Up League of Legends Wild Rift",
    img: "/images/CARD GAMES/league-of-legends-wild-rift.png",
    link: "/top-up/league-of-legends-wild-rift",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },

  {
    id: 20,
    name: "Top Up Point Blank",
    img: "/images/CARD GAMES/point-blank.png",
    link: "/top-up/point-blank",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 21,
    name: "Top Up Call of Duty MOBILE",
    img: "/images/CARD GAMES/call-of-duty.png",
    link: "/top-up/call-of-duty",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 22,
    name: "Top Up 8 Ball Pool",
    img: "/images/CARD GAMES/eight-ball-pool.png",
    link: "/top-up/eight-ball-pool",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 23,
    name: "Top Up Clash of Clans",
    img: "/images/CARD GAMES/clash-of-clans.png",
    link: "/top-up/clash-of-clans",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 24,
    name: "Top Up State of Survival",
    img: "/images/CARD GAMES/state-of-survival.png",
    link: "/top-up/state-of-survival",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 25,
    name: "Top Up Metal Slug Awakening",
    img: "/images/CARD GAMES/metal-slug-awakening.png",
    link: "/top-up/metal-slug-awakening",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 26,
    name: "Top Up Stumble Guys",
    img: "/images/CARD GAMES/stumble-guys.png",
    link: "/top-up/stumble-guys",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 27,
    name: "Top Up Honkai Star Rail",
    img: "/images/CARD GAMES/honkai-star-rail.png",
    link: "/top-up/honkai-star-rail",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 28,
    name: "Top Up FC Mobile",
    img: "/images/CARD GAMES/fc-mobile.png",
    link: "/top-up/fc-mobile",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 29,
    name: "Top Up Clash Royale",
    img: "/images/CARD GAMES/clash-royale.png",
    link: "/top-upclashroyale",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 30,
    name: "Top Up Brawl Stars",
    img: "/images/CARD GAMES/brawl-stars.png",
    link: "/top-up/brawl-stars",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 31,
    name: "Top Up Arena Breakout",
    img: "/images/CARD GAMES/arena-breakout.png",
    link: "/top-up/arena-breakout",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 32,
    name: "Top Up Blood Strike",
    img: "/images/CARD GAMES/blood-strike.png",
    link: "/top-up/blood-strike",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },

  {
    id: 34,
    name: "Top Up Free Fire",
    img: "/images/CARD GAMES/free-fire.png",
    link: "/top-up/free-fire",
    category: {
      id: 3,
      name: "POPULER",
    },
  },
  {
    id: 36,
    name: "Eggy Party",
    img: "/images/CARD GAMES/eggy-party.png",
    link: "/top-up/eggy-party",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 37,
    name: "Ragnarok X Next Generation",
    img: "/images/CARD GAMES/ragnarok-generation.png",
    link: "/top-up/ragnarok-generation",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 38,
    name: "Ragnarok Origin",
    img: "/images/CARD GAMES/ragnarok-origin.png",
    link: "/top-up/ragnarok-origin",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 39,
    name: "LifeAfter Credits",
    img: "/images/CARD GAMES/lifeafter-credits.png",
    link: "/top-up/lifeafter-credits",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 40,
    name: "Undawn",
    img: "/images/CARD GAMES/undawn.png",
    link: "/top-up/undawn",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 41,
    name: "Black Desert Mobile",
    img: "/images/CARD GAMES/black-desert-mobile.png",
    link: "/top-up/black-desert-mobile",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 42,
    name: "One Punch Man",
    img: "/images/CARD GAMES/one-punch-man.png",
    link: "/top-up/one-punch-man",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 43,
    name: "Heroes Evolved",
    img: "/images/CARD GAMES/heroes-evolved.png",
    link: "/top-up/heroes-evolved",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 44,
    name: "Hay Day",
    img: "/images/CARD GAMES/hay-day.png",
    link: "/top-up/hay-day",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 45,
    name: "Farlight 84",
    img: "/images/CARD GAMES/farlight-84.png",
    link: "/top-up/farlight-84",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 46,
    name: "Harry Potter Magic Awakened",
    img: "/images/CARD GAMES/harry-potter-awakened.png",
    link: "/top-up/harry-potter-awakened",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 47,
    name: "Super Sus",
    img: "/images/CARD GAMES/super-sus.png",
    link: "/top-up/super-sus",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 48,
    name: "HAGO",
    img: "/images/CARD GAMES/hago.png",
    link: "/top-up/hago",
    category: {
      id: 2,
      name: "Top Up Games",
    },
  },
  {
    id: 43,
    name: "jockey/ Montage Mobile Legends",
    img: "/images/image/Rectangle 9356.png",
    link: "/jockey/gendong",
    category: {
      id: 3,
      name: "jockey/ Games",
    },
  },
];

export default dataGame;
