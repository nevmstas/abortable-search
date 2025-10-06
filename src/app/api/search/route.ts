import { NextResponse } from "next/server";

const DESCRIPTIONS = [
  "Strategy guide for building the ultimate gaming setup.",
  "Review of the latest RPG games and character progression systems.",
  "Tips and tricks for competitive multiplayer gaming.",
];

const MOCK_DB = Array.from({ length: 60 }, (_, i) => ({
  id: String(i + 1),
  title: `Game ${i + 1}`,
  description: DESCRIPTIONS[i % DESCRIPTIONS.length],
  url: "#",
}));

// TODO: replace with real database

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").toLowerCase();

  const latency = 200 + Math.floor(Math.random() * 1000);
  await new Promise((r) => setTimeout(r, latency));
  const items = !q
    ? []
    : MOCK_DB.filter(
        (game) =>
          game.title.toLowerCase().includes(q) ||
          game.description.toLowerCase().includes(q)
      ).slice(0, 15);

  return NextResponse.json({ items });
}
