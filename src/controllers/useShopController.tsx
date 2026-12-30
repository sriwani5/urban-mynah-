import React, { useState, useEffect, useMemo, createContext, useContext, ReactNode } from 'react';
import {
  Product,
  CategoryType,
  CartItem,
  SortOption,
  FilterOptions,
  CANVA_PRODUCTS
} from '../models/productModel';
import {
  NewProductInput,
  deleteProductApi,
  fetchAllProductsApi,
  publishProductApi,
  updateProductApi,
  wakeUpBackendApi,
} from '../models/productApiModel';

interface ShopContextType {

  activeCategory: CategoryType;
  setActiveCategory: (category: CategoryType) => void;

  selectedProduct: Product | null;
  detailImageIndex: number;
  openProductDetail: (product: Product) => void;
  closeProductDetail: () => void;
  setDetailImageIndex: (index: number) => void;
  nextDetailImage: () => void;
  prevDetailImage: () => void;

  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedSize?: string, customNote?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, change: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartItemCount: number;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  startCheckoutNow: boolean;
  setStartCheckoutNow: (start: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (isOpen: boolean) => void;
  isFilterOpen: boolean;
  setIsFilterOpen: (isOpen: boolean) => void;
  isAboutOpen: boolean;
  setIsAboutOpen: (isOpen: boolean) => void;
  isProfileOpen: boolean;
  setIsProfileOpen: (isOpen: boolean) => void;
  isCustomisationOpen: boolean;
  setIsCustomisationOpen: (isOpen: boolean) => void;
  customisationProduct: Product | null;
  openCustomisation: (product?: Product) => void;

  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortOption: SortOption;
  setSortOption: (sort: SortOption) => void;
  filterOptions: FilterOptions;
  setFilterOptions: React.Dispatch<React.SetStateAction<FilterOptions>>;
  resetFilters: () => void;

  filteredProducts: Product[];
  allProducts: Product[];
  isProductsLoading: boolean;
  publishNewProduct: (token: string, input: NewProductInput) => Promise<{ success: boolean; message?: string }>;
  editCatalogProduct: (token: string, productId: string, updates: Partial<NewProductInput>) => Promise<{ success: boolean; message?: string }>;
  removeCatalogProduct: (token: string, productId: string) => Promise<{ success: boolean; message?: string }>;
  updateProductRating: (productId: string, rating: number, reviewsCount: number) => void;

  toastMessage: string | null;
  showToast: (message: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const DEFAULT_FILTERS: FilterOptions = {
  category: 'ALL',
  minPrice: 0,
  maxPrice: 2000,
  inStockOnly: false,
  selectedBadge: 'ALL'
};

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {

  const [activeCategory, setActiveCategory] = useState<CategoryType>('WALL HANGING');

  const [allProducts, setAllProducts] = useState<Product[]>(CANVA_PRODUCTS);
  const [isProductsLoading, setIsProductsLoading] = useState<boolean>(true);

  useEffect(() => {
    wakeUpBackendApi();
    const loadCatalog = async () => {
      try {
        const apiProducts = await fetchAllProductsApi();
        if (apiProducts && apiProducts.length > 0) {
          setAllProducts(apiProducts);
        }
      } finally {
        setIsProductsLoading(false);
      }
    };
    loadCatalog();
  }, []);

  const publishNewProduct = async (token: string, input: NewProductInput) => {
    const result = await publishProductApi(token, input);
    if (result.success && result.data) {
      setAllProducts((prev) => [result.data!, ...prev]);
      showToast(`Published "${result.data.name}" to website!`);
    }
    return { success: result.success, message: result.message };
  };

  const editCatalogProduct = async (
    token: string,
    productId: string,
    updates: Partial<NewProductInput>
  ) => {
    const result = await updateProductApi(token, productId, updates);
    if (result.success && result.data) {
      setAllProducts((prev) =>
        prev.map((p) => (p.id === productId ? result.data! : p))
      );
      showToast(`Updated "${result.data.name}"!`);
    }
    return { success: result.success, message: result.message };
  };

  const removeCatalogProduct = async (token: string, productId: string) => {
    const result = await deleteProductApi(token, productId);
    if (result.success) {
      setAllProducts((prev) => prev.filter((p) => p.id !== productId));
      showToast('Product removed from website.');
    }
    return { success: result.success, message: result.message };
  };

  const updateProductRating = (
    productId: string,
    rating: number,
    reviewsCount: number
  ) => {
    setAllProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, rating, reviewsCount } : p
      )
    );
    setSelectedProduct((prev) =>
      prev && prev.id === productId ? { ...prev, rating, reviewsCount } : prev
    );
  };

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [detailImageIndex, setDetailImageIndex] = useState<number>(0);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const savedData = localStorage.getItem('urban_mynah_cart_v1');
      if (!savedData) return [];
      const parsed = JSON.parse(savedData);
      if (Array.isArray(parsed)) {
        return parsed.filter(item => item && item.product && typeof item.product.price === 'number');
      }
      return [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const savedWishlist = localStorage.getItem('urban_mynah_wishlist_v1');
      if (!savedWishlist) return [];
      const parsed = JSON.parse(savedWishlist);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [startCheckoutNow, setStartCheckoutNow] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isCustomisationOpen, setIsCustomisationOpen] = useState(false);
  const [customisationProduct, setCustomisationProduct] = useState<Product | null>(null);

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const anyModalOpen =
      isCartOpen ||
      isSearchOpen ||
      isFilterOpen ||
      isAboutOpen ||
      isProfileOpen ||
      isCustomisationOpen ||
      Boolean(selectedProduct);

    if (!anyModalOpen) return;

    const scrollY = window.scrollY;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.width = '';
      window.scrollTo(0, scrollY);
    };
  }, [
    isCartOpen,
    isSearchOpen,
    isFilterOpen,
    isAboutOpen,
    isProfileOpen,
    isCustomisationOpen,
    selectedProduct,
  ]);

  useEffect(() => {
    const handleGlobalEscape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (isCustomisationOpen) setIsCustomisationOpen(false);
      else if (isProfileOpen) setIsProfileOpen(false);
      else if (isCartOpen) setIsCartOpen(false);
      else if (isFilterOpen) setIsFilterOpen(false);
      else if (isAboutOpen) setIsAboutOpen(false);
      else if (selectedProduct) closeProductDetail();
    };
    window.addEventListener('keydown', handleGlobalEscape);
    return () => window.removeEventListener('keydown', handleGlobalEscape);
  }, [
    isCustomisationOpen,
    isProfileOpen,
    isCartOpen,
    isFilterOpen,
    isAboutOpen,
    selectedProduct,
  ]);
  const [sortOption, setSortOption] = useState<SortOption>('DEFAULT');
  const [filterOptions, setFilterOptions] = useState<FilterOptions>(DEFAULT_FILTERS);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('urban_mynah_cart_v1', JSON.stringify(cart));
    } catch (err) {
      console.error('Error saving cart to storage:', err);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('urban_mynah_wishlist_v1', JSON.stringify(wishlist));
    } catch (err) {
      console.error('Error saving wishlist to storage:', err);
    }
  }, [wishlist]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 3000);
  };

  const openProductDetail = (product: Product) => {
    setSelectedProduct(product);
    setDetailImageIndex(0);
  };

  const closeProductDetail = () => {
    setSelectedProduct(null);
  };

  const openCustomisation = (product?: Product) => {
    setCustomisationProduct(product || null);
    setSelectedProduct(null);
    setIsCustomisationOpen(true);
  };

  const nextDetailImage = () => {
    if (!selectedProduct || selectedProduct.gallery.length <= 1) return;
    setDetailImageIndex((current) => (current + 1) % selectedProduct.gallery.length);
  };

  const prevDetailImage = () => {
    if (!selectedProduct || selectedProduct.gallery.length <= 1) return;
    setDetailImageIndex((current) =>
      current === 0 ? selectedProduct.gallery.length - 1 : current - 1
    );
  };

  const addToCart = (product: Product, quantity = 1, selectedSize?: string, customNote?: string) => {
    setCart((currentCart) => {
      const existingIndex = currentCart.findIndex(item => item.product.id === product.id);

      if (existingIndex > -1) {
        const updatedCart = [...currentCart];
        const existingItem = updatedCart[existingIndex];
        updatedCart[existingIndex] = {
          ...existingItem,
          quantity: existingItem.quantity + quantity,
          customNote: customNote || existingItem.customNote,
          selectedSize: selectedSize || existingItem.selectedSize,
        };
        return updatedCart;
      }

      return [...currentCart, { product, quantity, selectedSize, customNote }];
    });

    showToast(`Added "${product.name}" to your cart!`);
  };

  const removeFromCart = (productId: string) => {
    setCart((currentCart) => currentCart.filter(item => item.product.id !== productId));
    showToast('Item removed from cart.');
  };

  const updateQuantity = (productId: string, change: number) => {
    setCart((currentCart) => {
      return currentCart.map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + change;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean) as CartItem[];
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = useMemo(() => {
    return cart.reduce((total, item) => {
      const price = item?.product?.price || 0;
      const qty = item?.quantity || 1;
      return total + (price * qty);
    }, 0);
  }, [cart]);

  const cartItemCount = useMemo(() => {
    return cart.reduce((totalCount, item) => totalCount + (item?.quantity || 0), 0);
  }, [cart]);

  const toggleWishlist = (productId: string) => {
    setWishlist((currentWishlist) => {
      const isAlreadySaved = currentWishlist.includes(productId);
      if (isAlreadySaved) {
        showToast('Removed from saved items.');
        return currentWishlist.filter(id => id !== productId);
      } else {
        showToast('Saved to your wishlist! ❤️');
        return [...currentWishlist, productId];
      }
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const resetFilters = () => {
    setFilterOptions(DEFAULT_FILTERS);
    setSearchQuery('');
    setSortOption('DEFAULT');
  };

  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {

      if (filterOptions.category !== 'ALL') {
        if (product.category !== filterOptions.category) return false;
      } else {

        if (product.category !== activeCategory && !searchQuery.trim()) {
          return false;
        }
      }

      if (searchQuery.trim()) {
        const text = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(text);
        const matchesDesc = product.description.toLowerCase().includes(text);
        const matchesMaterials = product.materials.toLowerCase().includes(text);
        const matchesCategory = product.category.toLowerCase().includes(text);

        if (!matchesName && !matchesDesc && !matchesMaterials && !matchesCategory) {
          return false;
        }
      }

      if (product.price < filterOptions.minPrice || product.price > filterOptions.maxPrice) {
        return false;
      }

      if (filterOptions.inStockOnly && !product.inStock) {
        return false;
      }

      if (filterOptions.selectedBadge !== 'ALL' && product.tag !== filterOptions.selectedBadge) {
        return false;
      }

      return true;
    }).sort((first, second) => {

      switch (sortOption) {
        case 'PRICE_LOW_HIGH':
          return first.price - second.price;
        case 'PRICE_HIGH_LOW':
          return second.price - first.price;
        case 'RATING':
          return second.rating - first.rating;
        case 'NAME_A_Z':
          return first.name.localeCompare(second.name);
        default:
          return 0;
      }
    });
  }, [allProducts, activeCategory, searchQuery, sortOption, filterOptions]);

  return (
    <ShopContext.Provider
      value={{
        activeCategory,
        setActiveCategory,
        selectedProduct,
        detailImageIndex,
        openProductDetail,
        closeProductDetail,
        setDetailImageIndex,
        nextDetailImage,
        prevDetailImage,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartItemCount,
        wishlist,
        toggleWishlist,
        isWishlisted,
        isCartOpen,
        setIsCartOpen,
        startCheckoutNow,
        setStartCheckoutNow,
        isSearchOpen,
        setIsSearchOpen,
        isFilterOpen,
        setIsFilterOpen,
        isAboutOpen,
        setIsAboutOpen,
        isProfileOpen,
        setIsProfileOpen,
        isCustomisationOpen,
        setIsCustomisationOpen,
        customisationProduct,
        openCustomisation,
        searchQuery,
        setSearchQuery,
        sortOption,
        setSortOption,
        filterOptions,
        setFilterOptions,
        resetFilters,
        filteredProducts,
        allProducts,
        isProductsLoading,
        publishNewProduct,
        editCatalogProduct,
        removeCatalogProduct,
        updateProductRating,
        toastMessage,
        showToast
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShopController = (): ShopContextType => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShopController must be used within a ShopProvider');
  }
  return context;
};
