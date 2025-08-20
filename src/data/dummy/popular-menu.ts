export interface GameImageData {
  game: string;
  images: string[];
  logo?: string;
}

export type TopUpGameItem = {
  [key: string]: GameImageData;
};

export interface PopularMenuItem {
  name: string;
  game: string;
  image: string;
  imageDesktop: string;
  href: string;
  logo: string;
}

// export const imageDesktopTopUp = [
//   {
//     ml: {
//       game: "MOBILE LEGENDS",
//       images: [
//         "/images/logo/image-desktop/ml1.jpg",
//         "/images/logo/image-desktop/ml2.jpg",
//         "/images/logo/image-desktop/ml3.jpg",
//         "/images/logo/image-desktop/ml4.jpg",
//       ],
//       logo: "/images/game-logo/mobile-legends.png",
//     },
//   },
//   {
//     ff: {
//       game: "FREE FIRE",
//       images: [
//         "/images/logo/image-desktop/ff1.jpg",
//         "/images/logo/image-desktop/ff2.jpg",
//         "/images/logo/image-desktop/ff3.jpg",
//         "/images/logo/image-desktop/ff4.jpg",
//       ],
//       logo: "/images/game-logo/free-fire.png",
//     },
//   },
//   {
//     roblox: {
//       game: "ROBLOX",
//       images: [
//         "/images/logo/image-desktop/roblox1.jpg",
//         "/images/logo/image-desktop/roblox2.jpg",
//         "/images/logo/image-desktop/roblox3.jpg",
//         "/images/logo/image-desktop/roblox4.jpg",
//       ],
//       logo: "/images/game-logo/roblox.png",
//     },
//   },
//   {
//     eFootball: {
//       game: "E-FOOTBALL",
//       images: [
//         "/images/logo/image-desktop/efootball1.jpg",
//         "/images/logo/image-desktop/efootball2.jpg",
//         "/images/logo/image-desktop/efootball3.jpg",
//         "/images/logo/image-desktop/efootball4.jpg",
//       ],
//       logo: "/images/game-logo/e-football.png",
//     },
//   },
// ];

// export const imageMobileTopUp = [
//   {
//     ml: {
//       game: "MOBILE LEGENDS",
//       images: [
//         "/images/logo/image-mobile/ml1.jpg",
//         "/images/logo/image-mobile/ml2.jpg",
//         "/images/logo/image-mobile/ml3.jpg",
//         "/images/logo/image-mobile/ml4.jpg",
//       ],
//     },
//   },
//   {
//     ff: {
//       game: "FREE FIRE",
//       images: [
//         "/images/logo/image-mobile/ff1.jpg",
//         "/images/logo/image-mobile/ff2.jpg",
//         "/images/logo/image-mobile/ff3.jpg",
//         "/images/logo/image-mobile/ff4.jpg",
//       ],
//     },
//   },
//   {
//     roblox: {
//       game: "ROBLOX",
//       images: [
//         "/images/logo/image-mobile/roblox1.jpg",
//         "/images/logo/image-mobile/roblox2.jpg",
//         "/images/logo/image-mobile/roblox3.jpg",
//         "/images/logo/image-mobile/roblox4.jpg",
//       ],
//     },
//   },
//   {
//     eFootball: {
//       game: "E-FOOTBALL",
//       images: [
//         "/images/logo/image-mobile/efootball1.jpg",
//         "/images/logo/image-mobile/efootball2.jpg",
//         "/images/logo/image-mobile/efootball3.jpg",
//         "/images/logo/image-mobile/efootball4.jpg",
//       ],
//     },
//   },
// ];

// export const imageJokiMobile = [
//   "/images/logo/image-joki-mobile/1.jpg",
//   "/images/logo/image-joki-mobile/2.jpg",
//   "/images/logo/image-joki-mobile/3.jpg",
//   "/images/logo/image-joki-mobile/4.jpg",
//   "/images/logo/image-joki-mobile/5.jpg",
//   "/images/logo/image-joki-mobile/6.jpg",
//   "/images/logo/image-joki-mobile/7.jpg",
//   "/images/logo/image-joki-mobile/8.jpg",
//   "/images/logo/image-joki-mobile/9.jpg",
//   "/images/logo/image-joki-mobile/10.jpg",
//   "/images/logo/image-joki-mobile/11.jpg",
//   "/images/logo/image-joki-mobile/12.jpg",
//   "/images/logo/image-joki-mobile/13.jpg",
//   "/images/logo/image-joki-mobile/14.jpg",
// ];

// export const imageJokiDesktop = [
//   "/images/logo/image-joki-desktop/1.jpg",
//   "/images/logo/image-joki-desktop/2.jpg",
//   "/images/logo/image-joki-desktop/3.jpg",
//   "/images/logo/image-joki-desktop/4.jpg",
//   "/images/logo/image-joki-desktop/5.jpg",
//   "/images/logo/image-joki-desktop/6.jpg",
//   "/images/logo/image-joki-desktop/7.jpg",
//   "/images/logo/image-joki-desktop/8.jpg",
//   "/images/logo/image-joki-desktop/9.jpg",
//   "/images/logo/image-joki-desktop/10.jpg",
//   "/images/logo/image-joki-desktop/11.jpg",
//   "/images/logo/image-joki-desktop/12.jpg",
//   "/images/logo/image-joki-desktop/13.jpg",
//   "/images/logo/image-joki-desktop/14.jpg",
// ];

// // Data ini tetap sama, karena akan kita modifikasi secara dinamis di komponen
// export const popularMenu = [
//   {
//     name: "TOP UP ALL GAME",
//     game: "MOBILE LEGENDS", // akan di-override
//     image: "/images/popular/popular/popular.svg", // akan di-override
//     imageDesktop: "/images/popular/popular-desktop/popular1.svg", // akan di-override
//     href: "/top-up",
//     logo: "/images/logo/top.png", // akan di-override
//   },
//   {
//     name: "JOKI",
//     game: "MOBILE LEGENDS",
//     image: "/images/popular/popular/popular2.svg", // akan di-override
//     imageDesktop: "/images/popular/popular-desktop/popular2.svg", // akan di-override
//     href: "/joki/ranked",
//     logo: "/images/logo/logo-game/logo-ml.png",
//   },
//   {
//     name: "BELI AKUN",
//     game: "MOBILE LEGENDS", // akan di-override
//     image: "/images/popular/popular/popular3.svg", // akan di-override
//     imageDesktop: "/images/popular/popular-desktop/popular3.svg", // akan di-override
//     href: "/beli-akun/mobile-legends", // akan di-override
//     logo: "/images/logo/logo-game/logo-ml.png", // akan di-override
//   },
//   {
//     name: "CUSTOMER SERVICE",
//     game: "MOBILE LEGENDS", // tidak perlu diubah
//     image: "/images/popular/popular/popular4.svg",
//     imageDesktop: "/images/popular/popular-desktop/popular4.svg",
//     href: "https://wa.me/6285715511508",
//     logo: "/images/logo/call.png",
//   },
// ];

// data/dummy/popular-menu.ts

// Impor tipe yang sudah kita definisikan

// Terapkan tipe tersebut ke data Anda
export const imageDesktopTopUp: TopUpGameItem[] = [
  {
    "mobile-legends": {
      game: "MOBILE LEGENDS",
      images: [
        "/images/logo/image-desktop/ml1.jpg",
        "/images/logo/image-desktop/ml2.jpg",
        "/images/logo/image-desktop/ml3.jpg",
        "/images/logo/image-desktop/ml4.jpg",
      ],
      logo: "/images/logo/game-logo/mobile-legends.png",
      // logo: "/images/logo/merah/mobile-legends.svg",
    },
  },
  {
    "free-fire": {
      game: "FREE FIRE",
      images: [
        "/images/logo/image-desktop/ff1.jpg",
        "/images/logo/image-desktop/ff2.jpg",
        "/images/logo/image-desktop/ff3.jpg",
        "/images/logo/image-desktop/ff4.jpg",
      ],
      logo: "/images/logo/game-logo/free-fire.png",
      // logo: "/images/logo/merah/free-fire.svg",
    },
  },
  {
    roblox: {
      game: "ROBLOX",
      images: [
        "/images/logo/image-desktop/roblox1.jpg",
        "/images/logo/image-desktop/roblox2.jpg",
        "/images/logo/image-desktop/roblox3.jpg",
        "/images/logo/image-desktop/roblox4.jpg",
      ],
      logo: "/images/logo/game-logo/roblox.png",
      // logo: "/images/logo/merah/roblox.svg",
    },
  },
  {
    "e-football": {
      game: "E-FOOTBALL",
      images: [
        "/images/logo/image-desktop/efootball1.jpg",
        "/images/logo/image-desktop/efootball2.jpg",
        "/images/logo/image-desktop/efootball3.jpg",
        "/images/logo/image-desktop/efootball4.jpg",
      ],
      logo: "/images/logo/game-logo/e-football.png",
      // logo: "/images/logo/merah/e-football.svg",
    },
  },
];

export const imageMobileTopUp: TopUpGameItem[] = [
  {
    "mobile-legends": {
      game: "MOBILE LEGENDS",
      images: [
        "/images/logo/image-mobile/ml1.jpg",
        "/images/logo/image-mobile/ml2.jpg",
        "/images/logo/image-mobile/ml3.jpg",
        "/images/logo/image-mobile/ml4.jpg",
      ],
    },
  },
  {
    "free-fire": {
      game: "FREE FIRE",
      images: [
        "/images/logo/image-mobile/ff1.jpg",
        "/images/logo/image-mobile/ff2.jpg",
        "/images/logo/image-mobile/ff3.jpg",
        "/images/logo/image-mobile/ff4.jpg",
      ],
    },
  },
  {
    roblox: {
      game: "ROBLOX",
      images: [
        "/images/logo/image-mobile/roblox1.jpg",
        "/images/logo/image-mobile/roblox2.jpg",
        "/images/logo/image-mobile/roblox3.jpg",
        "/images/logo/image-mobile/roblox4.jpg",
      ],
    },
  },
  {
    "e-football": {
      game: "E-FOOTBALL",
      images: [
        "/images/logo/image-mobile/efootball1.jpg",
        "/images/logo/image-mobile/efootball2.jpg",
        "/images/logo/image-mobile/efootball3.jpg",
        "/images/logo/image-mobile/efootball4.jpg",
      ],
    },
  },
];

export const imageJokiMobile: string[] = [
  "/images/logo/image-joki-mobile/1.jpg",
  "/images/logo/image-joki-mobile/2.jpg",
  "/images/logo/image-joki-mobile/3.jpg",
  "/images/logo/image-joki-mobile/4.jpg",
  "/images/logo/image-joki-mobile/5.jpg",
  "/images/logo/image-joki-mobile/6.jpg",
  "/images/logo/image-joki-mobile/7.jpg",
  "/images/logo/image-joki-mobile/8.jpg",
  "/images/logo/image-joki-mobile/9.jpg",
  "/images/logo/image-joki-mobile/10.jpg",
  "/images/logo/image-joki-mobile/11.jpg",
  "/images/logo/image-joki-mobile/12.jpg",
  "/images/logo/image-joki-mobile/13.jpg",
  "/images/logo/image-joki-mobile/14.jpg",
];
export const imageJokiDesktop: string[] = [
  "/images/logo/image-joki-desktop/1.jpg",
  "/images/logo/image-joki-desktop/2.jpg",
  "/images/logo/image-joki-desktop/3.jpg",
  "/images/logo/image-joki-desktop/4.jpg",
  "/images/logo/image-joki-desktop/5.jpg",
  "/images/logo/image-joki-desktop/6.jpg",
  "/images/logo/image-joki-desktop/7.jpg",
  "/images/logo/image-joki-desktop/8.jpg",
  "/images/logo/image-joki-desktop/9.jpg",
  "/images/logo/image-joki-desktop/10.jpg",
  "/images/logo/image-joki-desktop/11.jpg",
  "/images/logo/image-joki-desktop/12.jpg",
  "/images/logo/image-joki-desktop/13.jpg",
  "/images/logo/image-joki-desktop/14.jpg",
];

export const popularMenu: PopularMenuItem[] = [
  {
    name: "TOP UP ALL GAME",
    game: "MOBILE LEGENDS",
    image: "/images/popular/popular/popular.svg",
    imageDesktop: "/images/popular/popular-desktop/popular1.svg",
    href: "/top-up",
    logo: "/images/logo/top.png",
  },
  {
    name: "JOKI",
    game: "MOBILE LEGENDS",
    image: "/images/popular/popular/popular2.svg",
    imageDesktop: "/images/popular/popular-desktop/popular2.svg",
    href: "/joki/ranked",
    logo: "/images/logo/logo-game/logo-ml.png",
    // logo: "/images/logo/merah/mobile-legends.svg",
  },
  {
    name: "BELI AKUN",
    game: "MOBILE LEGENDS",
    image: "/images/popular/popular/popular3.svg",
    imageDesktop: "/images/popular/popular-desktop/popular3.svg",
    href: "/beli-akun/mobile-legends",
    logo: "/images/logo/logo-game/logo-ml.png",
  },
  {
    name: "CUSTOMER SERVICE",
    game: "RAPSPOINT",
    image: "/images/popular/popular/popular4.svg",
    imageDesktop: "/images/popular/popular-desktop/popular4.svg",
    href: "https://t.me/rapspointservice",
    logo: "/images/logo/call.png",
    // logo: "/images/logo/merah/cs.svg",
  },
];
