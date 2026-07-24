//
export const MenuUtama = [
  {
    id: 1,
    title: "Main",
  },
  {
    id: 2,
    title: "Product",
  },
  {
    id: 3,
    title: "Transaction",
  },
  {
    id: 4,
    title: "Custom",
  },
  {
    id: 5,
    title: "Content",
  },
  {
    id: 6,
    title: "Article",
  },
  {
    id: 7,
    title: "About Us",
  },
];

export const MenuNavbar = [
  {
    id: 1,
    idMenu: 1,
    title: "Home",
    href: "/dashboard",
    activeSegment: null,
    icon: "home",
  },
  {
    id: 2,
    idMenu: 1,
    title: "User",
    href: "/dashboard/user",
    activeSegment: "users",
    icon: "users",
  },
  {
    id: 3,
    idMenu: 2,
    title: "Kategori",
    href: "/dashboard/kategori",
    activeSegment: "kategori",
    icon: "kategori",
  },
  {
    id: 4,
    idMenu: 2,
    title: "Jenis",
    href: "/dashboard/jenis",
    activeSegment: "jenis",
    icon: "jenis",
  },
  {
    id: 5,
    idMenu: 2,
    title: "Collabs",
    href: "/dashboard/collabs",
    activeSegment: "collabs",
    icon: "collabs",
  },
  {
    id: 6,
    idMenu: 2,
    title: "Sub",
    href: "/dashboard/sub",
    activeSegment: "sub",
    icon: "sub",
  },
  {
    id: 7,
    idMenu: 2,
    title: "Size",
    href: "/dashboard/size",
    activeSegment: "size",
    icon: "size",
  },
  {
    id: 8,
    idMenu: 2,
    title: "Products List",
    href: "/dashboard/product?cat=all&search=all",
    activeSegment: "product",
    icon: "product",
  },
  {
    id: 9,
    idMenu: 2,
    title: "Courier",
    href: "/dashboard/courier",
    activeSegment: "courier",
    icon: "courier",
  },
  {
    id: 10,
    idMenu: 6,
    title: "Article",
    href: "/dashboard/artikel",
    activeSegment: "artikel",
    icon: "artikel",
  },
  {
    id: 11,
    idMenu: 5,
    title: "Picture",
    href: "/dashboard/picture",
    activeSegment: "picture",
    icon: "picture",
  },
  {
    id: 12,
    idMenu: 5,
    title: "Youtube",
    href: "/dashboard/youtube",
    activeSegment: "youtube",
    icon: "youtube",
  },
  {
    id: 13,
    idMenu: 3,
    title: "Transactions",
    href: "/dashboard/transaksi",
    activeSegment: "transaksi",
    icon: "transaksi",
  },
  {
    id: 14,
    idMenu: 3,
    title: "Sales",
    href: "/dashboard/sales",
    activeSegment: "sales",
    icon: "sales",
  },
  {
    id: 15,
    idMenu: 3,
    title: "Pelunas",
    href: "/dashboard/pelunas",
    activeSegment: "pelunas",
    icon: "pelunas",
  },
  {
    id: 16,
    idMenu: 2,
    title: "Token Disc",
    href: "/dashboard/tokenDisc",
    activeSegment: "tokenDisc",
    icon: "tokenDisc",
  },
  {
    id: 17,
    idMenu: 4,
    title: "Custom",
    href: "/dashboard/custom",
    activeSegment: "custom",
    icon: "custom",
  },
  {
    id: 18,
    idMenu: 2,
    title: "Info",
    href: "/dashboard/info",
    activeSegment: "info",
    icon: "custom",
  },
];

export const FilterMenu = async (id: number) => {
  const result = MenuNavbar.filter((item) => item.idMenu == id);
  return result;
};
