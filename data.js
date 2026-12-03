// 國小三年級復習低年級（一、二年級）國字形近字教材資料庫
window.HANZI_DATA = {
  CATEGORIES: [
    { id: "all", name: "🌟 綜合大挑戰", desc: "混合所有低年級必考形近字" },
    { id: "stroke", name: "✏️ 加減一筆變新字", desc: "大太犬、木本末、牛午、白百自" },
    { id: "twins", name: "👯 長得好像雙胞胎", desc: "己已巳、土士、人入、鳥烏、免兔" },
    { id: "radical", name: "🧩 部首大變身", desc: "青家族、包家族、巴家族、馬家族" },
    { id: "homophone", name: "🔔 同音又形近", desc: "在再、做作、坐座、象像、近進" },
    { id: "sides", name: "👀 左右偏旁看仔細", desc: "買賣、喝渴、拔撥、問聞、跳桃逃" }
  ],

  FAMILIES: [
    {
      id: "ji-yi-si",
      category: "twins",
      grade: "一、二年級",
      title: "己 ／ 已 ／ 巳",
      mnemonic: "口訣：張大嘴巴是「己」，半開門兒是「已」，關緊大門是「巳」。",
      chars: [
        {
          char: "己",
          zhuyin: "ㄐㄧˇ",
          radical: "己部",
          diff: "左邊豎彎鉤完全不封口",
          words: ["自己", "知己", "克己"],
          sentence: "自己的書包要自己整理。"
        },
        {
          char: "已",
          zhuyin: "ㄧˇ",
          radical: "己部",
          diff: "左邊出頭一半（半閉）",
          words: ["已經", "而已", "不已"],
          sentence: "弟弟已經學會自己綁鞋帶了。"
        },
        {
          char: "巳",
          zhuyin: "ㄙˋ",
          radical: "己部",
          diff: "左邊完全封起來不留口",
          words: ["巳時", "辛巳"],
          sentence: "古時候把早上九點到十一點叫做「巳時」。"
        }
      ]
    },
    {
      id: "tu-shi",
      category: "twins",
      grade: "一年級",
      title: "土 ／ 士",
      mnemonic: "口訣：泥「土」踩在腳底下，下面那一橫比較長；戰「士」肩膀寬寬的，上面那一橫比較長。",
      chars: [
        {
          char: "土",
          zhuyin: "ㄊㄨˇ",
          radical: "土部",
          diff: "上短下長",
          words: ["泥土", "土地", "國土"],
          sentence: "小樹苗在鬆軟的泥土裡慢慢長大。"
        },
        {
          char: "士",
          zhuyin: "ㄕˋ",
          radical: "士部",
          diff: "上長下短",
          words: ["戰士", "護士", "博士"],
          sentence: "溫柔的護士阿姨幫我貼好OK繃。"
        }
      ]
    },
    {
      id: "wei-mo",
      category: "twins",
      grade: "二年級",
      title: "未 ／ 末",
      mnemonic: "口訣：「未」來還沒長大，上面那一橫比較短；期「末」走到最後了，上面那一橫長長的。",
      chars: [
        {
          char: "未",
          zhuyin: "ㄨㄟˋ",
          radical: "木部",
          diff: "上橫短、下橫長",
          words: ["未來", "未知", "從未"],
          sentence: "我希望未來能成為一位厲害的科學家。"
        },
        {
          char: "末",
          zhuyin: "ㄇㄛˋ",
          radical: "木部",
          diff: "上橫長、下橫短",
          words: ["期末", "周末", "末班車"],
          sentence: "這個周末全家要一起去動物園。"
        }
      ]
    },
    {
      id: "da-tai-quan",
      category: "stroke",
      grade: "一年級",
      title: "大 ／ 太 ／ 犬",
      mnemonic: "口訣：「大」下面多一點變成「太」陽；「大」右上角多一點像狗狗耳朵，就是「犬」。",
      chars: [
        {
          char: "大",
          zhuyin: "ㄉㄚˋ",
          radical: "大部",
          diff: "沒有點，像人張開雙手",
          words: ["大人", "大小", "大家"],
          sentence: "大家一起在操場上玩遊戲。"
        },
        {
          char: "太",
          zhuyin: "ㄊㄞˋ",
          radical: "大部",
          diff: "下面多一點",
          words: ["太陽", "太空", "太好了"],
          sentence: "今天太陽公公露出燦爛的笑容。"
        },
        {
          char: "犬",
          zhuyin: "ㄑㄩㄢˇ",
          radical: "犬部",
          diff: "右上方多一點",
          words: ["小犬", "導盲犬", "警犬"],
          sentence: "聰明的導盲犬會帶著主人安全過馬路。"
        }
      ]
    },
    {
      id: "niu-wu",
      category: "stroke",
      grade: "一年級",
      title: "牛 ／ 午",
      mnemonic: "口訣：小「牛」頭上有兩隻角，中間那一豎有出頭；中「午」太陽在頭頂，中間不出頭。",
      chars: [
        {
          char: "牛",
          zhuyin: "ㄋㄧㄡˊ",
          radical: "牛部",
          diff: "中間一豎往上出頭",
          words: ["小牛", "牛奶", "水牛"],
          sentence: "每天早上喝一杯鮮牛奶很有營養。"
        },
        {
          char: "午",
          zhuyin: "ㄨˇ",
          radical: "十部",
          diff: "中間一豎不出頭",
          words: ["中午", "午餐", "上午"],
          sentence: "中午吃飽飯後，大家要安靜午休。"
        }
      ]
    },
    {
      id: "mu-ben-he",
      category: "stroke",
      grade: "一年級",
      title: "木 ／ 本 ／ 禾",
      mnemonic: "口訣：「木」下面畫一橫代表樹根就是「本」；「木」頭上多一撇像稻穗垂下就是「禾」。",
      chars: [
        {
          char: "木",
          zhuyin: "ㄇㄨˋ",
          radical: "木部",
          diff: "基本樹形（一橫一豎一撇一捺）",
          words: ["木頭", "樹木", "積木"],
          sentence: "弟弟最喜歡用彩色積木蓋城堡。"
        },
        {
          char: "本",
          zhuyin: "ㄅㄣˇ",
          radical: "木部",
          diff: "下面多一短橫",
          words: ["課本", "本來", "筆記本"],
          sentence: "上課前要把國語課本放在桌上。"
        },
        {
          char: "禾",
          zhuyin: "ㄏㄜˊ",
          radical: "禾部",
          diff: "上面多一平撇",
          words: ["禾苗", "稻禾"],
          sentence: "田裡綠油油的禾苗正在迎風搖擺。"
        }
      ]
    },
    {
      id: "bai-bai-zi",
      category: "stroke",
      grade: "一、二年級",
      title: "白 ／ 百 ／ 自",
      mnemonic: "口訣：「白」天白雲只有一橫；「百」元上面多一橫「一」；「自」己的鼻子裡面有兩橫。",
      chars: [
        {
          char: "白",
          zhuyin: "ㄅㄞˊ",
          radical: "白部",
          diff: "裡面一橫，上面一撇",
          words: ["白色", "白雲", "明白"],
          sentence: "藍藍的天空飄著幾朵棉花糖般的白雲。"
        },
        {
          char: "百",
          zhuyin: "ㄅㄞˇ",
          radical: "白部",
          diff: "「白」字頂端多一長橫",
          words: ["一百", "百貨", "百萬"],
          sentence: "這本故事書剛好有一百頁。"
        },
        {
          char: "自",
          zhuyin: "ㄗˋ",
          radical: "自部",
          diff: "框框裡面有兩橫",
          words: ["自己", "自由", "自然"],
          sentence: "我能自己把書桌收拾得整整齊齊。"
        }
      ]
    },
    {
      id: "ren-ru-ba",
      category: "twins",
      grade: "一年級",
      title: "人 ／ 入 ／ 八",
      mnemonic: "口訣：「人」字左撇高、「入」字右捺高，「八」字兩筆分開不牽手。",
      chars: [
        {
          char: "人",
          zhuyin: "ㄖㄣˊ",
          radical: "人部",
          diff: "左撇在上、右捺靠著撇",
          words: ["大人", "好人", "人們"],
          sentence: "公園裡有很多人在散步。"
        },
        {
          char: "入",
          zhuyin: "ㄖㄨˋ",
          radical: "入部",
          diff: "右捺壓在左撇上面",
          words: ["進入", "入口", "加入"],
          sentence: "請從圖書館的大門入口進入。"
        },
        {
          char: "八",
          zhuyin: "ㄅㄚ",
          radical: "八部",
          diff: "左撇右捺分開不連接",
          words: ["八個", "八方", "八月"],
          sentence: "籃子裡總共有八顆紅通通的蘋果。"
        }
      ]
    },
    {
      id: "niao-wu-tu-mian",
      category: "twins",
      grade: "一、二年級",
      title: "鳥 ／ 烏 與 兔 ／ 免",
      mnemonic: "口訣：小「鳥」看得到眼睛（有一點），「烏」鴉太黑看不到眼睛（沒有點）；「兔」子有短尾巴（有一點），「免」費沒有尾巴！",
      chars: [
        {
          char: "鳥",
          zhuyin: "ㄋㄧㄠˇ",
          radical: "鳥部",
          diff: "頭裡面有一點（眼睛）",
          words: ["小鳥", "飛鳥", "白鷺鷥鳥"],
          sentence: "清晨時，樹枝上的小鳥嘰嘰喳喳地唱歌。"
        },
        {
          char: "烏",
          zhuyin: "ㄨ",
          radical: "火部",
          diff: "裡面少了一點",
          words: ["烏雲", "烏鴉", "烏龜"],
          sentence: "天邊飄來一大片烏雲，可能快下雨了。"
        },
        {
          char: "兔",
          zhuyin: "ㄊㄨˋ",
          radical: "儿部",
          diff: "右下角多一點（兔尾巴）",
          words: ["兔子", "白兔", "龜兔賽跑"],
          sentence: "草地上有隻雪白的小兔子在跳來跳去。"
        },
        {
          char: "免",
          zhuyin: "ㄇㄧㄢˇ",
          radical: "儿部",
          diff: "右下角沒有點",
          words: ["免費", "避免", "難免"],
          sentence: "小朋友憑學生證可以免費參觀展覽。"
        }
      ]
    },
    {
      id: "qing-family",
      category: "radical",
      grade: "一、二年級",
      title: "青家族：請／清／晴／情／睛",
      mnemonic: "口訣：有「言」才「請」客，有「水」才「清」澈，有「日」才放「晴」，有「心」才有「情」，有「目」才是眼「睛」。",
      chars: [
        {
          char: "請",
          zhuyin: "ㄑㄧㄥˇ",
          radical: "言部",
          diff: "言字旁：說話禮貌",
          words: ["請問", "請坐", "邀請"],
          sentence: "請問圖書館要怎麼走呢？"
        },
        {
          char: "清",
          zhuyin: "ㄑㄧㄥ",
          radical: "水部",
          diff: "三點水：跟水有關",
          words: ["清水", "清楚", "清晨"],
          sentence: "溪水非常清澈，看得到小魚游來游去。"
        },
        {
          char: "晴",
          zhuyin: "ㄑㄧㄥˊ",
          radical: "日部",
          diff: "日字旁：跟太陽有關",
          words: ["晴天", "放晴", "晴朗"],
          sentence: "雨過天晴後，天空出現美麗的彩虹。"
        },
        {
          char: "情",
          zhuyin: "ㄑㄧㄥˊ",
          radical: "心部",
          diff: "豎心旁：跟心意感受有關",
          words: ["心情", "事情", "友情"],
          sentence: "收到好朋友的生日卡片，我心情很開心。"
        },
        {
          char: "睛",
          zhuyin: "ㄐㄧㄥ",
          radical: "目部",
          diff: "目字旁：跟眼睛有關",
          words: ["眼睛", "目不轉睛"],
          sentence: "看書的時候要保持距離，保護眼睛。"
        }
      ]
    },
    {
      id: "bao-family",
      category: "radical",
      grade: "一、二年級",
      title: "包家族：抱／跑／泡／飽",
      mnemonic: "口訣：用「手」來擁「抱」，用「足」來賽「跑」，有「水」吹「泡」泡，有「食」才吃「飽」。",
      chars: [
        {
          char: "抱",
          zhuyin: "ㄅㄠˋ",
          radical: "手部",
          diff: "提手旁：手的動作",
          words: ["擁抱", "抱緊", "抱歉"],
          sentence: "放學回家時，我給媽媽一個大大的擁抱。"
        },
        {
          char: "跑",
          zhuyin: "ㄆㄠˇ",
          radical: "足部",
          diff: "足字旁：腳的動作",
          words: ["跑步", "賽跑", "快跑"],
          sentence: "運動會的大隊接力比賽，大家努力向前跑。"
        },
        {
          char: "泡",
          zhuyin: "ㄆㄠˋ",
          radical: "水部",
          diff: "三點水：跟水有關",
          words: ["泡泡", "泡茶", "泡沫"],
          sentence: "妹妹最喜歡在公園追著七彩泡泡。"
        },
        {
          char: "飽",
          zhuyin: "ㄅㄠˇ",
          radical: "食部",
          diff: "食字旁：跟吃東西有關",
          words: ["吃飽", "飽滿", "溫飽"],
          sentence: "午餐的排骨飯真香，我吃得好飽喔！"
        }
      ]
    },
    {
      id: "ba-ma-family",
      category: "radical",
      grade: "一年級",
      title: "巴與馬家族：爸／把／爬／媽／嗎／螞",
      mnemonic: "口訣：「父」是「爸」爸，用「手」「把」住，用「爪」往上「爬」；「女」是「媽」媽，用「口」問好「嗎」，小「虫」是「螞」蟻。",
      chars: [
        {
          char: "爸",
          zhuyin: "ㄅㄚˋ",
          radical: "父部",
          diff: "父字頭：指父親",
          words: ["爸爸", "老爸"],
          sentence: "爸爸每天騎腳踏車送我去上學。"
        },
        {
          char: "把",
          zhuyin: "ㄅㄚˇ",
          radical: "手部",
          diff: "提手旁：拿著或量詞",
          words: ["一把傘", "把手", "把握"],
          sentence: "下雨天出門別忘了帶一把雨傘。"
        },
        {
          char: "爬",
          zhuyin: "ㄆㄚˊ",
          radical: "爪部",
          diff: "爪字旁：手腳並用",
          words: ["爬山", "爬行", "爬樹"],
          sentence: "假日時我們常常去家附近的步道爬山。"
        },
        {
          char: "媽",
          zhuyin: "ㄇㄚ",
          radical: "女部",
          diff: "女字旁：指母親",
          words: ["媽媽", "姑媽"],
          sentence: "媽媽煮的玉米濃湯是全世界最好喝的！"
        },
        {
          char: "嗎",
          zhuyin: "ㄇㄚ˙",
          radical: "口部",
          diff: "口字旁：疑問語氣詞",
          words: ["好嗎", "對嗎", "是嗎"],
          sentence: "這題數學你會算了嗎？"
        },
        {
          char: "螞",
          zhuyin: "ㄇㄚˇ",
          radical: "虫部",
          diff: "虫字旁：小昆蟲",
          words: ["螞蟻"],
          sentence: "一群小螞蟻正在齊心協力搬運餅乾屑。"
        }
      ]
    },
    {
      id: "zai-zai",
      category: "homophone",
      grade: "一、二年級",
      title: "在 ／ 再",
      mnemonic: "口訣：有「土」的「在」表示地點或正在做某事；「再」表示「又一次、第二次」，像是再見、再來一次！",
      chars: [
        {
          char: "在",
          zhuyin: "ㄗㄞˋ",
          radical: "土部",
          diff: "表示地方、時間或正在進行",
          words: ["現在", "在家", "存在"],
          sentence: "小貓現在正在沙發上睡午覺。"
        },
        {
          char: "再",
          zhuyin: "ㄗㄞˋ",
          radical: "冂部",
          diff: "表示重複、又一次或更進一步",
          words: ["再見", "再來", "再次"],
          sentence: "這首兒歌好好聽，請再唱一次給我聽。"
        }
      ]
    },
    {
      id: "zuo-zuo",
      category: "homophone",
      grade: "二年級",
      title: "做 ／ 作 與 坐 ／ 座",
      mnemonic: "口訣：動手「做」事、「做」美勞；寫「作」業、「作」文。「坐」下是動作（兩人在土上），「座」位有房子（广）當位子！",
      chars: [
        {
          char: "做",
          zhuyin: "ㄗㄨㄛˋ",
          radical: "人部",
          diff: "偏重實際動手去做",
          words: ["做事", "做飯", "做夢"],
          sentence: "美術課時，老師教大家做紙飛機。"
        },
        {
          char: "作",
          zhuyin: "ㄗㄨㄛˋ",
          radical: "人部",
          diff: "寫作業、文章、工作、作品",
          words: ["作業", "作文", "工作"],
          sentence: "我每天回家都會先把功課作業寫完。"
        },
        {
          char: "坐",
          zhuyin: "ㄗㄨㄛˋ",
          radical: "土部",
          diff: "兩人坐在土上（動作）",
          words: ["坐下", "坐車", "請坐"],
          sentence: "公車來了，請依序排隊上車坐好。"
        },
        {
          char: "座",
          zhuyin: "ㄗㄨㄛˋ",
          radical: "广部",
          diff: "有「广」像屋頂（名詞／量詞）",
          words: ["座位", "讓座", "一座山"],
          sentence: "看見老奶奶上車，我主動讓出座位。"
        }
      ]
    },
    {
      id: "xiang-jin-qi",
      category: "homophone",
      grade: "二年級",
      title: "象／像、近／進、氣／汽",
      mnemonic: "口訣：動物大「象」，長得「像」人要有「人」旁；遠「近」用距離，「進」入往前走；水「汽」車要加水，生「氣」空「氣」不用水！",
      chars: [
        {
          char: "象",
          zhuyin: "ㄒㄧㄤˋ",
          radical: "豕部",
          diff: "沒有人字旁，大象、現象",
          words: ["大象", "氣象", "印象"],
          sentence: "大象用長長的鼻子捲起香蕉來吃。"
        },
        {
          char: "像",
          zhuyin: "ㄒㄧㄤˋ",
          radical: "人部",
          diff: "有人字旁，好像、畫像",
          words: ["好像", "畫像", "照像機"],
          sentence: "天上的白雲看起來好像一隻綿羊。"
        },
        {
          char: "近",
          zhuyin: "ㄐㄧㄣˋ",
          radical: "辵部",
          diff: "裡面是「斤」，指距離不遠",
          words: ["附近", "遠近", "最近"],
          sentence: "我家附近新開了一家漂亮的書店。"
        },
        {
          char: "進",
          zhuyin: "ㄐㄧㄣˋ",
          radical: "辵部",
          diff: "裡面是「隹」，指走進去、向前",
          words: ["進入", "進步", "前進"],
          sentence: "只要每天多練習，成績就會慢慢進步。"
        },
        {
          char: "氣",
          zhuyin: "ㄑㄧˋ",
          radical: "气部",
          diff: "沒有三點水，空氣、情緒",
          words: ["空氣", "生氣", "力氣"],
          sentence: "早上爬山時，山上的空氣特別清新。"
        },
        {
          char: "汽",
          zhuyin: "ㄑㄧˋ",
          radical: "水部",
          diff: "有三點水，水蒸氣或汽水汽車",
          words: ["汽水", "汽車", "水汽"],
          sentence: "夏天喝冰冰涼涼的汽水真消暑，但不能喝太多。"
        }
      ]
    },
    {
      id: "mai-he",
      category: "sides",
      grade: "二年級",
      title: "買 ／ 賣 與 喝 ／ 渴",
      mnemonic: "口訣：多了一個「士」出門把東西「賣」掉；沒「士」是花錢「買」回家。用「口」「喝」水，想要「水」才是口「渴」。",
      chars: [
        {
          char: "買",
          zhuyin: "ㄇㄞˇ",
          radical: "貝部",
          diff: "上面沒有「士」",
          words: ["買東西", "買菜", "收買"],
          sentence: "今天早上我和媽媽去市場買青菜。"
        },
        {
          char: "賣",
          zhuyin: "ㄇㄞˋ",
          radical: "貝部",
          diff: "頭上多一個「士」",
          words: ["賣東西", "拍賣", "外賣"],
          sentence: "這家麵包店賣的菠蘿麵包特別好吃。"
        },
        {
          char: "喝",
          zhuyin: "ㄏㄜ",
          radical: "口部",
          diff: "口字旁，用嘴巴喝",
          words: ["喝水", "喝湯", "喝牛奶"],
          sentence: "下課跑完操場後，要記得多喝開水。"
        },
        {
          char: "渴",
          zhuyin: "ㄎㄜˇ",
          radical: "水部",
          diff: "三點水，嘴巴想要水",
          words: ["口渴", "渴望"],
          sentence: "天氣好熱，我走得又累又渴。"
        }
      ]
    },
    {
      id: "wen-tiao-hai",
      category: "sides",
      grade: "一、二年級",
      title: "問／聞 與 跳／桃／逃",
      mnemonic: "口訣：「門」裡有「口」是「問」題，「門」裡有「耳」是新「聞」；用「足」「跳」高，長在「木」上是「桃」子，「辵」部快快「逃」跑。",
      chars: [
        {
          char: "問",
          zhuyin: "ㄨㄣˋ",
          radical: "口部",
          diff: "門字裡面是「口」",
          words: ["請問", "問題", "發問"],
          sentence: "上課有聽不懂的地方，要勇敢舉手發問。"
        },
        {
          char: "聞",
          zhuyin: "ㄨㄣˊ",
          radical: "耳部",
          diff: "門字裡面是「耳」",
          words: ["新聞", "聞到", "百聞不如一見"],
          sentence: "走進麵包店，就聞到陣陣烤麵包的香味。"
        },
        {
          char: "跳",
          zhuyin: "ㄊㄧㄠˋ",
          radical: "足部",
          diff: "足字旁，雙腳跳躍",
          words: ["跳繩", "跳高", "心跳"],
          sentence: "體育課時，我學會連續跳繩五十下。"
        },
        {
          char: "桃",
          zhuyin: "ㄊㄠˊ",
          radical: "木部",
          diff: "木字旁，植物水果",
          words: ["桃子", "桃花", "水蜜桃"],
          sentence: "春天一到，粉紅色的桃花開滿山坡。"
        },
        {
          char: "逃",
          zhuyin: "ㄊㄠˊ",
          radical: "辵部",
          diff: "辵部（走之旁），跑開",
          words: ["逃跑", "逃走", "逃生"],
          sentence: "小老鼠看到貓咪走過來，嚇得趕緊逃跑。"
        }
      ]
    },
    {
      id: "ba-bo-dai",
      category: "sides",
      grade: "二年級",
      title: "拔／撥 與 戴／帶",
      mnemonic: "口訣：「拔」河右邊是「犮」，「撥」水右邊是「發」；「戴」帽子穿在身上，隨身攜「帶」用「帶」。",
      chars: [
        {
          char: "拔",
          zhuyin: "ㄅㄚˊ",
          radical: "手部",
          diff: "右邊是「犮」（一橫一撇又一點）",
          words: ["拔河", "拔草", "海拔"],
          sentence: "校慶拔河比賽時，全班同學齊聲喊加油。"
        },
        {
          char: "撥",
          zhuyin: "ㄅㄛ",
          radical: "手部",
          diff: "右邊是「發」（頭上有癶）",
          words: ["撥電話", "撥開", "撥水"],
          sentence: "他伸手輕輕撥開擋在路旁的樹枝。"
        },
        {
          char: "戴",
          zhuyin: "ㄉㄞˋ",
          radical: "戈部",
          diff: "穿戴在頭、臉、手上的物品",
          words: ["戴帽子", "戴眼鏡", "戴口罩"],
          sentence: "騎腳踏車時一定要戴上安全帽。"
        },
        {
          char: "帶",
          zhuyin: "ㄉㄞˋ",
          radical: "巾部",
          diff: "帶在身邊或帶路",
          words: ["帶便當", "帶路", "皮帶"],
          sentence: "今天遠足，我帶了飯糰和一瓶開水。"
        }
      ]
    }
  ],

  QUIZ_QUESTIONS: [
    // stroke
    {
      id: "q-01",
      category: "stroke",
      grade: "一年級",
      sentence: "每天早上喝一杯鮮___奶，可以幫助長高。",
      answer: "牛",
      options: ["牛", "午", "年"],
      hint: "一種會「哞哞」叫的動物，中間那一豎有出頭喔！",
      explain: "「牛」奶的「牛」中間一豎有向上出頭（像牛角）；「午」不出頭，用在「中午」。",
      tip: "小牛頭上有牛角（出頭），中午太陽高照不出頭。"
    },
    {
      id: "q-02",
      category: "stroke",
      grade: "一年級",
      sentence: "中___十二點鐘聲響起，大家準備排隊領營養午餐。",
      answer: "午",
      options: ["午", "牛", "千"],
      hint: "表示時間「十二點」，中間那一豎沒有出頭。",
      explain: "「中午」的「午」讀 ㄨˇ，中間一豎不出頭。",
      tip: "「牛」出頭，「午」不出頭。"
    },
    {
      id: "q-03",
      category: "stroke",
      grade: "一年級",
      sentence: "天空上的___陽公公散發出溫暖的陽光。",
      answer: "太",
      options: ["大", "太", "犬"],
      hint: "「大」字下面多了一點。",
      explain: "「太陽」的「太」是在「大」字下面加一點。",
      tip: "「太」陽下面有一點，像太陽掛在天空下發光。"
    },
    {
      id: "q-04",
      category: "stroke",
      grade: "一年級",
      sentence: "這隻訓練有素的導盲___，會幫忙主人安全過馬路。",
      answer: "犬",
      options: ["大", "太", "犬"],
      hint: "「犬」指狗，右上角多了一點像小狗的耳朵。",
      explain: "「導盲犬」的「犬」讀 ㄑㄩㄢˇ，在「大」的右上方加一點。",
      tip: "右上角多一點像狗狗豎起的耳朵，就是「犬」。"
    },
    {
      id: "q-05",
      category: "stroke",
      grade: "一年級",
      sentence: "上國語課前，請大家先拿出國語課___。",
      answer: "本",
      options: ["木", "本", "禾"],
      hint: "「木」字下面多了一短橫。",
      explain: "「課本」的「本」讀 ㄅㄣˇ，是「木」下方多一橫。",
      tip: "「本」來指樹根，後來也代表書本、筆記本。"
    },
    {
      id: "q-06",
      category: "stroke",
      grade: "一年級",
      sentence: "農夫伯伯辛勤灌溉，田裡的___苗長得又高又綠。",
      answer: "禾",
      options: ["木", "本", "禾"],
      hint: "「木」字上面多了一撇，像稻穗垂下來。",
      explain: "「禾苗」的「禾」讀 ㄏㄜˊ，頂端有一撇，代表稻穀植物。",
      tip: "稻穗彎彎垂在上面，就是「禾」。"
    },
    {
      id: "q-07",
      category: "stroke",
      grade: "一、二年級",
      sentence: "哥哥這次數學小考考了一___分，開心極了！",
      answer: "百",
      options: ["白", "百", "自"],
      hint: "數字「100」，在「白」字上面多了一長橫。",
      explain: "「一百」的「百」讀 ㄅㄞˇ，是「一」加「白」。",
      tip: "一橫加白就是「百」（一百）。"
    },
    {
      id: "q-08",
      category: "stroke",
      grade: "一年級",
      sentence: "蔚藍的天空中飄著朵朵雪___的白雲。",
      answer: "白",
      options: ["白", "百", "自"],
      hint: "代表顏色，裡面只有一橫。",
      explain: "「雪白」的「白」讀 ㄅㄞˊ，上面沒有橫線，裡面只有一橫。",
      tip: "「白」裡面一橫，「自」裡面兩橫。"
    },
    // twins
    {
      id: "q-09",
      category: "twins",
      grade: "一、二年級",
      sentence: "妹妹現在已經會自___穿衣服和綁鞋帶了。",
      answer: "己",
      options: ["己", "已", "巳"],
      hint: "「自＿」，左邊的口完全打開沒有封住。",
      explain: "「自己」的「己」讀 ㄐㄧˇ，左邊豎彎鉤完全不封口。",
      tip: "張大嘴巴是「己」（自己），半開是「已」（已經）。"
    },
    {
      id: "q-10",
      category: "twins",
      grade: "一、二年級",
      sentence: "鐘聲響了，同學們___經回到教室坐好了。",
      answer: "已",
      options: ["己", "已", "巳"],
      hint: "「＿經」，左邊豎彎鉤出頭一半（半閉）。",
      explain: "「已經」的「已」讀 ㄧˇ，豎彎鉤向上出頭一半。",
      tip: "自己「己」不封口，已經「已」出頭一半。"
    },
    {
      id: "q-11",
      category: "twins",
      grade: "一年級",
      sentence: "小花在鬆軟的泥___裡吸收養分，慢慢長高。",
      answer: "土",
      options: ["土", "士", "工"],
      hint: "踩在腳下的泥巴，下面那一橫比較長！",
      explain: "「泥土」的「土」讀 ㄊㄨˇ，上短下長。",
      tip: "泥「土」穩穩踩在地板上，所以底下的橫較長。"
    },
    {
      id: "q-12",
      category: "twins",
      grade: "二年級",
      sentence: "護___阿姨溫柔地幫我量體溫和貼OK繃。",
      answer: "士",
      options: ["土", "士", "上"],
      hint: "代表專業人員，上面那一橫比較長！",
      explain: "「護士」的「士」讀 ㄕˋ，上長下短。",
      tip: "戰士、護士、博士的「士」，都是肩膀寬寬（上長下短）。"
    },
    {
      id: "q-13",
      category: "twins",
      grade: "二年級",
      sentence: "老師問我們長大後，對___來有什麼夢想。",
      answer: "未",
      options: ["未", "末", "木"],
      hint: "還沒發生的以後，上面那一橫比較短！",
      explain: "「未來」的「未」讀 ㄨㄟˋ，上橫短、下橫長。",
      tip: "「未」來還沒長大，上面短短的；期「末」到最後，上面長長的。"
    },
    {
      id: "q-14",
      category: "twins",
      grade: "二年級",
      sentence: "這學期的期___考快到了，我要好好複習功課。",
      answer: "末",
      options: ["未", "末", "本"],
      hint: "表示最後、尾端，上面那一橫比較長！",
      explain: "「期末」的「末」讀 ㄇㄛˋ，上橫長、下橫短。",
      tip: "周末、期末都是最後的意思，記住「末」上面長。"
    },
    {
      id: "q-15",
      category: "twins",
      grade: "一年級",
      sentence: "遠遠的天邊飄來一大片___雲，等一下可能會下雨。",
      answer: "烏",
      options: ["鳥", "烏", "馬"],
      hint: "黑漆漆的雲，字裡面沒有代表眼睛的「一點」。",
      explain: "「烏雲」的「烏」讀 ㄨ，比「鳥」少了一點。",
      tip: "小「鳥」看得到眼睛（有一點），「烏」鴉太黑看不到眼睛（沒有點）。"
    },
    {
      id: "q-16",
      category: "twins",
      grade: "二年級",
      sentence: "這場兒童劇表演是___費開放參觀的，歡迎大家一起來看。",
      answer: "免",
      options: ["兔", "免", "象"],
      hint: "不用付錢的意思，右下角沒有像兔子尾巴的「一點」。",
      explain: "「免費」的「免」讀 ㄇㄧㄢˇ，比「兔」少了一點。",
      tip: "小「兔」子有短短的尾巴（右下角一點），「免」費沒有尾巴。"
    },
    {
      id: "q-17",
      category: "twins",
      grade: "一年級",
      sentence: "參觀展覽時，請按照指標從___口處排隊進場。",
      answer: "入",
      options: ["人", "入", "八"],
      hint: "走進去的方向，右邊的捺比左邊的撇高。",
      explain: "「入口」的「入」讀 ㄖㄨˋ，右捺壓過左撇。",
      tip: "「人」左撇長、「入」右捺高、「八」不牽手。"
    },
    // radical
    {
      id: "q-18",
      category: "radical",
      grade: "一年級",
      sentence: "連下了好幾天的雨，今天終於放___了！",
      answer: "晴",
      options: ["請", "清", "晴", "情"],
      hint: "跟「太陽」有關，左邊要找「日」字旁。",
      explain: "「放晴」的「晴」是「日」部，表示太陽出來了。",
      tip: "有「日」才放晴，有「水」才清澈。"
    },
    {
      id: "q-19",
      category: "radical",
      grade: "二年級",
      sentence: "這條小溪的水非常___澈，可以直接看到水底的石頭。",
      answer: "清",
      options: ["請", "清", "晴", "睛"],
      hint: "跟「水」有關，左邊是三點水。",
      explain: "「清澈」的「清」是「水」部，形容水很乾淨。",
      tip: "三點水「清」代表水很乾淨清楚。"
    },
    {
      id: "q-20",
      category: "radical",
      grade: "一年級",
      sentence: "長時間看電腦或電視，會傷害我們的眼___。",
      answer: "睛",
      options: ["清", "晴", "情", "睛"],
      hint: "看東西的器官，左邊是「目」字旁。",
      explain: "「眼睛」的「睛」是「目」部，讀 ㄐㄧㄥ。",
      tip: "「目」就是眼睛，所以「眼睛」的「睛」是目字旁。"
    },
    {
      id: "q-21",
      category: "radical",
      grade: "一年級",
      sentence: "___問一下，去捷運站要往哪個方向走？",
      answer: "請",
      options: ["請", "清", "情", "睛"],
      hint: "有禮貌地開口詢問，跟「說話」有關。",
      explain: "「請問」的「請」是「言」部，代表用言語禮貌請求。",
      tip: "說話要有「言」部，所以「請問、請坐」都是言字旁。"
    },
    {
      id: "q-22",
      category: "radical",
      grade: "一年級",
      sentence: "收到好朋友親手做的生日卡，我的心___好快樂。",
      answer: "情",
      options: ["請", "晴", "情", "睛"],
      hint: "心裡的感受，左邊是「豎心旁」。",
      explain: "「心情」的「情」是「心」部，代表情緒與感情。",
      tip: "心情、事情、友情都跟心有關，要用「心」部。"
    },
    {
      id: "q-23",
      category: "radical",
      grade: "一年級",
      sentence: "晚餐煮了香噴噴的咖哩飯，我吃了兩碗，覺得好___！",
      answer: "飽",
      options: ["抱", "跑", "泡", "飽"],
      hint: "跟「吃食物」有關，左邊是食字旁。",
      explain: "「吃飽」的「飽」是「食」部，讀 ㄅㄠˇ。",
      tip: "吃進肚子才「飽」，要用「食」字旁。"
    },
    {
      id: "q-24",
      category: "radical",
      grade: "一年級",
      sentence: "運動會的大隊接力比賽，每位選手都拼命向前___。",
      answer: "跑",
      options: ["抱", "跑", "泡", "飽"],
      hint: "要用雙腳才能完成，左邊是足字旁。",
      explain: "「向前跑」的「跑」是「足」部，讀 ㄆㄠˇ。",
      tip: "用腳「跑」是足字旁，用手「抱」是提手旁。"
    },
    {
      id: "q-25",
      category: "radical",
      grade: "一年級",
      sentence: "妹妹拿著吹管，在公園吹出好多亮晶晶的___泡。",
      answer: "泡",
      options: ["抱", "跑", "泡", "飽"],
      hint: "肥皂水吹出來的球球，跟「水」有關。",
      explain: "「泡泡」的「泡」是「水」部，讀 ㄆㄠˋ。",
      tip: "泡泡、泡茶都跟水有關，用三點水。"
    },
    {
      id: "q-26",
      category: "radical",
      grade: "一年級",
      sentence: "外面下著大雨，出門前要記得拿一___雨傘。",
      answer: "把",
      options: ["爸", "把", "吧", "爬"],
      hint: "用手拿傘，跟「手」有關的量詞。",
      explain: "「一把雨傘」的「把」是「手」部，讀 ㄅㄚˇ。",
      tip: "雨傘、掃把都要用手拿，所以是「手」部「把」。"
    },
    {
      id: "q-27",
      category: "radical",
      grade: "一年級",
      sentence: "這張畫畫得這麼漂亮，是你自己畫的___？",
      answer: "嗎",
      options: ["媽", "嗎", "螞"],
      hint: "放在句尾表示疑問，跟嘴巴問問題有關。",
      explain: "「嗎」是「口」部，用來提出疑問。",
      tip: "用嘴巴問問題是「嗎」，女生稱呼才是「媽」。"
    },
    {
      id: "q-28",
      category: "radical",
      grade: "一年級",
      sentence: "花園的石頭縫裡，有一群小___蟻正在排隊搬東西。",
      answer: "螞",
      options: ["媽", "嗎", "螞"],
      hint: "一種小昆蟲，左邊是「虫」字旁。",
      explain: "「螞蟻」的「螞」是「虫」部，讀 ㄇㄚˇ。",
      tip: "小昆蟲要用「虫」部「螞」。"
    },
    // homophone
    {
      id: "q-29",
      category: "homophone",
      grade: "一、二年級",
      sentence: "這本故事書太精彩了，我想___看一次。",
      answer: "再",
      options: ["在", "再"],
      hint: "表示「又一次、第二次」的意思。",
      explain: "「再看一次」表示重複第二次，要用「再」。",
      tip: "「再」＝又一次（再見、再來）；「在」＝地方或正在做（在家、現在）。"
    },
    {
      id: "q-30",
      category: "homophone",
      grade: "一、二年級",
      sentence: "哥哥現___書房裡安靜地看故事書。",
      answer: "在",
      options: ["在", "再"],
      hint: "表示「現在」的時間和正在做的動作。",
      explain: "「現在」和表示位置或正在進行時，都要用「在」。",
      tip: "「現在、在家、正在」都用有「土」的「在」。"
    },
    {
      id: "q-31",
      category: "homophone",
      grade: "二年級",
      sentence: "每天放學回家，我會先把功課___業寫完再去玩。",
      answer: "作",
      options: ["做", "作"],
      hint: "功課、文章、工作通常用這一個字。",
      explain: "「作業、作文、工作」都是用「作」。",
      tip: "寫「作」業、「作」文、「作」品用「作」；動手「做」家事、「做」點心用「做」。"
    },
    {
      id: "q-32",
      category: "homophone",
      grade: "二年級",
      sentence: "週末的時候，我和奶奶一起動手___鳳梨酥。",
      answer: "做",
      options: ["做", "作"],
      hint: "實際動手製作食物或手工物品。",
      explain: "實際動手製作（做菜、做餅乾、做手工）通常用「做」。",
      tip: "動手「做」料理、「做」遊戲用「做」。"
    },
    {
      id: "q-33",
      category: "homophone",
      grade: "二年級",
      sentence: "搭捷運時，我把博愛___讓給抱著小寶寶的阿姨。",
      answer: "座",
      options: ["坐", "座"],
      hint: "名詞「位子」，字外面有個「广」像屋頂。",
      explain: "「座位、博愛座」指位子，要用「座」。",
      tip: "「坐」是動作（坐下）；「座」是位子（座位、讓座）。"
    },
    {
      id: "q-34",
      category: "homophone",
      grade: "一、二年級",
      sentence: "上課鐘聲響起，請大家回到位子上___好。",
      answer: "坐",
      options: ["坐", "座"],
      hint: "是一個動作，「兩個人坐在土上」。",
      explain: "「坐好、坐下」是動作，要用「坐」。",
      tip: "兩人坐在「土」上是動作「坐」。"
    },
    {
      id: "q-35",
      category: "homophone",
      grade: "二年級",
      sentence: "雲朵的形狀好___一隻胖嘟嘟的小白兔。",
      answer: "像",
      options: ["象", "像"],
      hint: "表示「看起來一樣、彷彿」，左邊有人字旁。",
      explain: "「好像」的「像」有人字旁；「大象」的「象」沒有人字旁。",
      tip: "長得「像」要用「人」字旁，動物大「象」沒有人旁。"
    },
    {
      id: "q-36",
      category: "homophone",
      grade: "二年級",
      sentence: "這個月我的聽寫分數從八十分變成一百分，真是大___步！",
      answer: "進",
      options: ["近", "進"],
      hint: "往前提升、向前的意思，裡面是「隹」。",
      explain: "「進步、進入」用「進」；表示距離很短用「近」（附近）。",
      tip: "往前走是「進」（進入、進步）；距離短是「近」（附近、遠近）。"
    },
    {
      id: "q-37",
      category: "homophone",
      grade: "二年級",
      sentence: "我家附___有一座綠樹成蔭的小公園。",
      answer: "近",
      options: ["近", "進"],
      hint: "表示距離很短、不遠。",
      explain: "「附近」表示距離不遠，要用「近」。",
      tip: "遠近、最近、附近都是「近」。"
    },
    {
      id: "q-38",
      category: "homophone",
      grade: "二年級",
      sentence: "山上的空___真新鮮，深呼吸讓人覺得好舒服。",
      answer: "氣",
      options: ["氣", "汽"],
      hint: "空氣是看不見的氣體，沒有三點水。",
      explain: "「空氣、天氣、生氣」用「氣」；「汽水、汽車」才用「汽」。",
      tip: "空「氣」天「氣」沒有水，水蒸氣「汽」水「汽」車有三點水。"
    },
    // sides
    {
      id: "q-39",
      category: "sides",
      grade: "二年級",
      sentence: "這間文具店___的彩虹橡皮擦款式好多喔！",
      answer: "賣",
      options: ["買", "賣", "讀"],
      hint: "老闆把東西販賣給客人，頭上多了一個「士」。",
      explain: "「賣」讀 ㄇㄞˋ，上面多了一個「士」，表示把東西賣出去。",
      tip: "多一個「士」出門去「賣」，沒有「士」是花錢「買」回家。"
    },
    {
      id: "q-40",
      category: "sides",
      grade: "二年級",
      sentence: "運動完流了好多汗，我覺得好口___，想喝一大杯水。",
      answer: "渴",
      options: ["喝", "渴", "唱"],
      hint: "嘴巴很想要水，所以左邊是「三點水」。",
      explain: "「口渴」的「渴」是「水」部，讀 ㄎㄜˇ。",
      tip: "想要水是「渴」（水部），用嘴巴喝是「喝」（口部）。"
    },
    {
      id: "q-41",
      category: "sides",
      grade: "二年級",
      sentence: "遇到不會寫的字，要查字典或___問老師。",
      answer: "問",
      options: ["問", "聞", "間"],
      hint: "用嘴巴發出疑問，門字裡面是一個「口」。",
      explain: "「請問」的「問」門裡有「口」，讀 ㄨㄣˋ。",
      tip: "門裡有「口」是問問題，門裡有「耳」是聽新聞。"
    },
    {
      id: "q-42",
      category: "sides",
      grade: "二年級",
      sentence: "一走進廚房，我就___到媽媽煎蔥油餅的香味。",
      answer: "聞",
      options: ["問", "聞", "聽"],
      hint: "門字裡面有一個「耳」朵。",
      explain: "「聞到、新聞」的「聞」門裡有「耳」，讀 ㄨㄣˊ。",
      tip: "「聞」原本指用耳朵聽見，也用來表示鼻子嗅到氣味。"
    },
    {
      id: "q-43",
      category: "sides",
      grade: "二年級",
      sentence: "校慶運動會的___河比賽開始了，全班同學大聲喊加油！",
      answer: "拔",
      options: ["拔", "撥", "潑"],
      hint: "用力拉扯繩子，右邊是「犮」（沒有頭上的癶）。",
      explain: "「拔河」的「拔」讀 ㄅㄚˊ，右邊是「犮」。",
      tip: "用力「拔」河用「拔」，電話號碼用「撥」號。"
    },
    {
      id: "q-44",
      category: "sides",
      grade: "二年級",
      sentence: "騎腳踏車兜風時，一定要___上安全帽才安全。",
      answer: "戴",
      options: ["戴", "帶"],
      hint: "把東西穿在頭、臉或手上。",
      explain: "帽子、眼鏡、口罩穿在頭臉上要用「戴」。",
      tip: "「戴」帽子眼鏡在身上，「帶」雨傘便當在身邊。"
    },
    {
      id: "q-45",
      category: "sides",
      grade: "一、二年級",
      sentence: "春天來到果園，粉紅色的___花開得滿滿的，真漂亮！",
      answer: "桃",
      options: ["跳", "桃", "逃"],
      hint: "長在樹上的花朵與果實，左邊是「木」字旁。",
      explain: "「桃花、桃子」是植物樹木，所以用「木」部的「桃」。",
      tip: "「木」旁是桃子，「足」旁是跳繩，「辵」部是逃跑。"
    }
  ],

  TYPO_QUESTIONS: [
    {
      id: "t-01",
      before: "每天早上喝一杯鮮",
      wrongChar: "午",
      after: "奶，身體健康有精神。",
      correctChar: "牛",
      options: ["牛", "午", "年"],
      explain: "「鮮牛奶」的「牛」中間一豎要出頭，寫成「午」就變成中午的午囉！",
      tip: "小牛頭上有牛角，豎畫要出頭。"
    },
    {
      id: "t-02",
      before: "今天天氣真好，天空出現一個大",
      wrongChar: "犬",
      after: "陽。",
      correctChar: "太",
      options: ["大", "太", "犬"],
      explain: "「太陽」的「太」點在下面；點在右上角是「犬」（小狗）。",
      tip: "「太」字點在下，「犬」字點在右上。"
    },
    {
      id: "t-03",
      before: "妹妹已經學會自",
      wrongChar: "已",
      after: "整理書包了。",
      correctChar: "己",
      options: ["己", "已", "巳"],
      explain: "「自己」的「己」左邊不封口；「已」左邊出頭一半，用在「已經」。",
      tip: "自己「己」張大口，已經「已」開一半。"
    },
    {
      id: "t-04",
      before: "溫柔的護",
      wrongChar: "土",
      after: "阿姨幫我貼好OK繃。",
      correctChar: "士",
      options: ["土", "士", "工"],
      explain: "「護士」的「士」上長下短；上短下長是泥「土」。",
      tip: "護士肩膀寬，上面那一橫比較長！"
    },
    {
      id: "t-05",
      before: "我們這個周",
      wrongChar: "未",
      after: "要和爺爺奶奶一起去郊遊。",
      correctChar: "末",
      options: ["未", "末", "木"],
      explain: "「周末」代表一週的最後一天，要用上橫長的「末」。",
      tip: "「末」是最後（上長），「未」是還沒（上短）。"
    },
    {
      id: "t-06",
      before: "雨過天",
      wrongChar: "睛",
      after: "後，空中出現了一道美麗的彩虹。",
      correctChar: "晴",
      options: ["請", "清", "晴", "睛"],
      explain: "雨後「放晴」跟太陽有關，要用「日」部的「晴」，不是「目」部的「睛」。",
      tip: "有「日」才放晴，有「目」才是眼睛。"
    },
    {
      id: "t-07",
      before: "小狗肚子餓了，想快點吃",
      wrongChar: "抱",
      after: "飯。",
      correctChar: "飽",
      options: ["抱", "跑", "泡", "飽"],
      explain: "「吃飽」跟食物有關，要用「食」字旁的「飽」。",
      tip: "食物用「食」旁「飽」，擁抱才用手字旁「抱」。"
    },
    {
      id: "t-08",
      before: "這本繪本太好看了，我想",
      wrongChar: "在",
      after: "借回家看一次。",
      correctChar: "再",
      options: ["在", "再"],
      explain: "表示「又一次、第二次」要用「再」，不是「在」。",
      tip: "「再」＝再一次，「在」＝地方或正在做。"
    },
    {
      id: "t-09",
      before: "放學回家後，我會先寫完功課",
      wrongChar: "做",
      after: "業再出去玩。",
      correctChar: "作",
      options: ["做", "作"],
      explain: "「作業」是書寫或學習任務，要用「作」。",
      tip: "作業、作文用「作」，做飯、做手工用「做」。"
    },
    {
      id: "t-10",
      before: "公車上看見老爺爺，我主動把",
      wrongChar: "坐",
      after: "位讓給他。",
      correctChar: "座",
      options: ["坐", "座"],
      explain: "「座位」是指位子（名詞），要用有屋頂「广」的「座」。",
      tip: "坐下用「坐」，座位用「座」。"
    },
    {
      id: "t-11",
      before: "天邊飄來一大片",
      wrongChar: "鳥",
      after: "雲，大家快點收衣服吧！",
      correctChar: "烏",
      options: ["鳥", "烏", "馬"],
      explain: "「烏雲」黑漆漆的沒有眼睛那一點，要用「烏」。",
      tip: "烏雲烏鴉少一點，小鳥才有眼睛一點。"
    },
    {
      id: "t-12",
      before: "我跑得滿頭大汗，感覺非常口",
      wrongChar: "喝",
      after: "。",
      correctChar: "渴",
      options: ["喝", "渴"],
      explain: "「口渴」是身體需要水，要用「水」部的「渴」。",
      tip: "想找水是「渴」，用口喝水是「喝」。"
    },
    {
      id: "t-13",
      before: "今天早上媽媽去菜市場",
      wrongChar: "賣",
      after: "了很多新鮮水果回家。",
      correctChar: "買",
      options: ["買", "賣"],
      explain: "去市場付錢拿回家是「買」東西，上面沒有「士」。",
      tip: "「買」回家沒「士」，「賣」出去才有「士」。"
    },
    {
      id: "t-14",
      before: "山上的空",
      wrongChar: "汽",
      after: "很清新，吸一口讓人神清氣爽。",
      correctChar: "氣",
      options: ["氣", "汽"],
      explain: "「空氣」是氣體，沒有水部，要用「氣」。",
      tip: "空氣用「氣」，汽水、汽車才用「汽」。"
    },
    {
      id: "t-15",
      before: "這朵雲的形狀長得好",
      wrongChar: "象",
      after: "一隻可愛的小綿羊。",
      correctChar: "像",
      options: ["象", "像"],
      explain: "表示「長得相似、好像」要用人字旁的「像」。",
      tip: "「好像」有「人」旁，大「象」沒有人旁。"
    },
    {
      id: "t-16",
      before: "我家附",
      wrongChar: "進",
      after: "的圖書館藏書非常豐富。",
      correctChar: "近",
      options: ["近", "進"],
      explain: "「附近」表示距離不遠，要用「近」。",
      tip: "距離不遠用「近」，往前進入用「進」。"
    }
  ],

  MATCH_SETS: [
    {
      id: "m-1",
      title: "青家族大考驗",
      pairs: [
        { char: "請", pattern: "＿＿坐", fullWord: "請坐" },
        { char: "清", pattern: "＿＿水", fullWord: "清水" },
        { char: "晴", pattern: "＿＿天", fullWord: "晴天" },
        { char: "情", pattern: "心＿＿", fullWord: "心情" }
      ]
    },
    {
      id: "m-2",
      title: "包家族大考驗",
      pairs: [
        { char: "抱", pattern: "擁＿＿", fullWord: "擁抱" },
        { char: "跑", pattern: "賽＿＿", fullWord: "賽跑" },
        { char: "泡", pattern: "吹＿＿泡", fullWord: "吹泡泡" },
        { char: "飽", pattern: "吃＿＿", fullWord: "吃飽" }
      ]
    },
    {
      id: "m-3",
      title: "雙胞胎比一比",
      pairs: [
        { char: "己", pattern: "自＿＿", fullWord: "自己" },
        { char: "已", pattern: "＿＿經", fullWord: "已經" },
        { char: "土", pattern: "泥＿＿", fullWord: "泥土" },
        { char: "士", pattern: "護＿＿", fullWord: "護士" }
      ]
    },
    {
      id: "m-4",
      title: "加減一筆變新字",
      pairs: [
        { char: "牛", pattern: "鮮＿＿奶", fullWord: "鮮牛奶" },
        { char: "午", pattern: "中＿＿", fullWord: "中午" },
        { char: "太", pattern: "＿＿陽", fullWord: "太陽" },
        { char: "犬", pattern: "導盲＿＿", fullWord: "導盲犬" }
      ]
    },
    {
      id: "m-5",
      title: "木本未末四兄弟",
      pairs: [
        { char: "木", pattern: "積＿＿", fullWord: "積木" },
        { char: "本", pattern: "課＿＿", fullWord: "課本" },
        { char: "未", pattern: "＿＿來", fullWord: "未來" },
        { char: "末", pattern: "期＿＿", fullWord: "期末" }
      ]
    },
    {
      id: "m-6",
      title: "同音字不混淆",
      pairs: [
        { char: "在", pattern: "現＿＿", fullWord: "現在" },
        { char: "再", pattern: "＿＿見", fullWord: "再見" },
        { char: "作", pattern: "寫＿＿業", fullWord: "寫作業" },
        { char: "做", pattern: "＿＿手工", fullWord: "做手工" }
      ]
    },
    {
      id: "m-7",
      title: "坐座與象像",
      pairs: [
        { char: "坐", pattern: "＿＿下", fullWord: "坐下" },
        { char: "座", pattern: "讓＿＿", fullWord: "讓座" },
        { char: "象", pattern: "大＿＿", fullWord: "大象" },
        { char: "像", pattern: "好＿＿", fullWord: "好像" }
      ]
    },
    {
      id: "m-8",
      title: "生活動作分清楚",
      pairs: [
        { char: "喝", pattern: "＿＿開水", fullWord: "喝開水" },
        { char: "渴", pattern: "口＿＿", fullWord: "口渴" },
        { char: "買", pattern: "＿＿水果", fullWord: "買水果" },
        { char: "賣", pattern: "拍＿＿", fullWord: "拍賣" }
      ]
    }
  ]
};
