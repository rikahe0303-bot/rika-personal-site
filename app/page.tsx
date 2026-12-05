import type { Metadata } from "next";
import PlayableHome from "./components/playable-home";

export const metadata: Metadata = {
  title: "何丽江 · 内容与创作",
  description: "何丽江，也叫水水。内容策划、IP 运营与 AI 创作。认识我，看看我的项目与日常。",
  openGraph: { title: "何丽江 · 内容与创作", description: "内容策划、IP 运营与 AI 创作。项目、工具与日常。" },
};

export default function Home() {
  return <PlayableHome />;
}
