import React, { useEffect, useState } from 'react';
import {
  X,
  Heart,
  Phone,
  Mail,
  User,
  Shield,
  LogOut,
  Users,
  Lock,
  ShoppingBag,
  PlusCircle,
  Trash2,
  Package,
  Pencil,
} from 'lucide-react';
import { useShopController } from '../../controllers/useShopController';
import { useAuthController } from '../../controllers/useAuthController';
import { Role } from '../../models/authModel';
import { BadgeType, CATEGORIES, CategoryType } from '../../models/productModel';

export const ProfileModalView: React.FC = () => {
  const {
    isProfileOpen,
    setIsProfileOpen,
    setIsCartOpen,
    cartItemCount,
    wishlist,
    allProducts,
    openProductDetail,
    toggleWishlist,
    publishNewProduct,
    editCatalogProduct,
    removeCatalogProduct,
  } = useShopController();

  const {
    user,
    token,
    isLoading,
    authError,
    authSuccess,
    usersList,
    rbacStatus,
    clearMessages,
    login,
    register,
    logout,
    checkManagerDashboard,
    loadAllUsers,
    changeRole,
  } = useAuthController();

  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [adminTab, setAdminTab] = useState<'users' | 'products'>('products');
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodCategory, setProdCategory] = useState<CategoryType>('WALL HANGING');
  const [prodDesc, setProdDesc] = useState('');
  const [prodImage, setProdImage] = useState('');
  const [prodTag, setProdTag] = useState<string>('Latest release');
  const [prodMsg, setProdMsg] = useState<string | null>(null);
  const [editingProdId, setEditingProdId] = useState<string | null>(null);

  useEffect(() => {
    if (isProfileOpen && user?.role === 'ADMIN') {
      loadAllUsers();
    }
  }, [isProfileOpen, user?.role]);

  if (!isProfileOpen) return null;

  const wishlistedProducts = allProducts.filter((p) => wishlist.includes(p.id));

  const getInitials = (fullName: string) => {
    const parts = fullName.trim().split(/\s+/);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return fullName.slice(0, 2).toUpperCase();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authTab === 'login') {
      const ok = await login(email, password);
      if (ok) {
        setPassword('');
      }
    } else {
      const ok = await register(name, email, password);
      if (ok) {
        setAuthTab('login');
        setPassword('');
      }
    }
  };

  const handlePublishProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setProdMsg(null);

    const payload = {
      name: prodName,
      price: Number(prodPrice),
      category: prodCategory,
      description: prodDesc,
      image: prodImage,
      tag: prodTag === 'NONE' ? null : (prodTag as BadgeType),
    };

    const result = editingProdId
      ? await editCatalogProduct(token, editingProdId, payload)
      : await publishNewProduct(token, payload);

    if (result.success) {
      setProdMsg(
        result.message ||
          (editingProdId ? 'Product updated!' : 'Product published!')
      );
      setEditingProdId(null);
      setProdName('');
      setProdPrice('');
      setProdDesc('');
      setProdImage('');
    } else {
      setProdMsg(result.message || 'Action failed.');
    }
  };

  const startEditProduct = (p: (typeof allProducts)[number]) => {
    setEditingProdId(p.id);
    setProdName(p.name);
    setProdPrice(String(p.price));
    setProdCategory(p.category);
    setProdDesc(p.description);
    setProdImage(p.image);
    setProdTag(p.tag || 'NONE');
    setProdMsg(null);
  };

  const cancelEditProduct = () => {
    setEditingProdId(null);
    setProdName('');
    setProdPrice('');
    setProdDesc('');
    setProdImage('');
    setProdTag('Latest release');
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!token) return;
    setProdMsg(null);
    const result = await removeCatalogProduct(token, productId);
    if (result.success) {
      setProdMsg(result.message || 'Product deleted.');
    } else {
      setProdMsg(result.message || 'Could not delete product.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Studio Patron Profile"
        className="w-full max-w-xl bg-white shadow-2xl rounded-xs overflow-hidden animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="p-4 sm:p-5 border-b border-[#E0E0E0] bg-[#EFEFEF] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-black" />
            <span className="text-xs font-bold tracking-super text-black uppercase">
              STUDIO PATRON PROFILE
            </span>
          </div>
          <button
            onClick={() => setIsProfileOpen(false)}
            aria-label="Close Profile Modal"
            className="p-1 rounded-full hover:bg-gray-300 text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6 overflow-y-auto">

          {!user ? (
            <div className="p-4 bg-[#F9F9F9] border border-[#E5E5E5] rounded-xs space-y-4">
              <div className="flex gap-4 border-b border-[#E5E5E5] pb-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('login');
                    clearMessages();
                  }}
                  className={`text-xs font-bold uppercase tracking-widest pb-1 border-b-2 transition-colors ${
                    authTab === 'login'
                      ? 'border-black text-black'
                      : 'border-transparent text-gray-400 hover:text-black'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('register');
                    clearMessages();
                  }}
                  className={`text-xs font-bold uppercase tracking-widest pb-1 border-b-2 transition-colors ${
                    authTab === 'register'
                      ? 'border-black text-black'
                      : 'border-transparent text-gray-400 hover:text-black'
                  }`}
                >
                  Create Account
                </button>
              </div>

              {authError && (
                <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 text-[11px] rounded-xs">
                  {authError}
                </div>
              )}

              {authSuccess && (
                <div className="p-2.5 bg-green-50 border border-green-200 text-green-700 text-[11px] rounded-xs">
                  {authSuccess}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3">
                {authTab === 'register' && (
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rohan Sharma"
                      className="w-full px-3 py-2 text-xs bg-white border border-[#DCDCDC] rounded-xs focus:outline-none focus:border-black"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2 text-xs bg-white border border-[#DCDCDC] rounded-xs focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full px-3 py-2 text-xs bg-white border border-[#DCDCDC] rounded-xs focus:outline-none focus:border-black"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2.5 bg-[#1C1C1A] hover:bg-black text-white text-xs font-bold uppercase tracking-widest rounded-xs disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>
                    {isLoading
                      ? 'Please wait...'
                      : authTab === 'login'
                      ? 'Sign In to Studio'
                      : 'Register Patron Account'}
                  </span>
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-4">

              <div className="p-4 bg-[#F9F9F9] border border-[#E5E5E5] rounded-xs flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-full bg-[#FDE7B8] text-black font-bold flex items-center justify-center text-base shrink-0">
                    {getInitials(user.name)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-black truncate">
                        {user.name}
                      </h4>
                      {user.role !== 'USER' && (
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FDE7B8] text-[#1C1C1A] px-2 py-0.5 rounded-full">
                          {user.role}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-gray-500 truncate">
                      {user.email}
                    </p>
                  </div>
                </div>

                <button
                  onClick={logout}
                  className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-gray-600 hover:text-red-600 px-2.5 py-1.5 border border-[#DCDCDC] rounded-xs bg-white"
                  title="Sign Out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>

              {user.role === 'USER' && (
                <div className="p-4 bg-[#FAF9F7] border border-[#E8E8E8] rounded-xs flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-black">
                      Your Studio Bag & Orders
                    </h4>
                    <p className="text-[11px] text-gray-500">
                      {cartItemCount > 0
                        ? `You have ${cartItemCount} item(s) ready in your bag.`
                        : 'Browse handcrafted pieces and add items to your bag.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsProfileOpen(false);
                      setIsCartOpen(true);
                    }}
                    className="px-3 py-1.5 bg-[#1C1C1A] hover:bg-black text-white text-[10px] font-bold uppercase tracking-wider rounded-xs flex items-center gap-1.5 shrink-0"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>View Bag</span>
                  </button>
                </div>
              )}

              {(user.role === 'ADMIN' || user.role === 'MANAGER') && (
                <div className="p-4 bg-[#FAF9F7] border border-[#E8E8E8] rounded-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-black flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-[#1C1C1A]" />
                      <span>
                        {user.role === 'ADMIN'
                          ? 'Admin Management Console'
                          : 'Manager Console'}
                      </span>
                    </h4>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={checkManagerDashboard}
                        className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-white border border-[#DCDCDC] hover:border-black rounded-xs"
                      >
                        Studio Reports
                      </button>
                      {user.role === 'ADMIN' && (
                        <button
                          type="button"
                          onClick={loadAllUsers}
                          className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-[#FDE7B8] hover:bg-[#FCD79B] text-[#1C1C1A] rounded-xs flex items-center gap-1"
                        >
                          <Users className="w-3 h-3" />
                          <span>Refresh Users</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {rbacStatus && (
                    <div className="p-2.5 bg-white border border-[#E0E0E0] rounded-xs text-[11px] font-mono text-[#1C1C1A]">
                      {rbacStatus}
                    </div>
                  )}

                  {user.role === 'ADMIN' && (
                    <div className="space-y-3 pt-2 border-t border-[#E5E5E5]">

                      <div className="flex gap-3 border-b border-[#E5E5E5] pb-2">
                        <button
                          type="button"
                          onClick={() => setAdminTab('products')}
                          className={`text-[11px] font-bold uppercase tracking-widest flex items-center gap-1 pb-1 border-b-2 ${
                            adminTab === 'products'
                              ? 'border-black text-black'
                              : 'border-transparent text-gray-400 hover:text-black'
                          }`}
                        >
                          <Package className="w-3.5 h-3.5" />
                          <span>Products ({allProducts.length})</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setAdminTab('users')}
                          className={`text-[11px] font-bold uppercase tracking-widest flex items-center gap-1 pb-1 border-b-2 ${
                            adminTab === 'users'
                              ? 'border-black text-black'
                              : 'border-transparent text-gray-400 hover:text-black'
                          }`}
                        >
                          <Users className="w-3.5 h-3.5" />
                          <span>Users ({usersList.length})</span>
                        </button>
                      </div>

                      {adminTab === 'products' && (
                        <div className="space-y-3">
                          <form
                            onSubmit={handlePublishProduct}
                            className="p-3 bg-white border border-[#E5E5E5] rounded-xs space-y-2.5"
                          >
                            <div className="flex items-center justify-between">
                              <p className="text-[10px] font-bold uppercase tracking-widest text-black flex items-center gap-1">
                                <PlusCircle className="w-3.5 h-3.5" />
                                <span>
                                  {editingProdId
                                    ? 'Edit Published Product'
                                    : 'Publish New Product'}
                                </span>
                              </p>
                              {editingProdId && (
                                <button
                                  type="button"
                                  onClick={cancelEditProduct}
                                  className="text-[10px] font-bold uppercase text-gray-500 hover:text-black underline"
                                >
                                  Cancel Edit
                                </button>
                              )}
                            </div>

                            {prodMsg && (
                              <div className="p-2 bg-[#FAF8F5] border border-[#FDE7B8] text-[11px] text-[#1C1C1A] rounded-xs">
                                {prodMsg}
                              </div>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <input
                                type="text"
                                required
                                value={prodName}
                                onChange={(e) => setProdName(e.target.value)}
                                placeholder="Product Name"
                                className="px-2.5 py-1.5 text-xs bg-[#FAF9F7] border border-[#DCDCDC] rounded-xs focus:outline-none focus:border-black"
                              />
                              <input
                                type="number"
                                required
                                min={1}
                                value={prodPrice}
                                onChange={(e) => setProdPrice(e.target.value)}
                                placeholder="Price (₹)"
                                className="px-2.5 py-1.5 text-xs bg-[#FAF9F7] border border-[#DCDCDC] rounded-xs focus:outline-none focus:border-black"
                              />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <select
                                value={prodCategory}
                                onChange={(e) =>
                                  setProdCategory(e.target.value as CategoryType)
                                }
                                className="px-2.5 py-1.5 text-xs bg-[#FAF9F7] border border-[#DCDCDC] rounded-xs focus:outline-none focus:border-black"
                              >
                                {CATEGORIES.map((cat) => (
                                  <option key={cat} value={cat}>
                                    {cat}
                                  </option>
                                ))}
                              </select>
                              <select
                                value={prodTag}
                                onChange={(e) => setProdTag(e.target.value)}
                                className="px-2.5 py-1.5 text-xs bg-[#FAF9F7] border border-[#DCDCDC] rounded-xs focus:outline-none focus:border-black"
                              >
                                <option value="Latest release">Latest release</option>
                                <option value="Bestseller">Bestseller</option>
                                <option value="Most liked">Most liked</option>
                                <option value="NONE">No Tag</option>
                              </select>
                            </div>

                            <input
                              type="text"
                              value={prodImage}
                              onChange={(e) => setProdImage(e.target.value)}
                              placeholder="Image URL (optional, defaults to studio photo)"
                              className="w-full px-2.5 py-1.5 text-xs bg-[#FAF9F7] border border-[#DCDCDC] rounded-xs focus:outline-none focus:border-black"
                            />

                            <textarea
                              required
                              rows={2}
                              value={prodDesc}
                              onChange={(e) => setProdDesc(e.target.value)}
                              placeholder="Product description..."
                              className="w-full px-2.5 py-1.5 text-xs bg-[#FAF9F7] border border-[#DCDCDC] rounded-xs focus:outline-none focus:border-black"
                            />

                            <button
                              type="submit"
                              className="w-full py-2 bg-[#1C1C1A] hover:bg-black text-white text-[11px] font-bold uppercase tracking-widest rounded-xs"
                            >
                              {editingProdId
                                ? 'Save Product Changes'
                                : 'Publish to Website'}
                            </button>
                          </form>

                          <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                            {allProducts.map((p) => (
                              <div
                                key={p.id}
                                className="p-2 bg-white border border-[#E5E5E5] rounded-xs flex items-center justify-between gap-2 text-xs"
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <img
                                    src={p.image}
                                    alt={p.name}
                                    className="w-8 h-8 object-cover rounded-xs shrink-0"
                                  />
                                  <div className="min-w-0">
                                    <span className="font-bold text-black block truncate text-[11px]">
                                      {p.name}
                                    </span>
                                    <span className="text-[10px] text-gray-500 block truncate">
                                      ₹ {p.price} · {p.category}
                                    </span>
                                  </div>
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  {p.id.length === 24 && (
                                    <button
                                      type="button"
                                      onClick={() => startEditProduct(p)}
                                      className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-black hover:bg-gray-100 border border-[#DCDCDC] rounded-xs flex items-center gap-1"
                                      title="Edit product"
                                    >
                                      <Pencil className="w-3 h-3" />
                                      <span>Edit</span>
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteProduct(p.id)}
                                    className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-red-600 hover:bg-red-50 border border-red-200 rounded-xs flex items-center gap-1"
                                    title="Delete product"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                    <span>Delete</span>
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {adminTab === 'users' && usersList.length > 0 && (
                        <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
                          {usersList.map((u) => (
                            <div
                              key={u.id}
                              className="p-2 bg-white border border-[#E5E5E5] rounded-xs flex items-center justify-between gap-2 text-xs"
                            >
                              <div className="min-w-0">
                                <span className="font-bold text-black block truncate text-[11px]">
                                  {u.name}
                                </span>
                                <span className="text-[10px] text-gray-500 block truncate">
                                  {u.email}
                                </span>
                              </div>
                              <select
                                value={u.role}
                                onChange={(e) =>
                                  changeRole(u.id, e.target.value as Role)
                                }
                                className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 border border-[#DCDCDC] rounded-xs bg-[#FAF9F7] focus:outline-none focus:border-black"
                              >
                                <option value="USER">USER</option>
                                <option value="MANAGER">MANAGER</option>
                                <option value="ADMIN">ADMIN</option>
                              </select>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-black flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              <span>Saved Pieces ({wishlistedProducts.length})</span>
            </h4>

            {wishlistedProducts.length === 0 ? (
              <div className="p-4 bg-[#FAF9F7] rounded-xs text-center text-xs text-gray-400 uppercase tracking-wider">
                No pieces saved to your wishlist yet.
              </div>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {wishlistedProducts.map((p) => (
                  <div
                    key={p.id}
                    className="p-2.5 bg-[#FAF9F7] border border-[#E8E8E8] rounded-xs flex items-center justify-between gap-3 hover:border-black transition-colors"
                  >
                    <div
                      onClick={() => {
                        setIsProfileOpen(false);
                        openProductDetail(p);
                      }}
                      className="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-10 h-10 object-cover rounded-xs"
                      />
                      <div className="truncate">
                        <span className="text-xs font-bold text-black uppercase block truncate">
                          {p.name}
                        </span>
                        <span className="text-[11px] text-gray-600">
                          ₹ {p.price}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleWishlist(p.id)}
                      className="text-xs text-red-500 hover:underline p-1"
                      title="Remove from wishlist"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-4 bg-[#FAF8F5] border border-[#FDE7B8] rounded-xs space-y-2 text-xs">
            <h5 className="font-bold text-black uppercase tracking-wider">
              Need Assistance with an Order?
            </h5>
            <p className="text-[11px] text-gray-600">
              Artisan Sriwani Choudhary and team are available for personal
              consultations, custom sizing, and order tracking.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-[11px] font-bold text-[#1C1C1A]">
              <a
                href="https://wa.me/917019061213"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:underline text-[#128C7E]"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+91 70190 61213</span>
              </a>
              <a
                href="mailto:urbanmynah1805@gmail.com"
                className="flex items-center gap-1.5 hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>urbanmynah1805@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
