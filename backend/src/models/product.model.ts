export type CategoryType =
  | 'WALL HANGING'
  | 'CANVAS PAINTING'
  | 'ACCESORIES'
  | 'BOOKMARKS'
  | 'MISCELLANEOUS';

export type BadgeType = 'Bestseller' | 'Latest release' | 'Most liked' | null;

export interface StoreProduct {
  id: string;
  name: string;
  subtitle?: string;
  price: number;
  rating: number;
  reviewsCount: number;
  tag: BadgeType;
  category: CategoryType;
  description: string;
  image: string;
  gallery: string[];
  dimensions: string;
  materials: string;
  inStock: boolean;
}

const customProducts: StoreProduct[] = [];
const deletedProductIds: string[] = [];

export const getCatalogChanges = () => {
  return {
    customProducts: [...customProducts],
    deletedProductIds: [...deletedProductIds],
  };
};

export const addCustomProduct = (data: {
  name: string;
  price: number;
  description: string;
  category: CategoryType;
  image?: string;
  tag?: BadgeType;
  dimensions?: string;
  materials?: string;
}): StoreProduct => {
  const imageUrl =
    data.image && data.image.trim()
      ? data.image.trim()
      : '/assets/cat1_3.jpg';

  const newProduct: StoreProduct = {
    id: `custom-${Date.now()}`,
    name: data.name.trim(),
    price: Number(data.price),
    rating: 5.0,
    reviewsCount: 1,
    tag: data.tag ?? 'Latest release',
    category: data.category,
    description: data.description.trim(),
    image: imageUrl,
    gallery: [imageUrl],
    dimensions: data.dimensions?.trim() || 'Standard Handcrafted Size',
    materials: data.materials?.trim() || 'Artisan Handcrafted Materials',
    inStock: true,
  };

  customProducts.unshift(newProduct);
  return newProduct;
};

export const deleteCatalogProduct = (id: string): boolean => {
  const customIndex = customProducts.findIndex((p) => p.id === id);
  if (customIndex !== -1) {
    customProducts.splice(customIndex, 1);
    return true;
  }

  if (!deletedProductIds.includes(id)) {
    deletedProductIds.push(id);
  }
  return true;
};
