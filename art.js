// アートの単語: [英語, 意味, 発音記号, 例文（**〜** が単語）, 例文の訳]
// 単語と例文の音声も make-audio.js が作る
const ART = [
  {
    id: "a-line", name: "線",
    items: [
      ["thin", "細い（線）・薄い（厚み）", "θɪn", "This line is too **thin**.", "この線は細すぎる"],
      ["thick", "太い・厚い", "θɪk", "Can you make the line a little **thicker**?", "線をもう少し太くしてもらえる？"],
      ["connected", "つながっている", "kəˈnɛktɪd", "I think these lines should be **connected**.", "この線はつながっていた方がいいと思う"],
      ["broken", "途切れている", "ˈbroʊkən", "The line is **broken** here.", "ここで線が途切れている"],
      ["variation", "緩急・強弱の変化", "ˌvɛriˈeɪʃən", "The lines need more **variation**.", "線にもっと緩急がほしい"],
      ["smooth", "なめらか", "smuːð", "Can you make the curve **smoother**?", "カーブをもっとなめらかにしてもらえる？"],
      ["rough", "荒い・ガタガタ", "rʌf", "The edge is a little **rough**.", "輪郭が少しガタガタしている"],
      ["overlapping", "重なっている", "ˌoʊvɚˈlæpɪŋ", "These lines are **overlapping**.", "この線が重なっている"],
    ],
  },
  {
    id: "a-form", name: "形・バランス",
    items: [
      ["balance", "バランス", "ˈbæləns", "The **balance** is a little off.", "バランスが少しおかしい"],
      ["proportion", "比率・プロポーション", "prəˈpɔːrʃən", "The **proportions** look a little off.", "プロポーションが少しおかしく見える"],
      ["silhouette", "シルエット", "ˌsɪluˈɛt", "I like the **silhouette**.", "シルエットがいいね"],
      ["volume", "ボリューム", "ˈvɑːljuːm", "The hair needs more **volume**.", "髪にもっとボリュームがほしい"],
      ["flat", "のっぺり・平ら", "flæt", "It looks a little **flat**.", "少しのっぺりして見える"],
      ["stiff", "硬い・ぎこちない", "stɪf", "The pose looks a little **stiff**.", "ポーズが少し硬く見える"],
      ["spacing", "間隔", "ˈspeɪsɪŋ", "Can you fix the **spacing**?", "間隔を直してもらえる？"],
      ["detail", "描き込み・細部", "ˈdiːteɪl", "Can you add more **detail** here?", "ここをもっと描き込んでもらえる？"],
    ],
  },
  {
    id: "a-color", name: "色・明るさ",
    items: [
      ["light", "薄い（色）・明るい", "laɪt", "This color is too **light**.", "この色は薄すぎる"],
      ["faint", "かすか・薄すぎる", "feɪnt", "The shadow is too **faint**.", "影が薄すぎる"],
      ["pale", "淡い・青白い", "peɪl", "The skin looks a little **pale**.", "肌が少し青白く見える"],
      ["saturated", "鮮やか（彩度が高い）", "ˈsætʃəreɪtɪd", "It's too **saturated**.", "彩度が高すぎる"],
      ["dull", "くすんだ", "dʌl", "The color looks a little **dull**.", "色が少しくすんで見える"],
      ["contrast", "メリハリ・コントラスト", "ˈkɑːntræst", "Can you add more **contrast**?", "もっとメリハリをつけてもらえる？"],
      ["highlight", "ハイライト", "ˈhaɪlaɪt", "The **highlight** is too strong.", "ハイライトが強すぎる"],
      ["gradient", "グラデーション", "ˈɡreɪdiənt", "Can you make the **gradient** smoother?", "グラデーションをもっとなめらかにしてもらえる？"],
    ],
  },
  {
    id: "a-texture", name: "質感・印象",
    items: [
      ["texture", "質感", "ˈtɛkstʃɚ", "The **texture** looks good.", "質感がいいね"],
      ["glossy", "ツヤがある", "ˈɡlɑːsi", "It's a little too **glossy**.", "少しツヤが強すぎる"],
      ["matte", "マット・ツヤ消し", "mæt", "Can you make it more **matte**?", "もっとマットにしてもらえる？"],
      ["blurry", "ぼやけた", "ˈblɝːi", "It looks a little **blurry**.", "少しぼやけて見える"],
      ["sharp", "くっきり・シャープ", "ʃɑːrp", "The edge is too **sharp**.", "輪郭がくっきりしすぎている"],
      ["uneven", "ムラがある・不揃い", "ʌnˈiːvən", "The color is **uneven**.", "色にムラがある"],
      ["messy", "ごちゃごちゃ", "ˈmɛsi", "This part is a little **messy**.", "ここが少しごちゃごちゃしている"],
      ["clean", "すっきり・きれい", "kliːn", "It looks **clean**.", "すっきりして見える"],
    ],
  },
];
