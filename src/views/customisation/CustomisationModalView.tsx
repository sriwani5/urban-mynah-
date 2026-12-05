import React, { useState } from 'react';
import { X, Sparkles, MessageCircle, Check, Eye } from 'lucide-react';
import { useShopController } from '../../controllers/useShopController';

export const CustomisationModalView: React.FC = () => {
  const {
    isCustomisationOpen,
    setIsCustomisationOpen,
    customisationProduct,
    activeCategory,
    showToast
  } = useShopController();

  // State for Wall Hanging & General Customisation
  const [customSize, setCustomSize] = useState('Standard Size (As Designed)');
  const [selectedStone, setSelectedStone] = useState('Amethyst Violet');
  const [customText, setCustomText] = useState('');

  // State for Bangles (Accessories) Customisation
  const [bangleColour, setBangleColour] = useState('Emerald Green');
  const [customBangleColour, setCustomBangleColour] = useState('');
  const [sideBanglesCount, setSideBanglesCount] = useState('Standard Set');
  const [handOption, setHandOption] = useState<'1 Hand' | '2 Hands'>('2 Hands');

  // State for Bookmarks & Canvas Paintings Customisation
  const [favoriteCharacter, setFavoriteCharacter] = useState('');
  const [aestheticStyle, setAestheticStyle] = useState<'Dark Aesthetic' | 'Light Aesthetic'>('Dark Aesthetic');
  const [showMoreExamples, setShowMoreExamples] = useState(false);
  const [packSize, setPackSize] = useState<'Single Piece (1)' | 'Pack of 3' | 'Pack of 6'>('Pack of 3');

  if (!isCustomisationOpen) return null;

  // Determine which category we are customising
  const currentCategory = customisationProduct ? customisationProduct.category : activeCategory;
  const targetName = customisationProduct ? customisationProduct.name : `Custom ${currentCategory}`;

  const isBangles = currentCategory === 'ACCESORIES';
  const isCharacterArt = currentCategory === 'BOOKMARKS' || currentCategory === 'CANVAS PAINTING';

  // Two example images for Dark vs Light aesthetic
  const darkExampleImg =
    currentCategory === 'BOOKMARKS'
      ? '/assets/products/bookmark_gojo_quote_horizontal.jpg'
      : '/assets/products/canvas_itachi.jpg';

  const lightExampleImg =
    currentCategory === 'BOOKMARKS'
      ? '/assets/products/bookmark_gojo_anime.jpg'
      : '/assets/products/canvas_bonds.jpg';

  // Build WhatsApp message based on selected category options
  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    let detailsText = '';

    if (isBangles) {
      const finalColour =
        bangleColour === 'Custom Colour' ? customBangleColour || 'Custom shade' : bangleColour;
      detailsText =
        `• Colour of Bangles: ${finalColour}\n` +
        `• Side Bangles: ${sideBanglesCount}\n` +
        `• Set Coverage: ${handOption}\n` +
        `• Extra Note: "${customText || 'None'}"`;
    } else if (isCharacterArt) {
      detailsText =
        `• Favorite Character: ${favoriteCharacter || 'Will share on WhatsApp'}\n` +
        `• Aesthetic Style: ${aestheticStyle} (Please share best image on WhatsApp)\n` +
        `• Pack Option: ${packSize}\n` +
        `• Extra Note: "${customText || 'None'}"`;
    } else {
      detailsText =
        `• Preferred Size: ${customSize}\n` +
        `• Crystal / Stone Choice: ${selectedStone}\n` +
        `• Inscription / Note: "${customText || 'None'}"`;
    }

    const msg = encodeURIComponent(
      `Namaste Sriwani! I would like to request a custom order for "${targetName}":\n\n` +
        `${detailsText}\n\n` +
        `Please share the crafting timeline and 50% advance deposit details.`
    );

    window.open(`https://wa.me/917019061213?text=${msg}`, '_blank');
    setIsCustomisationOpen(false);
    showToast('Redirecting to WhatsApp with Artisan Sriwani...');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className="w-full max-w-lg bg-white shadow-2xl rounded-xs overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-[#E0E0E0] bg-[#EFEFEF] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-bold tracking-super text-black uppercase">
              STUDIO CUSTOMISATION
            </span>
          </div>
          <button
            onClick={() => setIsCustomisationOpen(false)}
            className="p-1 rounded-full hover:bg-gray-300 text-black transition-colors"
            title="Close Customisation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSendWhatsApp} className="p-5 sm:p-6 space-y-4">
          <div className="text-xs text-gray-600 leading-relaxed">
            Personalize <strong>{targetName}</strong> ({currentCategory}) with your custom preferences:
          </div>

          {/* ================= 1. BANGLES (ACCESORIES) OPTIONS ================= */}
          {isBangles && (
            <>
              {/* Colour of bangles */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-black block">
                  1. Colour of Bangles
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  {[
                    { name: 'Emerald Green', dot: 'bg-emerald-600' },
                    { name: 'Purple Pearl', dot: 'bg-purple-600' },
                    { name: 'Red & Peach', dot: 'bg-rose-500' },
                    { name: 'Royal Blue', dot: 'bg-blue-600' },
                    { name: 'Mustard Gold', dot: 'bg-amber-500' },
                    { name: 'Custom Colour', dot: 'bg-gradient-to-r from-pink-500 to-yellow-500' }
                  ].map((colorItem) => (
                    <button
                      type="button"
                      key={colorItem.name}
                      onClick={() => setBangleColour(colorItem.name)}
                      className={`p-2 rounded-xs border text-left flex items-center gap-2 transition-colors ${
                        bangleColour === colorItem.name
                          ? 'bg-[#FDE7B8] border-black font-bold text-black'
                          : 'bg-[#F9F9F9] border-[#D5D5D5] text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <span className={`w-3 h-3 rounded-full flex-shrink-0 ${colorItem.dot}`} />
                      <span className="truncate">{colorItem.name}</span>
                    </button>
                  ))}
                </div>

                {bangleColour === 'Custom Colour' && (
                  <input
                    type="text"
                    value={customBangleColour}
                    onChange={(e) => setCustomBangleColour(e.target.value)}
                    placeholder="Type your preferred colour combination (e.g. Rani Pink & Gold)"
                    className="w-full mt-2 p-2.5 bg-[#F9F9F9] border border-[#D5D5D5] rounded-xs text-xs text-black focus:outline-hidden"
                  />
                )}
              </div>

              {/* Increase amount of side bangles */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-black block">
                  2. Amount of Side Bangles
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    'Standard Set',
                    '+2 Extra Side Bangles',
                    '+4 Extra Side Bangles',
                    '+6 Bridal Side Bangles'
                  ].map((option) => (
                    <button
                      type="button"
                      key={option}
                      onClick={() => setSideBanglesCount(option)}
                      className={`p-2 rounded-xs border text-left flex items-center justify-between transition-colors ${
                        sideBanglesCount === option
                          ? 'bg-[#FDE7B8] border-black font-bold text-black'
                          : 'bg-[#F9F9F9] border-[#D5D5D5] text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <span>{option}</span>
                      {sideBanglesCount === option && <Check className="w-3.5 h-3.5" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* 1 hand or 2 hand */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-black block">
                  3. Select 1 Hand or 2 Hands
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {(['1 Hand', '2 Hands'] as const).map((hand) => (
                    <button
                      type="button"
                      key={hand}
                      onClick={() => setHandOption(hand)}
                      className={`p-2.5 rounded-xs border text-center font-semibold transition-colors ${
                        handOption === hand
                          ? 'bg-[#FDE7B8] border-black font-bold text-black'
                          : 'bg-[#F9F9F9] border-[#D5D5D5] text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {hand}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ================= 2. BOOKMARKS & CANVAS PAINTING OPTIONS ================= */}
          {isCharacterArt && (
            <>
              {/* Favorite Character */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-black block">
                  1. Favorite Character
                </label>
                <input
                  type="text"
                  value={favoriteCharacter}
                  onChange={(e) => setFavoriteCharacter(e.target.value)}
                  placeholder="e.g. Gojo Satoru, Itachi Uchiha, Zoro, Levi..."
                  className="w-full p-2.5 bg-[#F9F9F9] border border-[#D5D5D5] rounded-xs text-xs font-medium text-black focus:outline-hidden"
                />
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['Gojo Satoru', 'Itachi Uchiha', 'Kakashi', 'Goku', 'Giyu Tomioka', 'Minato'].map((char) => (
                    <button
                      type="button"
                      key={char}
                      onClick={() => setFavoriteCharacter(char)}
                      className={`px-2.5 py-1 rounded-xs text-[11px] border transition-colors ${
                        favoriteCharacter === char
                          ? 'bg-[#FDE7B8] border-black font-bold text-black'
                          : 'bg-[#F5F5F5] border-[#E0E0E0] text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {char}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dark aesthetic or light aesthetic + See More 2 examples */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-widest text-black">
                    2. Dark or Light Aesthetic
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowMoreExamples(!showMoreExamples)}
                    className="flex items-center gap-1 text-[11px] font-bold text-black underline hover:text-amber-700"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{showMoreExamples ? 'Hide examples' : 'See more (2 examples)'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  {(['Dark Aesthetic', 'Light Aesthetic'] as const).map((style) => (
                    <button
                      type="button"
                      key={style}
                      onClick={() => setAestheticStyle(style)}
                      className={`p-2.5 rounded-xs border text-left flex items-center justify-between transition-colors ${
                        aestheticStyle === style
                          ? 'bg-[#FDE7B8] border-black font-bold text-black'
                          : 'bg-[#F9F9F9] border-[#D5D5D5] text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <span>{style}</span>
                      {aestheticStyle === style && <Check className="w-3.5 h-3.5" />}
                    </button>
                  ))}
                </div>

                {/* Expandable 2 Picture Examples */}
                {showMoreExamples && (
                  <div className="p-3 bg-[#F9F9F9] border border-[#E0E0E0] rounded-xs space-y-2">
                    <div className="grid grid-cols-2 gap-3">
                      <div
                        onClick={() => setAestheticStyle('Dark Aesthetic')}
                        className={`cursor-pointer border rounded-xs overflow-hidden bg-white p-1.5 transition-all ${
                          aestheticStyle === 'Dark Aesthetic' ? 'border-black ring-1 ring-black' : 'border-gray-200'
                        }`}
                      >
                        <img
                          src={darkExampleImg}
                          alt="Dark Aesthetic Example"
                          className="w-full h-28 object-cover rounded-xs"
                        />
                        <p className="text-[11px] font-bold text-center text-black mt-1.5 uppercase tracking-wider">
                          Dark Aesthetic
                        </p>
                      </div>

                      <div
                        onClick={() => setAestheticStyle('Light Aesthetic')}
                        className={`cursor-pointer border rounded-xs overflow-hidden bg-white p-1.5 transition-all ${
                          aestheticStyle === 'Light Aesthetic' ? 'border-black ring-1 ring-black' : 'border-gray-200'
                        }`}
                      >
                        <img
                          src={lightExampleImg}
                          alt="Light Aesthetic Example"
                          className="w-full h-28 object-cover rounded-xs"
                        />
                        <p className="text-[11px] font-bold text-center text-black mt-1.5 uppercase tracking-wider">
                          Light Aesthetic
                        </p>
                      </div>
                    </div>
                    <p className="text-[11px] text-amber-800 bg-[#FFF6E5] px-2.5 py-1.5 rounded-xs font-medium text-center">
                      Note: The best matching reference image will be sent to you on WhatsApp!
                    </p>
                  </div>
                )}
              </div>

              {/* Pack of 3 or Pack of 6 */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-black block">
                  3. Select Pack Size
                </label>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  {(['Single Piece (1)', 'Pack of 3', 'Pack of 6'] as const).map((pack) => (
                    <button
                      type="button"
                      key={pack}
                      onClick={() => setPackSize(pack)}
                      className={`p-2 rounded-xs border text-center font-semibold transition-colors ${
                        packSize === pack
                          ? 'bg-[#FDE7B8] border-black font-bold text-black'
                          : 'bg-[#F9F9F9] border-[#D5D5D5] text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {pack}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ================= 3. WALL HANGING & MISCELLANEOUS OPTIONS ================= */}
          {!isBangles && !isCharacterArt && (
            <>
              {/* Size Choice */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-black block">
                  Dimensions / Scale
                </label>
                <select
                  value={customSize}
                  onChange={(e) => setCustomSize(e.target.value)}
                  className="w-full p-2.5 bg-[#F9F9F9] border border-[#D5D5D5] rounded-xs text-xs font-medium text-black focus:outline-hidden"
                >
                  <option value="Standard Size (As Designed)">Standard Studio Size (As Designed)</option>
                  <option value="Compact / Bedside Scale (25cm)">Compact / Bedside Scale (25cm)</option>
                  <option value="Medium Living Room Focus (40cm)">Medium Living Room Focus (40cm)</option>
                  <option value="Grand Statement Centerpiece (55cm+)">Grand Statement Centerpiece (55cm+)</option>
                </select>
              </div>

              {/* Crystal Choice */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-widest text-black block">
                  Natural Crystal / Stone Accent
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {['Amethyst Violet', 'Green Aventurine', 'Rose Quartz', 'Citrine Amber'].map((stone) => (
                    <button
                      type="button"
                      key={stone}
                      onClick={() => setSelectedStone(stone)}
                      className={`p-2 rounded-xs border text-left flex items-center justify-between transition-colors ${
                        selectedStone === stone
                          ? 'bg-[#FDE7B8] border-black font-bold text-black'
                          : 'bg-[#F9F9F9] border-[#D5D5D5] text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <span>{stone}</span>
                      {selectedStone === stone && <Check className="w-3.5 h-3.5" />}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Optional Extra Note */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-widest text-black block">
              Additional Note / Special Request
            </label>
            <input
              type="text"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder={
                isBangles
                  ? 'e.g. Bangle size 2.6, gift wrapping needed'
                  : isCharacterArt
                  ? 'e.g. Any specific quote or outfit preference'
                  : 'e.g. Favorite poem excerpt, date, or family name'
              }
              className="w-full p-2.5 bg-[#F9F9F9] border border-[#D5D5D5] rounded-xs text-xs font-medium text-black focus:outline-hidden"
            />
          </div>

          {/* Studio Policy Badge */}
          <div className="p-3 bg-[#FAF8F5] border border-[#EBE6DB] rounded-xs text-[11px] text-gray-600 space-y-1">
            <p className="font-bold text-black uppercase tracking-wider">Studio Crafting Policy:</p>
            <p>• 50% advance deposit to begin hand-weaving & crafting.</p>
            <p>• Video & photo approval sent to you on WhatsApp before dispatch.</p>
          </div>

          {/* Submit CTA */}
          <div className="pt-1">
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xs bg-[#FDE7B8] hover:bg-[#FCD79B] text-black text-xs font-bold tracking-super uppercase shadow-2xs flex items-center justify-center gap-2 transition-transform active:scale-95"
            >
              <MessageCircle className="w-4 h-4 text-[#128C7E]" />
              <span>Send Customisation to Sriwani (+91 70190 61213)</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
