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
  fetchCatalogChanges,
  publishProductApi,
} from '../models/productApiModel';

// Type definition for everything our shop context provides to components
interface ShopContextType {
  // Navigation & Category
  activeCategory: CategoryType;
  setActiveCategory: (category: CategoryType) => void;

  // Selected Product for Quick Detail Modal
  selectedProduct: Product | null;
  detailImageIndex: number;
  openProductDetail: (product: Product) => void;
  closeProductDetail: () => void;
  setDetailImageIndex: (index: number) => void;
  nextDetailImage: () => void;
  prevDetailImage: () => void;

  // Shopping Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number, selectedSize?: string, customNote?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, change: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartItemCount: number;

  // Wishlist / Saved Items
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  // Modal Popups (open/close flags)
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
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

  // Search & Filter Controls
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortOption: SortOption;
  setSortOption: (sort: SortOption) => void;
  filterOptions: FilterOptions;
  setFilterOptions: React.Dispatch<React.SetStateAction<FilterOptions>>;
  resetFilters: () => void;

  // Processed Products
  filteredProducts: Product[];
  allProducts: Product[];
  publishNewProduct: (token: string, input: NewProductInput) => Promise<{ success: boolean; message?: string }>;
  removeCatalogProduct: (token: string, productId: string) => Promise<{ success: boolean; message?: string }>;

  // Notification Toast
  toastMessage: string | null;
  showToast: (message: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

// Default filter values
const DEFAULT_FILTERS: FilterOptions = {
  category: 'ALL',
  minPrice: 0,
  maxPrice: 2000,
  inStockOnly: false,
  selectedBadge: 'ALL'
};

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Current selected category tab (starts on WALL HANGING like Canva design)
  const [activeCategory, setActiveCategory] = useState<CategoryType>('WALL HANGING');

  // Dynamic catalog updates from backend (Admin-added & Admin-deleted products)
  const [customProducts, setCustomProducts] = useState<Product[]>([]);
  const [deletedProductIds, setDeletedProductIds] = useState<string[]>([]);

  useEffect(() => {
    const loadCatalog = async () => {
      const changes = await fetchCatalogChanges();
      if (changes) {
        setCustomProducts(changes.customProducts);
        setDeletedProductIds(changes.deletedProductIds);
      }
    };
    loadCatalog();
  }, []);

  const allProducts = useMemo(() => {
    const baseProducts = CANVA_PRODUCTS.filter(
      (p) => !deletedProductIds.includes(p.id)
    );
    return [...customProducts, ...baseProducts];
  }, [customProducts, deletedProductIds]);

  const publishNewProduct = async (token: string, input: NewProductInput) => {
    const result = await publishProductApi(token, input);
    if (result.success && result.data) {
      setCustomProducts((prev) => [result.data!, ...prev]);
      showToast(`Published "${result.data.name}" to website!`);
    }
    return { success: result.success, message: result.message };
  };

  const removeCatalogProduct = async (token: string, productId: string) => {
    const result = await deleteProductApi(token, productId);
    if (result.success) {
      setCustomProducts((prev) => prev.filter((p) => p.id !== productId));
      setDeletedProductIds((prev) =>
        prev.includes(productId) ? prev : [...prev, productId]
      );
      showToast('Product removed from website.');
    }
    return { success: result.success, message: result.message };
  };

  // Currently opened product in the preview modal
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [detailImageIndex, setDetailImageIndex] = useState<number>(0);

  // Load cart from localStorage so items persist on page refresh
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

  // Load wishlist from localStorage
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

  // Modal open/close state flags
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isCustomisationOpen, setIsCustomisationOpen] = useState(false);
  const [customisationProduct, setCustomisationProduct] = useState<Product | null>(null);

  // Search input and sorting states
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('DEFAULT');
  const [filterOptions, setFilterOptions] = useState<FilterOptions>(DEFAULT_FILTERS);

  // Little popup toast notification at bottom of screen
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('urban_mynah_cart_v1', JSON.stringify(cart));
    } catch (err) {
      console.error('Error saving cart to storage:', err);
    }
  }, [cart]);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('urban_mynah_wishlist_v1', JSON.stringify(wishlist));
    } catch (err) {
      console.error('Error saving wishlist to storage:', err);
    }
  }, [wishlist]);

  // Helper to show a toast message for 3 seconds
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 3000);
  };

  // Open detail modal for a specific product
  const openProductDetail = (product: Product) => {
    setSelectedProduct(product);
    setDetailImageIndex(0);
  };

  // Close detail modal
  const closeProductDetail = () => {
    setSelectedProduct(null);
  };

  // Open customisation modal while remembering which product the user clicked
  const openCustomisation = (product?: Product) => {
    setCustomisationProduct(product || null);
    setSelectedProduct(null);
    setIsCustomisationOpen(true);
  };

  // Carousel controls for detail modal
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

  // Add item to cart (or increase quantity if already present)
  const addToCart = (product: Product, quantity = 1, selectedSize?: string, customNote?: string) => {
    setCart((currentCart) => {
      const existingIndex = currentCart.findIndex(item => item.product.id === product.id);
      
      if (existingIndex > -1) {
        // Product already in cart -> increment quantity
        const updatedCart = [...currentCart];
        updatedCart[existingIndex].quantity += quantity;
        if (customNote) updatedCart[existingIndex].customNote = customNote;
        if (selectedSize) updatedCart[existingIndex].selectedSize = selectedSize;
        return updatedCart;
      }
      
      // New product -> add to list
      return [...currentCart, { product, quantity, selectedSize, customNote }];
    });

    showToast(`Added "${product.name}" to your cart!`);
    setIsCartOpen(true);
  };

  // Remove single product from cart
  const removeFromCart = (productId: string) => {
    setCart((currentCart) => currentCart.filter(item => item.product.id !== productId));
    showToast('Item removed from cart.');
  };

  // Change quantity (+1 or -1). If quantity becomes 0, remove the item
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

  // Empty the entire cart
  const clearCart = () => {
    setCart([]);
  };

  // Total amount in rupees
  const cartTotal = useMemo(() => {
    return cart.reduce((total, item) => {
      const price = item?.product?.price || 0;
      const qty = item?.quantity || 1;
      return total + (price * qty);
    }, 0);
  }, [cart]);

  // Total count of physical items in cart
  const cartItemCount = useMemo(() => {
    return cart.reduce((totalCount, item) => totalCount + (item?.quantity || 0), 0);
  }, [cart]);

  // Add or remove product from wishlist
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

  // Reset all search and filter parameters back to defaults
  const resetFilters = () => {
    setFilterOptions(DEFAULT_FILTERS);
    setSearchQuery('');
    setSortOption('DEFAULT');
  };

  // Filter and sort products based on user selections
  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      // 1. Filter by category
      if (filterOptions.category !== 'ALL') {
        if (product.category !== filterOptions.category) return false;
      } else {
        // If not searching, show items matching active category
        if (product.category !== activeCategory && !searchQuery.trim()) {
          return false;
        }
      }

      // 2. Filter by search text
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

      // 3. Filter by price range
      if (product.price < filterOptions.minPrice || product.price > filterOptions.maxPrice) {
        return false;
      }

      // 4. Filter by stock status
      if (filterOptions.inStockOnly && !product.inStock) {
        return false;
      }

      // 5. Filter by badge tag (e.g. Bestseller, Latest release)
      if (filterOptions.selectedBadge !== 'ALL' && product.tag !== filterOptions.selectedBadge) {
        return false;
      }

      return true;
    }).sort((first, second) => {
      // Sort logic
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
        publishNewProduct,
        removeCatalogProduct,
        toastMessage,
        showToast
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

// Custom hook to consume shop context in any view component
export const useShopController = (): ShopContextType => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShopController must be used within a ShopProvider');
  }
  return context;
};
