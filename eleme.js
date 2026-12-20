// Eleme Gecesi Puanları — her eleme gecesi, her tur, her şefin her yarışmacıya verdiği puan.
// Kaynak: MK'nin bölüm bildirimleri (canlı puanlar). Toplamlar aritmetikle doğrulanır.
// Kartlar: brand/ig-posts/post-NN.png dosyalarının web/images/ altındaki kopyaları + Instagram bağlantısı.
const ELEME_NIGHTS = [
 {
  "date": "20 Aralık 2026",
  "dateISO": "2026-12-20",
  "title": "20 Aralık eleme gecesi",
  "pot": [
   "Bahar Kaya",
   "Elif Nilay Özgen",
   "Tolgahan Özden",
   "Ayşe Nur İnal"
  ],
  "eliminated": "Elif Nilay Özgen",
  "note": "Şef başına puan dağılımı MK'den geldi (20 Aralık 2026). 1. etap ürün ördek, 2. etap Mehmet Şef'in ıstakozlu tabağı. Ayşe 1. etapta sonuncuydu (17,5), 2. etapta 21,5 alarak toplam 39 ile kurtuldu. Nilay 36,5 ile elendi; cekete 7 kişi kaldı.",
  "rounds": [
   {
    "name": "1. tur",
    "product": "Ördek",
    "scores": [
     {
      "name": "Tolgahan Özden",
      "mehmet": 6,
      "danilo": 7,
      "somer": 7.5,
      "total": 20.5
     },
     {
      "name": "Bahar Kaya",
      "mehmet": 6.5,
      "danilo": 6.5,
      "somer": 7,
      "total": 20
     },
     {
      "name": "Elif Nilay Özgen",
      "mehmet": 5.5,
      "danilo": 6,
      "somer": 6.5,
      "total": 18
     },
     {
      "name": "Ayşe Nur İnal",
      "mehmet": 5.5,
      "danilo": 6,
      "somer": 6,
      "total": 17.5
     }
    ]
   },
   {
    "name": "2. tur",
    "product": "Istakoz (Mehmet Şef)",
    "scores": [
     {
      "name": "Ayşe Nur İnal",
      "mehmet": 6.5,
      "danilo": 7.5,
      "somer": 7.5,
      "total": 21.5
     },
     {
      "name": "Tolgahan Özden",
      "mehmet": 6,
      "danilo": 6.5,
      "somer": 7,
      "total": 19.5
     },
     {
      "name": "Elif Nilay Özgen",
      "mehmet": 5.5,
      "danilo": 6,
      "somer": 7,
      "total": 18.5
     },
     {
      "name": "Bahar Kaya",
      "mehmet": 5.5,
      "danilo": 6,
      "somer": 6.5,
      "total": 18
     }
    ]
   }
  ]
 },
 {
  "date": "13 Aralık 2026",
  "dateISO": "2026-12-13",
  "title": "13 Aralık eleme gecesi",
  "pot": [
   "Tolgahan Özden",
   "Eyüp Can Güneş",
   "Enes Vardar",
   "Muhammed Yahya Haliloğlu"
  ],
  "eliminated": "Eyüp Can Güneş",
  "note": "Şef başına puan dağılımı MK'den geldi (13 Aralık 2026). 2. tur: Somer Şef'in Kapadokya tabağı. Enes 1. turda sonuncuydu (17), 2. turda 22,5 alarak geceyi birinci bitirdi (39,5). Eyüp Can 32,5 ile Muhammed'in 4 puan gerisinde elendi.",
  "rounds": [
   {
    "name": "1. tur",
    "product": "Bilinmiyor",
    "scores": [
     {
      "name": "Tolgahan Özden",
      "mehmet": 6.5,
      "danilo": 7.5,
      "somer": 7,
      "total": 21
     },
     {
      "name": "Muhammed Yahya Haliloğlu",
      "mehmet": 6,
      "danilo": 6.5,
      "somer": 6.5,
      "total": 19
     },
     {
      "name": "Eyüp Can Güneş",
      "mehmet": 5.5,
      "danilo": 6,
      "somer": 6.5,
      "total": 18
     },
     {
      "name": "Enes Vardar",
      "mehmet": 5.5,
      "danilo": 5.5,
      "somer": 6,
      "total": 17
     }
    ]
   },
   {
    "name": "2. tur",
    "product": "Kapadokya (Somer Şef)",
    "scores": [
     {
      "name": "Enes Vardar",
      "mehmet": 7,
      "danilo": 8,
      "somer": 7.5,
      "total": 22.5
     },
     {
      "name": "Muhammed Yahya Haliloğlu",
      "mehmet": 5.5,
      "danilo": 6,
      "somer": 6,
      "total": 17.5
     },
     {
      "name": "Tolgahan Özden",
      "mehmet": 5.5,
      "danilo": 5.5,
      "somer": 5.5,
      "total": 16.5
     },
     {
      "name": "Eyüp Can Güneş",
      "mehmet": 4.5,
      "danilo": 5.5,
      "somer": 4.5,
      "total": 14.5
     }
    ]
   }
  ]
 },
 {
  "date": "6 Aralık 2026",
  "dateISO": "2026-12-06",
  "title": "6 Aralık eleme gecesi",
  "pot": [
   "Ayşe Nur İnal",
   "Tolga Çakuş",
   "Elif Nilay Özgen",
   "Burçin Oğuz"
  ],
  "eliminated": "Burçin Oğuz",
  "note": "Şef başına puan dağılımı MK'den geldi (6 Aralık 2026). 1. tur: Portakal. 2. tur: Danilo Şef'in balık yemeği 'Topraktan Denize'. Burçin 2. turda çöktü (11,5) ve 8 puan farkla elendi — en büyük eleme farkı.",
  "rounds": [
   {
    "name": "1. tur",
    "product": "Portakal",
    "scores": [
     {
      "name": "Tolga Çakuş",
      "mehmet": 6,
      "danilo": 7.5,
      "somer": 7.5,
      "total": 21
     },
     {
      "name": "Ayşe Nur İnal",
      "mehmet": 6,
      "danilo": 7.5,
      "somer": 7,
      "total": 20.5
     },
     {
      "name": "Elif Nilay Özgen",
      "mehmet": 5.5,
      "danilo": 6.5,
      "somer": 7,
      "total": 19
     },
     {
      "name": "Burçin Oğuz",
      "mehmet": 5.5,
      "danilo": 7,
      "somer": 6.5,
      "total": 19
     }
    ]
   },
   {
    "name": "2. tur",
    "product": "Topraktan Denize",
    "scores": [
     {
      "name": "Tolga Çakuş",
      "mehmet": 6,
      "danilo": 8,
      "somer": 8,
      "total": 22
     },
     {
      "name": "Elif Nilay Özgen",
      "mehmet": 6,
      "danilo": 7,
      "somer": 7,
      "total": 20
     },
     {
      "name": "Ayşe Nur İnal",
      "mehmet": 5.5,
      "danilo": 6,
      "somer": 6.5,
      "total": 18
     },
     {
      "name": "Burçin Oğuz",
      "mehmet": 3.5,
      "danilo": 4,
      "somer": 4,
      "total": 11.5
     }
    ]
   }
  ]
 },
 {
  "date": "29 Kasım 2026",
  "dateISO": "2026-11-29",
  "title": "29 Kasım eleme gecesi",
  "pot": [
   "Bahar Kaya",
   "Ayşe Nur İnal",
   "Eyüp Can Güneş",
   "Şadi Altınay"
  ],
  "eliminated": "Şadi Altınay",
  "note": "Şef başına puan dağılımı MK'den geldi (29 Kasım 2026). Şadi, Bahar'ın sadece 0,5 puan gerisinde elendi.",
  "rounds": [
   {
    "name": "1. tur",
    "product": "Ayva",
    "scores": [
     {
      "name": "Ayşe Nur İnal",
      "mehmet": 7,
      "danilo": 8,
      "somer": 8,
      "total": 23
     },
     {
      "name": "Şadi Altınay",
      "mehmet": 6.5,
      "danilo": 7,
      "somer": 7,
      "total": 20.5
     },
     {
      "name": "Bahar Kaya",
      "mehmet": 6,
      "danilo": 7,
      "somer": 7,
      "total": 20
     },
     {
      "name": "Eyüp Can Güneş",
      "mehmet": 5,
      "danilo": 5.5,
      "somer": 6,
      "total": 16.5
     }
    ]
   },
   {
    "name": "2. tur",
    "product": "Kereviz Katmeri",
    "scores": [
     {
      "name": "Eyüp Can Güneş",
      "mehmet": 6.5,
      "danilo": 7.5,
      "somer": 7,
      "total": 21
     },
     {
      "name": "Ayşe Nur İnal",
      "mehmet": 6,
      "danilo": 6.5,
      "somer": 7,
      "total": 19.5
     },
     {
      "name": "Bahar Kaya",
      "mehmet": 5.5,
      "danilo": 6,
      "somer": 5.5,
      "total": 17
     },
     {
      "name": "Şadi Altınay",
      "mehmet": 5,
      "danilo": 5.5,
      "somer": 5.5,
      "total": 16
     }
    ]
   }
  ]
 },
 {
  "date": "22 Kasım 2026",
  "dateISO": "2026-11-22",
  "title": "22 Kasım eleme gecesi",
  "pot": [
   "Şükran Boyraz",
   "Tolgahan Özden",
   "Şadi Altınay",
   "Armağan Kırant"
  ],
  "eliminated": "Şükran Boyraz",
  "note": "Şef başına puan dağılımı MK'nin transkriptinden (24 Kasım 2026). Tolgahan 2. tur toplamı 17.5 (web kaynaklarındaki 18 hatalıydı) — genel toplam 35.",
  "rounds": [
   {
    "name": "1. tur",
    "product": "Yer elması",
    "scores": [
     {
      "name": "Armağan Kırant",
      "mehmet": 6.5,
      "danilo": 8,
      "somer": 7,
      "total": 21.5
     },
     {
      "name": "Şükran Boyraz",
      "mehmet": 6,
      "danilo": 7.5,
      "somer": 7.5,
      "total": 21
     },
     {
      "name": "Şadi Altınay",
      "mehmet": 6.5,
      "danilo": 7,
      "somer": 7,
      "total": 20.5
     },
     {
      "name": "Tolgahan Özden",
      "mehmet": 5,
      "danilo": 6,
      "somer": 6.5,
      "total": 17.5
     }
    ]
   },
   {
    "name": "2. tur",
    "product": "Ben Saksı Değilim",
    "scores": [
     {
      "name": "Armağan Kırant",
      "mehmet": 6.5,
      "danilo": 7,
      "somer": 7,
      "total": 20.5
     },
     {
      "name": "Şadi Altınay",
      "mehmet": 6,
      "danilo": 6.5,
      "somer": 6.5,
      "total": 19
     },
     {
      "name": "Tolgahan Özden",
      "mehmet": 5.5,
      "danilo": 6,
      "somer": 6,
      "total": 17.5
     },
     {
      "name": "Şükran Boyraz",
      "mehmet": 4,
      "danilo": 4.5,
      "somer": 4.5,
      "total": 13
     }
    ]
   }
  ]
 },
 {
  "date": "15 Kasım 2026",
  "dateISO": "2026-11-15",
  "title": "15 Kasım eleme gecesi",
  "pot": [
   "Nurten Ocak Tamer",
   "Burçin Oğuz",
   "Bahar Kaya",
   "Enes Vardar"
  ],
  "eliminated": "Nurten Ocak Tamer",
  "rounds": [
   {
    "name": "1. tur",
    "product": "Kereviz",
    "card": {
     "image": "images/eleme-2026-11-15-r1.png",
     "ig": "https://www.instagram.com/p/DfxrZyFDGJ3/"
    },
    "scores": [
     {
      "name": "Enes Vardar",
      "mehmet": 6.5,
      "danilo": 7,
      "somer": 7.5,
      "total": 21
     },
     {
      "name": "Burçin Oğuz",
      "mehmet": 5.5,
      "danilo": 6.5,
      "somer": 7,
      "total": 19
     },
     {
      "name": "Bahar Kaya",
      "mehmet": 5.5,
      "danilo": 6,
      "somer": 6.5,
      "total": 18
     },
     {
      "name": "Nurten Ocak Tamer",
      "mehmet": 5,
      "danilo": 5.5,
      "somer": 6,
      "total": 16.5
     }
    ]
   },
   {
    "name": "2. tur",
    "product": "Ravioli",
    "card": {
     "image": "images/eleme-2026-11-15-r2.png",
     "ig": "https://www.instagram.com/p/DfyAa7wE95D/"
    },
    "scores": [
     {
      "name": "Burçin Oğuz",
      "mehmet": 6,
      "danilo": 7.5,
      "somer": 6.5,
      "total": 20
     },
     {
      "name": "Enes Vardar",
      "mehmet": 6,
      "danilo": 7,
      "somer": 6,
      "total": 19
     },
     {
      "name": "Bahar Kaya",
      "mehmet": 5.5,
      "danilo": 6.5,
      "somer": 6,
      "total": 18
     },
     {
      "name": "Nurten Ocak Tamer",
      "mehmet": 4.5,
      "danilo": 6,
      "somer": 6,
      "total": 16.5
     }
    ]
   }
  ]
 }
];
