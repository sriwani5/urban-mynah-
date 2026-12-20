import mongoose, { Document, Schema } from 'mongoose';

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

interface ProductDocument extends Document {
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

const productSchema = new Schema<ProductDocument>(
  {
    name: { type: String, required: true, trim: true },
    subtitle: { type: String },
    price: { type: Number, required: true, min: 1 },
    rating: { type: Number, default: 5.0 },
    reviewsCount: { type: Number, default: 1 },
    tag: {
      type: String,
      enum: ['Bestseller', 'Latest release', 'Most liked', null],
      default: 'Latest release',
    },
    category: {
      type: String,
      enum: [
        'WALL HANGING',
        'CANVAS PAINTING',
        'ACCESORIES',
        'BOOKMARKS',
        'MISCELLANEOUS',
      ],
      required: true,
    },
    description: { type: String, required: true, trim: true },
    image: { type: String, default: '/assets/cat1_3.jpg' },
    gallery: { type: [String], default: ['/assets/cat1_3.jpg'] },
    dimensions: { type: String, default: 'Standard Handcrafted Size' },
    materials: { type: String, default: 'Artisan Handcrafted Materials' },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const deletedCatalogSchema = new Schema({
  productId: { type: String, required: true, unique: true },
});

export const ProductModel = mongoose.model<ProductDocument>(
  'Product',
  productSchema
);

export const DeletedCatalogModel = mongoose.model(
  'DeletedCatalog',
  deletedCatalogSchema
);

const toStoreProduct = (doc: ProductDocument): StoreProduct => {
  return {
    id: String(doc._id),
    name: doc.name,
    subtitle: doc.subtitle,
    price: doc.price,
    rating: doc.rating,
    reviewsCount: doc.reviewsCount,
    tag: doc.tag,
    category: doc.category,
    description: doc.description,
    image: doc.image,
    gallery: doc.gallery,
    dimensions: doc.dimensions,
    materials: doc.materials,
    inStock: doc.inStock,
  };
};

export const getCatalogChanges = async () => {
  const [products, deleted] = await Promise.all([
    ProductModel.find().sort({ createdAt: -1 }),
    DeletedCatalogModel.find(),
  ]);

  return {
    customProducts: products.map(toStoreProduct),
    deletedProductIds: deleted.map((d) => d.productId),
  };
};

export const addCustomProduct = async (data: {
  name: string;
  price: number;
  description: string;
  category: CategoryType;
  image?: string;
  tag?: BadgeType;
  dimensions?: string;
  materials?: string;
}): Promise<StoreProduct> => {
  const imageUrl =
    data.image && data.image.trim()
      ? data.image.trim()
      : '/assets/cat1_3.jpg';

  const created = await ProductModel.create({
    name: data.name.trim(),
    price: Number(data.price),
    tag: data.tag === undefined ? 'Latest release' : data.tag,
    category: data.category,
    description: data.description.trim(),
    image: imageUrl,
    gallery: [imageUrl],
    dimensions: data.dimensions?.trim() || 'Standard Handcrafted Size',
    materials: data.materials?.trim() || 'Artisan Handcrafted Materials',
  });

  return toStoreProduct(created);
};

export const updateCustomProduct = async (
  id: string,
  updates: {
    name?: string;
    price?: number;
    description?: string;
    category?: CategoryType;
    tag?: BadgeType;
    inStock?: boolean;
  }
): Promise<StoreProduct | null> => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  const updated = await ProductModel.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  });

  return updated ? toStoreProduct(updated) : null;
};

export const deleteCatalogProduct = async (id: string): Promise<boolean> => {
  if (mongoose.Types.ObjectId.isValid(id)) {
    const deleted = await ProductModel.findByIdAndDelete(id);
    if (deleted) {
      return true;
    }
  }

  await DeletedCatalogModel.updateOne(
    { productId: id },
    { productId: id },
    { upsert: true }
  );
  return true;
};
