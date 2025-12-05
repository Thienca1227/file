// Kiểu dữ liệu sản phẩm trả về từ API
export type ApiProduct = {
  id: string;
  name: string;
  price: string;
  images: string[];
  category?: string;
  description?: string;
  rating?: string;
};

// Ảnh dự phòng nếu API không có ảnh
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=800&auto=format&fit=crop";

// Chuẩn hóa 1 item trả về từ API thành ApiProduct
export function mapProduct(it: any): ApiProduct {
  return {
    id: String(it?.id ?? ""),
    name: String(it?.name ?? "Unnamed"),
    price: String(it?.price ?? ""),
    category: typeof it?.category === "string" ? it.category : undefined,
    description: typeof it?.description === "string" ? it.description : undefined,
    rating: typeof it?.rating === "string" ? it.rating : undefined,
    images: Array.isArray(it?.images) && it.images.length ? it.images : [FALLBACK_IMAGE],
  };
}

// Lấy toàn bộ sản phẩm
export async function fetchProducts(): Promise<ApiProduct[]> {
  const res = await fetch("https://68e9be00f1eeb3f856e4c52d.mockapi.io/App");
  const json = await res.json();
  const arr = Array.isArray(json) ? json : [];
  return arr.map(mapProduct);
}

// Lấy sản phẩm theo id
export async function fetchProductById(id: string): Promise<ApiProduct | null> {
  const res = await fetch(`https://68e9be00f1eeb3f856e4c52d.mockapi.io/App/${id}`);
  const it = await res.json();
  if (!it) return null;
  return mapProduct(it);
}
