import sakikoImage from "../assets/images/togawa-sakiko.PNG";
import mutsumiImage from "../assets/images/wakaba-mutsumi.JPG";
import subaruImage from "../assets/images/awa-subaru.JPG";
import ninaImage from "../assets/images/iseri-nina.JPG";
import momokaImage from "../assets/images/kawaragi-momoka.jpeg";
import ikuyoImage from "../assets/images/kita-ikuyo.PNG";

/**
 * Fixture catalogue.
 *
 * The pages now read from the API (src/api/products.js), so nothing in the
 * running app imports this. It is kept as the reference shape for the
 * endpoint contract and as seed data for the back end — if the two ever
 * disagree, this file is what the front end was written against.
 */
export const products = [
  {
    slug: "sakiko",
    name: "豊川祥子",
    status: "AVAILABLE SOON",
    price: 12800,
    stock: 3,
    image: sakikoImage,
    imageAlt: "豊川祥子モデルの靴下",
    description:
      "鍵盤に触れる指先と同じ繊細さで編み上げた一足。絹の光沢に、夜更けの稽古場の静けさを閉じ込めました。アベムジカ公式コラボレーション第一弾。",
    details: [
      ["素材", "絹 70% / 綿 25% / ポリウレタン 5%"],
      ["丈", "クルー"],
      ["サイズ", "22.0 - 25.0 cm"],
      ["生産地", "奇克蘭・浅春"],
    ],
  },
  {
    slug: "mutsumi",
    name: "若葉睦",
    status: "COLLECTION",
    price: 9800,
    stock: 12,
    image: mutsumiImage,
    imageAlt: "若葉睦モデルの靴下",
    description:
      "語らぬ人の、語らぬ足元へ。厚手の無地で、履き心地だけが主張します。長い沈黙に耐えうる耐久性。",
    details: [
      ["素材", "綿 80% / ナイロン 18% / ポリウレタン 2%"],
      ["丈", "ロング"],
      ["サイズ", "23.0 - 26.0 cm"],
      ["生産地", "奇克蘭・淡海"],
    ],
  },
  {
    slug: "subaru",
    name: "安和昴",
    status: "COLLECTION",
    price: 9800,
    stock: 7,
    image: subaruImage,
    imageAlt: "安和昴モデルの靴下",
    description:
      "舞台の照明を受けても沈まない、深い藍。足を入れた瞬間に姿勢が整う、そんな一足を目指しました。",
    details: [
      ["素材", "綿 75% / ウール 20% / ポリウレタン 5%"],
      ["丈", "クルー"],
      ["サイズ", "22.5 - 25.5 cm"],
      ["生産地", "奇克蘭・近海"],
    ],
  },
  {
    slug: "nina",
    name: "井芹仁菜",
    status: "COLLECTION",
    price: 8800,
    stock: 2,
    image: ninaImage,
    imageAlt: "井芹仁菜モデルの靴下",
    description:
      "叫びたい夜のための、丈夫な一足。何度洗っても形が崩れない。踏み鳴らしても、破れない。",
    details: [
      ["素材", "綿 85% / ナイロン 13% / ポリウレタン 2%"],
      ["丈", "ショート"],
      ["サイズ", "22.0 - 25.0 cm"],
      ["生産地", "奇克蘭・羅府"],
    ],
  },
  {
    slug: "momoka",
    name: "河原木桃香",
    status: "COMING SOON",
    price: 13800,
    stock: 0,
    image: momokaImage,
    imageAlt: "河原木桃香モデルの靴下",
    description:
      "百日漬、桃香味。汗と絹が混ざり合う、ここだけの香り。発売日は追ってお知らせいたします。",
    details: [
      ["素材", "絹 90% / ポリウレタン 10%"],
      ["丈", "クルー"],
      ["サイズ", "23.0 - 25.0 cm"],
      ["生産地", "奇克蘭・浅春"],
    ],
  },
  {
    slug: "ikuyo",
    name: "喜多郁代",
    status: "COLLECTION",
    price: 8800,
    stock: 24,
    image: ikuyoImage,
    imageAlt: "喜多郁代モデルの靴下",
    description:
      "明るい赤。履くだけで一歩前に出られる、そんな気がしてくる定番の一足。贈り物にも選ばれています。",
    details: [
      ["素材", "綿 88% / ナイロン 10% / ポリウレタン 2%"],
      ["丈", "ショート"],
      ["サイズ", "22.0 - 25.0 cm"],
      ["生産地", "奇克蘭・桑港"],
    ],
  },
];

/** Find one product by slug, or undefined when there is no match. */
export function findProductBySlug(slug) {
  return products.find((product) => product.slug === slug);
}
