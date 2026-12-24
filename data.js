const letters = [
  {
    "id": "P01",
    "label": "s, x",
    "latin": [
      "s",
      "x"
    ],
    "ipa": "s",
    "example": "sen, xe",
    "note": "Hai cung mở ra hai phía, chạm lưng ở giữa.",
    "codes": [
      57344
    ],
    "paths": [
      "M19 29 C63 18 62 82 19 71 M81 29 C37 18 38 82 81 71"
    ]
  },
  {
    "id": "P02",
    "label": "s′, x′",
    "latin": [
      "s",
      "x"
    ],
    "ipa": "s",
    "example": "sen, xe",
    "note": "Hai cung đối nhau theo chiều dọc. Dấu phẩy trên thuộc nhãn gốc, chưa rõ giá trị âm.",
    "codes": [
      57345
    ],
    "paths": [
      "M20 24 C27 58 73 58 80 24 M20 76 C27 42 73 42 80 76"
    ]
  },
  {
    "id": "P03",
    "label": "đ",
    "latin": [
      "đ"
    ],
    "ipa": "ɗ",
    "example": "đá",
    "note": "Vòm lớn với hai đầu cuộn vào trong.",
    "codes": [
      57346
    ],
    "paths": [
      "M31 59 C27 80 10 66 17 48 C29 17 77 20 83 52 Q86 79 68 64"
    ]
  },
  {
    "id": "P04",
    "label": "th",
    "latin": [
      "th"
    ],
    "ipa": "tʰ",
    "example": "thư",
    "note": "Nét gập cong hoặc dạng giống số hai.",
    "codes": [
      57347,
      57376
    ],
    "paths": [
      "M55 16 Q54 32 38 44 C76 24 75 57 32 82",
      "M25 28 C54 0 83 31 32 75 Q53 84 75 71"
    ]
  },
  {
    "id": "P05",
    "label": "r, g",
    "latin": [
      "r",
      "g"
    ],
    "ipa": "z · ɣ",
    "example": "rổ, gà",
    "note": "Nét ngắn đi xuống và nét dài đi lên.",
    "codes": [
      57348
    ],
    "paths": [
      "M23 40 L34 77 Q60 49 76 18"
    ]
  },
  {
    "id": "P06",
    "label": "h",
    "latin": [
      "h"
    ],
    "ipa": "h",
    "example": "hoa",
    "note": "Hai móc cong nối nhau theo chiều ngang.",
    "codes": [
      57349
    ],
    "paths": [
      "M36 31 C-3 33 17 94 48 52 S96 65 68 65"
    ]
  },
  {
    "id": "P07",
    "label": "ng",
    "latin": [
      "ng"
    ],
    "ipa": "ŋ",
    "example": "ngà",
    "note": "Nét xoắn cuộn vào trong.",
    "codes": [
      57350
    ],
    "paths": [
      "M62 16 C18 46 26 86 55 81 C86 75 62 30 47 55 Q43 65 55 65"
    ]
  },
  {
    "id": "P08",
    "label": "t",
    "latin": [
      "t"
    ],
    "ipa": "t",
    "example": "ta",
    "note": "Vòm có chấm ở giữa. Nhãn t trông gần giống dấu cộng trong bản quét.",
    "codes": [
      57351
    ],
    "paths": [
      "M22 70 C-1 28 87 8 81 69 M48 49 l1 0"
    ]
  },
  {
    "id": "P09",
    "label": "c, k",
    "latin": [
      "c",
      "k"
    ],
    "ipa": "k",
    "example": "cá, kê",
    "note": "Nét xiên lên, sổ xuống và móc chân.",
    "codes": [
      57352
    ],
    "paths": [
      "M23 77 L19 64 L71 19 L70 73 L59 74"
    ]
  },
  {
    "id": "P10",
    "label": "m",
    "latin": [
      "m"
    ],
    "ipa": "m",
    "example": "mây",
    "note": "Chuỗi nét uốn có vòng nhỏ ở đầu phải.",
    "codes": [
      57353
    ],
    "paths": [
      "M10 36 C13 24 32 17 25 53 S33 84 43 47 S54 28 53 67 Q61 32 73 28 C88 18 63 80 82 77 C98 75 85 56 62 62"
    ]
  },
  {
    "id": "P11",
    "label": "ph",
    "latin": [
      "ph"
    ],
    "ipa": "f",
    "example": "pha",
    "note": "Hai nét cong liên tiếp mở lên trên.",
    "codes": [
      57354
    ],
    "paths": [
      "M16 31 C43 6 14 107 44 64 L53 25 Q54 94 74 64 Q85 50 74 25"
    ]
  },
  {
    "id": "P12",
    "label": "ph′",
    "latin": [
      "ph"
    ],
    "ipa": "f",
    "example": "phà",
    "note": "Vòng ở giữa với nét ngang vươn sang phải. Chưa rõ ý nghĩa của dấu phẩy trên.",
    "codes": [
      57355
    ],
    "paths": [
      "M15 44 Q34 18 34 55 C34 97 77 62 68 32 C62 12 28 48 87 39"
    ]
  },
  {
    "id": "P13",
    "label": "ch",
    "latin": [
      "ch"
    ],
    "ipa": "tɕ",
    "example": "chim",
    "note": "Nét gấp ở đỉnh và móc chân về bên phải.",
    "codes": [
      57356
    ],
    "paths": [
      "M26 76 Q47 52 45 20 L63 33 Q48 70 75 75"
    ]
  },
  {
    "id": "P14",
    "label": "kh",
    "latin": [
      "kh"
    ],
    "ipa": "x",
    "example": "khế",
    "note": "Móc trái mềm nối với nét đứng và vòng chân.",
    "codes": [
      57357
    ],
    "paths": [
      "M19 39 Q49 13 38 47 T59 64 L64 17 Q56 93 75 76 Q87 65 65 64"
    ]
  },
  {
    "id": "P15",
    "label": "n",
    "latin": [
      "n"
    ],
    "ipa": "n",
    "example": "nón",
    "note": "Hai nét đứng nối thấp, chân phải có vòng.",
    "codes": [
      57358
    ],
    "paths": [
      "M32 24 L34 68 L60 56 L62 17 Q55 94 70 76 Q80 67 61 62"
    ]
  },
  {
    "id": "P16",
    "label": "l",
    "latin": [
      "l"
    ],
    "ipa": "l",
    "example": "lá",
    "note": "Nét uốn xuống rồi bật lên, kết bằng nét sổ.",
    "codes": [
      57359
    ],
    "paths": [
      "M20 29 Q38 8 31 50 T56 49 Q81 6 69 81"
    ]
  },
  {
    "id": "P17",
    "label": "v, b",
    "latin": [
      "v",
      "b"
    ],
    "ipa": "v · ɓ",
    "example": "voi, bè",
    "note": "Nét cong mở lên, cuộn ở đầu trái.",
    "codes": [
      57360
    ],
    "paths": [
      "M39 40 C40 16 8 36 23 56 C40 81 81 70 76 19"
    ]
  },
  {
    "id": "P18",
    "label": "p",
    "latin": [
      "p"
    ],
    "ipa": "p",
    "example": "pin",
    "note": "Góc nhọn hẹp với nhánh phải cao.",
    "codes": [
      57361
    ],
    "paths": [
      "M27 36 L38 78 L71 17"
    ]
  },
  {
    "id": "N01",
    "label": "o",
    "latin": [
      "o"
    ],
    "ipa": "ɔ",
    "example": "ong",
    "note": "Vòng có gạch chéo hoặc có cuống.",
    "codes": [
      57362,
      57377
    ],
    "paths": [
      "M27 28 C-4 57 66 98 76 62 C85 23 40 12 27 28 L70 69",
      "M51 29 L49 12 M50 29 C7 28 12 80 51 78 C94 77 89 28 50 29"
    ]
  },
  {
    "id": "N02",
    "label": "a",
    "latin": [
      "a"
    ],
    "ipa": "aː",
    "example": "an",
    "note": "Móc dài, đỉnh có nút. Theo tác giả, a đứng sau phụ âm.",
    "codes": [
      57363
    ],
    "paths": [
      "M44 32 Q34 12 56 23 Q78 33 39 80"
    ]
  },
  {
    "id": "N03",
    "label": "ư",
    "latin": [
      "ư"
    ],
    "ipa": "ɯ",
    "example": "thư",
    "note": "Nét chếch cong. Theo tác giả, ư có thể đặt trên th hoặc v.",
    "codes": [
      57364
    ],
    "paths": [
      "M24 75 Q66 60 73 23"
    ]
  },
  {
    "id": "N04",
    "label": "ay, ai",
    "latin": [
      "ay",
      "ai"
    ],
    "ipa": "aj · aːj",
    "example": "tay, tai",
    "note": "Hai vòng cong xếp dọc.",
    "codes": [
      57365
    ],
    "paths": [
      "M62 19 C30 5 14 70 59 47 C80 35 30 43 35 72 Q44 90 58 74"
    ]
  },
  {
    "id": "N05",
    "label": "—",
    "latin": [],
    "ipa": "",
    "example": "",
    "note": "Hai nét tạo góc. Bản quét không ghi âm đọc ở ô này.",
    "codes": [
      57366,
      57378
    ],
    "paths": [
      "M20 74 L47 23 L75 73",
      "M26 24 L74 54 L22 77"
    ]
  },
  {
    "id": "N06",
    "label": "e",
    "latin": [
      "e"
    ],
    "ipa": "ɛ",
    "example": "em",
    "note": "Cặp nét song song nghiêng trái hoặc phải.",
    "codes": [
      57367,
      57379
    ],
    "paths": [
      "M15 25 L49 77 M48 25 L82 77",
      "M16 76 L50 24 M49 76 L83 24"
    ]
  },
  {
    "id": "N07",
    "label": "uaoo (?)",
    "latin": [],
    "ipa": "",
    "example": "",
    "note": "Nét cuộn ở đỉnh. Cách chép nhãn còn nghi vấn, không tự động chuyển.",
    "codes": [
      57368
    ],
    "paths": [
      "M48 80 Q17 23 49 23 C78 20 79 56 54 44"
    ]
  },
  {
    "id": "N08",
    "label": "u",
    "latin": [
      "u"
    ],
    "ipa": "u",
    "example": "thu",
    "note": "Móc cong quay về trái ở chân.",
    "codes": [
      57369
    ],
    "paths": [
      "M31 43 C22 17 75 8 68 42 Q64 55 33 81"
    ]
  },
  {
    "id": "N09",
    "label": "ia, iê",
    "latin": [
      "ia",
      "iê"
    ],
    "ipa": "iə",
    "example": "bia, biên",
    "note": "Vòm thấp nối nét ngang bên phải.",
    "codes": [
      57370
    ],
    "paths": [
      "M14 64 C17 27 56 28 51 64 L86 63"
    ]
  }
];
