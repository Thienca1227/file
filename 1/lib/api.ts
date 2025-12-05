export type ApiProduct = {
  id: string;
  name: string;
  price: string;
  images: string[];
  category?: string;
  description?: string;
  rating?: string;
};

const DATA: ApiProduct[] = [
  {
    id: "1",
    name: "Leset Galant",
    price: "$64.00",
    category: "Sofas",
    description: "Thiết kế tối giản, chất liệu êm, phù hợp không gian hiện đại.",
    rating: "4.8",
    images: [
      "https://images.unsplash.com/photo-1546435770-a3e426efb9f0?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: "2",
    name: "Soft Element Jack",
    price: "$58.00",
    category: "Sofas",
    description: "Đệm ngồi êm ái, khung bền, thoải mái khi sử dụng.",
    rating: "4.5",
    images: [
      "https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505692794403-34f255f0b4b1?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: "3",
    name: "Chester Chair",
    price: "$60.00",
    category: "Chairs",
    description: "Ghế da cao cấp, phù hợp phòng khách sang trọng.",
    rating: "4.6",
    images: [
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: "4",
    name: "Anyrene Chair",
    price: "$54.00",
    category: "Chairs",
    description: "Ghế vải thoáng khí, thiết kế công thái học.",
    rating: "4.4",
    images: [
      "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1546435770-a3e426efb9f0?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: "5",
    name: "Oak Table",
    price: "$85.00",
    category: "Tables",
    description: "Bàn gỗ sồi bền chắc, phong cách tối giản.",
    rating: "4.7",
    images: [
      "https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505692794403-34f255f0b4b1?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop",
    ],
  },
  {
    id: "6",
    name: "Kitchen Set",
    price: "$120.00",
    category: "Kitchen",
    description: "Bộ bếp đầy đủ tiện nghi, thiết kế hiện đại.",
    rating: "4.9",
    images: [
      "https://images.unsplash.com/photo-1505692794403-34f255f0b4b1?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop",
    ],
  },
];

export async function fetchProducts(): Promise<ApiProduct[]> {
  return DATA;
}

export async function fetchProductById(id: string): Promise<ApiProduct | null> {
  return DATA.find((p) => p.id === id) ?? null;
}
