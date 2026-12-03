import type { Metadata } from "next";
import CollageHome from "./components/collage-home";

export const metadata: Metadata = {
  title: "Rika 何丽江 · 把生活拼成喜欢的样子",
  description: "我是何丽江，也可以叫我水水。了解我的技能：IP 操盘与情感陪伴。认真表达，也认真倾听。",
  openGraph: { title: "Rika 何丽江 · 把生活拼成喜欢的样子", description: "我是水水，来自云南，生活在西安。认真表达，也认真倾听。" },
};

export default function Home() {
  return <CollageHome />;
}
