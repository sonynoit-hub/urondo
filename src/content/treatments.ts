import type { PageData } from "./types";

const treatments: PageData = {
  title: "施術案内",
  description: "施術内容の一覧ページ。",
  heroTitle: "施術案内",
  heroIntro: "通院念力気功、遠隔念力施術、個別指導のご案内。",
  cards: [
    {
      title: "通院念力気功",
      body: "新中野と銀座の施術室にて、梁蔭全先生が気功施術を行います。",
      href: "/treatments/in-person"
    },
    {
      title: "遠隔念力施術",
      body: "遠方や病状で通院が難しい方に、遠隔念力気功療法で対応します。",
      href: "/treatments/remote"
    },
    {
      title: "個別指導",
      body: "梁蔭全先生による希望者への気功施術、梁気功指導、健康計画作成。",
      href: "/treatments/private-instruction"
    }
  ]
};

export default treatments;
