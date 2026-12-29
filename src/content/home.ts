import type { PageData } from "./types";

type PhilosophyContent = {
  title: string;
  statement: string;
  promises: string[];
  paragraphs: string[];
};

interface HomePageData extends PageData {
  heroLines: string[];
  philosophy: PhilosophyContent;
  programIntro: { opening: string; ending: string };
  programs: { title: string; paragraphs: string[]; href: string }[];
}

const home: HomePageData = {
  title: "ホーム",
  description: "株式会社烏龍堂の超実感気功療法と健康気功教室をご案内します。",
  heroTitle: "健康を、もっと自由に。長寿を、もっと喜びに。幸せを、もっと日常に。",
  heroLines: [
    "健康を、もっと自由に",
    "長寿を、もっと喜びに",
    "幸せを、もっと日常に"
  ],
  philosophy: {
    title: "私たちの理念",
    statement: "東方の生命の智慧を通じて、健康・長寿・幸福が調和する社会を創る。",
    promises: [
      " お茶のように、深く温かく、人の心を癒す存在であること。",
      " 龍が象徴する「見えざる気」の力で、人々の内なる生命力を呼び覚ますこと。"
    ],
    paragraphs: [
      "「烏龍堂」の名には、二つの誓いが込められています。",
      "私たちは、一人ひとりに寄り添うオーダーメイドの健康気功教室と気功療法を通じて、誰もが自らの自然治癒力に気づき、生涯にわたって心身ともに健やかに、輝き続けられるようお手伝いします。誰もが健やかに生き、長寿を喜び、日々の暮らしに幸せを感じながら人生を歩める、豊かで幸せな社会の実現を目指してまいります。"
    ]
  },
  programIntro: {
    opening: "株式会社烏龍堂は、「健康・長寿・幸福」を理念に掲げ、",
    ending: "健やかで心豊かな暮らしを支えてまいります。"
  },
  programs: [
    {
      title: "健康気功教室",
      paragraphs: [
        "東方養生思想に基づき、生涯にわたる心身の健康を育むことを目的とした気功教室を運営しています。",
        "新中野・銀座・北千住の3教室では、主任講師・梁蔭全先生および認定講師の指導のもと、道教の伝承に仏教・密教の功法を融合させた「仙道気功養生法」を学んでいただけます。",
        "深い呼吸、ゆったりとした動き、意識の集中を通じて心身の調和を図り、年齢や経験を問わず、無理なく続けられる健康習慣を身につけていただけます。"
      ],
      href: "/classes"
    },
    {
      title: "気功療法",
      paragraphs: [
        "梁蔭全先生が40年以上にわたる研究と実践を通じて、独自に体系化した「超実感気功療法」を提供しています。",
        "全身の「気」の流れを独自の方法で捉え、経穴（ツボ）や経絡に外気を送ることで、心身の調和を図り、人間が本来持つ生命力を高めることを目指しています。",
        "お一人おひとりの健康状態やご要望に合わせて、通院念力気功・遠隔念力気功・個別指導の3つのメニューをご用意しております。"
      ],
      href: "/about"
    }
  ]
};

export default home;
