// 自分の内容に書き換えるのは、基本的にこのファイルだけです。
// 写真は Unsplash の写真ID（photo-...）を差し替えるだけで変えられます。

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2400&q=80`;

export type Photo = { src: string; alt: string };

export const photos = {
  hero: { src: unsplash("photo-1507525428034-b723cf961d3e"), alt: "ターコイズブルーの海" },
  circuit: { src: unsplash("photo-1518770660439-4636190af475"), alt: "回路基板のクローズアップ" },
  portrait: { src: unsplash("photo-1620416265040-cc777cad1883"), alt: "ポートレート" },
  globe: { src: unsplash("photo-1451187580459-43490279c0fa"), alt: "ネットワークでつながる地球" },
} satisfies Record<string, Photo>;

export const profile = {
  name: "Mikoto Nakamura",
  nameJa: "中村 命音",
  role: "AI Engineer",
  year: "2026",
  heroLead:
    "好奇心で飛び込み、過集中で形にする。苦手な管理からも逃げずに、作って乗り越える。",
  email: "ktc26a31k0003@edu.kyoto-tech.ac.jp",
  socials: [
    { label: "GITHUB", href: "https://github.com/Mikoto-Heartbeat" },
  ],
} as const;

// サイトのページ（ルート）。LiquidNav と遷移演出がこの並びを使う
export const navItems = [
  { href: "/", label: "Home" },
  { href: "/traits", label: "Traits" },
  { href: "/works", label: "Selected Works" },
  { href: "/skills", label: "Skills" },
  { href: "/activities", label: "Activities" },
  { href: "/contact", label: "Contact" },
] as const;

export type NavHref = (typeof navItems)[number]["href"];

export const aboutParagraphs = [
  "京都デザイン&テクノロジー専門学校で、AIエンジニアを目指して学んでいます。企業プロジェクト、自作アプリ、学校行事と、気になったものにはまず手を挙げるタイプです。",
  "一度集中すると止まらない反面、予定やタスクの管理は大の苦手。だからこそ目をそらさず、苦手と正面から向き合ってきました。自分が続けられる仕組みを考え、管理アプリを作り、やり方そのものを変えて乗り越える。弱点も、つくる理由になると思っています。",
];

export const stats = [
  { value: "2", label: "企業PJ" },
  { value: "3", label: "自作アプリ" },
  { value: "2", label: "学校行事" },
] as const;

// 人柄の4つの特徴。evidence に Works の作品 id を入れると、カードから該当作品へ飛べます。
export type TraitId = "challenge" | "focus" | "manage" | "curiosity";

export type Trait = {
  id: TraitId;
  no: string;
  name: string;
  en: string;
  text: string;
  evidence: string[];
};

// ケーススタディ（Works のパネルで「課題・工夫・結果」の順に表示）
export type CaseStudy = {
  challenge: string;
  approach: string;
  result: string;
};

export type Project = {
  id: string;
  num: string;
  title: string;
  jp: string;
  description: string;
  tags: string[];
  traits: TraitId[];
  photo: Photo;
  caseStudy: CaseStudy;
  // パネル内に埋め込む体験デモ（"future-self" = 未来の自分と話す）
  demo?: "future-self";
};

export const projects: Project[] = [
  {
    id: "microsoft",
    num: "01",
    title: "Microsoft企業プロジェクト",
    jp: "薬の読み上げアシスト",
    description:
      "視覚が弱った高齢者向けのアプリ。薬の箱を画像認識し、何の薬かを Azure Speech で音声で伝えます。",
    tags: ["Azure Speech", "画像認識", "アクセシビリティ"],
    traits: ["challenge", "curiosity"],
    photo: { src:"/images/Eyesapo.png", alt: "アイサポ" },
    caseStudy: {
      challenge: "視覚が弱った高齢者は、手元の薬が何の薬なのかを一人で確かめるのが難しい。",
      approach: "薬の箱を画像認識で読み取り、何の薬かを Azure Speech で音声にして伝える流れを組み立てました。",
      result: "画面の文字を読まなくても、手元の薬を自分で確かめられるアプリとして形にしました。",
    },
  },
  {
    id: "nke",
    num: "02",
    title: "NKE企業プロジェクト",
    jp: "育児 × 人工筋肉",
    description:
      "人工筋肉「エアサポ」を、子育ての負担を軽くするために使えないか。触ったことのない分野でしたが、調べて試すところから企画を形にしました。",
    tags: ["人工筋肉", "プロトタイピング", "企画"],
    traits: ["challenge", "curiosity"],
    photo: { src: "/images/NKE.png", alt: "母と子ども" },
    caseStudy: {
      challenge: "人工筋肉エアサポの用途は BtoB 向けに限られていて、一般の消費者には合っていなかった。",
      approach: "技術を調べて試し、子育ての場面と照らし合わせて、「育児 × エアサポ」という使い方を提案しました。",
      result: "一般の家庭に届く使い道として、提案できる企画の形までまとめきりました。",
    },
  },
  {
    id: "dia",
    num: "03",
    title: "Quick Diaries",
    jp: "クイックダイアリーズ — 管理・継続サポートアプリ",
    description:
      "授業「Python基礎」で制作。管理と継続を支えるアプリで、オリジナルキャラクター「ダイア」が毎日の記録に伴走します。",
    tags: ["Python", "管理・継続", "キャラクター"],
    traits: ["manage", "focus"],
    photo: { src: "/images/Dia-CharacterSeat.png", alt: "Dia" },
    caseStudy: {
      challenge: "予定やタスクの管理が苦手で、どんな管理方法も続かなかった。",
      approach: "一人だと続かないなら、隣で見守る相棒を作ればいい。オリジナルキャラ「ダイア」が伴走し、記録と継続を支える仕組みにしました。",
      result: "苦手な自分が使い続けられることを物差しに、管理と継続を支えるアプリとして形にしました。",
    },
  },
  {
    id: "review-quest",
    num: "04",
    title: "復習クエスト",
    jp: "復習をゲームにする学習アプリ",
    description:
      "授業「UI/UX基礎」で制作。.txt や .md のノートを入れるだけで、公開情報と半自動で照合した正しい問題集を作れる、完全無料の学習アプリです。",
    tags: ["UI/UX", "学習支援", "完全無料"],
    traits: ["manage", "focus"],
    photo: { src: "/images/hukusyu-kuesuto.png", alt: "復習クエスト" },
    caseStudy: {
      challenge: "企業プロジェクトに時間を取られ、授業の復習に使える時間が足りなかった。",
      approach: ".txt / .md のノートを投入すると、内容を公開情報と半自動で照合し、正しい問題集を生成する仕組みにしました。",
      result: "短い時間でも復習を回せる学習アプリを、誰でも使える完全無料の形で完成させました。",
    },
  },
  {
    id: "lost-archive",
    num: "05",
    title: "ビューティフルアーカイブ",
    jp: "セキュリティ謎解きゲーム",
    description:
      "個人制作。不思議なダンジョン風のゲームを進みながら、実際のセキュリティ上の脅威に向き合います。興味から調べ始めたら止まらなくなり、そのまま作品になりました。",
    tags: ["セキュリティ", "ゲーム制作", "個人制作"],
    traits: ["curiosity", "focus"],
    photo: { src: "/images/Beautiful-Archive.png", alt: "ビューティフルアーカイブ" },
    caseStudy: {
      challenge: "セキュリティが大切だと言われても、自分ごととして実感できなかった。",
      approach: "不思議なダンジョン風のゲームに、実際にある脅威を仕掛けとして落とし込み、遊びながら向き合える構成にしました。",
      result: "興味から調べ始めたテーマを、人に遊んでもらえるゲーム作品として完成させました。",
    },
  },
  {
    id: "web-portfolio",
    num: "06",
    title: "Web基礎 ポートフォリオ",
    jp: "ポートフォリオサイト制作（授業課題）",
    description:
      "授業「Web基礎」で制作。「自分という人間」を証明するため、学校生活での活動を裏付けとして掲載したサイトです。未来の自分と話せる FutureSelf には Gemini API を実装しました。",
    tags: ["Next.js", "Gemini API", "GSAP"],
    traits: ["challenge", "focus"],
    photo: { src: "/images/portfolio.png", alt: "ポートフォリオサイト" },
    caseStudy: {
      challenge: "作品を並べるだけでは、「自分という人間」までは伝わらない。",
      approach:
        "学校生活での活動を裏付けとして掲載。FutureSelf は Gemini API で実装し、話し相手の内面を掘り下げるよう指示しました。",
      result: "見るだけでなく、話すことで使う人自身の内面にも触れられるサイトになりました。下で実際に試せます。",
    },
    demo: "future-self",
  },
];

export const traits: Trait[] = [
  {
    id: "challenge",
    no: "01",
    name: "何事にも挑戦する",
    en: "Challenge",
    text: "知らない分野でも、まず手を挙げる。企業プロジェクトも学校行事も、やったことがないから引き受けてきました。",
    evidence: ["microsoft", "nke"],
  },
  {
    id: "focus",
    no: "02",
    name: "過集中",
    en: "Deep Focus",
    text: "一度ハマると、時間を忘れて止まらない。その集中力で、作品を一気に形まで持っていきます。",
    evidence: ["lost-archive", "review-quest"],
  },
  {
    id: "manage",
    no: "03",
    name: "管理が苦手、だから作る",
    en: "Build to Overcome",
    text: "予定やタスクの管理は大の苦手。だからこそ逃げずに向き合い、自分が続けられる管理アプリを作って乗り越えてきました。",
    evidence: ["dia", "review-quest"],
  },
  {
    id: "curiosity",
    no: "04",
    name: "好奇心",
    en: "Curiosity",
    text: "「なんでだろう」から調べ始めて、気づけば作っている。人工筋肉もセキュリティも、入口は好奇心でした。",
    evidence: ["nke", "lost-archive"],
  },
];

// 作品 id からタイトル の引き当て用（Traits カードの根拠表示で使う）
export const projectTitleById: Record<string, string> = Object.fromEntries(
  projects.map((p) => [p.id, p.title]),
);

// 特徴 id から表示名 の引き当て用（Works の特徴タグで使う）
export const traitNameById: Record<TraitId, string> = Object.fromEntries(
  traits.map((t) => [t.id, t.name]),
) as Record<TraitId, string>;

export const quote = {
  lead: "苦手は、",
  strong: "作って乗り越える。",
  rest: "弱点があるから、つくる理由が生まれる。",
  cite: "MY PRINCIPLE",
  ghost: "CHALLENGE — FOCUS — BUILD — CURIOSITY —",
};

export const skillWords = [
  "Python",
  "TypeScript",
  "React",
  "Next.js",
  "Gemini API",
  "Azure Speech",
  "Data Science",
  "UI/UX",
] as const;

export const skills = [
  {
    no: "01",
    title: "AI × Product",
    text: "Gemini や Azure Speech などのAIを、毎日使えるアプリの機能として組み込みます。",
  },
  {
    no: "02",
    title: "Web Frontend",
    text: "Next.js / React / TypeScript で、動きのある画面からデータの流れまで一人で作ります。",
  },
  {
    no: "03",
    title: "Prototype First",
    text: "まず動くものを作って、自分や周りで使って直す。その繰り返しで形にしていきます。",
  },
] as const;

export const activities = [
  {
    label: "Company Project",
    title: "Microsoft企業プロジェクト",
    org: "京都デザイン&テクノロジー専門学校",
    text: "視覚が弱った高齢者向けに、薬の箱を画像認識し、何の薬かを Azure Speech で音声で伝えるアプリを制作しました。",
  },
  {
    label: "Company Project",
    title: "NKE企業プロジェクト",
    org: "京都デザイン&テクノロジー専門学校",
    text: "BtoB 向けに限られていた人工筋肉エアサポを、一般の家庭でも使えるよう「育児 × エアサポ」として提案しました。",
  },
  {
    label: "Coursework",
    title: "授業での制作",
    org: "京都デザイン&テクノロジー専門学校",
    text: "Python基礎 / UI/UX基礎 / Web基礎",
  },
  {
    label: "Sports Fest",
    title: "スポーツフェス 実行委員",
    org: "京都デザイン&テクノロジー専門学校",
    text: "目標は開催を成功させること。チーム全体を見渡すことや、効率的な議題の選び方に苦労しながらも、最後まで運営をやりきりました。管理の苦手さと正面から向き合った経験です。",
  },
  {
    label: "School Festival",
    title: "文化祭 授業講師",
    org: "京都デザイン&テクノロジー専門学校",
    text: "パスワード管理講座を計4回担当（平均5人程度）。「パスワードクラッカーになろう」のフィッシングの種明かしが、講座の山場でした。",
  },
] as const;
