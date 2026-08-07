import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { REWARDS_CATALOG } from '../data/rewardsData';
import { RewardItem } from '../types';
import { ShoppingBag, Lock, History, X, Check, Edit3 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { soundService } from '../services/soundService';

export const RewardStoreView: React.FC = () => {
  const { 
    userProfile, 
    redeemReward, 
    redeemedRewards, 
    customRewardPrices, 
    updateRewardPrice, 
    isParentMode, 
    language 
  } = useApp();

  const [selectedReward, setSelectedReward] = useState<RewardItem | null>(null);
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [tempPriceInput, setTempPriceInput] = useState<number>(0);

  const getEffectivePrice = (item: RewardItem) => {
    return customRewardPrices[item.id] !== undefined ? customRewardPrices[item.id] : item.coinCost;
  };

  const handleOpenConfirmModal = (item: RewardItem) => {
    soundService.playClick();
    setSelectedReward(item);
  };

  const handleConfirmRedeem = () => {
    if (!selectedReward) return;
    const cost = getEffectivePrice(selectedReward);
    if (userProfile.coins >= cost) {
      const success = redeemReward(selectedReward);
      if (success) {
        setSelectedReward(null);
      }
    } else {
      soundService.playFail();
    }
  };

  const handleSavePrice = (rewardId: string) => {
    updateRewardPrice(rewardId, tempPriceInput);
    setEditingPriceId(null);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      
      {/* Top Banner - Your Coins Display */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950/20 to-slate-900 border border-amber-500/30 p-6 sm:p-8 rounded-3xl backdrop-blur-md shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-black uppercase tracking-widest">
            <ShoppingBag className="w-4 h-4 text-amber-400" />
            REWARD & DIPLOMA STORE
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {language === 'uz' ? "Mukofotlar va Sovg'alar Do'koni" : "Gamification Reward Store"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            {language === 'uz'
              ? "A'lo darajada bajarilgan kunlik CEFR missiyalaridan to'plangan tangalaringizni orzuingizdagi mukofotlarga almashtiring!"
              : "Exchange your hard-earned CEFR coins from completed daily missions for exclusive rewards!"}
          </p>
        </div>

        {/* Prominent Coin Balance Box */}
        <div className="bg-slate-950/90 border-2 border-amber-500/50 p-6 rounded-3xl text-center min-w-[220px] shadow-2xl shadow-amber-500/10 relative overflow-hidden group">
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-amber-500/10 rounded-full blur-xl group-hover:scale-150 transition-all duration-500" />
          <p className="text-xs uppercase font-extrabold text-amber-300 tracking-widest">
            {language === 'uz' ? "Sizning Tangalaringiz" : "Your Coins"}
          </p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="text-3xl sm:text-4xl animate-bounce">🪙</span>
            <span className="text-3xl sm:text-4xl font-black text-amber-400 font-mono tracking-tight">
              {userProfile.coins}
            </span>
          </div>
          <p className="text-[10px] text-slate-400 mt-1 font-medium">
            {language === 'uz' ? "Missiyalar orqali to'plangan" : "Earned through missions"}
          </p>
        </div>
      </div>

      {/* Choose your reward header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h2 className="text-lg font-black text-white uppercase tracking-wider flex items-center gap-2">
          <span>{language === 'uz' ? "Sovg'angizni tanlang:" : "Choose your reward:"}</span>
        </h2>
        {isParentMode && (
          <span className="text-xs text-amber-400 font-bold bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full">
            👑 Ota-ona rejimi: Narxlarni tahrirlashingiz mumkin
          </span>
        )}
      </div>

      {/* Rewards Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {REWARDS_CATALOG.map((reward) => {
          const cost = getEffectivePrice(reward);
          const canAfford = userProfile.coins >= cost;
          const needMore = cost - userProfile.coins;

          return (
            <motion.div
              key={reward.id}
              whileHover={{ scale: 1.02 }}
              className={`p-6 rounded-3xl border flex flex-col justify-between space-y-4 relative transition-all duration-300 ${
                canAfford
                  ? 'bg-slate-900/90 border-slate-800 hover:border-amber-500/50 shadow-xl'
                  : 'bg-slate-950/80 border-slate-900/80 text-slate-400'
              }`}
            >
              <div className="space-y-3">
                {/* Header Icon + Price Tag */}
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{reward.icon}</span>

                  <div className="flex items-center gap-2">
                    {/* Parent Price Edit Button */}
                    {isParentMode && (
                      <button
                        onClick={() => {
                          setEditingPriceId(reward.id);
                          setTempPriceInput(cost);
                        }}
                        className="p-1.5 rounded-lg bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 text-xs font-bold cursor-pointer"
                        title="Change coin price"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    )}

                    <span className={`px-3.5 py-1.5 rounded-full border text-xs font-black flex items-center gap-1.5 ${
                      canAfford
                        ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                        : 'bg-slate-800/80 border-slate-700 text-slate-400'
                    }`}>
                      <span>🪙</span>
                      <span className="font-mono text-sm">{cost} Coins</span>
                    </span>
                  </div>
                </div>

                {/* Edit Price Form if Parent editing */}
                {editingPriceId === reward.id ? (
                  <div className="p-3 bg-slate-950 rounded-xl border border-amber-500/40 space-y-2">
                    <label className="text-[10px] uppercase font-bold text-amber-400 block">
                      Yangi Coin narxini kiriting:
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={0}
                        value={tempPriceInput}
                        onChange={(e) => setTempPriceInput(parseInt(e.target.value) || 0)}
                        className="w-full p-1.5 bg-slate-900 border border-slate-700 rounded text-xs text-white font-mono font-bold"
                      />
                      <button
                        onClick={() => handleSavePrice(reward.id)}
                        className="p-1.5 bg-emerald-600 text-white rounded font-bold text-xs"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setEditingPriceId(null)}
                        className="p-1.5 bg-slate-800 text-slate-400 rounded font-bold text-xs"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 className="font-extrabold text-lg text-white">
                      {language === 'uz' ? reward.titleUz : reward.titleEn}
                    </h3>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      {language === 'uz' ? reward.descriptionUz : reward.descriptionEn}
                    </p>
                  </>
                )}
              </div>

              {/* Action Bottom Section */}
              <div className="pt-3 border-t border-slate-800/80 space-y-3">
                {!canAfford ? (
                  <div className="space-y-2">
                    {/* Coin Gap Breakdown */}
                    <div className="flex items-center justify-between text-xs font-mono font-bold">
                      <span className="text-slate-400 flex items-center gap-1">
                        🪙 {userProfile.coins} / {cost}
                      </span>
                      <span className="text-rose-400 text-[11px] bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                        Need {needMore} more coins
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                      <div 
                        className="bg-gradient-to-r from-amber-500 to-rose-500 h-full transition-all duration-300"
                        style={{ width: `${Math.min(100, (userProfile.coins / cost) * 100)}%` }}
                      />
                    </div>

                    <button
                      disabled
                      className="w-full py-3 rounded-2xl bg-slate-950 text-slate-500 border border-slate-800 font-extrabold text-xs flex items-center justify-center gap-2 cursor-not-allowed opacity-80"
                    >
                      <Lock className="w-3.5 h-3.5 text-slate-500" />
                      <span>🔒 {cost} Coins required</span>
                    </button>

                    <p className="text-[10px] text-slate-400 italic text-center leading-tight">
                      {language === 'uz'
                        ? `"Menga yana ${needMore} Coin kerak, demak yana missiyalar bajarishim kerak."`
                        : `"I need ${needMore} more coins, so I need to complete more daily missions!"`}
                    </p>
                  </div>
                ) : (
                  <button
                    onClick={() => handleOpenConfirmModal(reward)}
                    className="w-full py-3 rounded-2xl font-black text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10 bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 text-slate-950 hover:opacity-95 transition-all cursor-pointer transform hover:scale-[1.02]"
                  >
                    <span>🎁 Redeem for {cost} 🪙</span>
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {selectedReward && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-slate-900 border border-amber-500/40 rounded-3xl p-6 shadow-2xl space-y-6 relative"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-amber-400" />
                  <span>Redeem Reward?</span>
                </h3>
                <button
                  onClick={() => setSelectedReward(null)}
                  className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Selected Item Preview */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 text-center">
                <span className="text-5xl block">{selectedReward.icon}</span>
                <h4 className="text-xl font-black text-white">
                  {language === 'uz' ? selectedReward.titleUz : selectedReward.titleEn}
                </h4>
                <p className="text-xs text-slate-400">
                  {language === 'uz' ? selectedReward.descriptionUz : selectedReward.descriptionEn}
                </p>
              </div>

              {/* Cost & Balance Breakdown */}
              <div className="space-y-2 text-xs font-mono">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                  <span className="text-slate-400">Cost:</span>
                  <span className="font-bold text-amber-400 font-mono">🪙 {getEffectivePrice(selectedReward)}</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
                  <span className="text-slate-400">Your balance:</span>
                  <span className="font-bold text-emerald-400 font-mono">🪙 {userProfile.coins}</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30">
                  <span className="text-amber-300 font-bold">Balance after purchase:</span>
                  <span className="font-black text-amber-400 font-mono">
                    🪙 {userProfile.coins - getEffectivePrice(selectedReward)}
                  </span>
                </div>
              </div>

              {/* Confirm / Cancel Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => setSelectedReward(null)}
                  className="py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmRedeem}
                  className="py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-all shadow-lg shadow-amber-500/20 cursor-pointer"
                >
                  Confirm
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 📜 Reward History Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="space-y-1">
            <h2 className="text-lg font-black text-white flex items-center gap-2">
              <History className="w-5 h-5 text-purple-400" />
              <span>📜 Reward History</span>
            </h2>
            <p className="text-xs text-slate-400">
              {language === 'uz'
                ? "Siz xarid qilgan barcha mukofotlar va sarflangan tangalar tarixi"
                : "History of all claimed rewards and coin transactions"}
            </p>
          </div>
          <span className="text-xs font-mono font-bold px-3 py-1 bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded-full">
            {redeemedRewards.length} Items
          </span>
        </div>

        {(redeemedRewards || []).length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <ShoppingBag className="w-8 h-8 text-slate-600 mx-auto" />
            <p className="text-xs text-slate-400">
              {language === 'uz' ? "Hozircha sotib olingan mukofotlar yo'q." : "No redeemed rewards yet."}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {(redeemedRewards || []).map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-2xl bg-slate-950 border border-slate-800 gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-lg">
                    🎁
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-white">
                      {language === 'uz' ? item.titleUz : item.titleEn}
                    </h4>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                      {item.redeemedAt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 ml-auto sm:ml-0">
                  <span className="px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 font-mono font-black text-xs">
                    -{item.coinCost} Coins
                  </span>

                  <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                    item.status === 'approved' || item.status === 'claimed'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                  }`}>
                    {item.status === 'approved' || item.status === 'claimed'
                      ? (language === 'uz' ? 'Tasdiqlangan' : 'Approved')
                      : (language === 'uz' ? 'Kutilmoqda' : 'Pending')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

