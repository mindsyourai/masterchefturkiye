/* MasterChef Türkiye 2026 — veri dosyası
   Kaynak: tam sezon transkript dosyası (tum_kompakt.txt, 132 bölüm) + 27 Ekim 2026 (590 sayfalık grup transkripti).
   Yeni transkript geldiğinde: EPISODES dizisinin BAŞINA yeni bir bölüm nesnesi ekle,
   CONTESTANTS içindeki ilgili yarışmacının wins / status alanını güncelle.
   Bilinmeyen yemek/kazanan ASLA uydurulmaz — "bilinmiyor" olarak bırakılır.
   Yemek adları ORİJİNAL haliyle yazılır (Türkçe Türkçe, yabancı yabancı dilde). */
const SITE = {
 "eliminated": [
  {
   "date": "16 Ağustos 2026",
   "name": "Demirhan Ali Tekin"
  },
  {
   "date": "23 Ağustos 2026",
   "name": "Gülbahar Meşe"
  },
  {
   "date": "30 Ağustos 2026",
   "name": "Simge Çıtak"
  },
  {
   "date": "6 Eylül 2026",
   "name": "Koray Saygı"
  },
  {
   "date": "13 Eylül 2026",
   "name": "Cansu Şöhret"
  },
  {
   "date": "20 Eylül 2026",
   "name": "Faruk Garip"
  },
  {
   "date": "27 Eylül 2026",
   "name": "Recep Batur"
  },
  {
   "date": "4 Ekim 2026",
   "name": "Batuhan Nazikoğlu"
  },
  {
   "date": "11 Ekim 2026",
   "name": "Buse Baştan"
  },
  {
   "date": "18 Ekim 2026",
   "name": "Şiringül Kaya"
  },
  {
   "date": "25 Ekim 2026",
   "name": "Emre İrkilmez"
  },
  {
   "date": "1 Kasım 2026",
   "name": "Hasan Alp Karabacak"
  },
  {
   "date": "8 Kasım 2026",
   "name": "Kübra Satılmış"
  },
  {
   "date": "15 Kasım 2026",
   "name": "Nurten Ocak Tamer"
  },
  {
   "date": "22 Kasım 2026",
   "name": "Şükran Boyraz"
  },
  {
   "date": "29 Kasım 2026",
   "name": "Şadi Altınay"
  },
  {
   "date": "6 Aralık 2026",
   "name": "Burçin Oğuz"
  },
  {
   "date": "13 Aralık 2026",
   "name": "Eyüp Can Güneş"
  },
  {
   "date": "20 Aralık 2026",
   "name": "Elif Nilay Özgen"
  }
 ],
 "note": "Tam sezon transkript dosyası çıkarıldı (132 bölüm + 27 Ekim): 147 bölüm, 2.803 yemek kaydı. 6 Kasım artık transkriptten (Kırmızı kazandı, Tolgahan dokunulmazlık, Şadi + Kübra aday; Tolgahan potada kaldı). 7 Kasım son takım oyunu (Kırmızı 4-3, Armağan son dokunulmazlık); 8 Kasım eleme web doğrulamasıyla işlendi — Kübra elendi, 13 kaldı (transkript bekleniyor, tam yemekler gelince düzeltilecek). 9 Kasım 14. hafta kaptanlık web doğrulamasıyla işlendi — Tolga Mavi kaptan, Tolgahan Kırmızı kaptan (kaptanlık yemeği bilinmiyor, transkript bekleniyor; takım kadroları MK'den geldi (Enes Mavi, 10 Kas doğrulandı); yeni eleme sistemi duyuruldu (dokunulmazlık sadece kendini korur, Pazar potası 4 kişi). 10 Kasım web doğrulamasıyla işlendi — Mavi 4-3 kazandı (Atatürk'ün sevdiği yemekler), Nilay bireysel dokunulmazlık (balıklı ekmek), ilk aday Nurten. 11 Kasım transkript doğrulamasıyla işlendi — Kırmızı 4-3 kazandı (kebap gecesi; 7. kebap Altı Ezmeli), Armağan bireysel dokunulmazlık (cennet hurması; final ikilisi Armağan + Eyüp Can), ikinci aday Burçin. Pota: Nurten + Burçin. 12 Kasım MK'nin bildirdiği sonuçlarla işlendi — Mavi 5-2 kazandı (mantar gecesi), Tolgahan bireysel dokunulmazlık (Milyon Dolar Chicken Casserole), üçüncü aday Bahar. Pota: Nurten + Burçin + Bahar. 13 Kasım MK'nin bildirdiği sonuçlarla işlendi — ödül oyunu (ana takım yarışmasının parçası değil; 112 Acil Sağlık menüsü, seyirci jürisi 8 kişi 5 tabağı puanladı, Kırmızı 25-15), bireysel finalde Tolgahan Bahar'ı geçerek 100.000 TL kazandı; konsey yok, pota Nurten + Burçin + Bahar. 14 Kasım MK'nin bildirdiği sonuçlarla işlendi — dördüncü takım oyununu Kırmızı 12-8 kazandı (eski yarışmacılar jüri: Sergen & Hasan 3-2, Esra & Dilara 2-3, Metin & Kıvanç 1-4, Semih & Kerem 2-3); Ayşe bireysel dokunulmazlık kazandı, konsey 4. adayı belirledi: Enes, pota Nurten + Burçin + Bahar + Enes. Bilinmeyen yemek/kazanan uydurulmaz — 'bilinmiyor' yazılır. 15 Kasım MK'nin bildirdiği sonuçlarla işlendi — eleme gecesi (1. tur kereviz, 2. tur ravioli; şef puanları kartlarda): genel toplam Enes 40, Burçin 39, Bahar 36, Nurten 33 — Nurten elendi, 12 kaldı. 16 Kasım MK'nin bildirdiği sonuçlarla işlendi — 15. hafta kaptanlık (kuru fasulye pilav; son ikili Ayşe + Armağan, klasik kuru fasulyesiyle Ayşe kazandı, Mavi kaptan; Kırmızı kaptan olarak Şükran'ı seçti). Kaptan düellosu (Fransız omlet) Ayşe kazandı; ödül olarak Tolgahan'ı aldı, Burçin'i verdi (Burçin Mavi'de olmak istemediğini söyledi); Tolga Muhammed'i almadığı için kızdı. 17 Kasım MK'nin bildirdiği sonuçlarla işlendi — Mavi 5-2 kazandı (kiş/tart gecesi, 7 düello; Kırmızı takımda kiş hamurlarının tamamını Armağan yaptı, Şadi'ninki hariç), Nilay bireysel dokunulmazlık (Hatay Mortadella), ilk aday Şükran. Pota: Şükran. 18 Kasım MK'nin bildirdiği sonuçlarla işlendi — Kırmızı 5-2 kazandı (dolma gecesi, 7 düello; gecenin yemeği Şükran'ın Mumbar'ı; şefler Eyüp Can'ın Kaburga dolması kararını sorguladı). Mavi'nin bireysel dokunulmazlık oyununu (sıfır atık yaratıcı tabaklar, final ikilisi Enes + Bahar) Enes kazandı; oylamada ikinci aday Tolgahan oldu (Eyüp, Tolga'nın ona oy vermemesiyle kurtuldu). Pota: Şükran + Tolgahan. 19 Kasım MK'nin bildirdiği sonuçlarla işlendi — Mavi 4-3 kazandı (tatlı gecesi, 7 düello), Armağan bireysel dokunulmazlık (Kinoa), üçüncü aday Şadi (oybirliği). Pota: Şükran + Tolgahan + Şadi. 20 Kasım ödül oyunu takım oyunu değildi (Armağan kazandı, 100.000 TL); karta işlenmedi. 21 Kasım MK'nin bildirdiği sonuçlarla işlendi — Mavi 8-7 kazandı (misafir jüri: Kadir Ezildi 2-3, Yasemin Sakallıoğlu 4-1, Sibel Turnagöl 2-3; 5 tabak: Zeytinyağlı dolma Nilay, Çorba Bahar, Avcı böreği yarım puan, Patlıcan yemeği Eyüp Can, Tatlı Şadi), Nilay bireysel dokunulmazlık, dördüncü aday Armağan (konsey oylaması). Pota: Şükran + Tolgahan + Şadi + Armağan (4 kişi, yeni sistem). 22 Kasım web doğrulamasıyla işlendi — eleme gecesi (1. tur yer elması, 2. tur Somer Şef'in 'Ben Saksı Değilim'i; tur toplamları: Armağan 42, Şadi 39.5, Tolgahan 35, Şükran 34 — Şükran elendi, 11 kaldı; şef başına puan dağılımı MK transkriptinden geldi). 24 Kasım: Şef Karnesi'ne box plot ve tabak tabak şef karşılaştırma grafikleri eklendi; kartlarda hafta yerine tarih aralığı gösteriliyor; sayfanın altına eleme gecesi yorumu eklendi. 23 Kasım MK'nin bildirdiği sonuçlarla işlendi — 16. hafta kaptanlık (en iyi döneri Muhammed yaptı, Mavi kaptan; Kırmızı kaptan olarak Eyüp Can'ı seçti; +1'er puan: Muhammed 79, Eyüp Can 52). 24 Kasım Öğretmenler Günü ödül oyunu takım oyunu değildi (Armağan kazandı, 100.000 TL); puan değiştirmedi. 25 Kasım MK'nin bildirdiği sonuçlarla işlendi — 16. haftanın ilk takım oyununu Mavi 5-2 kazandı (Mavi'de Burçin hariç herkes düello kazandı, Kırmızı'da tek kazanan Eyüp Can 2 düello kazandı; düello yemek adları ve eşleşmeleri bilinmiyor, transkript bekleniyor). 26 Kasım web doğrulamasıyla işlendi — 16. haftanın ikinci takım oyununu Kırmızı kazandı (Fransız mutfağı gecesi; 7 yemek: Poireaux Vinaigrette, Salade Niçoise, Poulet Chasseur, Fricassée De Poulet, Poulet Au Vinaigre, Sole Meunière, Île Flottante; takım oyununun skoru yayımlanmadı), bireysel dokunulmazlığı Muhammed (Prik Nam Pla ve Çıtırlı Kai Jeow) kazandı, 8. dokunulmazlığı (+3, 76 → 79); oylarla potaya giren: Ayşe (2. aday). Pota: Bahar + Ayşe. Hafta 16'da durum 1-1. 27 Kasım web doğrulamasıyla işlendi — 16. haftanın üçüncü takım oyununu Mavi kazandı (haftada durum 2-1 Mavi lehine; menü: Sebzeli Bibimbap, Ali Nazik Kebabı, Levrek Provençale, Focaccia, Musakhan); Kırmızı'nın bireysel dokunulmazlık oyununu Armağan kazandı, 6. dokunulmazlığı (+3, 67 → 70; yemek: Zeytinyağlı Portakallı Yer Elması); üçüncü eleme adayı Eyüp Can (MK doğruladı). Pota: Bahar + Ayşe + Eyüp Can. 28 Kasım MK'nin bildirdiği sonuçlarla işlendi — 16. haftanın dördüncü ve son takım oyununu (eski oyuncular jüri: Eda & Rıfat 4-1, Eda & Nigar 1-4, Sefa & Furkan 2-3, Beyza & Erim 2-3; toplam Mavi 9 — Kırmızı 11) Kırmızı 11-9 kazandı; haftada durum 2-2. Kırmızı kaptan Eyüp Can oynamamasına rağmen 4 kişiyle kazandı. Mavi'nin bireysel dokunulmazlık oyununu Muhammed kazandı, 9. dokunulmazlığı (+3, 79 → 82); oylamada dördüncü eleme adayı Şadi oldu (Ayşe Şadi ve Tolga'ya oy vererek belirleyici oldu). Pota: Bahar + Ayşe + Eyüp Can + Şadi (4 kişi). 29 Kasım MK'nin bildirdiği sonuçlarla işlendi — eleme gecesi (1. tur ayva, 2. tur Mehmet Şef'in Kereviz Katmeri; tur toplamları: Ayşe 42.5, Eyüp Can 37.5, Bahar 37, Şadi 36.5 — Şadi elendi, 10 kaldı; şef başına puan dağılımı MK'den geldi). 10 Aralık ödül oyunu takım oyunu değildi (eski yarışmacılar jüri: Beril & Gamze 1-4, Alper & Mehmet Akif 3-2, Ayşe & Zeynep 3-2, Özkan & Hakan 3-2, Suna & Burak 1-4; Kırmızı 14-11, sinema ödülü); puan değiştirmedi. 11 Aralık MK'nin bildirdiği sonuçlarla işlendi — 18. haftanın üçüncü takım oyununu Mavi 6-1 kazandı (gala menüsü; düellolar: Ayşe>Enes, Ayşe>Tolgahan, Nilay>Bahar, Bahar+Ayşe>Armağan, Eyüp Can>Enes, Muhammed>Tolgahan, Tolga>Armağan); haftada durum 2-1 Mavi lehine. Kırmızı'nın bireysel dokunulmazlık oyununu Armağan kazandı, 8. dokunulmazlığı (+3, 77 → 80); üçüncü eleme adayı Enes (takım oyunu sırasında Tolgahan'la kavga etti). Pota: Tolgahan + Eyüp Can + Enes. Yarın son takım oyunu: ev yemekleri. 12 Aralık son takım oyunu (ev yemekleri, 4 misafir jüri): Kırmızı 11-9 kazandı, haftada durum 2-2. Yemekler: Pizza Eyüp Can 3-1, Çorba Bahar 3-1, Beğendi 2-2 berabere, Yaprak sarma Nilay 4-0, Ayva tatlısı Enes 3-1. Bireysel dokunulmazlığı Bahar kazandı (4. dokunulmazlığı, 66 → 69); 4. aday Muhammed (tüm takım arkadaşlarının oylarıyla, 5 hafta aradan sonra ilk potası). Eleme potası: Tolgahan + Eyüp Can + Enes + Muhammed. 16 Aralık 2. takım oyunu (açık ateş, eski yarışmacılar misafir — Mavi: Metin, Emre, Akın, Eray; Kırmızı: Esra, Barbaros, Gizem, Araz): Mavi kazandı, haftada 1-1 (5. yemek detayı bekleniyor). Armağan dokunulmazlık kazandı (9., +3 → 84); Nilay oylarla 2. aday (potada Bahar + Nilay). 17 Aralık 3. takım oyunu (eski yarışmacılar misafir — Mavi: Hasan, Nihan, Beyza, Eylül; Kırmızı: Kerem, Melih, Sefa, Ekin): Kırmızı 4-3 kazandı, haftada 2-1. Tolga dokunulmazlık kazandı (2., +3 → 74); Tolgahan 3. aday (potada Bahar + Nilay + Tolgahan). 18 Aralık ödül oyunu (eski yarışmacılar jüri): Kırmızı 18-7 kazandı, 200.000 TL ödülü Lezzet Baba Eren'in kızına hediye etti; puan ve pota değişmedi. 19 Aralık son takım oyunu: Kırmızı 21-14 kazandı, haftayı 3-1 aldı. Tolga dokunulmazlık kazandı (3., +3 → 77); Ayşe 4. aday (potada Bahar + Nilay + Tolgahan + Ayşe), eleme 20 Aralık.",
 "remaining": [
  "Armağan Kırant",
  "Muhammed Yahya Haliloğlu",
  "Tolga Çakuş",
  "Tolgahan Özden",
  "Ayşe Nur İnal",
  "Bahar Kaya",
  "Enes Vardar"
 ],
 "subtitle": "Gün gün yemek listesi — kim ne pişirdi, kim kazandı",
 "title": "MasterChef Türkiye 2026",
 "transcriptComplete": [
  "13 Haziran 2026",
  "14 Haziran 2026",
  "20 Haziran 2026",
  "21 Haziran 2026",
  "22 Haziran 2026",
  "23 Haziran 2026",
  "24 Haziran 2026",
  "25 Haziran 2026",
  "26 Haziran 2026",
  "27 Haziran 2026",
  "28 Haziran 2026",
  "29 Haziran 2026",
  "30 Haziran 2026",
  "1 Temmuz 2026",
  "2 Temmuz 2026",
  "3 Temmuz 2026",
  "4 Temmuz 2026",
  "5 Temmuz 2026",
  "6 Temmuz 2026",
  "7 Temmuz 2026",
  "8 Temmuz 2026",
  "9 Temmuz 2026",
  "10 Temmuz 2026",
  "11 Temmuz 2026",
  "12 Temmuz 2026",
  "13 Temmuz 2026",
  "14 Temmuz 2026",
  "15 Temmuz 2026",
  "16 Temmuz 2026",
  "17 Temmuz 2026",
  "18 Temmuz 2026",
  "19 Temmuz 2026",
  "20 Temmuz 2026",
  "21 Temmuz 2026",
  "23 Temmuz 2026",
  "24 Temmuz 2026",
  "25 Temmuz 2026",
  "26 Temmuz 2026",
  "27 Temmuz 2026",
  "29 Temmuz 2026",
  "30 Temmuz 2026",
  "31 Temmuz 2026",
  "1 Ağustos 2026",
  "2 Ağustos 2026",
  "4 Ağustos 2026",
  "5 Ağustos 2026",
  "6 Ağustos 2026",
  "7 Ağustos 2026",
  "8 Ağustos 2026",
  "10 Ağustos 2026",
  "11 Ağustos 2026",
  "12 Ağustos 2026",
  "13 Ağustos 2026",
  "14 Ağustos 2026",
  "16 Ağustos 2026",
  "17 Ağustos 2026",
  "19 Ağustos 2026",
  "20 Ağustos 2026",
  "21 Ağustos 2026",
  "22 Ağustos 2026",
  "23 Ağustos 2026",
  "24 Ağustos 2026",
  "25 Ağustos 2026",
  "27 Ağustos 2026",
  "28 Ağustos 2026",
  "29 Ağustos 2026",
  "30 Ağustos 2026",
  "31 Ağustos 2026",
  "1 Eylül 2026",
  "2 Eylül 2026",
  "3 Eylül 2026",
  "4 Eylül 2026",
  "6 Eylül 2026",
  "7 Eylül 2026",
  "8 Eylül 2026",
  "9 Eylül 2026",
  "10 Eylül 2026",
  "11 Eylül 2026",
  "12 Eylül 2026",
  "13 Eylül 2026",
  "14 Eylül 2026",
  "15 Eylül 2026",
  "16 Eylül 2026",
  "17 Eylül 2026",
  "18 Eylül 2026",
  "19 Eylül 2026",
  "20 Eylül 2026",
  "21 Eylül 2026",
  "22 Eylül 2026",
  "23 Eylül 2026",
  "24 Eylül 2026",
  "25 Eylül 2026",
  "26 Eylül 2026",
  "27 Eylül 2026",
  "28 Eylül 2026",
  "29 Eylül 2026",
  "30 Eylül 2026",
  "1 Ekim 2026",
  "2 Ekim 2026",
  "3 Ekim 2026",
  "4 Ekim 2026",
  "5 Ekim 2026",
  "6 Ekim 2026",
  "7 Ekim 2026",
  "8 Ekim 2026",
  "9 Ekim 2026",
  "10 Ekim 2026",
  "11 Ekim 2026",
  "12 Ekim 2026",
  "13 Ekim 2026",
  "14 Ekim 2026",
  "15 Ekim 2026",
  "16 Ekim 2026",
  "17 Ekim 2026",
  "18 Ekim 2026",
  "19 Ekim 2026",
  "20 Ekim 2026",
  "21 Ekim 2026",
  "22 Ekim 2026",
  "24 Ekim 2026",
  "25 Ekim 2026",
  "26 Ekim 2026",
  "27 Ekim 2026",
  "28 Ekim 2026",
  "29 Ekim 2026",
  "30 Ekim 2026",
  "31 Ekim 2026",
  "1 Kasım 2026",
  "2 Kasım 2026",
  "3 Kasım 2026",
  "5 Kasım 2026",
  "6 Kasım 2026",
  "7 Kasım 2026"
 ],
 "updated": "30 Aralık 2026"
};

/* Yarışmacılar — wins: yalnızca kaynaklarda açıkça yazan galibiyetler.
   status: "yarışıyor" | "elendi" | "seçmelerde elendi" | "yedek" */
const CONTESTANTS = [
 {
  "apron": 1,
  "elimDate": "4 Ekim 2026",
  "group": "1. Grup",
  "name": "Batuhan Nazikoğlu",
  "short": "Batuhan",
  "status": "elendi",
  "wins": [
   "17 Tem — Ali Nazik (1. önlük)",
   "11 Eyl — bireysel dokunulmazlık (patlıcan)"
  ]
 },
 {
  "apron": 2,
  "elimDate": "20 Aralık 2026",
  "group": "1. Grup",
  "name": "Elif Nilay Özgen",
  "photo": "images/elif-nilay-ozgen.jpg",
  "short": "Nilay",
  "status": "elendi",
  "wins": [
   "18 Tem — önlük (tavukla yaratıcı tabak)",
   "26 Eyl — bireysel dokunulmazlık",
   "24 Eki — bireysel dokunulmazlık",
   "11 Ağu — bireysel dokunulmazlık (egg fried rice)",
   "3 Eki — bireysel dokunulmazlık (Halep vişne kebabı)",
   "25 Eyl — ödül oyunu (Ödül oyunu — Bayramiç beyazı (bireysel etap), 100.000 TL)",
   "10 Kas — bireysel dokunulmazlık (balıklı ekmek)",
   "17 Kas — bireysel dokunulmazlık (Hatay Mortadella)",
   "21 Kas — bireysel dokunulmazlık",
   "2 Ara — bireysel dokunulmazlık (donut)",
   "8 Ara — bireysel dokunulmazlık"
  ]
 },
 {
  "apron": 3,
  "elimDate": "1 Kasım 2026",
  "group": "1. Grup",
  "name": "Hasan Alp Karabacak",
  "short": "Hasan Alp",
  "status": "elendi",
  "wins": [
   "19 Tem — önlük (yemek bilinmiyor)",
   "20 Ağu — bireysel dokunulmazlık (armutla yaratıcı tabak)",
   "26 Eki — kaptanlık (Kırmızı kaptan; Kübra'nın seçimi)",
   "12 Ağu — bireysel dokunulmazlık (Semizotlu süt ve çiğ balık salamura)",
   "27 Ağu — bireysel dokunulmazlık (Barbunya plaki tabağı)",
   "4 Eyl — bireysel dokunulmazlık (Sandal sefası)",
   "12 Eyl — bireysel dokunulmazlık (Sıfır atık tabağı)"
  ]
 },
 {
  "apron": 4,
  "elimDate": "18 Ekim 2026",
  "group": "1. Grup",
  "name": "Şiringül Kaya",
  "short": "Şiringül",
  "status": "elendi",
  "wins": [
   "20 Tem — önlük (kuzu kulağını merkeze alan yaratıcı tabak)",
   "24 Eyl — bireysel dokunulmazlık (Şeftali tart tatin)"
  ]
 },
 {
  "apron": 5,
  "group": "1. Grup",
  "name": "Enes Vardar",
  "photo": "images/enes-vardar.jpg",
  "short": "Enes",
  "status": "yarışıyor",
  "wins": [
   "21 Tem — önlük (kazandibi)",
   "22 Eki — bireysel dokunulmazlık",
   "19 Eyl — bireysel dokunulmazlık (Izgara yürek)",
   "28 Eyl — ödül oyunu (Ödül oyunu 2. etap — Hünnap yaratıcılık, 100.000 TL)",
   "18 Kas — bireysel dokunulmazlık (sıfır atık yaratıcı tabaklar)",
   "1 Ara — bireysel dokunulmazlık"
  ]
 },
 {
  "apron": 6,
  "elimDate": "13 Aralık 2026",
  "group": "2. Grup",
  "name": "Eyüp Can Güneş",
  "photo": "images/eyup-can-gunes.jpg",
  "short": "Eyüp Can",
  "status": "elendi",
  "wins": [
   "23 Tem — önlük (Altı Ezmeli Kebap)",
   "13 Ağu — bireysel dokunulmazlık (Bıçak arası)",
   "31 Ağu — kaptanlık (Tantuni, Mavi kaptan)",
   "29 Eyl — kaptanlık (Çiğ köfte, Mavi kaptan)"
  ]
 },
 {
  "apron": 7,
  "elimDate": "16 Ağustos 2026",
  "group": "2. Grup",
  "name": "Demirhan Ali Tekin",
  "short": "Demirhan",
  "status": "elendi",
  "wins": [
   "24 Tem — önlük (yemek bilinmiyor)"
  ]
 },
 {
  "apron": 8,
  "elimDate": "15 Kasım 2026",
  "group": "2. Grup",
  "name": "Nurten Ocak Tamer",
  "photo": "images/nurten-ocak-tamer.jpg",
  "short": "Nurten",
  "status": "elendi",
  "wins": [
   "25 Tem — önlük (su böreği)",
   "5 Kas — bireysel dokunulmazlık (zeytinyağlı kuru incir dolması, kariyerinde ilk)"
  ]
 },
 {
  "apron": 9,
  "elimDate": "29 Kasım 2026",
  "group": "2. Grup",
  "name": "Şadi Altınay",
  "photo": "images/sadi-altinay.jpg",
  "short": "Şadi",
  "status": "elendi",
  "wins": [
   "26 Tem — önlük (yemek bilinmiyor)",
   "13 Eki — bireysel dokunulmazlık (Fesenjan)",
   "7 Eki — bireysel dokunulmazlık (Eton Mess)",
   "19 Eki — kaptanlık (Tiramisu, Mavi kaptan)"
  ]
 },
 {
  "apron": 10,
  "elimDate": "6 Aralık 2026",
  "group": "2. Grup",
  "instagram": {
   "followers": "15 B",
   "handle": "burcinoguz"
  },
  "name": "Burçin Oğuz",
  "photo": "images/burcin-oguz.jpg",
  "short": "Burçin",
  "status": "elendi",
  "wins": [
   "27 Tem — önlük (tiramisu)",
   "22 Eyl — bireysel dokunulmazlık (köfteli İslim kebabı)",
   "18 Eyl — bireysel dokunulmazlık",
   "20 Eki — bireysel dokunulmazlık",
   "10 Ağu — kaptanlık (menemen, Mavi kaptan)"
  ]
 },
 {
  "apron": 11,
  "group": "3. Grup",
  "instagram": {
   "followers": "30 B",
   "handle": "mastercheftolga"
  },
  "name": "Tolga Çakuş",
  "photo": "images/tolga-cakus.jpg",
  "short": "Tolga",
  "status": "yarışıyor",
  "wins": [
   "29 Tem — önlük (Hatay usulü tepsi kebabı)",
   "15 Eki — bireysel dokunulmazlık",
   "17 Ara — bireysel dokunulmazlık",
   "19 Ara — bireysel dokunulmazlık",
   "7 Eyl — kaptanlık (Kayseri yağlaması, Mavi kaptan)",
   "6 Eki — kaptanlık (Kaymaklı havuç dilimi Antep baklavası, Mavi kaptan)",
   "7 Ara — kaptanlık (baklava hamurlu levrek, Mavi kaptan)",
   "17 Eyl — ödül oyunu (Cennet çamuru (final), 100.000 TL)"
  ]
 },
 {
  "apron": 12,
  "group": "3. Grup",
  "instagram": {
   "followers": "140 B",
   "handle": "muhammed.chefff"
  },
  "name": "Muhammed Yahya Haliloğlu",
  "photo": "images/muhammed-haliloglu.jpg",
  "short": "Muhammed",
  "status": "yarışıyor",
  "wins": [
   "30 Tem — önlük (yemek bilinmiyor)",
   "27 Eki — bireysel dokunulmazlık (lavaş kebabı)",
   "17 Eki — bireysel dokunulmazlık",
   "14 Ağu — bireysel dokunulmazlık (Burratalı tabak)",
   "22 Ağu — bireysel dokunulmazlık (Lavaşlı köfte)",
   "10 Eyl — bireysel dokunulmazlık (Kızılcıklı tabak)",
   "8 Eki — bireysel dokunulmazlık (Kuru dolma yorumu (kuzu + patlıcan))",
   "10 Eki — bireysel dokunulmazlık (Asitte pişmiş sardalya (sıfır atık))",
   "26 Kas — bireysel dokunulmazlık (Prik Nam Pla ve Çıtırlı Kai Jeow)",
   "28 Kas — bireysel dokunulmazlık",
   "17 Ağu — kaptanlık (Tepsi pizza, Mavi kaptan)",
   "12 Eki — kaptanlık (Cağ kebabı, Mavi kaptan)"
  ]
 },
 {
  "apron": 13,
  "group": "3. Grup",
  "name": "Ayşe Nur İnal",
  "photo": "images/ayse-nur-inal.jpg",
  "short": "Ayşe",
  "status": "yarışıyor",
  "wins": [
   "31 Tem — önlük (Empanada — teyit edilecek)",
   "16 Eki — bireysel dokunulmazlık (banduma)",
   "30 Eki — ödül oyunu (100.000 TL)",
   "3 Eyl — bireysel dokunulmazlık (Cubano sandviç)",
   "14 Kas — bireysel dokunulmazlık",
   "14 Eki — ödül oyunu (Pastel de Choclo (2. etap), 100.000 TL)",
   "16 Kas — kaptanlık (Kuru fasulye pilav, Mavi kaptan)",
   "9 Ara — bireysel dokunulmazlık (acı biber)"
  ]
 },
 {
  "apron": 14,
  "elimDate": "8 Kasım 2026",
  "group": "3. Grup",
  "name": "Kübra Satılmış",
  "short": "Kübra",
  "status": "elendi",
  "wins": [
   "1 Ağu — önlük (sebze güveci)",
   "16 Eyl — bireysel dokunulmazlık",
   "26 Eki — kaptanlık (testi kebabı, Mavi kaptan)",
   "3 Kas — bireysel dokunulmazlık (karidesli dumpling)",
   "9 Eki — bireysel dokunulmazlık (Enchiladas Rojas (vejetaryen))"
  ]
 },
 {
  "apron": 15,
  "elimDate": "23 Ağustos 2026",
  "group": "3. Grup",
  "name": "Gülbahar Meşe",
  "short": "Gülbahar",
  "status": "elendi",
  "wins": [
   "2 Ağu — önlük (ekler)"
  ]
 },
 {
  "apron": 16,
  "elimDate": "30 Ağustos 2026",
  "group": "4. Grup",
  "name": "Simge Çıtak",
  "short": "Simge",
  "status": "elendi",
  "wins": [
   "4 Ağu — önlük (pideli köfte)",
   "25 Ağu — bireysel dokunulmazlık"
  ]
 },
 {
  "apron": 17,
  "group": "4. Grup",
  "instagram": {
   "followers": "28 B",
   "handle": "baharatplay"
  },
  "name": "Bahar Kaya",
  "photo": "images/bahar-kaya.jpg",
  "short": "Bahar",
  "status": "yarışıyor",
  "wins": [
   "5 Ağu — önlük (levreği merkeze alan yaratıcı tabak)",
   "8 Eyl — bireysel dokunulmazlık (helva-i hakani)",
   "21 Eki — bireysel dokunulmazlık",
   "23 Eyl — bireysel dokunulmazlık (Şekeri meyvelerden gelen tatlı)",
   "12 Ara — bireysel dokunulmazlık"
  ]
 },
 {
  "apron": 18,
  "elimDate": "22 Kasım 2026",
  "group": "4. Grup",
  "name": "Şükran Boyraz",
  "photo": "images/sukran-boyraz.jpg",
  "short": "Şükran",
  "status": "elendi",
  "wins": [
   "6 Ağu — önlük (sebzeli gyoza)",
   "21 Ağu — bireysel dokunulmazlık (Eli böğründe)",
   "28 Ağu — bireysel dokunulmazlık (Çeşmi Nigar çorbası)",
   "1 Eyl — bireysel dokunulmazlık (İrmik helvası)",
   "21 Eyl — kaptanlık (Lahmacun, Mavi kaptan)",
   "16 Kas — kaptanlık (Ayşe'nin seçimi, Kırmızı kaptan)"
  ]
 },
 {
  "apron": 19,
  "group": "4. Grup",
  "instagram": {
   "followers": "62 B",
   "handle": "armagankirantt"
  },
  "name": "Armağan Kırant",
  "photo": "images/armagan-kirant.jpg",
  "short": "Armağan",
  "status": "yarışıyor",
  "wins": [
   "7 Ağu — önlük (asma yaprağını merkeze alan yaratıcı tabaklar)",
   "19 Ağu — bireysel dokunulmazlık",
   "2 Eyl — bireysel dokunulmazlık (incir)",
   "2 Kas — kaptanlık (kıymalı kaşarlı pide, Mavi kaptan)",
   "7 Kas — bireysel dokunulmazlık (Kadın budu yorumu (buğdaylı köfte))",
   "14 Eyl — kaptanlık (Profiterol, Mavi kaptan)",
   "11 Kas — bireysel dokunulmazlık (cennet hurması)",
   "19 Kas — bireysel dokunulmazlık (Kinoa)",
   "27 Kas — bireysel dokunulmazlık",
   "30 Kas — kaptanlık (Croquembouche, Mavi kaptan)",
   "3 Ara — bireysel dokunulmazlık",
   "11 Ara — bireysel dokunulmazlık",
   "16 Ara — bireysel dokunulmazlık"
  ]
 },
 {
  "apron": 20,
  "elimDate": "6 Eylül 2026",
  "group": "4. Grup",
  "name": "Koray Saygı",
  "short": "Koray",
  "status": "elendi",
  "wins": [
   "8 Ağu — önlük (crème brûlée)"
  ]
 },
 {
  "apron": null,
  "elimDate": "27 Eylül 2026",
  "group": "Yedek 1",
  "name": "Recep Batur",
  "short": "Recep",
  "status": "elendi",
  "wins": [
   "15 Ağu — yedekten ana kadroya (testi kebabı)"
  ]
 },
 {
  "apron": null,
  "elimDate": "25 Ekim 2026",
  "group": "Yedek 2",
  "name": "Emre İrkilmez",
  "short": "Emre",
  "status": "elendi",
  "wins": [
   "18 Ağu — yedekten ana kadroya (ratatuy)",
   "29 Ağu — bireysel dokunulmazlık (Narenciye soslu levrek)",
   "15 Eyl — bireysel dokunulmazlık (Orman meyveli brownie)",
   "24 Ağu — kaptanlık (Fırın sütlaç, Mavi kaptan)"
  ]
 },
 {
  "apron": null,
  "elimDate": "13 Eylül 2026",
  "group": "Yedek 3",
  "name": "Cansu Şöhret",
  "short": "Cansu",
  "status": "elendi",
  "wins": [
   "26 Ağu — yedekten ana kadroya (yemek bilinmiyor)"
  ]
 },
 {
  "apron": null,
  "group": "Yedek 4",
  "name": "Tolgahan Özden",
  "photo": "images/tolgahan-ozden.jpg",
  "short": "Tolgahan",
  "status": "yarışıyor",
  "wins": [
   "5 Eyl — yedekten ana kadroya (mantarlı ravioli)",
   "9 Eyl — ödül oyunu",
   "28 Eki — bireysel dokunulmazlık (tavuk baget)",
   "29 Eki — bireysel dokunulmazlık (yeşil mercimek)",
   "31 Eki — bireysel dokunulmazlık (sıfır atık)",
   "30 Eyl — bireysel dokunulmazlık (Meyveli tart)",
   "6 Kas — bireysel dokunulmazlık (Karides muslin + alıç jeli + karides bisk)",
   "12 Kas — bireysel dokunulmazlık (Milyon Dolar Chicken Casserole)",
   "25 Kas — bireysel dokunulmazlık (muşmula)",
   "5 Ara — bireysel dokunulmazlık",
   "5 Eki — ödül oyunu (Tokat Batı (final), 100.000 TL)",
   "15 Ara — bireysel dokunulmazlık"
  ]
 },
 {
  "apron": null,
  "elimDate": "20 Eylül 2026",
  "group": "Yedek 5",
  "name": "Faruk Garip",
  "short": "Faruk",
  "status": "elendi",
  "wins": [
   "7 Eyl — yedekten ana kadroya (yarışmacı oylaması)"
  ]
 },
 {
  "apron": null,
  "elimDate": "11 Ekim 2026",
  "group": "Yedek 6",
  "name": "Buse Baştan",
  "short": "Buse",
  "status": "elendi",
  "wins": [
   "7 Eyl civarı — yedekten ana kadroya (halk oylaması, ~%74)"
  ]
 },
 {
  "apron": null,
  "group": "1. Grup (seçmeler)",
  "name": "Mine",
  "short": "Mine",
  "status": "seçmelerde elendi",
  "wins": [
   "17 Tem — Tur 1 birincisi (tuzlu pataşu)"
  ]
 },
 {
  "apron": null,
  "group": "1. Grup yedek",
  "name": "Hami Efe Hanedan",
  "short": "Hami Efe",
  "status": "seçmelerde elendi",
  "wins": []
 },
 {
  "apron": null,
  "group": "1. Grup yedek",
  "name": "Fatma Yılmaz",
  "short": "Fatma",
  "status": "seçmelerde elendi",
  "wins": []
 },
 {
  "apron": null,
  "group": "1. Grup (seçmeler)",
  "name": "Hatice",
  "short": "Hatice",
  "status": "seçmelerde elendi",
  "wins": []
 },
 {
  "apron": null,
  "group": "1. Grup (seçmeler)",
  "name": "Fazlı Bulut",
  "short": "Fazlı",
  "status": "seçmelerde elendi",
  "wins": []
 },
 {
  "apron": null,
  "group": "1. Grup (seçmeler)",
  "name": "Beyhan Aysal",
  "short": "Beyhan",
  "status": "seçmelerde elendi",
  "wins": []
 },
 {
  "apron": null,
  "group": "1. Grup (seçmeler)",
  "name": "Nevzat Güzel",
  "short": "Nevzat",
  "status": "seçmelerde elendi",
  "wins": []
 }
];

/* Bölümler — EN SON önce. source: "transkript" | "web" | "teyit" */
const EPISODES = [
 {
  "candidates": [],
  "captainRedPoint": false,
  "captains": null,
  "date": "30 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Bahar 97,5, Armağan 90,5. Balık restoranı menüsü. İki kaşık: Armağan (Mehmet Şef, 3. tur) ve Bahar (3. tur).",
    "name": "İkinci finalist gecesi",
    "winner": "Bahar Kaya"
   }
  ],
  "id": "2026-12-30",
  "immunity": null,
  "notes": [
   "Bahar 97,5 puanla ikinci finalist oldu",
   "Final: Muhammed vs Bahar",
   "Armağan 3. turda Mehmet Şef'ten kaşık aldı; Bahar kaşık alan 3. isim"
  ],
  "pot": [],
  "source": "MK",
  "summary": "30 Aralık ikinci finalist gecesi: Bahar 97,5 puanla finale çıktı. Final Muhammed vs Bahar.",
  "teams": null,
  "title": "Final: Muhammed vs Bahar",
  "week": "Final",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [],
  "captainRedPoint": false,
  "captains": null,
  "date": "29 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Muhammed 89 (24+16,5+24+24,5), Armağan 86,5, Bahar 83. Et restoranı menüsü.",
    "name": "Yarı final",
    "winner": "Muhammed Haliloğlu"
   }
  ],
  "id": "2026-12-29",
  "immunity": null,
  "notes": [
   "Muhammed 89 puanla ilk finalist oldu",
   "Armağan 86,5, Bahar 83 — 30 Aralık'ta ikinci finalist için yarışacaklar"
  ],
  "pot": [],
  "source": "GZT + Onedio",
  "summary": "29 Aralık yarı final: Muhammed 89 puanla ilk finalist. Armağan 86,5, Bahar 83.",
  "teams": null,
  "title": "İlk finalist Muhammed (89)",
  "week": "Final",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captainRedPoint": false,
  "captains": null,
  "date": "28 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Bahar 67,5 (21,5+22+24), Ayşe 64,5, Tolga 57. Şeflerin sevdiği yemekler.",
    "name": "Üçüncü yarı finalist gecesi",
    "winner": "Bahar Kaya"
   }
  ],
  "id": "2026-12-28",
  "immunity": null,
  "notes": [
   "Bahar toplam 67,5 puanla üçüncü yarı finalist oldu",
   "Ayşe 64,5, Tolga 57 — ikisi de veda etti",
   "Yarı finalistler: Muhammed + Armağan + Bahar"
  ],
  "pot": [],
  "source": "MK",
  "summary": "28 Aralık üçüncü yarı finalist gecesi: Bahar toplam 67,5 puanla yarı finale çıktı. Ayşe 64,5, Tolga 57.",
  "teams": null,
  "title": "Üçüncü yarı finalist Bahar (67,5)",
  "week": "Final",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captainRedPoint": false,
  "captains": null,
  "date": "27 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Armağan 68 (23+22+23), Bahar 67, Ayşe 61, Tolga 58,5.",
    "name": "İkinci yarı finalist gecesi",
    "winner": "Armağan Kırant"
   }
  ],
  "id": "2026-12-27",
  "immunity": null,
  "notes": [
   "Armağan toplam 68 puanla ikinci yarı finalist oldu",
   "Bahar 67 ile 1 puanla kaçırdı, Ayşe 61, Tolga 58,5",
   "Yarı finalistler: Muhammed + Armağan"
  ],
  "pot": [],
  "source": "MK",
  "summary": "27 Aralık ikinci yarı finalist gecesi: Armağan toplam 68 puanla yarı finale çıktı. Bahar 67, Ayşe 61, Tolga 58,5.",
  "teams": null,
  "title": "İkinci yarı finalist Armağan (68)",
  "week": "Final",
  "weekday": "Pazar"
 },
 {
  "candidates": [],
  "captainRedPoint": false,
  "captains": null,
  "date": "26 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Yeşil başlangıç, kırmızı ana yemek, beyaz tatlı. Muhammed 70 (24+19+27), Bahar 68,5, Armağan 63,5, Tolga 59,5, Ayşe 57,5.",
    "name": "İlk 3 seçimi — finale giden yol",
    "winner": "Muhammed Haliloğlu"
   }
  ],
  "id": "2026-12-26",
  "immunity": null,
  "notes": [
   "Muhammed toplam 70 puanla ilk 3'e ilk giren oldu",
   "Tatlı turunda 27 puan (9 / 9,5 / 8,5) gecenin zirvesi",
   "Bahar 68,5, Armağan 63,5, Tolga 59,5, Ayşe 57,5"
  ],
  "pot": [],
  "source": "MK",
  "summary": "26 Aralık ilk 3 seçimi: Muhammed toplam 70 puanla ilk 3'e ilk giren oldu. Bahar 68,5, Armağan 63,5, Tolga 59,5, Ayşe 57,5.",
  "teams": null,
  "title": "İlk 3'e ilk giren Muhammed (70)",
  "week": "Final",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [],
  "captainRedPoint": false,
  "captains": null,
  "date": "25 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "1. tur: Tolga 19, Tolgahan 19, Enes 18,5. 2. tur: Tolga 30, Tolgahan 29, Enes 24,5. Toplam: Tolga 49, Tolgahan 48, Enes 43. Son ceketi Tolga aldı.",
    "name": "Ceket oyunu son gün",
    "winner": "Tolga Çakuş"
   }
  ],
  "id": "2026-12-25",
  "immunity": null,
  "notes": [
   "Son ceket oyunu: Tolga toplam 49 puanla son ceketi aldı",
   "Tolgahan 48 ile 1 puanla kaçırdı, Enes 43",
   "Ceketliler: Armağan, Bahar, Muhammed, Ayşe, Tolga — final beşlisi belli"
  ],
  "pot": [],
  "source": "MK",
  "summary": "25 Aralık son ceket oyunu: Tolga toplam 49 puanla son ceketi aldı. Tolgahan 48, Enes 43. Final beşlisi: Armağan, Bahar, Muhammed, Ayşe ve Tolga.",
  "teams": null,
  "title": "Son ceket Tolga'nın (49) — final beşlisi belli",
  "week": "20. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [],
  "captainRedPoint": false,
  "captains": null,
  "date": "24 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "1. tur: Ayşe 23,5, Tolgahan 22, Tolga 21, Enes 21. 2. tur: Ayşe 32,5, Tolga 31,5, Enes 27,5, Tolgahan 27. Toplam: Ayşe 56, Tolga 52,5, Tolgahan 49, Enes 48,5. Dördüncü ceketi Ayşe aldı.",
    "name": "Ceket oyunu 4. gün",
    "winner": "Ayşe Nur İnal"
   }
  ],
  "id": "2026-12-24",
  "immunity": null,
  "notes": [
   "Dördüncü ceket oyunu: Ayşe toplam 56 puanla dördüncü ceketi aldı (ceket oyunlarının en yüksek puanı)",
   "Ayşe iki turu da kazandı: 23,5 + 32,5",
   "Armağan + Bahar + Muhammed + Ayşe ceketli; son ceket için Tolga, Tolgahan, Enes"
  ],
  "pot": [],
  "source": "MK",
  "summary": "24 Aralık dördüncü ceket oyunu: Ayşe toplam 56 puanla dördüncü ceketi aldı. Tolga 52,5, Tolgahan 49, Enes 48,5. Son ceket için Tolga, Tolgahan ve Enes yarışacak.",
  "teams": null,
  "title": "Dördüncü ceket Ayşe'nin (56)",
  "week": "20. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [],
  "captainRedPoint": false,
  "captains": null,
  "date": "23 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "1. tur: Muhammed 22, Enes 21,5, Ayşe 21, Tolgahan 20, Tolga 18,5. 2. tur: Muhammed 30, Tolga 30, Ayşe 25, Tolgahan 23, Enes 22. Toplam: Muhammed 52, Tolga 48,5, Ayşe 46, Enes 43,5, Tolgahan 43. Üçüncü ceketi Muhammed aldı.",
    "name": "Ceket oyunu 3. gün",
    "winner": "Muhammed Yahya Haliloğlu"
   }
  ],
  "id": "2026-12-23",
  "immunity": null,
  "notes": [
   "Üçüncü ceket oyunu: Muhammed toplam 52 puanla üçüncü ceketi aldı",
   "Tolga 2. turda Muhammed'le aynı puanı aldı (30) ama 1. tur farkı yetmedi",
   "Armağan + Bahar + Muhammed ceketli; kalan 4 kişi son 2 ceket için yarışacak"
  ],
  "pot": [],
  "source": "MK",
  "summary": "23 Aralık üçüncü ceket oyunu: Muhammed toplam 52 puanla üçüncü ceketi aldı. Tolga 48,5, Ayşe 46, Enes 43,5, Tolgahan 43. Armağan, Bahar ve Muhammed ceketli; kalan 4 kişi son 2 ceket için yarışacak.",
  "teams": null,
  "title": "Üçüncü ceket Muhammed'in (52)",
  "week": "20. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [],
  "captainRedPoint": false,
  "captains": null,
  "date": "22 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "1. tur: Muhammed 30,5, Bahar 27,5, Enes 26,5, Tolgahan 25, Ayşe 20, Tolga 20. 2. tur: Ayşe 24, Bahar 23, Tolga 21,5, Tolgahan 20,5, Enes 20, Muhammed 18. Toplam: Bahar 50,5, Muhammed 48,5, Enes 46,5, Tolgahan 45,5, Ayşe 44, Tolga 41,5. İkinci ceketi Bahar aldı.",
    "name": "Ceket oyunu 2. gün",
    "winner": "Bahar Kaya"
   }
  ],
  "id": "2026-12-22",
  "immunity": null,
  "notes": [
   "İkinci ceket oyunu: Bahar toplam 50,5 puanla ikinci ceketi aldı",
   "1. tur lideri Muhammed (30,5) 2. turda 18 ile geriledi",
   "Ayşe 2. turda 24 ile en iyiydi ama toplamda 5. oldu",
   "Armağan + Bahar ceketli; kalan 5 kişi 3 ceket için yarışacak"
  ],
  "pot": [],
  "source": "MK",
  "summary": "22 Aralık ikinci ceket oyunu: Bahar toplam 50,5 puanla ikinci ceketi aldı. Muhammed 48,5, Enes 46,5, Tolgahan 45,5, Ayşe 44, Tolga 41,5. Armağan ve Bahar ceketli; kalan 5 kişi 3 ceket için yarışacak.",
  "teams": null,
  "title": "İkinci ceket Bahar'ın (50,5)",
  "week": "20. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captainRedPoint": false,
  "captains": null,
  "date": "21 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "1. tur: Armağan 20, Tolgahan 20, Bahar 19,5, Enes 19,5, Ayşe 18,5, Muhammed 17, Tolga 16,5. 2. tur (konuk şef Rafet): Armağan 30,5, Tolga 27,5, Bahar 26,5, Muhammed 25,5, Tolgahan 23,5, Ayşe 22,5, Enes 16,5. Toplam: Armağan 50,5, Bahar 46, Tolga 44, Tolgahan 43,5, Muhammed 42,5, Ayşe 41, Enes 36. İlk ceketi Armağan aldı.",
    "name": "Ceket oyunu",
    "winner": "Armağan Kırant"
   }
  ],
  "id": "2026-12-21",
  "immunity": null,
  "notes": [
   "İlk ceket oyunu: Armağan toplam 50,5 puanla ilk ceketi aldı",
   "1. tur: Armağan ve Tolgahan 20 ile zirvede",
   "2. tur konuk şef Rafet: Armağan 30,5 (8/8/7,5/7), Enes 16,5 ile çöktü",
   "Kalan 6 kişi 4 ceket için yarışacak"
  ],
  "pot": [],
  "source": "MK",
  "summary": "21 Aralık ilk ceket oyunu: Armağan toplam 50,5 puanla ilk ceketi aldı. 1. tur Armağan/Tolgahan 20, Bahar/Enes 19,5, Ayşe 18,5, Muhammed 17, Tolga 16,5. 2. tur (konuk şef Rafet) Armağan 30,5, Tolga 27,5, Bahar 26,5, Muhammed 25,5, Tolgahan 23,5, Ayşe 22,5, Enes 16,5. Kalan 6 kişi 4 ceket için yarışacak.",
  "teams": null,
  "title": "İlk ceket Armağan'ın (50,5)",
  "week": "20. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captainRedPoint": false,
  "captains": {
   "blue": "Ayşe Nur İnal",
   "red": "Elif Nilay Özgen"
  },
  "date": "20 Aralık 2026",
  "eliminated": "Elif Nilay Özgen",
  "games": [
   {
    "detail": "1. etap (ördek): Tolgahan 20,5, Bahar 20, Nilay 18, Ayşe 17,5. 2. etap (Mehmet Şef'in ıstakozlu tabağı): Ayşe 21,5, Tolgahan 19,5, Nilay 18,5, Bahar 18. Toplam: Tolgahan 40, Ayşe 39, Bahar 38, Nilay 36,5. Nilay elendi.",
    "name": "Eleme gecesi",
    "winner": null
   }
  ],
  "id": "2026-12-20",
  "immunity": null,
  "notes": [
   "Eleme gecesi: Nilay elendi (toplam 36,5; Bahar'ın 1,5 puan gerisinde)",
   "1. etap (ördek): Tolgahan 20,5, Bahar 20, Nilay 18, Ayşe 17,5 — Ayşe sonuncuydu",
   "2. etap (Mehmet Şef'in ıstakozlu tabağı): Ayşe 21,5 ile gecenin en iyi etap puanını aldı, toplam 39 ile kurtuldu",
   "Tolga dokunulmazlığı almıştı (3. dokunulmazlık, 77 puan)",
   "Cekete 7 kişi kaldı: Muhammed, Armağan, Tolga, Bahar, Tolgahan, Enes, Ayşe"
  ],
  "pot": [
   "Bahar Kaya",
   "Elif Nilay Özgen",
   "Tolgahan Özden",
   "Ayşe Nur İnal"
  ],
  "source": "MK",
  "summary": "20 Aralık eleme gecesi: Nilay elendi (toplam 36,5). 1. etap ördek: Tolgahan 20,5, Bahar 20, Nilay 18, Ayşe 17,5. 2. etap Mehmet Şef'in ıstakozlu tabağı: Ayşe 21,5, Tolgahan 19,5, Nilay 18,5, Bahar 18. Toplam: Tolgahan 40, Ayşe 39, Bahar 38, Nilay 36,5 — 1. etap sonuncusu Ayşe kurtuldu, Nilay elendi. Cekete 7 kişi kaldı.",
  "teams": {
   "blue": [
    "Ayşe Nur İnal",
    "Tolga Çakuş",
    "Bahar Kaya",
    "Tolgahan Özden"
   ],
   "red": [
    "Elif Nilay Özgen",
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Enes Vardar"
   ]
  },
  "title": "Eleme gecesi: Nilay elendi (36,5), Ayşe 21,5 ile kurtuldu",
  "week": "19. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Ayşe Nur İnal"
  ],
  "captainRedPoint": false,
  "captains": {
   "blue": "Ayşe Nur İnal",
   "red": "Elif Nilay Özgen"
  },
  "date": "19 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Jüri Görkem & Kaan: Kırmızı 5 - 2 Mavi",
    "name": "Jüri puanı",
    "winner": "Kırmızı"
   },
   {
    "detail": "Jüri Çağlar & Murat Can: Mavi 4 - 3 Kırmızı",
    "name": "Jüri puanı",
    "winner": "Mavi"
   },
   {
    "detail": "Jüri Ebru & Duygu: Kırmızı 6 - 1 Mavi",
    "name": "Jüri puanı",
    "winner": "Kırmızı"
   },
   {
    "detail": "Jüri Mert & Serhat: Mavi 4 - 3 Kırmızı",
    "name": "Jüri puanı",
    "winner": "Mavi"
   },
   {
    "detail": "Jüri Nevzat & Muratcan: Kırmızı 4 - 3 Mavi",
    "name": "Jüri puanı",
    "winner": "Kırmızı"
   }
  ],
  "id": "2026-12-19",
  "immunity": {
   "detail": "Bireysel dokunulmazlık: Tolga kazandı (Mavi) — 3. dokunulmazlığı",
   "name": "Bireysel dokunulmazlık",
   "winner": "Tolga Çakuş"
  },
  "notes": [
   "19. hafta son takım oyunu: eski yarışmacılar jüri",
   "Kırmızı 21-14 kazandı, haftayı 3-1 aldı",
   "Mavi dokunulmazlık oynadı: Tolga kazandı (3. dokunulmazlık, +3 → 77)",
   "Ayşe potaya giden 4. isim (potada Bahar + Nilay + Tolgahan + Ayşe)",
   "18 Aralık ödül oyunu: Kırmızı 18-7 kazandı, 200.000 TL ödülü Eren'in kızına hediye etti (puan yok)"
  ],
  "pot": [
   "Bahar Kaya",
   "Elif Nilay Özgen",
   "Tolgahan Özden",
   "Ayşe Nur İnal"
  ],
  "source": "MK",
  "summary": "19 Aralık son takım oyunu (eski yarışmacılar jüri): Kırmızı 21-14 kazandı, haftayı 3-1 aldı. Mavi dokunulmazlık oynadı, Tolga 3. dokunulmazlığını kazandı. Ayşe potaya giden 4. isim; eleme 20 Aralık.",
  "teams": {
   "blue": [
    "Ayşe Nur İnal",
    "Tolga Çakuş",
    "Bahar Kaya",
    "Tolgahan Özden"
   ],
   "red": [
    "Elif Nilay Özgen",
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Enes Vardar"
   ]
  },
  "title": "Son takım oyunu: Kırmızı 21-14, Tolga dokunulmaz, Ayşe potada",
  "week": "19. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [
   "Tolgahan Özden"
  ],
  "captainRedPoint": false,
  "captains": {
   "blue": "Ayşe Nur İnal",
   "red": "Elif Nilay Özgen"
  },
  "date": "17 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Mavi: Tolgahan, Kırmızı: Armağan — Kırmızı kazandı",
    "name": "Soğuk başlangıç",
    "winner": "Armağan Kırant"
   },
   {
    "detail": "Mavi: Ayşe, Kırmızı: Kerem — Kırmızı kazandı",
    "name": "Çorba",
    "winner": "Kerem"
   },
   {
    "detail": "Mavi: Tolga, Kırmızı: Nilay + Melih — Mavi kazandı",
    "name": "Mantar (ara sıcak)",
    "winner": "Tolga Çakuş"
   },
   {
    "detail": "Mavi: Bahar, Kırmızı: Melih — Kırmızı kazandı",
    "name": "Salata",
    "winner": "Melih"
   },
   {
    "detail": "Mavi: Ayşe + Eylül, Kırmızı: Enes — Kırmızı kazandı",
    "name": "Ana yemek (vejetaryen)",
    "winner": "Enes Vardar"
   },
   {
    "detail": "Mavi: Hasan, Kırmızı: Muhammed — Mavi kazandı",
    "name": "Ana yemek",
    "winner": "Hasan"
   },
   {
    "detail": "Mavi: Beyza, Kırmızı: Sefa + Ekin — Mavi kazandı",
    "name": "Tatlı",
    "winner": "Beyza"
   }
  ],
  "id": "2026-12-17",
  "immunity": {
   "detail": "Bireysel dokunulmazlık: Tolga kazandı (Mavi) — 2. dokunulmazlığı",
   "name": "Bireysel dokunulmazlık",
   "winner": "Tolga Çakuş"
  },
  "notes": [
   "19. hafta 3. takım oyunu: eski yarışmacılar yine misafir",
   "Misafirler — Mavi: Hasan, Nihan, Beyza, Eylül; Kırmızı: Kerem, Melih, Sefa, Ekin",
   "Kırmızı 4-3 kazandı, haftada durum Kırmızı 2-1 Mavi",
   "Düello puanları: Armağan +1 (85), Tolga +1 (71), Enes +1 (51)",
   "Mavi dokunulmazlık oynadı: Tolga kazandı (2. dokunulmazlık, +3 → 74)",
   "Tolgahan potaya giden 3. isim (potada Bahar + Nilay + Tolgahan)"
  ],
  "pot": [
   "Bahar Kaya",
   "Elif Nilay Özgen",
   "Tolgahan Özden"
  ],
  "source": "MK",
  "summary": "17 Aralık takım oyunu (eski yarışmacılar misafir): Kırmızı 4-3 kazandı, haftada 2-1 öne geçti. Mavi dokunulmazlık oynadı, Tolga 2. dokunulmazlığını kazandı. Tolgahan potaya giden 3. isim.",
  "teams": {
   "blue": [
    "Ayşe Nur İnal",
    "Tolga Çakuş",
    "Bahar Kaya",
    "Tolgahan Özden"
   ],
   "red": [
    "Elif Nilay Özgen",
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Enes Vardar"
   ]
  },
  "title": "Takım oyunu: Kırmızı 4-3, Tolga dokunulmaz, Tolgahan potada",
  "week": "19. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [
   "Elif Nilay Özgen"
  ],
  "captainRedPoint": false,
  "captains": {
   "blue": "Ayşe Nur İnal",
   "red": "Elif Nilay Özgen"
  },
  "date": "16 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Mavi: Ayşe, Kırmızı: Esra — Kırmızı kazandı",
    "name": "Çorba",
    "winner": "Esra"
   },
   {
    "detail": "Mavi: Tolga + Emre, Kırmızı: Esra — Mavi kazandı",
    "name": "Babaganuş",
    "winner": "Tolga Çakuş + Emre"
   },
   {
    "detail": "Mavi: Metin, Kırmızı: Araz + Barbaros + Muhammed — Mavi kazandı",
    "name": "Şeftali kebabı",
    "winner": "Metin"
   },
   {
    "detail": "Mavi: Emre, Kırmızı: Armağan + Gizem — Mavi kazandı",
    "name": "Ciğer sote",
    "winner": "Emre"
   },
   {
    "detail": "Mavi: Bahar, Kırmızı: Armağan + Gizem — Mavi kazandı",
    "name": "Karnabahar",
    "winner": "Bahar Kaya"
   },
   {
    "detail": "Mavi: Akın, Kırmızı: Muhammed — Kırmızı kazandı",
    "name": "Yağlıkara",
    "winner": "Muhammed Yahya Haliloğlu"
   },
   {
    "detail": "Mavi: Tolga, Kırmızı: Nilay + Barbaros — Mavi kazandı",
    "name": "Tavuk",
    "winner": "Tolga Çakuş"
   },
   {
    "detail": "Mavi: Tolgahan, Kırmızı: Araz — ikisi de kaybetti",
    "name": "Lüfer",
    "winner": null
   },
   {
    "detail": "Mavi: Eray, Kırmızı: Enes — Kırmızı kazandı",
    "name": "Kabak tatlısı",
    "winner": "Enes Vardar"
   }
  ],
  "id": "2026-12-16",
  "immunity": {
   "detail": "Bireysel dokunulmazlık: Armağan kazandı (Kırmızı) — 9. dokunulmazlığı",
   "name": "Bireysel dokunulmazlık",
   "winner": "Armağan Kırant"
  },
  "notes": [
   "19. hafta 2. takım oyunu: açık ateş yemekleri, eski yarışmacılar yine misafir",
   "Misafirler — Mavi: Metin, Emre, Akın, Eray; Kırmızı: Esra, Barbaros, Gizem, Araz",
   "Mavi kazandı, haftada durum 1-1 (bilinen düellolar Mavi 5 - 3 Kırmızı, Lüfer'de ikisi de kaybetti; 5. yemek detayı bekleniyor)",
   "Düello puanları: Tolga +2 (70), Bahar +1 (70), Muhammed +1 (87), Enes +1 (50)",
   "Kırmızı dokunulmazlık oynadı: Armağan kazandı (9. dokunulmazlık, +3 → 84)",
   "Nilay oylarla potaya giden 2. isim (potada Bahar + Nilay)",
   "Gecenin olayı: Nilay, Barbaros'a kızgın"
  ],
  "pot": [
   "Bahar Kaya",
   "Elif Nilay Özgen"
  ],
  "source": "MK",
  "summary": "16 Aralık takım oyunu (açık ateş, eski yarışmacılar misafir): Mavi kazandı, haftada durum 1-1. Kırmızı dokunulmazlık oynadı, Armağan 9. dokunulmazlığını kazandı. Nilay oylarla potaya giden 2. isim.",
  "teams": {
   "blue": [
    "Ayşe Nur İnal",
    "Tolga Çakuş",
    "Bahar Kaya",
    "Tolgahan Özden"
   ],
   "red": [
    "Elif Nilay Özgen",
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Enes Vardar"
   ]
  },
  "title": "Takım oyunu (açık ateş): Mavi kazandı, Armağan dokunulmaz, Nilay potada",
  "week": "19. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [
   "Bahar Kaya"
  ],
  "captainRedPoint": false,
  "captains": {
   "blue": "Ayşe Nur İnal",
   "red": "Elif Nilay Özgen"
  },
  "date": "15 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Mavi: Sergen + Batuhan, Kırmızı: Armağan — Mavi kazandı",
    "name": "Tokat tiriti",
    "winner": "Sergen + Batuhan"
   },
   {
    "detail": "Mavi: Fatma Nur, Kırmızı: Alican — Kırmızı kazandı",
    "name": "Bacaklı çorba",
    "winner": "Alican"
   },
   {
    "detail": "Mavi: Tolgahan, Kırmızı: Armağan — Kırmızı kazandı",
    "name": "Cevizli bat",
    "winner": "Armağan Kırant"
   },
   {
    "detail": "Mavi: Dilara, Kırmızı: Nilay — Mavi kazandı",
    "name": "Kaburgalı bakla sarması",
    "winner": "Dilara"
   },
   {
    "detail": "Mavi: Bahar + Dilara, Kırmızı: Enes — Kırmızı kazandı",
    "name": "Pilav",
    "winner": "Enes Vardar"
   },
   {
    "detail": "Mavi: Batuhan + Tolgahan, Kırmızı: Alican — Kırmızı kazandı",
    "name": "Keşkek",
    "winner": "Alican"
   },
   {
    "detail": "Mavi: Sergen, Kırmızı: Kıvanç — Mavi kazandı",
    "name": "Tokat kebabı",
    "winner": "Sergen"
   },
   {
    "detail": "Mavi: Ayşe + Dilara, Kırmızı: Tanya + Furkan — Kırmızı kazandı",
    "name": "Haşhaşlı çörek",
    "winner": "Tanya + Furkan"
   },
   {
    "detail": "Mavi: Tolga, Kırmızı: Tanya + Furkan — Mavi kazandı",
    "name": "Tırtıl baklava",
    "winner": "Tolga Çakuş"
   }
  ],
  "id": "2026-12-15",
  "immunity": {
   "detail": "Bireysel dokunulmazlık: Tolgahan kazandı (Mavi) — 9. dokunulmazlığı",
   "name": "Bireysel dokunulmazlık",
   "winner": "Tolgahan Özden"
  },
  "notes": [
   "19. hafta 1. takım oyunu: eski yarışmacılar Eren anısına katıldı, Eren'in memleketi Tokat yemekleri yapıldı",
   "Misafirler — Mavi: Sergen, Batuhan, Fatma Nur, Dilara; Kırmızı: Kıvanç, Alican, Tanya, Furkan",
   "Kırmızı 5-4 kazandı (model Kırmızı %62 demişti)",
   "Düello puanları: Armağan +1 (81), Enes +1 (49), Tolga +1 (68)",
   "Mavi dokunulmazlık oynadı: Tolgahan kazandı (9. dokunulmazlık, +3 → 52)",
   "Bahar potaya giden ilk isim"
  ],
  "pot": [
   "Bahar Kaya"
  ],
  "source": "MK",
  "summary": "15 Aralık takım oyunu (Eren anısına Tokat yemekleri, eski yarışmacılar misafir): Kırmızı 5-4 kazandı. Mavi dokunulmazlık oynadı, Tolgahan 9. dokunulmazlığını kazandı. Bahar potaya giden ilk isim.",
  "teams": {
   "blue": [
    "Ayşe Nur İnal",
    "Tolga Çakuş",
    "Bahar Kaya",
    "Tolgahan Özden"
   ],
   "red": [
    "Elif Nilay Özgen",
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Enes Vardar"
   ]
  },
  "title": "Takım oyunu (Eren anısına Tokat): Kırmızı 5-4, Tolgahan dokunulmaz, Bahar potada",
  "week": "19. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captainRedPoint": false,
  "captains": {
   "blue": "Ayşe Nur İnal",
   "red": "Elif Nilay Özgen"
  },
  "date": "14 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Sezonun son kaptanlık oyunu (konuk şef Türev Uludağ'ın tabağı): Ayşe kazandı → Mavi kaptan. Ayşe, Kırmızı kaptan olarak Nilay'ı seçti.",
    "name": "Kaptanlık oyunu",
    "winner": "Ayşe Nur İnal"
   },
   {
    "detail": "Kaptanlar düellosu (avantaj oyunu, crêpe Suzette): Nilay daha iyi yaptı, avantaj Kırmızı takımda.",
    "name": "Kaptanlar düellosu — crêpe Suzette",
    "winner": "Elif Nilay Özgen"
   }
  ],
  "id": "2026-12-14",
  "immunity": null,
  "notes": [
   "19. hafta — sezonun son kaptanlığı: Ayşe kaptanlığı aldı (Türev Uludağ Şef'in tabağı, +1 puan, 47 → 48)",
   "Ayşe, Kırmızı kaptan olarak Nilay'ı seçti (Nilay kaptanlık puanı almaz — sadece seçildi)",
   "Takımlar 4-4: Mavi (Ayşe, Tolga, Bahar, Tolgahan), Kırmızı (Nilay, Muhammed, Armağan, Enes)",
   "Kaptanlar düellosu (crêpe Suzette): Nilay kazandı, avantaj Kırmızı'da",
   "Bu hafta eski yarışmacılar da gelecek",
   "8 yarışmacı kaldı"
  ],
  "pot": [],
  "source": "MK",
  "summary": "14 Aralık kaptanlık gecesi (sezonun son kaptanlığı): Ayşe, Türev Uludağ Şef'in tabağıyla kaptanlığı aldı ve Kırmızı kaptan olarak Nilay'ı seçti. Mavi: Ayşe, Tolga, Bahar, Tolgahan. Kırmızı: Nilay, Muhammed, Armağan, Enes. Kaptanlar düellosunda (crêpe Suzette) Nilay kazandı, avantaj Kırmızı'da. Ayşe +1 puan (47 → 48).",
  "teams": {
   "blue": [
    "Ayşe Nur İnal",
    "Tolga Çakuş",
    "Bahar Kaya",
    "Tolgahan Özden"
   ],
   "red": [
    "Elif Nilay Özgen",
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Enes Vardar"
   ]
  },
  "title": "Son kaptanlık: Ayşe kaptan oldu, Nilay'ı Kırmızı kaptan seçti",
  "week": "19. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captainRedPoint": false,
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Enes Vardar"
  },
  "date": "13 Aralık 2026",
  "eliminated": "Eyüp Can Güneş",
  "games": [
   {
    "detail": "1. tur: Tolgahan 21, Muhammed 19, Eyüp Can 18, Enes 17. 2. tur: Somer Şef'in Kapadokya tabağı — Enes 22,5, Muhammed 17,5, Tolgahan 16,5, Eyüp Can 14,5. Toplam: Enes 39,5, Tolgahan 37,5, Muhammed 36,5, Eyüp Can 32,5. Eyüp Can elendi (4 puan fark).",
    "name": "Eleme gecesi",
    "winner": null
   }
  ],
  "id": "2026-12-13",
  "immunity": null,
  "notes": [
   "Eleme gecesi: Eyüp Can elendi (toplam 32,5; Muhammed'in 4 puan gerisinde)",
   "1. tur: Tolgahan 21, Muhammed 19, Eyüp Can 18, Enes 17 — Enes sonuncuydu",
   "2. tur (Somer Şef'in Kapadokya tabağı): Enes 22,5, Muhammed 17,5, Tolgahan 16,5, Eyüp Can 14,5 — Enes geceyi birinci bitirdi (39,5)",
   "Mehmet Şef 8/8 tabakta en düşük (veya en düşükle eşit) puanı verdi",
   "Model: Tolgahan %36 ve Enes %29 potada kaldı; Eyüp Can %23 ile elendi, lider Muhammed %12 ile 36,5 puanla kurtuldu",
   "8 yarışmacı kaldı"
  ],
  "pot": [
   "Tolgahan Özden",
   "Eyüp Can Güneş",
   "Enes Vardar",
   "Muhammed Yahya Haliloğlu"
  ],
  "source": "MK",
  "summary": "13 Aralık eleme gecesi: Eyüp Can elendi (toplam 32,5). 1. tur: Tolgahan 21, Muhammed 19, Eyüp Can 18, Enes 17. 2. tur Somer Şef'in Kapadokya tabağı: Enes 22,5, Muhammed 17,5, Tolgahan 16,5, Eyüp Can 14,5. Toplam: Enes 39,5, Tolgahan 37,5, Muhammed 36,5, Eyüp Can 32,5 — 1. tur sonuncusu Enes geceyi birinci bitirdi, Eyüp Can 4 puan farkla elendi. 8 yarışmacı kaldı.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Muhammed Yahya Haliloğlu",
    "Bahar Kaya",
    "Eyüp Can Güneş",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Enes Vardar",
    "Armağan Kırant",
    "Elif Nilay Özgen",
    "Tolgahan Özden"
   ]
  },
  "title": "Eleme gecesi: Eyüp Can elendi (32,5), Enes geceyi birinci bitirdi (39,5)",
  "week": "18. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Muhammed Yahya Haliloğlu"
  ],
  "captainRedPoint": false,
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Enes Vardar"
  },
  "date": "12 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Pizza: Eyüp Can (Mavi) Armağan'ı (Kırmızı) 3-1 yendi (jüri seçimleri)",
    "name": "Pizza",
    "winner": "Eyüp Can Güneş"
   },
   {
    "detail": "Çorba: Bahar (Mavi) Armağan'ı (Kırmızı) 3-1 yendi (jüri seçimleri)",
    "name": "Çorba",
    "winner": "Bahar Kaya"
   },
   {
    "detail": "Beğendi: Muhammed (Mavi) ile Tolgahan (Kırmızı) 2-2 berabere kaldı (jüri seçimleri)",
    "name": "Beğendi",
    "winner": null
   },
   {
    "detail": "Yaprak sarma: Nilay (Kırmızı) Tolga'yı (Mavi) 4-0 yendi (jüri seçimleri)",
    "name": "Yaprak sarma",
    "winner": "Elif Nilay Özgen"
   },
   {
    "detail": "Ayva tatlısı: Enes (Kırmızı) Ayşe'yi (Mavi) 3-1 yendi (jüri seçimleri)",
    "name": "Ayva tatlısı",
    "winner": "Enes Vardar"
   }
  ],
  "id": "2026-12-12",
  "immunity": {
   "detail": "Bireysel dokunulmazlık: Bahar kazandı (Mavi)",
   "name": "Bireysel dokunulmazlık",
   "winner": "Bahar Kaya"
  },
  "notes": [
   "18. hafta son takım oyunu: Ev yemekleri, 4 misafir jüri (Derya, Erdal, Onur, Pelin) 5 yemeği değerlendirdi — Kırmızı 11-9 kazandı (haftada durum 2-2)",
   "Jüri seçimleri (MK): Derya Kırmızı 3-2, Erdal Kırmızı 5-0, Onur Mavi 4-1, Pelin Mavi 3-2",
   "Yemek sonuçları: Pizza Eyüp Can 3-1 Armağan, Çorba Bahar 3-1 Armağan, Beğendi Muhammed 2-2 Tolgahan (berabere, puan yok), Yaprak sarma Nilay 4-0 Tolga, Ayva tatlısı Enes 3-1 Ayşe",
   "Düello puanları yemek başına +1 (21 Kasım emsali): Eyüp Can +1 (54 → 55), Bahar +1 (65 → 66), Nilay +1 (78 → 79), Enes +1 (47 → 48)",
   "Mavi'de bu hafta kaybedilen tabak: Tolga 4, Bahar 3, Eyüp Can 2, Ayşe 2, Muhammed 1 (ortalama 2,4)",
   "Bireysel dokunulmazlık: Bahar kazandı (Mavi) — 4. dokunulmazlığı, +3 puan (66 → 69)",
   "Pota adayı: Muhammed (4. aday) — tüm takım arkadaşlarının oylarıyla; 5 hafta aradan sonra ilk potası (son adaylığı 7 Kasım)",
   "Eleme potası: Tolgahan + Eyüp Can + Enes + Muhammed (dördü de erkek)"
  ],
  "pot": [
   "Tolgahan Özden",
   "Eyüp Can Güneş",
   "Enes Vardar",
   "Muhammed Yahya Haliloğlu"
  ],
  "source": "MK",
  "summary": "12 Aralık son takım oyunu (ev yemekleri, 4 misafir jüri): Kırmızı 11-9 kazandı — haftada durum 2-2. Yemekler: Pizza Eyüp Can 3-1 Armağan, Çorba Bahar 3-1 Armağan, Beğendi Muhammed 2-2 Tolgahan, Yaprak sarma Nilay 4-0 Tolga, Ayva tatlısı Enes 3-1 Ayşe. Bireysel dokunulmazlığı Bahar kazandı (4. dokunulmazlığı); potaya Muhammed girdi (4. aday, tüm takım arkadaşlarının oylarıyla, 5 hafta aradan sonra ilk potası). Pota: Tolgahan + Eyüp Can + Enes + Muhammed.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Muhammed Yahya Haliloğlu",
    "Bahar Kaya",
    "Eyüp Can Güneş",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Enes Vardar",
    "Armağan Kırant",
    "Elif Nilay Özgen",
    "Tolgahan Özden"
   ]
  },
  "title": "Son takım oyunu: Ev yemekleri — Kırmızı 11-9 kazandı",
  "week": "18. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [],
  "captainRedPoint": false,
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Enes Vardar"
  },
  "date": "11 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Amuse-Bouche (Zeytin): Ayşe (Mavi) Enes'i (Kırmızı) yendi",
    "name": "Amuse-Bouche (Zeytin)",
    "winner": "Ayşe Nur İnal"
   },
   {
    "detail": "Salata (Avokado): Ayşe (Mavi) Tolgahan'ı (Kırmızı) yendi",
    "name": "Salata (Avokado)",
    "winner": "Ayşe Nur İnal"
   },
   {
    "detail": "Soğuk Başlangıç (Karides): Nilay (Kırmızı) Bahar'ı (Mavi) yendi",
    "name": "Soğuk Başlangıç (Karides)",
    "winner": "Elif Nilay Özgen"
   },
   {
    "detail": "Çorba (Kestane): Bahar + Ayşe (Mavi) Armağan'ı (Kırmızı) yendi",
    "name": "Çorba (Kestane)",
    "winner": "Bahar Kaya + Ayşe Nur İnal"
   },
   {
    "detail": "Ara Sıcak (Ricotta): Eyüp Can (Mavi) Enes'i (Kırmızı) yendi",
    "name": "Ara Sıcak (Ricotta)",
    "winner": "Eyüp Can Güneş"
   },
   {
    "detail": "Ana Yemek (Tavuk): Muhammed (Mavi) Tolgahan'ı (Kırmızı) yendi",
    "name": "Ana Yemek (Tavuk)",
    "winner": "Muhammed Yahya Haliloğlu"
   },
   {
    "detail": "Tatlı (Orman Meyvesi): Tolga (Mavi) Armağan'ı (Kırmızı) yendi",
    "name": "Tatlı (Orman Meyvesi)",
    "winner": "Tolga Çakuş"
   }
  ],
  "id": "2026-12-11",
  "immunity": {
   "detail": "Bireysel dokunulmazlık: Armağan kazandı (Kırmızı)",
   "name": "Bireysel dokunulmazlık",
   "winner": "Armağan Kırant"
  },
  "notes": [
   "18. hafta 3. takım oyunu: Gala menüsü — Mavi 6-1 kazandı (haftada durum 2-1 Mavi lehine)",
   "Düello sonuçları (MK): Amuse-Bouche (Zeytin) Ayşe>Enes, Salata (Avokado) Ayşe>Tolgahan, Soğuk Başlangıç (Karides) Nilay>Bahar, Çorba (Kestane) Bahar+Ayşe>Armağan, Ara Sıcak (Ricotta) Eyüp Can>Enes, Ana Yemek (Tavuk) Muhammed>Tolgahan, Tatlı (Orman Meyvesi) Tolga>Armağan",
   "Ayşe 3 düello kazandı (+3, 44 → 47); Muhammed +1 (85 → 86); Nilay +1 (77 → 78); Tolga +1 (66 → 67); Bahar +1 (64 → 65); Eyüp Can +1 (53 → 54)",
   "Bireysel dokunulmazlık: Armağan kazandı (Kırmızı) — 8. dokunulmazlığı, +3 puan (77 → 80)",
   "Pota adayı: Enes (3. aday) — pota: Tolgahan + Eyüp Can + Enes",
   "Enes takım oyunu sırasında Tolgahan ile kavga etti (MK)",
   "Yarın son takım oyunu: ev yemekleri (MK)"
  ],
  "pot": [
   "Tolgahan Özden",
   "Eyüp Can Güneş",
   "Enes Vardar"
  ],
  "source": "MK",
  "summary": "11 Aralık 3. takım oyunu (gala menüsü): Mavi 6-1 kazandı — haftada durum 2-1. Düellolar: Ayşe>Enes (Amuse-Bouche (Zeytin)), Ayşe>Tolgahan (Salata (Avokado)), Nilay>Bahar (Soğuk Başlangıç (Karides)), Bahar+Ayşe>Armağan (Çorba (Kestane)), Eyüp Can>Enes (Ara Sıcak (Ricotta)), Muhammed>Tolgahan (Ana Yemek (Tavuk)), Tolga>Armağan (Tatlı (Orman Meyvesi)). Bireysel dokunulmazlığı Armağan kazandı (8. dokunulmazlığı); potaya Enes girdi (3. aday). Pota: Tolgahan + Eyüp Can + Enes.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Muhammed Yahya Haliloğlu",
    "Bahar Kaya",
    "Eyüp Can Güneş",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Enes Vardar",
    "Armağan Kırant",
    "Elif Nilay Özgen",
    "Tolgahan Özden"
   ]
  },
  "title": "3. takım oyunu: Gala menüsü — Mavi 6-1 kazandı",
  "week": "18. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [
   "Eyüp Can Güneş"
  ],
  "captainRedPoint": false,
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Enes Vardar"
  },
  "date": "9 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Paça çorbası: Enes (Kırmızı) Tolga'yı (Mavi) yendi",
    "name": "Paça çorbası",
    "winner": "Enes Vardar"
   },
   {
    "detail": "Koç yumurtası: Armağan (Kırmızı) Bahar + Muhammed'i (Mavi) yendi",
    "name": "Koç yumurtası",
    "winner": "Armağan Kırant"
   },
   {
    "detail": "Beyinli kebab: Nilay (Kırmızı) Ayşe'yi (Mavi) yendi",
    "name": "Beyinli kebab",
    "winner": "Elif Nilay Özgen"
   },
   {
    "detail": "Panino Al Lampredotto (şırdan): Armağan (Kırmızı) Eyüp Can + Tolga'yı (Mavi) yendi",
    "name": "Panino Al Lampredotto (şırdan)",
    "winner": "Armağan Kırant"
   },
   {
    "detail": "Kuurdak: Muhammed (Mavi) Tolgahan'ı (Kırmızı) yendi",
    "name": "Kuurdak",
    "winner": "Muhammed Yahya Haliloğlu"
   },
   {
    "detail": "Cartlak kebabı: Eyüp Can (Mavi) Nilay + Enes'i (Kırmızı) yendi",
    "name": "Cartlak kebabı",
    "winner": "Eyüp Can Güneş"
   },
   {
    "detail": "Nohutlu işkembe: Bahar (Mavi) Enes'i (Kırmızı) yendi",
    "name": "Nohutlu işkembe",
    "winner": "Bahar Kaya"
   }
  ],
  "id": "2026-12-09",
  "immunity": {
   "detail": "Bireysel dokunulmazlık: Ayşe kazandı (Mavi, acı biber)",
   "name": "Bireysel dokunulmazlık",
   "winner": "Ayşe Nur İnal"
  },
  "notes": [
   "18. hafta 2. takım oyunu: Sakatat yemekleri — Kırmızı 4-3 kazandı (haftada durum 1-1)",
   "Düello sonuçları (MK): Paça çorbası Enes>Tolga, Koç yumurtası Armağan>Bahar+Muhammed, Beyinli kebab Nilay>Ayşe, Panino Al Lampredotto (şırdan) Armağan>Eyüp Can+Tolga, Kuurdak Muhammed>Tolgahan, Cartlak kebabı Eyüp Can>Nilay+Enes, Nohutlu işkembe Bahar>Enes",
   "Armağan 2 düello kazandı (+2, 75 → 77); Nilay +1 (76 → 77); Muhammed +1 (84 → 85); Bahar +1 (63 → 64); Eyüp Can +1 (52 → 53); Enes +1 (46 → 47)",
   "Bireysel dokunulmazlık: Ayşe kazandı (Mavi, acı biber) — 4. dokunulmazlığı, +3 puan (41 → 44)",
   "Pota adayı: Eyüp Can (2. aday) — pota: Tolgahan + Eyüp Can",
   "DÜZELTME (MK 9 Ara 17:33): 4. yemek 'Panino Al Lampredotto (şırdan)' — Mavi tarafı Eyüp Can + Tolga (yalnız Tolga değil); Armağan kazandı. Puanlar değişmedi (Eyüp Can 1-1, Tolga 0-2, Armağan 2-0)"
  ],
  "pot": [
   "Tolgahan Özden",
   "Eyüp Can Güneş"
  ],
  "source": "MK",
  "summary": "9 Aralık 2. takım oyunu (sakatat yemekleri): Kırmızı 4-3 kazandı — haftada durum 1-1. Düellolar: Enes>Tolga (Paça çorbası), Armağan>Bahar+Muhammed (Koç yumurtası), Nilay>Ayşe (Beyinli kebab), Armağan>Eyüp Can+Tolga (Panino Al Lampredotto (şırdan)), Muhammed>Tolgahan (Kuurdak), Eyüp Can>Nilay+Enes (Cartlak kebabı), Bahar>Enes (Nohutlu işkembe).",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Muhammed Yahya Haliloğlu",
    "Bahar Kaya",
    "Eyüp Can Güneş",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Enes Vardar",
    "Armağan Kırant",
    "Elif Nilay Özgen",
    "Tolgahan Özden"
   ]
  },
  "title": "2. takım oyunu: Sakatat yemekleri — Kırmızı 4-3 kazandı",
  "week": "18. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [
   "Tolgahan Özden"
  ],
  "captainRedPoint": false,
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Enes Vardar"
  },
  "date": "8 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Lutelisca: Bahar (Mavi) Enes'i (Kırmızı) yendi",
    "name": "Lutelisca",
    "winner": "Bahar Kaya"
   },
   {
    "detail": "Simiti poğaçacı: Tolga (Mavi) Armağan'ı (Kırmızı) yendi",
    "name": "Simiti poğaçacı",
    "winner": "Tolga Çakuş"
   },
   {
    "detail": "Kaçamak: Nilay (Kırmızı) Bahar'ı (Mavi) yendi",
    "name": "Kaçamak",
    "winner": "Elif Nilay Özgen"
   },
   {
    "detail": "Misoriz: Ayşe (Mavi) Nilay'ı (Kırmızı) yendi",
    "name": "Misoriz",
    "winner": "Ayşe Nur İnal"
   },
   {
    "detail": "Pijecavica: Muhammed (Mavi) Tolgahan'ı (Kırmızı) yendi",
    "name": "Pijecavica",
    "winner": "Muhammed Yahya Haliloğlu"
   },
   {
    "detail": "Türli tava: Enes (Kırmızı) Eyüp Can'ı (Mavi) yendi",
    "name": "Türli tava",
    "winner": "Enes Vardar"
   },
   {
    "detail": "Kaymacina: Armağan (Kırmızı) Tolga'yı (Mavi) yendi",
    "name": "Kaymacina",
    "winner": "Armağan Kırant"
   }
  ],
  "id": "2026-12-08",
  "immunity": {
   "detail": "Bireysel dokunulmazlık: Nilay kazandı (Kırmızı)",
   "name": "Bireysel dokunulmazlık",
   "winner": "Elif Nilay Özgen"
  },
  "notes": [
   "18. hafta 1. takım oyunu: Balkan yemekleri — Mavi 4-3 kazandı",
   "Düello sonuçları (MK): Lutelisca Bahar>Enes, Simiti poğaçacı Tolga>Armağan, Kaçamak Nilay>Bahar, Misoriz Ayşe>Nilay, Pijecavica Muhammed>Tolgahan, Türli tava Enes>Eyüp Can, Kaymacina Armağan>Tolga",
   "Bahar, Nilay, Tolga, Armağan, Enes 2'şer tabak yaptı (1 galibiyet + 1 mağlubiyet)",
   "Bireysel dokunulmazlık: Nilay kazandı (Kırmızı) — 9. dokunulmazlığı, +3 puan (73 → 76)",
   "Tolgahan: 'Yardım ettiğim her yemeğe el kaldırsam 3'te 2 olurdu'",
   "Pota adayı: Tolgahan (1. aday) — tüm arkadaşlarının oyuyla potada (oybirliği)",
   "Mavi 4-3 kazandığı için Kırmızı dokunulmazlık oyunu oynadı",
   "Yarın (9 Aralık): sakatatlar"
  ],
  "pot": [
   "Tolgahan Özden"
  ],
  "source": "MK",
  "summary": "8 Aralık 1. takım oyunu (Balkan yemekleri): Mavi 4-3 kazandı. Düellolar: Bahar>Enes (Lutelisca), Tolga>Armağan (Simiti poğaçacı), Nilay>Bahar (Kaçamak), Ayşe>Nilay (Misoriz), Muhammed>Tolgahan (Pijecavica), Enes>Eyüp Can (Türli tava), Armağan>Tolga (Kaymacina).",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Muhammed Yahya Haliloğlu",
    "Bahar Kaya",
    "Eyüp Can Güneş",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Enes Vardar",
    "Armağan Kırant",
    "Elif Nilay Özgen",
    "Tolgahan Özden"
   ]
  },
  "title": "1. takım oyunu: Balkan yemekleri — Mavi 4-3 kazandı",
  "week": "18. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [
   "Enes Vardar"
  ],
  "captainRedPoint": false,
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Enes Vardar"
  },
  "date": "7 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Kaptanlık oyunu (baklava hamurlu levrek): Tolga kazandı → Mavi kaptan. Tolga, Kırmızı kaptan olarak Enes'i seçti.",
    "name": "Kaptanlık oyunu",
    "winner": "Tolga Çakuş"
   }
  ],
  "id": "2026-12-07",
  "immunity": null,
  "notes": [
   "18. hafta kaptanlık gecesi: Tolga kaptanlığı aldı (baklava hamurlu levrek, +1 puan, 64 → 65)",
   "Tolga, Kırmızı kaptan olarak Enes'i seçti (Enes kaptanlık puanı almaz — sadece seçildi)",
   "Takımlar: Mavi 5 kişi (Tolga, Muhammed, Bahar, Eyüp Can, Ayşe), Kırmızı 4 kişi (Enes, Armağan, Nilay, Tolgahan)",
   "9 yarışmacı kaldı"
  ],
  "pot": [],
  "source": "MK",
  "summary": "7 Aralık kaptanlık gecesi: Tolga kaptanlığı aldı (baklava hamurlu levrek) ve Kırmızı kaptan olarak Enes'i seçti. Mavi: Tolga, Muhammed, Bahar, Eyüp Can, Ayşe. Kırmızı: Enes, Armağan, Nilay, Tolgahan. Tolga +1 puan (64 → 65).",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Muhammed Yahya Haliloğlu",
    "Bahar Kaya",
    "Eyüp Can Güneş",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Enes Vardar",
    "Armağan Kırant",
    "Elif Nilay Özgen",
    "Tolgahan Özden"
   ]
  },
  "title": "Kaptanlık gecesi: Tolga kaptan oldu, Enes'i Kırmızı kaptan seçti",
  "week": "18. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captainRedPoint": false,
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Burçin Oğuz"
  },
  "date": "6 Aralık 2026",
  "eliminated": "Burçin Oğuz",
  "games": [
   {
    "detail": "1. tur: Portakal — Tolga 21, Ayşe 20,5, Nilay 19, Burçin 19. 2. tur: Danilo Şef'in balık yemeği 'Topraktan Denize' — Tolga 22, Nilay 20, Ayşe 18, Burçin 11,5. Toplam: Tolga 43, Nilay 39, Ayşe 38,5, Burçin 30,5. Burçin elendi (8 puan fark).",
    "name": "Eleme gecesi",
    "winner": null
   }
  ],
  "id": "2026-12-06",
  "immunity": null,
  "notes": [
   "Eleme gecesi: Burçin elendi (toplam 30,5; Ayşe'nin 8 puan gerisinde — en büyük eleme farkı)",
   "1. tur (Portakal): Tolga 21, Ayşe 20,5, Nilay 19, Burçin 19",
   "2. tur (Topraktan Denize): Tolga 22, Nilay 20, Ayşe 18, Burçin 11,5 — Burçin 2. turda çöktü",
   "Mehmet Şef 8/8 tabakta en düşük puanı verdi (4 eleme gecesinde 32/32)",
   "Model doğru çıktı: Burçin %32 ile en yüksek eleme olasılığına sahipti (v2, balık ayarlı)",
   "9 yarışmacı kaldı"
  ],
  "pot": [
   "Ayşe Nur İnal",
   "Tolga Çakuş",
   "Elif Nilay Özgen",
   "Burçin Oğuz"
  ],
  "source": "MK",
  "summary": "6 Aralık eleme gecesi: Burçin elendi (toplam 30,5). 1. tur Portakal: Tolga 21, Ayşe 20,5, Nilay 19, Burçin 19. 2. tur Danilo Şef'in balık yemeği 'Topraktan Denize': Tolga 22, Nilay 20, Ayşe 18, Burçin 11,5. Toplam: Tolga 43, Nilay 39, Ayşe 38,5, Burçin 30,5 — Burçin 8 puan farkla elendi. 9 yarışmacı kaldı.",
  "teams": {
   "blue": [
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Elif Nilay Özgen",
    "Tolga Çakuş",
    "Bahar Kaya"
   ],
   "red": [
    "Burçin Oğuz",
    "Ayşe Nur İnal",
    "Eyüp Can Güneş",
    "Tolgahan Özden",
    "Enes Vardar"
   ]
  },
  "title": "Eleme gecesi: Burçin elendi (30,5), Tolga geceyi birinci bitirdi (43)",
  "week": "17. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Burçin Oğuz"
  ],
  "captainRedPoint": false,
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Burçin Oğuz"
  },
  "date": "5 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Eski oyuncular jüri oldu (4 çift): Emre & Furkan 3-2, Ayaz & Alican 3-2, Pelin & Azize 2-3, Eylül & Akın 3-2. Toplam Mavi 11 — Kırmızı 9, Mavi kazandı",
    "name": "Takım oyunu",
    "winner": "Mavi takım"
   },
   {
    "detail": "Kaybeden Kırmızı takımda bireysel dokunulmazlığı Tolgahan kazandı (8. dokunulmazlığı). Yemeğin adı bilinmiyor.",
    "name": "Bireysel dokunulmazlık",
    "winner": "Tolgahan Özden"
   }
  ],
  "id": "2026-12-05",
  "immunity": {
   "detail": "Kaybeden Kırmızı takımda bireysel dokunulmazlığı Tolgahan kazandı (8. dokunulmazlığı).",
   "name": "Bireysel dokunulmazlık",
   "winner": "Tolgahan Özden"
  },
  "notes": [
   "Takım oyunu: Mavi 11-9 kazandı (hafta 17'de takım oyunları 2-2, ödül oyunu hariç)",
   "Bireysel dokunulmazlık: Tolgahan, 8. dokunulmazlığı (+3, 46 → 49)",
   "Haftanın 4. eleme adayı: Burçin — pota tamamlandı: Ayşe + Tolga + Nilay + Burçin",
   "Jüri: eski oyuncular (Emre & Furkan 3-2, Ayaz & Alican 3-2, Pelin & Azize 2-3, Eylül & Akın 3-2)"
  ],
  "pot": [
   "Ayşe Nur İnal",
   "Tolga Çakuş",
   "Elif Nilay Özgen",
   "Burçin Oğuz"
  ],
  "source": "MK",
  "summary": "17. haftanın dördüncü ve son takım oyununu (eski oyuncular jüri) Mavi 11-9 kazandı; haftada takım oyunları 2-2 (ödül oyunu hariç). Kaybeden Kırmızı takımda bireysel dokunulmazlığı Tolgahan kazandı, 8. dokunulmazlığı (+3, 46 → 49); dördüncü eleme adayı Burçin oldu. Pota: Ayşe + Tolga + Nilay + Burçin (4 kişi).",
  "teams": {
   "blue": [
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Elif Nilay Özgen",
    "Tolga Çakuş",
    "Bahar Kaya"
   ],
   "red": [
    "Burçin Oğuz",
    "Ayşe Nur İnal",
    "Eyüp Can Güneş",
    "Tolgahan Özden",
    "Enes Vardar"
   ]
  },
  "title": "4. takım oyunu: Mavi 11-9 kazandı, Tolgahan dokunulmazlık aldı, Burçin potada",
  "week": "17. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [
   "Elif Nilay Özgen"
  ],
  "captainRedPoint": false,
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Burçin Oğuz"
  },
  "date": "3 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Birebir düellolar (skorlar MK'den): Kağıt Kebabı — Muhammed, Eyüp Can'ı 6-1 yendi; Oce — Nilay, Ayşe'yi 6-1 yendi; Sis börek çorba — Burçin, Bahar'ı 7-0 yendi; Muhammara — Enes, Armağan'ı 4-3 yendi; Kömbe tatlı — Tolgahan, Tolga'yı 6-1 yendi. Toplam Mavi 16 — Kırmızı 19, Kırmızı kazandı",
    "name": "Takım oyunu",
    "winner": "Kırmızı takım"
   },
   {
    "detail": "Kaybeden Mavi takımda bireysel dokunulmazlığı Armağan kazandı (7. dokunulmazlığı)",
    "name": "Bireysel dokunulmazlık",
    "winner": "Armağan Kırant"
   }
  ],
  "id": "2026-12-03",
  "immunity": {
   "detail": "Kaybeden Mavi takımda bireysel dokunulmazlığı Armağan kazandı (7. dokunulmazlığı).",
   "name": "Bireysel dokunulmazlık",
   "winner": "Armağan Kırant"
  },
  "notes": [
   "Takım oyunu: Kırmızı 16-19 kazandı (hafta 17'de durum 1-2, Kırmızı önde)",
   "Bireysel dokunulmazlık: Armağan, 7. dokunulmazlığı (+3, 71 → 74)",
   "Haftanın 3. eleme adayı Nilay — Armağan dokunulmazlığı kazanmasına rağmen Nilay'ı potaya gönderdi (Tolga'ya Nilay'ın yaptığına tepki olarak)",
   "Düello puanları: Muhammed +1 (83), Nilay +1 (72), Burçin +1 (60), Enes +1 (45), Tolgahan +1 (46) — yemek ve eşleşmeler MK'den geldiği için skora eklendi"
  ],
  "pot": [
   "Ayşe Nur İnal",
   "Tolga Çakuş",
   "Elif Nilay Özgen"
  ],
  "source": "MK",
  "summary": "17. hafta 3. takım oyunu: Kırmızı 19-16 kazandı (hafta 1-2). Düellolar: Muhammed 6-1, Nilay 6-1, Burçin 7-0, Enes 4-3, Tolgahan 6-1. Kaybeden Mavi'de bireysel dokunulmazlığı Armağan aldı, 7. dokunulmazlığı (+3, 71 → 74). Armağan, Tolga'ya Nilay'ın yaptığına tepki olarak Nilay'ı potaya gönderdi — haftanın 3. adayı Nilay. Potada: Ayşe + Tolga + Nilay.",
  "teams": {
   "blue": [
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Elif Nilay Özgen",
    "Tolga Çakuş",
    "Bahar Kaya"
   ],
   "red": [
    "Burçin Oğuz",
    "Ayşe Nur İnal",
    "Eyüp Can Güneş",
    "Tolgahan Özden",
    "Enes Vardar"
   ]
  },
  "title": "3. takım oyunu: Kırmızı 19-16 kazandı, Armağan dokunulmazlık aldı, Nilay potada",
  "week": "17. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [
   "Tolga Çakuş"
  ],
  "captainRedPoint": false,
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Burçin Oğuz"
  },
  "date": "2 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Konuk şef Hüseyin Şef (Silivri balık restoranı). Yemek: fener balığı kemik suyuyla şamandıralı buğulama + yanında hamsili mısır ekmeği. Birebir düellolar: Mavi Tolga ve Muhammed'le 2-0 öne geçti; Armağan'ın tabağından kılçık çıktı, Nilay ve Bahar'ın yemekleri fazla tuzlu bulundu; Kırmızı oyunu 3-2 kazandı. Eyüp Can'ın fümeti çok beğenildi (düellosunu kazandı); eline kılçık battığı için iğne olmak zorunda kaldı. Kırmızı'nın diğer 2 düello galibi + eşleşmeler bilinmiyor (diziizle 169. bölüm özeti)",
    "name": "Takım oyunu",
    "winner": "Kırmızı takım"
   },
   {
    "detail": "Kaybeden Mavi takımda bireysel dokunulmazlığı Nilay kazandı (8. dokunulmazlığı) — 50 dakikada dört farklı kaplamalı donut; Muhammed'in donutu içi çiğ kaldı, Tolga'nınki fazla şişti (kremasız olduğu eleştirildi)",
    "name": "Bireysel dokunulmazlık",
    "winner": "Elif Nilay Özgen"
   }
  ],
  "id": "2026-12-02",
  "immunity": {
   "detail": "Kaybeden Mavi takımda bireysel dokunulmazlığı Nilay kazandı (8. dokunulmazlığı) — dört farklı kaplamalı donut.",
   "name": "Bireysel dokunulmazlık",
   "winner": "Elif Nilay Özgen"
  },
  "notes": [
   "Takım oyunu: Kırmızı 3-2 kazandı (hafta 17'de durum 1-1)",
   "Bireysel dokunulmazlık: Nilay, 8. dokunulmazlığı (+3, 68 → 71)",
   "Haftanın 2. eleme adayı Tolga — Mavi takım oylaması (Muhammed, Tolga, Bahar arasında oylar eşitlendi; kaptan Armağan Tolga'yı seçti)",
   "Düello galibiyetleri: Mavi'de Tolga ve Muhammed kazandı; Kırmızı'da Eyüp Can kazandı + 2 galip bilinmiyor — eşleşmeler bilinmediği için düello puanları kayıtta (skora eklenmedi)"
  ],
  "pot": [
   "Ayşe Nur İnal",
   "Tolga Çakuş"
  ],
  "source": "web",
  "summary": "17. hafta 2. takım oyunu: Kırmızı 3-2 kazandı (hafta 1-1). Şamandıralı buğulama düelloları: Mavi Tolga ve Muhammed'le 2-0 öne geçti, Kırmızı 3-2 çevirdi. Kaybeden Mavi'de bireysel dokunulmazlığı Nilay aldı, 8. dokunulmazlığı (+3, 68 → 71). Oylamada haftanın 2. eleme adayı Tolga oldu. Potada: Ayşe + Tolga.",
  "teams": {
   "blue": [
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Elif Nilay Özgen",
    "Tolga Çakuş",
    "Bahar Kaya"
   ],
   "red": [
    "Burçin Oğuz",
    "Ayşe Nur İnal",
    "Eyüp Can Güneş",
    "Tolgahan Özden",
    "Enes Vardar"
   ]
  },
  "title": "2. takım oyunu: Kırmızı kazandı, Nilay dokunulmazlık aldı, Tolga potada",
  "week": "17. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [
   "Ayşe Nur İnal"
  ],
  "captainRedPoint": false,
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Burçin Oğuz"
  },
  "date": "1 Aralık 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "İtalyan mutfağı menüsü (7 yemek): Pizza Margherita, Trofie al Pesto Genovese, Fregola di Mare, Cotoletta a Orecchia d'Elefante, Ossobuco alla Milanese con Polenta, Torta della Nonna, Tiramisu. Skor: Mavi 4 — Kırmızı 3 (basında doğrulandı; son puanı kaptanların tiramisusu belirledi). Kırmızı'nın 3 galibiyetinden 2'si: Tolgahan ve Eyüp Can düellolarını kazandı (3. Kırmızı galibi ve hangi yemeği kazandıkları bilinmiyor; Mavi'nin 4 galibi bilinmiyor)",
    "name": "Takım oyunu — İtalyan mutfağı",
    "winner": "Mavi takım"
   },
   {
    "detail": "Kaybeden Kırmızı takımda bireysel dokunulmazlığı Enes kazandı (4. dokunulmazlığı) — asma yaprağında zargana (35 dk; finalde Ayşe ile kaldı)",
    "name": "Bireysel dokunulmazlık",
    "winner": "Enes Vardar"
   }
  ],
  "id": "2026-12-01",
  "immunity": {
   "detail": "Kaybeden Kırmızı takımda bireysel dokunulmazlığı Enes kazandı (4. dokunulmazlığı) — asma yaprağında zargana (35 dk; finalde Ayşe ile kaldı).",
   "name": "Bireysel dokunulmazlık",
   "winner": "Enes Vardar"
  },
  "notes": [
   "Takım oyunu skoru: Mavi 4 — Kırmızı 3 (basında doğrulandı; MK'nın tahmini de 4-3'tü)",
   "Kırmızı'nın 3 galibiyetinden 2'si: Tolgahan ve Eyüp Can düellolarını kazandı (MK) — hangi yemeği kazandıkları bilinmiyor, düello kaydı eklenmedi (25 Kasım örneği gibi kayıt-dışı)",
   "Bireysel dokunulmazlık: Enes, 4. dokunulmazlığı (+3, 41 → 44)",
   "Haftanın 1. eleme adayı Ayşe — oylama Ayşe/Burçin eşit, kaptan Burçin kendine yerine Ayşe'yi gönderdi",
   "Bireysel dokunulmazlık yemeği: asma yaprağında zargana (Enes; finalde Ayşe ile kaldı)",
   "Konuk jüri: Murat Bozok (Somer Şef yoktu)",
   "Kırmızı Takım'ın bir tabağı çıkaramadığı yazıldı (dogayidinle)"
  ],
  "pot": [
   "Ayşe Nur İnal"
  ],
  "source": "web + MK",
  "summary": "17. hafta 1. takım oyunu (İtalyan mutfağı): Mavi 4-3 kazandı. Kırmızı'nın 3 galibiyetinden 2'si Tolgahan ve Eyüp Can'ın düelloları. Kaybeden Kırmızı'da bireysel dokunulmazlığı Enes aldı, 4. dokunulmazlığı (+3, 41 → 44). Oylama Ayşe/Burçin eşit çıktı; kaptan Burçin kendine yerine Ayşe'yi potaya gönderdi — haftanın 1. eleme adayı Ayşe.",
  "teams": {
   "blue": [
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Elif Nilay Özgen",
    "Tolga Çakuş",
    "Bahar Kaya"
   ],
   "red": [
    "Burçin Oğuz",
    "Ayşe Nur İnal",
    "Eyüp Can Güneş",
    "Tolgahan Özden",
    "Enes Vardar"
   ]
  },
  "title": "1. takım oyunu: Mavi kazandı, Enes dokunulmazlık aldı, Ayşe potada",
  "week": "17. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captainRedPoint": false,
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Burçin Oğuz"
  },
  "date": "30 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Kaptanlık oyununda en iyi croquembouche'u Armağan yaptı, Mavi kaptan oldu ve Kırmızı kaptan olarak Burçin'i seçti",
    "name": "Kaptanlık oyunu — Croquembouche",
    "winner": "Armağan Kırant — Mavi kaptan"
   },
   {
    "detail": "Kaptanlık düellosunu Armağan kazandı; Kırmızı'dan Muhammed'i aldı, kendi takımından Tolgahan'ı Kırmızı'ya gönderdi",
    "name": "Kaptanlık düellosu",
    "winner": "Armağan Kırant"
   }
  ],
  "id": "2026-11-30",
  "immunity": null,
  "notes": [
   "Kaptanlık +1 puan: Armağan 70 → 71 (kaptanlık oyununu kazandı)",
   "Burçin puan almadı — Kırmızı kaptan olarak sadece seçildi, bir şey kazanmadı (MK 30 Kasım)",
   "Düello takası: Muhammed Kırmızı → Mavi, Tolgahan Mavi → Kırmızı"
  ],
  "pot": [],
  "source": "web",
  "summary": "17. hafta kaptanlık gecesi: en iyi croquembouche'u Armağan yaptı, Mavi kaptan oldu ve Kırmızı kaptan olarak Burçin'i seçti. Kaptanlık düellosunu da Armağan kazandı; Kırmızı'dan Muhammed'i aldı, Tolgahan'ı Kırmızı'ya gönderdi. Mavi: Armağan, Muhammed, Nilay, Tolga, Bahar; Kırmızı: Burçin, Ayşe, Eyüp Can, Tolgahan, Enes.",
  "teams": {
   "blue": [
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Elif Nilay Özgen",
    "Tolga Çakuş",
    "Bahar Kaya"
   ],
   "red": [
    "Burçin Oğuz",
    "Ayşe Nur İnal",
    "Eyüp Can Güneş",
    "Tolgahan Özden",
    "Enes Vardar"
   ]
  },
  "title": "Kaptanlık gecesi: Armağan Mavi kaptan, Burçin Kırmızı kaptan",
  "week": "17. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Eyüp Can Güneş"
  },
  "date": "29 Kasım 2026",
  "eliminated": "Şadi Altınay",
  "games": [
   {
    "detail": "Ana ürün ayva; tur toplamları: Ayşe 23, Şadi 20.5, Bahar 20, Eyüp Can 16.5 (şef başına puan dağılımı MK'den geldi)",
    "name": "Eleme 1. tur — Ayva",
    "winner": null
   },
   {
    "detail": "Mehmet Şef'in Kereviz Katmeri; tur toplamları: Eyüp Can 21, Ayşe 19.5, Bahar 17, Şadi 16 (şef başına puan dağılımı MK'den geldi). Genel toplam: Ayşe 42.5, Eyüp Can 37.5, Bahar 37, Şadi 36.5 — en düşük toplamla Şadi elendi",
    "name": "Eleme 2. tur — Kereviz Katmeri",
    "winner": null
   }
  ],
  "id": "2026-11-29",
  "immunity": null,
  "notes": [
   "Şef başına puan dağılımı MK'den geldi (29 Kasım 2026)",
   "Şadi, Bahar'ın sadece 0,5 puan gerisinde elendi"
  ],
  "pot": [
   "Bahar Kaya",
   "Ayşe Nur İnal",
   "Eyüp Can Güneş",
   "Şadi Altınay"
  ],
  "source": "MK",
  "summary": "Eleme gecesi: 1. tur ayvada Ayşe 23 ile lider, Eyüp Can 16.5 ile son. 2. tur Mehmet Şef'in Kereviz Katmeri'nde Eyüp Can 21 ile turu kazandı. Genel toplam: Ayşe 42.5, Eyüp Can 37.5, Bahar 37, Şadi 36.5 — Şadi Altınay elendi. Kalan 10 yarışmacı.",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Burçin Oğuz",
    "Tolga Çakuş",
    "Elif Nilay Özgen",
    "Şadi Altınay",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Enes Vardar",
    "Tolgahan Özden"
   ]
  },
  "title": "Eleme: Şadi elendi",
  "week": "16. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Şadi Altınay"
  ],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Eyüp Can Güneş"
  },
  "date": "28 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Haftanın dördüncü ve son takım oyunu — eski oyuncular jüri oldu (4 çift, her çift 5 tabak puanladı): Eda & Rıfat 4-1, Eda & Nigar 1-4, Sefa & Furkan 2-3, Beyza & Erim 2-3; toplam Mavi 9 — Kırmızı 11. Kırmızı kazandı. Kırmızı kaptan Eyüp Can oynamamasına rağmen takım 4 kişiyle oynadı. Menü (çikolata konsepti, 5 tatlı): Alman pastası, strawberry shortcake, spoonful, mini yaş pasta, peach cobbler.",
    "name": "Takım oyunu — eski oyuncular jüri",
    "winner": "Kırmızı"
   },
   {
    "detail": "Mavi takımının bireysel dokunulmazlık oyunu (sıfır atık konsepti, 45 dk); kazanan Muhammed (9. dokunulmazlığı). Yemeğin adı bilinmiyor.",
    "name": "Bireysel dokunulmazlık",
    "winner": "Muhammed Yahya Haliloğlu"
   }
  ],
  "id": "2026-11-28",
  "immunity": {
   "detail": "Mavi takımının bireysel dokunulmazlık oyunu (sıfır atık konsepti, 45 dk); kazanan Muhammed (9. dokunulmazlığı). Yemeğin adı bilinmiyor.",
   "name": "Bireysel dokunulmazlık",
   "winner": "Muhammed Yahya Haliloğlu"
  },
  "notes": [
   "Bireysel dokunulmazlık: Muhammed, 9. dokunulmazlığı (+3, 79 → 82)",
   "Oylamada dördüncü eleme adayı: Şadi; Ayşe Şadi ve Tolga'ya oy vererek belirleyici oldu (Tolga kazanmasına rağmen)",
   "Kırmızı 4 kişi oynadı — kaptan Eyüp Can oynamadı",
   "Hafta 16'da durum 2-2 (25 Kasım Mavi 5-2, 26 Kasım Kırmızı, 27 Kasım Mavi, 28 Kasım Kırmızı 11-9)"
  ],
  "pot": [
   "Bahar Kaya",
   "Ayşe Nur İnal",
   "Eyüp Can Güneş",
   "Şadi Altınay"
  ],
  "source": "MK",
  "summary": "16. haftanın dördüncü ve son takım oyununu (eski oyuncular jüri) Kırmızı 11-9 kazandı; haftada durum 2-2. Kırmızı kaptan Eyüp Can oynamamasına rağmen 4 kişiyle kazandı. Mavi'nin bireysel dokunulmazlık oyununu Muhammed kazandı, 9. dokunulmazlığı (+3, 79 → 82); oylamada dördüncü eleme adayı Şadi oldu. Pota: Bahar + Ayşe + Eyüp Can + Şadi (4 kişi).",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Burçin Oğuz",
    "Tolga Çakuş",
    "Elif Nilay Özgen",
    "Şadi Altınay",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Enes Vardar",
    "Tolgahan Özden"
   ]
  },
  "title": "Takım oyunu: Kırmızı 11-9 kazandı; dokunulmazlık Muhammed'in",
  "week": "16. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [
   "Eyüp Can Güneş"
  ],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Eyüp Can Güneş"
  },
  "date": "27 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Haftanın üçüncü takım dokunulmazlık oyunu — Mavi kazandı. Menü (5 yemek): Sebzeli Bibimbap, Ali Nazik Kebabı, Levrek Provençale, Focaccia, Musakhan; takım oyununun skoru (kaç kaç) yayımlanmadı.",
    "name": "Takım oyunu",
    "winner": "Mavi"
   },
   {
    "detail": "Kırmızı takımının bireysel dokunulmazlık oyunu; kazanan Armağan (6. dokunulmazlığı). Yemek: Zeytinyağlı Portakallı Yer Elması.",
    "name": "Bireysel dokunulmazlık",
    "winner": "Armağan Kırant"
   }
  ],
  "id": "2026-11-27",
  "immunity": {
   "detail": "Kırmızı takımının bireysel dokunulmazlık oyunu; kazanan Armağan (6. dokunulmazlığı). Yemek: Zeytinyağlı Portakallı Yer Elması.",
   "name": "Bireysel dokunulmazlık",
   "winner": "Armağan Kırant"
  },
  "notes": [
   "Bireysel dokunulmazlık: Armağan, 6. dokunulmazlığı (+3, 67 → 70)",
   "Üçüncü eleme adayı: Eyüp Can (Kırmızı oylaması, MK doğruladı)",
   "Hafta 16'da durum 2-1 Mavi lehine (25 Kasım Mavi 5-2, 26 Kasım Kırmızı, 27 Kasım Mavi)"
  ],
  "pot": [
   "Bahar Kaya",
   "Ayşe Nur İnal",
   "Eyüp Can Güneş"
  ],
  "source": "web",
  "summary": "16. haftanın üçüncü takım oyununu Mavi kazandı; haftada durum 2-1 Mavi lehine. Kırmızı'nın bireysel dokunulmazlık oyununu Armağan kazandı, 6. dokunulmazlığı (+3, 67 → 70). Oylamada üçüncü eleme adayı Eyüp Can oldu. Pota: Bahar + Ayşe + Eyüp Can.",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Burçin Oğuz",
    "Tolga Çakuş",
    "Elif Nilay Özgen",
    "Şadi Altınay",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Enes Vardar",
    "Tolgahan Özden"
   ]
  },
  "title": "Takım oyunu: Mavi kazandı; dokunulmazlık Armağan'ın",
  "week": "16. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [
   "Ayşe Nur İnal"
  ],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Eyüp Can Güneş"
  },
  "date": "26 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Fransız mutfağı gecesi, 7 yemek: Poireaux Vinaigrette, Salade Niçoise, Poulet Chasseur, Fricassée De Poulet, Poulet Au Vinaigre, Sole Meunière, Île Flottante — Kırmızı kazandı; takım oyununun skoru (kaç kaç) yayımlanmadı.",
    "name": "Takım oyunu — Fransız mutfağı",
    "winner": "Kırmızı"
   },
   {
    "detail": "Mavi takımının bireysel dokunulmazlık oyunu — Prik Nam Pla ve Çıtırlı Kai Jeow; kazanan Muhammed (8. dokunulmazlığı)",
    "name": "Bireysel dokunulmazlık — Prik Nam Pla ve Çıtırlı Kai Jeow",
    "winner": "Muhammed Yahya Haliloğlu"
   }
  ],
  "id": "2026-11-26",
  "immunity": {
   "detail": "Prik Nam Pla ve Çıtırlı Kai Jeow; kazanan Muhammed (8. dokunulmazlığı)",
   "name": "Bireysel dokunulmazlık — Prik Nam Pla ve Çıtırlı Kai Jeow",
   "winner": "Muhammed Yahya Haliloğlu"
  },
  "notes": [
   "Bireysel dokunulmazlık: Muhammed (Prik Nam Pla ve Çıtırlı Kai Jeow), 8. dokunulmazlığı (+3, 76 → 79); oylarla potaya giren: Ayşe",
   "Takım oyununun skoru yayımlanmadı; düello eşleşmeleri ve kazananları bilinmiyor — transkript bekleniyor",
   "Hafta 16'da durum 1-1 (25 Kasım Mavi 5-2, 26 Kasım Kırmızı)"
  ],
  "pot": [
   "Bahar Kaya",
   "Ayşe Nur İnal"
  ],
  "source": "web",
  "summary": "16. haftanın ikinci takım oyununu (Fransız mutfağı gecesi) Kırmızı kazandı; haftada durum 1-1. Mavi'nin bireysel dokunulmazlık oyununu (Prik Nam Pla ve Çıtırlı Kai Jeow) Muhammed kazandı, 8. dokunulmazlığı (+3, 76 → 79); oylamada ikinci eleme adayı Ayşe oldu. Pota: Bahar + Ayşe.",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Burçin Oğuz",
    "Tolga Çakuş",
    "Elif Nilay Özgen",
    "Şadi Altınay",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Enes Vardar",
    "Tolgahan Özden"
   ]
  },
  "title": "İkinci takım oyunu: Fransız mutfağı — Kırmızı kazandı, Ayşe aday",
  "week": "16. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Eyüp Can Güneş"
  },
  "date": "25 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Mavi 5-2 kazandı. Kavun Dolması düellosunda Enes, Muhammed'i yendi (+1); Kırmızı'nın kazananları Enes ve Eyüp Can. Mavi'nin diğer düello eşleşmeleri ve kazananları bilinmiyor — transkript bekleniyor.",
    "name": "Takım oyunu",
    "winner": "Mavi 5-2"
   },
   {
    "detail": "Kırmızı takımının bireysel dokunulmazlık oyunu — kazanan Tolgahan (muşmula yemeğiyle; 7. dokunulmazlığı)",
    "name": "Bireysel dokunulmazlık",
    "winner": "Tolgahan Özden"
   }
  ],
  "id": "2026-11-25",
  "immunity": {
   "detail": "Kırmızı takımının bireysel dokunulmazlık oyunu — kazanan Tolgahan (muşmula yemeğiyle; 7. dokunulmazlığı)",
   "name": "Bireysel dokunulmazlık",
   "winner": "Tolgahan Özden"
  },
  "notes": [
   "24 Kasım Öğretmenler Günü ödül oyunu takım oyunu değildi (Armağan kazandı, 100.000 TL); puan değiştirmedi",
   "25 Kasım düello yemek adları ve eşleşmeleri bilinmiyor — transkript bekleniyor; düello puanları snapshot'a MK'nın isteğiyle bu seferlik işlenmedi (yemekler siteye konmadı)",
   "Bireysel dokunulmazlık: Tolgahan (muşmula), 7. dokunulmazlığı (+3, 42 → 45); oylarla potaya giren: Bahar"
  ],
  "pot": [
   "Bahar Kaya"
  ],
  "source": "MK",
  "summary": "16. haftanın ilk takım oyununu Mavi 5-2 kazandı. Kavun Dolması düellosunda Enes, Muhammed'i yendi; bireysel dokunulmazlığı Tolgahan (muşmula) kazandı, Bahar oylarla potaya girdi.",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Burçin Oğuz",
    "Tolga Çakuş",
    "Elif Nilay Özgen",
    "Şadi Altınay",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Enes Vardar",
    "Tolgahan Özden"
   ]
  },
  "title": "Takım oyunu: Mavi 5-2 kazandı; dokunulmazlık Tolgahan'ın, potada Bahar",
  "week": "16. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Eyüp Can Güneş"
  },
  "date": "23 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Kaptanlık oyununda en iyi döneri Muhammed yaptı, Mavi kaptan oldu ve Kırmızı kaptan olarak Eyüp Can'ı seçti",
    "name": "Kaptanlık oyunu",
    "winner": "Muhammed Yahya Haliloğlu — Mavi kaptan"
   }
  ],
  "id": "2026-11-23",
  "immunity": null,
  "notes": [
   "Kaptanlık +1'er puan: Muhammed 78 → 79, Eyüp Can 51 → 52",
   "Muhammed'in 3. kaptanlığı; sezon lideri"
  ],
  "pot": [],
  "source": "web + MK",
  "summary": "16. hafta kaptanlık gecesi: en iyi döneri Muhammed yaptı, Mavi kaptan oldu ve Kırmızı kaptan olarak Eyüp Can'ı seçti. Mavi: Muhammed, Burçin, Tolga, Nilay, Şadi, Ayşe; Kırmızı: Eyüp Can, Bahar, Armağan, Enes, Tolgahan.",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Burçin Oğuz",
    "Tolga Çakuş",
    "Elif Nilay Özgen",
    "Şadi Altınay",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Enes Vardar",
    "Tolgahan Özden"
   ]
  },
  "title": "Kaptanlık gecesi: Muhammed Mavi kaptan, Eyüp Can Kırmızı kaptan",
  "week": "16. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Ayşe Nur İnal",
   "red": "Şükran Boyraz"
  },
  "date": "22 Kasım 2026",
  "eliminated": "Şükran Boyraz",
  "games": [
   {
    "detail": "Ana ürün yer elması; tur toplamları: Armağan 21.5, Şükran 21, Şadi 20.5, Tolgahan 17.5 (şef başına puan dağılımı MK transkriptinden)",
    "name": "Eleme 1. tur — Yer elması",
    "winner": null
   },
   {
    "detail": "Somer Şef'in imza tabağı 'Ben Saksı Değilim'; tur toplamları: Armağan 20.5, Şadi 19, Tolgahan 17.5, Şükran 13 (şef başına puan dağılımı MK transkriptinden). Genel toplam: Armağan 42, Şadi 39.5, Tolgahan 35, Şükran 34 — en düşük toplamla Şükran elendi",
    "name": "Eleme 2. tur — Ben Saksı Değilim",
    "winner": null
   }
  ],
  "id": "2026-11-22",
  "immunity": null,
  "notes": [
   "Şef başına puan dağılımı MK'nin transkriptinden geldi (24 Kasım 2026); Tolgahan 2. tur toplamı 17.5 (web kaynaklarındaki 18 hatalıydı)",
   "Armağan potadan ilk çıkan, Şadi ikinci; son ikili Şükran + Tolgahan"
  ],
  "pot": [
   "Şükran Boyraz",
   "Tolgahan Özden",
   "Şadi Altınay",
   "Armağan Kırant"
  ],
  "source": "web + MK",
  "summary": "Eleme gecesi: 1. tur yer elmasında Armağan 21.5 ile lider, Tolgahan 17.5 ile son. 2. tur 'Ben Saksı Değilim'de Armağan 20.5 ile turu kazandı. Genel toplam: Armağan 42, Şadi 39.5, Tolgahan 35, Şükran 34 — Şükran Boyraz elendi. Kalan 11 yarışmacı.",
  "teams": {
   "blue": [
    "Ayşe Nur İnal",
    "Tolga Çakuş",
    "Bahar Kaya",
    "Enes Vardar",
    "Eyüp Can Güneş",
    "Tolgahan Özden"
   ],
   "red": [
    "Şükran Boyraz",
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Elif Nilay Özgen",
    "Şadi Altınay",
    "Burçin Oğuz"
   ]
  },
  "title": "Eleme: Şükran elendi",
  "week": "15. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Armağan Kırant"
  ],
  "captains": {
   "blue": "Ayşe Nur İnal",
   "red": "Şükran Boyraz"
  },
  "date": "21 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Misafir jüri (Kadir Ezildi, Yasemin Sakallıoğlu, Sibel Turnagöl) 5 tabağı puanladı — toplam 15 puan: Mavi 8, Kırmızı 7 (Kadir 2-3, Yasemin 4-1, Sibel 2-3). Düellolar: Zeytinyağlı dolma (Nilay–Enes, kazanan Nilay), Çorba (Burçin–Bahar, kazanan Bahar), Avcı böreği (Şükran + Armağan–Tolga, yarım puan), Patlıcan yemeği (Muhammed–Eyüp Can, kazanan Eyüp Can), Tatlı (Şadi–Tolgahan, kazanan Şadi).",
    "name": "Takım oyunu — Misafir jüri",
    "winner": "Mavi 8-7"
   },
   {
    "detail": "Kırmızı takımının bireysel dokunulmazlık oyunu — kazanan Nilay (yemek bilinmiyor; transkript bekleniyor)",
    "name": "Bireysel dokunulmazlık",
    "winner": "Elif Nilay Özgen"
   }
  ],
  "id": "2026-11-21",
  "immunity": {
   "detail": "Kırmızı takımının bireysel dokunulmazlık oyunu — kazanan Nilay (yemek bilinmiyor; transkript bekleniyor)",
   "name": "Bireysel dokunulmazlık",
   "winner": "Elif Nilay Özgen"
  },
  "notes": [
   "Misafir jüri: Kadir Ezildi (Mavi 2 – Kırmızı 3), Yasemin Sakallıoğlu (4-1), Sibel Turnagöl (2-3); genel skor Mavi 8 – Kırmızı 7",
   "Avcı böreği Şükran + Armağan ikilisi Tolga'ya karşı oynandı; ikili kazandı (MK 'yarım puan' dedi)",
   "Bireysel dokunulmazlık: Nilay (yemek bilinmiyor)",
   "Armağan potaya girdi (4. aday, konsey oylaması — yeni sistem); pota 4 kişi tamamlandı",
   "20 Kasım ödül oyunu takım oyunu değildi (Armağan kazandı, 100.000 TL); karta işlenmedi"
  ],
  "pot": [
   "Şükran Boyraz",
   "Tolgahan Özden",
   "Şadi Altınay",
   "Armağan Kırant"
  ],
  "source": "MK",
  "summary": "15. haftanın dördüncü ve son takım oyununu (misafir jüri) Mavi 8-7 kazandı; haftayı Mavi 3-1 aldı. Kırmızı'nın bireysel dokunulmazlık oyununu Nilay kazandı; oylamada dördüncü eleme adayı Armağan oldu. Pota: Şükran + Tolgahan + Şadi + Armağan (4 kişi, yeni sistem).",
  "teams": {
   "blue": [
    "Ayşe Nur İnal",
    "Tolga Çakuş",
    "Bahar Kaya",
    "Enes Vardar",
    "Eyüp Can Güneş",
    "Tolgahan Özden"
   ],
   "red": [
    "Şükran Boyraz",
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Elif Nilay Özgen",
    "Şadi Altınay",
    "Burçin Oğuz"
   ]
  },
  "title": "Dördüncü takım oyunu: Misafir jüri — Mavi 8-7 kazandı, Armağan aday",
  "week": "15. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [
   "Şadi Altınay"
  ],
  "captains": {
   "blue": "Ayşe Nur İnal",
   "red": "Şükran Boyraz"
  },
  "date": "19 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Tatlı gecesi, 7 düello: Kalburbastı (Burçin–Tolgahan, kazanan Burçin), Burma Kadayıf (Şükran–Ayşe, kazanan Şükran), Şambali (Muhammed–Enes, kazanan Muhammed; 3-0), Saç Arası (Nilay–Eyüp Can, kazanan Eyüp Can; 3-1), Taş Kadayıf (Armağan–Tolga, kazanan Tolga; 3-2), Yoğurt Tatlısı (Şadi–Bahar, kazanan Bahar; 3-3), Dilberdudağı (tüm takım, kazanan Tolga; 4-3).",
    "name": "Takım oyunu — Tatlılar",
    "winner": "Mavi 4-3"
   },
   {
    "detail": "Kırmızı takımının bireysel dokunulmazlık oyunu — Kinoa, kazanan Armağan",
    "name": "Bireysel dokunulmazlık — Kinoa",
    "winner": "Armağan Kırant"
   }
  ],
  "id": "2026-11-19",
  "immunity": {
   "detail": "Kinoa, kazanan Armağan",
   "name": "Bireysel dokunulmazlık — Kinoa",
   "winner": "Armağan Kırant"
  },
  "notes": [
   "Bireysel dokunulmazlık: Armağan (Kinoa)",
   "Oylamada Şadi potaya gitti (oybirliği)"
  ],
  "pot": [
   "Şükran Boyraz",
   "Tolgahan Özden",
   "Şadi Altınay"
  ],
  "source": "MK",
  "summary": "15. haftanın üçüncü takım oyununu (tatlı gecesi) Mavi 4-3 kazandı; haftada 2-1 Mavi önde. Kırmızı'nın bireysel dokunulmazlık oyununu (Kinoa) Armağan kazandı; oylamada üçüncü eleme adayı Şadi oldu (oybirliği). Pota: Şükran + Tolgahan + Şadi.",
  "teams": {
   "blue": [
    "Ayşe Nur İnal",
    "Tolga Çakuş",
    "Bahar Kaya",
    "Enes Vardar",
    "Eyüp Can Güneş",
    "Tolgahan Özden"
   ],
   "red": [
    "Şükran Boyraz",
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Elif Nilay Özgen",
    "Şadi Altınay",
    "Burçin Oğuz"
   ]
  },
  "title": "Üçüncü takım oyunu: Tatlılar — Mavi 4-3 kazandı, Şadi aday",
  "week": "15. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [
   "Tolgahan Özden"
  ],
  "captains": {
   "blue": "Ayşe Nur İnal",
   "red": "Şükran Boyraz"
  },
  "date": "18 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Dolma gecesi, 7 düello: Kaburga dolması (Eyüp Can–Muhammed, kazanan Muhammed; şefler Eyüp'ün kararını sorguladı, Eyüp'e kızdı), İşkembe dolması (Ayşe–Burçin, kazanan Burçin), Lahana dolması (Tolgahan–Nilay, kazanan Nilay; 3-0), Elma dolması (Bahar–Şükran, kazanan Bahar; 3-1), Taçkana (Enes–Armağan, kazanan Armağan; 4-1), Soğan dolması (Tolga–Şadi, kazanan Tolga; 4-2), Mumbar (Tolga–Şükran, kazanan Şükran — gecenin yemeği; 5-2).",
    "name": "Takım oyunu — Dolmalar",
    "winner": "Kırmızı 5-2"
   },
   {
    "detail": "Mavi takımının bireysel dokunulmazlık oyunu — sıfır atık yaratıcı tabaklar; final ikilisi Enes + Bahar, kazanan Enes",
    "name": "Bireysel dokunulmazlık — Sıfır atık yaratıcı tabaklar",
    "winner": "Enes Vardar"
   }
  ],
  "id": "2026-11-18",
  "immunity": {
   "detail": "Sıfır atık yaratıcı tabaklar; final ikilisi Enes + Bahar, kazanan Enes",
   "name": "Bireysel dokunulmazlık — Sıfır atık yaratıcı tabaklar",
   "winner": "Enes Vardar"
  },
  "notes": [
   "Gecenin yemeği: Şükran'ın Mumbar'ı",
   "Bireysel dokunulmazlık: Enes (sıfır atık yaratıcı tabaklar; final ikilisi Enes + Bahar)",
   "Oylamada Tolgahan potaya gitti; Eyüp, Tolga'nın ona oy vermemesiyle kurtuldu"
  ],
  "pot": [
   "Şükran Boyraz",
   "Tolgahan Özden"
  ],
  "source": "MK",
  "summary": "15. haftanın ikinci takım oyununu (dolma gecesi) Kırmızı 5-2 kazandı. Gecenin yemeği Şükran'ın Mumbar'ı. Mavi'nin bireysel dokunulmazlık oyununu (sıfır atık yaratıcı tabaklar) Enes kazandı; oylamada ikinci eleme adayı Tolgahan oldu. Pota: Şükran + Tolgahan.",
  "teams": {
   "blue": [
    "Ayşe Nur İnal",
    "Tolga Çakuş",
    "Bahar Kaya",
    "Enes Vardar",
    "Eyüp Can Güneş",
    "Tolgahan Özden"
   ],
   "red": [
    "Şükran Boyraz",
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Elif Nilay Özgen",
    "Şadi Altınay",
    "Burçin Oğuz"
   ]
  },
  "title": "İkinci takım oyunu: Dolmalar — Kırmızı 5-2 kazandı, Tolgahan aday",
  "week": "15. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [
   "Şükran Boyraz"
  ],
  "captains": {
   "blue": "Ayşe Nur İnal",
   "red": "Şükran Boyraz"
  },
  "date": "17 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Kiş/tart gecesi, 7 düello: Kiş (Muhammed–Eyüp Can, kazanan Eyüp Can), Kiş (Burçin–Bahar, kazanan Burçin), Mantarlı Kiş (Şükran–Tolga/Bahar, kazanan Tolga; Kırmızı'nınki çok yanmış), Ahtapotlu Kiş (Nilay–Tolgahan, kazanan Nilay — gecenin yemeği), Armutlu Tart (Muhammed–Ayşe/Bahar, kazanan Mavi), Elmalı Tart (Enes–herkes, kazanan Enes), Meyveli Tart (Ayşe–Şadi, kazanan Ayşe).",
    "name": "Takım oyunu — Kiş/Tart",
    "winner": "Mavi 5-2"
   },
   {
    "detail": "Hatay Mortadella; kazanan Nilay",
    "name": "Bireysel dokunulmazlık — Hatay Mortadella",
    "winner": "Elif Nilay Özgen"
   }
  ],
  "id": "2026-11-17",
  "immunity": {
   "detail": "Hatay Mortadella; kazanan Nilay",
   "name": "Bireysel dokunulmazlık — Hatay Mortadella",
   "winner": "Elif Nilay Özgen"
  },
  "notes": [
   "Kırmızı takımda tüm kiş hamurlarını Armağan yaptı (Şadi'ninki hariç) — Şadi hariç her tabakta Armağan var",
   "Oylamada Nilay'ın adı yazılmadı (bireysel dokunulmazlık)",
   "Pota: Şükran (17 Kas)"
  ],
  "pot": [
   "Şükran Boyraz"
  ],
  "source": "MK",
  "summary": "15. haftanın ilk takım oyununu (kiş/tart gecesi) Mavi 5-2 kazandı. Bireysel dokunulmazlığı Nilay (Hatay Mortadella) aldı; Kırmızı oylamasında haftanın ilk eleme adayı Şükran oldu. Pota: Şükran.",
  "teams": {
   "blue": [
    "Ayşe Nur İnal",
    "Tolga Çakuş",
    "Bahar Kaya",
    "Enes Vardar",
    "Eyüp Can Güneş",
    "Tolgahan Özden"
   ],
   "red": [
    "Şükran Boyraz",
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Elif Nilay Özgen",
    "Şadi Altınay",
    "Burçin Oğuz"
   ]
  },
  "title": "İlk takım oyunu: Kiş/Tart — Mavi 5-2 kazandı, Şükran aday",
  "week": "15. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Ayşe Nur İnal",
   "red": "Şükran Boyraz"
  },
  "date": "16 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Kuru fasulye pilav; son ikiye Ayşe ve Armağan kaldı, klasik kuru fasulyesiyle Ayşe kazandı — Mavi kaptan oldu",
    "name": "Kaptanlık oyunu",
    "winner": "Ayşe Nur İnal — Mavi kaptan"
   },
   {
    "detail": "Kaptan düellosu (Fransız omlet): Ayşe, Şükran'ı geçti. Ödül olarak karşı takımdan Tolgahan'ı aldı, yerine Burçin'i verdi — gerekçe: Burçin Mavi takımda olmak istemediğini söyledi. Tolga, Muhammed'i almadığı için Ayşe'ye kızdı",
    "name": "Kaptan düellosu — Fransız omlet",
    "winner": "Ayşe Nur İnal"
   }
  ],
  "id": "2026-11-16",
  "immunity": null,
  "notes": [],
  "pot": [],
  "source": "MK",
  "summary": "15. hafta başladı: kaptanlık oyununda (kuru fasulye pilav) son ikiye Ayşe ve Armağan kaldı; klasik kuru fasulyesiyle Ayşe kazandı, Mavi kaptan oldu. Kırmızı kaptan olarak Şükran'ı seçti. Mavi: Tolga, Bahar, Burçin, Enes, Eyüp Can; Kırmızı: Muhammed, Armağan, Nilay, Tolgahan, Şadi. Kaptan düellosunda (Fransız omlet) Ayşe, Şükran'ı geçti; ödül olarak Tolgahan'ı karşı takımdan aldı, yerine Burçin'i verdi (Burçin Mavi'de olmak istemediğini söyledi). Tolga, Muhammed'i almadığı için Ayşe'ye kızdı. Son kadrolar: Mavi — Ayşe, Tolga, Bahar, Enes, Eyüp Can, Tolgahan; Kırmızı — Şükran, Muhammed, Armağan, Nilay, Şadi, Burçin.",
  "teams": {
   "blue": [
    "Ayşe Nur İnal",
    "Tolga Çakuş",
    "Bahar Kaya",
    "Enes Vardar",
    "Eyüp Can Güneş",
    "Tolgahan Özden"
   ],
   "red": [
    "Şükran Boyraz",
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Elif Nilay Özgen",
    "Şadi Altınay",
    "Burçin Oğuz"
   ]
  },
  "title": "Kaptanlık: Ayşe Mavi kaptan",
  "week": "15. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Tolgahan Özden"
  },
  "date": "15 Kasım 2026",
  "eliminated": "Nurten Ocak Tamer",
  "games": [
   {
    "detail": "Ana ürün kereviz; şef puanları: Enes 21 (6.5+7+7.5), Burçin 19 (5.5+6.5+7), Bahar 18 (5.5+6+6.5), Nurten 16.5 (5+5.5+6)",
    "name": "Eleme 1. tur — Kereviz",
    "winner": null
   },
   {
    "detail": "Ravioli; şef puanları: Burçin 20 (6+7.5+6.5), Enes 19 (6+7+6), Bahar 18 (5.5+6.5+6), Nurten 16.5 (4.5+6+6). Genel toplam: Enes 40, Burçin 39, Bahar 36, Nurten 33 — en düşük toplamla Nurten elendi",
    "name": "Eleme 2. tur — Ravioli",
    "winner": null
   }
  ],
  "id": "2026-11-15",
  "immunity": null,
  "notes": [],
  "pot": [
   "Nurten Ocak Tamer",
   "Burçin Oğuz",
   "Bahar Kaya",
   "Enes Vardar"
  ],
  "source": "MK",
  "summary": "Eleme gecesi: 1. tur kerevizde Enes 21 ile lider, Nurten 16.5 ile son. 2. tur raviolide Burçin 20 ile turu kazandı. Genel toplam: Enes 40, Burçin 39, Bahar 36, Nurten 33 — Nurten Ocak Tamer elendi. Kalan 12 yarışmacı.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Eyüp Can Güneş",
    "Armağan Kırant",
    "Burçin Oğuz",
    "Şadi Altınay",
    "Ayşe Nur İnal",
    "Enes Vardar"
   ],
   "red": [
    "Tolgahan Özden",
    "Muhammed Yahya Haliloğlu",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Şükran Boyraz",
    "Elif Nilay Özgen"
   ]
  },
  "title": "Eleme: Nurten elendi",
  "week": "14. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Enes Vardar"
  ],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Tolgahan Özden"
  },
  "date": "14 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Eski yarışmacılar jüri oldu (Sergen & Hasan, Esra & Dilara, Metin & Kıvanç, Semih & Kerem — her çift 5 tabağa 1'er puan verdi): Sergen & Hasan 3-2, Esra & Dilara 2-3, Metin & Kıvanç 1-4, Semih & Kerem 2-3; toplam Mavi 8, Kırmızı 12. Tabaklar: Çorba Armağan–Tolgahan (Mavi kazandı), Samosa Tolga–Şükran ve Nurten (berabere), Müceddere Şadi–Şükran (Kırmızı), Köfte Eyüp Can–Muhammed (Kırmızı), Tatlı Ayşe–Bahar (Kırmızı) — tabaklarda 3-1 Kırmızı, 1 berabere.",
    "name": "Takım oyunu — eski yarışmacılar jüride",
    "winner": "Kırmızı 12-8"
   },
   {
    "detail": "Mavi oynadı (takım oyununu kaybetti); kazanan Ayşe (yemek bilinmiyor)",
    "name": "Bireysel dokunulmazlık",
    "winner": "Ayşe Nur İnal"
   }
  ],
  "id": "2026-11-14",
  "immunity": "Ayşe Nur İnal",
  "notes": [
   "Tabak eşleşmeleri kesin değil: Çorba Armağan–Tolgahan, Samosa Tolga–Şükran/Nurten, Müceddere Şadi–Şükran, Köfte Eyüp Can–Muhammed, Tatlı Ayşe–Bahar",
   "Bireysel dokunulmazlık: Ayşe kazandı (Mavi oynadı; yemek bilinmiyor); konsey 4. adayı belirledi: Enes — pota Nurten + Burçin + Bahar + Enes"
  ],
  "pot": [
   "Nurten Ocak Tamer",
   "Burçin Oğuz",
   "Bahar Kaya",
   "Enes Vardar"
  ],
  "source": "MK",
  "summary": "14. haftanın dördüncü takım oyununu Kırmızı 12-8 kazandı — eski yarışmacılar jüri oldu (Sergen & Hasan 3-2, Esra & Dilara 2-3, Metin & Kıvanç 1-4, Semih & Kerem 2-3). Tabaklarda 3-1 Kırmızı (Samosa berabere). Bireysel dokunulmazlığı Ayşe kazandı. Konsey 4. adayı belirledi: Enes — pota Nurten + Burçin + Bahar + Enes.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Eyüp Can Güneş",
    "Armağan Kırant",
    "Burçin Oğuz",
    "Şadi Altınay",
    "Ayşe Nur İnal",
    "Enes Vardar"
   ],
   "red": [
    "Tolgahan Özden",
    "Muhammed Yahya Haliloğlu",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Şükran Boyraz",
    "Elif Nilay Özgen"
   ]
  },
  "title": "Dördüncü takım oyunu: Kırmızı 12-8 kazandı (eski yarışmacılar jüride)",
  "week": "14. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Tolgahan Özden"
  },
  "date": "13 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "112 Acil Sağlık ekipleri için hazırlanan menü: Ayran Aşı Çorbası, Pırasa Dolması, Dana Rosto ve Patates Püresi, İstanbul Pilavı, Şöbiyet. Seyircilerden seçilen 8 jüri 5 tabağı puanladı — toplam 40 puan: Kırmızı 25, Mavi 15. Mavi'den Eyüp Can ve Ayşe'nin tabakları kaybetmedi.",
    "name": "Ödül oyunu — 112 Acil Sağlık menüsü (seyirci jürisi)",
    "winner": "Kırmızı 25-15"
   },
   {
    "detail": "Bireysel finalde Tolgahan ve Bahar kaldı — kazanan Tolgahan, 100.000 TL",
    "name": "Bireysel ödül finali — 100.000 TL",
    "winner": "Tolgahan Özden"
   }
  ],
  "id": "2026-11-13",
  "immunity": null,
  "notes": [
   "Bireysel final: Tolgahan ve Bahar kaldı — Tolgahan 100.000 TL kazandı",
   "Konsey yok, aday yok — pota Nurten + Burçin + Bahar olarak kaldı",
   "Mavi'den Eyüp Can ve Ayşe'nin tabakları kaybetmedi; tabakların aşçıları bilinmiyor — yemek satırı eklenmedi"
  ],
  "pot": [
   "Nurten Ocak Tamer",
   "Burçin Oğuz",
   "Bahar Kaya"
  ],
  "source": "MK",
  "summary": "14. haftanın ödül oyununu (112 Acil Sağlık menüsü) Kırmızı 25-15 kazandı — ana takım yarışmasının parçası değil; seyircilerden seçilen 8 jüri 5 tabağı puanladı. Bireysel finalde Tolgahan, Bahar'ı geçerek 100.000 TL kazandı. Konsey yok — pota Nurten + Burçin + Bahar.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Eyüp Can Güneş",
    "Armağan Kırant",
    "Burçin Oğuz",
    "Şadi Altınay",
    "Ayşe Nur İnal",
    "Enes Vardar"
   ],
   "red": [
    "Tolgahan Özden",
    "Muhammed Yahya Haliloğlu",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Şükran Boyraz",
    "Elif Nilay Özgen"
   ]
  },
  "title": "Ödül oyunu: Kırmızı 25-15 kazandı; 100.000 TL Tolgahan'ın",
  "week": "14. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [
   "Bahar Kaya"
  ],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Tolgahan Özden"
  },
  "date": "12 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Mantar gecesi, 7 düello: Mantarlı Risotto (Ayşe–Nilay, kazanan Nilay), Mantarlı Miso Çorbası (Burçin–Bahar, kazanan Burçin), Ekşili Sintar (Şadi–Bahar, kazanan Şadi), Mantarlı Kiş (Armağan–Nurten/Şükran, kazanan Armağan; Kırmızı'nın kiş'i kalıptan çıkarılırken parçalandı), Mantarlı Baklava Börek (Tolga–Şükran/Nurten, kazanan Tolga; bu tabakta Mavi 4-1 öne geçti), Kuzugöbeği Mantar (Enes–Tolgahan, kazanan Enes; 5-1), Güveç (Eyüp Can–Muhammed, kazanan Muhammed; 5-2 — Mehmet Şef, Eyüp Can'ın yemeğinin sote olup olmadığı üzerine tartıştı)",
    "name": "Takım oyunu — Mantar",
    "winner": "Mavi 5-2"
   },
   {
    "detail": "Milyon Dolar Chicken Casserole; en iyi iki tabak Tolgahan ve Nilay — kazanan Tolgahan",
    "name": "Bireysel dokunulmazlık — Milyon Dolar Chicken Casserole",
    "winner": "Tolgahan Özden"
   }
  ],
  "id": "2026-11-12",
  "immunity": {
   "detail": "Milyon Dolar Chicken Casserole; en iyi iki tabak Tolgahan ve Nilay — kazanan Tolgahan",
   "name": "Bireysel dokunulmazlık — Milyon Dolar Chicken Casserole",
   "winner": "Tolgahan Özden"
  },
  "notes": [
   "Konseyde herkes Şükran ve Bahar'a oy verdi; Bahar 2 boş oy kullandı, Şükran'a oy vermedi",
   "Pota: Nurten (10 Kas) + Burçin (11 Kas) + Bahar (12 Kas)"
  ],
  "pot": [
   "Nurten Ocak Tamer",
   "Burçin Oğuz",
   "Bahar Kaya"
  ],
  "source": "MK",
  "summary": "14. haftanın üçüncü takım oyununu (mantar gecesi) Mavi 5-2 kazandı. Bireysel dokunulmazlığı Tolgahan (Milyon Dolar Chicken Casserole) aldı; Kırmızı oylamasında haftanın üçüncü eleme adayı Bahar oldu. Pota: Nurten + Burçin + Bahar.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Eyüp Can Güneş",
    "Armağan Kırant",
    "Burçin Oğuz",
    "Şadi Altınay",
    "Ayşe Nur İnal",
    "Enes Vardar"
   ],
   "red": [
    "Tolgahan Özden",
    "Muhammed Yahya Haliloğlu",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Şükran Boyraz",
    "Elif Nilay Özgen"
   ]
  },
  "title": "Üçüncü takım oyunu: Mantar — Mavi 5-2 kazandı, Bahar aday",
  "week": "14. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [
   "Burçin Oğuz"
  ],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Tolgahan Özden"
  },
  "date": "11 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Kebap gecesi: Basma Kebap, Uykuluk, Çöp Şiş, Ciğer, Kanat, Soğan Kebabı, Altı Ezmeli Kebap — Kırmızı 4-3 (transkript: son tabak öncesi 3-3, son tabağı Kırmızı kazandı)",
    "name": "Takım oyunu — Kebap",
    "winner": "Kırmızı 4-3"
   },
   {
    "detail": "Cennet hurmasıyla yemek; ilk 4: Armağan, Ayşe, Enes, Eyüp Can — 4. Ayşe, 3. Enes; son ikiye Armağan ve Eyüp Can kaldı",
    "name": "Bireysel dokunulmazlık — Cennet hurması",
    "winner": "Armağan Kırant"
   }
  ],
  "id": "2026-11-11",
  "immunity": {
   "detail": "Cennet hurmasıyla yemek; ilk 4: Armağan, Ayşe, Enes, Eyüp Can — 4. Ayşe, 3. Enes; son ikiye Armağan ve Eyüp Can kaldı",
   "name": "Bireysel dokunulmazlık — Cennet hurması",
   "winner": "Armağan Kırant"
  },
  "notes": [
   "Bireysel dokunulmazlık ilk 4: Armağan, Ayşe, Enes, Eyüp Can — 4. Ayşe, 3. Enes, kazanan Armağan; final ikilisi Armağan + Eyüp Can (web haberlerindeki 'Armağan + Burçin' yanlış — Burçin ilk 4'te yok; 'son iki' anonsu transkriptte yok, sıralamadan çıkarım)",
   "Web doğrulaması: gazetebirlik, yozgathakimiyet, tasinmazhaber, haberts, ilkses (11–12 Kas 2026) — Kırmızı kazandı, Armağan dokunulmazlık, Burçin ikinci aday",
   "Pota: Nurten (10 Kas) + Burçin (11 Kas)"
  ],
  "pot": [
   "Nurten Ocak Tamer",
   "Burçin Oğuz"
  ],
  "source": "web",
  "summary": "14. haftanın ikinci takım oyununu (kebap gecesi) Kırmızı 4-3 kazandı. Bireysel dokunulmazlığı Armağan (cennet hurması) aldı (final ikilisi Armağan + Eyüp Can); Mavi oylamasında haftanın ikinci eleme adayı Burçin oldu. Pota: Nurten + Burçin.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Eyüp Can Güneş",
    "Armağan Kırant",
    "Burçin Oğuz",
    "Şadi Altınay",
    "Ayşe Nur İnal",
    "Enes Vardar"
   ],
   "red": [
    "Tolgahan Özden",
    "Muhammed Yahya Haliloğlu",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Şükran Boyraz",
    "Elif Nilay Özgen"
   ]
  },
  "title": "İkinci takım oyunu: Kebap — Kırmızı 4-3 kazandı, Burçin aday",
  "week": "14. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [
   "Nurten Ocak Tamer"
  ],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Tolgahan Özden"
  },
  "date": "10 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Atatürk'ü Anma Günü özel — Atatürk'ün ziyaret ettiği şehirlerin yemekleri: Peynirli Bougatsa, Çarşamba Keşkeği, Patlıcan Pehli, Şalgam Dolması, Divriği Pilavı, Ankara Tava, Müşebbek",
    "name": "Takım oyunu — Atatürk'ün sevdiği yemekler",
    "winner": "Mavi 4-3"
   },
   {
    "detail": "Mehmet Şef'in yemeği balıklı ekmek (Karadeniz usulü); ilk 3: Şükran, Muhammed, Nilay",
    "name": "Bireysel dokunulmazlık — Balıklı ekmek",
    "winner": "Elif Nilay Özgen"
   }
  ],
  "id": "2026-11-10",
  "immunity": {
   "detail": "Mehmet Şef'in yemeği balıklı ekmek (Karadeniz usulü); ilk 3: Şükran, Muhammed, Nilay",
   "name": "Bireysel dokunulmazlık — Balıklı ekmek",
   "winner": "Elif Nilay Özgen"
  },
  "notes": [
   "Web doğrulaması: ahbmedya, yenicaggazetesi, bugunkocaeli, onedio, gzt, habertürk (10–11 Kas 2026) — Mavi 4-3, Nilay dokunulmazlık, Nurten ilk aday; transkript bekleniyor",
   "Yeni eleme sistemi ilk kez uygulandı: dokunulmazlık kazananı sadece kendini korur, aday söylemez; aday kaybeden takımın oylamasıyla belirlenir",
   "Bazı haberlerde 2. adayın da belirlendiği yazılsa da adı açıkça belirtilmiyor (2. aday 11 Kasım'da Burçin oldu)",
   "Bir yapay zekâ derlemesi (mertnews.net) Muhammed'in Kırmızı kaptan seçildiğini iddia ediyor; altı ayrıntılı haber ve canlı kart Tolgahan diyor — güvenilmez sayıldı"
  ],
  "pot": [
   "Nurten Ocak Tamer"
  ],
  "source": "web",
  "summary": "14. haftanın ilk takım oyununu (Atatürk'ün sevdiği yemekler) Mavi 4-3 kazandı. Bireysel dokunulmazlığı Nilay (balıklı ekmek) aldı; Kırmızı oylamasında haftanın ilk eleme adayı Nurten oldu.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Eyüp Can Güneş",
    "Armağan Kırant",
    "Burçin Oğuz",
    "Şadi Altınay",
    "Ayşe Nur İnal",
    "Enes Vardar"
   ],
   "red": [
    "Tolgahan Özden",
    "Muhammed Yahya Haliloğlu",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Şükran Boyraz",
    "Elif Nilay Özgen"
   ]
  },
  "title": "İlk takım oyunu: Mavi 4-3 — Nilay dokunulmazlık, Nurten aday",
  "week": "14. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Tolgahan Özden"
  },
  "date": "9 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Kaptanlık yemeği web kaynaklarında belirtilmedi; transkript gelince eklenecek",
    "name": "Kaptanlık oyunu",
    "winner": "Tolga Çakuş — Mavi kaptan"
   }
  ],
  "id": "2026-11-09",
  "immunity": null,
  "notes": [
   "Web doğrulaması: haberlesende.com, bakirkoytv.com.tr (9 Kas 2026) — ikisi de Tolga'nın kaptanlığı kazandığını ve Tolgahan'ı Kırmızı kaptan seçtiğini yazıyor; transkript bekleniyor",
   "Yeni eleme sistemi (Somer Şef, 9 Kas bölümünde duyurdu): dokunulmazlığı alan artık sadece kendini korur, aday söylemez; bir aday konsey oylarıyla belirlenir, Pazar potası 4 kişi olur (önceden 6–8 idi). Not: 3 Kasım'da da benzer bir 'pota 4 kişi' duyurusu olmuş ama 13. haftanın potası 6 kişi olmuştu — yeni kuralın uygulanışı izlenecek",
   "Kaptanlık yemeği web kaynaklarında belirtilmedi; transkript gelince eklenecek"
  ],
  "pot": [],
  "source": "web",
  "summary": "14. hafta başladı: kaptanlık oyununu Tolga Çakuş kazandı, Mavi kaptan oldu; Kırmızı kaptan olarak Tolgahan Özden'i seçti. Kalan 13 yarışmacı.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Eyüp Can Güneş",
    "Armağan Kırant",
    "Burçin Oğuz",
    "Şadi Altınay",
    "Ayşe Nur İnal",
    "Enes Vardar"
   ],
   "red": [
    "Tolgahan Özden",
    "Muhammed Yahya Haliloğlu",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Şükran Boyraz",
    "Elif Nilay Özgen"
   ]
  },
  "title": "Kaptanlık: Tolga Mavi kaptan",
  "week": "14. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Şükran Boyraz"
  },
  "date": "8 Kasım 2026",
  "eliminated": "Kübra Satılmış",
  "games": [
   {
    "detail": "Ana ürün bal; Ayşe, Bahar, Tolga ve Şadi kurtuldu, Tolgahan, Eyüp Can, Kübra ve Muhammed 2. tura kaldı",
    "name": "Eleme 1. tur — Bal yaratıcılık",
    "winner": null
   },
   {
    "detail": "Mehmet Şef'in 'Kömür' tatlısı (pâte à choux, mus, püre, ganaj, aktif karbon); Eyüp Can ve Muhammed kurtuldu, son ikiye Kübra ve Tolgahan kaldı; şeflerin kararıyla teknik hatalar nedeniyle Kübra elendi",
    "name": "Eleme 2. tur — Kömür (Mehmet Şef)",
    "winner": null
   }
  ],
  "id": "2026-11-08",
  "immunity": null,
  "notes": [
   "Web doğrulaması: lezzet.com.tr, gazeteyenisoz.com, haberlesende.com (8–9 Kas 2026) — üçü de aynı isim ve tur detaylarında birleşiyor; transkript bekleniyor",
   "Kübra 6 Kasım konseyinde en çok oyu (6) almıştı",
   "Bireysel yemek adları web kaynaklarında yok; transkript gelince düzeltilecek"
  ],
  "pot": [
   "Bahar Kaya",
   "Kübra Satılmış",
   "Ayşe Nur İnal",
   "Tolgahan Özden",
   "Eyüp Can Güneş",
   "Şadi Altınay",
   "Muhammed Yahya Haliloğlu",
   "Tolga Çakuş"
  ],
  "source": "web",
  "summary": "Eleme gecesi: 1. turda ana ürün balda Ayşe, Bahar, Tolga ve Şadi kurtuldu. 2. turda Mehmet Şef'in 'Kömür' tatlısında Eyüp Can ve Muhammed kurtuldu; son ikiye Kübra ve Tolgahan kaldı, şeflerin kararıyla teknik hatalar nedeniyle Kübra Satılmış elendi. Kalan 13 yarışmacı.",
  "teams": {
   "blue": [
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Tolga Çakuş",
    "Kübra Satılmış",
    "Şadi Altınay",
    "Tolgahan Özden",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Şükran Boyraz",
    "Bahar Kaya",
    "Burçin Oğuz",
    "Nurten Ocak Tamer",
    "Eyüp Can Güneş",
    "Elif Nilay Özgen",
    "Enes Vardar"
   ]
  },
  "title": "Eleme: Kübra elendi",
  "week": "13. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Muhammed Yahya Haliloğlu",
   "Tolga Çakuş"
  ],
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Şükran Boyraz"
  },
  "date": "7 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk, 7 düello: Papardelle Bolognese Şükran, Fettuccine ai funghi Muhammed, Tagliatelle con polpette Burçin, Balkabaklı gnocchi Nurten, Spaghetti all'arrabbiata Tolga, Ravioli ai frutti di mare Tolgahan, Çikolatalı ravioli Bahar kazandı",
    "name": "Takım oyunu — Makarna",
    "winner": "Kırmızı 4-3"
   },
   {
    "detail": "45 dk, yalnızca Mavi (Armağan, Muhammed, Tolga); kutu: kuzu külbastı, uskumru, kivi, siyah sarımsak, kuşkonmaz, bal kabağı, kuru incir, tel peynir, keçiboynuzu unu, aşurelik buğday, balık sosu, kırmızı üzüm sirkesi",
    "name": "Bireysel dokunulmazlık — Sıfır atık kutu",
    "winner": "Armağan Kırant"
   }
  ],
  "id": "2026-11-07",
  "immunity": {
   "detail": "1. Armağan (kadın budu yorumu), 2. Tolga, 3. Muhammed; seçim yok, sıralamayla potaya gittiler",
   "name": "Sıfır atık kutu",
   "winner": "Armağan Kırant"
  },
  "notes": [
   "Tolga bu hafta 4/4 yemeğini kazanmasına rağmen potaya gitti",
   "Haftayı Kırmızı kazandı (3 Kas Kırmızı, 5 Kas Mavi, 6 Kas Kırmızı, 7 Kas Kırmızı)",
   "7 Kasım düello 3 kazananı Burçin — orta güven"
  ],
  "pot": [
   "Bahar Kaya",
   "Kübra Satılmış",
   "Ayşe Nur İnal",
   "Tolgahan Özden",
   "Eyüp Can Güneş",
   "Şadi Altınay",
   "Muhammed Yahya Haliloğlu",
   "Tolga Çakuş"
  ],
  "source": "transkript",
  "summary": "13. haftanın son takım oyununda makarna düellolarını Kırmızı 4-3 kazandı ve haftayı Kırmızı aldı. Sıfır atık kutusuyla oynanan Mavi dokunulmazlığını Armağan kazandı; Muhammed ve Tolga potaya gitti. Final pota 8 kişi: Bahar, Kübra, Ayşe, Tolgahan, Eyüp Can, Şadi, Muhammed, Tolga. Eleme 8 Kasım Pazar.",
  "teams": {
   "blue": [
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Tolga Çakuş",
    "Kübra Satılmış",
    "Şadi Altınay",
    "Tolgahan Özden",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Şükran Boyraz",
    "Bahar Kaya",
    "Burçin Oğuz",
    "Nurten Ocak Tamer",
    "Eyüp Can Güneş",
    "Elif Nilay Özgen",
    "Enes Vardar"
   ]
  },
  "title": "Son takım oyunu: Makarna — Kırmızı 4-3",
  "week": "13. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [
   "Şadi Altınay",
   "Kübra Satılmış"
  ],
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Şükran Boyraz"
  },
  "date": "6 Kasım 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk, 7 misafir jüri, 35 oy; domates çorbası Ayşe 7-0, kereviz Kırmızı 4-3, orman kebabı Nilay+Burçin 7-0, içli pilav Mavi 4-2, revani Nurten 4-3; 17-17 berabere, şefler Kırmızı 3-2 karar verdi",
    "name": "Takım oyunu — Klasik Türk yemekleri",
    "winner": "Kırmızı"
   },
   {
    "detail": "30 dk, yalnızca Mavi, Bolu alıcı; 1. Tolgahan, 2. Şadi, 3. Ayşe",
    "name": "Bireysel dokunulmazlık — Alıç",
    "winner": "Tolgahan Özden"
   }
  ],
  "id": "2026-11-06",
  "immunity": {
   "detail": "1. Tolgahan (karides muslin + alıç jeli), 2. Şadi, 3. Ayşe; Tolgahan'ın seçimi Şadi",
   "name": "Alıç ile yaratıcı yemek",
   "winner": "Tolgahan Özden"
  },
  "notes": [
   "Tolgahan dokunulmazlığı kazanmasına rağmen potada kaldı (3 Kasım'dan adaydı)",
   "Konsey: Kübra 6, Muhammed 5, Tolga 3",
   "'Çelme' tartışması: Tolgahan Şadi'yi suçladı, niyet çözümsüz kaldı",
   "Kereviz aşçıları bilinmiyor; pilav aşçıları ve dokunulmazlık 2. sıra orta güven"
  ],
  "pot": [
   "Tolgahan Özden",
   "Ayşe Nur İnal",
   "Bahar Kaya",
   "Eyüp Can Güneş",
   "Şadi Altınay",
   "Kübra Satılmış"
  ],
  "source": "transkript",
  "summary": "5 klasik Türk yemeği, 7 misafir jüri, 35 oy: 17-17 berabere bitti, şefler Kırmızı'yı 3-2 galip ilan etti. Alıç dokunulmazlığını Tolgahan kazandı (haftanın 3. dokunulmazlığı) ama potada kaldı. Tolgahan'ın seçimi Şadi (5. aday), konseyde Kübra en çok oyu aldı (6. aday). Pota 6 kişi.",
  "teams": {
   "blue": [
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Tolga Çakuş",
    "Kübra Satılmış",
    "Şadi Altınay",
    "Tolgahan Özden",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Şükran Boyraz",
    "Bahar Kaya",
    "Burçin Oğuz",
    "Nurten Ocak Tamer",
    "Eyüp Can Güneş",
    "Elif Nilay Özgen",
    "Enes Vardar"
   ]
  },
  "title": "3. takım oyunu: Klasik Türk yemekleri — Kırmızı kazandı (beraberlikte şef kararı)",
  "week": "13. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [
   "Bahar Kaya — 3. aday (Nurten'in seçimi; 13 haftada ilk kez potaya girdi)",
   "Eyüp Can Güneş — 4. aday (konsey oylaması: Eyüp Can 5, Enes 3, Şükran 2, Burçin 1)"
  ],
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Şükran Boyraz"
  },
  "date": "5 Kasım 2026",
  "games": [
   {
    "dishes": [
     {
      "blue": "Şadi",
      "dish": "Uskumru Dolması",
      "note": "Burçin'in kuyruğu kızartırken koptu.",
      "red": "Burçin",
      "score": "1-0",
      "winner": "Şadi (Mavi)"
     },
     {
      "blue": "Muhammed",
      "dish": "Uskumru Dolması",
      "note": "Muhammed'in balığında küçük delik/kırık; salatası daha iyiydi.",
      "red": "Nilay",
      "score": "1-1",
      "winner": "Nilay (Kırmızı)"
     },
     {
      "blue": "Tolgahan",
      "dish": "Uskumru Dolması",
      "note": "Eyüp Can'ın kaplaması altın sarısı olmadı.",
      "red": "Eyüp Can",
      "score": "2-1",
      "winner": "Tolgahan (Mavi)"
     },
     {
      "blue": "Armağan (kaptan)",
      "dish": "Uskumru Dolması",
      "note": "Şükran'ın balığının sırtı açılmış; Armağan renk körlüğü (diskromatopsi) olduğunu söyledi.",
      "red": "Şükran (kaptan)",
      "score": "3-1",
      "winner": "Armağan (Mavi)"
     },
     {
      "blue": "Tolga",
      "dish": "Uskumru Dolması",
      "note": "ASR'da kazanan ismi bozuk çıkmış; 'Tolga ve bütün Mavi takımı … oyunu kazanıyor' cümlesinden çıkarım.",
      "red": "Enes",
      "score": "4-1",
      "winner": "Tolga (Mavi) — teyit edilecek"
     },
     {
      "blue": "Kübra",
      "dish": "Uskumru Dolması",
      "note": "Bahar'ın kaplaması ıslak kaldı; Kübra'nınki altın sarısı.",
      "red": "Bahar",
      "score": "5-1",
      "winner": "Kübra (Mavi)"
     },
     {
      "blue": "Ayşe",
      "dish": "Uskumru Dolması",
      "note": "Ayşe'nin balığında çatlak + iç harçta burukluk.",
      "red": "Nurten",
      "score": "5-2",
      "winner": "Nurten (Kırmızı)"
     }
    ],
    "duration": "50 dk",
    "name": "Takım oyunu — Uskumru Dolması (Somer Şef imza tabağı)",
    "score": "Mavi 5 – 2 Kırmızı",
    "winner": "Mavi Takım 5-2"
   }
  ],
  "id": "2026-11-05",
  "immunity": {
   "dishes": [
    {
     "dish": "Zeytinyağlı Kuru İncir Dolması",
     "name": "Nurten Ocak Tamer",
     "note": "İçini en fazla alan, dolgusu ve ekşisi en doğru olan tabak.",
     "rank": "1."
    },
    {
     "dish": "Zeytinyağlı Kuru İncir Dolması",
     "name": "Bahar Kaya",
     "note": "Limonu en çok gelen tabak.",
     "rank": "2."
    },
    {
     "dish": "Zeytinyağlı Kuru İncir Dolması",
     "name": "Elif Nilay Özgen",
     "note": "Baharatı en güzel gelen, ama ekşisi ve dereotu eksik.",
     "rank": "3."
    },
    {
     "dish": "Zeytinyağlı Kuru İncir Dolması",
     "name": "Enes Vardar",
     "note": "Soğanı fazla, baharatı az.",
     "rank": "—"
    },
    {
     "dish": "Zeytinyağlı Kuru İncir Dolması",
     "name": "Burçin Oğuz",
     "note": "Limonu az, tatlıyı bastıramadı.",
     "rank": "—"
    },
    {
     "dish": "Zeytinyağlı Kuru İncir Dolması",
     "name": "Eyüp Can Güneş",
     "note": "Limonu az, içi az doldurulmuş.",
     "rank": "—"
    },
    {
     "dish": "Zeytinyağlı Kuru İncir Dolması",
     "name": "Şükran Boyraz",
     "note": "İçini az doldurmuş.",
     "rank": "—"
    }
   ],
   "duration": "35 dk (webde 45 dk yazıyor; transkript 35 dk diyor)",
   "name": "Bireysel dokunulmazlık — Kırmızı takım: Zeytinyağlı Kuru İncir Dolması",
   "winner": "Nurten Ocak Tamer — 1. (kariyerinde ilk bireysel dokunulmazlığı)"
  },
  "notes": [
   "Hafta skoru 1-1 oldu (3 Kasım'ı Kırmızı kazanmıştı).",
   "Bölüm başı: 3 Kasım'da Şadi–Ayşe tartışmasında Mehmet Şef ikisini de stüdyodan çıkarmıştı; Ayşe potaya gittiğini bölümde öğrenemedi."
  ],
  "pot": [
   "Tolgahan Özden",
   "Ayşe Nur İnal",
   "Bahar Kaya",
   "Eyüp Can Güneş"
  ],
  "source": "transkript",
  "summary": "Somer Şef'in imza tabağı uskumru dolması, 50 dakika, düello formatı. Yanında nar ekşili ince kıyım salata. Kaplama: un, yumurta, mısır unu. İç harç: soğan, kuş üzümü, dolmalık fıstık, tarçın, yenibahar, maydanoz + balığın kendi eti.",
  "teams": {
   "blue": [
    "Armağan",
    "Muhammed",
    "Tolga",
    "Kübra",
    "Şadi",
    "Tolgahan",
    "Ayşe"
   ],
   "red": [
    "Şükran",
    "Bahar",
    "Burçin",
    "Nurten",
    "Eyüp Can",
    "Nilay",
    "Enes"
   ]
  },
  "title": "2. Takım Oyunu — Uskumru Dolması Düellosu",
  "week": "13. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [
   "Tolgahan Özden — 1. aday (Kübra'nın seçimi)",
   "Ayşe Nur İnal — 2. aday (oylama: Ayşe 5, Muhammed 4, Tolga 3, Şadi 2)"
  ],
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Şükran Boyraz"
  },
  "date": "3 Kasım 2026",
  "games": [
   {
    "dishes": [
     {
      "blue": "Tolga Çakuş",
      "dish": "Bavyera usulü patates salatası",
      "note": "Eyüp Can'ın sosu yok, yavan; Tolga'nın ilikli kemik suyu + Dijon hardal sosu başarılı.",
      "red": "Eyüp Can",
      "score": "1-0",
      "winner": "Tolga (Mavi)"
     },
     {
      "blue": "Armağan (kaptan)",
      "dish": "Sütlü patates çorbası",
      "note": "Armağan'ın çorbası tatsız / süt tadı gelmiyor.",
      "red": "Enes",
      "score": "1-1",
      "winner": "Enes (Kırmızı)"
     },
     {
      "blue": "Muhammed",
      "dish": "Patatesli hıngal",
      "note": "Nurten'in hıngalları farklı boy/kalınlıkta; Muhammed'in işçiliği düzgün.",
      "red": "Nurten",
      "score": "2-1",
      "winner": "Muhammed (Mavi)"
     },
     {
      "blue": "Tolgahan",
      "dish": "Tavuklu sandal patates",
      "note": "Tolgahan'ın patatesi kalın, lezzet nüfuz etmemiş; Burçin'in tavuk sote + salçalı su + kaşar başarılı.",
      "red": "Burçin",
      "score": "2-2",
      "winner": "Burçin (Kırmızı)"
     },
     {
      "blue": "Kübra",
      "dish": "Erzurum patatesli lahana sarması (patates dolması)",
      "note": "Kübra'nın sarmaları farklı boyda; Nilay'ınki eşit boyda, yanıklığı avantaj.",
      "red": "Nilay",
      "score": "2-3",
      "winner": "Nilay (Kırmızı)"
     },
     {
      "blue": "Şadi",
      "dish": "Gatto di Patate (Napoli patates pastası/keki)",
      "note": "Bahar'ın içinde ek malzeme fazla, patates baskın değil; Şadi'ninki kek gibi, yüksek.",
      "red": "Bahar",
      "score": "3-3",
      "winner": "Şadi (Mavi)"
     },
     {
      "blue": "Ayşe",
      "dish": "Zwetschgenknödel (erikli Alman tatlısı)",
      "note": "Ayşe'nin patates hamuru çiğ; Kırmızı'nın eriği ve hamuru güzel, panko karamelizasyonu eksik — yoksa 'gecenin yemeği' olurdu.",
      "red": "Şükran (+ Bahar, Enes, Eyüp Can yardımı)",
      "score": "3-4",
      "winner": "Şükran (Kırmızı)"
     }
    ],
    "duration": "45 dk",
    "name": "Takım oyunu — Patatesli Yemekler",
    "score": "Kırmızı 4 – 3 Mavi",
    "winner": "Kırmızı Takım 4-3"
   }
  ],
  "id": "2026-11-03",
  "immunity": {
   "dishes": [
    {
     "dish": "Karidesli dumpling — tahin sos (mirin, sirke, limon, lime), acı yağ, pekmezli turp turşusu",
     "name": "Kübra Satılmış",
     "note": "Dengeli, karides ve iç dolgu güzel. Şefler: son 4 haftada en fazla çıkış yapan kişi Kübra.",
     "rank": "1."
    },
    {
     "dish": "Kakao–kahve–pekmez mantolamalı kuzu + pekmezli–tahinli mantar dolma ve kıtır",
     "name": "Muhammed Yahya Haliloğlu",
     "note": "İlk 3'ten çıkarım — 1. Kübra, 3. Ayşe olduğuna göre kalan Muhammed.",
     "rank": "2. (çıkarım)"
    },
    {
     "dish": "Tadım menüsü çorbası — tahinli semolina hamur ravioli, pekmez–tereyağında karides, kestane–tahin–pekmez–patlıcan püresi, miso–tahinli sebze stok",
     "name": "Ayşe Nur İnal",
     "note": "Tahin hiç gelmiyor, pekmez tatlılığı geliyor; ravioli güzel, karides doğru pişmiş.",
     "rank": "3."
    },
    {
     "dish": "Katmer + pekmezli çikolatalı fondü, cevizli pekmezli yalancı kaymak (irmikli süt)",
     "name": "Tolga Çakuş",
     "note": "",
     "rank": "—"
    },
    {
     "dish": "Tahin bazlı krep — ceviz, hurma, pekmez iç; pekmez kreması; beyaz çikolata–tahin ve bitter çikolata–pekmez soslar; esmer şeker krokan",
     "name": "Şadi Altınay",
     "note": "",
     "rank": "—"
    },
    {
     "dish": "Tahin–pekmez sablé, pekmez–kahve ile ıslatılmış pandispanya, mascarpone kreması (mavi haşhaş, ceviz, tarçın), Saganaki peyniri çıtır, pekmez dondurması",
     "name": "Armağan Kırant",
     "note": "Pandispanya biraz daha ıslatılabilirdi.",
     "rank": "—"
    },
    {
     "dish": "Levrek, tahin vinegretli yedi kule marul (döküm tava), tahinli patates püresi, krema–tahin sos, pastırma tozu (surf and turf)",
     "name": "Tolgahan Özden",
     "note": "Pastırma tozu biraz fazla, burukluk veriyor.",
     "rank": "—"
    }
   ],
   "duration": "45 dk",
   "name": "Bireysel dokunulmazlık — Mavi takım: Tahin ve Pekmezle Yaratıcı Tabak",
   "winner": "Kübra Satılmış — 1. ('tahinin en iyi geldiği tabak')"
  },
  "notes": [
   "Oylamada Şadi–Ayşe tartışması; Şadi oy pusulasını Ayşe'nin önünde masaya vurdu; Mehmet Şef ikisini de stüdyodan çıkardı."
  ],
  "source": "transkript",
  "summary": "Patatesli yemekler, 45 dakika, 7 yemek. Bölüm başında önceki haftanın uskumru tartışması konuşuldu. Şefler duyurdu: gelecek haftadan itibaren yeni sistem — potaya toplam 4 kişi, iki ayaklı puanlama.",
  "teams": {
   "blue": [
    "Armağan",
    "Muhammed",
    "Tolga",
    "Kübra",
    "Şadi",
    "Tolgahan",
    "Ayşe"
   ],
   "red": [
    "Şükran",
    "Bahar",
    "Burçin",
    "Nurten",
    "Eyüp Can",
    "Nilay",
    "Enes"
   ]
  },
  "title": "1. Takım Oyunu — Patatesli Yemekler",
  "week": "13. Hafta",
  "weekday": "Salı"
 },
 {
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Şükran Boyraz"
  },
  "date": "2 Kasım 2026",
  "games": [
   {
    "detail": "Serbest pide türü. Her yarışmacı iki pide yaptı: biri bitmiş, biri fırına girmeye hazır; şefler ilkini tattı, en iyi ikiyi (Nurten ve Armağan) tekrar tattı.",
    "dishes": [
     {
      "dish": "Kıymalı kaşarlı pide (Musa Dağdeviren'in Türk mutfağı kitabından hamur tarifi; kıyma sulu, ince, çıtır kenarlar, kenarlarda kaşar)",
      "name": "Armağan Kırant",
      "note": "Kazanan — Mavi kaptan (2. kaptanlığı; ilki profiterol, 6. hafta).",
      "rank": "1."
     },
     {
      "dish": "Bursa cantığı (kıyma, domates, biber, soğan suyu; hamur kepekle açıldı, buzlu su; dışı çıtır içi yumuşak, sulu; elle bütün yenir; Tatar kökenli)",
      "name": "Enes Vardar",
      "note": "Şefler: 'son dönemin en iyi iki pidesi' (Enes ve Armağan). 2.'lik çıkarım — son ikiye Enes ve Armağan kaldı, Armağan kazandı.",
      "rank": "2. (çıkarım)"
     },
     {
      "dish": "Soslu pide (alt: soğan + domates + bol tereyağı; kavurma — antrikotu kendisi tereyağında haşladı — pastırma, sucuk, kaşar, yumurta sarısı)",
      "name": "Muhammed Yahya Haliloğlu",
      "note": "Biraz kuru olmasına rağmen işçilik, kenarlar ve üç pide de lezzetli.",
      "rank": "3."
     },
     {
      "dish": "Karışık 3 bölümlü pide (kuşbaşılı + kavurmalı kaşarlı + sucuklu yumurtalı)",
      "name": "Tolga Çakuş",
      "note": "Sucuklu-yumurtalı orta bölüm şefleri şaşırttı, üst malzeme fazla, biraz ıslak; hamuru çok iyi.",
      "rank": "4."
     },
     {
      "dish": "Sütlü peynirli ev pidesi (beyaz peynir + kaşar, süt, soğan, kapya biber, maydanoz, kuru nane; saçta yapılan çökelekli börek usulü)",
      "name": "Şükran Boyraz",
      "note": "Hiç protein yok — ilk 6'nın en ilginç pidesi; hamur biraz kalın/az pişmiş.",
      "rank": "5."
     },
     {
      "dish": "Develi cıvıklısı (kıyma, kapya biber, yeşil biber, domates, karabiber, pul biber, tuz)",
      "name": "Nurten Ocak Tamer",
      "note": "Kıyma cıvıklı için çok fazla (az, küçük kuşbaşı ve sulu olmalı); tabanı ince ve çıtır — övüldü.",
      "rank": "6."
     },
     {
      "dish": "Kavurmalı kaşarlı pide (kapya + yeşil biber, pul/karabiber)",
      "name": "Şadi Altınay",
      "note": "Lezzetli ama biraz kuru.",
      "rank": "—"
     },
     {
      "dish": "Kıymalı, kuşbaşılı, soğanlı, biberli, maydanozlu pide",
      "name": "Elif Nilay Özgen",
      "note": "İçi çok iyi, hamur yumuşak; ama bir köşesini kesmiş.",
      "rank": "—"
     },
     {
      "dish": "Kuşbaşılı pide + karamelize soğan (antrikot, kaşar, yumurta sarısı, yeşil/kırmızı biber)",
      "name": "Tolgahan Özden",
      "note": "",
      "rank": "—"
     },
     {
      "dish": "Sade kuşbaşılı pide (domates, biber, hepsi çiğden)",
      "name": "Burçin Oğuz",
      "note": "",
      "rank": "—"
     },
     {
      "dish": "Kıymalı kaşarlı pide (sütlü mayalı hamur; kıyma kuru, altı iyi)",
      "name": "Kübra Satılmış",
      "note": "",
      "rank": "—"
     },
     {
      "dish": "Urfa pidesi (domates ve biber ayrı zırhta, domatesin suyu çektirilmiş, kenarlara bol kaşar, kalın hamur)",
      "name": "Eyüp Can Güneş",
      "note": "Hamur kalın, biraz daha pişebilirdi, fazla beyaz.",
      "rank": "—"
     },
     {
      "dish": "Kıymalı soğanlı pide, altında beyaz peynir + pastırma + yumurta (kendine üçüncü pide de yaptı)",
      "name": "Ayşe Nur İnal",
      "note": "Pidesinde kusur yok, sadece ilk ikiden iyi değil.",
      "rank": "—"
     },
     {
      "dish": "Kıymalı kaşarlı pide (domates, soğan, biber, maydanoz, kaşar hafif çıtır)",
      "name": "Bahar Kaya",
      "note": "Harcı güzel, hamur ince değil.",
      "rank": "—"
     }
    ],
    "duration": "45 dk",
    "name": "Kaptanlık oyunu — pide",
    "winner": "Armağan Kırant — 1. (Mavi kaptan, 2. kaptanlığı)"
   }
  ],
  "id": "2026-11-02",
  "notes": [
   "Takım seçimi: Armağan Şükran'ı Kırmızı kaptan seçti (sürpriz — genelde takım arkadaşı olarak seçerdi). Armağan'ın seçim sırası: 1. Muhammed, 2. Tolga, 3. Kübra, 4. Şadi, 5. Tolgahan, 6. Ayşe. Şükran'ın seçim sırası: 1. Burçin, 2. Nurten, 3. Eyüp Can, 4. Nilay, 5. Enes.",
   "Bahar Kaya: 13 haftadır potaya hiç girmedi — MasterChef rekoru (önceki rekor Onur, 11 hafta).",
   "Instagram takipçi sayıları (bölümde söylendi): Muhammed 114.000, Eyüp Can 50.500, Ayşe 41.000, Enes 35.500, Armağan 28.500, Bahar 26.600, Tolga 25.500, Nurten 18.000, Burçin 14.000, Kübra 14.000, Nilay 13.600, Şadi 13.000, Şükran 6.000, Tolgahan 5.500.",
   "Not: ASR bir yerde bu kaptanlığı '14. hafta' diye geçiriyor; hafta numaralandırmamız değişmedi (13. hafta, 2–8 Kasım)."
  ],
  "source": "transkript",
  "summary": "Pide, 45 dakika — her yarışmacı iki pide yaptı (biri bitmiş, biri fırına hazır). Kazanan Armağan Kırant, Mavi kaptan oldu; Şükran'ı Kırmızı kaptan seçti. Bahar Kaya 13 haftadır potaya hiç girmedi — MasterChef rekoru.",
  "teams": {
   "blue": [
    "Armağan",
    "Muhammed",
    "Tolga",
    "Kübra",
    "Şadi",
    "Tolgahan",
    "Ayşe"
   ],
   "red": [
    "Şükran",
    "Bahar",
    "Burçin",
    "Nurten",
    "Eyüp Can",
    "Nilay",
    "Enes"
   ]
  },
  "title": "Kaptanlık — Pide",
  "week": "13. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Kübra Satılmış",
   "red": "Hasan Alp Karabacak"
  },
  "date": "1 Kasım 2026",
  "eliminated": "Hasan Alp Karabacak",
  "games": [
   {
    "detail": "45 dk, 4 armut çeşidi; 1. Enes, 2. Muhammed üst tura çıktı",
    "name": "Eleme 1. tur — Armut yaratıcılık",
    "winner": "Enes Vardar"
   },
   {
    "detail": "45 dk, Somer Şef yemeği, /10 puanlama; 1. Şükran, 2. Nurten, 3. Armağan, 4. Hasan Alp elendi",
    "name": "Eleme 2. tur — Kalamar Dolması ve Sucuklu Tereyağında Deniz Tarağı",
    "winner": "Şükran Boyraz"
   }
  ],
  "id": "2026-11-01",
  "immunity": null,
  "notes": [
   "Final ikilisi Armağan–Hasan Alp",
   "1. turda ilk 2 dışındaki 4 kişinin sıralaması açıklanmadı"
  ],
  "pot": [
   "Nurten Ocak Tamer",
   "Enes Vardar",
   "Şükran Boyraz",
   "Hasan Alp Karabacak",
   "Armağan Kırant",
   "Muhammed Yahya Haliloğlu"
  ],
  "source": "transkript",
  "summary": "Eleme gecesi: 1. tur armut yaratıcılıkta Enes 1., Muhammed 2. olup kurtuldu. 2. turda Somer Şef'in kalamar dolması + sucuklu tereyağında deniz tarağı yemeğinde Şükran 1., Nurten 2., Armağan 3. oldu; Hasan Alp Karabacak elendi. Kalan 14 yarışmacı.",
  "teams": {
   "blue": [
    "Kübra Satılmış",
    "Ayşe Nur İnal",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Eyüp Can Güneş",
    "Elif Nilay Özgen",
    "Şadi Altınay",
    "Bahar Kaya"
   ],
   "red": [
    "Hasan Alp Karabacak",
    "Muhammed Yahya Haliloğlu",
    "Şükran Boyraz",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Armağan Kırant",
    "Tolgahan Özden"
   ]
  },
  "title": "Eleme: Hasan Alp elendi",
  "week": "12. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Nurten Ocak Tamer",
   "Enes Vardar",
   "Şükran Boyraz",
   "Hasan Alp Karabacak",
   "Armağan Kırant",
   "Muhammed Yahya Haliloğlu"
  ],
  "captains": {
   "blue": "Kübra Satılmış",
   "red": "Hasan Alp Karabacak"
  },
  "date": "31 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk; Tolgahan, Nilay, Armağan, Tolga, Muhammed, Burçin (gecenin yemeği Harput köftesi), Şadi kazandı",
    "name": "Takım oyunu — 7 bölge 7 yemek",
    "winner": "Mavi 4-3"
   },
   {
    "detail": "45 dk, Kırmızı'nın 7'si oynadı; kutu: kuzu pirzola, barbun, frenk üzümü, beyaz susam, beluga mercimek, kabuksuz badem, kapari meyvesi, mascarpone, ponzu, kırmızı kinoa, nar, kültür mantarı, biber",
    "name": "Kurtarma oyunu — Sıfır atık",
    "winner": "Tolgahan Özden"
   }
  ],
  "id": "2026-10-31",
  "immunity": {
   "detail": "Kazanan kurtuldu; diğer 6'sı oylamasız potaya gitti; haftanın 3. dokunulmazlığı",
   "name": "Sıfır atık kurtarma oyunu",
   "winner": "Tolgahan Özden"
  },
  "notes": [
   "Çerçeve düzeltmesi: tek aday değil, 6 kişi aynı anda otomatik potaya gitti",
   "Bahar'ın yanık olayı: Nilay düdüklüdeki sıcak suyu döktü"
  ],
  "pot": [
   "Nurten Ocak Tamer",
   "Enes Vardar",
   "Şükran Boyraz",
   "Hasan Alp Karabacak",
   "Armağan Kırant",
   "Muhammed Yahya Haliloğlu"
  ],
  "source": "transkript",
  "summary": "7 bölge 7 yemek takım oyununu Mavi 4-3 kazandı (haftayı 4-0 aldı). Kırmızı'nın 7'sinin oynadığı sıfır atık kurtarma oyununu Tolgahan kazandı; kazanamayan 6 kişi (Nurten, Enes, Şükran, Hasan Alp, Armağan, Muhammed) oylamasız potaya gitti. Bahar takım oyununda kolunu sıcak suyla yaktı.",
  "teams": {
   "blue": [
    "Kübra Satılmış",
    "Ayşe Nur İnal",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Eyüp Can Güneş",
    "Elif Nilay Özgen",
    "Şadi Altınay",
    "Bahar Kaya"
   ],
   "red": [
    "Hasan Alp Karabacak",
    "Muhammed Yahya Haliloğlu",
    "Şükran Boyraz",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Armağan Kırant",
    "Tolgahan Özden"
   ]
  },
  "title": "4. takım oyunu: 7 bölge 7 yemek — Mavi 4-3; sıfır atık kurtarma",
  "week": "12. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Kübra Satılmış",
   "red": "Hasan Alp Karabacak"
  },
  "date": "30 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk, misafir şef Joe Barza; 8 yemek: zahterli manuş, humus, mütebbel, tabule, muhammara, batata harra, balıklı tajin, tavuk ciğeri",
    "name": "Takım oyunu — Lübnan mutfağı",
    "winner": "Mavi 5-3"
   },
   {
    "detail": "30 dk, 15 oyuncu, market 3 dk; 1. Ayşe, 2. Şadi, 3. Bahar",
    "name": "Bireysel ödül oyunu — Burgu peyniri",
    "winner": "Ayşe Nur İnal"
   }
  ],
  "id": "2026-10-30",
  "immunity": null,
  "notes": [
   "Menü 8 yemek, web kaydındaki 9 düzeltildi",
   "Balıklı tajin aşçıları [bulunamadı], kazanan Kırmızı orta güven",
   "100.000 TL tutar yalnızca web kaydından; transkriptte geçmiyor"
  ],
  "pot": [],
  "source": "transkript",
  "summary": "Lübnan mutfağı takım oyununu (misafir şef Joe Barza) Mavi 5-3 kazandı; menü 8 yemekti (web kaydı 9 diyordu). Burgu peyniri bireysel ödül oyununu Ayşe Nur İnal kazandı (100.000 TL — tutar web kaydından). Aile video mesajları bölüm açılışında gösterildi.",
  "teams": {
   "blue": [
    "Kübra Satılmış",
    "Ayşe Nur İnal",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Eyüp Can Güneş",
    "Elif Nilay Özgen",
    "Şadi Altınay",
    "Bahar Kaya"
   ],
   "red": [
    "Hasan Alp Karabacak",
    "Muhammed Yahya Haliloğlu",
    "Şükran Boyraz",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Armağan Kırant",
    "Tolgahan Özden"
   ]
  },
  "title": "Ödül oyunu: Lübnan mutfağı — Mavi 5-3; burgu peyniri ödülünü Ayşe kazandı",
  "week": "12. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [
   "Armağan Kırant",
   "Muhammed Yahya Haliloğlu"
  ],
  "captains": {
   "blue": "Kübra Satılmış",
   "red": "Hasan Alp Karabacak"
  },
  "date": "29 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "7 çeşit gala menüsü, süre [bulunamadı]; Burçin, Enes, Şükran, Bahar, Şadi+Eyüp Can, Muhammed+Armağan, Ayşe kazandı",
    "name": "Takım oyunu — Cumhuriyet galası",
    "winner": "Mavi 4-3"
   },
   {
    "detail": "45 dk; Tolgahan 1., Muhammed 2., Enes 3., Armağan 4.; Enes balkondan gönüllü katıldı",
    "name": "Kurtarma oyunu — Yeşil mercimek",
    "winner": "Tolgahan Özden"
   }
  ],
  "id": "2026-10-29",
  "immunity": {
   "detail": "Dokunulmazlık değil; kazanan kurtuldu, Muhammed ve Armağan otomatik potaya gitti",
   "name": "Yeşil mercimek kurtarma oyunu",
   "winner": "Tolgahan Özden"
  },
  "notes": [
   "27 Ekim 2. adayı Enes olarak kesinleşti (potada 4 + oynayan 3 = 7)",
   "Takım oyunu süre sınırı [bulunamadı]",
   "30 Ekim'de yalnızca ödül oyunu var (bölümde duyuruldu)"
  ],
  "pot": [
   "Nurten Ocak Tamer",
   "Enes Vardar",
   "Şükran Boyraz",
   "Hasan Alp Karabacak",
   "Armağan Kırant",
   "Muhammed Yahya Haliloğlu"
  ],
  "source": "transkript",
  "summary": "Cumhuriyet Bayramı galasında (103. yıl) 7 çeşit gala menüsünü Mavi 4-3 kazandı. Yeşil mercimek kurtarma oyununu Tolgahan kazandı; Muhammed ve Armağan otomatik potaya gitti. Enes'in zaten potada olduğu kesinleşti — 27 Ekim'in bilinmeyen 2. adayı Enes'ti. Pota 6 kişi.",
  "teams": {
   "blue": [
    "Kübra Satılmış",
    "Ayşe Nur İnal",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Eyüp Can Güneş",
    "Elif Nilay Özgen",
    "Şadi Altınay",
    "Bahar Kaya"
   ],
   "red": [
    "Hasan Alp Karabacak",
    "Muhammed Yahya Haliloğlu",
    "Şükran Boyraz",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Armağan Kırant",
    "Tolgahan Özden"
   ]
  },
  "title": "3. takım oyunu: Cumhuriyet galası — Mavi 4-3; yeşil mercimek kurtarma",
  "week": "12. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [
   "Şükran Boyraz",
   "Hasan Alp Karabacak"
  ],
  "captains": {
   "blue": "Kübra Satılmış",
   "red": "Hasan Alp Karabacak"
  },
  "date": "28 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk, 7 yemek (düğün çorbası, kabak borani, bardak altı, içli köfte, Kilis tava, şiş köfte, profiterol); çorba Mavi, borani Kırmızı, bardak altı Mavi, içli köfte bölündü, Kilis tava Kırmızı, şiş köfte Mavi, profiterol Kırmızı",
    "name": "Takım oyunu — Klasik yemekler",
    "winner": "Mavi"
   },
   {
    "detail": "45 dk, yalnızca Kırmızı; 1. Tolgahan, 2. Armağan, 3. Muhammed; Nurten'in yemeği [bulunamadı]",
    "name": "Bireysel dokunulmazlık — Tavuk baget",
    "winner": "Tolgahan Özden"
   }
  ],
  "id": "2026-10-28",
  "immunity": {
   "detail": "1. Tolgahan (baklava hamurlu baget + sıcak salata), 2. Armağan, 3. Muhammed; Tolgahan'ın seçimi Şükran",
   "name": "Tavuk bagetle yaratıcı yemek",
   "winner": "Tolgahan Özden"
  },
  "notes": [
   "Konsey: Hasan Alp 5, Muhammed 4, Armağan 3",
   "İçli köfte jüri bölünmesi (1. jüri Mavi, 2. jüri Kırmızı); puan sistemi tam çözülemedi",
   "Mavi 12. haftayı kazandı; Kübra elenme riski olmadan 13. haftaya geçti",
   "Düğün çorbası, kabak borani (Kırmızı tarafı) ve içli köfte aşçıları [bulunamadı]"
  ],
  "pot": [
   "Nurten Ocak Tamer",
   "Enes Vardar",
   "Şükran Boyraz",
   "Hasan Alp Karabacak"
  ],
  "source": "transkript",
  "summary": "4 misafir jürinin (2025 yarışmacıları Mert, Murat Can, Sezer, Barış) iki oturumda tattığı 7 klasik yemeği Mavi kazandı (1. jüri 4-3; puan yarışı bardak altıda Mavi lehine bitti). Tavuk baget dokunulmazlığını Tolgahan kazandı; seçimi Şükran (3. aday). Konseyde Hasan Alp en çok oyu aldı (4. aday). Pota: Nurten, Enes, Şükran, Hasan Alp. Mavi 12. haftayı kazandı.",
  "teams": {
   "blue": [
    "Kübra Satılmış",
    "Ayşe Nur İnal",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Eyüp Can Güneş",
    "Elif Nilay Özgen",
    "Şadi Altınay",
    "Bahar Kaya"
   ],
   "red": [
    "Hasan Alp Karabacak",
    "Muhammed Yahya Haliloğlu",
    "Şükran Boyraz",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Armağan Kırant",
    "Tolgahan Özden"
   ]
  },
  "title": "2. takım oyunu: Klasik yemekler — Mavi kazandı (4 misafir jüri)",
  "week": "12. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [
   "Nurten Ocak Tamer — 1. aday (Muhammed'in seçimi)",
   "2. aday bilinmiyor — transkript bölüm sonuna (2:23:08) kadar 2. adayı açıklamıyor; web 'Enes' diyor, doğrulanmadı"
  ],
  "date": "27 Ekim 2026",
  "games": [
   {
    "dishes": [
     {
      "blue": "Elif Nilay Özgen, Tolga Çakuş",
      "dish": "Ajvar",
      "red": "Armağan Kırant (ikinci Kırmızı aşçı adlandırılmıyor)",
      "score": "Mavi 0-1",
      "winner": "Kırmızı Takım"
     },
     {
      "blue": "Bahar Kaya",
      "dish": "Köz patlıcan çorbası",
      "red": "Armağan Kırant",
      "score": "Mavi 1-1",
      "winner": "Mavi Takım"
     },
     {
      "blue": "Bahar Kaya",
      "dish": "Nasu Dengaku",
      "red": "Tolgahan Özden",
      "score": "Mavi 1-2",
      "winner": "Kırmızı Takım"
     },
     {
      "blue": "Tolga Çakuş",
      "dish": "Patlıcanlı Bozcaada böreği",
      "red": "Nurten Ocak Tamer",
      "score": "Mavi 2-2",
      "winner": "Mavi Takım"
     },
     {
      "blue": "Burçin Oğuz",
      "dish": "Şeyh Mualla",
      "red": "Şükran Boyraz",
      "score": "Mavi 3-2",
      "winner": "Mavi Takım"
     },
     {
      "blue": "Eyüp Can Güneş",
      "dish": "Malatya Danilo kebabı",
      "red": "Muhammed Yahya Haliloğlu",
      "score": "Mavi 3-3",
      "winner": "Kırmızı Takım"
     },
     {
      "blue": "Şadi Altınay",
      "dish": "Hünkar Beğendi",
      "red": "Hasan Alp Karabacak",
      "score": "Mavi 4-3",
      "winner": "Mavi Takım"
     },
     {
      "blue": "Kübra Satılmış",
      "dish": "Patlıcanlı pilav",
      "note": "Mavi pilavda oyunu garantiledi.",
      "red": "Şükran Boyraz",
      "score": "Mavi 5-3",
      "winner": "Mavi Takım"
     },
     {
      "blue": "Ayşe Nur İnal",
      "dish": "Patlıcan tatlısı",
      "red": "Enes Vardar",
      "score": "Mavi 6-3",
      "winner": "Mavi Takım"
     }
    ],
    "duration": "45 dk",
    "name": "Takım oyunu — patlıcan yemekleri, 9 düello",
    "score": "Mavi 6 – 3 Kırmızı",
    "winner": "Mavi Takım 6-3"
   }
  ],
  "id": "2026-10-27",
  "immunity": {
   "duration": "40 dk",
   "name": "Bireysel dokunulmazlık — lavaş kebabı",
   "winner": "Muhammed Yahya Haliloğlu (final Nurten–Muhammed)"
  },
  "source": "transkript",
  "summary": "Takım: patlıcan yemekleri, 9 düello, 45 dk — Mavi kazandı 6-3 (webdeki 'oy birliği' iddiası yanlış; transkript düello düello 6-3 veriyor). Bireysel: lavaş kebabı, 40 dk; kazanan Muhammed (final Nurten–Muhammed). 1. aday Nurten (Muhammed'in seçimi); 2. aday bölüm sonuna kadar açıklanmadı — transkript 2:23:08'de, konsey oylaması bitmeden sona eriyor.",
  "title": "1. Takım Oyunu — Patlıcan Yemekleri",
  "week": "12. Hafta",
  "weekday": "Salı"
 },
 {
  "captains": {
   "blue": "Kübra Satılmış",
   "red": "Hasan Alp Karabacak"
  },
  "date": "26 Ekim 2026",
  "games": [
   {
    "detail": "Herkes 2 adet testi kebabı yaptı; kazanan 1:42:17'de açıklandı. Hasan Alp Karabacak Kırmızı kaptan seçildi.",
    "dishes": [
     {
      "dish": "Testi kebabı",
      "name": "Kübra Satılmış",
      "note": "En başarılı tabak; Mavi kaptan oldu.",
      "rank": "1."
     },
     {
      "dish": "Testi kebabı",
      "name": "Nurten Ocak Tamer",
      "note": "En başarılı 3. tabak.",
      "rank": "3."
     },
     {
      "dish": "Testi kebabı",
      "name": "Şadi Altınay",
      "note": "En başarılı 4. tabak.",
      "rank": "4."
     },
     {
      "dish": "Testi kebabı",
      "name": "Şükran Boyraz",
      "note": "En başarılı 5. tabak.",
      "rank": "5."
     },
     {
      "dish": "Testi kebabı",
      "name": "Armağan Kırant",
      "rank": "—"
     },
     {
      "dish": "Testi kebabı",
      "name": "Muhammed Yahya Haliloğlu",
      "rank": "—"
     },
     {
      "dish": "Testi kebabı",
      "name": "Tolga Çakuş",
      "rank": "—"
     },
     {
      "dish": "Testi kebabı",
      "name": "Tolgahan Özden",
      "rank": "—"
     },
     {
      "dish": "Testi kebabı",
      "name": "Ayşe Nur İnal",
      "rank": "—"
     },
     {
      "dish": "Testi kebabı",
      "name": "Bahar Kaya",
      "rank": "—"
     },
     {
      "dish": "Testi kebabı",
      "name": "Burçin Oğuz",
      "rank": "—"
     },
     {
      "dish": "Testi kebabı",
      "name": "Eyüp Can Güneş",
      "rank": "—"
     },
     {
      "dish": "Testi kebabı",
      "name": "Elif Nilay Özgen",
      "rank": "—"
     },
     {
      "dish": "Testi kebabı",
      "name": "Enes Vardar",
      "rank": "—"
     },
     {
      "dish": "Testi kebabı",
      "name": "Hasan Alp Karabacak",
      "note": "Kırmızı kaptan seçildi.",
      "rank": "—"
     }
    ],
    "duration": "1 saat",
    "name": "Kaptanlık oyunu — testi kebabı",
    "winner": "Kübra Satılmış (Mavi kaptan)"
   }
  ],
  "id": "2026-10-26",
  "notes": [
   "Takım listesi transkriptten doğrulandı; elele.com.tr'nin Kübra'yı atlayıp Bahar'ı Mavi'de gösteren listesi hatalı sayıldı."
  ],
  "source": "transkript",
  "summary": "Kübra testi kebabı (1 saat) ile Mavi kaptan oldu; Hasan Alp'i Kırmızı kaptan seçti. En başarılı 5 tabak: 1. Kübra, 3. Nurten, 4. Şadi, 5. Şükran (2. açıklanmadı).",
  "teams": {
   "blue": [
    "Kübra",
    "Ayşe",
    "Tolga",
    "Burçin",
    "Eyüp Can",
    "Nilay",
    "Şadi",
    "Bahar"
   ],
   "red": [
    "Hasan Alp",
    "Muhammed",
    "Şükran",
    "Nurten",
    "Enes",
    "Armağan",
    "Tolgahan"
   ]
  },
  "title": "Kaptanlık — Testi Kebabı",
  "week": "12. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "date": "25 Ekim 2026",
  "eliminated": "Emre İrkilmez",
  "games": [
   {
    "detail": "Kurtuluş sırası: 1. Burçin, 2. Nilay, 3. Tolgahan, 4. Enes.",
    "name": "Eleme — 1. etap: siyah sarımsaklı özgün tabaklar",
    "winner": "Burçin Oğuz, Elif Nilay Özgen, Tolgahan Özden, Enes Vardar kurtuldu"
   },
   {
    "detail": "Kurtuluş sırası: 1. Hasan Alp, 2. Eyüp Can, 3. Ayşe; son iki Emre–Ayşe.",
    "name": "Eleme — 2. etap: Crespelle (Danilo Şef imza tabağı)",
    "winner": "Hasan Alp Karabacak, Eyüp Can Güneş, Ayşe Nur İnal kurtuldu"
   }
  ],
  "id": "2026-10-25",
  "pot": [
   "Enes Vardar",
   "Emre İrkilmez",
   "Ayşe Nur İnal",
   "Eyüp Can Güneş",
   "Elif Nilay Özgen",
   "Burçin Oğuz",
   "Tolgahan Özden",
   "Hasan Alp Karabacak"
  ],
  "source": "transkript",
  "summary": "Elenen: Emre İrkilmez (son ikiye Ayşe ile kaldı). Tur 1 (siyah sarımsak): kurtuluş sırası 1. Burçin, 2. Nilay, 3. Tolgahan, 4. Enes. Tur 2 (Crespelle): 1. Hasan Alp, 2. Eyüp Can, 3. Ayşe; Emre elendi.",
  "title": "Eleme — Emre Elendi",
  "week": "11. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Tolgahan Özden — 7. aday (Nilay'ın seçimi)",
   "Hasan Alp Karabacak — 8. aday (oylama 5-5; kaptan Enes Hasan Alp'i seçti)"
  ],
  "date": "24 Ekim 2026",
  "games": [
   {
    "dishes": [
     {
      "blue": "Eyüp Can Güneş",
      "dish": "Ekşili kuru dolma",
      "note": "Eyüp Can 6 dakika geç başladı.",
      "red": "Nurten Ocak Tamer",
      "score": "Mavi 0-1",
      "winner": "Kırmızı Takım"
     },
     {
      "blue": "Bahar Kaya",
      "dish": "Canh Chua",
      "red": "Hasan Alp Karabacak",
      "score": "Mavi 1-1",
      "winner": "Mavi Takım"
     },
     {
      "blue": "Ayşe Nur İnal",
      "dish": "Aloo Tikki",
      "note": "Kırmızı aşçı ASR'da 'çattınila' diye geçiyor; 'Bravo Nilay' anonsundan Nilay olduğu anlaşıldı.",
      "red": "Elif Nilay Özgen",
      "score": "Mavi 1-2",
      "winner": "Kırmızı Takım"
     },
     {
      "blue": "Muhammed Yahya Haliloğlu",
      "dish": "Palamut ekşilisi",
      "note": "Enes kaptan yaptı.",
      "red": "Enes Vardar",
      "score": "Mavi 2-2",
      "winner": "Mavi Takım"
     },
     {
      "blue": "Tolga Çakuş",
      "dish": "Sweet and Sour Chicken",
      "red": "Tolgahan Özden",
      "score": "Mavi 2-3",
      "winner": "Kırmızı Takım"
     },
     {
      "blue": "Şükran Boyraz",
      "dish": "Ekşili ayak sulusu",
      "red": "Burçin Oğuz",
      "score": "Mavi 3-3",
      "winner": "Mavi Takım"
     },
     {
      "blue": "Şadi Altınay, Bahar Kaya, Eyüp Can Güneş (birlikte)",
      "dish": "Ghormeh Sabzi",
      "note": "Mavi'de Şadi, Bahar ve Eyüp Can birlikte yaptı.",
      "red": "Armağan Kırant (diğer Kırmızı aşçı/ları adlandırılmıyor)",
      "score": "Mavi 4-3",
      "winner": "Mavi Takım"
     },
     {
      "blue": "Kübra Satılmış",
      "dish": "İhsangazi Ekşili Pilavı",
      "note": "Kübra'nın tabağı 'çok lezzetli, ekşiliği ve kıvamı yerinde'; Armağan'ınki 'kısır olmuş, pilav deme şansımız yok'. Bu puanla Mavi oyunu garantiledi.",
      "red": "Armağan Kırant",
      "score": "Mavi 5-3",
      "winner": "Mavi Takım"
     },
     {
      "blue": "Şadi Altınay",
      "dish": "Lemon Delicious Pudding",
      "note": "Oyun Mavi'nin olmasına rağmen tatlı düellosu oynandı; son puan Kırmızı'nın.",
      "red": "Emre İrkilmez",
      "score": "Mavi 5-4",
      "winner": "Kırmızı Takım"
     }
    ],
    "duration": "45 dk",
    "name": "Takım oyunu — ekşili yemekler, 9 düello",
    "score": "Mavi 5 – 4 Kırmızı",
    "winner": "Mavi Takım 5-4"
   }
  ],
  "id": "2026-10-24",
  "immunity": {
   "dishes": [
    {
     "dish": "Dumpling",
     "name": "Elif Nilay Özgen",
     "note": "Kazanan; Tolgahan'ı 7. aday olarak potaya gönderdi.",
     "rank": "1."
    },
    {
     "dish": "Kutu oyunu yaratıcı tabak",
     "name": "Nurten Ocak Tamer",
     "note": "Final Nilay–Nurten.",
     "rank": "2."
    },
    {
     "dish": "Hindi bonfile sarma",
     "name": "Emre İrkilmez",
     "note": "En başarılı 3. tabak.",
     "rank": "3."
    },
    {
     "dish": "Kutu oyunu yaratıcı tabak",
     "name": "Enes Vardar",
     "note": "4.'lük ASR'dan çıkarım — kesin değil.",
     "rank": "4. (orta güven)"
    },
    {
     "dish": "Kutu oyunu yaratıcı tabak",
     "name": "Hasan Alp Karabacak",
     "note": "Konseyde 8. aday oldu (oylama 5-5; kaptan Enes seçti).",
     "rank": "—"
    },
    {
     "dish": "Kutu oyunu yaratıcı tabak",
     "name": "Tolgahan Özden",
     "note": "Nilay'ın seçimiyle 7. aday oldu.",
     "rank": "—"
    },
    {
     "dish": "Kutu oyunu yaratıcı tabak",
     "name": "Burçin Oğuz",
     "rank": "—"
    },
    {
     "dish": "Kutu oyunu yaratıcı tabak",
     "name": "Armağan Kırant",
     "note": "Konseyde Hasan Alp ile 5-5 berabere kaldı.",
     "rank": "—"
    }
   ],
   "name": "Bireysel dokunulmazlık — kutu oyunu (sıfır atık konsepti, gizli kutu)",
   "winner": "Elif Nilay Özgen (final Nurten–Nilay)"
  },
  "pot": [
   "Enes Vardar",
   "Emre İrkilmez",
   "Ayşe Nur İnal",
   "Eyüp Can Güneş",
   "Elif Nilay Özgen",
   "Burçin Oğuz",
   "Tolgahan Özden",
   "Hasan Alp Karabacak"
  ],
  "source": "transkript",
  "summary": "Takım: ekşili yemekler, 9 düello, 45 dk — Mavi kazandı 5-4 (hafta skoru Mavi 3-1). Bireysel: sıfır atık konsepti, gizli kutu; kazanan Nilay (final Nilay–Nurten). Konseyde Hasan Alp 8. aday oldu (oylama 5-5, kaptan Enes seçti). (23 Ekim'de bölüm yayınlanmadı.)",
  "title": "4. (Son) Takım Oyunu — Ekşili Yemekler",
  "week": "11. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [
   "Elif Nilay Özgen",
   "Burçin Oğuz"
  ],
  "captains": {
   "blue": "Şadi Altınay",
   "red": "Enes Vardar"
  },
  "date": "22 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "8 düello, 1 saat; 4-4 beraberlik",
    "name": "Su böreği (takım oyunu)",
    "winner": "Beraberlik"
   },
   {
    "detail": "15 dk, 6 adet; Tolga (Mavi) Enes'i (Kırmızı kaptan) yendi",
    "name": "Kalem böreği (beraberlik bozma)",
    "winner": "Tolga Çakuş"
   },
   {
    "detail": "25 dk; 1. Enes, 2. Armağan, 3. Burçin",
    "name": "Çikolatalı sufle (bireysel)",
    "winner": "Enes Vardar"
   }
  ],
  "id": "2026-10-22",
  "immunity": {
   "detail": "25 dk; 1. oldu (zaten 1. adaydı, potada kalıyor)",
   "name": "Çikolatalı sufle",
   "winner": "Enes Vardar"
  },
  "notes": [
   "Konsey Burçin–Tolgahan 5-5 berabere kaldı; kaptan Enes Burçin'i seçti.",
   "Enes'in oyları: Nurten + Burçin; diğer oy dağılımı net değil (orta güven)."
  ],
  "pot": [
   "Enes Vardar",
   "Emre İrkilmez",
   "Ayşe Nur İnal",
   "Eyüp Can Güneş",
   "Elif Nilay Özgen",
   "Burçin Oğuz"
  ],
  "source": "transkript",
  "summary": "Su böreği düelloları (1 saat, 8 düello) 4-4 bitti; beraberlik bozma kalem böreği (15 dk, 6 adet) — Tolga Enes'i yendi, Mavi 3. oyunu kazandı (hafta 2-1). Bireysel çikolatalı sufle (25 dk): Enes kazandı (2. Armağan, 3. Burçin). Enes Nilay'ı, konsey beraberliği sonrası Burçin'i potaya gönderdi.",
  "teams": {
   "blue": [
    "Şadi Altınay",
    "Bahar Kaya",
    "Muhammed Yahya Haliloğlu",
    "Tolga Çakuş",
    "Eyüp Can Güneş",
    "Kübra Satılmış",
    "Şükran Boyraz",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Enes Vardar",
    "Armağan Kırant",
    "Nurten Ocak Tamer",
    "Burçin Oğuz",
    "Elif Nilay Özgen",
    "Emre İrkilmez",
    "Tolgahan Özden",
    "Hasan Alp Karabacak"
   ]
  },
  "title": "3. takım oyunu — Su böreği (Mavi, beraberlik bozmayla) + sufle (Enes)",
  "week": "11. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [
   "Ayşe Nur İnal",
   "Eyüp Can Güneş"
  ],
  "captains": {
   "blue": "Şadi Altınay",
   "red": "Enes Vardar"
  },
  "date": "21 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk; 7 yemek; konuk oyları ham toplam Mavi 6, Kırmızı 15",
    "name": "Misafir jürisi (takım oyunu)",
    "winner": "Kırmızı takım"
   },
   {
    "detail": "45 dk; shiro/beyaz miso + koyu/fermente miso; 1. Bahar, 2. Ayşe, 3. Tolga, 4. Kübra",
    "name": "Miso yaratıcılık (bireysel)",
    "winner": "Bahar Kaya"
   }
  ],
  "id": "2026-10-21",
  "immunity": {
   "detail": "Levrek, porcini mantar püresi, miso glaze, patates sufle",
   "name": "Miso yaratıcılık",
   "winner": "Bahar Kaya"
  },
  "notes": [
   "Üçüncü konuğun adı transkriptte yakalanamadı.",
   "Sarma sayısında 1 puanlık kaydırma şüphesi var (Mavi 4 sarma servis etti); kazanan değişmiyor, düzeltilmiş skor muhtemelen 14-7 (orta güven).",
   "Konsey: Eyüp Can 5, Muhammed 5, Şükran 3, Kübra 2, Tolgahan 1 (=16)."
  ],
  "pot": [
   "Enes Vardar",
   "Emre İrkilmez",
   "Ayşe Nur İnal",
   "Eyüp Can Güneş"
  ],
  "source": "transkript",
  "summary": "Misafir jürisi oyunu (45 dk): konuklar Demet Akalın, Şafak Sezer ve Naim Süleymanoğlu filmi şarkısının yorumcusu; ham toplam Mavi 6, Kırmızı 15 — Kırmızı kazandı. Bireysel miso yaratıcılık (45 dk): Bahar kazandı (2. Ayşe, 3. Tolga, 4. Kübra). Bahar Ayşe'yi, konsey beraberliği sonrası kaptan Şadi Eyüp Can'ı potaya gönderdi.",
  "teams": {
   "blue": [
    "Şadi Altınay",
    "Bahar Kaya",
    "Muhammed Yahya Haliloğlu",
    "Tolga Çakuş",
    "Eyüp Can Güneş",
    "Kübra Satılmış",
    "Şükran Boyraz",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Enes Vardar",
    "Armağan Kırant",
    "Nurten Ocak Tamer",
    "Burçin Oğuz",
    "Elif Nilay Özgen",
    "Emre İrkilmez",
    "Tolgahan Özden",
    "Hasan Alp Karabacak"
   ]
  },
  "title": "2. takım oyunu — Misafir jürisi (Kırmızı 15-6) + miso (Bahar)",
  "week": "11. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [
   "Enes Vardar",
   "Emre İrkilmez"
  ],
  "captains": {
   "blue": "Şadi Altınay",
   "red": "Enes Vardar"
  },
  "date": "20 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "9 düello, 1 saat; Mavi 6-3; gecenin yemeği Tolga'nın yaprak sarması",
    "name": "Güveçler (takım oyunu)",
    "winner": "Mavi takım"
   },
   {
    "detail": "45 dk; 1. Burçin, 2. Tolgahan, 3. Nurten, 4. Nilay",
    "name": "Leveniye çorbası (bireysel)",
    "winner": "Burçin Oğuz"
   }
  ],
  "id": "2026-10-20",
  "immunity": {
   "detail": "Pirinçli köfte, yumurta+yoğurt terbiye, tereyağlı karabiberli sos; 3. dokunulmazlık",
   "name": "Leveniye çorbası",
   "winner": "Burçin Oğuz"
  },
  "notes": [
   "D8 Chicken Handi kazananı skor aritmetiğinden çıkarıldı (Hasan Alp, orta güven); eleştiri sırası ASR'de belirsiz.",
   "Konsey sayıları eksik açıklandı (Emre 5, Nurten 2, Nilay 2, Armağan 1; toplam beklenen 14'ten az).",
   "Emre'nin '6 oy aldım' iddiası açıklanan 5 oyla çelişiyor."
  ],
  "pot": [
   "Enes Vardar",
   "Emre İrkilmez"
  ],
  "source": "transkript",
  "summary": "Güveçler takım oyunu (1 saat, 9 düello) — Mavi 6-3 kazandı; gecenin yemeği Tolga'nın yaprak sarma güveci. Bireysel Leveniye çorbası (45 dk): Burçin 3. dokunulmazlığını kazandı (2. Tolgahan, 3. Nurten, 4. Nilay). Burçin Enes'i kendi isteğiyle, konsey Emre'yi potaya gönderdi.",
  "teams": {
   "blue": [
    "Şadi Altınay",
    "Bahar Kaya",
    "Muhammed Yahya Haliloğlu",
    "Tolga Çakuş",
    "Eyüp Can Güneş",
    "Kübra Satılmış",
    "Şükran Boyraz",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Enes Vardar",
    "Armağan Kırant",
    "Nurten Ocak Tamer",
    "Burçin Oğuz",
    "Elif Nilay Özgen",
    "Emre İrkilmez",
    "Tolgahan Özden",
    "Hasan Alp Karabacak"
   ]
  },
  "title": "1. takım oyunu — Güveçler (Mavi 6-3) + Leveniye (Burçin)",
  "week": "11. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Şadi Altınay",
   "red": "Enes Vardar"
  },
  "date": "19 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk, 2 adet; Danilo Şef",
    "name": "Tiramisu (kaptanlık)",
    "winner": "Şadi Altınay"
   }
  ],
  "id": "2026-10-19",
  "immunity": null,
  "notes": [
   "Kaptan seçim sırası ASR'de kısmen bozuk; son seçimde Şadi Ayşe'yi aldı, Hasan Alp Kırmızı'ya kaldı (orta güven).",
   "11. hafta potası henüz oluşmadı."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "Tiramisu kaptanlık oyunu (Danilo Şef, 45 dk, 2 adet). Kazanan Şadi Altınay Mavi kaptan oldu; Enes Vardar'ı Kırmızı kaptan seçti. Sıralama: 1. Şadi, 2. Bahar, 3. Kübra, 4. Tolga, 5. Nurten, 6. Burçin, 7. Eyüp Can.",
  "teams": {
   "blue": [
    "Şadi Altınay",
    "Bahar Kaya",
    "Muhammed Yahya Haliloğlu",
    "Tolga Çakuş",
    "Eyüp Can Güneş",
    "Kübra Satılmış",
    "Şükran Boyraz",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Enes Vardar",
    "Armağan Kırant",
    "Nurten Ocak Tamer",
    "Burçin Oğuz",
    "Elif Nilay Özgen",
    "Emre İrkilmez",
    "Hasan Alp Karabacak",
    "Tolgahan Özden"
   ]
  },
  "title": "Kaptanlık — Tiramisu (Şadi kazandı)",
  "week": "11. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Kübra Satılmış"
  },
  "date": "18 Ekim 2026",
  "eliminated": "Şiringül Kaya",
  "games": [
   {
    "detail": "45 dk; kurtuluş sırası: Tolga, Burçin, Şükran, Enes",
    "name": "Pırasa yaratıcılık (Tur 1)",
    "winner": "Tolga Çakuş"
   },
   {
    "detail": "45 dk; puanlama: patates 3, balık taratür 2, düz taratür 1, kuzu kulağı jel 2, elma turşusu 1, görsel 1; sıra: Hasan Alp, Tolgahan, Nurten, Şiringül",
    "name": "Uskumru Tarator (Tur 2, Mehmet Şef)",
    "winner": "Hasan Alp Karabacak"
   }
  ],
  "id": "2026-10-18",
  "immunity": null,
  "notes": [
   "Şiringül 11. elenen (ondan önce 10 kişi gitmişti).",
   "Nurten babası için oynadı (babası hastanede)."
  ],
  "pot": [
   "Şiringül Kaya",
   "Hasan Alp Karabacak",
   "Burçin Oğuz",
   "Nurten Ocak Tamer",
   "Tolga Çakuş",
   "Tolgahan Özden",
   "Şükran Boyraz",
   "Enes Vardar"
  ],
  "source": "transkript",
  "summary": "Eleme gecesi. Tur 1 pırasa yaratıcılık (45 dk): Tolga, Burçin, Şükran, Enes kurtuldu. Tur 2 Mehmet Şef Uskumru Tarator (45 dk): Hasan Alp ve Tolgahan kurtuldu; finalde Nurten kaldı, Şiringül Kaya elendi (patates kırık + ikra eksik).",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Şükran Boyraz",
    "Elif Nilay Özgen",
    "Eyüp Can Güneş",
    "Enes Vardar",
    "Şiringül Kaya",
    "Hasan Alp Karabacak",
    "Şadi Altınay"
   ],
   "red": [
    "Kübra Satılmış",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Emre İrkilmez",
    "Tolgahan Özden",
    "Ayşe Nur İnal"
   ]
  },
  "title": "Eleme — Şiringül veda etti",
  "week": "10. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Şükran Boyraz",
   "Enes Vardar"
  ],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Kübra Satılmış"
  },
  "date": "17 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "9 düello; Kırmızı 5-4; gecenin yemeği Emre'nin Gasefe'si",
    "name": "Doğu Anadolu yemekleri (takım oyunu)",
    "winner": "Kırmızı takım"
   },
   {
    "detail": "30 dk; tavuk kanat, kuru kayısı, üzüm sirkesi, bulgur, mercimek, ayva, lime, akçaağaç şurubu, kapya, kimyon, Emmental, ilikli kemik; ilk 3: Nilay, Armağan, Muhammed",
    "name": "Sıfır atık — yaratıcı tabak (bireysel)",
    "winner": "Muhammed Yahya Haliloğlu"
   }
  ],
  "id": "2026-10-17",
  "immunity": {
   "detail": "Kemiksiz çıtır kanat ve Mardin pilavı; 6. dokunulmazlık",
   "name": "Sıfır atık yaratıcılık",
   "winner": "Muhammed Yahya Haliloğlu"
  },
  "notes": [
   "Takım oyununun süresi transkriptte geçmiyor.",
   "Konsey: Enes 6, Şadi 6, Eyüp Can 2, Armağan 1, Nilay 1 (=16); kaptan Muhammed beraberliği bozup Enes'i seçti.",
   "Nilay'ın sıfır atık yemeği transkriptte anlatılmıyor; Hasan Alp potada olduğu için yarışma dışı (denemeye indi).",
   "Nurten babası rahatsız olduğu için bireyselde yoktu (hastanede)."
  ],
  "pot": [
   "Şiringül Kaya",
   "Hasan Alp Karabacak",
   "Burçin Oğuz",
   "Nurten Ocak Tamer",
   "Tolga Çakuş",
   "Tolgahan Özden",
   "Şükran Boyraz",
   "Enes Vardar"
  ],
  "source": "transkript",
  "summary": "Doğu Anadolu takım oyunu (9 düello) — Kırmızı 5-4 kazandı; gecenin yemeği Emre'nin Gasefe'si; hafta 2-2 berabere bitti. Bireysel sıfır atık (30 dk): Muhammed 6. dokunulmazlığını kazandı (ilk 3: Nilay, Armağan, Muhammed). Muhammed Şükran'ı, konsey beraberliği sonrası Enes'i potaya gönderdi.",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Şükran Boyraz",
    "Elif Nilay Özgen",
    "Eyüp Can Güneş",
    "Enes Vardar",
    "Şiringül Kaya",
    "Hasan Alp Karabacak",
    "Şadi Altınay"
   ],
   "red": [
    "Kübra Satılmış",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Emre İrkilmez",
    "Tolgahan Özden",
    "Ayşe Nur İnal"
   ]
  },
  "title": "4. (son) takım oyunu — Doğu Anadolu (Kırmızı 5-4) + sıfır atık (Muhammed)",
  "week": "10. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [
   "Tolga Çakuş",
   "Tolgahan Özden"
  ],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Kübra Satılmış"
  },
  "date": "16 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "9 düello, 1 saat; Mavi 5-4; gecenin tatlısı Armağan'ın Lemon Meringue Pie'ı",
    "name": "Meyveli tatlılar (takım oyunu)",
    "winner": "Mavi takım"
   },
   {
    "detail": "45 dk; Batı Karadeniz (Kastamonu); hindi but, ince yufka, cevizli tereyağı; 1. Ayşe, 2. Tolga, 3. Kübra",
    "name": "Banduma (bireysel)",
    "winner": "Ayşe Nur İnal"
   }
  ],
  "id": "2026-10-16",
  "immunity": {
   "detail": "En doğru pişen yufka, hindi yumuşak, su ve ceviz oranı doğru; 2. dokunulmazlık",
   "name": "Banduma",
   "winner": "Ayşe Nur İnal"
  },
  "notes": [
   "Konsey: Kübra 5, Tolgahan 5, Bahar 2, Emre 2 (=14); kaptan Kübra beraberliği bozup Tolgahan'ı seçti.",
   "Pudra şekeri ekip hatası: sadece Mavi tarafa verildi, Kırmızı'ya verilmedi; şefler Kırmızı'ya verip yeniden tattı, karar değişmedi.",
   "Nurten'in banduma sunumu transkriptte yok; Emre ve Tolgahan'ın sunumları atfedilemedi (sadece eleştirileri var).",
   "LISTE_WEB'deki 'Mavi kazandı (2-1)' ifadesi 3 düello sonrası ara skordu; final Mavi 5-4."
  ],
  "pot": [
   "Şiringül Kaya",
   "Hasan Alp Karabacak",
   "Burçin Oğuz",
   "Nurten Ocak Tamer",
   "Tolga Çakuş",
   "Tolgahan Özden"
  ],
  "source": "transkript",
  "summary": "Meyveli tatlılar takım oyunu (1 saat, 9 düello) — Mavi 5-4 kazandı; gecenin tatlısı Armağan'ın Lemon Meringue Pie'ı. Bireysel banduma (45 dk, Mehmet Şef): Ayşe 2. dokunulmazlığını kazandı (2. Tolga, 3. Kübra). Ayşe Tolga'yı, konsey beraberliği sonrası kaptan Kübra Tolgahan'ı potaya gönderdi.",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Şükran Boyraz",
    "Elif Nilay Özgen",
    "Eyüp Can Güneş",
    "Enes Vardar",
    "Şiringül Kaya",
    "Hasan Alp Karabacak",
    "Şadi Altınay"
   ],
   "red": [
    "Kübra Satılmış",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Emre İrkilmez",
    "Tolgahan Özden",
    "Ayşe Nur İnal"
   ]
  },
  "title": "3. takım oyunu — Meyveli tatlılar (Mavi 5-4) + banduma (Ayşe)",
  "week": "10. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [
   "Burçin Oğuz",
   "Nurten Ocak Tamer"
  ],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Kübra Satılmış"
  },
  "date": "15 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "9 düello, 45 dk",
    "name": "İspanyol yemekleri",
    "winner": "Mavi takım"
   }
  ],
  "id": "2026-10-15",
  "immunity": {
   "detail": "45 dk; Kırmızı 8 kişi; ilk 4: Kübra, Burçin + 2 (biri Tolga, diğeri net değil)",
   "name": "Nohut yaratıcılık",
   "winner": "Tolga Çakuş"
  },
  "notes": [
   "Konsey: Kübra 5, Nurten 5, Ayşe 3 (?), Bahar 1, Tolgahan 1; beraberliği kaptan Kübra bozdu",
   "Emre'nin Leche Frita'sı çok övüldü ama 'gecenin yemeği' ifadesi ASR'da net değil"
  ],
  "pot": [
   "Şiringül Kaya",
   "Hasan Alp Karabacak",
   "Burçin Oğuz",
   "Nurten Ocak Tamer"
  ],
  "source": "transkript",
  "summary": "İspanyol yemekleri düelloları (9 düello, 45 dk): Mavi 7-2 kazandı (D6'da 5-1 ile garantilendi). Dokunulmazlık nohut yaratıcılığı Tolga kazandı; 3. aday Burçin (Tolga'nın seçimi), konseyde Kübra–Nurten 5-5 berabere kaldı, kaptan Kübra Nurten'i seçerek 4. aday yaptı.",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Şükran Boyraz",
    "Elif Nilay Özgen",
    "Eyüp Can Güneş",
    "Enes Vardar",
    "Şiringül Kaya",
    "Hasan Alp Karabacak",
    "Şadi Altınay"
   ],
   "red": [
    "Kübra Satılmış",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Emre İrkilmez",
    "Tolgahan Özden",
    "Ayşe Nur İnal"
   ]
  },
  "title": "2. takım oyunu — İspanyol yemekleri (Mavi 7-2)",
  "week": "10. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Kübra Satılmış"
  },
  "date": "14 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "7 kurs (çorba, soğuk başlangıç, 2 ara sıcak, 2 ana yemek, tatlı), 45 dk; iki aşamalı (önce 4'er kişi)",
    "name": "Ödül oyunu (Yumurta)",
    "winner": "Kırmızı takım"
   },
   {
    "detail": "Kırmızı 8 kişi; süre transkriptte görülmedi",
    "name": "Pastel de Choclo (2. etap)",
    "winner": "Ayşe Nur İnal"
   }
  ],
  "id": "2026-10-14",
  "immunity": null,
  "notes": [
   "Büyük ödül 100.000 TL olduğu yarışmacı söyleminden (resmi anons görülmedi)",
   "Açılış: bir önceki akşam yarışmacılar Danilo Şef'in restoranında yemek yedi (kamera dışı)",
   "Önceki ödül kazananları: Tolga 2, Enes, Nilay"
  ],
  "pot": [],
  "source": "transkript",
  "summary": "Yumurta konseptli ödül oyunu (7 kurs, 45 dk): Kırmızı 5-2 kazandı. 2. etapta Pastel de Choclo (Şili) yapıldı; Ayşe Nur İnal büyük ödülü kazandı (2. Nurten, 3. Tolga, 4. Burçin).",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Şükran Boyraz",
    "Elif Nilay Özgen",
    "Eyüp Can Güneş",
    "Enes Vardar",
    "Şiringül Kaya",
    "Hasan Alp Karabacak",
    "Şadi Altınay"
   ],
   "red": [
    "Kübra Satılmış",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Emre İrkilmez",
    "Tolgahan Özden",
    "Ayşe Nur İnal"
   ]
  },
  "title": "Ödül oyunu — Yumurta (Kırmızı 5-2, Ayşe kazandı)",
  "week": "10. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [
   "Şiringül Kaya",
   "Hasan Alp Karabacak"
  ],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Kübra Satılmış"
  },
  "date": "13 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "9 düello, 45 dk",
    "name": "Kızartmalar",
    "winner": "Kırmızı takım"
   }
  ],
  "id": "2026-10-13",
  "immunity": {
   "detail": "Mavi 9 kişi; ilk 3: Hasan Alp, Şadi, Eyüp Can; süre transkriptte görülmedi (web 45 dk diyor)",
   "name": "Fesenjan",
   "winner": "Şadi Altınay"
  },
  "notes": [
   "WEB İLE ÇELİŞKİ: web 'oy birliği' diyor — transkript düello düello 5-3 veriyor (D8'de garantilendi)",
   "D9 Jalebi kazananı net duyulmadı (final skor 5-4 veya 6-3)",
   "Konsey ara sayımları ASR'da tutarsız (Hasan Alp 6, Enes 4, Şükran 3, Armağan 2, Eyüp Can 1)"
  ],
  "pot": [
   "Şiringül Kaya",
   "Hasan Alp Karabacak"
  ],
  "source": "transkript",
  "summary": "Kızartma düelloları (9 düello, 45 dk): Kırmızı, D8'de 5-3 ile oyunu garantiledi (D9 kazananı net duyulmadı). Dokunulmazlık Fesenjan'ı Şadi kazandı; 1. aday Şiringül (Şadi'nin seçimi), konseyde Hasan Alp 6 oyla 2. aday oldu.",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Şükran Boyraz",
    "Elif Nilay Özgen",
    "Eyüp Can Güneş",
    "Enes Vardar",
    "Şiringül Kaya",
    "Hasan Alp Karabacak",
    "Şadi Altınay"
   ],
   "red": [
    "Kübra Satılmış",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Emre İrkilmez",
    "Tolgahan Özden",
    "Ayşe Nur İnal"
   ]
  },
  "title": "1. takım oyunu — Kızartmalar (Kırmızı 5-3)",
  "week": "10. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Kübra Satılmış"
  },
  "date": "12 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "70 dk; 16 kişi pişirdi (Şükran hasta)",
    "name": "Kaptanlık oyunu (Cağ kebabı)",
    "winner": "Muhammed Yahya Haliloğlu"
   }
  ],
  "id": "2026-10-12",
  "immunity": null,
  "notes": [
   "Açılışta 11 Ekim konseyinin uzun özeti var (Kübra–Hasan–Enes 'kanca' tartışması) — o bölüm 11 Ekim'e aittir",
   "Takımlar teams_weeks1-12.csv ile birebir doğrulandı"
  ],
  "pot": [],
  "source": "transkript",
  "summary": "Cağ kebabı kaptanlık oyunu (70 dk): Muhammed Yahya Haliloğlu kazandı, Mavi kaptan oldu; karşı kaptan olarak Kübra'yı seçti. İlk 6: Muhammed, Tolga, Armağan, Şiringül, Enes, Hasan Alp. Şükran hasta olduğu için katılmadı.",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Armağan Kırant",
    "Şükran Boyraz",
    "Elif Nilay Özgen",
    "Eyüp Can Güneş",
    "Enes Vardar",
    "Şiringül Kaya",
    "Hasan Alp Karabacak",
    "Şadi Altınay"
   ],
   "red": [
    "Kübra Satılmış",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Emre İrkilmez",
    "Tolgahan Özden",
    "Ayşe Nur İnal"
   ]
  },
  "title": "Kaptanlık — Cağ kebabı (Muhammed kazandı)",
  "week": "10. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [
   "Ayşe Nur İnal",
   "Enes Vardar",
   "Hasan Alp Karabacak",
   "Elif Nilay Özgen"
  ],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Elif Nilay Özgen"
  },
  "date": "11 Ekim 2026",
  "eliminated": "Buse Baştan",
  "games": [
   {
    "detail": "1. tur; 45 dk; 8 pota yarışmacısı",
    "name": "Mandalina yaratıcılık",
    "winner": "Ayşe Nur İnal"
   },
   {
    "detail": "Somer Şef'in tabağı; 60 dk; 2. tur (final)",
    "name": "Flying Noodles (Uçan Erişte)",
    "winner": "Nurten Ocak Tamer"
   }
  ],
  "id": "2026-10-11",
  "immunity": null,
  "notes": [
   "Şükran hasta — doktora gitti, gecede yoktu",
   "Buse: seyirci oylamasıyla %74 oyla ana kadroya giren son yarışmacı, 22 yaşında",
   "Şadi'nin 'Yolun açık olsun' notu"
  ],
  "pot": [
   "Nurten Ocak Tamer",
   "Ayşe Nur İnal",
   "Elif Nilay Özgen",
   "Buse Baştan",
   "Hasan Alp Karabacak",
   "Şadi Altınay",
   "Enes Vardar",
   "Kübra Satılmış"
  ],
  "source": "transkript",
  "summary": "Mandalina yaratıcılık turunda Ayşe 1., Enes 2., Hasan Alp 3., Nilay 4. oldu. Finalde Somer Şef'in Flying Noodles'ı yapıldı: Nurten 1., Şadi 2., Kübra 3. oldu; Buse Baştan elendi (yumurtayı koyamadı, eti kalın kesti).",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Şükran Boyraz",
    "Emre İrkilmez",
    "Eyüp Can Güneş",
    "Burçin Oğuz",
    "Tolgahan Özden",
    "Şiringül Kaya"
   ],
   "red": [
    "Elif Nilay Özgen",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Ayşe Nur İnal",
    "Hasan Alp Karabacak",
    "Şadi Altınay",
    "Kübra Satılmış",
    "Buse Baştan"
   ]
  },
  "title": "Eleme — Buse elendi",
  "week": "9. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Enes Vardar",
   "Kübra Satılmış"
  ],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Elif Nilay Özgen"
  },
  "date": "10 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "9 yemek, 45 dk (güveç söyleminden)",
    "name": "İç Anadolu Mutfağı",
    "winner": "Mavi takım"
   }
  ],
  "id": "2026-10-10",
  "immunity": {
   "detail": "45 dk; sadece 3 kişi (Kübra, Enes, Muhammed); oylama yok — kazanan haftaya geçer, diğer ikisi doğrudan potaya",
   "name": "Sıfır atık",
   "winner": "Muhammed Yahya Haliloğlu"
  },
  "notes": [
   "Kayseri Tavası menüde anons edildi ama tadım listesinde adı geçmedi",
   "Un meselesi devamı (Mert demo); Nilay'ın 'Şadi abi takımı karıştırıyor' sözü + özrü; Kübra: 'iletişimsizlik bizi zayıflattı'"
  ],
  "pot": [
   "Nurten Ocak Tamer",
   "Ayşe Nur İnal",
   "Elif Nilay Özgen",
   "Buse Baştan",
   "Hasan Alp Karabacak",
   "Şadi Altınay",
   "Enes Vardar",
   "Kübra Satılmış"
  ],
  "source": "transkript",
  "summary": "İç Anadolu mutfağı (9 yemek): Mavi 7-2 kazandı, hafta 4-0 bitti (9. haftada ilk 4-0). Eyüp Can'ın Karaman Çağla'sı 'açık ara gecenin yemeği' seçildi. Sıfır atık dokunulmazlığını Muhammed kazandı (5. dokunulmazlığı, ilk kez 5'e ulaşan yarışmacı); Enes 7., Kübra 8. aday olarak doğrudan potaya gitti.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Şükran Boyraz",
    "Emre İrkilmez",
    "Eyüp Can Güneş",
    "Burçin Oğuz",
    "Tolgahan Özden",
    "Şiringül Kaya"
   ],
   "red": [
    "Elif Nilay Özgen",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Ayşe Nur İnal",
    "Hasan Alp Karabacak",
    "Şadi Altınay",
    "Kübra Satılmış",
    "Buse Baştan"
   ]
  },
  "title": "4. takım oyunu — İç Anadolu (Mavi 7-2, hafta 4-0)",
  "week": "9. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [
   "Hasan Alp Karabacak",
   "Şadi Altınay"
  ],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Elif Nilay Özgen"
  },
  "date": "9 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "9 düello, 45 dk; herkes aynı yemek",
    "name": "Hamsili pilav",
    "winner": "Mavi takım"
   }
  ],
  "id": "2026-10-09",
  "immunity": {
   "detail": "30 dk; Kırmızı'dan sadece 5 kişi (pota dışı); 3. Muhammed, 2. Enes; tarif krizi: glutensiz tortilla sarılamadı",
   "name": "Enchiladas Rojas",
   "winner": "Kübra Satılmış"
  },
  "notes": [
   "Konsey final: Şadi 8, Enes 7, Muhammed 3 (toplam 18)",
   "Hasan Alp tadım sırasında kapıdan çıkıp gitti; tortilla tarifi tartışması; Şadi–Kübra küsmesi"
  ],
  "pot": [
   "Nurten Ocak Tamer",
   "Ayşe Nur İnal",
   "Elif Nilay Özgen",
   "Buse Baştan",
   "Hasan Alp Karabacak",
   "Şadi Altınay"
  ],
  "source": "transkript",
  "summary": "Hamsili pilav düello formatı (9 düello, 45 dk): herkes aynı yemeği yaptı; Mavi 5-4 kazandı, hafta 3-0 oldu. Bahar'ın hamsili pilavı 'Gecenin yemeği' seçildi. Dokunulmazlık Enchiladas Rojas'ı Kübra kazandı; 5. aday Hasan Alp (Kübra'nın seçimi), konseyde Şadi 8 oyla 6. aday oldu.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Şükran Boyraz",
    "Emre İrkilmez",
    "Eyüp Can Güneş",
    "Burçin Oğuz",
    "Tolgahan Özden",
    "Şiringül Kaya"
   ],
   "red": [
    "Elif Nilay Özgen",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Ayşe Nur İnal",
    "Hasan Alp Karabacak",
    "Şadi Altınay",
    "Kübra Satılmış",
    "Buse Baştan"
   ]
  },
  "title": "3. takım oyunu — Hamsili pilav (Mavi 5-4)",
  "week": "9. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [
   "Elif Nilay Özgen",
   "Buse Baştan"
  ],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Elif Nilay Özgen"
  },
  "date": "8 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "9 yemek, 5 alan kazanır; süre transkriptte görülmedi",
    "name": "Asya + Diyarbakır füzyon (Burcu Şef)",
    "winner": "Mavi takım"
   }
  ],
  "id": "2026-10-08",
  "immunity": {
   "detail": "30 dk; Kırmızı 9 kişi; 3. Nilay, 2. Enes",
   "name": "Kuru dolma",
   "winner": "Muhammed Yahya Haliloğlu"
  },
  "notes": [
   "Muhammed–Nilay 'intikam' tartışması; Şadi'nin kaptan Tolga'ya 'feda yemek' itirazı; Burçin kokoreçi tabağa koymayı unuttu"
  ],
  "pot": [
   "Nurten Ocak Tamer",
   "Ayşe Nur İnal",
   "Elif Nilay Özgen",
   "Buse Baştan"
  ],
  "source": "transkript",
  "summary": "Konuk şef Burcu Şef'in Asya + Diyarbakır füzyon menüsü (9 yemek): Mavi 5-4 kazandı. Dokunulmazlık kuru dolmayı Muhammed kazandı (4. dokunulmazlığı); 3. aday Nilay (Muhammed'in seçimi), konseyde Buse 8 oyla 4. aday oldu.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Şükran Boyraz",
    "Emre İrkilmez",
    "Eyüp Can Güneş",
    "Burçin Oğuz",
    "Tolgahan Özden",
    "Şiringül Kaya"
   ],
   "red": [
    "Elif Nilay Özgen",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Ayşe Nur İnal",
    "Hasan Alp Karabacak",
    "Şadi Altınay",
    "Kübra Satılmış",
    "Buse Baştan"
   ]
  },
  "title": "2. takım oyunu — Asya + Diyarbakır füzyon (Mavi 5-4)",
  "week": "9. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [
   "Nurten Ocak Tamer",
   "Ayşe Nur İnal"
  ],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Elif Nilay Özgen"
  },
  "date": "7 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "9 düello (Islama, İnegöl, Çine, Tekirdağ, Akhisar, Sivas, Şiş, Abdigör, Maç köftesi)",
    "name": "Köfteler",
    "winner": "Mavi takım"
   }
  ],
  "id": "2026-10-07",
  "immunity": {
   "detail": "30 dk; Kırmızı 9 kişi; 4. Ayşe, 3. Buse, 2. Enes veya Muhammed (net değil)",
   "name": "Eton Mess",
   "winner": "Şadi Altınay"
  },
  "notes": [
   "D9 kazananı ASR'da garbled — Armağan (orta güven)",
   "D1 kazananı Hasan Alp (Kırmızı) — teams tablosu ile doğrulandı",
   "Konsey: Ayşe 5, Buse 3, Muhammed 2, Enes 1, Nilay 1; Hasan Alp 'boş oy' kullandı (Ayşe'nin söylemi)",
   "'Kanca/çete' grubu tartışması"
  ],
  "pot": [
   "Nurten Ocak Tamer",
   "Ayşe Nur İnal"
  ],
  "source": "transkript",
  "summary": "Köfte düelloları (9 düello): Mavi 4-3 kazandı. D7 şiş köfte ve D8 Abdigör köfte berabere bitti (puan yok). Dokunulmazlık Eton Mess'i Şadi kazandı (ilk dokunulmazlığı); 1. aday Nurten (Şadi'nin seçimi), konseyde Ayşe 5 oyla 2. aday oldu.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Şükran Boyraz",
    "Emre İrkilmez",
    "Eyüp Can Güneş",
    "Burçin Oğuz",
    "Tolgahan Özden",
    "Şiringül Kaya"
   ],
   "red": [
    "Elif Nilay Özgen",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Ayşe Nur İnal",
    "Hasan Alp Karabacak",
    "Şadi Altınay",
    "Kübra Satılmış",
    "Buse Baştan"
   ]
  },
  "title": "1. takım oyunu — Köfteler (Mavi 4-3)",
  "week": "9. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Elif Nilay Özgen"
  },
  "date": "6 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "60 dk; aile üyesiyle birlikte (2 kişi, 4 el); soğuk baklava yasak",
    "name": "Kaptanlık oyunu (Baklava)",
    "winner": "Tolga Çakuş"
   }
  ],
  "id": "2026-10-06",
  "immunity": null,
  "notes": [
   "Takım seçimi aile üyeleri tarafından yapıldı (Ebru + Eray); seçim sırası transkriptte dağınık",
   "Buse + Nurşen şöbiyet ile 'Tolga olmasaydı birinci olurduk' övgüsü aldı",
   "Takımlar teams_weeks1-12.csv ile doğrulandı"
  ],
  "pot": [],
  "source": "transkript",
  "summary": "Baklava kaptanlık oyunu (60 dk): her yarışmacı bir aile üyesiyle birlikte pişirdi. Tolga Çakuş (eşi Ebru ile, kaymaklı havuç dilimi Antep baklavası) kazandı, Mavi kaptan oldu; karşı kaptan olarak Nilay'ı seçti. Şefler sadece birinciyi açıkladı.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Şükran Boyraz",
    "Emre İrkilmez",
    "Eyüp Can Güneş",
    "Burçin Oğuz",
    "Tolgahan Özden",
    "Şiringül Kaya"
   ],
   "red": [
    "Elif Nilay Özgen",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Ayşe Nur İnal",
    "Hasan Alp Karabacak",
    "Şadi Altınay",
    "Kübra Satılmış",
    "Buse Baştan"
   ]
  },
  "title": "Kaptanlık — Baklava (Tolga kazandı)",
  "week": "9. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Elif Nilay Özgen"
  },
  "date": "5 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "9 zor ürün, bıçak çekme düelloları, 45 dk",
    "name": "Ödül oyunu 1. tur",
    "winner": ""
   },
   {
    "detail": "30 dk; 9 finalist",
    "name": "Tokat Batı (final)",
    "winner": "Tolgahan Özden"
   }
  ],
  "id": "2026-10-05",
  "immunity": null,
  "notes": [
   "Büyük ödül 20.000 TL olduğu yarışmacı söyleminden (resmi anons görülmedi)",
   "Şükran pişirme sırasında düştü; Tokat Batı rahmetli Eren Şef anısına"
  ],
  "pot": [],
  "source": "transkript",
  "summary": "9 zor ürünle bıçak çekme düelloları (45 dk): Nurten, Emre, Bahar, Tolgahan, Armağan, Eyüp Can, Şükran, Kübra ve Enes finale çıktı. Finalde Tokat Batı (30 dk) yapıldı; Tolgahan Özden büyük ödülü kazandı, Emre 2., Enes 3. oldu.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Şükran Boyraz",
    "Emre İrkilmez",
    "Eyüp Can Güneş",
    "Burçin Oğuz",
    "Tolgahan Özden",
    "Şiringül Kaya"
   ],
   "red": [
    "Elif Nilay Özgen",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Ayşe Nur İnal",
    "Hasan Alp Karabacak",
    "Şadi Altınay",
    "Kübra Satılmış",
    "Buse Baştan"
   ]
  },
  "title": "Ödül oyunu — Tolgahan kazandı",
  "week": "9. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [
   "Nurten Ocak Tamer",
   "Ayşe Nur İnal",
   "Kübra Satılmış",
   "Tolgahan Özden"
  ],
  "captains": {
   "blue": "Eyüp Can Güneş",
   "red": "Nurten Ocak Tamer"
  },
  "date": "4 Ekim 2026",
  "eliminated": "Batuhan Nazikoğlu",
  "games": [
   {
    "detail": "1. tur; 8 pota yarışmacısı",
    "name": "Pancar yaratıcılık",
    "winner": "Nurten Ocak Tamer"
   },
   {
    "detail": "Danilo Şef'in tabağı; 2. tur (final)",
    "name": "Vitello Tonnato",
    "winner": "Şükran Boyraz"
   }
  ],
  "id": "2026-10-04",
  "immunity": null,
  "notes": [
   "R1 süre transkriptte görülmedi",
   "R2 süre transkriptte görülmedi",
   "Batuhan: ana kadroya ilk çıkan yarışmacı; elendiği gün kız bebek beklediklerini öğrendiler",
   "Tolgahan–Muhammed/Batuhan 'pohpohluyor' tartışması; Buse'nin pataşu/fırın olayı"
  ],
  "pot": [
   "Kübra Satılmış",
   "Ayşe Nur İnal",
   "Şiringül Kaya",
   "Buse Baştan",
   "Batuhan Nazikoğlu",
   "Nurten Ocak Tamer",
   "Şükran Boyraz",
   "Tolgahan Özden"
  ],
  "source": "transkript",
  "summary": "Pancar yaratıcılık turunda Nurten 1., Ayşe 2., Kübra 3., Tolgahan 4. oldu. Finalde Danilo Şef'in Vitello Tonnato'su yapıldı: Şükran 1., Şiringül 2., Buse 3. oldu; Batuhan Nazikoğlu elendi (ekmek yapmadı, köpükte ton balığı tadı yok, et çiğ).",
  "teams": {
   "blue": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Enes Vardar",
    "Hasan Alp Karabacak",
    "Şiringül Kaya",
    "Buse Baştan",
    "Şadi Altınay"
   ],
   "red": [
    "Nurten Ocak Tamer",
    "Şükran Boyraz",
    "Muhammed Yahya Haliloğlu",
    "Batuhan Nazikoğlu",
    "Emre İrkilmez",
    "Elif Nilay Özgen",
    "Tolgahan Özden",
    "Ayşe Nur İnal",
    "Kübra Satılmış"
   ]
  },
  "title": "Eleme — Batuhan elendi",
  "week": "8. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Şükran Boyraz",
   "Tolgahan Özden"
  ],
  "captains": {
   "blue": "Eyüp Can Güneş",
   "red": "Nurten Ocak Tamer"
  },
  "date": "3 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "1 saat, 9 yemek: toyga çorbası, tabule, cacıklı Arap köftesi, kitel, tavuklu keşkek, simit kebabı, lahana sarması, etli meyhane pilavı, Muğla saraylısı. Mavi 5-4 kazandı. Gecenin yemeği: Nilay'ın lahana sarması.",
    "name": "4. Takım Oyunu — Buğday Yemekleri",
    "winner": "Mavi"
   }
  ],
  "id": "2026-10-03",
  "immunity": {
   "detail": "35 dk (Lahm-i Kiraz). İlk 3: Nilay, Muhammed, Emre. Nilay 7. aday olarak Şükran'ı seçti (3. dokunulmazlığı).",
   "name": "Halep vişne kebabı",
   "winner": "Elif Nilay Özgen"
  },
  "notes": [
   "Konsey (Kırmızı): Tolgahan 8, Emre 6, Muhammed 4.",
   "Batuhan'ın ikinci kızı doğdu (bölümde açıklandı; ilk kız Nehir).",
   "Pot listesi web'in 4 Ekim pot listesiyle birebir uyumlu."
  ],
  "pot": [
   "Kübra Satılmış",
   "Ayşe Nur İnal",
   "Şiringül Kaya",
   "Buse Baştan",
   "Batuhan Nazikoğlu",
   "Nurten Ocak Tamer",
   "Şükran Boyraz",
   "Tolgahan Özden"
  ],
  "source": "transkript",
  "summary": "Buğday yemekleri, 9 yemek, Mavi 5-4 kazandı (hafta 3-1). Gecenin yemeği Nilay'ın lahana sarması. Bireysel dokunulmazlık Nilay'ın (Halep vişne kebabı); Şükran ve Tolgahan potaya gitti, pot 8 kişiyle tamamlandı.",
  "teams": {
   "blue": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Enes Vardar",
    "Hasan Alp Karabacak",
    "Şiringül Kaya",
    "Buse Baştan",
    "Şadi Altınay"
   ],
   "red": [
    "Nurten Ocak Tamer",
    "Şükran Boyraz",
    "Muhammed Yahya Haliloğlu",
    "Batuhan Nazikoğlu",
    "Emre İrkilmez",
    "Elif Nilay Özgen",
    "Tolgahan Özden",
    "Ayşe Nur İnal",
    "Kübra Satılmış"
   ]
  },
  "title": "4. Takım Oyunu — Buğday Yemekleri",
  "week": "8. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [
   "Batuhan Nazikoğlu",
   "Nurten Ocak Tamer"
  ],
  "captains": {
   "blue": "Eyüp Can Güneş",
   "red": "Nurten Ocak Tamer"
  },
  "date": "2 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Tavuk 1 saat, diğerleri 45 dk. 9 yemek: Gougère fromage, Körözött, Harira, Chili con queso, Escovitch fish, Aloo Gobi, Murgh Musallam, Steak au poivre, Cinnamon roll. Mavi 5-4 kazandı.",
    "name": "3. Takım Oyunu — Baharatlı Dünya Yemekleri",
    "winner": "Mavi"
   }
  ],
  "id": "2026-10-02",
  "immunity": null,
  "notes": [
   "Konsey (Kırmızı): Nurten 6, Şükran 4, Muhammed 4, Nilay 2 (Muhammed'in 2 oyu iptal, 16 sayıldı). Muhammed dokunulmazlık kazanan Tolgahan'ı yazdı.",
   "Cinnamon roll kazananı Kırmızı (orta-yüksek güven); Harira kazananı Mavi (orta güven)."
  ],
  "pot": [
   "Kübra Satılmış",
   "Ayşe Nur İnal",
   "Şiringül Kaya",
   "Buse Baştan",
   "Batuhan Nazikoğlu",
   "Nurten Ocak Tamer"
  ],
  "source": "transkript",
  "summary": "Baharatlı dünya yemekleri, 9 yemek, Mavi 5-4 kazandı (hafta 2-1). Bireysel dokunulmazlık kazananı doğrulanmadı (2 Ekim sıfır atık oyunu Muhammed'in değil — MK); Batuhan ve kaptan Nurten potaya gitti. Konseyde Muhammed'in oyları iptal edildi.",
  "teams": {
   "blue": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Enes Vardar",
    "Hasan Alp Karabacak",
    "Şiringül Kaya",
    "Buse Baştan",
    "Şadi Altınay"
   ],
   "red": [
    "Nurten Ocak Tamer",
    "Şükran Boyraz",
    "Muhammed Yahya Haliloğlu",
    "Batuhan Nazikoğlu",
    "Emre İrkilmez",
    "Elif Nilay Özgen",
    "Tolgahan Özden",
    "Ayşe Nur İnal",
    "Kübra Satılmış"
   ]
  },
  "title": "3. Takım Oyunu — Baharatlı Dünya Yemekleri",
  "week": "8. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [
   "Şiringül Kaya",
   "Buse Baştan"
  ],
  "captains": {
   "blue": "Eyüp Can Güneş",
   "red": "Nurten Ocak Tamer"
  },
  "date": "1 Ekim 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk, 11 meze: humus, Girit ezmesi, tekmil fava, şakşuka, fasulye pilaki, mütembel, acılı ezme, Siciliano, havuç tarator, vişneli yaprak sarma, midye pilaki. Kırmızı 7-4 kazandı.",
    "name": "2. Takım Oyunu — Mezeler",
    "winner": "Kırmızı"
   }
  ],
  "id": "2026-10-01",
  "immunity": {
   "detail": "45 dk. Bahar kazandı ve 3. aday olarak Şiringül'ü seçti (Armağan'ın tabaklarına müdahale iddiası).",
   "name": "Kuzu beyni",
   "winner": "Bahar Kaya"
  },
  "notes": [
   "Konsey (Mavi) ara sayım: Buse 7, Tolga 6, Hasan Alp 3, Armağan 2 (2 oy kayıtlarda sahipsiz).",
   "Havuç tarator kazananı skor aritmetiğinden Kübra (orta-yüksek güven).",
   "Dokunulmazlıkta 4 tabak sahipsiz; iskelet not 'Armağan kazandı' diyordu, transkript Bahar diyor."
  ],
  "pot": [
   "Kübra Satılmış",
   "Ayşe Nur İnal",
   "Şiringül Kaya",
   "Buse Baştan"
  ],
  "source": "transkript",
  "summary": "Mezeler, 11 yemek, Kırmızı 7-4 kazandı (hafta 1-1). Bireysel dokunulmazlık Bahar'ın (kuzu beyni); Şiringül ve Buse potaya gitti.",
  "teams": {
   "blue": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Enes Vardar",
    "Hasan Alp Karabacak",
    "Şiringül Kaya",
    "Buse Baştan",
    "Şadi Altınay"
   ],
   "red": [
    "Nurten Ocak Tamer",
    "Şükran Boyraz",
    "Muhammed Yahya Haliloğlu",
    "Batuhan Nazikoğlu",
    "Emre İrkilmez",
    "Elif Nilay Özgen",
    "Tolgahan Özden",
    "Ayşe Nur İnal",
    "Kübra Satılmış"
   ]
  },
  "title": "2. Takım Oyunu — Mezeler",
  "week": "8. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [
   "Kübra Satılmış",
   "Ayşe Nur İnal"
  ],
  "captains": {
   "blue": "Eyüp Can Güneş",
   "red": "Nurten Ocak Tamer"
  },
  "date": "30 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "9 yemek: kumpir, nohutlu tavuklu pilav, midye tava, balık dürüm, ıslak hamburger, Arnavut ciğeri, midye dolma, Adana et şiş dürüm, halka tatlısı. Mavi 5-4 kazandı. Süre transkriptte bulunamadı.",
    "name": "1. Takım Oyunu — Türk Sokak Yemekleri",
    "winner": "Mavi"
   }
  ],
  "id": "2026-09-30",
  "immunity": {
   "detail": "Klasik tart + pastacı kreması + meyveler + jöle. Sıralama: 1. Tolgahan, 2. Emre, 3. Nurten. Tolgahan 1. aday olarak Kübra'yı seçti. Süre transkriptte bulunamadı.",
   "name": "Meyveli tart",
   "winner": "Tolgahan Özden"
  },
  "notes": [
   "Konsey (Kırmızı): Ayşe 8, Tolgahan 5, Şükran 2, Nurten 2, Nilay 1.",
   "Web kaydı (LISTE_WEB.md) bireysel kazananı Emre verir; transkript Tolgahan'ı gösterir."
  ],
  "pot": [
   "Kübra Satılmış",
   "Ayşe Nur İnal"
  ],
  "source": "transkript",
  "summary": "Türk sokak yemekleri, 9 yemek, Mavi 5-4 kazandı. Bireysel dokunulmazlık Tolgahan'ın (meyveli tart); Kübra ve Ayşe potaya gitti. Web Emre diyor; transkript Tolgahan diyor.",
  "teams": {
   "blue": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Enes Vardar",
    "Hasan Alp Karabacak",
    "Şiringül Kaya",
    "Buse Baştan",
    "Şadi Altınay"
   ],
   "red": [
    "Nurten Ocak Tamer",
    "Şükran Boyraz",
    "Muhammed Yahya Haliloğlu",
    "Batuhan Nazikoğlu",
    "Emre İrkilmez",
    "Elif Nilay Özgen",
    "Tolgahan Özden",
    "Ayşe Nur İnal",
    "Kübra Satılmış"
   ]
  },
  "title": "1. Takım Oyunu — Türk Sokak Yemekleri",
  "week": "8. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Eyüp Can Güneş",
   "red": "Nurten Ocak Tamer"
  },
  "date": "29 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk, 19 kişi çiğ köfte yaptı (etli/etsiz). Sıralama (kısmi): 1. Eyüp Can, 2. Armağan, 3. Enes, 4. Şadi, 7. Hasan Alp. 5. ve 6. sıra transkriptte doğrulanamadı.",
    "name": "Kaptanlık oyunu — Çiğ köfte",
    "winner": "Eyüp Can Güneş"
   }
  ],
  "id": "2026-09-29",
  "immunity": null,
  "notes": [
   "teams_weeks1-12.csv 8. hafta Kırmızı kaptanı Şadi, Mavi 9 / Kırmızı 10 kişi gösterir; transkript: Kırmızı kaptan Nurten, Şadi Mavi'de, Mavi 10 / Kırmızı 9 kişi.",
   "8. hafta potu 30 Eylül'de oluşmaya başlar; bu bölüm sonunda potada kimse yok."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "8. hafta kaptanlık oyunu: çiğ köfte (45 dk). Eyüp Can Güneş 1. olup Mavi kaptan oldu (2. Mavi kaptanlığı); Nurten Ocak Tamer'i Kırmızı kaptan seçti. Bu hafta düello yok, dört takım oyunu var.",
  "teams": {
   "blue": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Enes Vardar",
    "Hasan Alp Karabacak",
    "Şiringül Kaya",
    "Buse Baştan",
    "Şadi Altınay"
   ],
   "red": [
    "Nurten Ocak Tamer",
    "Şükran Boyraz",
    "Muhammed Yahya Haliloğlu",
    "Batuhan Nazikoğlu",
    "Emre İrkilmez",
    "Elif Nilay Özgen",
    "Tolgahan Özden",
    "Ayşe Nur İnal",
    "Kübra Satılmış"
   ]
  },
  "title": "Kaptanlık — Çiğ Köfte",
  "week": "8. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Eyüp Can Güneş",
   "red": "Nurten Ocak Tamer"
  },
  "date": "28 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk, 19 kişi. En iyi: Tolga (kusursuza yakın). 11 kişi 2. etaba geçti.",
    "name": "Ödül oyunu 1. etap — Krem karamel",
    "winner": "Tolga Çakuş"
   },
   {
    "detail": "30 dk, 11 kişi. Sıralama: 1. Enes, 2. Batuhan, 3. Şükran. Enes 100.000 TL kazandı.",
    "name": "Ödül oyunu 2. etap — Hünnap yaratıcılık",
    "winner": "Enes Vardar"
   }
  ],
  "id": "2026-09-28",
  "immunity": null,
  "notes": [
   "8. hafta potu 30 Eylül'de oluşmaya başlar; bu bölüm sonunda potada kimse yok."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "8. hafta açılışı: ödül oyunu (100.000 TL), kaptanlık yok. 1. etap krem karamel (Tolga en iyi), 2. etap hünnap yaratıcılık: Enes kazandı, 100.000 TL aldı. 19 kişi beyaz önlük giydi.",
  "teams": {
   "blue": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Armağan Kırant",
    "Tolga Çakuş",
    "Burçin Oğuz",
    "Enes Vardar",
    "Hasan Alp Karabacak",
    "Şiringül Kaya",
    "Buse Baştan",
    "Şadi Altınay"
   ],
   "red": [
    "Nurten Ocak Tamer",
    "Şükran Boyraz",
    "Muhammed Yahya Haliloğlu",
    "Batuhan Nazikoğlu",
    "Emre İrkilmez",
    "Elif Nilay Özgen",
    "Tolgahan Özden",
    "Ayşe Nur İnal",
    "Kübra Satılmış"
   ]
  },
  "title": "Ödül Oyunu — Krem Karamel ve Hünnap",
  "week": "8. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Şükran Boyraz",
   "red": "Şiringül Kaya"
  },
  "date": "27 Eylül 2026",
  "eliminated": "Recep Batur",
  "games": [
   {
    "detail": "45 dk. Sıralama: 1. Muhammed, 2. Armağan, 3. Nilay, 4. Ayşe. Recep, Enes, Hasan Alp, Eyüp Can 2. etaba kaldı.",
    "name": "Eleme 1. etap — Zencefil yaratıcılık",
    "winner": "Muhammed Yahya Haliloğlu"
   },
   {
    "detail": "45 dk, Mehmet Şef imza tabağı (bonfile, döner inceliğinde). Sıralama: 1. Eyüp Can, 2. Enes, 3. Hasan Alp, 4. Recep elendi.",
    "name": "Eleme 2. etap — Dana Şaşırma",
    "winner": "Eyüp Can Güneş"
   }
  ],
  "id": "2026-09-27",
  "immunity": null,
  "notes": [
   "1. etapta 2. etaba kalan 4 kişinin tabak tarifleri ASR'de çok belirsiz (düşük güven)."
  ],
  "pot": [
   "Recep Batur",
   "Armağan Kırant",
   "Eyüp Can Güneş",
   "Elif Nilay Özgen",
   "Enes Vardar",
   "Hasan Alp Karabacak",
   "Muhammed Yahya Haliloğlu",
   "Ayşe Nur İnal"
  ],
  "source": "transkript",
  "summary": "7. hafta elemesi. 1. etap zencefil yaratıcılık: Muhammed, Armağan, Nilay, Ayşe kurtuldu. 2. etap Mehmet Şef Dana Şaşırma: Eyüp Can, Enes, Hasan Alp kurtuldu; Recep Batur elendi.",
  "teams": {
   "blue": [
    "Şükran Boyraz",
    "Bahar Kaya",
    "Muhammed Yahya Haliloğlu",
    "Tolga Çakuş",
    "Elif Nilay Özgen",
    "Emre İrkilmez",
    "Eyüp Can Güneş",
    "Ayşe Nur İnal",
    "Tolgahan Özden",
    "Buse Baştan"
   ],
   "red": [
    "Şiringül Kaya",
    "Armağan Kırant",
    "Nurten Ocak Tamer",
    "Hasan Alp Karabacak",
    "Batuhan Nazikoğlu",
    "Enes Vardar",
    "Burçin Oğuz",
    "Recep Batur",
    "Kübra Satılmış",
    "Şadi Altınay"
   ]
  },
  "title": "Eleme — Recep Batur Elendi",
  "week": "7. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Muhammed Yahya Haliloğlu",
   "Ayşe Nur İnal"
  ],
  "captains": {
   "blue": "Şükran Boyraz",
   "red": "Şiringül Kaya"
  },
  "date": "26 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "1 saat, 5 çeşit x 2 düello: Adana böreği, pırasalı/Arnavut böreği, kıymalı kol böreği, gül böreği, balkabaklı börek. Kırmızı 6-4 kazandı; hafta 2-2 berabere.",
    "name": "4. Takım Oyunu — Börekler",
    "winner": "Kırmızı"
   }
  ],
  "id": "2026-09-26",
  "immunity": {
   "detail": "45 dk, lipsos balığı ve sıfır atık malzemeleri. Sıralama: 1. Nilay, 2. Tolga, 3. Muhammed. Nilay 7. aday olarak Muhammed'i seçti.",
   "name": "Sıfır atık",
   "winner": "Elif Nilay Özgen"
  },
  "notes": [
   "Konsey (Mavi): Ayşe 8, Bahar 5, Tolgahan 3, Tolga 2, Emre 1, Buse 1.",
   "Sıfır atıkta 4. sıra ve iki tabak sahipsiz (Bahar/Tolgahan)."
  ],
  "pot": [
   "Recep Batur",
   "Armağan Kırant",
   "Eyüp Can Güneş",
   "Elif Nilay Özgen",
   "Enes Vardar",
   "Hasan Alp Karabacak",
   "Muhammed Yahya Haliloğlu",
   "Ayşe Nur İnal"
  ],
  "source": "transkript",
  "summary": "Yöresel börekler, 10 düello, Kırmızı 6-4 kazandı; hafta 2-2 berabere bitti. Bireysel dokunulmazlık Nilay'ın (sıfır atık); Muhammed ve Ayşe potaya gitti, pot 8 kişiyle tamamlandı.",
  "teams": {
   "blue": [
    "Şükran Boyraz",
    "Bahar Kaya",
    "Muhammed Yahya Haliloğlu",
    "Tolga Çakuş",
    "Elif Nilay Özgen",
    "Emre İrkilmez",
    "Eyüp Can Güneş",
    "Ayşe Nur İnal",
    "Tolgahan Özden",
    "Buse Baştan"
   ],
   "red": [
    "Şiringül Kaya",
    "Armağan Kırant",
    "Nurten Ocak Tamer",
    "Hasan Alp Karabacak",
    "Batuhan Nazikoğlu",
    "Enes Vardar",
    "Burçin Oğuz",
    "Recep Batur",
    "Kübra Satılmış",
    "Şadi Altınay"
   ]
  },
  "title": "4. Takım Oyunu — Börekler",
  "week": "7. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Şükran Boyraz",
   "red": "Şiringül Kaya"
  },
  "date": "25 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk, 11 yemek: soğan çorbası, kereviz, kaponata, kabak dolması, imam bayıldı, mücver, karnabahar steak, sebzeli tajin, parmigiana, sebzeli pilav, balkabaklı cheesecake. Mavi 8-3 kazandı.",
    "name": "Ödül oyunu — Sebzeli yemekler (takım etabı)",
    "winner": "Mavi"
   },
   {
    "detail": "30 dk, 10 Mavi yarışmacı. Sıralama: 1. Nilay, 2. Bahar, 3. Ayşe, 4. Muhammed, 5. Tolgahan. Nilay 100.000 TL kazandı.",
    "name": "Ödül oyunu — Bayramiç beyazı (bireysel etap)",
    "winner": "Elif Nilay Özgen"
   }
  ],
  "id": "2026-09-25",
  "immunity": null,
  "notes": [
   "Gecenin yemeği (takım etabı) net değil: Danilo+Mehmet Şef cheesecake, Somer Şef tajin dedi.",
   "Kerevizde Mavi aşçının ismi ASR'de bozuk.",
   "Emre markette Bayramiç beyazı boğazına kaçtı; Mehmet Şef müdahale etti, 1 dk ek süre verildi."
  ],
  "pot": [
   "Recep Batur",
   "Armağan Kırant",
   "Eyüp Can Güneş",
   "Elif Nilay Özgen",
   "Enes Vardar",
   "Hasan Alp Karabacak"
  ],
  "source": "transkript",
  "summary": "3. ödül oyunu (100.000 TL). Takım etabı sebze yemekleri: Mavi 8-3. Bireysel etap Bayramiç beyazı: Nilay kazandı, 100.000 TL aldı.",
  "teams": {
   "blue": [
    "Şükran Boyraz",
    "Bahar Kaya",
    "Muhammed Yahya Haliloğlu",
    "Tolga Çakuş",
    "Elif Nilay Özgen",
    "Emre İrkilmez",
    "Eyüp Can Güneş",
    "Ayşe Nur İnal",
    "Tolgahan Özden",
    "Buse Baştan"
   ],
   "red": [
    "Şiringül Kaya",
    "Armağan Kırant",
    "Nurten Ocak Tamer",
    "Hasan Alp Karabacak",
    "Batuhan Nazikoğlu",
    "Enes Vardar",
    "Burçin Oğuz",
    "Recep Batur",
    "Kübra Satılmış",
    "Şadi Altınay"
   ]
  },
  "title": "3. Ödül Oyunu — Sebze Yemekleri ve Bayramiç Beyazı",
  "week": "7. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [
   "Enes Vardar",
   "Hasan Alp Karabacak"
  ],
  "captains": {
   "blue": "Şükran Boyraz",
   "red": "Şiringül Kaya"
  },
  "date": "24 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "60 dk, 11 yemek: karalahana sarması, Akçaabat köftesi, mısır ekmeği + ayran, kaygana, fasulye diblesi, hamsi kuşu, Çayeli kuru fasulyesi, tavuklu siron, Rize kavurması + pilav, karalahana çorbası, pepeçura. Mavi 6-5 kazandı.",
    "name": "3. Takım Oyunu — Karadeniz",
    "winner": "Mavi"
   }
  ],
  "id": "2026-09-24",
  "immunity": {
   "detail": "30 dk. Sıralama: 1. Şiringül, 2. Burçin, 3. Armağan, 4. Recep. Şiringül 5. aday olarak Enes'i seçti (Enes kendisi istedi).",
   "name": "Şeftali tart tatin",
   "winner": "Şiringül Kaya"
  },
  "notes": [
   "Konsey (Kırmızı): Hasan Alp 5, Burçin 4, Nurten 4, Kübra 4, Şadi 2, Batuhan 1."
  ],
  "pot": [
   "Recep Batur",
   "Armağan Kırant",
   "Eyüp Can Güneş",
   "Elif Nilay Özgen",
   "Enes Vardar",
   "Hasan Alp Karabacak"
  ],
  "source": "transkript",
  "summary": "Karadeniz yemekleri, 11 yemek, Mavi 6-5 kazandı (hafta 2-1). Bireysel dokunulmazlık Şiringül'ün (şeftali tart tatin); Enes ve Hasan Alp potaya gitti.",
  "teams": {
   "blue": [
    "Şükran Boyraz",
    "Bahar Kaya",
    "Muhammed Yahya Haliloğlu",
    "Tolga Çakuş",
    "Elif Nilay Özgen",
    "Emre İrkilmez",
    "Eyüp Can Güneş",
    "Ayşe Nur İnal",
    "Tolgahan Özden",
    "Buse Baştan"
   ],
   "red": [
    "Şiringül Kaya",
    "Armağan Kırant",
    "Nurten Ocak Tamer",
    "Hasan Alp Karabacak",
    "Batuhan Nazikoğlu",
    "Enes Vardar",
    "Burçin Oğuz",
    "Recep Batur",
    "Kübra Satılmış",
    "Şadi Altınay"
   ]
  },
  "title": "3. Takım Oyunu — Karadeniz",
  "week": "7. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [
   "Eyüp Can Güneş",
   "Elif Nilay Özgen"
  ],
  "captains": {
   "blue": "Şükran Boyraz",
   "red": "Şiringül Kaya"
  },
  "date": "23 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "60 dk, 10 düello, 5-5 berabere. Emre, Muhammed ve Tolga tepsileri derin dondurucuya koydu (4 uyarıya rağmen); Şadi ihbar etti, görüntüler incelendi ve Mavi kural gereği kaybetti. Hafta skoru 1-1.",
    "name": "2. Takım Oyunu — Kazan Dibi",
    "winner": "Kırmızı"
   }
  ],
  "id": "2026-09-23",
  "immunity": {
   "detail": "30 dk, ilave şeker yok. Sıralama: 1. Bahar, 2. Ayşe, 3. Şükran. Bahar 3. aday olarak Eyüp Can'ı seçti.",
   "name": "Şekeri meyvelerden gelen tatlı",
   "winner": "Bahar Kaya"
  },
  "notes": [
   "Konsey (Mavi): Nilay 8, Muhammed 6, Tolga 4, Tolgahan 2.",
   "Mısır unlu helva yapan kişi bilinmiyor (muhtemelen Buse)."
  ],
  "pot": [
   "Recep Batur",
   "Armağan Kırant",
   "Eyüp Can Güneş",
   "Elif Nilay Özgen"
  ],
  "source": "transkript",
  "summary": "Kazan dibi 5-5 berabere bitti ama Mavi'nin derin dondurucu kural ihlali nedeniyle Kırmızı kazandı. Bireysel dokunulmazlık Bahar'ın; Eyüp Can ve Nilay potaya gitti.",
  "teams": {
   "blue": [
    "Şükran Boyraz",
    "Bahar Kaya",
    "Muhammed Yahya Haliloğlu",
    "Tolga Çakuş",
    "Elif Nilay Özgen",
    "Emre İrkilmez",
    "Eyüp Can Güneş",
    "Ayşe Nur İnal",
    "Tolgahan Özden",
    "Buse Baştan"
   ],
   "red": [
    "Şiringül Kaya",
    "Armağan Kırant",
    "Nurten Ocak Tamer",
    "Hasan Alp Karabacak",
    "Batuhan Nazikoğlu",
    "Enes Vardar",
    "Burçin Oğuz",
    "Recep Batur",
    "Kübra Satılmış",
    "Şadi Altınay"
   ]
  },
  "title": "2. Takım Oyunu — Kazan Dibi",
  "week": "7. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [
   "Recep Batur",
   "Armağan Kırant"
  ],
  "captains": {
   "blue": "Şükran Boyraz",
   "red": "Şiringül Kaya"
  },
  "date": "22 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk, 9 yemek: Beyran çorbası, Acılı atom, Cajun karides, Spicy ramen, Isot kebabı, Spaghetti all'assassina, Berbere tavuk güveci / Doro Wat, Rogan Josh, Acılı çikolatalı tart. Mavi 5-4 kazandı.",
    "name": "1. Takım Oyunu — Acı Dünya Mutfağı",
    "winner": "Mavi"
   }
  ],
  "id": "2026-09-22",
  "immunity": {
   "detail": "30 dk. Sıralama: 1. Burçin, 2. Enes, 3. Şadi, 4. Recep. Burçin 1. aday olarak Recep Batur'u seçti.",
   "name": "Köfteli İslim kebabı",
   "winner": "Burçin Oğuz"
  },
  "notes": [
   "Konsey (Kırmızı): Armağan 6, Enes 5, Şadi 5, Hasan Alp 2, Batuhan 1, Nurten 1.",
   "Cajun karides ve ramen kazananları skordan çıkarımla (orta güven)."
  ],
  "pot": [
   "Recep Batur",
   "Armağan Kırant"
  ],
  "source": "transkript",
  "summary": "Acı dünya mutfağı, 9 düello, Mavi 5-4 kazandı. Gecenin yemeği Emre'nin acılı çikolatalı tartı. Bireysel dokunulmazlık Burçin'in (köfteli İslim kebabı); Recep ve Armağan potaya gitti.",
  "teams": {
   "blue": [
    "Şükran Boyraz",
    "Bahar Kaya",
    "Muhammed Yahya Haliloğlu",
    "Tolga Çakuş",
    "Elif Nilay Özgen",
    "Emre İrkilmez",
    "Eyüp Can Güneş",
    "Ayşe Nur İnal",
    "Tolgahan Özden",
    "Buse Baştan"
   ],
   "red": [
    "Şiringül Kaya",
    "Armağan Kırant",
    "Nurten Ocak Tamer",
    "Hasan Alp Karabacak",
    "Batuhan Nazikoğlu",
    "Enes Vardar",
    "Burçin Oğuz",
    "Recep Batur",
    "Kübra Satılmış",
    "Şadi Altınay"
   ]
  },
  "title": "1. Takım Oyunu — Acı Dünya Mutfağı",
  "week": "7. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Şükran Boyraz",
   "red": "Şiringül Kaya"
  },
  "date": "21 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk, 3 adet lahmacun. Sıralama: 1. Şükran, 2. Eyüp Can, 4. Şadi, 5. Ayşe, 6. Tolgahan, 7. Hasan Alp. Bahar sıralamaya alınmadı (ceviz kabuğu).",
    "name": "Kaptanlık oyunu — Lahmacun",
    "winner": "Şükran Boyraz"
   }
  ],
  "id": "2026-09-21",
  "immunity": null,
  "notes": [
   "3. sıra [bulunamadı] — oval lahmacun yapan kişinin ismi transkriptte net değil.",
   "Buse Baştan'ın lahmacunu transkriptte anlatılmadı.",
   "Web 9+9 kişi listeler; transkript 10+10 gösterir (Buse ve Şadi webde eksik)."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "7. hafta kaptanlık oyunu: lahmacun (45 dk, 3 adet). Şükran Boyraz 1. olup Mavi kaptan oldu; Şiringül Kaya'yı Kırmızı kaptan seçti.",
  "teams": {
   "blue": [
    "Şükran Boyraz",
    "Bahar Kaya",
    "Muhammed Yahya Haliloğlu",
    "Tolga Çakuş",
    "Elif Nilay Özgen",
    "Emre İrkilmez",
    "Eyüp Can Güneş",
    "Ayşe Nur İnal",
    "Tolgahan Özden",
    "Buse Baştan"
   ],
   "red": [
    "Şiringül Kaya",
    "Armağan Kırant",
    "Nurten Ocak Tamer",
    "Hasan Alp Karabacak",
    "Batuhan Nazikoğlu",
    "Enes Vardar",
    "Burçin Oğuz",
    "Recep Batur",
    "Kübra Satılmış",
    "Şadi Altınay"
   ]
  },
  "title": "Kaptanlık — Lahmacun",
  "week": "7. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Bahar Kaya"
  },
  "date": "20 Eylül 2026",
  "eliminated": "Faruk Garip",
  "games": [
   {
    "detail": "Market 3 dk; pişirme süresi transkriptte söylenmedi. 8 yarışmacı; 1. Şiringül Kaya, 2. Nurten Ocak Tamer, 3. Şadi Altınay, 4. Tolga Çakuş geçti.",
    "name": "Tahin (1. tur)",
    "winner": "Şiringül Kaya"
   },
   {
    "detail": "Somer Şef (Greg Malouf tarifi); 50 dk; puanlama iç 5, hamur 3, salata 2. 1. Ayşe Nur İnal, 2. Tolgahan Özden, 3. Kübra Satılmış, 4. Faruk Garip elendi.",
    "name": "Ördek bastilla + Fas salatası (2. tur)",
    "winner": "Ayşe Nur İnal"
   }
  ],
  "id": "2026-09-20",
  "immunity": null,
  "notes": [
   "6. hafta potası transkripte göre 8 kişidir; brief/web DÜZELTME (5 kişi) ile çelişiyor — karar bekleniyor.",
   "1. tur pişirme süresi [bulunamadı] (yalnızca market 3 dk söylendi).",
   "2. tur 50 dk geçen süre olarak söylendi, duyurulan limit değil (orta güven).",
   "Karar anındaki 'veda eden Kübra' cümlesi ASR bozukluğudur; elenen Faruk'tur."
  ],
  "pot": [
   "Şiringül Kaya",
   "Tolgahan Özden",
   "Faruk Garip",
   "Şadi Altınay",
   "Tolga Çakuş",
   "Kübra Satılmış",
   "Nurten Ocak Tamer",
   "Ayşe Nur İnal"
  ],
  "source": "transkript",
  "summary": "6. hafta eleme gecesi. 1. tur tahin: 8 yarışmacı pişirdi; Şiringül 1., Nurten 2., Şadi 3., Tolga 4. olarak geçti. 2. turda Somer Şef'in ördek bastilla + Fas salatası yapıldı; Ayşe 1., Tolgahan 2., Kübra 3. oldu, Faruk Garip elendi.",
  "teams": {
   "blue": [
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Batuhan Nazikoğlu",
    "Ayşe Nur İnal",
    "Tolgahan Özden",
    "Şiringül Kaya",
    "Recep Batur",
    "Emre İrkilmez"
   ],
   "red": [
    "Bahar Kaya",
    "Elif Nilay Özgen",
    "Şükran Boyraz",
    "Tolga Çakuş",
    "Hasan Alp Karabacak",
    "Eyüp Can Güneş",
    "Burçin Oğuz",
    "Faruk Garip",
    "Kübra Satılmış",
    "Şadi Altınay"
   ]
  },
  "title": "Eleme — Tahin ve Ördek Bastilla; Faruk elendi",
  "week": "6. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Nurten Ocak Tamer (7. aday, Enes'in seçimi)",
   "Ayşe Nur İnal (8. aday, konsey 8 oy)"
  ],
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Bahar Kaya"
  },
  "date": "19 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk, tabakta 3 adet; Kırmızı 6–4 kazandı. Eyüp Can'ın şekerparesi günün tabağı.",
    "name": "Şekerpare",
    "winner": "Kırmızı takım"
   },
   {
    "detail": "30 dk; 1. Enes Vardar, 2. Ayşe Nur İnal, 3. Muhammed Yahya Haliloğlu, 4. Armağan Kırant.",
    "name": "Sıfır atık (bireysel dokunulmazlık)",
    "winner": "Enes Vardar"
   }
  ],
  "id": "2026-09-19",
  "immunity": {
   "detail": "30 dk; kuzu sırt/yürek, siyah pirinç, mürdüm eriği, armut, kabak, fındık, rezene, otlu peynir, çipotle. 1. Enes, 2. Ayşe, 3. Muhammed, 4. Armağan (4. sıra orta güven).",
   "name": "Sıfır atık",
   "winner": "Enes Vardar"
  },
  "notes": [
   "Dokunulmazlık 4.sü Armağan (isim ASR'da bozuk, orta güven).",
   "Tolgahan Özden'in dokunulmazlık yemeği transkriptte yakalanamadı.",
   "Konsey toplamı 18 oy (9 seçmen × 2)."
  ],
  "pot": [
   "Şiringül Kaya",
   "Tolgahan Özden",
   "Faruk Garip",
   "Şadi Altınay",
   "Tolga Çakuş",
   "Kübra Satılmış",
   "Nurten Ocak Tamer",
   "Ayşe Nur İnal"
  ],
  "source": "transkript",
  "summary": "Şekerpare takım oyununu Kırmızı 6–4 kazandı; hafta 2–2 berabere bitti (sezonda ilk). Sıfır atık dokunulmazlığını Enes Vardar kazandı, Nurten'i seçti; konseyde Ayşe 8 oyla 8. aday oldu.",
  "teams": {
   "blue": [
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Batuhan Nazikoğlu",
    "Ayşe Nur İnal",
    "Tolgahan Özden",
    "Şiringül Kaya",
    "Recep Batur",
    "Emre İrkilmez"
   ],
   "red": [
    "Bahar Kaya",
    "Elif Nilay Özgen",
    "Şükran Boyraz",
    "Tolga Çakuş",
    "Hasan Alp Karabacak",
    "Eyüp Can Güneş",
    "Burçin Oğuz",
    "Faruk Garip",
    "Kübra Satılmış",
    "Şadi Altınay"
   ]
  },
  "title": "Şekerpare Takım Oyunu ve Sıfır Atık Dokunulmazlığı",
  "week": "6. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [
   "Tolga Çakuş (5. aday, Burçin'in seçimi)",
   "Kübra Satılmış (6. aday, konsey beraberliğinde kaptan seçimi)"
  ],
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Bahar Kaya"
  },
  "date": "18 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk, 9 yemek; Mavi 6–3 kazandı.",
    "name": "80'ler yemekleri",
    "winner": "Mavi takım"
   }
  ],
  "id": "2026-09-18",
  "immunity": {
   "detail": "30 dk, 3 adet + püre; 1. Burçin, 2. [bulunamadı], 3. Tolga, 4. Şükran. Faruk +3 dk ek süre aldı.",
   "name": "Kadınbudu köfte",
   "winner": "Burçin Oğuz"
  },
  "notes": [
   "Dokunulmazlık 2.si transkriptte adlandırılmadı.",
   "Tolga, Burçin'in seçimini 1. haftanın intikamı saydı."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "80'ler yemekleri takım oyununu Mavi 6–3 kazandı; Tolgahan'ın portakallı ördeği gecenin yemeği oldu. Kadınbudu köfte dokunulmazlığını Burçin Oğuz kazandı, Tolga'yı seçti; konseyde Kübra ve Eyüp Can 6–6 berabere kaldı, kaptan Bahar Kübra'yı seçti.",
  "teams": {
   "blue": [
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Batuhan Nazikoğlu",
    "Ayşe Nur İnal",
    "Tolgahan Özden",
    "Şiringül Kaya",
    "Recep Batur",
    "Emre İrkilmez"
   ],
   "red": [
    "Bahar Kaya",
    "Elif Nilay Özgen",
    "Şükran Boyraz",
    "Tolga Çakuş",
    "Hasan Alp Karabacak",
    "Eyüp Can Güneş",
    "Burçin Oğuz",
    "Faruk Garip",
    "Kübra Satılmış",
    "Şadi Altınay"
   ]
  },
  "title": "80'ler Yemekleri ve Kadınbudu Köfte Dokunulmazlığı",
  "week": "6. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Bahar Kaya"
  },
  "date": "17 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "60 dk, çiftler; 5 burger türü (Klasik cheeseburger, Chili, Simple, White, Old School). Çoğu çiftin türü bilinmiyor.",
    "name": "Smash Burger (1. tur)",
    "winner": null
   },
   {
    "detail": "30 dk, 10 finalist; 1. Tolga Çakuş, 2. Tolgahan Özden (orta güven), 3. Ayşe Nur İnal, 4. Muhammed Yahya Haliloğlu.",
    "name": "Cennet çamuru (final)",
    "winner": "Tolga Çakuş"
   }
  ],
  "id": "2026-09-17",
  "immunity": null,
  "notes": [
   "Şadi–Recep düello galibi '6-2' skorundan çıkarıldı (orta güven).",
   "Cennet çamuru 2.si Tolgahan (orta güven).",
   "Emre tabağı yetiştiremedi; ceza: ertesi gün herkese burger pişirecek."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "Ödül oyunu: 1. turda Serhat Doğramacı smash burger çiftler halinde pişirildi (Mavi 7, Kırmızı 3 finale çıktı); finalde Cennet çamuru yapıldı, Tolga Çakuş kazandı ve 100.000 TL hediye çeki aldı.",
  "teams": {
   "blue": [
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Batuhan Nazikoğlu",
    "Ayşe Nur İnal",
    "Tolgahan Özden",
    "Şiringül Kaya",
    "Recep Batur",
    "Emre İrkilmez"
   ],
   "red": [
    "Bahar Kaya",
    "Elif Nilay Özgen",
    "Şükran Boyraz",
    "Tolga Çakuş",
    "Hasan Alp Karabacak",
    "Eyüp Can Güneş",
    "Burçin Oğuz",
    "Faruk Garip",
    "Kübra Satılmış",
    "Şadi Altınay"
   ]
  },
  "title": "Ödül Oyunu — Smash Burger ve Cennet Çamuru",
  "week": "6. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [
   "Faruk Garip (3. aday, Kübra'nın seçimi)",
   "Şadi Altınay (4. aday, konsey beraberliğinde kaptan seçimi)"
  ],
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Bahar Kaya"
  },
  "date": "16 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk, 10 mantı türü; Mavi 8–2 kazandı.",
    "name": "Mantılar (düello)",
    "winner": "Mavi takım"
   }
  ],
  "id": "2026-09-16",
  "immunity": {
   "detail": "30 dk; 1. Kübra ('Hatasız bir tabak'), 2. Hasan Alp, 3. Nilay. Bahar süre bitiminde tabağa dokunduğu için değerlendirilmedi.",
   "name": "Cafe de Paris soslu antrikot",
   "winner": "Kübra Satılmış"
  },
  "notes": [
   "Faruk'un iki oyu iptal edildi — yarışmada ilk oy iptali.",
   "Şadi, Bahar/Şükran'ın oyları organize ettiğini iddia etti; 17 Eylül'de görüntüler incelendi, kanıt bulunamadı."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "Mantılar düellosunu Mavi 8–2 kazandı. Cafe de Paris soslu antrikot dokunulmazlığını Kübra Satılmış kazandı, Faruk'u seçti; konseyde Şadi ve Şükran 7–7 berabere kaldı, Faruk'un oy değiştirme nedeniyle iki oyu iptal edildi, kaptan Bahar Şadi'yi seçti.",
  "teams": {
   "blue": [
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Batuhan Nazikoğlu",
    "Ayşe Nur İnal",
    "Tolgahan Özden",
    "Şiringül Kaya",
    "Recep Batur",
    "Emre İrkilmez"
   ],
   "red": [
    "Bahar Kaya",
    "Elif Nilay Özgen",
    "Şükran Boyraz",
    "Tolga Çakuş",
    "Hasan Alp Karabacak",
    "Eyüp Can Güneş",
    "Burçin Oğuz",
    "Faruk Garip",
    "Kübra Satılmış",
    "Şadi Altınay"
   ]
  },
  "title": "Mantılar Düellosu ve Antrikot Dokunulmazlığı",
  "week": "6. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [
   "Şiringül Kaya (1. aday, Emre'nin seçimi)",
   "Tolgahan Özden (2. aday, konsey 9 oy)"
  ],
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Bahar Kaya"
  },
  "date": "15 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "60 dk, 9 yemek; Kırmızı 5–3 kazandı. Baget düellosunda puan verilmedi (iki tabak da çiğ).",
    "name": "Tavuk menüsü",
    "winner": "Kırmızı takım"
   }
  ],
  "id": "2026-09-15",
  "immunity": {
   "detail": "45 dk; 1. Emre ('aklımda kalan en iyi tatlılardan biri'), 2. Enes, 3. Armağan, 4. Ayşe. Şiringül değerlendirilmedi (süre sonrası sifonu blast chiller'a koydu).",
   "name": "Orman meyveleri",
   "winner": "Emre İrkilmez"
  },
  "notes": [
   "Konsey toplamı 19 oy; ara sayımlar transkriptte tutarsız (sonuç kesin).",
   "Nilay'ın galantin farsı lavaboya düştü; Şadi su tuttu."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "Tavuk menüsü takım oyununu Kırmızı 5–3 kazandı; Tolga'nın şinitzeli gecenin yemeği oldu. Orman meyveleri dokunulmazlığını Emre İrkilmez kazandı, Şiringül'ü seçti; konseyde Tolgahan 9 oyla 2. aday oldu.",
  "teams": {
   "blue": [
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Batuhan Nazikoğlu",
    "Ayşe Nur İnal",
    "Tolgahan Özden",
    "Şiringül Kaya",
    "Recep Batur",
    "Emre İrkilmez"
   ],
   "red": [
    "Bahar Kaya",
    "Elif Nilay Özgen",
    "Şükran Boyraz",
    "Tolga Çakuş",
    "Hasan Alp Karabacak",
    "Eyüp Can Güneş",
    "Burçin Oğuz",
    "Faruk Garip",
    "Kübra Satılmış",
    "Şadi Altınay"
   ]
  },
  "title": "Tavuk Menüsü ve Orman Meyveleri Dokunulmazlığı",
  "week": "6. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Armağan Kırant",
   "red": "Bahar Kaya"
  },
  "date": "14 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "60 dk, 25 adet; 1. Armağan Kırant, 2. Enes Vardar, 3. Emre İrkilmez, 4. Bahar Kaya, 5. Kübra Satılmış, 6. Şiringül Kaya, 7. Hasan Alp Karabacak, 8. Nurten Ocak Tamer.",
    "name": "Profiterol (kaptanlık)",
    "winner": "Armağan Kırant"
   }
  ],
  "id": "2026-09-14",
  "immunity": null,
  "notes": [
   "Muhammed ve Tolgahan tamamlayamadı; Tolga'nın sayısı yetmedi; Faruk yanlış tarifle yaptı.",
   "Faruk Garip 5. yedek olarak yarışmacı oylarıyla ana kadroya giren ilk yedek; Buse Baştan sıradaki yedek (Instagram oylaması)."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "Kaptanlık oyunu profiterol (60 dk, 25 adet): Armağan Kırant 1. olarak Mavi kaptan oldu, Bahar Kaya'yı Kırmızı kaptan seçti; takımlar kuruldu. Açılışta Cansu'nun elendiği ve Faruk'un 5. yedek olarak girdiği duyuruldu.",
  "teams": {
   "blue": [
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Enes Vardar",
    "Batuhan Nazikoğlu",
    "Ayşe Nur İnal",
    "Tolgahan Özden",
    "Şiringül Kaya",
    "Recep Batur",
    "Emre İrkilmez"
   ],
   "red": [
    "Bahar Kaya",
    "Elif Nilay Özgen",
    "Şükran Boyraz",
    "Tolga Çakuş",
    "Hasan Alp Karabacak",
    "Eyüp Can Güneş",
    "Burçin Oğuz",
    "Faruk Garip",
    "Kübra Satılmış",
    "Şadi Altınay"
   ]
  },
  "title": "Kaptanlık — Profiterol",
  "week": "6. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Şadi Altınay"
  },
  "date": "13 Eylül 2026",
  "eliminated": "Cansu Şöhret",
  "games": [
   {
    "detail": "45 dk, market 3 dk; 1. Armağan Kırant, 2. Elif Nilay Özgen, 3. Şadi Altınay, 4. Tolgahan Özden geçti. Recep Batur yemek çıkaramadı.",
    "name": "Mürdüm eriği (1. tur)",
    "winner": "Armağan Kırant"
   },
   {
    "detail": "Danilo Şef; 45 dk; puanlama et 3, sos 3, püre 2, köpük 1, görsel 1. 1. Batuhan Nazikoğlu, 2. Recep Batur, 3. Emre İrkilmez, 4. Cansu Şöhret elendi.",
    "name": "Filetto di manzo con purè di patate (2. tur)",
    "winner": "Batuhan Nazikoğlu"
   }
  ],
  "id": "2026-09-13",
  "immunity": null,
  "notes": [
   "5. hafta potası transkripte göre 8 kişidir (webdeki 6 vs 8 çelişkisi çözüldü).",
   "Batuhan'ın 1. tur yemeğinin adı ASR'da bozuk ('dil balığı', orta güven).",
   "Bir şef Batuhan'ın balığındaki iki kılçığı yuttu."
  ],
  "pot": [
   "Cansu Şöhret",
   "Elif Nilay Özgen",
   "Tolgahan Özden",
   "Emre İrkilmez",
   "Recep Batur",
   "Şadi Altınay",
   "Batuhan Nazikoğlu",
   "Armağan Kırant"
  ],
  "source": "transkript",
  "summary": "5. hafta eleme gecesi. 1. tur mürdüm eriği: Armağan 1., Nilay 2., Şadi 3., Tolgahan 4. olarak geçti; Recep yemek çıkaramadı. 2. turda Danilo Şef'in filetto di manzo con purè di patate yemeği yapıldı; Batuhan 1., Recep 2., Emre 3. oldu, Cansu Şöhret elendi.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Bahar Kaya",
    "Şükran Boyraz",
    "Cansu Şöhret",
    "Şiringül Kaya",
    "Elif Nilay Özgen",
    "Kübra Satılmış",
    "Burçin Oğuz",
    "Nurten Ocak Tamer",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Şadi Altınay",
    "Eyüp Can Güneş",
    "Tolgahan Özden",
    "Emre İrkilmez",
    "Enes Vardar",
    "Muhammed Yahya Haliloğlu",
    "Hasan Alp Karabacak",
    "Recep Batur",
    "Armağan Kırant",
    "Batuhan Nazikoğlu"
   ]
  },
  "title": "Eleme — Mürdüm Eriği ve Filetto di Manzo; Cansu elendi",
  "week": "5. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Batuhan Nazikoğlu (7. aday, Hasan Alp'in seçimi)",
   "Armağan Kırant (8. aday, konsey 8 oy)"
  ],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Şadi Altınay"
  },
  "date": "12 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "60 dk; Mavi 5–4 kazandı. Hasan Alp–Şiringül düellosunda puan verilmedi.",
    "name": "Perde Pilavı",
    "winner": "Mavi takım"
   }
  ],
  "id": "2026-09-12",
  "immunity": {
   "detail": "30 dk; tavuk göğsü, ricotta, panko, portakal, sarı mercimek, yoğurt, susam yağı, ceviz, beyaz lahana, beyaz üzüm suyu, limon otu. 1. Hasan Alp, 2. Muhammed, 3. Şadi, 4. Armağan (orta güven).",
   "name": "Sıfır atık",
   "winner": "Hasan Alp Karabacak"
  },
  "notes": [
   "7. düello galip anonsu ASR'da bozuk; skor akışına göre Nurten (orta güven).",
   "Dokunulmazlık 4.sü Armağan (orta güven).",
   "Emre'nin konsey oyları [bulunamadı]; Şadi'nin ikinci oyu belirsiz.",
   "'6 kişilik grup' ve 'sevgi skalası' tartışması; Şadi tuz fırlatma talimatını itiraf etti."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "Perde pilavı takım oyununu Mavi 5–4 kazandı; hafta 3–1 Mavi (sezonda ilk geri dönüş). Sıfır atık dokunulmazlığını Hasan Alp Karabacak kazandı, Batuhan'ı seçti; konseyde Armağan 8 oyla 8. aday oldu.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Bahar Kaya",
    "Şükran Boyraz",
    "Cansu Şöhret",
    "Şiringül Kaya",
    "Elif Nilay Özgen",
    "Kübra Satılmış",
    "Burçin Oğuz",
    "Nurten Ocak Tamer",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Şadi Altınay",
    "Eyüp Can Güneş",
    "Tolgahan Özden",
    "Emre İrkilmez",
    "Enes Vardar",
    "Muhammed Yahya Haliloğlu",
    "Hasan Alp Karabacak",
    "Recep Batur",
    "Armağan Kırant",
    "Batuhan Nazikoğlu"
   ]
  },
  "title": "Perde Pilavı ve Sıfır Atık Dokunulmazlığı",
  "week": "5. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [
   "Recep Batur (5. aday, Batuhan'ın seçimi)",
   "Şadi Altınay (6. aday, konsey 6 oy)"
  ],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Şadi Altınay"
  },
  "date": "11 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk, 9 yemek; Mavi 5–2 kazandı. Kare Kare ve Dulce de Coco düellolarında puan verilmedi.",
    "name": "Hindistan cevizi yemekleri",
    "winner": "Mavi takım"
   }
  ],
  "id": "2026-09-11",
  "immunity": {
   "detail": "35 dk (Diyarbakır); 1. Batuhan ('Üçümüzün de birincisi'), 2. Armağan (orta güven), 3. Eyüp Can (orta güven).",
   "name": "Patlıcan Meftunesi",
   "winner": "Batuhan Nazikoğlu"
  },
  "notes": [
   "Ön oyun hindistan cevizi açma yarışını Kırmızı kazandı (mini oyun, takım oyunu değil).",
   "Armağan bugün üç yemek yaptı.",
   "Konsey toplamı 19 oy; bir oy kayıp/açıklanamadı.",
   "Şadi eve telefon soktuğunu itiraf etti; yaptırım uygulanacağı söylendi."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "Hindistan cevizi yemekleri takım oyununu Mavi 5–2 kazandı; Bahar'ın balık köri gecenin yemeği oldu. Patlıcan meftunesi dokunulmazlığını Batuhan Nazikoğlu kazandı, Recep'i seçti; konseyde Şadi 6 oyla 6. aday oldu.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Bahar Kaya",
    "Şükran Boyraz",
    "Cansu Şöhret",
    "Şiringül Kaya",
    "Elif Nilay Özgen",
    "Kübra Satılmış",
    "Burçin Oğuz",
    "Nurten Ocak Tamer",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Şadi Altınay",
    "Eyüp Can Güneş",
    "Tolgahan Özden",
    "Emre İrkilmez",
    "Enes Vardar",
    "Muhammed Yahya Haliloğlu",
    "Hasan Alp Karabacak",
    "Recep Batur",
    "Armağan Kırant",
    "Batuhan Nazikoğlu"
   ]
  },
  "title": "Hindistan Cevizi Yemekleri ve Patlıcan Meftunesi Dokunulmazlığı",
  "week": "5. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [
   "Tolgahan Özden (3. aday, Muhammed'in seçimi)",
   "Emre İrkilmez (4. aday, konsey 7 oy)"
  ],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Şadi Altınay"
  },
  "date": "10 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk, 10 pide türü; Mavi 9–1 kazandı.",
    "name": "Pideler",
    "winner": "Mavi takım"
   }
  ],
  "id": "2026-09-10",
  "immunity": {
   "detail": "30 dk; 1. Muhammed, 2. Hasan Alp, 3. Recep. ('3. dokunulmazlık' ifadesi orta güven.)",
   "name": "Kızılcık",
   "winner": "Muhammed Yahya Haliloğlu"
  },
  "notes": [
   "10. düello galibi Burçin ve 'gecenin pidesi' (orta güven).",
   "Bahar süre bitiminde Muhammed'e pidesinden tattırdı (yasak, uyarı aldı).",
   "8 Eylül konsey sayıları tartışması ep059'a aittir; web kaydıyla çelişiyor gibi — burada iddia edilmedi."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "Pideler takım oyununu Mavi 9–1 kazandı (rekor skor). Kızılcık dokunulmazlığını Muhammed Yahya Haliloğlu kazandı, Tolgahan'ı seçti; konseyde Emre 7 oyla 4. aday oldu.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Bahar Kaya",
    "Şükran Boyraz",
    "Cansu Şöhret",
    "Şiringül Kaya",
    "Elif Nilay Özgen",
    "Kübra Satılmış",
    "Burçin Oğuz",
    "Nurten Ocak Tamer",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Şadi Altınay",
    "Eyüp Can Güneş",
    "Tolgahan Özden",
    "Emre İrkilmez",
    "Enes Vardar",
    "Muhammed Yahya Haliloğlu",
    "Hasan Alp Karabacak",
    "Recep Batur",
    "Armağan Kırant",
    "Batuhan Nazikoğlu"
   ]
  },
  "title": "Pideler ve Kızılcık Dokunulmazlığı",
  "week": "5. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Şadi Altınay"
  },
  "date": "9 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "45 dk, 9 yemek; oyun ortasında iki takım masa değiştirdi. Kırmızı 5–4 kazandı.",
    "name": "Ege yemekleri (1. tur)",
    "winner": "Kırmızı takım"
   },
   {
    "detail": "30 dk, yalnızca Kırmızı (10 yarışmacı); 1. Tolgahan Özden, 2. Eyüp Can Güneş, 3. Batuhan Nazikoğlu. Ödülün niteliği transkriptte adlandırılmadı.",
    "name": "Chili con carne (2. tur)",
    "winner": "Tolgahan Özden"
   }
  ],
  "id": "2026-09-09",
  "immunity": null,
  "notes": [
   "Keşkek galibi Mavi (orta güven), lor tatlısı galibi Kırmızı (orta güven — final skordan çıkarım).",
   "2. tur sunumlarından 2'sinin sunucusu eleştiriye dayalı atandı (orta güven).",
   "Ödülün niteliği [bulunamadı].",
   "Yusuf Usta (Akhisar) vefatı anıldı."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "Ödül oyunu: 1. turda Ege yemekleri pişirildi, oyun ortasında istasyon değişimi yapıldı; Kırmızı 5–4 kazandı. 2. turda (yalnızca Kırmızı) chili con carne yapıldı; Tolgahan Özden kazandı, Eyüp Can 2., Batuhan 3. oldu.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Bahar Kaya",
    "Şükran Boyraz",
    "Cansu Şöhret",
    "Şiringül Kaya",
    "Elif Nilay Özgen",
    "Kübra Satılmış",
    "Burçin Oğuz",
    "Nurten Ocak Tamer",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Şadi Altınay",
    "Eyüp Can Güneş",
    "Tolgahan Özden",
    "Emre İrkilmez",
    "Enes Vardar",
    "Muhammed Yahya Haliloğlu",
    "Hasan Alp Karabacak",
    "Recep Batur",
    "Armağan Kırant",
    "Batuhan Nazikoğlu"
   ]
  },
  "title": "Ödül Oyunu — Ege Yemekleri ve Chili con Carne",
  "week": "5. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [
   "Cansu Şöhret",
   "Elif Nilay Özgen"
  ],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Şadi Altınay"
  },
  "date": "8 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "9 yemek: Balık Ekmek, Balık Çorbası, Levrek Marin, Palamut Pilaki, Mantarlı Karides Güveç, Hamsi Tava, Kırlangıç Buğulama, Kalamar Tava, Kofana Izgara. Süre transkriptte duyurulmadı (45 dk çıkarımı, orta güven).",
    "name": "Balık restoranı yemekleri",
    "winner": "Kırmızı (6-3)"
   }
  ],
  "id": "2026-09-08",
  "immunity": {
   "detail": "Kaybeden Mavi takımın dokunulmazlığı; süre [bulunamadı]. Bahar 'en ipeksi, en kıvamında' helvayla kazandı.",
   "name": "Helva-i Hakani",
   "winner": "Bahar Kaya"
  },
  "notes": [
   "Balık çorbası kazanan adı ASR bozuk ('Akemey' — Recep çıkarımı, orta güven).",
   "Kırlangıç buğulama aşçıları net değil (Bahar? / Hasan Alp?, düşük güven) — yemek satırı yok.",
   "Gecenin yemeğinde şefler bölündü, uzlaşı yok.",
   "Cansu'nun 'gruplaşma' iddiası ve Şadi'nin turşu suyu tartışması yaşandı."
  ],
  "pot": [
   "Cansu Şöhret",
   "Elif Nilay Özgen"
  ],
  "source": "transkript",
  "summary": "5. hafta 1. takım oyunu: klasik balık restoranı yemekleri, 9 düello. Kırmızı 6-3 kazandı (Balık ekmek Mavi; Balık çorbası, Levrek marin, Palamut pilaki, Hamsi tava, Kırlangıç buğulama, Kofana ızgara Kırmızı; Kalamar tava, Mantarlı karides güveç Mavi). Gecenin yemeğinde şefler bölündü (pilaki / hamsi), uzlaşı yok. Dokunulmazlık: Helva-i Hakani — Bahar kazandı, Cansu'yu potaya gönderdi; konseyde Nilay 8 oyla 2. aday oldu.",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Bahar Kaya",
    "Şükran Boyraz",
    "Burçin Oğuz",
    "Kübra Satılmış",
    "Nurten Ocak Tamer",
    "Şiringül Kaya",
    "Cansu Şöhret",
    "Elif Nilay Özgen",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Şadi Altınay",
    "Eyüp Can Güneş",
    "Tolgahan Özden",
    "Hasan Alp Karabacak",
    "Emre İrkilmez",
    "Recep Batur",
    "Muhammed Yahya Haliloğlu",
    "Enes Vardar",
    "Armağan Kırant",
    "Batuhan Nazikoğlu"
   ]
  },
  "title": "Balık restoranı yemekleri — Kırmızı 6-3 kazandı",
  "week": "5. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Tolga Çakuş",
   "red": "Şadi Altınay"
  },
  "date": "7 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Kaptanlık oyunu, 45 dk. İlk 5: 1. Tolga Çakuş, 2. Muhammed, 3. Ayşe, 4. Armağan, 5. Şadi.",
    "name": "Kayseri yağlaması",
    "winner": "Tolga Çakuş (Mavi kaptan)"
   }
  ],
  "id": "2026-09-07",
  "immunity": null,
  "notes": [
   "Faruk Garip yarışmacı oyuyla (6 oy) ana kadroya girdi; Buse halk oylamasına kaldı.",
   "Koray transkriptte hiç geçmiyor — kaptanlığa katılmadı, nedeni bilinmiyor.",
   "Kübra, Nilay, Faruk ve Şükran'ın tadım bölümü transkriptte yok.",
   "Eyüp Can, Şadi'nin takımına ilk seçilmesine isyan etti."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "5. hafta kaptanlık: Kayseri yağlaması, 45 dk. Tolga Çakuş 1. oldu, Mavi kaptan seçildi; Şadi Altınay'ı Kırmızı kaptan seçti. Bölüm başında yedek oylaması: Faruk Garip 6 oyla ana kadroya girdi (Buse 4, Hami Efe 4, Asuman 3, Olabi 2, Esra 1).",
  "teams": {
   "blue": [
    "Tolga Çakuş",
    "Bahar Kaya",
    "Şükran Boyraz",
    "Burçin Oğuz",
    "Kübra Satılmış",
    "Nurten Ocak Tamer",
    "Şiringül Kaya",
    "Cansu Şöhret",
    "Elif Nilay Özgen",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Şadi Altınay",
    "Eyüp Can Güneş",
    "Tolgahan Özden",
    "Hasan Alp Karabacak",
    "Emre İrkilmez",
    "Recep Batur",
    "Muhammed Yahya Haliloğlu",
    "Enes Vardar",
    "Armağan Kırant",
    "Batuhan Nazikoğlu"
   ]
  },
  "title": "Kaptanlık: Kayseri yağlaması — Tolga Mavi kaptan oldu",
  "week": "5. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Eyüp Can Güneş",
   "red": "Cansu Şöhret"
  },
  "date": "6 Eylül 2026",
  "eliminated": "Koray Saygı",
  "games": [
   {
    "detail": "Tur 1: Milas yağlı, memecik, Edremit yeşil, domat, gemlik siyah, halhal zeytini. Süre duyurulmadı. Kurtulan 4: Muhammed, Şadi, Şükran, Nurten.",
    "name": "Zeytin yaratıcılık",
    "winner": "Muhammed Yahya Haliloğlu (Tur 1 birincisi)"
   },
   {
    "detail": "Tur 2, 55 dk, 10 puanlık sistem. 1. Cansu, 2. Şiringül, 3. Emre, 4. Koray.",
    "name": "Mehmet Şef imza tabağı (deniz ürünleri + patlıcan)",
    "winner": "Cansu Şöhret"
   }
  ],
  "id": "2026-09-06",
  "immunity": null,
  "notes": [
   "Şadi bir gün önce göz ameliyatı geçirmiş, tek gözle 45 dk'da yemek çıkardı.",
   "'Bu oyunu kazananı Koray' cümlesi veda montajına aittir (ana-kadro seçimi geri dönüşü), bu bölümün oyunu değil.",
   "Şükran–Muhammed barışması yaşandı."
  ],
  "pot": [
   "Muhammed Yahya Haliloğlu",
   "Koray Saygı",
   "Şükran Boyraz",
   "Emre İrkilmez",
   "Şadi Altınay",
   "Cansu Şöhret",
   "Şiringül Kaya",
   "Nurten Ocak Tamer"
  ],
  "source": "transkript",
  "summary": "4. hafta eleme. Tur 1 zeytin yaratıcılık: Muhammed, Şadi, Şükran, Nurten yukarı çıktı; Cansu, Koray, Şiringül, Emre 2. tura kaldı. Tur 2 Mehmet Şef imza tabağı (deniz ürünleri + patlıcan, 55 dk): 1. Cansu, 2. Şiringül, 3. Emre, 4. Koray — Koray Saygı elendi (final Emre vs Koray).",
  "teams": {
   "blue": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Elif Nilay Özgen",
    "Tolga Çakuş",
    "Hasan Alp Karabacak",
    "Enes Vardar",
    "Burçin Oğuz",
    "Kübra Satılmış",
    "Şiringül Kaya"
   ],
   "red": [
    "Cansu Şöhret",
    "Emre İrkilmez",
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Batuhan Nazikoğlu",
    "Koray Saygı",
    "Şükran Boyraz",
    "Ayşe Nur İnal",
    "Recep Batur",
    "Şadi Altınay"
   ]
  },
  "title": "Eleme — Koray Saygı elendi",
  "week": "4. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Şiringül Kaya",
   "Nurten Ocak Tamer"
  ],
  "captains": {
   "blue": "Eyüp Can Güneş",
   "red": "Cansu Şöhret"
  },
  "date": "4 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "5 yemek: Soğuk Ayran Aşı Çorbası, Zeytinyağlı Enginar, Sebzeli Talaş Böreği, İzmir Köfte + Pirinç Pilavı, Vişneli Muhallebi. 50 dk + 5 dk uzatma. 9 misafir jüri, her yemek 9 oy.",
    "name": "Darülaceze menüsü",
    "winner": "Kırmızı (24-21)"
   }
  ],
  "id": "2026-09-04",
  "immunity": {
   "detail": "30 dk. Final 4: Burçin, Hasan Alp, Şiringül, Nilay. Hasan Alp 'beşamelli tavuklu' tabakla kazandı (yemek adı ASR'da 'sandal sefası', düşük güven).",
   "name": "Sıfır atık yaratıcılık",
   "winner": "Hasan Alp Karabacak"
  },
  "notes": [
   "Web kaydının '3-0'ı ilk 3 oyun sonrası liderliktir; hafta Mavi 3-1 bitti.",
   "İzmir köfte aşçıları net değil — yemek satırı yok.",
   "Enginar Kırmızı aşçısı [bulunamadı].",
   "Enes vs Şiringül '4. jüri' tartışması; Şadi yalnızca patates soydu."
  ],
  "pot": [
   "Muhammed Yahya Haliloğlu",
   "Koray Saygı",
   "Şükran Boyraz",
   "Emre İrkilmez",
   "Şadi Altınay",
   "Cansu Şöhret",
   "Şiringül Kaya",
   "Nurten Ocak Tamer"
  ],
  "source": "transkript",
  "summary": "4. hafta 3. takım oyunu: Darülaceze dış çekim, 9 misafir jüri, 5 yemek, toplam 45 oy. Kırmızı 24-21 kazandı (Çorba Mavi 5-3, Enginar Kırmızı 8-1, Talaş böreği Mavi 8-1, İzmir köfte Kırmızı 5-1, Vişneli muhallebi Kırmızı). Hafta skoru Mavi 3-1. Dokunulmazlık: sıfır atık yaratıcılık — Hasan Alp kazandı, Şiringül'ü gönderdi; konseyde Nurten 8 oyla son aday oldu.",
  "teams": {
   "blue": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Elif Nilay Özgen",
    "Tolga Çakuş",
    "Hasan Alp Karabacak",
    "Enes Vardar",
    "Burçin Oğuz",
    "Kübra Satılmış",
    "Şiringül Kaya"
   ],
   "red": [
    "Cansu Şöhret",
    "Emre İrkilmez",
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Batuhan Nazikoğlu",
    "Koray Saygı",
    "Şükran Boyraz",
    "Ayşe Nur İnal",
    "Recep Batur",
    "Şadi Altınay"
   ]
  },
  "title": "Darülaceze dış çekim — Kırmızı 24-21 kazandı",
  "week": "4. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [
   "Şadi Altınay",
   "Cansu Şöhret"
  ],
  "captains": {
   "blue": "Eyüp Can Güneş",
   "red": "Cansu Şöhret"
  },
  "date": "3 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "10 yemek: Banana Bread, Dolgulu Kek, Altın Turta, İzmir Bombası, Muffin, Krep, Pancake, Cookie, Krapfen, Waffle. 1 saat. Kırmızı 4 yemeği yapamadı/eksik yaptı.",
    "name": "Çikolatalı hamur işleri",
    "winner": "Mavi (6-4)"
   }
  ],
  "id": "2026-09-03",
  "immunity": {
   "detail": "Süre [bulunamadı]. Final 2: Ayşe + Recep. Ayşe haftanın 3. dokunulmazlığını kazandı.",
   "name": "Cubano sandviç",
   "winner": "Ayşe Nur İnal"
  },
  "notes": [
   "Şeflerin en beğendiği 5 tatlı: 1. muffin (Şükran), 2. cookie (Bahar), 3. krapfen (Enes), 4. waffle (Batuhan), 5. banana bread (Koray).",
   "Konsey final: Cansu 7, Recep 6, Batuhan 4, Armağan 1.",
   "Şadi–Ayşe güven tartışması ve Şadi'nin 'hakkımı helal etmiyorum' çıkışı yaşandı.",
   "Ertesi gün ilk dış çekim (Darülaceze) duyuruldu."
  ],
  "pot": [
   "Muhammed Yahya Haliloğlu",
   "Koray Saygı",
   "Şükran Boyraz",
   "Emre İrkilmez",
   "Şadi Altınay",
   "Cansu Şöhret"
  ],
  "source": "transkript",
  "summary": "4. hafta 2. takım oyunu: ana ürün çikolata, 10 yemek, 1 saat. Mavi 6-4 kazandı (Kek, Pancake, Cookie, Krep, İzmir bombası, Krapfen Mavi; Banana bread, Altın turta, Muffin, Waffle Kırmızı). Gecenin açık ara 1. tatlısı Şükran'ın muffin'i. Dokunulmazlık: Cubano sandviç — Ayşe kazandı, Şadi'yi gönderdi; konseyde Cansu 7 oyla 6. aday oldu.",
  "teams": {
   "blue": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Elif Nilay Özgen",
    "Tolga Çakuş",
    "Hasan Alp Karabacak",
    "Enes Vardar",
    "Burçin Oğuz",
    "Kübra Satılmış",
    "Şiringül Kaya"
   ],
   "red": [
    "Cansu Şöhret",
    "Emre İrkilmez",
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Batuhan Nazikoğlu",
    "Koray Saygı",
    "Şükran Boyraz",
    "Ayşe Nur İnal",
    "Recep Batur",
    "Şadi Altınay"
   ]
  },
  "title": "Çikolatalı hamur işleri — Mavi 6-4 kazandı",
  "week": "4. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [
   "Şükran Boyraz",
   "Emre İrkilmez"
  ],
  "captains": {
   "blue": "Eyüp Can Güneş",
   "red": "Cansu Şöhret"
  },
  "date": "2 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "5 çeşit × 2 tur: Valenciana, Marisco, Verduras, Bacalao y Coliflor, Arroz Negro. 45 dk. 1. tur 2-3 Kırmızı, 2. tur Mavi çevirdi.",
    "name": "Paella",
    "winner": "Mavi (6-4)"
   }
  ],
  "id": "2026-09-02",
  "immunity": {
   "detail": "45 dk. İlk 3: 1. Armağan, 2. Cansu, 3. Muhammed. Potadaki Muhammed ve Koray da gönüllü yarıştı.",
   "name": "Kuru incir yaratıcılık",
   "winner": "Armağan Kırant"
  },
  "notes": [
   "WEB ÇELİŞKİSİ: web konsey 2. adayı Recep yazıyor; transkript Emre (7 oy) diyor.",
   "Nilay bacalao düellosunda çift adım hatasını itiraf etti.",
   "Armağan–Şükran kısasa kısas tartışması yaşandı."
  ],
  "pot": [
   "Muhammed Yahya Haliloğlu",
   "Koray Saygı",
   "Şükran Boyraz",
   "Emre İrkilmez"
  ],
  "source": "transkript",
  "summary": "4. hafta 2. takım oyunu (not: bölüm içi sıralamada 2. oyun; 01.09 kuzu 1. oyundu): 5 çeşit paella × 2 tur = 10 düello, 45 dk. Mavi 6-4 kazandı (kaptan düellosu Eyüp Can vs Cansu'yu Mavi aldı). Dokunulmazlık: kuru incir yaratıcılık — Armağan kazandı, Şükran'ı gönderdi (kısasa kısas); konseyde Emre 7 oyla 4. aday oldu. WEB KAYDI ÇELİŞKİSİ: web 2. adayı Recep yazıyor, transkript Emre diyor.",
  "teams": {
   "blue": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Elif Nilay Özgen",
    "Tolga Çakuş",
    "Hasan Alp Karabacak",
    "Enes Vardar",
    "Burçin Oğuz",
    "Kübra Satılmış",
    "Şiringül Kaya"
   ],
   "red": [
    "Cansu Şöhret",
    "Emre İrkilmez",
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Batuhan Nazikoğlu",
    "Koray Saygı",
    "Şükran Boyraz",
    "Ayşe Nur İnal",
    "Recep Batur",
    "Şadi Altınay"
   ]
  },
  "title": "Paella düelloları — Mavi 6-4 kazandı",
  "week": "4. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [
   "Muhammed Yahya Haliloğlu",
   "Koray Saygı"
  ],
  "captains": {
   "blue": "Eyüp Can Güneş",
   "red": "Cansu Şöhret"
  },
  "date": "1 Eylül 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "9 yemek: Kelle Söğüş, Ciğer Sarma, Kelle Paça Çorbası, Kuzu Şiş, Kuzu Haşlama, Konya Trit Kebabı, Tepsi Kuzu Pirzola, Kuzu Kol Sarma, Kuzu Küşleme + Beğendi. Süre duyurulmadı.",
    "name": "Kuzu yemekleri",
    "winner": "Mavi (7-2)"
   }
  ],
  "id": "2026-09-01",
  "immunity": {
   "detail": "25 dk. Şükran '3. dokunulmazlığı alan ilk yarışmacı'.",
   "name": "İrmik helvası",
   "winner": "Şükran Boyraz"
  },
  "notes": [
   "WEB ÇELİŞKİSİ (tarih): web kuzu oyununu 31 Ağustos'a yazıyor; transkript 01.09'da gösteriyor. 31.08 kaptanlık günüydü.",
   "Kol sarma kararı ASR bozukluğu (skor akışı Mavi, orta güven).",
   "Gecenin yemeği: kuzu haşlama (Bahar), 2. küşleme (Şadi).",
   "Şükran–Muhammed intikam tartışması; 'çok yemek almak' eleştirisi (Batuhan 3, Armağan 2 yemek)."
  ],
  "pot": [
   "Muhammed Yahya Haliloğlu",
   "Koray Saygı",
   "Şükran Boyraz",
   "Emre İrkilmez"
  ],
  "source": "transkript",
  "summary": "4. hafta 1. takım oyunu: bütün kuzu konsepti, 9 yemek. Mavi 7-2 kazandı. Gecenin yemeği Bahar'ın kuzu haşlaması (incik). Dokunulmazlık: irmik helvası (25 dk) — Şükran kazandı (3. dokunulmazlığı alan ilk yarışmacı), Muhammed'i gönderdi; konseyde Emre 5 / Koray 5 beraberliğini kaptan Cansu tie-break ile Koray lehine çözdü.",
  "teams": {
   "blue": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Elif Nilay Özgen",
    "Tolga Çakuş",
    "Hasan Alp Karabacak",
    "Enes Vardar",
    "Burçin Oğuz",
    "Kübra Satılmış",
    "Şiringül Kaya"
   ],
   "red": [
    "Cansu Şöhret",
    "Emre İrkilmez",
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Batuhan Nazikoğlu",
    "Koray Saygı",
    "Şükran Boyraz",
    "Ayşe Nur İnal",
    "Recep Batur",
    "Şadi Altınay"
   ]
  },
  "title": "Bütün kuzu — Mavi 7-2 kazandı",
  "week": "4. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Eyüp Can Güneş",
   "red": "Cansu Şöhret"
  },
  "date": "31 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Kaptanlık oyunu, 45 dk, 3 adet tabakta. İlk 7: 1. Eyüp Can, 2. Şükran, 3. Nurten, 4. Tolgahan, 5. Nilay, 6. Batuhan, 7. Muhammed.",
    "name": "Tantuni",
    "winner": "Eyüp Can Güneş (Mavi kaptan)"
   }
  ],
  "id": "2026-08-31",
  "immunity": null,
  "notes": [
   "Enes ve Armağan'ın tadım bölümü transkriptte yok.",
   "Cansu kaptan olmak istemediğini söylemesine rağmen seçildi.",
   "Muhammed'in Eyüp Can'a vurması konuşuldu.",
   "Eren Kaşıkçı anması (yarışma dışı)."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "4. hafta kaptanlık: Mersin tantunisi, 45 dk. Eyüp Can Güneş 1. oldu, Mavi kaptan seçildi; Cansu Şöhret'i Kırmızı kaptan seçti. Bölüm yaz arası dönüşüyle açılır: Eren Kaşıkçı anması ve memleket ziyaretleri.",
  "teams": {
   "blue": [
    "Eyüp Can Güneş",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Elif Nilay Özgen",
    "Tolga Çakuş",
    "Hasan Alp Karabacak",
    "Enes Vardar",
    "Burçin Oğuz",
    "Kübra Satılmış",
    "Şiringül Kaya"
   ],
   "red": [
    "Cansu Şöhret",
    "Emre İrkilmez",
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Batuhan Nazikoğlu",
    "Koray Saygı",
    "Şükran Boyraz",
    "Ayşe Nur İnal",
    "Recep Batur",
    "Şadi Altınay"
   ]
  },
  "title": "Kaptanlık: Tantuni — Eyüp Can Mavi kaptan oldu",
  "week": "4. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Emre İrkilmez",
   "red": "Burçin Oğuz"
  },
  "date": "30 Ağustos 2026",
  "eliminated": "Simge Çıtak",
  "games": [
   {
    "detail": "Tur 1, 45 dk. 1. Nilay ('Vişne ve Asit Dengesi'), 2. Hasan Alp, 3. Şadi, 4. Ayşe.",
    "name": "Vişne yaratıcılık",
    "winner": "Elif Nilay Özgen (Tur 1 birincisi)"
   },
   {
    "detail": "Tur 2, 45 dk, 10 puanlık sistem. 1. Recep, 2. Şükran, 3. Kübra, 4. Simge.",
    "name": "Somer Şef imza tabağı (Kadayıflı karides)",
    "winner": "Recep Batur"
   }
  ],
  "id": "2026-08-30",
  "immunity": null,
  "notes": [
   "Web kaydıyla tam uyumlu (pot, final Simge vs Kübra).",
   "Kübra'nın 1. etap tabağının detayı transkriptte yok.",
   "'Bu oyunda birincisi ve bu duello kazananı Simge' cümleleri veda montajına aittir, bu bölümün oyunu değil.",
   "Simge 3 haftadır potadaydı; Kübra gruplaşma iddiasında bulundu."
  ],
  "pot": [
   "Elif Nilay Özgen",
   "Hasan Alp Karabacak",
   "Şadi Altınay",
   "Ayşe Nur İnal",
   "Şükran Boyraz",
   "Simge Çıtak",
   "Kübra Satılmış",
   "Recep Batur"
  ],
  "source": "transkript",
  "summary": "3. hafta eleme (30 Ağustos Zafer Bayramı). Tur 1 vişne yaratıcılık (45 dk): Nilay, Hasan Alp, Şadi, Ayşe yukarı çıktı; Şükran, Simge, Kübra, Recep 2. tura kaldı. Tur 2 Somer Şef imza tabağı kadayıflı karides + muhammara (45 dk): 1. Recep, 2. Şükran, 3. Kübra, 4. Simge — Simge Çıtak elendi (final Simge vs Kübra; sezonun 3. eleneni).",
  "teams": {
   "blue": [
    "Emre İrkilmez",
    "Şadi Altınay",
    "Elif Nilay Özgen",
    "Tolga Çakuş",
    "Kübra Satılmış",
    "Şükran Boyraz",
    "Hasan Alp Karabacak",
    "Recep Batur",
    "Simge Çıtak",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Burçin Oğuz",
    "Bahar Kaya",
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Eyüp Can Güneş",
    "Şiringül Kaya",
    "Enes Vardar",
    "Batuhan Nazikoğlu",
    "Koray Saygı"
   ]
  },
  "title": "Eleme — Simge Çıtak elendi",
  "week": "3. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Hasan Alp Karabacak",
   "Şükran Boyraz"
  ],
  "captains": {
   "blue": "Emre İrkilmez",
   "red": "Burçin Oğuz"
  },
  "date": "29 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "10 düello, 30 dk, iki grup halinde. Tolga'nın künefesi 'şu ana kadar gecenin en iyi künefesi' diye övüldü.",
    "name": "Künefe",
    "winner": "Kırmızı (7-3)"
   }
  ],
  "id": "2026-08-29",
  "immunity": {
   "detail": "45 dk. Sadece potada olmayan 4 kişi yarıştı. 4. Şükran, 3. Tolga, 2. Hasan Alp (çıkarım), 1. Emre.",
   "name": "Sıfır atık yaratıcılık",
   "winner": "Emre İrkilmez"
  },
  "notes": [
   "Son düello (Şiringül vs Şükran) kazanan adı net değil; skor akışı Kırmızı'yı gösteriyor (orta güven).",
   "Şiringül–Şükran kavgası: ikisi de stüdyodan çıkarıldı, künefeleri kaptanlar sundu.",
   "Konsey final sayımı 'Şükran 9 oy' kendi ifadesine dayanıyor (orta güven).",
   "Hasan Alp: 3 haftadır kaybeden takımda (1. hafta 3-1, 2. ve 3. hafta 4-0)."
  ],
  "pot": [
   "Elif Nilay Özgen",
   "Hasan Alp Karabacak",
   "Şadi Altınay",
   "Ayşe Nur İnal",
   "Şükran Boyraz",
   "Simge Çıtak",
   "Kübra Satılmış",
   "Recep Batur"
  ],
  "source": "transkript",
  "summary": "3. hafta 4. takım oyunu: künefe, 30 dk, 10 düello. Kırmızı 7-3 kazandı; hafta Kırmızı 4-0 bitti. Dokunulmazlık: sıfır atık yaratıcılık (45 dk) — Emre kazandı, Hasan Alp'i gönderdi; konseyde Şükran 9 oyla 8. aday oldu.",
  "teams": {
   "blue": [
    "Emre İrkilmez",
    "Şadi Altınay",
    "Elif Nilay Özgen",
    "Tolga Çakuş",
    "Kübra Satılmış",
    "Şükran Boyraz",
    "Hasan Alp Karabacak",
    "Recep Batur",
    "Simge Çıtak",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Burçin Oğuz",
    "Bahar Kaya",
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Eyüp Can Güneş",
    "Şiringül Kaya",
    "Enes Vardar",
    "Batuhan Nazikoğlu",
    "Koray Saygı"
   ]
  },
  "title": "Künefe düelloları — Kırmızı 7-3 kazandı (hafta 4-0)",
  "week": "3. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [
   "Recep Batur",
   "Kübra Satılmış"
  ],
  "captains": {
   "blue": "Emre İrkilmez",
   "red": "Burçin Oğuz"
  },
  "date": "28 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "9 yemek: Spring Rolls, Dim Sum, California Roll, Chicken Satay, General Tso's Chicken, Bulgogi, Dan Dan Noodle, Nasi Goreng, Mango Sticky Rice. Süre duyurulmadı.",
    "name": "Asya mutfağı",
    "winner": "Kırmızı (5-4)"
   }
  ],
  "id": "2026-08-28",
  "immunity": {
   "detail": "30 dk. Final 2: Şükran + Emre (kaptan). Şükran 'açık ara en iyi' çorbayla kazandı.",
   "name": "Çeşmi Nigar çorbası",
   "winner": "Şükran Boyraz"
  },
  "notes": [
   "Pirinç skandalı: Nasi Goreng Nilay, Sushi Simge, Mango Sticky Şadi — üçü de potadaydı.",
   "Bahar'ın California roll'ü ve Muhammed'in bulgogi'si 'şu ana kadarki gecenin yemeği' diye övüldü (final kararı değil).",
   "Konsey final: Kübra 8, Emre 7, Hasan Alp 3, Tolga 2.",
   "Recep'in 'iğrenç bir takım' çıkışı ve özrü; Tolga ve Hasan Alp rahatsızlanıp dışarı alındı."
  ],
  "pot": [
   "Elif Nilay Özgen",
   "Şadi Altınay",
   "Ayşe Nur İnal",
   "Simge Çıtak",
   "Recep Batur",
   "Kübra Satılmış"
  ],
  "source": "transkript",
  "summary": "3. hafta 3. takım oyunu: Asya mutfağı, 9 yemek. Kırmızı 5-4 kazandı (belirleyici yemek Mango Sticky Rice — Bahar). Pirinç skandalı: üç pirinç türü karıştırıldı, herkes tek pirinç kullandı. Dokunulmazlık: Çeşmi Nigar çorbası (30 dk) — Şükran kazandı, Recep'i gönderdi; konseyde Kübra 8 oyla 6. aday oldu.",
  "teams": {
   "blue": [
    "Emre İrkilmez",
    "Şadi Altınay",
    "Elif Nilay Özgen",
    "Tolga Çakuş",
    "Kübra Satılmış",
    "Şükran Boyraz",
    "Hasan Alp Karabacak",
    "Recep Batur",
    "Simge Çıtak",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Burçin Oğuz",
    "Bahar Kaya",
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Eyüp Can Güneş",
    "Şiringül Kaya",
    "Enes Vardar",
    "Batuhan Nazikoğlu",
    "Koray Saygı"
   ]
  },
  "title": "Asya mutfağı — Kırmızı 5-4 kazandı",
  "week": "3. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [
   "Simge Çıtak",
   "Ayşe Nur İnal"
  ],
  "captains": {
   "blue": "Emre İrkilmez",
   "red": "Burçin Oğuz"
  },
  "date": "27 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "10 yemek: Ayran Aşı, Etli Enginar, Analı Kızlı (2 puanlık), Ankara Tava, Fasulye Diblesi, Piruhi, Tepsi Patlıcan Kebabı, Bozbaş, Boşnak Mantısı, Hayrabolu. Süre duyurulmadı.",
    "name": "Bölgesel yemekler",
    "winner": "Kırmızı (7-5)"
   }
  ],
  "id": "2026-08-27",
  "immunity": {
   "detail": "45 dk, haftanın ikinci bireysel dokunulmazlığı. Şefler tabakları beğenmedi; sadece 2 tabak değerlendirmeye alındı. 2. finalist isimlendirilmedi.",
   "name": "Barbunya yaratıcılık",
   "winner": "Hasan Alp Karabacak"
  },
  "notes": [
   "Bozbaş kazananı övgü/eleştiri atfı net değil; skor akışı Kırmızı'yı gösteriyor (orta güven).",
   "25.08'de Simge dokunulmazlığı kazanıp Şadi'yi gönderdi; konsey Nilay'ı seçti (27.08 referanslarından).",
   "26.08'de takım oyunu yok görünüyor; 4 oyun 25, 27, 28, 29 Ağustos'ta oynandı (071. bölümde teyit edilmeli).",
   "Emre'nin kaptan dokunulmazlığı bu gecenin sonunda bitti."
  ],
  "pot": [
   "Şadi Altınay",
   "Elif Nilay Özgen",
   "Simge Çıtak",
   "Ayşe Nur İnal"
  ],
  "source": "transkript",
  "summary": "3. hafta 2. takım oyunu: bölgesel yemekler, 10 düello. 5-5 beraberlikte siyah top açıldı: 2 puanlık yemek Analı Kızlı (Nurten, Kırmızı) çıktı, Kırmızı 7-5 kazandı. Hafta skoru Kırmızı 2-0. Dokunulmazlık: barbunya yaratıcılık (45 dk) — Hasan Alp kazandı (2. dokunulmazlığı), Simge'yi gönderdi; konseyde Ayşe 6 oyla 2. aday oldu.",
  "teams": {
   "blue": [
    "Emre İrkilmez",
    "Şadi Altınay",
    "Elif Nilay Özgen",
    "Tolga Çakuş",
    "Kübra Satılmış",
    "Şükran Boyraz",
    "Hasan Alp Karabacak",
    "Recep Batur",
    "Simge Çıtak",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Burçin Oğuz",
    "Bahar Kaya",
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Eyüp Can Güneş",
    "Şiringül Kaya",
    "Enes Vardar",
    "Batuhan Nazikoğlu",
    "Koray Saygı"
   ]
  },
  "title": "Bölgesel yemekler — Kırmızı 7-5 kazandı (2 puanlık Analı Kızlı)",
  "week": "3. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [
   "Şadi Altınay",
   "Elif Nilay Özgen"
  ],
  "captains": {
   "blue": "Emre İrkilmez",
   "red": "Burçin Oğuz"
  },
  "date": "25 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "13 ürün, 70 dk, her üründen 3 adet; sandviç düellosu iki takımın da sıfır sonrası dokunması nedeniyle iptal; Portakallı kek tadımı transkriptte yok",
    "name": "Fırın konsepti",
    "winner": "Kırmızı 7-5"
   }
  ],
  "id": "2026-08-25",
  "immunity": {
   "detail": "Mavi takım; 2. Ayşe, 3. Şadi, 4. Recep; süre duyurulmadı",
   "name": "Shepherd's Pie",
   "winner": "Simge Çıtak"
  },
  "notes": [
   "Skor boşluğu: kurabiye sonrası 5-3, boyoz öncesi 6-4; bir puanın galibi bilinmiyor",
   "Boyoz gecenin en iyi yemeği belirsizliği — Enes'in boyozu övüldü ama düelloyu Mavi kazandı",
   "Konsey: Nilay 9, Hasan Alp 6, Kübra 3, Ayşe 1 (toplam 19/20)"
  ],
  "pot": [
   "Şadi Altınay",
   "Elif Nilay Özgen"
  ],
  "source": "transkript",
  "summary": "3. hafta 1. takım oyunu: Fırın konsepti (13 ürün, 70 dk). Kırmızı 7-5 kazandı. Bireysel dokunulmazlık Shepherd's Pie — kazanan Simge Çıtak; adaylar Şadi (seçim) ve Nilay (oylama, 9 oy).",
  "teams": {
   "blue": [
    "Emre İrkilmez",
    "Şadi Altınay",
    "Elif Nilay Özgen",
    "Tolga Çakuş",
    "Kübra Satılmış",
    "Şükran Boyraz",
    "Hasan Alp Karabacak",
    "Recep Batur",
    "Simge Çıtak",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Burçin Oğuz",
    "Bahar Kaya",
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Eyüp Can Güneş",
    "Şiringül Kaya",
    "Enes Vardar",
    "Batuhan Nazikoğlu",
    "Koray Saygı"
   ]
  },
  "title": "Fırın konsepti — Kırmızı 7-5",
  "week": "3. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Emre İrkilmez",
   "red": "Burçin Oğuz"
  },
  "date": "24 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Serbest usul sütlaç, 40 dk; 2. Şükran, 3. Şadi, 4. Tolga, 5. [bulunamadı], 6. Nurten, 7. Ayşe",
    "name": "Sütlaç",
    "winner": "Emre İrkilmez"
   }
  ],
  "id": "2026-08-24",
  "immunity": null,
  "notes": [
   "5. sütlaç ismi duyuruda bozuk",
   "Emre'nin doğum günü",
   "Şadi seçim öncesi Emre'ye önceden yazılmış takım listesi uzattı"
  ],
  "pot": [],
  "source": "transkript",
  "summary": "3. hafta kaptanlık: Sütlaç (serbest usul, 40 dk). Kazanan Emre İrkilmez — Mavi kaptan; Kırmızı kaptan olarak Burçin Oğuz'u seçti.",
  "teams": {
   "blue": [
    "Emre İrkilmez",
    "Şadi Altınay",
    "Elif Nilay Özgen",
    "Tolga Çakuş",
    "Kübra Satılmış",
    "Şükran Boyraz",
    "Hasan Alp Karabacak",
    "Recep Batur",
    "Simge Çıtak",
    "Ayşe Nur İnal"
   ],
   "red": [
    "Burçin Oğuz",
    "Bahar Kaya",
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Nurten Ocak Tamer",
    "Eyüp Can Güneş",
    "Şiringül Kaya",
    "Enes Vardar",
    "Batuhan Nazikoğlu",
    "Koray Saygı"
   ]
  },
  "title": "Kaptanlık — Sütlaç",
  "week": "3. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [
   "Ayşe Nur İnal",
   "Koray Saygı",
   "Gülbahar Meşe",
   "Simge Çıtak",
   "Recep Batur",
   "Enes Vardar",
   "Şükran Boyraz",
   "Armağan Kırant"
  ],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Şadi Altınay"
  },
  "date": "23 Ağustos 2026",
  "eliminated": "Gülbahar Meşe",
  "games": [
   {
    "detail": "Tur 1, 45 dk; 1. Enes, 2. Armağan, 3. Şükran, 4. Ayşe güvenli",
    "name": "Patlıcan yaratıcılık",
    "winner": "Enes Vardar"
   },
   {
    "detail": "Tur 2, 45 dk; trüf mantarlı ricotta dolgulu makarna; 1. Simge, 2. Recep güvenli; final Gülbahar vs Koray",
    "name": "Danilo Şef Ricciola",
    "winner": "Simge Çıtak"
   }
  ],
  "id": "2026-08-23",
  "immunity": null,
  "notes": [
   "Mavi hafta 2'de 4-0 kaybetti; potun tamamı Mavi",
   "Kaptan Muhammed potada değil (kaptan dokunulmazlığı); Hasan Alp potada değil (20 Ağustos dokunulmazlığı)"
  ],
  "pot": [
   "Ayşe Nur İnal",
   "Koray Saygı",
   "Gülbahar Meşe",
   "Simge Çıtak",
   "Recep Batur",
   "Enes Vardar",
   "Şükran Boyraz",
   "Armağan Kırant"
  ],
  "source": "transkript",
  "summary": "2. hafta eleme: Tur 1 patlıcan yaratıcılık (45 dk), Tur 2 Danilo Şef Ricciola (45 dk). Final Gülbahar vs Koray — elenen Gülbahar Meşe.",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Gülbahar Meşe",
    "Armağan Kırant",
    "Ayşe Nur İnal",
    "Hasan Alp Karabacak",
    "Koray Saygı",
    "Şükran Boyraz",
    "Recep Batur",
    "Simge Çıtak",
    "Enes Vardar"
   ],
   "red": [
    "Şadi Altınay",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Tolga Çakuş",
    "Batuhan Nazikoğlu",
    "Elif Nilay Özgen",
    "Kübra Satılmış",
    "Burçin Oğuz",
    "Şiringül Kaya",
    "Eyüp Can Güneş"
   ]
  },
  "title": "Eleme — Gülbahar Meşe elendi",
  "week": "2. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Şükran Boyraz",
   "Armağan Kırant"
  ],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Şadi Altınay"
  },
  "date": "22 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Düello formatı; ilk 6 puanı alan kazanır; Nurten-Armağan ve Bahar-Ayşe düelloları gösterilmedi; gecenin en iyi trileçesi Şadi'nin",
    "name": "Trileçe",
    "winner": "Kırmızı 7-3"
   }
  ],
  "id": "2026-08-22",
  "immunity": {
   "detail": "45 dk, Mavi takım; 2. Armağan, 3. Şükran, 4. Hasan Alp",
   "name": "Sıfır atık",
   "winner": "Muhammed Yahya Haliloğlu"
  },
  "notes": [
   "Konseyde kişi başı tek oy, yalnızca Hasan Alp ile Armağan arasında; final Armağan 7, Hasan Alp 3",
   "Nurten-Armağan ve Bahar-Ayşe düelloları gösterilmedi — bireysel galip yok"
  ],
  "pot": [
   "Ayşe Nur İnal",
   "Koray Saygı",
   "Gülbahar Meşe",
   "Simge Çıtak",
   "Recep Batur",
   "Enes Vardar",
   "Şükran Boyraz",
   "Armağan Kırant"
  ],
  "source": "transkript",
  "summary": "2. hafta 4. takım oyunu: Trileçe düelloları. Kırmızı 7-3 kazandı; hafta Kırmızı 4-0 (tarihte ilk). Bireysel dokunulmazlık Sıfır atık (45 dk) — kazanan Muhammed; adaylar Şükran (seçim) ve Armağan (oylama).",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Gülbahar Meşe",
    "Armağan Kırant",
    "Ayşe Nur İnal",
    "Hasan Alp Karabacak",
    "Koray Saygı",
    "Şükran Boyraz",
    "Recep Batur",
    "Simge Çıtak",
    "Enes Vardar"
   ],
   "red": [
    "Şadi Altınay",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Tolga Çakuş",
    "Batuhan Nazikoğlu",
    "Elif Nilay Özgen",
    "Kübra Satılmış",
    "Burçin Oğuz",
    "Şiringül Kaya",
    "Eyüp Can Güneş"
   ]
  },
  "title": "Trileçe düelloları — Kırmızı 7-3",
  "week": "2. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [
   "Recep Batur",
   "Enes Vardar"
  ],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Şadi Altınay"
  },
  "date": "21 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "9 yemek; Davut Paşa köfte Kübra'nın — gecenin tabağı olarak önerildi (koşullu); Pastel de nata Kırmızı aşçısı bilinmiyor",
    "name": "Akdeniz lezzetleri",
    "winner": "Kırmızı 5-4"
   }
  ],
  "id": "2026-08-21",
  "immunity": {
   "detail": "45 dk, Mavi takım; açık farkla kazandı; 2./3./4. açıklanmadı",
   "name": "Eli böğründe",
   "winner": "Şükran Boyraz"
  },
  "notes": [
   "Konsey: Enes 9, Hasan Alp 6, Armağan 3, Muhammed 1 (toplam 19/20)",
   "Düzeltme: 21 Ağustos konseyinde Muhammed'e oy veren yalnızca Enes (Armağan değil)",
   "Gruplaşma tartışması"
  ],
  "pot": [
   "Ayşe Nur İnal",
   "Koray Saygı",
   "Gülbahar Meşe",
   "Simge Çıtak",
   "Recep Batur",
   "Enes Vardar"
  ],
  "source": "transkript",
  "summary": "2. hafta 3. takım oyunu: Akdeniz lezzetleri (9 yemek). Kırmızı 5-4 kazandı. Bireysel dokunulmazlık Eli böğründe (45 dk) — kazanan Şükran Boyraz; adaylar Recep (seçim) ve Enes (oylama, 9 oy).",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Gülbahar Meşe",
    "Armağan Kırant",
    "Ayşe Nur İnal",
    "Hasan Alp Karabacak",
    "Koray Saygı",
    "Şükran Boyraz",
    "Recep Batur",
    "Simge Çıtak",
    "Enes Vardar"
   ],
   "red": [
    "Şadi Altınay",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Tolga Çakuş",
    "Batuhan Nazikoğlu",
    "Elif Nilay Özgen",
    "Kübra Satılmış",
    "Burçin Oğuz",
    "Şiringül Kaya",
    "Eyüp Can Güneş"
   ]
  },
  "title": "Akdeniz lezzetleri — Kırmızı 5-4",
  "week": "2. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [
   "Gülbahar Meşe",
   "Simge Çıtak"
  ],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Şadi Altınay"
  },
  "date": "20 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "10 düello, 5 çeşit x 2; gecenin yemeği Muhammed ile Batuhan'ın ıspanak kökü arasında tartışıldı, sonuçsuz",
    "name": "Zeytinyağlılar",
    "winner": "Kırmızı 6-4"
   }
  ],
  "id": "2026-08-20",
  "immunity": {
   "detail": "45 dk, Mavi takım; 2. Muhammed; 3. [bulunamadı]",
   "name": "Armut",
   "winner": "Hasan Alp Karabacak"
  },
  "notes": [
   "Konsey: Simge 7, Armağan 5, Recep 5, Enes 2, Şükran 1",
   "D3 sarma galip ismi duyuruda bozuk (Kübra olarak kaydedildi, orta güven)"
  ],
  "pot": [
   "Ayşe Nur İnal",
   "Koray Saygı",
   "Gülbahar Meşe",
   "Simge Çıtak"
  ],
  "source": "transkript",
  "summary": "2. hafta 2. takım oyunu: Zeytinyağlılar (10 düello). Kırmızı 6-4 kazandı. Bireysel dokunulmazlık Armut (45 dk) — kazanan Hasan Alp Karabacak; adaylar Gülbahar (seçim) ve Simge (oylama, 7 oy).",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Gülbahar Meşe",
    "Armağan Kırant",
    "Ayşe Nur İnal",
    "Hasan Alp Karabacak",
    "Koray Saygı",
    "Şükran Boyraz",
    "Recep Batur",
    "Simge Çıtak",
    "Enes Vardar"
   ],
   "red": [
    "Şadi Altınay",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Tolga Çakuş",
    "Batuhan Nazikoğlu",
    "Elif Nilay Özgen",
    "Kübra Satılmış",
    "Burçin Oğuz",
    "Şiringül Kaya",
    "Eyüp Can Güneş"
   ]
  },
  "title": "Zeytinyağlılar — Kırmızı 6-4",
  "week": "2. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [
   "Ayşe Nur İnal",
   "Koray Saygı"
  ],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Şadi Altınay"
  },
  "date": "19 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "9 yemek; süre duyurulmadı",
    "name": "Mangal",
    "winner": "Kırmızı 6-3"
   }
  ],
  "id": "2026-08-19",
  "immunity": {
   "detail": "45 dk, Mavi takım; 2. Muhammed, 3. Enes, 4. Gülbahar",
   "name": "Paris Brest",
   "winner": "Armağan Kırant"
  },
  "notes": [
   "Konsey: Koray 7, Şükran 5, Hasan Alp 4, Gül 1, Simge 1, Recep 1 (toplam 19/20)",
   "D9 Yağlı kara galibi orta güven"
  ],
  "pot": [
   "Ayşe Nur İnal",
   "Koray Saygı"
  ],
  "source": "transkript",
  "summary": "2. hafta 1. takım oyunu: Mangal (9 yemek). Kırmızı 6-3 kazandı. Bireysel dokunulmazlık Paris Brest (45 dk) — kazanan Armağan Kırant; adaylar Ayşe (seçim) ve Koray (oylama, 7 oy).",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Gülbahar Meşe",
    "Armağan Kırant",
    "Ayşe Nur İnal",
    "Hasan Alp Karabacak",
    "Koray Saygı",
    "Şükran Boyraz",
    "Recep Batur",
    "Simge Çıtak",
    "Enes Vardar"
   ],
   "red": [
    "Şadi Altınay",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Tolga Çakuş",
    "Batuhan Nazikoğlu",
    "Elif Nilay Özgen",
    "Kübra Satılmış",
    "Burçin Oğuz",
    "Şiringül Kaya",
    "Eyüp Can Güneş"
   ]
  },
  "title": "Mangal — Kırmızı 6-3",
  "week": "2. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Muhammed Yahya Haliloğlu",
   "red": "Şadi Altınay"
  },
  "date": "17 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Serbest/yaratıcı pizza; süre duyurulmadı; ilk 8: Muhammed, Eyüp Can, Ayşe, Burçin, Bahar, Şadi, Şükran, Tolga",
    "name": "Tepsi pizza",
    "winner": "Muhammed Yahya Haliloğlu"
   }
  ],
  "id": "2026-08-17",
  "immunity": null,
  "notes": [
   "ASR seçim sırası bozuk — final takımlar 19 Ağustos ile doğrulandı",
   "20 kişi: 19 kalan ana kadro + Recep Batur (yedek-1, 15.08.2026'da girdi)"
  ],
  "pot": [],
  "source": "transkript",
  "summary": "2. hafta kaptanlık: Tepsi pizza (serbest/yaratıcı). Kazanan Muhammed Yahya Haliloğlu — Mavi kaptan; Kırmızı kaptan olarak Şadi Altınay'ı seçti.",
  "teams": {
   "blue": [
    "Muhammed Yahya Haliloğlu",
    "Gülbahar Meşe",
    "Armağan Kırant",
    "Ayşe Nur İnal",
    "Hasan Alp Karabacak",
    "Koray Saygı",
    "Şükran Boyraz",
    "Recep Batur",
    "Simge Çıtak",
    "Enes Vardar"
   ],
   "red": [
    "Şadi Altınay",
    "Bahar Kaya",
    "Nurten Ocak Tamer",
    "Tolga Çakuş",
    "Batuhan Nazikoğlu",
    "Elif Nilay Özgen",
    "Kübra Satılmış",
    "Burçin Oğuz",
    "Şiringül Kaya",
    "Eyüp Can Güneş"
   ]
  },
  "title": "Kaptanlık — Tepsi pizza",
  "week": "2. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [
   "Batuhan Nazikoğlu",
   "Demirhan Ali Tekin",
   "Burçin Oğuz",
   "Elif Nilay Özgen",
   "Kübra Satılmış",
   "Tolga Çakuş",
   "Simge Çıtak",
   "Enes Vardar"
  ],
  "captains": {
   "blue": "Burçin Oğuz",
   "red": "Ayşe Nur İnal"
  },
  "date": "16 Ağustos 2026",
  "eliminated": "Demirhan Ali Tekin",
  "games": [
   {
    "detail": "Tur 1, 45 dk; 1. Nilay, 2. Simge, 3. Batuhan, 4. Kübra güvenli",
    "name": "Domates yaratıcılık",
    "winner": "Elif Nilay Özgen"
   },
   {
    "detail": "Tur 2, Mehmet Şef; 1. Tolga, 2. Burçin, 3. Enes güvenli; 4. Demirhan elendi",
    "name": "Kırlangıç yüzgeci çorbası",
    "winner": "Tolga Çakuş"
   }
  ],
  "id": "2026-08-16",
  "immunity": null,
  "notes": [
   "Tur 1 2./3. sıra güveni orta",
   "Açılıştaki uzun konsey tartışması 11-14 Ağustos'a aittir"
  ],
  "pot": [
   "Batuhan Nazikoğlu",
   "Demirhan Ali Tekin",
   "Burçin Oğuz",
   "Elif Nilay Özgen",
   "Kübra Satılmış",
   "Tolga Çakuş",
   "Simge Çıtak",
   "Enes Vardar"
  ],
  "source": "transkript",
  "summary": "1. hafta eleme: Tur 1 domates yaratıcılık (45 dk), Tur 2 Mehmet Şef Kırlangıç yüzgeci çorbası. Finalde Enes 3., Demirhan 4. — elenen Demirhan Ali Tekin (sezonun ilk eleneni).",
  "teams": {
   "blue": [
    "Burçin Oğuz",
    "Batuhan Nazikoğlu",
    "Bahar Kaya",
    "Kübra Satılmış",
    "Tolga Çakuş",
    "Eyüp Can Güneş",
    "Hasan Alp Karabacak",
    "Elif Nilay Özgen",
    "Demirhan Ali Tekin",
    "Şiringül Kaya"
   ],
   "red": [
    "Ayşe Nur İnal",
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Enes Vardar",
    "Simge Çıtak",
    "Şükran Boyraz",
    "Gülbahar Meşe",
    "Koray Saygı",
    "Nurten Ocak Tamer",
    "Şadi Altınay"
   ]
  },
  "title": "Eleme — Demirhan Ali Tekin elendi",
  "week": "1. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Simge Çıtak",
   "Enes Vardar"
  ],
  "captains": {
   "blue": "Burçin Oğuz",
   "red": "Ayşe Nur İnal"
  },
  "date": "14 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "10 salata, 30 dk; Niçoise düellosunda puan yok (0-0); D1 ve D10 galibi orta güven",
    "name": "Salatalar",
    "winner": "Mavi 6-3"
   }
  ],
  "id": "2026-08-14",
  "immunity": {
   "detail": "Kırmızı takım; süre duyurulmadı; ilk 3'e çağrılanlar Şadi ve Şükran (2./3. sırası açıklanmadı)",
   "name": "Sıfır atık",
   "winner": "Muhammed Yahya Haliloğlu"
  },
  "notes": [
   "Konsey: Enes 9, Koray 5, Şükran 3, Şadi 1 (+2 oy net değil)",
   "Kırmızı konsey ön anlaşması (istatistik temelli) tartışması"
  ],
  "pot": [
   "Batuhan Nazikoğlu",
   "Demirhan Ali Tekin",
   "Elif Nilay Özgen",
   "Burçin Oğuz",
   "Kübra Satılmış",
   "Tolga Çakuş",
   "Simge Çıtak",
   "Enes Vardar"
  ],
  "source": "transkript",
  "summary": "1. hafta 4. takım oyunu: Salatalar (10 salata, 30 dk). Mavi 6-3 kazandı — haftanın ilk Mavi galibiyeti; hafta finali Kırmızı 3-1. Bireysel dokunulmazlık Sıfır atık — kazanan Muhammed Yahya Haliloğlu; adaylar Simge (seçim) ve Enes (oylama, 9 oy).",
  "teams": {
   "blue": [
    "Burçin Oğuz",
    "Batuhan Nazikoğlu",
    "Bahar Kaya",
    "Kübra Satılmış",
    "Tolga Çakuş",
    "Eyüp Can Güneş",
    "Hasan Alp Karabacak",
    "Elif Nilay Özgen",
    "Demirhan Ali Tekin",
    "Şiringül Kaya"
   ],
   "red": [
    "Ayşe Nur İnal",
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Enes Vardar",
    "Simge Çıtak",
    "Şükran Boyraz",
    "Gülbahar Meşe",
    "Koray Saygı",
    "Nurten Ocak Tamer",
    "Şadi Altınay"
   ]
  },
  "title": "Salatalar — Mavi 6-3",
  "week": "1. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [
   "Kübra Satılmış",
   "Tolga Çakuş"
  ],
  "captains": {
   "blue": "Burçin Oğuz",
   "red": "Ayşe Nur İnal"
  },
  "date": "13 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "9 yemek, menü formatı; mole düellosu iki takımda da tavuk çiğ olduğu için iptal; Nurten'in Chiles en Nogada'sı gecenin yemeği",
    "name": "Meksika mutfağı",
    "winner": "Kırmızı 5-3"
   }
  ],
  "id": "2026-08-13",
  "immunity": {
   "detail": "30 dk, Mavi takım; 2. Tolga, 3. Bahar",
   "name": "Bıçak arası",
   "winner": "Eyüp Can Güneş"
  },
  "notes": [
   "Çorba dökülmesi tartışması",
   "Mavi'nin takolarında karides yoktu (arabada kayboldu)",
   "Tamales galibi orta güven"
  ],
  "pot": [
   "Batuhan Nazikoğlu",
   "Demirhan Ali Tekin",
   "Elif Nilay Özgen",
   "Burçin Oğuz",
   "Kübra Satılmış",
   "Tolga Çakuş"
  ],
  "source": "transkript",
  "summary": "1. hafta 3. takım oyunu: Meksika mutfağı (9 yemek). Kırmızı 5-3 kazandı. Bireysel dokunulmazlık Bıçak arası (30 dk) — kazanan Eyüp Can Güneş; adaylar Kübra (seçim) ve Tolga (oylama, 9 oy).",
  "teams": {
   "blue": [
    "Burçin Oğuz",
    "Batuhan Nazikoğlu",
    "Bahar Kaya",
    "Kübra Satılmış",
    "Tolga Çakuş",
    "Eyüp Can Güneş",
    "Hasan Alp Karabacak",
    "Elif Nilay Özgen",
    "Demirhan Ali Tekin",
    "Şiringül Kaya"
   ],
   "red": [
    "Ayşe Nur İnal",
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Enes Vardar",
    "Simge Çıtak",
    "Şükran Boyraz",
    "Gülbahar Meşe",
    "Koray Saygı",
    "Nurten Ocak Tamer",
    "Şadi Altınay"
   ]
  },
  "title": "Meksika mutfağı — Kırmızı 5-3",
  "week": "1. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [
   "Elif Nilay Özgen",
   "Burçin Oğuz"
  ],
  "captains": {
   "blue": "Burçin Oğuz",
   "red": "Ayşe Nur İnal"
  },
  "date": "12 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "10 düello, herkes aynı yemek, 45 dk; gecenin tulumbası isimlendirilmedi",
    "name": "Tulumba tatlısı",
    "winner": "Kırmızı 7-3"
   }
  ],
  "id": "2026-08-12",
  "immunity": {
   "detail": "Mavi takım; 2. Kübra, 3. Nilay; süre duyurulmadı; GALİP ÇELİŞKİSİ: resmî duyuru Hasan Alp diyor ama Kübra lehine cümleler var",
   "name": "Semizotu",
   "winner": "Hasan Alp Karabacak"
  },
  "notes": [
   "Dokunulmazlık galibi çelişkisi — Hasan Alp olarak kaydedildi, güven orta",
   "D8/D9 galip isimleri bozuk (skor matematiğiyle çıkarım)",
   "teams_weeks1-12.csv Hafta 1'de Batuhan yok, Ayşe yanlış takımda, Armağan yanlış kaptan"
  ],
  "pot": [
   "Batuhan Nazikoğlu",
   "Demirhan Ali Tekin",
   "Elif Nilay Özgen",
   "Burçin Oğuz"
  ],
  "source": "transkript",
  "summary": "1. hafta 2. takım oyunu: Tulumba tatlısı (10 düello, 45 dk). Kırmızı 7-3 kazandı. Bireysel dokunulmazlık Semizotu — kazanan Hasan Alp Karabacak (galip çelişkisi notu ile); adaylar Nilay (seçim) ve Burçin (oylama, 7 oy).",
  "teams": {
   "blue": [
    "Burçin Oğuz",
    "Batuhan Nazikoğlu",
    "Bahar Kaya",
    "Kübra Satılmış",
    "Tolga Çakuş",
    "Eyüp Can Güneş",
    "Hasan Alp Karabacak",
    "Elif Nilay Özgen",
    "Demirhan Ali Tekin",
    "Şiringül Kaya"
   ],
   "red": [
    "Ayşe Nur İnal",
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Enes Vardar",
    "Simge Çıtak",
    "Şükran Boyraz",
    "Gülbahar Meşe",
    "Koray Saygı",
    "Nurten Ocak Tamer",
    "Şadi Altınay"
   ]
  },
  "title": "Tulumba tatlısı — Kırmızı 7-3",
  "week": "1. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [
   "Batuhan Nazikoğlu",
   "Demirhan Ali Tekin"
  ],
  "captains": {
   "blue": "Burçin Oğuz",
   "red": "Ayşe Nur İnal"
  },
  "date": "11 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "9 yemek: soğuk ayran aşı çorbası, imam bayıldı (3 adet), güveçte taze fasulye, bahar pilavı, terbiyeli kabak dolması, etli pazı sarma (12 adet), sebzeli fırın köfte (1 tepsi), şeftali kompostosu (3 adet), vişneli muhallebi (3 adet); süre transkriptte yok; skor Kırmızı 6 - Mavi 3",
    "name": "esnaf lokantası yaz yemekleri",
    "winner": "Kırmızı takım"
   },
   {
    "detail": "Çin usulü kızarmış pilav / egg fried rice; Mavi takım (10 kişi); süre transkriptte yok; ilk 3: Bahar, Eyüp Can, Demirhan; final: Demirhan vs Nilay",
    "name": "kızarmış pilav (bireysel dokunulmazlık)",
    "winner": "Elif Nilay Özgen"
   }
  ],
  "id": "2026-08-11",
  "immunity": {
   "detail": "'Açık ara en iyi Fried Rice' — çıtır çıtırlık, soslar dengeli; sezonun ilk bireysel dokunulmazlığı",
   "name": "kızarmış pilav",
   "winner": "Elif Nilay Özgen"
  },
  "notes": [
   "Yemek yemek skor: ayran aşı Mavi, imam bayıldı Kırmızı, fasulye Kırmızı (gecenin yemeği), bahar pilavı Mavi, kabak dolması Kırmızı, pazı sarma Kırmızı, fırın köfte Mavi, komposto Kırmızı, muhallebi Kırmızı.",
   "❓ Ayran aşı kazananı Bahar (Mavi) — orta güven (hüküm cümlesi bozuk; skor ilerlemesi destekliyor).",
   "❓ Dokunulmazlıkta iki kimliksiz tadım (karides+tavuk oyster soslu; dana chorizo'lu) Bahar ile Eyüp Can'a ait olmalı — hangi tabağın kimin olduğu bilinmiyor.",
   "Konsey final sayımı: Demirhan 6, Tolga 5, Kübra 5, Şiringül 4 (20 oy). Bilinen oylar: Demirhan→Tolga+Kübra; Bahar→Şiringül+Demirhan; Nilay→Kübra+Demirhan; Burçin→Demirhan+Şiringül; Batuhan→Tolga+?; Eyüp Can→Kübra+Şiringül (orta); Şiringül→Tolga+Kübra (orta); Tolga→Demirhan+?; Kübra→? (Armağan'a oy verdiği söylendi — Armağan Kırmızı'da, geçersiz); Hasan Alp→? Ara sayımlar ASR'de tutarsız, final sayım esas alındı.",
   "Bölüm açılışı 10.08 özeti + Şadi tartışması — bilgiler 10.08'e aittir."
  ],
  "pot": [
   "Batuhan Nazikoğlu",
   "Demirhan Ali Tekin"
  ],
  "source": "transkript",
  "summary": "Sezonun ilk takım oyunu: esnaf lokantası yaz yemekleri (9 yemek). Kırmızı takım 6-3 kazandı; gecenin yemeği Enes'in güveçte taze fasulyesi oldu. Kaybeden Mavi takım bireysel dokunulmazlık oynadı (kızarmış pilav): Nilay kazandı ve Batuhan'ı potaya gönderdi. Konseyde Demirhan 6 oyla 2. aday oldu. Pota: Batuhan, Demirhan.",
  "teams": {
   "blue": [
    "Burçin Oğuz",
    "Batuhan Nazikoğlu",
    "Bahar Kaya",
    "Kübra Satılmış",
    "Tolga Çakuş",
    "Eyüp Can Güneş",
    "Hasan Alp Karabacak",
    "Elif Nilay Özgen",
    "Demirhan Ali Tekin",
    "Şiringül Kaya"
   ],
   "red": [
    "Ayşe Nur İnal",
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Enes Vardar",
    "Simge Çıtak",
    "Şükran Boyraz",
    "Gülbahar Meşe",
    "Koray Saygı",
    "Nurten Ocak Tamer",
    "Şadi Altınay"
   ]
  },
  "title": "1. Hafta 1. Takım Oyunu — Esnaf Lokantası Yaz Yemekleri",
  "week": "1. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captains": {
   "blue": "Burçin Oğuz",
   "red": "Ayşe Nur İnal"
  },
  "date": "10 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Kaptanlık oyunu; 20 dk; iki grup (Eyüp Can + Kübra önce, 5 dk sonra diğerleri); çeşitli domatesler, salça, beyaz peynir, kaşar, iki çeşit biber",
    "name": "menemen",
    "winner": "Burçin Oğuz"
   }
  ],
  "id": "2026-08-10",
  "immunity": null,
  "notes": [
   "Yeni sezon kuralları açıklandı: 4 takım oyunu; kaybeden takım dokunulmazlık oynar, dokunulmazlık kazananı 1 aday söyler, konsey 2. adayı oylar; pazar finali 8 kişiyle; haftada 1 kişi elenir; elenenin yerine yedek gelir.",
   "Mavi kaptan dokunulmazlık rozeti alır; Kırmızı kaptanın böyle bir dokunulmazlığı yok.",
   "❓ Menemen 4.sü Kübra (orta güven — 'mavi giymiştim' + ilk-6 anonsu).",
   "TEAMS DOĞRULAMASI: teams_weeks1-12.csv'in hafta-1 kaydı 3 noktada yanlış — Kırmızı kaptan Armağan değil Ayşe; Ayşe Mavi üye değil Kırmızı kaptan; Batuhan tabloda yok ama Mavi takımda (Burçin'in ilk seçimi). Transkript kazanır.",
   "Şadi'nin kızlar-erkekler takımı teklifi herkes tarafından reddedildi; Ayşe 'saçma bir fikir' dedi."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "1. haftanın kaptanlık günü. Menemen oyunu (20 dk) oynandı; 20 yarışmacı arasında Burçin Oğuz birinci oldu ve ilk Mavi kaptan seçildi. Burçin, karşısına Kırmızı kaptan olarak Ayşe Nur İnal'ı seçti. Takımlar 10'ar kişi olarak kuruldu: Mavi'de Batuhan, Bahar, Kübra, Tolga, Eyüp Can, Hasan Alp, Nilay, Demirhan, Şiringül; Kırmızı'da Armağan, Muhammed, Enes, Simge, Şükran, Gülbahar, Koray, Nurten, Şadi.",
  "teams": {
   "blue": [
    "Burçin Oğuz",
    "Batuhan Nazikoğlu",
    "Bahar Kaya",
    "Kübra Satılmış",
    "Tolga Çakuş",
    "Eyüp Can Güneş",
    "Hasan Alp Karabacak",
    "Elif Nilay Özgen",
    "Demirhan Ali Tekin",
    "Şiringül Kaya"
   ],
   "red": [
    "Ayşe Nur İnal",
    "Armağan Kırant",
    "Muhammed Yahya Haliloğlu",
    "Enes Vardar",
    "Simge Çıtak",
    "Şükran Boyraz",
    "Gülbahar Meşe",
    "Koray Saygı",
    "Nurten Ocak Tamer",
    "Şadi Altınay"
   ]
  },
  "title": "1. Hafta Kaptanlık — Menemen",
  "week": "1. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "8 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Şanlıurfa isotu yaratıcılık; 45 dk; 10 yarışmacı, 7 geçen",
    "name": "Şanlıurfa isotu yaratıcılık",
    "winner": "İrem (Tur 1 en iyi yaratıcı tabak)"
   },
   {
    "detail": "Şef yemeği tatlısı crème brûlée; tencerede/benmari usulü gerekli, fırında bitirmek mantıksız; 35 dk; 7 yarışmacı; yalnızca 1 tabak geçerli sayıldı",
    "name": "crème brûlée",
    "winner": "Koray Saygı"
   }
  ],
  "id": "2026-08-08",
  "immunity": null,
  "notes": [
   "Podyum yok: 'podyuma çıkacak bir ekip yok... ikinci 3üncü teselli ikramiyesi yok.' Jüri tahmini final ikilisi: Sercan vs Koray (resmi değil).",
   "Koray anne babasını kaybetmiş; o sabah mezarlarını ziyaret edip vedalaşmış.",
   "Berin'e tarif verildi iddiası (07.08'e dair, 08.08 sabahı gündeme geldi); 'elit grup' (1. grup) ile 4. grup arasında gerginlik; Ayşe ile Şadi tartışması."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "4. grubun son günü. Tur 1'de Şanlıurfa isotu yaratıcılık (45 dk) oynandı; 10 yarışmacıdan 7'si geçti, Tur 1'in en iyi yaratıcı tabağını İrem yaptı. Tur 2'de şef yemeği crème brûlée (35 dk) yapıldı; 7 tabaktan yalnızca Koray'ınki gerçek bir crème brûlée sayıldı — Koray Saygı 20. ve son önlüğü kazandı. Podyum yoktu. Ana kadro tamamlandı; kalan 9 yarışmacı yedek yarışmasına kaldı.",
  "teams": null,
  "title": "4. Grup 5. Gün — Şanlıurfa Isotu Yaratıcılık ve Crème Brûlée",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "7 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Şef yemeği kuru fasulye ve pilav; süre net açıklanmadı (40/45/50 dk tartışıldı); 11 yarışmacı, 6 geçen",
    "name": "kuru fasulye ve pilav",
    "winner": "Berin (Tur 1 en iyi kuru fasulye)"
   },
   {
    "detail": "Taze üzüm yaprağı; saplar yenilebilir olmalı; süre transkriptte yok; 6 yarışmacı",
    "name": "asma yaprağı yaratıcılık",
    "winner": "Armağan Kırant"
   }
  ],
  "id": "2026-08-07",
  "immunity": null,
  "notes": [
   "❓ Tur 1 süresi net açıklanmadı — 50 dk tartışmada öneri olarak geçti, süre hanesi boş bırakıldı.",
   "Nurettin'in agar-agar olayı: markette agar-agar (ve lesitin) paketlerini cebine koyduğu ihbar edildi; jüri kameradan inceledi, 'ciddi bir sorun yok' dedi ama malzemelerin önce tezgâhta olması gerektiğini hatırlattı.",
   "Tarif verme yasağı uyarısı: bir yarışmacı diğerine yaprağı blanşe etmeyi söyledi; jüri yaratıcılık turunda tarif vermenin yasak olduğunu söyledi."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "4. grubun dördüncü günü. Tur 1'de şef yemeği kuru fasulye ve pilav (süre net açıklanmadı) yapıldı; 11 yarışmacıdan 6'sı geçti, en iyi kuru fasulyeyi Berin yaptı. Tur 2'de asma yaprağı yaratıcılık (süre transkriptte yok) oynandı; Armağan Kırant vegan soğuk çorba ile 19. önlüğü kazandı, finalde İrem ile son ikiye kaldı.",
  "teams": null,
  "title": "4. Grup 4. Gün — Kuru Fasulye ve Pilav ve Asma Yaprağı Yaratıcılık",
  "weekday": "Cuma"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "6 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Üç çeşit erik (yeşil/can, kırmızı, sarı/Angelik); süre transkriptte yok; 12 yarışmacı, 6 geçen",
    "name": "erik yaratıcılık",
    "winner": "Nurettin (Tur 1 en iyi, orta güven)"
   },
   {
    "detail": "Klasik gyoza: altı kızarmış, üstü buharda; hamur %30 nişasta %70 un, sıcak su, patates nişastası; iç lahana, soğan, mantar, sarımsak, zencefil; en az 3 adet; süre transkriptte yok; 6 yarışmacı",
    "name": "sebzeli gyoza",
    "winner": "Şükran Boyraz"
   }
  ],
  "id": "2026-08-06",
  "immunity": null,
  "notes": [
   "❓ Tur 1 en iyi konusunda çelişen iki sinyal var (Nurettin 'birincisin' vs Armağan 'ürünü en iyi kullanarak'); Nurettin orta güvenle en iyi sayıldı.",
   "❓ Tur 1 bonfile tadımcısı İrem'e atandı (dusuk güven — havuz hesabı).",
   "Asuman gyoza turunda çift tadım yaptı (soya sosunu kaşıkla iki kez tattı, Recep'in sosunu kullandı) — jüri 'bu aşamada çok büyük bir hata' dedi. Olabi tabak çıkaramadı."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "4. grubun üçüncü günü. Tur 1'de erik yaratıcılık (3 çeşit erik; süre transkriptte yok) oynandı; 12 yarışmacıdan 6'sı geçti. Tur 2'de sebzeli gyoza (en az 3 adet, klasik altı kızarmış üstü buharda; süre transkriptte yok) yapıldı; Şükran Boyraz 18. önlüğü kazandı, finalde Armağan ile son ikiye kaldı, 3. Nurettin oldu.",
  "teams": null,
  "title": "4. Grup 3. Gün — Erik Yaratıcılık ve Sebzeli Gyoza",
  "weekday": "Perşembe"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "5 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Kremalı bal kabağı çorbası; bal kabağını hissettirmeli; 'Masaya bir şey gelmeyecek'; süre transkriptte yok; 13 yarışmacı, 7 geçen",
    "name": "bal kabağı çorbası",
    "winner": "Olabi ve Armağan Kırant (eş-birinci, Tur 1 en iyi çorba)"
   },
   {
    "detail": "Levrek merkezde yaratıcı tabak; süre transkriptte yok; 7 yarışmacı",
    "name": "levrek yaratıcılık",
    "winner": "Bahar Kaya"
   }
  ],
  "id": "2026-08-05",
  "immunity": null,
  "notes": [
   "❓ Tur 2 üçüncüsü Sercan (orta güven).",
   "❓ Armağan'ın tabağı bir jürinin kişisel birincisiydi ama ilk 3'e girmedi."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "4. grubun ikinci günü; tur sırası tersine döndü. Tur 1'de şef yemeği bal kabağı çorbası (kremalı; süre transkriptte yok) yapıldı; 13 yarışmacıdan 7'si geçti, en iyi çorba Olabi ve Armağan arasında paylaşıldı (eş-birinci, sıralama yok). Tur 2'de levrek yaratıcılık (süre transkriptte yok) oynandı; Bahar Kaya balık köri ile 17. önlüğü kazandı, finalde Şükran ile son ikiye kaldı.",
  "teams": null,
  "title": "4. Grup 2. Gün — Bal Kabağı Çorbası ve Levrek Yaratıcılık",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "4 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Üç çeşit havuç; havuç birkaç farklı şekilde kullanılmalı (sadece püre değil); 45 dk; 14 yarışmacı, 9 geçen (rekor)",
    "name": "havuç yaratıcılık",
    "winner": "Simge Çıtak (Tur 1 en iyi tabak)"
   },
   {
    "detail": "İskender'in başka bir versiyonu; en az 5 adet köfte (~30-50 g); pide yumuşacık + İskender sos + köfte + yoğurt + domates/biber ızgara + tereyağı masada dökülür; bayat ekmek yasak; 45 dk; 9 yarışmacı",
    "name": "Bursa pideli köfte",
    "winner": "Simge Çıtak"
   }
  ],
  "id": "2026-08-04",
  "immunity": null,
  "notes": [
   "Özel davet: Olabi (Nijeryalı Türk, Trabzonlu; daha önce bir 2. turda Tomyum çorbası yapmış — 'ikinci şans'). Abdülcelil daha önce davet edilip çıkamamış.",
   "❓ Olabi: 'Benim ismim Çağdi' transkriptte böyle geçiyor; soyadı bilinmiyor.",
   "❓ Tur 2 değerlendirmesinde geçen 'Osman' muhtemelen Asuman ASR bozukluğu."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "4. grubun ilk günü; ana kadroda 15 kişi var, 5 önlük daha verilecek. Tur 1'de havuç yaratıcılık (45 dk) oynandı; 14 yarışmacıdan 9'u geçti — grup rekoru. Tur 1'in en iyi tabağını Simge yaptı. Tur 2'de Bursa pideli köfte (45 dk, en az 5 köfte) yapıldı; Simge Çıtak 16. önlüğü kazandı, finalde Şerif ile son ikiye kaldı.",
  "teams": null,
  "title": "4. Grup 1. Gün — Havuç Yaratıcılık ve Bursa Pideli Köfte",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "2 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Sumak yaratıcılık; 45 dk; 10 yarışmacı, 7 geçen",
    "name": "sumak yaratıcılık",
    "winner": "Tolga Han (Tur 1 en iyi tabak, orta güven)"
   },
   {
    "detail": "Final tatlısı ekler, 1 adet; 50 dk; 7 yarışmacı",
    "name": "ekler",
    "winner": "Gülbahar Meşe"
   }
  ],
  "id": "2026-08-02",
  "immunity": null,
  "notes": [
   "❓ Transkriptte 'Doğukan' olarak geçen tadımcı yarışmacı listesinde yok; havuz hesabıyla Sultan'a atandı (dusuk güven).",
   "❓ Kazanan anonsunda 'Gürcan' adı geçiyor — kimliği bilinmiyor; ilk-15 sayımında Şadi eksik (ASR/editing boşluğu).",
   "Yaren tur 2'de rahatsızlandı (kalbi sıkıştı, başı döndü, nabzı ölçüldü) — sağlık notu, tartışma değil."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "3. grubun son günü. Tur 1'de sumak yaratıcılık (45 dk) oynandı; 10 yarışmacıdan 7'si geçti, Tur 1'in en iyi tabağını Tolga Han yaptı. Tur 2'de şef yemeği ekler (50 dk, 1 adet) yapıldı; Gülbahar Meşe 15. önlüğü kazandı, finalde Buse ile son ikiye kaldı. Ana kadronun ilk 15'i tamamlandı.",
  "teams": null,
  "title": "3. Grup 5. Gün — Sumak Yaratıcılık ve Ekler",
  "weekday": "Pazar"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "1 Ağustos 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Şef yemeği sebze güveci; 40 dk; 11 yarışmacı, 6 geçen",
    "name": "sebze güveci",
    "winner": "Kübra Satılmış (Tur 1 en iyi güveç)"
   },
   {
    "detail": "Pazı yaratıcılık; 45 dk; 6 yarışmacı",
    "name": "pazı yaratıcılık",
    "winner": "Kübra Satılmış"
   }
  ],
  "id": "2026-08-01",
  "immunity": null,
  "notes": [
   "❓ Transkriptte 'Bu oyun birinci ve kazananı >> Buse' satırları var — ASR bozukluğu; kazanan Kübra (önlük konuşması + 02.08 açılışı 'Kübra hem ilk yemekte hem ikinci yemekte birinci oldu' + web kaydı).",
   "❓ Balkonda 'Nefise' adı bir kez geçiyor — kimliği bilinmiyor.",
   "31.07 balkon kavgasının devamı: Şadi'nin balkondan yardım ettiği iddiası; Batuhan özür diledi; Demirhan 'önlük giymeyen konuşmasın' dedi."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "3. grubun dördüncü günü. Tur 1'de şef yemeği sebze güveci (40 dk) yapıldı; 11 yarışmacıdan 6'sı geçti, en iyi güveci Kübra yaptı. Tur 2'de pazı yaratıcılık (45 dk) oynandı; Kübra pazı sarmalı karides ile 14. önlüğü kazandı, finalde Buse ile son ikiye kaldı.",
  "teams": null,
  "title": "3. Grup 4. Gün — Sebze Güveci ve Pazı Yaratıcılık",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "31 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Kiraz yaratıcılık; 45 dk; 12 yarışmacı, 6 geçen",
    "name": "kiraz yaratıcılık",
    "winner": "Ayşe Nur İnal (Tur 1 en iyi tabak)"
   },
   {
    "detail": "Hamur kıyır kıyır, yumurtalı; iç kıyma, chorizo, patates, kişniş, soğan, sarımsak; yan sos domatesli sarımsaklı İspanyol sos ayrı kapta; yarım ay katlama + çimdikleme; fırında veya kızartma; süre transkriptte yok; 6 yarışmacı",
    "name": "Empanada",
    "winner": "Ayşe Nur İnal"
   }
  ],
  "id": "2026-07-31",
  "immunity": null,
  "notes": [
   "Empanada web kaydında '[teyit edilecek — tek kaynak Instagram özet hesabı]' idi; transkript doğruladı.",
   "❓ İki kimliksiz tadım (kirazlı kek → Buse, tortellini → Türkan) eleme hesabıyla atandı (orta güven).",
   "Balkonda kavga: Celil (Abdülcelil) birini 'kötü bir insan' diye çağırdı; Şiringül önlüğünü alırken alkışlanmadığını söyledi; balkondan tarif/hint verildiği iddia edildi; Şadi suçlandı."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "3. grubun üçüncü günü. Tur 1'de kiraz yaratıcılık (45 dk) oynandı; 12 yarışmacıdan 6'sı geçti, Tur 1'in en iyi tabağını Ayşe yaptı (somon gravlaks, kiraz kür). Tur 2'de şef yemeği Empanada yapıldı; Ayşe Nur İnal 13. önlüğü kazandı, finalde Kübra ile son ikiye kaldı.",
  "teams": null,
  "title": "3. Grup 3. Gün — Kiraz Yaratıcılık ve Empanada",
  "weekday": "Cuma"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "30 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Kuzu eti, nohut, buğday; terbiye limon+yumurta+un+yoğurt; 45 dk; 13 yarışmacı, 7 geçen",
    "name": "Düğün çorbası",
    "winner": null
   },
   {
    "detail": "Dana kıyma ile her şey serbest (Türk, yabancı, klasik, modern, tuzlu); 45 dk; 7 yarışmacı",
    "name": "dana kıyma yaratıcılık",
    "winner": "Muhammed Yahya Haliloğlu"
   }
  ],
  "id": "2026-07-30",
  "immunity": null,
  "notes": [
   "❓ Tur 1 en iyi çorba Sultan ile Gül arasında çözülemedi — en iyi atanmadı.",
   "Bölüm açılışı önceki bölümün özeti ve stüdyo sohbeti (ana kadro üyeleriyle) — yarışma bilgisi değil."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "3. grubun ikinci günü; tur sırası tersine döndü. Tur 1'de şef yemeği Düğün çorbası (45 dk) yapıldı; 13 yarışmacıdan 7'si geçti. Tur 2'de dana kıyma yaratıcılık (45 dk) oynandı; Muhammed köfte + kebap ile birinci olup 12. önlüğü kazandı, finalde Batuhan ile son ikiye kaldı.",
  "teams": null,
  "title": "3. Grup 2. Gün — Düğün Çorbası ve Dana Kıyma Yaratıcılık",
  "weekday": "Perşembe"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "29 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Taze bezelye yıldız olmalı (garnitür değil; etli bezelye yasak); 45 dk; 14 yarışmacı, 8 geçen",
    "name": "bezelye yaratıcılık",
    "winner": "Kübra Satılmış (Tur 1 en iyi tabak)"
   },
   {
    "detail": "Dana kaburga + kuzu kol + kuzu boşluğu, zırh; Samandağ biber uyarısı; 1 adet tırnaklı pide; salçalı su; 40 dk; 8 yarışmacı",
    "name": "Hatay usulü tepsi kebabı",
    "winner": "Tolga Çakuş"
   }
  ],
  "id": "2026-07-29",
  "immunity": null,
  "notes": [
   "❓ 3. gruptaki 'Batuhan' soyadı bilinmiyor; Batuhan Nazikoğlu değil; süre bitiminden sonra tabağı sildiği için tabağı tadılmadı (kural ihlali).",
   "❓ 'Togan/Tolgan' ASR formları = Tolga Han; Tolga Çakuş'tan ayrı kişi (30.07'de isim benzerliği doğrulandı).",
   "❓ Tur 2'de 3./4. sıra (Gül / Kübra) belirsiz; '4üncü başarılı kebap' kimliği çözülemedi."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "3. grubun ilk günü. Tur 1'de taze bezelye yaratıcılık (45 dk) oynandı; 14 yarışmacıdan 8'i geçti, Tur 1'in en iyi tabağını Kübra yaptı. Tur 2'de Hatay usulü tepsi kebabı (40 dk) yapıldı; Tolga Çakuş 'mükemmele yakın' kebabıyla 11. önlüğü kazandı, finalde Muhammed ile son ikiye kaldı.",
  "teams": null,
  "title": "3. Grup 1. Gün — Bezelye Yaratıcılık ve Hatay Usulü Tepsi Kebabı",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "27 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Tur 1, 45 dk. 10 yarışmacı; 6'sı üst tura geçti (Faruk, Burçin, Nesibe, Betül, Fatmanur, Ferdi). Öne çıkan tabak: Burçin'in sucuğu.",
    "name": "Yenibahar yaratıcılık",
    "winner": "Burçin"
   },
   {
    "detail": "Tur 2 (final), 45 dk. Klasik İtalyan tiramisu: kedi dili kendileri yapıldı, sabayon + mascarpone, ara çikolata parçacıkları, üstte kakao. Sıralama: 1. Burçin, 2. Nesibe, 3. Fatmanur, 4. Betül, 5. Faruk, 6. Ferdi.",
    "name": "Tiramisu",
    "winner": "Burçin"
   }
  ],
  "id": "2026-07-27",
  "immunity": null,
  "notes": [
   "Önlük 10: Burçin — 5/5 Tur 2, hep ilk 3.",
   "Nesibe 3 kez 2. oldu (24, 26, 27 Temmuz).",
   "Yedek seçilmedi; kalan 9 yarışmacı yedekler yarışmasına devam ediyor.",
   "Tartışmalar: Şadi'nin alkışlanmaması; 'kral ve kraliçe' (Batuhan/Şiringül) iddiası; Eyüp Can'ın sessizliği; Fatmanur'un şarkı şikâyeti; Abdülcelil–Hasan Alp atışması; Faruk–Ferdi yer değişimi.",
   "Web kaydı (yenibahar + tiramisu) transkriptle uyumlu, çelişki yok."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "2. Grup'un son günü. 10 yarışmacı yenibahar yaratıcılıkta yarıştı, 6'sı Tur 2'ye geçti. Finalde klasik tiramisu yapıldı; Burçin hem Tur 1'de sucuk tabağıyla hem Tur 2'de tiramisu birincisiyle 10. ve son önlüğü aldı. İlk 10 tamamlandı: Batuhan, Nilay, Hasan Alp, Şiringül, Enes, Eyüp Can, Demirhan, Nurten, Şadi, Burçin.",
  "teams": null,
  "title": "Ana Kadro Seçimi — 10. Önlük: Burçin (Yenibahar + Tiramisu)",
  "week": "0. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "26 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Tur 1, 45 dk. 11 yarışmacı; 5'i üst tura geçti (Burçin, Betül, Nesibe, Şadi, Fatmanur). Tur 1 birincisi: Nesibe.",
    "name": "Ege usulü çiçek enginar dolması",
    "winner": "Nesibe"
   },
   {
    "detail": "Tur 2 (final), 45 dk. Sıralama: 1. Şadi (krep suzette), 2. Nesibe (kabak dolması), 3. Burçin (naneli karides tempura), 4. Betül (çift renkli tortellini ❓ orta), 5. Fatmanur (sıra açıklanmadı).",
    "name": "Nane yaratıcılık",
    "winner": "Şadi"
   }
  ],
  "id": "2026-07-26",
  "immunity": null,
  "notes": [
   "Önlük 9: Şadi.",
   "Esra geri döndü ve özür diledi (25 Temmuz'da çekilmişti).",
   "Tartışmalar: Ferdi vs Somer Şef (enginarın üstünü kesme); Furkan'ın yukarıdan yardım isyanı; Burçin'in 'risotto' yorumuyla moralinin bozulması; Fatmanur'un ağlaması; Abdülcelil'in hayat hikâyesi.",
   "❓ Betül'ün Tur 1 enginar detayları [bulunamadı]; tortellini = Betül ❓ orta; Şadi'nin soyadı transkriptte yok.",
   "Web kaydında Şadi'nin yemekleri [bulunamadı] idi — transkriptle dolduruldu; çelişki yok."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "2. Grup 4. gün. 11 yarışmacı Ege usulü çiçek enginar dolması yaptı, 5'i Tur 2'ye geçti; Tur 1 birincisi Nesibe ('çok açık ara'). Finalde nane yaratıcılıkta Şadi'nin krep suzette'i 9. önlüğü aldı. Esra bir gün önce çekildiğini açıkladıktan sonra geri döndü ve özür diledi.",
  "teams": null,
  "title": "Ana Kadro Seçimi — 9. Önlük: Şadi (Enginar Dolması + Nane)",
  "week": "0. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "25 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Tur 1, 45 dk. 12 yarışmacı; 7'si üst tura geçti (Ferdi, Burçin, Betül, Nurten, Faruk, Temanur, Nesibe). Şef tabağı: Faruk ve Betül; 3. Nurten. Şadi değerlendirmeye alınmadı (süre sonrası tabak silme). Esra Tur 2 öncesi çekildi.",
    "name": "Yenidünya yaratıcılık",
    "winner": null
   },
   {
    "detail": "Tur 2 (final), 50 dk. Sıralama: 1. Nurten, 2. Faruk, 3. Burçin, 4. Nesibe; elenenler Betül, Ferdi, Temanur.",
    "name": "Su böreği",
    "winner": "Nurten"
   }
  ],
  "id": "2026-07-25",
  "immunity": null,
  "notes": [
   "Önlük 8: Nurten — su böreği 'textbook' bulundu.",
   "Esra Tur 2 öncesi kendi inisiyatifiyle çekildi (26 Temmuz'da geri döndü).",
   "Şadi süre bitiminden sonra tabağını sildi — kural ihlali, değerlendirmeye alınmadı; yemeği [bulunamadı].",
   "Ferdi market sırasında fırın açtığı için 1 dakika cezalıydı.",
   "Tartışmalar: dörtlü grup iddiası (iki farklı anlatım); Esra'nın çekilmesi; Şadi'nin kural ihlali.",
   "Web kaydı (yenidünya + su böreği) transkriptle uyumlu, çelişki yok."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "2. Grup 3. gün. 12 yarışmacı yenidünya yaratıcılıkta yarıştı; Faruk ve Betül şef tabağı çıkardı, Nurten 3. oldu. Şadi süre sonrası tabağını sildiği için değerlendirmeye alınmadı. Esra Tur 2 öncesi yarışmadan çekildi. Finalde su böreğini en iyi yapan Nurten 8. önlüğü aldı.",
  "teams": null,
  "title": "Ana Kadro Seçimi — 8. Önlük: Nurten (Yenidünya + Su Böreği)",
  "week": "0. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "24 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Tur 1, 40 dk. 13 yarışmacı; 6'sı üst tura geçti (Nesibe, Betül, Burçin, Esra, Fatmanur, Demirhan). En başarılı çorbanın ismi ASR'da yakalanamadı [bulunamadı]; Demirhan en iyi 3'teydi.",
    "name": "Yüksük çorbası",
    "winner": null
   },
   {
    "detail": "Tur 2 (final), 45 dk. Sıralama: 1. Demirhan (ciğer pate elmalı), 2. Nesibe, 3. Burçin; elenenler Fatmanur, Betül, Esra.",
    "name": "Kuzu ciğeri yaratıcılık",
    "winner": "Demirhan"
   }
  ],
  "id": "2026-07-24",
  "immunity": null,
  "notes": [
   "Önlük 7: Demirhan.",
   "Eyüp Can ve Abdülcelil barıştı (çiğ köfte; künefe Urfa'nın şakası; başkanlık devri).",
   "Tartışmalar: Fatmanur–Şadi 'az konuşun' kavgası; dörtlü kadın grubu iddiası (iki anlatım); Şadi'nin çift tadımı; Esra'nın kişisel açıklaması.",
   "❓ Esra/Burçin Tur 1 tadım segmentleri yok (detay [bulunamadı]); Esra'nın 'yükseliş' tabağı ❓ orta; 'duy' segmenti = Faruk ❓ orta; parmağını kesen kişi bilinmiyor.",
   "Web kaydında Demirhan'ın yemekleri [bulunamadı] idi — transkriptle dolduruldu; çelişki yok."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "2. Grup 2. gün. 13 yarışmacı yüksük çorbası yaptı, 6'sı Tur 2'ye geçti. Finalde kuzu ciğeri yaratıcılıkta Demirhan'ın ciğer pate elmalı tabağı 'açık ara en iyi tabak' seçildi ve 7. önlüğü aldı. Nesibe 2. oldu.",
  "teams": null,
  "title": "Ana Kadro Seçimi — 7. Önlük: Demirhan (Yüksük Çorbası + Kuzu Ciğeri)",
  "week": "0. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "23 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Tur 1, 45 dk. 14 yarışmacı; 7'si üst tura geçti (Ferdi, Fatmanur, Eyüp Can, Şadi, Burçin, Faruk, Demirhan). Şef tabağı: Demirhan + 2 isim ASR'da kayıp. 4 Tur 1 tabağı isimsiz kaldı (atama bilinmiyor).",
    "name": "Taze fasulye yaratıcılık",
    "winner": null
   },
   {
    "detail": "Tur 2 (final), 45 dk. Sıralama: 1. Eyüp Can, 2. Burçin, 3. Demirhan (eleme yoluyla ❓ yuksek), 4. Şadi, 5. Fatmanur (eleme yoluyla ❓ yuksek); elenenler Faruk, Ferdi.",
    "name": "Altı Ezmeli Kebap",
    "winner": "Eyüp Can"
   }
  ],
  "id": "2026-07-23",
  "immunity": null,
  "notes": [
   "Önlük 6: Eyüp Can.",
   "2. Grup kadrosu: Nesibe, Fatmanur, Burçin, Demirhan, Esra, Nurten, Abdülcelil (davetle döndü), Eyüp Can, Betül, Temanur, Ferdi, Furkan, Şadi, Faruk.",
   "Tartışmalar: Burçin'in ilaç dağıtma şakası; Hatay–Urfa yemek tartışması; Ferdi'nin 'hak etmeyen biri var' çıkışı; Esra'nın '1.5 yılda şef olacağım' iddiası.",
   "❓ İlk tanıtım segmentindeki yarışmacı = Nesibe ❓ orta; 4 isimsiz Tur 1 tabağı atanamadı; Abdülcelil'in tam adı 'Mehmet Abdülcelil' olabilir ❓ orta.",
   "Web kaydı (Ayşe Kadın fasulyesi + Altı Ezmeli Kebap) transkriptle uyumlu, çelişki yok."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "2. Grup 1. gün. 14 yarışmacı taze fasulye (Ayşe Kadın + çalı) yaratıcılıkta yarıştı, 7'si Tur 2'ye geçti. Finalde Altı Ezmeli Kebap'ı en iyi yapan Eyüp Can 6. önlüğü aldı; Burçin 2., Demirhan 3. oldu.",
  "teams": null,
  "title": "Ana Kadro Seçimi — 6. Önlük: Eyüp Can (Taze Fasulye + Altı Ezmeli Kebap)",
  "week": "0. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "21 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Tur 1, 45 dk. 10 yarışmacı; 6'sı üst tura geçti (Fazlı, Hatice, Fatma, Enes, Hami Efe, Emre). En başarılı 2 tabak: Enes ve Hami Efe (sıra anonsu ASR'da bozuk ❓ orta).",
    "name": "Kimyon yaratıcılık",
    "winner": "Enes"
   },
   {
    "detail": "Tur 2 (final), 45 dk. Sıralama: 1. Enes, 2. Emre, 3. Hami Efe, 4. Fatma, 5. Fazlı, 6. Hatice.",
    "name": "Kazan dibi",
    "winner": "Enes"
   }
  ],
  "id": "2026-07-21",
  "immunity": null,
  "notes": [
   "Önlük 5: Enes Vardar — 1. Grup tamamlandı (Batuhan, Nilay, Hasan Alp, Şiringül, Enes).",
   "Jüri planı: 3 grup × 5 = 15 ana kadro (söylendiği gibi kaydedildi, doğrulanmadı).",
   "Fazlı ilk kez Tur 2'ye çıktı.",
   "Web kaydı (kimyon + kazandibi; finalde Emre ile son ikiye kaldı) transkriptle uyumlu, çelişki yok."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "1. Grup son günü. 10 yarışmacı kimyon yaratıcılıkta yarıştı, 6'sı Tur 2'ye geçti; Enes ve Hami Efe Tur 1'in en başarılı 2 tabağını yaptı. Finalde kazan dibini en iyi yapan Enes 5. önlüğü aldı; 1. Grup tamamlandı.",
  "teams": null,
  "title": "Ana Kadro Seçimi — 5. Önlük: Enes (Kimyon + Kazan Dibi)",
  "week": "0. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "20 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Tur 1, 40 dk. 11 yarışmacı; 7'si üst tura geçti (Enes, Mine, Şiringül, Beyhan, Cansu, Hatice, Nevzat). Tur 1 birincisi: Cansu.",
    "name": "Falafel",
    "winner": "Cansu Şöhret"
   },
   {
    "detail": "Tur 2 (final), 45 dk. Sıralama: 1. Şiringül (dana dil), 2. Enes, 3. Nevzat; 4.-7. sıralar açıklanmadı (Cansu, Mine, Beyhan, Hatice).",
    "name": "Kuzu kulağı yaratıcılık",
    "winner": "Şiringül Kaya"
   }
  ],
  "id": "2026-07-20",
  "immunity": null,
  "notes": [
   "Önlük 4: Şiringül Kaya.",
   "Mine 3/3 Tur 2 görünümüyle tek yarışmacı (açılışta söylendi).",
   "❓ Tur 2'de 4.-7. sıralar açıklanmadı.",
   "Web kaydı (falafel + kuzu kulağı) transkriptle uyumlu, çelişki yok."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "1. Grup 4. gün. 11 yarışmacı falafel yaptı, 7'si Tur 2'ye geçti; Tur 1 birincisi Cansu, en güzel falafel Mine'ninkiydi ama sos hatası nedeniyle 1. olamadı. Finalde kuzu kulağı yaratıcılıkta Şiringül'ün dana dili 4. önlüğü aldı.",
  "teams": null,
  "title": "Ana Kadro Seçimi — 4. Önlük: Şiringül (Falafel + Kuzu Kulağı)",
  "week": "0. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "19 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Tur 1, 45 dk. 12 yarışmacı; 5'i üst tura geçti (Beyhan, Mine, Hasan Alp, Şiringül, Emre). Tur 1 birincisi: Hasan Alp. Cansu'nun yemeği [bulunamadı] (satır açılmadı).",
    "name": "Kayısı yaratıcılık",
    "winner": "Hasan Alp Karabacak"
   },
   {
    "detail": "Tur 2 (final), 45 dk. Minimum 3 kat. Sıralama: 1. Hasan Alp, 2. Şiringül, 3. Emre, 4. Mine, 5. Beyhan.",
    "name": "Lazanya",
    "winner": "Hasan Alp Karabacak"
   }
  ],
  "id": "2026-07-19",
  "immunity": null,
  "notes": [
   "Önlük 3: Hasan Alp Karabacak.",
   "Nevzat 1 dakika geç başlama cezası aldı (dolap açık bıraktı).",
   "❓ Poğaça atfı = Beyhan ❓ dusuk; kayısı dolması atfı = Fazlı ❓ orta; Cansu'nun Tur 1 yemeği [bulunamadı].",
   "Web kaydı (Hasan Alp önlüğü) doğrulandı; yemek detayları transkriptle dolduruldu; çelişki yok."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "1. Grup 3. gün. 12 yarışmacı kayısı yaratıcılıkta yarıştı, 5'i Tur 2'ye geçti; Tur 1 birincisi Hasan Alp (levrek + kayısı turşusu). Finalde lazanyayı en iyi yapan Hasan Alp 3. önlüğü aldı. Nevzat 1 dakika geç başlama cezası aldı.",
  "teams": null,
  "title": "Ana Kadro Seçimi — 3. Önlük: Hasan Alp (Kayısı + Lazanya)",
  "week": "0. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "18 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Tur 1, 45 dk. 13 yarışmacı; 6'sı üst tura geçti (Nilay, Mine, Hami Efe, Nevzat, Hasan Alp, Cansu). Tur 1 birincisi: Nevzat. Hatice kural hatası yaptı (süre sonrası ekmek koydu, tabağı değerlendirmeye alınmadı).",
    "name": "Fransız usulü soğan çorbası",
    "winner": "Nevzat"
   },
   {
    "detail": "Tur 2 (final), 45 dk. Sıralama: 1. Nilay (tavuk sarma), 2. Hami Efe, 3. Hasan Alp, 4. Nevzat, 5. Mine, 6. Cansu.",
    "name": "Tavuk yaratıcılık",
    "winner": "Elif Nilay Özgen"
   }
  ],
  "id": "2026-07-18",
  "immunity": null,
  "notes": [
   "Önlük 2: Elif Nilay Özgen.",
   "'41 tabak' doğrulaması bu bölümde geçiyor (14+8+13+6).",
   "Web kaydında 18 Temmuz'un bireysel tabak detayları yoktu — transkript doldurdu; webdeki Tur 2 'katildi' sonuçları sıralı sonuçlarla düzeltildi. Çelişki yok."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "1. Grup 2. gün. 13 yarışmacı Fransız usulü soğan çorbası yaptı, 6'sı Tur 2'ye geçti; Tur 1 birincisi Nevzat ('açık ara'). Finalde tavuk yaratıcılıkta Nilay'ın tavuk sarması 2. önlüğü aldı.",
  "teams": null,
  "title": "Ana Kadro Seçimi — 2. Önlük: Nilay (Soğan Çorbası + Tavuk)",
  "week": "0. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "17 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Tur 1, 45 dk. 14 yarışmacı; 8'i üst tura geçti (Batuhan, Nilay, Emre, Fatma, Hami Efe, Hasan Alp, Hatice, Mine). Tur 1 birincisi: Mine (tuzlu pataşu).",
    "name": "Biber yaratıcılık",
    "winner": "Mine"
   },
   {
    "detail": "Tur 2 (final), 45 dk. Sıralama: 1. Batuhan, 2. Hasan Alp, 3. Emre; elenenler Hami Efe, Nilay, Hatice, Mine, Fatma.",
    "name": "Ali Nazik",
    "winner": "Batuhan Nazikoğlu"
   }
  ],
  "id": "2026-07-17",
  "immunity": null,
  "notes": [
   "Önlük 1: Batuhan Nazikoğlu.",
   "RECONCILE: LISTE.md ile tam uyum. Veri setindeki 2 çıkarım satırı (Batuhan — Somon bayıldı; Şiringül — Ciğer) bu transkriptle doğrulandı, güven orta → yuksek.",
   "Elenenler ertesi gün geri döner ('yarın sizin için tabii ki de şans devam ediyor').",
   "CSV'de yalnızca 2 düzeltme satırı var; 17 Temmuz'un geri kalanı veri setinde zaten mevcut."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "1. Grup 1. gün. 14 yarışmacı biber yaratıcılıkta yarıştı, 8'i Tur 2'ye geçti; Tur 1 birincisi Mine (tuzlu pataşu). Finalde Ali Nazik'i kurallara uygun yapan tek yarışmacı Batuhan 1. önlüğü aldı. LISTE.md ile tam uyum (RECONCILE).",
  "teams": null,
  "title": "Ana Kadro Seçimi — 1. Önlük: Batuhan (Biber + Ali Nazik)",
  "week": "0. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "16 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Üçlü düello. Sıralama: 1. Batuhan Dağlı, 2. Amin Sasani, 3. Burak Yıldız. Süre transkriptte belirtilmemiş [bulunamadı].",
    "name": "Hamburger",
    "winner": "Batuhan Dağlı"
   },
   {
    "detail": "Üçlü düello, 25 dk. Üç yarışmacı da (Rüya Tekin, Ayça, ismi geçmeyen Uşaklı yarışmacı) standartı tutturamadı; kazanan yok.",
    "name": "Çikolatalı sufle"
   },
   {
    "detail": "Üçlü düello, 25 dk, 3 adet. Sıralama: 1. Nurten Ocak Tamer, 2. Miray/Mirac Çalışkan ❓ dusuk, 3. Altın Güsevim.",
    "name": "Çiğ börek",
    "winner": "Nurten Ocak Tamer"
   },
   {
    "detail": "Üçlü düello, 45 dk. Sıralama: 1. Tolga, 2. Kenan Bektaş. Ahmet Taylan Duman kaza nedeniyle çekildi (yarışmadı).",
    "name": "Bursa Cantık pidesi",
    "winner": "Tolga"
   }
  ],
  "id": "2026-07-16",
  "immunity": null,
  "notes": [
   "3. tura geçenler: Batuhan Dağlı, Nurten Ocak Tamer, Tolga.",
   "Ahmet Taylan Duman motosiklet kazası (ciddi kol kırıkları) nedeniyle çekildi; seneye 2. tura davetli.",
   "❓ Sufle düellosundaki Uşaklı yarışmacının ismi [bulunamadı]; Ayça'nın soyadı [bulunamadı]; Miray/Mirac ilk isim ❓ dusuk; Tolga'nın soyadı transkriptte yok.",
   "Tur 1 geri dönüşleri daha erken bir tarihe aittir (tarih transkriptte belirtilmiyor)."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "Seçim 2. turu: 4 üçlü düello, 12 yarışmacı. Kazananlar 3. tura (ana kadro seçimi) geçti: Batuhan Dağlı (hamburger), Nurten Ocak Tamer (çiğ börek), Tolga (Bursa Cantık pidesi). Çikolatalı sufle düellosunda üç yarışmacı da standartı tutturamadı, kimse geçemedi. Ahmet Taylan Duman motosiklet kazası nedeniyle çekildi.",
  "teams": null,
  "title": "2. Tur — Üçlü Düello (Hamburger, Sufle, Çiğ Börek, Cantık)",
  "week": "0. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "15 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Üçlü düello, 20 dk. Sıralama: 1. Enes, 2. Yakup Yıldız, 3. Levent Odabaş.",
    "name": "Sezar Salata",
    "winner": "Enes"
   },
   {
    "detail": "Üçlü düello. Sıralama: 1. Temanur Korkmaz, 2. Şeyma Çalık, 3. Mesut Çetinkaya. Süre transkriptte belirtilmemiş [bulunamadı].",
    "name": "Karidesli avokadolu tako",
    "winner": "Temanur Korkmaz"
   },
   {
    "detail": "Üçlü düello. Sıralama: 1. Türkan Arı, 2. Ayşegül, 3. Zeynep Kılıçparlar. Süre transkriptte belirtilmemiş [bulunamadı].",
    "name": "İrmik helvası",
    "winner": "Türkan Arı"
   },
   {
    "detail": "Üçlü düello, 40 dk. Sıralama: 1. Mehmet, 2. Ferit Altıntop, 3. Soner Aksür.",
    "name": "Beyti Kebabı",
    "winner": "Mehmet"
   }
  ],
  "id": "2026-07-15",
  "immunity": null,
  "notes": [
   "3. tura geçenler: Enes, Temanur Korkmaz, Türkan Arı, Mehmet.",
   "❓ Mehmet'in soyadı ❓ dusuk ('Mehmet Şerifiz' / 'Mehmet Ense'); Enes'in Tur 1 yemeği adı ASR'da bozuk ('Burdu soslu bonfile', muhtemelen Bordelaise).",
   "Tur 1 geri dönüşleri daha erken bir tarihe aittir (tarih transkriptte belirtilmiyor)."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "Seçim 2. turu: 4 üçlü düello, 12 yarışmacı. Kazananlar 3. tura (ana kadro seçimi) geçti: Enes (Sezar Salata), Temanur Korkmaz (karidesli avokadolu tako), Türkan Arı (irmik helvası), Mehmet (Beyti Kebabı).",
  "teams": null,
  "title": "2. Tur — Üçlü Düello (Sezar Salata, Tako, İrmik Helvası, Beyti)",
  "week": "0. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "14 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "25 dk",
    "name": "Kıymalı kaşarlı gözleme",
    "winner": "Koray Saygı"
   },
   {
    "detail": "30 dk; herkes kendi balığını seçti",
    "name": "Terbiyeli balık çorbası",
    "winner": "Hatice Yurttaş Demir"
   },
   {
    "detail": "Min 3 adet; süre [bulunamadı]",
    "name": "Çüros + acı çikolata sos",
    "winner": "Simge"
   },
   {
    "detail": "40 dk, mangalda",
    "name": "Patlıcan kebabı + lavaş",
    "winner": "Yalçın Ballı"
   }
  ],
  "id": "2026-07-14",
  "immunity": null,
  "notes": [
   "Düello 4 kazanan anonsu ASR'de çelişkili (Hasan/Yalçın) — geri bildirim Yalçın'ı destekliyor, ❓ orta.",
   "Gülşen düelloda tabak çıkaramadı."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "1. turda 9 yarışmacı geçti; 4 üçlü düello yapıldı. Koray Saygı (gözleme), Hatice Yurttaş Demir (terbiyeli balık çorbası), Simge (çüros) ve Yalçın Ballı (patlıcan kebabı, ❓ orta) 3. tura çıktı. Gülşen çüros çıkaramadı.",
  "teams": null,
  "title": "Seçim Turu — Gözleme, Terbiye Balık Çorbası, Çüros ve Patlıcan Kebabı Düelloları",
  "week": "0. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "13 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Süre [bulunamadı]",
    "name": "Süt helvası",
    "winner": "Beyrin Demirkol"
   },
   {
    "detail": "30 dk; Mehmet Şef'in imza yemeği",
    "name": "Sakızlı ahtapot",
    "winner": "Üveys Kürşat Eroğlu"
   },
   {
    "detail": "15 dk",
    "name": "Menemen",
    "winner": "Gökçe"
   },
   {
    "detail": "30 dk; taze makarna, parmesan sos",
    "name": "Fettuccine Alfredo",
    "winner": "Demirhan Eltekin"
   }
  ],
  "id": "2026-07-13",
  "immunity": null,
  "notes": [
   "Masya Tırpan 1. turda KAŞIK hediyesi aldı."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "1. turda 12 yarışmacı geçti; 4 üçlü düello yapıldı. Beyrin Demirkol (süt helvası), Üveys Kürşat Eroğlu (sakızlı ahtapot), Gökçe (menemen) ve Demirhan Eltekin (fettuccine Alfredo) 3. tura çıktı. Masya Tırpan KAŞIK hediyesi aldı.",
  "teams": null,
  "title": "Seçim Turu — Süt Helvası, Sakızlı Ahtapot, Menemen ve Fettuccine Alfredo Düelloları",
  "week": "0. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "12 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "35 dk",
    "name": "Kadın budu köfte",
    "winner": "Fatmanur Yazıcı"
   },
   {
    "detail": "25 dk; 1 porsiyon, kendi kabında",
    "name": "Künefe",
    "winner": "Alkan Sapmaz"
   },
   {
    "detail": "40 dk; min 10 adet",
    "name": "Etli yaprak sarma",
    "winner": "Çiğdem Korkmaz Gülkan"
   },
   {
    "detail": "35 dk; baby patates + Bavyera patates salatası",
    "name": "Viyana şnitzel",
    "winner": "Emre Can Ilkilmez"
   }
  ],
  "id": "2026-07-12",
  "immunity": null,
  "notes": [
   "Janet Kayar'a gelecek yıl ön elemesiz 1. tur hakkı teklif edildi.",
   "Acarkan Yukarı olası yedek olarak not edildi.",
   "Zümrüt Sarıgül ve Şükran Boyraz annelerinin anısına pişirdi."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "1. turda 12 yarışmacı geçti; 4 üçlü düello yapıldı. Fatmanur Yazıcı (kadın budu köfte), Alkan Sapmaz (künefe), Çiğdem Korkmaz Gülkan (etli yaprak sarma) ve Emre Can Ilkilmez (Viyana şnitzel) 3. tura çıktı. Acarkan Yukarı olası yedek olarak not edildi.",
  "teams": null,
  "title": "Seçim Turu — Kadın Budu Köfte, Künefe, Etli Yaprak Sarma ve Viyana Şnitzel Düelloları",
  "week": "0. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "11 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Süre [bulunamadı]",
    "name": "Porcini mantarlı risotto",
    "winner": "İrem Güven"
   },
   {
    "detail": "30 dk",
    "name": "Edirne tava ciğeri + fasulye piyazı",
    "winner": "Elif"
   },
   {
    "detail": "Kazanan yok — üç yarışmacı da tabak çıkaramadı",
    "name": "Beyaz çikolatalı orman meyveli soslu panna cotta",
    "winner": null
   },
   {
    "detail": "40 dk",
    "name": "Kilis tava + tırnaklı pide",
    "winner": "Eyüp Can"
   }
  ],
  "id": "2026-07-11",
  "immunity": null,
  "notes": [
   "Panna cotta düellosu: Mehmet, Aziz, Enes — üçü de elendi, kazanan yok.",
   "Abdulcelil Erkan olası yedek olarak not edildi."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "1. turda 10 yarışmacı geçti; 4 düello yapıldı ama panna cotta düellosunda üç yarışmacı da tabak çıkaramadı ve kazanan olmadı. İrem Güven (risotto), Elif (Edirne tava ciğeri) ve Eyüp Can (Kilis tava) 3. tura çıktı — bu bölümden sadece 3 kişi geçti. Abdulcelil Erkan olası yedek olarak not edildi.",
  "teams": null,
  "title": "Seçim Turu — Risotto, Edirne Tava Ciğeri, Panna Cotta ve Kilis Tava Düelloları",
  "week": "0. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "10 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "30 dk",
    "name": "Terbiyeli levrek buğlama",
    "winner": "Tolga Han Özden"
   },
   {
    "detail": "30 dk",
    "name": "Pesto soslu gnocchi Genovese",
    "winner": "Kübra Satılmış"
   },
   {
    "detail": "40 dk",
    "name": "Ekşili kuru dolma",
    "winner": "Armağan Kant"
   },
   {
    "detail": "20 dk; saray mutfağı aşçı alım yemeği",
    "name": "Soğanlama",
    "winner": "Nevzat Güzel"
   }
  ],
  "id": "2026-07-10",
  "immunity": null,
  "notes": [
   "Cihan Günay yemeğini tahtada bıraktı — tadım dışı elendi.",
   "Onur Güven Yalçın yemeği ocakta bıraktı — kural gereği elendi.",
   "Ekşili kuru dolma düellosunda 2./3. sıra ayrışmadı ❓."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "1. turda 12 yarışmacı geçti; 4 üçlü düello yapıldı. Tolga Han Özden (levrek buğlama), Kübra Satılmış (gnocchi), Armağan Kant (ekşili kuru dolma) ve Nevzat Güzel (soğanlama) 3. tura çıktı. Cihan Günay yemeğini tamamlayamadı, Onur Güven Yalçın yemeği ocakta bıraktığı için kural gereği elendi.",
  "teams": null,
  "title": "Seçim Turu — Levrek Buğlama, Gnocchi, Ekşili Kuru Dolma ve Soğanlama Düelloları",
  "week": "0. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "09 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "35 dk",
    "name": "Kalamar dolması",
    "winner": "Sercan Okyay"
   },
   {
    "detail": "35 dk; film versiyonu",
    "name": "Ratatouille",
    "winner": "Hüseyin Kekeçim"
   },
   {
    "detail": "Süre [bulunamadı]",
    "name": "Tagliatelle Bolognese",
    "winner": "Ayşe Nur İnal"
   },
   {
    "detail": "45 dk; Konya mutfağı, kuru bamya",
    "name": "Etli bamya çorbası",
    "winner": "Hatice Azman"
   }
  ],
  "id": "2026-07-09",
  "immunity": null,
  "notes": [
   "Ceylan pişirme sırasında Hatice Azman'dan bamya tavsiyesi istedi; jüriler Hatice'nin karakterini övdü.",
   "Hatice Azman'ın kazanan ünvanı ASR'de bozuk ('Kısıkurda' ❓)."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "1. turda 12 yarışmacı geçti; 4 üçlü düello yapıldı. Sercan Okyay (kalamar dolması), Hüseyin Kekeçim (ratatouille), Ayşe Nur İnal (tagliatelle Bolognese) ve Hatice Azman (etli bamya çorbası) 3. tura çıktı.",
  "teams": null,
  "title": "Seçim Turu — Kalamar Dolması, Ratatouille, Tagliatelle Bolognese ve Etli Bamya Çorbası Düelloları",
  "week": "0. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "08 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "35 dk; fish fingers + tarator sos",
    "name": "Fish & chips",
    "winner": "Fazlı Bulut"
   },
   {
    "detail": "35 dk; 3 adet",
    "name": "Gyoza",
    "winner": "Betül Altay"
   },
   {
    "detail": "35 dk; beyaz peynir + gravyer + kaşar",
    "name": "Peynirli pide",
    "winner": "Beyhan Aysal"
   },
   {
    "detail": "35 dk",
    "name": "Tom Yam Kung",
    "winner": "Olabi Laval"
   }
  ],
  "id": "2026-07-08",
  "immunity": null,
  "notes": [
   "Hasan Alp Karabacak olası yedek olarak konuşuldu.",
   "Tom Yam Kung düellosunda 2./3. sıra çıkarım (❓ orta)."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "1. turda 12 yarışmacı geçti; 4 üçlü düello yapıldı. Fazlı Bulut (fish & chips), Betül Altay (gyoza), Beyhan Aysal (peynirli pide) ve Olabi Laval (Tom Yam Kung) 3. tura çıktı. Hasan Alp Karabacak olası yedek olarak konuşuldu.",
  "teams": null,
  "title": "Seçim Turu — Fish & Chips, Gyoza, Peynirli Pide ve Tom Yam Kung Düelloları",
  "week": "0. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "07 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Min 6 kanat; süre [bulunamadı]",
    "name": "Buffalo Wings",
    "winner": "Furkan"
   },
   {
    "detail": "35 dk, klasik",
    "name": "Çökertme kebabı",
    "winner": "Gülbahar"
   },
   {
    "detail": "45 dk; Kilis coğrafi işaretli",
    "name": "Şıhıl Mahşi",
    "winner": "Esra"
   },
   {
    "detail": "35 dk; 5 adet",
    "name": "Kabak çiçeği dolması",
    "winner": "Mine"
   }
  ],
  "id": "2026-07-07",
  "immunity": null,
  "notes": [
   "Bölüm düello ortasında açılıyor — Düello 1 katılımcılarının 1. tur tabakları [bulunamadı].",
   "Deniz Canan Pamukçu çift tadım nedeniyle diskalifiye oldu.",
   "Şıhıl Mahşi'nin yöresi tartışması: Esra Diyarbakır dedi, Kilis çıktı; Somer Şef şapka çıkardı.",
   "Gülbahar ismi ASR'de çok varyantlı (Gülbar/Gülbari/Gülbağa, anons 'Gülens') ❓ orta."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "Bölüm düello ortasında açılıyor; Düello 1 katılımcılarının 1. tur tabakları bu bölümün transkript parçasında yok. 4 düello yapıldı: Furkan (Buffalo Wings), Gülbahar ❓ (çökertme kebabı), Esra (Şıhıl Mahşi) ve Mine (kabak çiçeği dolması) 3. tura çıktı. Deniz Canan Pamukçu çift tadım kural ihlaliyle diskalifiye oldu. Şıhıl Mahşi'nin yöresi (Kilis vs Diyarbakır) tartışması yaşandı.",
  "teams": null,
  "title": "Seçim Turu — Buffalo Wings, Çökertme Kebabı, Şıhıl Mahşi ve Kabak Çiçeği Dolması Düelloları",
  "week": "0. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "06 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "35 dk; 5 adet, domates soslu + parmesan",
    "name": "Ravioli",
    "winner": "Bahar Kaya"
   },
   {
    "detail": "Süre [bulunamadı]; klasik köfteli versiyon",
    "name": "İslim kebabı",
    "winner": "Hami Efe"
   },
   {
    "detail": "Süre [bulunamadı]",
    "name": "Steak tartare",
    "winner": "Ferdi Yaka"
   },
   {
    "detail": "40 dk",
    "name": "Karnıyarık + pilav",
    "winner": "Asuman Esmeray"
   }
  ],
  "id": "2026-07-06",
  "immunity": null,
  "notes": [
   "İslim kebabı düellosunda 2./3. sıra ayrışmadı ❓.",
   "Katarina ismi ASR'de 'Katzıcı' diye de geçti ❓ orta.",
   "Hami Efe ve Ferdi Yaka isimleri ASR varyantlı ❓ orta."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "1. turda 12 yarışmacı geçti; 4 üçlü düello yapıldı. Bahar Kaya (ravioli), Hami Efe (İslim kebabı), Ferdi Yaka (steak tartare) ve Asuman Esmeray (karnıyarık) 3. tura çıktı. Asuman geçen sene elenmiş, ikinci denemesinde 3. tura çıktı.",
  "teams": null,
  "title": "Seçim Turu — Ravioli, İslim Kebabı, Steak Tartare ve Karnıyarık Düelloları",
  "week": "0. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "05 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "3 adet; süre [bulunamadı]",
    "name": "Avcı böreği",
    "winner": "Fatma Yılmaz"
   },
   {
    "detail": "30 dk",
    "name": "Kalamar tava + cevizli tarator",
    "winner": "Nurettin"
   },
   {
    "detail": "35 dk; safran tek istenen baharat",
    "name": "Paella",
    "winner": "Muhammed Yahya Haliloğlu"
   },
   {
    "detail": "30 dk",
    "name": "Pizza Margherita",
    "winner": "Buse"
   }
  ],
  "id": "2026-07-05",
  "immunity": null,
  "notes": [
   "Gülçin Baygın pizza çıkaramadı — düello ortasında elendi.",
   "Kalamar tava düellosunun kazananı açıkça anons edilmedi; Nurettin çıkarım (❓ orta).",
   "Buse'nin giriş cümlesi ASR'de bozuk ('Museş'tan') ❓ orta."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "1. turda 12 yarışmacı geçti; 4 üçlü düello yapıldı. Fatma Yılmaz (avcı böreği), Nurettin ❓ (kalamar tava), Muhammed Yahya Haliloğlu (paella) ve Buse (pizza Margherita) 3. tura çıktı. Gülçin Baygın pizza çıkaramadığı için düello ortasında elendi.",
  "teams": null,
  "title": "Seçim Turu — Avcı Böreği, Kalamar Tava, Paella ve Pizza Margherita Düelloları",
  "week": "0. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "04 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Tayvan; yasemin pirinci, wok; süre [bulunamadı]",
    "name": "Hokkien Fried Rice",
    "winner": "Mertcan Şirin"
   },
   {
    "detail": "40 dk; 3 adet",
    "name": "İçli köfte",
    "winner": "Sultan Yılmaz"
   },
   {
    "detail": "40 dk",
    "name": "Minestrone çorbası",
    "winner": "Burçin"
   },
   {
    "detail": "3 adet; süre [bulunamadı]",
    "name": "Kadayıf dolması",
    "winner": "Şadi"
   }
  ],
  "id": "2026-07-04",
  "immunity": null,
  "notes": [
   "Tayyar kural ihlaliyle elendi (süre bitiminde tabak tezgâhta değildi); önlüğü kızı Hanzade'ye hediye edildi.",
   "Kadayıf dolması düellosunda jüriler 2-1 ayrıştı; karar Mehmet Şef'e kaldı.",
   "Bölümde iki ayrı keşkek kaydı var (Zeynep Hanım ve Pelin Peker); Zeynep Hanım'ın keşkek ataması bölüm yapısından çıkarım ❓ orta.",
   "Hakan Beyoğlu'na küçük bir yedek umudu bırakıldı.",
   "Dörtyol'da yaşayan enginar yarışmacısının adı transkriptte söylenmedi."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "1. turda 15 yarışmacı geçti; 4 üçlü düello yapıldı. Mertcan Şirin (Hokkien Fried Rice), Sultan Yılmaz (içli köfte), Burçin (Minestrone) ve Şadi (kadayıf dolması) 3. tura çıktı. Tayyar süre bitiminde tabağını tezgâha koyamadığı için kural gereği elendi. Kadayıf dolması düellosunda jüriler 2-1 ayrıştı, kararı Mehmet Şef verdi.",
  "teams": null,
  "title": "Seçim Turu — Hokkien Fried Rice, İçli Köfte, Minestrone ve Kadayıf Dolması Düelloları",
  "week": "0. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [],
  "captains": null,
  "date": "03 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Ananas, Sriracha, bal, sirke, soya sos; wok; süre [bulunamadı]",
    "name": "Tatlı ekşi soslu tavuk",
    "winner": "Faruk Garip"
   },
   {
    "detail": "Ege usulü; 3 adet çay tabağı; domates sos + sarımsaklı limonlu yoğurt; süre [bulunamadı]",
    "name": "Otlu mücver",
    "winner": "Cansu Şöhret"
   },
   {
    "detail": "45 dk; üç yarışmacı da İzmirli",
    "name": "İzmir köfte + pirinç pilavı",
    "winner": "Nesibe Yalçın"
   },
   {
    "detail": "Süre [bulunamadı]",
    "name": "Saç tava + meyane pilavı",
    "winner": "Batuhan Nazikoğlu"
   }
  ],
  "id": "2026-07-03",
  "immunity": null,
  "notes": [
   "Özlem Bozkaya'nın empanada ataması eleme yoluyla ❓ orta.",
   "Nesibe Yalçın önlüğünü imzalatıp oğlu Efe'ye gönderdi."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "1. turda 12 yarışmacı geçti; 4 üçlü düello yapıldı. Faruk Garip (tatlı ekşi soslu tavuk), Cansu Şöhret (otlu mücver), Nesibe Yalçın (İzmir köfte) ve Batuhan Nazikoğlu (saç tava) 3. tura çıktı. Nesibe önlüğünü imzalatıp oğlu Efe'ye gönderdi.",
  "teams": null,
  "title": "Seçim Turu — Tatlı Ekşi Soslu Tavuk, Otlu Mücver, İzmir Köfte ve Saç Tava Düelloları",
  "week": "0. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [
   "Tuğçe",
   "İbrahim",
   "Hatice Tuncay",
   "Asya Tırpan",
   "Şiringül Kaya",
   "Selin Öztürk",
   "Çiğdem Korkmaz Gürkan",
   "Mert Can Şirin",
   "Mirsat"
  ],
  "captains": null,
  "date": "2 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Her aday 5 dakikada bir yemek yapar; 2+ evet ikinci tura geçirir.",
    "name": "Seçim",
    "winner": "9 aday ikinci tura geçti"
   }
  ],
  "id": "2026-07-02",
  "immunity": null,
  "notes": [
   "Aleyna Sena Övündür 1 evet 2 hayır ile elendi (bir hayır 'hayır demek için yeterli bir sebep' ifadesiyle ima ediliyor).",
   "Mirsat'ın geçişi 'sınır' ifadesiyle ❓ orta güven.",
   "Tuğçe'nin soyadı net değil ❓; İbrahim'in soyadı ve yemek adı çıkarımla ❓."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "Seçim turunun son önlükleri: 15 aday yemek yaptı, 9'u ikinci tura geçti, 6'sı elendi. Hatice Tuncay'ın 2 yıldır herkese yazarak başvurması, Aleyna Sena Övündür'ün çok tuzlu sosu ve Mirsat'ın sınırdan geçişi öne çıktı.",
  "teams": null,
  "title": "Seçim Turu — Son Önlükler",
  "week": "0. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [
   "Zübeyde Hanım Altınkeser",
   "Tayyar Seçkin",
   "Hatice Azman",
   "Levent Karasalih",
   "Nurten Tamam",
   "Aslı Çelik",
   "Cem Çam",
   "Umut Onursal",
   "Neslihan Tokay",
   "Koray Saygı"
  ],
  "captains": null,
  "date": "1 Temmuz 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Her aday 5 dakikada bir yemek yapar; 2+ evet ikinci tura geçirir.",
    "name": "Seçim",
    "winner": "10 aday ikinci tura geçti"
   }
  ],
  "id": "2026-07-01",
  "immunity": null,
  "notes": [
   "Tayyar Seçkin ve Aslı Çelik'in yemek adları transkriptte yakalanamadı [bulunamadı].",
   "Emine Dolg 1 evet 2 hayır ile elendi."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "14 aday yemek yaptı, 10'u ikinci tura geçti, 4'ü elendi. Emine Dolg elendi ama annesi Ruki Akbel Yay'a 1,5 saatlik ikinci şans verildi; Ruki de elendi. Cem Çam basketbol ribaund oyununu kazanıp önlüğü aldı. Neslihan Tokay 4 evetle (3 şef + kızı) geçti.",
  "teams": null,
  "title": "Seçim Turu",
  "week": "0. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [
   "Ayça Çelik",
   "Türkan Arı",
   "Davut Savaşçı",
   "Fatma Yılmaz",
   "Hakkı Kanat",
   "Nevzat Güzel",
   "Özlem Bozkaya",
   "Batuhan Nazikoğlu",
   "Gülçin Baygın"
  ],
  "captains": null,
  "date": "30 Haziran 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Her aday 5 dakikada bir yemek yapar; 2+ evet ikinci tura geçirir.",
    "name": "Seçim",
    "winner": "9 aday ikinci tura geçti"
   }
  ],
  "id": "2026-06-30",
  "immunity": null,
  "notes": [
   "Mukaddes Sargut 1 evet 1 hayır sonrası Mehmet Şef'in 'biraz daha çalışın' sözüyle elendi (karar Ulaş'ın yanında açıklanmadı).",
   "Ayça Çelik'in yemek adı transkriptte yakalanamadı [bulunamadı]."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "11 aday yemek yaptı, 9'u ikinci tura geçti, 2'si elendi. Mukaddes Sargut'un kararı 11 yaşındaki oğlu Ulaş'ın yanında açıklanmak istenmedi; Ulaş'a hediye önlük verildi. Hakkı Kanat'ın kardeşi Ayaz önlüğü bağladı.",
  "teams": null,
  "title": "Seçim Turu",
  "week": "0. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [
   "Ceylan Danışmaz",
   "Taylan Duman",
   "Hami Güntepe",
   "Şengül Karapınar",
   "Rüya Tekin",
   "Gülşen Kaba",
   "Burçin Oğuş",
   "Betül Altay",
   "Sercan Okyay",
   "Doğukan Akkuş",
   "Onur Güven Yalçın"
  ],
  "captains": null,
  "date": "29 Haziran 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Her aday 5 dakikada bir yemek yapar; 2+ evet ikinci tura geçirir.",
    "name": "Seçim",
    "winner": "11 aday ikinci tura geçti"
   }
  ],
  "id": "2026-06-29",
  "immunity": null,
  "notes": [
   "Şengül Karapınar'ın yemek adı transkriptte yakalanamadı [bulunamadı].",
   "Onur Güven Yalçın'ın yemeği 'Karmaç + et' olarak çıkarımla ❓."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "14 aday yemek yaptı, 11'i ikinci tura geçti, 3'ü elendi. Taylan Duman'ın 'private şef' tanımı şeflerle tartışma yarattı.",
  "teams": null,
  "title": "Seçim Turu",
  "week": "0. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [
   "Pelin Peker",
   "Feride Dalkesen",
   "Yusuf Gürses",
   "Katerina Yazıcı",
   "Şükran Boyraz",
   "Demirhan Eltekin",
   "Yusuf Pınar",
   "Üveyis Kürşatoğlu",
   "Kezban Çintaş Çolak"
  ],
  "captains": null,
  "date": "28 Haziran 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Her aday 5 dakikada bir yemek yapar; 2+ evet ikinci tura geçirir.",
    "name": "Seçim",
    "winner": "9 aday ikinci tura geçti"
   }
  ],
  "id": "2026-06-28",
  "immunity": null,
  "notes": [
   "Erzurumlu öğrencinin adı şeflerin hitabıyla 'Enes' ❓, soyadı bilinmiyor; 3 hayır ile elendi.",
   "Ahmet'in soyadı ASR'da 'Hamfanedan' gibi duyuluyor ❓.",
   "Kezban Çintaş Çolak'ın yemek adı transkriptte yakalanamadı [bulunamadı]."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "14 aday yemek yaptı, 9'u ikinci tura geçti, 5'i elendi. Tokatlı pastacı Ahmet'in tabağı Sezer'in geçen seneki tabağına benzetildi; 'Kaybol' sözüyle elendi.",
  "teams": null,
  "title": "Seçim Turu",
  "week": "0. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Gülten Bayram",
   "Birkan",
   "Mesud Çetinkaya",
   "Mahide",
   "Zeliha Kahraman",
   "Sena",
   "Büşra Büke",
   "Dilara",
   "Yasemin Gürel",
   "Nursena",
   "Emine Karaca",
   "Armağan Kant",
   "Mehmet Şerif Filiz",
   "Ömer Aydın"
  ],
  "captains": null,
  "date": "27 Haziran 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Her aday 5 dakikada bir yemek yapar; 2+ evet ikinci tura geçirir.",
    "name": "Seçim",
    "winner": "14 aday ikinci tura geçti"
   }
  ],
  "id": "2026-06-27",
  "immunity": null,
  "notes": [
   "Sena, Armağan Kant ve Mehmet Şerif Filiz'in yemek adları transkriptte yakalanamadı [bulunamadı].",
   "Nursena ailesi segmentindeki 'iptal' ifadesi belirsiz ❓."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "19 aday yemek yaptı, 14'ü ikinci tura geçti, 5'i elendi. Zeliha Kahraman 2 evet 1 hayır ile geçti. Nursena'nın ailesi segmentinde 'tabağa dokundu, iptal etti' ifadesi geçiyor; ayrı bir yarışmacı sayılmadı.",
  "teams": null,
  "title": "Seçim Turu",
  "week": "0. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [
   "Tolga Döker",
   "Nesibe Mutlu Erken",
   "Nurettin Erçoğun",
   "Ali Sinan Can Arslan",
   "Elif Coşar",
   "Faruk Garip",
   "Fazlı Bulut",
   "Çağla",
   "Alper Arsanbaş",
   "Vural Çelik",
   "Deniz Canan Pamukçu",
   "Ayşe Nur İnal"
  ],
  "captains": null,
  "date": "26 Haziran 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Her aday 5 dakikada bir yemek yapar; 2+ evet ikinci tura geçirir.",
    "name": "Seçim",
    "winner": "12 aday ikinci tura geçti"
   }
  ],
  "id": "2026-06-26",
  "immunity": null,
  "notes": [
   "Nurettin Erçoğun ve Ali Sinan Can Arslan'ın yemek adları transkriptte yakalanamadı [bulunamadı].",
   "Alper Arsanbaş 2 evet 1 hayır ile geçti ('Hadi bir daha görelim seni')."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "13 aday yemek yaptı, 12'si ikinci tura geçti, 1'i elendi. Umut Mavi yarışmadan elendi ama Danilo Şef İzmir restoranına iş teklifi yaptı. Nesibe Mutlu Erken'in kızlarına 'annen kazanmadı' şakası yapıldı — aslında geçti. Vural Çelik oğlak örme kokoreç ile geçti.",
  "teams": null,
  "title": "Seçim Turu",
  "week": "0. Hafta",
  "weekday": "Cuma"
 },
 {
  "candidates": [
   "Hüseyin Kekeç",
   "Berin Demirkol",
   "Mustafa Karakurt",
   "Nesibe Yalçın",
   "Elçin Taş",
   "Hakan Beyoğlu",
   "Sevda",
   "Kübra Satılmış",
   "Furkan Genç",
   "Berinay Palamut"
  ],
  "captains": null,
  "date": "25 Haziran 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Her aday 5 dakikada bir yemek yapar; 2+ evet ikinci tura geçirir.",
    "name": "Seçim",
    "winner": "10 aday ikinci tura geçti"
   }
  ],
  "id": "2026-06-25",
  "immunity": null,
  "notes": [
   "Hamur dolması yarışmacısı ile Nesibe Yalçın aynı kişidir (bloklar birleştirildi).",
   "Furkan Genç'in geçişi 'Numaranı aldım' ifadesiyle ❓ orta güven.",
   "Hüseyin Kekeç'in yemek adı transkriptte yakalanamadı [bulunamadı]."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "11 aday yemek yaptı, 10'u ikinci tura geçti, 1'i elendi. Nesibe Yalçın'ın hamur dolması (annesi Kütahyalı, babası Antalyalı; 'Meles' lakabı) ikinci turu geçti. Furkan Genç'e 'Numaranı aldım oğlum senin' denilerek önlük verildi.",
  "teams": null,
  "title": "Seçim Turu",
  "week": "0. Hafta",
  "weekday": "Perşembe"
 },
 {
  "candidates": [
   "Selinay Kocaer",
   "Hasan Emanet",
   "Umut Esen",
   "Mine",
   "Buse Baş",
   "Şadi Altınay",
   "Enes Vardar",
   "Mazlum Kıylık",
   "Hatice Yurttaş Demir",
   "Ferit Altıntop"
  ],
  "captains": null,
  "date": "24 Haziran 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Her aday 5 dakikada bir yemek yapar; 2+ evet ikinci tura geçirir.",
    "name": "Seçim",
    "winner": "10 aday ikinci tura geçti"
   }
  ],
  "id": "2026-06-24",
  "immunity": null,
  "notes": [
   "Mine, Enes Vardar ve Ferit Altıntop'un yemek adları transkriptte yakalanamadı [bulunamadı].",
   "Hasan Emanet'in yemek adı 'Nocetto/Nojetto Pollo' ASR ❓."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "13 aday yemek yaptı, 10'u ikinci tura geçti, 3'ü elendi. Enes Vardar 140 kilodan 90 kiloya düştüğünü anlattı. Gökhan Gökpınar'a 'seneye öngörüşmeden seni direkt alalım' denilerek elendi.",
  "teams": null,
  "title": "Seçim Turu",
  "week": "0. Hafta",
  "weekday": "Çarşamba"
 },
 {
  "candidates": [
   "Emel Kübra Tayanç",
   "Veysel Kaş",
   "Yakup Ceylan",
   "Arda Mutlu",
   "Tolga",
   "Esra Türk",
   "Büşra",
   "Nisa Toprak",
   "Abdullah Sefer Yıldız",
   "Yıldız",
   "Emre İlkililmez"
  ],
  "captains": null,
  "date": "23 Haziran 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Her aday 5 dakikada bir yemek yapar; 2+ evet ikinci tura geçirir.",
    "name": "Seçim",
    "winner": "11 aday ikinci tura geçti"
   }
  ],
  "id": "2026-06-23",
  "immunity": null,
  "notes": [
   "Fatma Aşlar'ın soyadı ham kontrolden: 'Fatma Aşlar', Nevşehir Avanos doğumlu; yemeği tavuk (adı verilmedi) — CSV'de yok.",
   "Arda Mutlu, Tolga ve Yıldız'ın yemek adları transkriptte yakalanamadı [bulunamadı].",
   "Burak'ın yemeği 'Robes Pier' ASR ❓."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "16 aday yemek yaptı, 11'i ikinci tura geçti, 5'i elendi. Tolga 'ilk etabın açık ara en etkileyici performansı' övgüsünü aldı. Fatma Aşlar 6 yıldır bekleyip katıldı ama elendi.",
  "teams": null,
  "title": "Seçim Turu",
  "week": "0. Hafta",
  "weekday": "Salı"
 },
 {
  "candidates": [
   "Amin Sasani",
   "Hüsne",
   "Cahide Akdeniz",
   "Emin Uslu",
   "Sena",
   "Aziz Söğütlü",
   "Ferçal Yaka",
   "Şeyma Çalık",
   "Eyüp Can Güneş"
  ],
  "captains": null,
  "date": "22 Haziran 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Her aday 5 dakikada bir yemek yapar; 2+ evet ikinci tura geçirir.",
    "name": "Seçim",
    "winner": "9 aday ikinci tura geçti"
   }
  ],
  "id": "2026-06-22",
  "immunity": null,
  "notes": [
   "Hüsne'nin soyadı ve yemek adı transkriptte yakalanamadı [bulunamadı]; isim 'Hüsne' ❓ orta güven.",
   "Emin Uslu'nun yemek adı transkriptte yakalanamadı [bulunamadı]."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "11 aday yemek yaptı, 9'u ikinci tura geçti, 2'si elendi. Emin Uslu'ya 'ana kadroya girmezsen şaşırım' denildi. Hüsne geçen sene kadayıf dolmasıyla katılmış, üçlü düelloda Rukiye'ye elenmiş; bu sene 3 evetle geçti.",
  "teams": null,
  "title": "Seçim Turu",
  "week": "0. Hafta",
  "weekday": "Pazartesi"
 },
 {
  "candidates": [
   "Tuğba Karayaka",
   "Gülzar Kutluk",
   "Burak Yıldız",
   "Hacı Erkan Yukarı",
   "Beyhan Aysal",
   "Altın Güsevim",
   "Yaren Türkmen",
   "Janet Kayar",
   "Harun Üzen",
   "Enes",
   "Yakup Yıldız",
   "Melih Yılmaz",
   "Recep"
  ],
  "captains": null,
  "date": "21 Haziran 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Her aday 5 dakikada bir yemek yapar; 2+ evet ikinci tura geçirir.",
    "name": "Seçim",
    "winner": "13 aday ikinci tura geçti"
   }
  ],
  "id": "2026-06-21",
  "immunity": null,
  "notes": [
   "Hacı Erkan Yukarı ham kontrolden geçti ('bir kez daha görmek istiyorum. Evet diyorum').",
   "Asuman Esmeray 'yetenekler maalesef daha ileriye gidemiyor' sözüyle elendi.",
   "Janet Kayar, Harun Üzen ve Melih Yılmaz'ın yemek adları transkriptte yakalanamadı [bulunamadı]; Recep'in yemeği 'kelle' çıkarımla ❓."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "19 aday yemek yaptı, 13'ü ikinci tura geçti, 6'sı elendi. Melih Yılmaz'a ustası Araz Şef'in ahilik önlük töreni anlatıldı. Asuman Esmeray geçen sene de katılmıştı; bu sene de elendi. Baran'ın levrek simidi sonuçlanmadı.",
  "teams": null,
  "title": "Seçim Turu",
  "week": "0. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Zeynep Çelik",
   "Zeynep Gözde Soytemiz",
   "Abdulcelil Erkan",
   "Arif Semet Asar",
   "Sultan Yılmaz",
   "Fatma Nur Yazıcı",
   "Emre",
   "Ayşegül Güney",
   "Sezer Odavaş",
   "Simge Çıtak"
  ],
  "captains": null,
  "date": "20 Haziran 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Her aday 5 dakikada bir yemek yapar; 2+ evet ikinci tura geçirir.",
    "name": "Seçim",
    "winner": "10 aday ikinci tura geçti"
   }
  ],
  "id": "2026-06-20",
  "immunity": null,
  "notes": [
   "Batuhan Dağlı 1 evet 2 hayır ile elendi.",
   "Abdulcelil Erkan'ın adı ASR'da 'Abdulcel/Abdulce Erkan' ❓; Arif Semet Asar'ın yemeği 'Şifle' ASR ❓; Simge Çıtak'ın yemek adı transkriptte yakalanamadı [bulunamadı]."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "13 aday yemek yaptı, 10'u ikinci tura geçti, 3'ü elendi. Sezer Odavaş horoz billuru ile geçti. Fatma Nur Yazıcı'ya Danilo Şef restoranında eğitim teklifi de geçti. Simge Çıtak 3 evetle geçti.",
  "teams": null,
  "title": "Seçim Turu",
  "week": "0. Hafta",
  "weekday": "Cumartesi"
 },
 {
  "candidates": [
   "Kazya Çalık",
   "Gökçe",
   "Merve",
   "Gülbahar Meşe",
   "Yalçın Ballı",
   "Bahar",
   "Tolga Han Özden",
   "Faruk Önder"
  ],
  "captains": null,
  "date": "14 Haziran 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Her aday 5 dakikada bir yemek yapar; 2+ evet ikinci tura geçirir.",
    "name": "Seçim",
    "winner": "8 aday ikinci tura geçti"
   }
  ],
  "id": "2026-06-14",
  "immunity": null,
  "notes": [
   "Kazya Çalık'ın adı 'Kadriye Çalık' olarak da duyuluyor ❓.",
   "Gökçe ve Faruk Önder'in yemek adları transkriptte yakalanamadı [bulunamadı]; Faruk'un tatlısı lokma temalı ❓.",
   "Hande Dalyler 1 evet 1 hayır sonrası Mehmet Şef'in kararıyla elendi."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "11 aday yemek yaptı, 8'i ikinci tura geçti, 3'ü elendi. Gülbahar Meşe 3 evetle geçti; oğlu Mustafa Batuhan'ın doğum günüydü. Hande Dalyler'in çikolatalı tatlısının kapağı kırıldı; 'yolculuğum burada sona eriyor' diyerek elendi.",
  "teams": null,
  "title": "Seçim Turu",
  "week": "0. Hafta",
  "weekday": "Pazar"
 },
 {
  "candidates": [
   "Filiz Aksoy",
   "Cihan Günay",
   "Soner Aktürk",
   "Yiğit Donduran",
   "Nilay Özgen",
   "Ahmet Yıldırım",
   "Levent Odabaş",
   "Olab Laval",
   "Cansu Şöhret",
   "Erkan",
   "Hasan Alp Karabacak"
  ],
  "captains": null,
  "date": "13 Haziran 2026",
  "eliminated": null,
  "games": [
   {
    "detail": "Her aday 5 dakikada bir yemek yapar; 2+ evet ikinci tura geçirir.",
    "name": "Seçim",
    "winner": "11 aday ikinci tura geçti"
   }
  ],
  "id": "2026-06-13",
  "immunity": null,
  "notes": [
   "Hasan Temiz'in kararı transkriptte yarım kalıyor; yumurta çiğ + hollandez olmamış + 'olmaması lazımdı' ifadeleriyle elendi ❓ yuksek güven.",
   "Cihan Günay'ın adı 'Can Günay' olarak da duyuluyor ❓; Nilay Özgen ve Erkan'ın yemek adları transkriptte yakalanamadı [bulunamadı]; Levent Odabaş'ın yemeği kuzu (adı verilmedi)."
  ],
  "pot": [],
  "source": "transkript",
  "summary": "Sezon prömiyeri: şefler ilk kez merkez illere gidip adayların ayağına gitti. 12 aday yemek yaptı, 11'i ikinci tura geçti, 1'i elendi. Filiz Aksoy'un önlüğünü kızı taktı; Olab Laval (Trabzonlu/Nijeryalı, futbolcuların özel aşçısı) Jollof rice ile geçti; Hasan Alp Karabacak'ın önlüğünü ablası taktı.",
  "teams": null,
  "title": "Sezon Prömiyeri — Seçim Turu (İllere Gidiş)",
  "week": "0. Hafta",
  "weekday": "Cumartesi"
 }
];
