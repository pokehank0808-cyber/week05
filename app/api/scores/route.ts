import { NextResponse } from "next/server";

interface Score {
  id: string;
  name: string;
  score: number;
  createdAt: string;
}

// 模擬資料庫，儲存在記憶體中（重新啟動伺服器後會重設）
const scores: Score[] = [
  { id: "1", name: "小蜜蜂大師 🐝", score: 9800, createdAt: new Date().toISOString() },
  { id: "2", name: "蜂蜜小熊 🐻", score: 7500, createdAt: new Date().toISOString() },
  { id: "3", name: "花之仙子 🌸", score: 4300, createdAt: new Date().toISOString() },
];

// GET: 取得排行榜資料（依分數由高到低排序）
export async function GET() {
  const sortedScores = [...scores].sort((a, b) => b.score - a.score);
  return NextResponse.json(sortedScores);
}

// POST: 送出新的分數資料
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, score } = body;

    // 基礎欄位驗證
    if (!name || name.trim() === "") {
      return NextResponse.json({ error: "請輸入玩家名稱！" }, { status: 400 });
    }

    const parsedScore = Number(score);
    if (isNaN(parsedScore) || parsedScore < 0) {
      return NextResponse.json({ error: "分數必須是高於或等於 0 的數字！" }, { status: 400 });
    }

    const newScore: Score = {
      id: Math.random().toString(36).substring(2, 9),
      name: name.trim(),
      score: parsedScore,
      createdAt: new Date().toISOString(),
    };

    scores.push(newScore);

    return NextResponse.json({ success: true, data: newScore }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "伺服器處理錯誤" }, { status: 500 });
  }
}
