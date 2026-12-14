// 新しい学習アプリは、この配列にオブジェクトを1件追加するだけで掲載できます。
const apps = [
  {
    title: "因数切り出しゲーム",
    description: "数の中から共通する因数を見つけて切り出す、ステップ式の練習ゲームです。",
    url: "https://factoring-cut.vercel.app/",
    tags: ["数学", "因数分解", "ゲーム"],
    visual: "cut",
    visualLabel: "因数を切り出そう",
    visualSub: "FACTORING CUT"
  },
  {
    title: "因数分解ダンジョン",
    description: "問題を解きながらダンジョンを進む、遊び感覚の因数分解トレーニングです。",
    url: "https://factoring-dungeon.vercel.app/",
    tags: ["数学", "因数分解", "RPG"],
    visual: "dungeon",
    visualLabel: "因数分解ダンジョン",
    visualSub: "FACTORING DUNGEON"
  },
  {
    title: "M English",
    description: "英単語ブロックを正しいレーンでキャッチしながら、ビジネス英語のSVOC語順を身につけるゲームです。",
    url: "https://m-english-psi.vercel.app/",
    tags: ["英語", "SVOC", "ビジネス英語"],
    visual: "english",
    visualLabel: "Catch the sentence",
    visualSub: "M ENGLISH"
  },
  {
    title: "りんごのぶんすう",
    description: "りんごの切り分けを見ながら、分数の意味・たし算・1をつくる感覚を学ぶアプリです。",
    url: "https://apple-fraction-problems.vercel.app/",
    tags: ["算数", "分数", "ビジュアル学習"],
    visual: "apple",
    visualLabel: "りんごで分数",
    visualSub: "APPLE FRACTIONS"
  },
  {
    title: "りんごのたしざん",
    description: "りんごを動かしながら、数が増える様子を見て足し算の意味を学ぶブラウザゲームです。",
    url: "https://apple-addition.vercel.app/",
    tags: ["算数", "足し算", "幼児向け"],
    visual: "addition",
    visualLabel: "りんごのたしざん",
    visualSub: "APPLE ADDITION"
  },
  {
    title: "九九ディフェンス",
    description: "数字を入力して敵を倒しながら、九九をゲーム感覚で身につける算数ディフェンスゲームです。",
    url: "https://make-table.vercel.app/",
    tags: ["算数", "九九", "ディフェンス"],
    visual: "table",
    visualLabel: "九九ディフェンス",
    visualSub: "MAKE TABLE"
  },
  {
    title: "Make 10 パズル",
    description: "落ちてくる数字ブロックをつなぎ、合計10を作って消していく連鎖パズルです。",
    url: "https://make10-nu.vercel.app/",
    tags: ["算数", "10の補数", "パズル"],
    visual: "make10",
    visualLabel: "MAKE 10",
    visualSub: "NUMBER PUZZLE"
  },
  {
    title: "15MATH 数学AI先生",
    description: "高校受験向け、中学数学全30単元の基礎練習アプリです。途中式もタップ入力できます。",
    url: "https://knnkanda.github.io/15MATH/",
    tags: ["数学", "高校受験", "途中式"],
    visual: "math",
    visualLabel: "数学AI先生",
    visualSub: "15MATH"
  },
  {
    title: "15equation 方程式ステップ",
    description: "方程式を一段ずつ解くステップ練習アプリです。",
    url: "https://knnkanda.github.io/15equation/",
    tags: ["数学", "方程式", "ステップ"],
    visual: "equation",
    visualLabel: "方程式ステップ",
    visualSub: "15EQUATION"
  },
  {
    title: "九九因数フラッシュ",
    description: "数値を見て九九の因数パターンが浮かぶゲームです。出た数になる九九表のマスを全部タップします。",
    url: "https://knnkanda.github.io/15kuku-factor/",
    tags: ["算数", "九九", "因数"],
    visual: "kuku",
    visualLabel: "九九因数フラッシュ",
    visualSub: "KUKU FACTOR"
  },
  {
    title: "立体の表面積ナビ",
    description: "底面積・側面積・表面積・容積を図形で理解する学習アプリです。ヒントで公式も覚えられます。",
    url: "https://knnkanda.github.io/solid-geometry/",
    tags: ["数学", "立体", "表面積"],
    visual: "solid",
    visualLabel: "立体の表面積ナビ",
    visualSub: "SOLID GEOMETRY"
  },
  {
    title: "18factorization 因数分解ナンプレ",
    description: "素因数分解や因数分解のヒントで解くナンプレです。4×4から9×9まであります。",
    url: "https://knnkanda.github.io/18factorization/",
    tags: ["数学", "因数分解", "ナンプレ"],
    visual: "nanpure",
    visualLabel: "因数分解ナンプレ",
    visualSub: "18FACTORIZATION"
  },
  {
    title: "オーダーブロック・ファースト",
    description: "数の順序とブロックの感覚を育てる学習アプリです。",
    url: "https://knnkanda.github.io/order-block-first/",
    tags: ["算数", "順序", "ブロック"],
    visual: "order",
    visualLabel: "オーダーブロック・ファースト",
    visualSub: "ORDER BLOCK FIRST"
  },
  {
    title: "オーダーブロック",
    description: "ブロックで数の順序とまとまりを学ぶアプリです。",
    url: "https://knnkanda.github.io/order-blocks/",
    tags: ["算数", "順序", "ブロック"],
    visual: "blocks",
    visualLabel: "オーダーブロック",
    visualSub: "ORDER BLOCKS"
  },
  {
    title: "19othello 対決オセロ",
    description: "スマートフォンで白黒交代に打つ対決オセロです。最後にシェアも計算します。",
    url: "https://knnkanda.github.io/19othello/",
    tags: ["ゲーム", "オセロ", "割合"],
    visual: "othello",
    visualLabel: "対決オセロ",
    visualSub: "19OTHELLO"
  },
  {
    title: "20gomoku 対決五目並べ",
    description: "スマートフォンで白黒交代に打つ五目並べです。最後にシェアも計算します。",
    url: "https://knnkanda.github.io/20gomoku/",
    tags: ["ゲーム", "五目並べ", "割合"],
    visual: "gomoku",
    visualLabel: "対決五目並べ",
    visualSub: "20GOMOKU"
  },
  {
    title: "21dots 陣取りドット",
    description: "線を引いて四角を囲む陣取りゲームです。最後にシェアも計算します。",
    url: "https://knnkanda.github.io/21dots/",
    tags: ["ゲーム", "陣取り", "割合"],
    visual: "dots",
    visualLabel: "陣取りドット",
    visualSub: "21DOTS"
  }
];
