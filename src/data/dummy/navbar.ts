import HomeIcon from "@/icon/home-icon.svg";
import TopUpIcon from "@/icon/top-up-icon.svg";
import JokiIcon from "@/icon/jokifix.svg";
import RiwayatIcon from "@/icon/riwayat-icon.svg";
import LainnyaIcon from "@/icon/lainnya-icon.svg";
import { MdFolderShared } from "react-icons/md";

export const navbarItem = [
  {
    name: "BERANDA",
    href: "/",
    icon: HomeIcon,
  },
  {
    name: "TOP UP",
    href: "/top-up",
    icon: TopUpIcon,
  },
  {
    name: "JOKI",
    href: "/joki/ranked",
    icon: JokiIcon,
  },
  {
    name: "BELI AKUN",
    href: "/beli-akun",
    icon: MdFolderShared,
  },
  {
    name: "RIWAYAT",
    href: "/riwayat",
    icon: RiwayatIcon,
  },
  {
    name: "LAINNYA",
    icon: LainnyaIcon,
    submenu: [
      {
        name: "Leaderboard",
        href: "/leaderboard",
      },
      {
        name: "Kalkulator Winrate",
        href: "/kalkulator/winrate",
      },
      {
        name: "Daftar Harga",
        href: "/daftar-harga",
      },
      {
        name: "Kalkulator Magicwheel",
        href: "/kalkulator/magicwheel",
      },
    ],
  },
];
