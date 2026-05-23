"use client";

import { useState, useEffect } from "react";

interface Score {
  id: string;
  name: string;
  score: number;
  createdAt: string;
}

export default function Home() {
  const [scores, setScores] = useState<Score[]>([]);
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // 取得排行榜資料
  const fetchScores = async () => {
    try {
      setError("");
      const res = await fetch("/api/scores");
      if (!res.ok) {
        throw new Error("無法載入深淵排行榜資料");
      }
      const data = await res.json();
      setScores(data);
    } catch (err: any) {
      setError(err.message || "發生未知詛咒");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScores();
  }, []);

  // 送出分數
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("請輸入被詛咒的玩家名稱！");
      return;
    }
    if (!score || isNaN(Number(score)) || Number(score) < 0) {
      setError("請獻祭大於或等於 0 的靈魂分數！");
      return;
    }

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("/api/scores", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          score: Number(score),
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "獻祭失敗");
      }

      // 重設欄位並重新讀取排行榜
      setName("");
      setScore("");
      setSuccess("成功將靈魂登錄至深淵！💀");
      await fetchScores();

      // 3 秒後自動清除成功訊息
      setTimeout(() => setSuccess(""), 3000);
    } catch (err: any) {
      setError(err.message || "發生未知錯誤");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-950 via-zinc-900 to-black py-12 px-4 font-serif text-stone-300 antialiased selection:bg-red-800 selection:text-white">
      <div className="max-w-md mx-auto">
        
        {/* 暗黑風標題區 */}
        <div className="text-center mb-10 relative">
          <span className="absolute -top-8 left-12 text-3xl animate-bounce filter drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]">🦇</span>
          <span className="absolute -top-4 right-12 text-2xl animate-pulse filter drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]">🔥</span>
          
          <h1 className="text-4xl font-extrabold text-red-600 tracking-wider flex items-center justify-center gap-2 drop-shadow-[0_2px_10px_rgba(220,38,38,0.5)] uppercase">
            <span>💀</span> 煉獄小蜜蜂排行榜 <span>💀</span>
          </h1>
          <p className="text-red-500/80 mt-3 text-sm font-semibold tracking-widest font-mono">
            嗡 嗡 嗡 . . . 聽 到 深 淵 的 震 翅 聲 了 嗎 ？
          </p>
        </div>

        {/* 輸入表單區 */}
        <div className="bg-zinc-900/90 rounded-3xl p-6 shadow-2xl border-2 border-red-900/60 relative overflow-hidden mb-6 backdrop-blur-sm">
          {/* 裝飾性背景五芒星/暗黑元素 */}
          <div className="absolute -right-8 -bottom-10 text-9xl text-red-950/20 opacity-40 select-none pointer-events-none font-bold">
            ⬢
          </div>

          <h2 className="text-xl font-bold text-red-500 mb-4 flex items-center gap-2 border-b border-red-900/40 pb-2">
            🔥 獻祭你的靈魂分數
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4 relative z-10 font-sans">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-1">
                勇者 / 魔王真名 👤
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="輸入你的稱號 (例如: 墮落蜂王)"
                className="w-full px-4 py-2.5 rounded-2xl border-2 border-zinc-800 bg-zinc-950 text-stone-200 placeholder-stone-700 focus:border-red-650 focus:ring-1 focus:ring-red-600 focus:outline-none transition-colors"
                maxLength={15}
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-1">
                毀滅點數 (得分) 🎯
              </label>
              <input
                type="number"
                value={score}
                onChange={(e) => setScore(e.target.value)}
                placeholder="輸入毀滅世界的得分"
                className="w-full px-4 py-2.5 rounded-2xl border-2 border-zinc-800 bg-zinc-950 text-stone-200 placeholder-stone-700 focus:border-red-650 focus:ring-1 focus:ring-red-600 focus:outline-none transition-colors"
                min="0"
              />
            </div>

            {error && (
              <div className="text-red-400 text-sm font-bold bg-red-950/40 px-3 py-2.5 rounded-xl border border-red-900/50 flex items-center gap-1.5">
                ⚠️ 詛咒：{error}
              </div>
            )}

            {success && (
              <div className="text-orange-400 text-sm font-bold bg-orange-950/40 px-3 py-2.5 rounded-xl border border-orange-900/50 flex items-center gap-1.5 shadow-[0_0_10px_rgba(249,115,22,0.15)]">
                🔥 儀式：{success}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-red-800 to-red-600 hover:from-red-700 hover:to-red-500 text-white font-extrabold py-3.5 px-6 rounded-2xl shadow-[0_4px_20px_rgba(220,38,38,0.25)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 flex items-center justify-center gap-2 text-lg border-b-4 border-red-950 cursor-pointer uppercase tracking-wider font-serif"
            >
              {submitting ? (
                <span>正在開啟傳送門...</span>
              ) : (
                <>
                  <span>🔥 獻祭分數至深淵</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* 排行榜顯示區 */}
        <div className="bg-zinc-900/90 rounded-3xl p-6 shadow-2xl border-2 border-red-900/60 relative overflow-hidden backdrop-blur-sm">
          <h2 className="text-xl font-bold text-red-500 mb-4 flex items-center justify-between border-b border-red-900/40 pb-2">
            <span className="flex items-center gap-2">🏆 深淵骷髏排行榜</span>
            <button 
              onClick={fetchScores} 
              className="text-xs bg-red-950/60 hover:bg-red-900/60 text-red-400 border border-red-800/40 font-bold py-1 px-3 rounded-full transition-colors cursor-pointer"
            >
              🔄 重召亡魂
            </button>
          </h2>

          {loading ? (
            <div className="text-center py-8 text-stone-500 flex flex-col items-center gap-2">
              <span className="animate-spin text-2xl">💀</span>
              <p className="font-medium text-red-500/60">亡靈低語載入中...</p>
            </div>
          ) : scores.length === 0 ? (
            <div className="text-center py-8 text-stone-600">
              <p className="text-4xl mb-2">⚰️</p>
              <p className="text-sm font-medium">深淵一片死寂，快寫下你的惡名！</p>
            </div>
          ) : (
            <div className="space-y-2.5 font-sans">
              {scores.map((item, index) => {
                const isTop3 = index < 3;
                const medal = index === 0 ? "😈" : index === 1 ? "👹" : index === 2 ? "💀" : null;
                const rankTitle = index === 0 ? "【毀滅之王】" : index === 1 ? "【痛苦之王】" : index === 2 ? "【怨念之靈】" : "";
                
                return (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
                      index === 0
                        ? "bg-red-950/30 border-red-800/60 shadow-[inset_0_0_12px_rgba(220,38,38,0.15)]"
                        : index === 1
                        ? "bg-orange-950/20 border-orange-900/40"
                        : index === 2
                        ? "bg-zinc-950/80 border-stone-800"
                        : "bg-zinc-950/40 border-zinc-900/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        isTop3 ? "text-xl filter drop-shadow-[0_0_4px_rgba(239,68,68,0.5)]" : "bg-zinc-900 text-stone-500 border border-zinc-800"
                      }`}>
                        {medal || index + 1}
                      </span>
                      <div className="flex flex-col">
                        <span className={`font-bold tracking-wide ${isTop3 ? "text-red-400 text-base" : "text-stone-300 text-sm"}`}>
                          {item.name}
                        </span>
                        {rankTitle && (
                          <span className="text-[10px] text-red-500/60 font-semibold tracking-wider -mt-0.5">
                            {rankTitle}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className={`text-xl font-black font-serif ${isTop3 ? "text-red-500 drop-shadow-[0_0_6px_rgba(239,68,68,0.4)]" : "text-stone-400"}`}>
                        {item.score.toLocaleString()}
                      </span>
                      <span className="text-xs text-stone-500">點</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* 頁尾裝飾 */}
        <div className="text-center mt-6 text-xs text-red-900/60 font-semibold font-mono tracking-widest">
          ⛥ 靈魂深淵的試煉 • 毀滅終將降臨 ⛥
        </div>
      </div>
    </div>
  );
}
