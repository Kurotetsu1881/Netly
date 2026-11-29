/* Netly yapılandırması — Yönetici panelinden "Yayınla" ile üretilir. GitHub'da bu dosyayı değiştirerek yedek yapılandırmayı güncelleyebilirsiniz. */
window.NETLY_CONFIG = {
 "version": 1,
 "dataVersion": 0,
 "updatedAt": "2026-11-29",
 "ui": {
  "appName": "Netly",
  "tagline": "Maaş Hesaplama",
  "inputs": [
   {
    "id": "group",
    "label": "İş Grubu",
    "cell": "C3",
    "type": "select",
    "options": [
     "TDP",
     "TDP/QM",
     "CQM",
     "QM",
     "S/S",
     "C/S"
    ],
    "col": 1,
    "default": "TDP"
   },
   {
    "id": "grade",
    "label": "İş / Uçuş",
    "cell": "C5",
    "type": "select",
    "options": [
     "A0",
     "A1",
     "A",
     "B",
     "C",
     "D",
     "E",
     "F",
     "G",
     "H",
     "I",
     "J",
     "K",
     "L",
     "M",
     "N",
     "O"
    ],
    "col": 1,
    "default": "A1"
   },
   {
    "id": "seniority",
    "label": "Kıdem",
    "cell": "C7",
    "type": "select",
    "options": [
     10,
     11,
     12,
     13,
     14,
     15,
     16,
     17,
     18,
     19,
     20,
     21,
     22,
     23,
     24,
     25,
     26,
     27,
     28,
     29,
     30,
     31,
     32,
     33,
     34,
     35
    ],
    "col": 1,
    "default": 10
   },
   {
    "id": "shift",
    "label": "Vardiya",
    "cell": "C9",
    "type": "select",
    "options": [
     2,
     3,
     "2 (PAZAR)",
     "3 (PAZAR)"
    ],
    "col": 1,
    "default": 2
   },
   {
    "id": "tip",
    "label": "Tip Sayısı",
    "cell": "C11",
    "type": "select",
    "options": [
     0,
     1,
     2,
     3
    ],
    "col": 1,
    "default": 0
   },
   {
    "id": "bonus",
    "label": "İkramiye",
    "cell": "C13",
    "type": "select",
    "options": [
     "VAR",
     "YOK"
    ],
    "col": 1,
    "default": "YOK"
   },
   {
    "id": "title",
    "label": "Ünvan",
    "cell": "C15",
    "type": "select",
    "options": [
     "YOK",
     "BAŞTEKNİSYEN",
     "ŞEF",
     "BOARDMAN",
     "C KATEGORİ",
     "TEKNİK ÖĞRETMEN",
     "KALİTE"
    ],
    "col": 1,
    "default": "YOK"
   },
   {
    "id": "authority",
    "label": "Yetki",
    "cell": "C17",
    "type": "select",
    "options": [
     "YOK",
     "MCC",
     "ENG RUN UP",
     "KALİBRASYON",
     "A KATEGORİ"
    ],
    "col": 1,
    "default": "YOK"
   },
   {
    "id": "health",
    "label": "Sağlık Sigortası",
    "cell": "G3",
    "type": "number",
    "unit": "₺",
    "col": 2,
    "default": 0
   },
   {
    "id": "ot_day",
    "label": "Gündüz Mesai",
    "cell": "G5",
    "type": "number",
    "unit": "saat",
    "col": 2,
    "default": 0
   },
   {
    "id": "ot_night",
    "label": "Gece Mesai",
    "cell": "G7",
    "type": "number",
    "unit": "saat",
    "col": 2,
    "default": 0
   },
   {
    "id": "ot_hol",
    "label": "Tatil Mesai",
    "cell": "G9",
    "type": "number",
    "unit": "saat",
    "col": 2,
    "default": 0
   },
   {
    "id": "cum_income",
    "label": "Kümüle Gelir",
    "cell": "G11",
    "type": "number",
    "unit": "₺",
    "col": 2,
    "default": 0
   },
   {
    "id": "tax_carry",
    "label": "Vergi Devri",
    "cell": "G13",
    "type": "number",
    "unit": "₺",
    "col": 2,
    "default": 0
   },
   {
    "id": "leave",
    "label": "Rapor / Mazeret",
    "cell": "G15",
    "type": "number",
    "unit": "gün",
    "col": 2,
    "default": 0
   },
   {
    "id": "flight",
    "label": "Uçuş Görevi",
    "cell": "G17",
    "type": "number",
    "unit": "adet",
    "col": 2,
    "default": 0
   }
  ],
  "result": {
   "matrah": "G18",
   "brut": "C19",
   "net": "G19"
  },
  "groupCell": "C3",
  "groupSheet": {
   "TDP": "TDP",
   "TDP/QM": "TDP",
   "CQM": "10.0",
   "QM": "10.0",
   "C/S": "10.3",
   "S/S": "10.3"
  },
  "note": "Sonuçlar bilgilendirme amaçlı tahmini hesaplamadır; resmî bordro esastır."
 },
 "workbook": {
  "sheets": {
   "MAAŞ": {
    "B3": "İŞ GRUBU",
    "C3": "QM",
    "F3": "SAĞLIK SİGORTASI",
    "G3": 0,
    "B5": "İŞ/UÇUŞ",
    "C5": "E",
    "F5": "GÜNDÜZ MESAİ",
    "G5": 0,
    "B7": "KIDEM",
    "C7": 19,
    "F7": "GECE MESAİ",
    "G7": 0,
    "B9": "VARDİYA",
    "C9": 2,
    "F9": "TATİL MESAİ",
    "G9": 0,
    "B11": "TİP SAYISI",
    "C11": 3,
    "F11": "KÜMÜLE GELİR",
    "G11": 0,
    "B13": "İKRAMİYE",
    "C13": "YOK",
    "F13": "VERGİ DEVİRİ",
    "G13": 0,
    "B15": "ÜNVAN",
    "C15": "BAŞTEKNİSYEN",
    "F15": "RAPOR/MAZERET",
    "G15": 0,
    "B17": "YETKİ",
    "C17": "YOK",
    "F17": "UÇUŞ GÖREVİ",
    "G17": 0,
    "F18": "GELİR MATRAHI",
    "G18": "=IFS(C3=\"TDP\",TDP!K7,C3=\"TDP/QM\",TDP!K7,C3=\"CQM\",'10.0'!K7,C3=\"QM\",'10.0'!K7,C3=\"C/S\",'10.3'!K7,C3=\"S/S\",'10.3'!K7)",
    "B19": "TOPLAM BÜRÜT",
    "C19": "=IFS(C3=\"TDP\",TDP!E29,C3=\"TDP/QM\",TDP!E29,C3=\"CQM\",'10.0'!E29,C3=\"QM\",'10.0'!E29,C3=\"C/S\",'10.3'!E29,C3=\"S/S\",'10.3'!E29)",
    "F19": "NET ÜCRET",
    "G19": "=IFS(C3=\"TDP\",TDP!K29,C3=\"TDP/QM\",TDP!K29,C3=\"CQM\",'10.0'!K29,C3=\"QM\",'10.0'!K29,C3=\"C/S\",'10.3'!K29,C3=\"S/S\",'10.3'!K29)"
   },
   "10.3": {
    "B1": "KAZANÇLAR",
    "G1": "KESİNTİLER",
    "J1": "DİĞER BİLGİLER",
    "R1": "A0",
    "S1": "=X1*(1+(C33/100))",
    "U1": 10,
    "V1": "=Z1*(1+(C33/100))",
    "X1": 81113.743528757,
    "Z1": 57255.91284363841,
    "B2": "TEMEL ÖDEMELER",
    "D2": "Sayı",
    "E2": "Tutar",
    "G2": "YASAL KESİNTİLER",
    "H2": "Tutar",
    "J2": "MATRAHLAR",
    "K2": "Tutar",
    "R2": "A1",
    "S2": "=X2*(1+(C33/100))",
    "U2": 11,
    "V2": "=Z2*(1+(C33/100))",
    "X2": 129296.73478160336,
    "Z2": 58512.26201435137,
    "B3": "İş Tazminatı",
    "E3": "=IFS('MAAŞ'!C5 = \"A0\",S1,'MAAŞ'!C5 = \"A1\",S2,'MAAŞ'!C5 = \"A\",S3,'MAAŞ'!C5 = \"B\",S4,'MAAŞ'!C5 = \"C\",S5,'MAAŞ'!C5 = \"D\", S6,'MAAŞ'!C5 = \"E\",S7,'MAAŞ'!C5 = \"F\",S8,'MAAŞ'!C5 = \"G\",S9,'MAAŞ'!C5 = \"H\",S10,'MAAŞ'!C5 = \"I\",S11,'MAAŞ'!C5 = \"J\",S12,'MAAŞ'!C5 = \"K\",S13,'MAAŞ'!C5 = \"L\",S14,'MAAŞ'!C5 = \"M\",S15,'MAAŞ'!C5 = \"N\",S16,'MAAŞ'!C5 = \"O\",S17)",
    "G3": "İşsizlik İşçi Primi  %1",
    "H3": "=K5*0.01",
    "J3": "Vergi Matrahı",
    "K3": "=E29-H20-H3-H4-H7-14",
    "R3": "A",
    "S3": "=X3*(1+(C33/100))",
    "U3": 12,
    "V3": "=Z3*(1+(C33/100))",
    "X3": 138369.6563723954,
    "Z3": 59690.189389694984,
    "B4": "Kıdem Ücreti",
    "E4": "=IFS('MAAŞ'!C7 = 10, V1,'MAAŞ'!C7 = 11, V2,'MAAŞ'!C7 = 12, V3,'MAAŞ'!C7 = 13, V4,'MAAŞ'!C7 = 14, V5,'MAAŞ'!C7 = 15, V6,'MAAŞ'!C7 = 16, V7,'MAAŞ'!C7 = 17,V8,'MAAŞ'!C7 = 18,V9,'MAAŞ'!C7 = 19,V10,'MAAŞ'!C7 = 20,V11,'MAAŞ'!C7 = 21,V12,'MAAŞ'!C7 = 22,V13,'MAAŞ'!C7 = 23,V14,'MAAŞ'!C7 = 24,V15,'MAAŞ'!C7 = 25,V16,'MAAŞ'!C7 = 26,V17,'MAAŞ'!C7 = 27,V18,'MAAŞ'!C7 = 28,V19,'MAAŞ'!C7 = 29,V20,'MAAŞ'!C7 = 30,V21,'MAAŞ'!C7 = 31,V22,'MAAŞ'!C7 = 32,V23,'MAAŞ'!C7 = 33,V24,'MAAŞ'!C7 = 33,V25,'MAAŞ'!C7 = 34,V26,'MAAŞ'!C7 = 35,V26)",
    "G4": "Sgk İşçi Payı",
    "H4": "=K5*0.14",
    "J4": "Damga Vergisi Matrahı",
    "K4": "=E29",
    "R4": "B",
    "S4": "=X4*(1+(C33/100))",
    "U4": 13,
    "V4": "=Z4*(1+(C33/100))",
    "X4": 145586.06199117855,
    "Z4": 61220.92449216001,
    "B5": "Sosyal Yardım",
    "E5": "=S20",
    "G5": "Gelir Vergisi",
    "H5": "=IF(K7<=M14,((K7-K6)*0.15),IF(AND(K7>M14,K7<M15,K6<M14),((M14-K6)*0.15+(K7-M14)*0.2),(IF(AND(K7>M14,K7<M15),(K7-K6)*0.2,IF(AND(K7>=M15,K7<M16,K6<M15),((M15-K6)*0.2+(K7-M15)*0.27),IF(AND(K7>M15,K7<M16),(K7-K6)*0.27,IF(AND(K7>=M16,K7<M17,K6<M16),((M16-K6)*0.27+(K7-M16)*0.35),IF(AND(K7>M17,K7<6000000,K6<M17),(M17-K6)*0.35+(K7-M17)*0.4,IF(K7>M17,(K7-K6)*0.4,(K7-K6)*0.35)))))))))-K11",
    "J5": "Prime  Esas Kazanç Tutarı",
    "K5": "=IF(K15>K14,K14,K15)",
    "R5": "C",
    "S5": "=X5*(1+(C33/100))",
    "U5": 14,
    "V5": "=Z5*(1+(C33/100))",
    "X5": 153298.60549903297,
    "Z5": 62577.39181512962,
    "G6": "Damga Vergisi",
    "H6": "=(E29-M18)*0.00759",
    "J6": "Bir Önceki Kümüle Vergi Matrahı",
    "K6": "='MAAŞ'!G11",
    "R6": "D",
    "S6": "=X6*(1+(C33/100))",
    "U6": 15,
    "V6": "=Z6*(1+(C33/100))",
    "X6": 161691.04514592,
    "Z6": 63689.70095353153,
    "B7": "Vardiya Primi",
    "D7": "=K20",
    "E7": "=IFS('MAAŞ'!C9=2,S32,'MAAŞ'!C9=3,S33,'MAAŞ'!C9=\"2 (PAZAR)\",S34,'MAAŞ'!C9=\"3 (PAZAR)\",S35)",
    "G7": "Sendika Aidatı",
    "H7": "=IF(((E3+E4)*0.0222)>3650,3650,(E3+E4)*0.0222)",
    "J7": "Kümüle Gelir Vergisi Matrahı",
    "K7": "=K6+K3",
    "R7": "E",
    "S7": "=X7*(1+(C33/100))",
    "U7": 16,
    "V7": "=Z7*(1+(C33/100))",
    "X7": 170290,
    "Z7": 64970.056796296325,
    "B8": "Yetkili Teknisyen Ek Tazminatı",
    "E8": "=IFS('MAAŞ'!C11 = 1,10000,'MAAŞ'!C11 = 2,17500,'MAAŞ'!C11 = 3,25000,'MAAŞ'!C11 = 0,0)",
    "J8": "-------------------------------------",
    "K8": "---------------------",
    "R8": "F",
    "S8": "=X8*(1+(C33/100))",
    "U8": 17,
    "V8": "=Z8*(1+(C33/100))",
    "X8": 179917.20347011316,
    "Z8": 66384.47618784,
    "B9": "Fazla Mesai  (Gündüz)",
    "E9": "=((E3+E4+E16)/180)*1.75*('MAAŞ'!G5)",
    "G9": "Yasal Kesintileri Toplamı",
    "H9": "=SUM(H3:H7)",
    "J9": "Sendika Kesintisi Muafiyeti",
    "K9": "=H7",
    "R9": "G",
    "S9": "=X9*(1+(C33/100))",
    "U9": 18,
    "V9": "=Z9*(1+(C33/100))",
    "X9": 189713.52611206734,
    "Z9": 67851.68544480001,
    "B10": "Fazla Mesai  (Gece)",
    "E10": "=((E3+E4+E16)/180)*2.5*('MAAŞ'!G7)",
    "J10": "İndirim Toplamı",
    "K10": "=H20",
    "R10": "H",
    "S10": "=X10*(1+(C33/100))",
    "U10": 19,
    "V10": "=Z10*(1+(C33/100))",
    "X10": 200436.50629522256,
    "Z10": 69001,
    "B11": "Fazla Mesai  (Tatil)",
    "E11": "=((E3+E4+E16)/240)*2*('MAAŞ'!G9)",
    "J11": "Gelir Vergisi İndirimi",
    "K11": 4211,
    "R11": "I",
    "S11": "=X11*(1+(C33/100))",
    "U11": 20,
    "V11": "=Z11*(1+(C33/100))",
    "X11": 211743.64883163918,
    "Z11": 70408.36823843983,
    "J12": "AGİ Öncesi  Gelir Vergisi",
    "K12": "=H5+K11",
    "R12": "J",
    "S12": "=X12*(1+(C33/100))",
    "U12": 21,
    "V12": "=Z12*(1+(C33/100))",
    "X12": 223722.97818550735,
    "Z12": 71795.95388303617,
    "I13": 1,
    "J13": "Önceki Ay Devir Sigorta Matrahı",
    "K13": "='MAAŞ'!G13",
    "M13": "Vergi Dilimi",
    "N13": "Yüzde",
    "R13": "K",
    "S13": "=X13*(1+(C33/100))",
    "U13": 22,
    "V13": "=Z13*(1+(C33/100))",
    "X13": 236436.91170416182,
    "Z13": 73135.52618352884,
    "B14": "İkramiye",
    "E14": "=(E3+E4+E16)*(IFS('MAAŞ'!C13 = \"VAR\", 1, 'MAAŞ'!C13 = \"YOK\",0))",
    "J14": "SSK Tavan Sınırı",
    "K14": "=M19",
    "M14": 190000,
    "N14": 0.15,
    "R14": "L",
    "S14": "=X14*(1+(C33/100))",
    "U14": 23,
    "V14": "=Z14*(1+(C33/100))",
    "X14": 250452.006848026,
    "Z14": 74523.1118281252,
    "B15": "Ekstra Ödeme",
    "E15": 0,
    "J15": "Vergiye Tabii Ücret",
    "K15": "=E29-E21-E22-E24+K13",
    "M15": 400000,
    "N15": 0.2,
    "R15": "M",
    "S15": "=X15*(1+(C33/100))",
    "U15": 24,
    "V15": "=Z15*(1+(C33/100))",
    "X15": 258847.9402869562,
    "Z15": 75806.66856049691,
    "B16": "Ünvan",
    "E16": "=IFS('MAAŞ'!C15 = \"ŞEF\",S21,'MAAŞ'!C15 = \"BOARDMAN\",S25,'MAAŞ'!C15 = \"C KATEGORİ\",S23,'MAAŞ'!C15 = \"BAŞTEKNİSYEN\",S22,'MAAŞ'!C15 = \"YOK\",0,'MAAŞ'!C15 = \"TEKNİK ÖĞRETMEN\",S24,'MAAŞ'!C15 = \"KALİTE\",S24)",
    "G16": "DİĞER  KESİNTİLER",
    "J16": "Sonraki Aya Devir",
    "K16": "=IF(K15>K14,K15-K14,0)",
    "M16": 1500000,
    "N16": 0.27,
    "R16": "N",
    "S16": "=X16*(1+(C33/100))",
    "U16": 25,
    "V16": "=Z16*(1+(C33/100))",
    "X16": 274245.8197410064,
    "Z16": 77008.60260789236,
    "B17": "Yetki",
    "E17": "=IFS('MAAŞ'!C17 = \"MCC\",S26,'MAAŞ'!C17 = \"ENG RUN UP\",S27, 'MAAŞ'!C17 = \"YOK\",0, 'MAAŞ'!C17 = \"KALİBRASYON\",0, 'MAAŞ'!C17 = \"A KATEGORİ\",0)",
    "G17": "İşv.Özel Sğlk.Sig. Kesintisiz",
    "H17": "=E21-20",
    "J17": "İlgili Ayın Devir Sigorta Matrahı",
    "K17": "=IF(((E29-E21-E22-E24)-K14)>0,((E29-E21-E22-E24)-K14),0)",
    "M17": 5300000,
    "N17": 0.35,
    "R17": "O",
    "S17": "=X17*(1+(C33/100))",
    "U17": 26,
    "V17": "=Z17*(1+(C33/100))",
    "X17": 290157.4419769659,
    "Z17": 78537.02739519284,
    "G18": "Diğer Kesintiler",
    "H18": "=E22",
    "J18": "---------------------------------------",
    "K18": "--------------------",
    "M18": 33030,
    "N18": "BRÜTASGARİ ÜCRET",
    "U18": 27,
    "V18": "=Z18*(1+(C33/100))",
    "Z18": 79900.60636773736,
    "B19": "TOPLAM BRÜT",
    "E19": "=SUM(E3:E17)",
    "J19": "Kullanılan İzin Gün Sayısı",
    "K19": "='MAAŞ'!G15",
    "M19": 297270,
    "N19": "SGK TAVAN ÜCERTİ",
    "U19": 28,
    "V19": "=Z19*(1+(C33/100))",
    "Z19": 81124.94664238121,
    "B20": "Uçuş Görev Ücreti",
    "C20": "='MAAŞ'!G17",
    "E20": "=(C20*S29)",
    "G20": "Diğer Kesintiler Toplamı",
    "H20": "=(H17+H18)",
    "J20": "Bordro Günü",
    "K20": "=30-K19",
    "R20": "SOSYAL",
    "S20": "=X20*(1+(C35/100))",
    "U20": 29,
    "V20": "=Z20*(1+(C33/100))",
    "X20": 21197,
    "Z20": 82395.69981632527,
    "B21": "İşv.Özel Sğlk.Sig.",
    "E21": 2653,
    "R21": "ŞEFLİK",
    "S21": 58880,
    "U21": 30,
    "V21": "=Z21*(1+(C33/100))",
    "X21": 58880,
    "Z21": 83904.91926598425,
    "B22": "Diğer Ödemeler (Sağlık sigortası vs)",
    "E22": "='MAAŞ'!G3",
    "R22": "BAŞTEKNİSYEN",
    "S22": 25000,
    "U22": 31,
    "V22": "=Z22*(1+(C33/100))",
    "X22": 25000,
    "Z22": 85180.4737743387,
    "B23": "Yakıt Ücreti",
    "E23": 0,
    "R23": "C KATEGORİ",
    "S23": 25000,
    "U23": 32,
    "V23": "=Z23*(1+(C33/100))",
    "X23": 25000,
    "Z23": 86467.23139631732,
    "B24": "Harcırah ve Ek Ödemeler",
    "E24": 0,
    "R24": "TEKNİK ÖĞRETMEN/ KALİTE",
    "S24": 15000,
    "U24": 33,
    "V24": "=Z24*(1+(C33/100))",
    "X24": 15000,
    "Z24": 88050.07130693532,
    "R25": "BOARDMAN",
    "S25": 35000,
    "U25": 34,
    "V25": "=Z25*(1+(C33/100))",
    "X25": 35000,
    "Z25": 89183.18622778215,
    "R26": "MCC",
    "S26": 10000,
    "U26": 35,
    "V26": "=Z26*(1+(C33/100))",
    "X26": 10000,
    "Z26": 90625.186995696,
    "R27": "ENGINE RUN-UP",
    "S27": 7500,
    "X27": 7500,
    "B29": "Toplam Brüt",
    "E29": "=SUM(E19+E20+E21+E23+E24)",
    "G29": "Toplam Kesintiler",
    "H29": "=H9+H17",
    "J29": "Net Ücret",
    "K29": "=(E29-H29)",
    "R29": "UCUŞ/ GÖREV",
    "S29": 2482,
    "X29": 2482,
    "R32": "2'Li VARDİYA",
    "S32": 18000,
    "X32": 18000,
    "B33": "TOPLAM ZAM",
    "C33": "=C34+C35",
    "R33": "3'LÜ VARDİYA",
    "S33": 22000,
    "X33": 22000,
    "B34": "TİS İLAVE ZAM",
    "C34": "=C35*0.03",
    "R34": "2'Li VARDİYA (PAZARLI)",
    "S34": 22000,
    "X34": 22000,
    "B35": "6 AYLIK ENF FARKI",
    "C35": 0,
    "R35": "3'LÜ VARDİYA (PAZARLI)",
    "S35": 30000,
    "X35": 30000,
    "B36": "EK YETKİ PİRİMİ, ŞEFLİK PRİMİ VE SOSYAL YARDIM SADECE ENF FARKI KADAR ZAM ALIR",
    "B37": "2026 2. 6 AYLIK ENFLASYON",
    "C37": 8.29
   },
   "10.0": {
    "B1": "KAZANÇLAR",
    "G1": "KESİNTİLER",
    "J1": "DİĞER BİLGİLER",
    "R1": "A0",
    "S1": "=X1*(1+(C33/100))",
    "U1": 10,
    "V1": "=Z1*(1+(C33/100))",
    "X1": 46942.64653016794,
    "Z1": 57255.91284363841,
    "B2": "TEMEL ÖDEMELER",
    "D2": "Sayı",
    "E2": "Tutar",
    "G2": "YASAL KESİNTİLER",
    "H2": "Tutar",
    "J2": "MATRAHLAR",
    "K2": "Tutar",
    "R2": "A1",
    "S2": "=X2*(1+(C33/100))",
    "U2": 11,
    "V2": "=Z2*(1+(C33/100))",
    "X2": 57691.80075552,
    "Z2": 58512.26201435137,
    "B3": "İş Tazminatı",
    "E3": "=IFS('MAAŞ'!C5 = \"A0\",S1,'MAAŞ'!C5 = \"A1\",S2,'MAAŞ'!C5 = \"A\",S3,'MAAŞ'!C5 = \"B\",S4,'MAAŞ'!C5 = \"C\",S5,'MAAŞ'!C5 = \"D\", S6,'MAAŞ'!C5 = \"E\",S7,'MAAŞ'!C5 = \"F\",S8,'MAAŞ'!C5 = \"G\",S9,'MAAŞ'!C5 = \"H\",S10,'MAAŞ'!C5 = \"I\",S11,'MAAŞ'!C5 = \"J\",S12,'MAAŞ'!C5 = \"K\",S13,'MAAŞ'!C5 = \"L\",S14,'MAAŞ'!C5 = \"M\",S15,'MAAŞ'!C5 = \"N\",S16,'MAAŞ'!C5 = \"O\",S17)",
    "G3": "İşsizlik İşçi Primi  %1",
    "H3": "=K5*0.01",
    "J3": "Vergi Matrahı",
    "K3": "=E29-H22-H3-H4-H7-14",
    "R3": "A",
    "S3": "=X3*(1+(C33/100))",
    "U3": 12,
    "V3": "=Z3*(1+(C33/100))",
    "X3": 90078.28744224,
    "Z3": 59684.93980128,
    "B4": "Kıdem Ücreti",
    "E4": "=IFS('MAAŞ'!C7 = 10, V1,'MAAŞ'!C7 = 11, V2,'MAAŞ'!C7 = 12, V3,'MAAŞ'!C7 = 13, V4,'MAAŞ'!C7 = 14, V5,'MAAŞ'!C7 = 15, V6,'MAAŞ'!C7 = 16, V7,'MAAŞ'!C7 = 17,V8,'MAAŞ'!C7 = 18,V9,'MAAŞ'!C7 = 19,V10,'MAAŞ'!C7 = 20,V11,'MAAŞ'!C7 = 21,V12,'MAAŞ'!C7 = 22,V13,'MAAŞ'!C7 = 23,V14,'MAAŞ'!C7 = 24,V15,'MAAŞ'!C7 = 25,V16,'MAAŞ'!C7 = 26,V17,'MAAŞ'!C7 = 27,V18,'MAAŞ'!C7 = 28,V19,'MAAŞ'!C7 = 29,V20,'MAAŞ'!C7 = 30,V21,'MAAŞ'!C7 = 31,V22,'MAAŞ'!C7 = 32,V23,'MAAŞ'!C7 = 33,V24,'MAAŞ'!C7 = 33,V25,'MAAŞ'!C7 = 34,V26,'MAAŞ'!C7 = 35,V26)",
    "G4": "Sgk İşçi Payı",
    "H4": "=K5*0.14",
    "J4": "Damga Vergisi Matrahı",
    "K4": "=E29",
    "R4": "B",
    "S4": "=X4*(1+(C33/100))",
    "U4": 13,
    "V4": "=Z4*(1+(C33/100))",
    "X4": 98472.1678670408,
    "Z4": 61220.92449216001,
    "B5": "Sosyal Yardım",
    "E5": "=S21",
    "G5": "Gelir Vergisi",
    "H5": "=IF(K7<=M14,((K7-K6)*0.15),IF(AND(K7>M14,K7<M15,K6<M14),((M14-K6)*0.15+(K7-M14)*0.2),(IF(AND(K7>M14,K7<M15),(K7-K6)*0.2,IF(AND(K7>=M15,K7<M16,K6<M15),((M15-K6)*0.2+(K7-M15)*0.27),IF(AND(K7>M15,K7<M16),(K7-K6)*0.27,IF(AND(K7>=M16,K7<M17,K6<M16),((M16-K6)*0.27+(K7-M16)*0.35),IF(AND(K7>M17,K7<6000000,K6<M17),(M17-K6)*0.35+(K7-M17)*0.4,IF(K7>M17,(K7-K6)*0.4,(K7-K6)*0.35)))))))))-K11",
    "J5": "Prime  Esas Kazanç Tutarı",
    "K5": "=IF(K15>K14,K14,K15)",
    "R5": "C",
    "S5": "=X5*(1+(C33/100))",
    "U5": 14,
    "V5": "=Z5*(1+(C33/100))",
    "X5": 104736.30882776756,
    "Z5": 62577.39181512962,
    "G6": "Damga Vergisi",
    "H6": "=(E29-M18)*0.00759",
    "J6": "Bir Önceki Kümüle Vergi Matrahı",
    "K6": "='MAAŞ'!G11",
    "R6": "D",
    "S6": "=X6*(1+(C33/100))",
    "U6": 15,
    "V6": "=Z6*(1+(C33/100))",
    "X6": 109509.37033152001,
    "Z6": 63689.70095353153,
    "B7": "Vardiya Primi",
    "D7": "=K20",
    "E7": "=IFS('MAAŞ'!C9=2,S32,'MAAŞ'!C9=3,S33,'MAAŞ'!C9=\"2 (PAZAR)\",S34,'MAAŞ'!C9=\"3 (PAZAR)\",S35)",
    "G7": "Sendika Aidatı",
    "H7": "=IF(((E3+E4)*0.0222)>3650,3650,(E3+E4)*0.0222)",
    "J7": "Kümüle Gelir Vergisi Matrahı",
    "K7": "=K6+K3",
    "R7": "E",
    "S7": "=X7*(1+(C33/100))",
    "U7": 16,
    "V7": "=Z7*(1+(C33/100))",
    "X7": 114567.84125539778,
    "Z7": 64964.465758080005,
    "B8": "Kısmi Yetki Tazminatı",
    "E8": "=IFS('MAAŞ'!C3 = \"QM\",7500, 'MAAŞ'!C3 = \"CQM\",0)",
    "J8": "-------------------------------------",
    "K8": "---------------------",
    "R8": "F",
    "S8": "=X8*(1+(C33/100))",
    "U8": 17,
    "V8": "=Z8*(1+(C33/100))",
    "X8": 119878.11711326479,
    "Z8": 66384.47618784,
    "B9": "Fazla Mesai  (Gündüz)",
    "E9": "=((E3+E4+E18)/180)*1.75*('MAAŞ'!G5)",
    "G9": "Yasal Kesintileri Toplamı",
    "H9": "=SUM(H3:H7)",
    "J9": "Sendika Kesintisi Muafiyeti",
    "K9": "=H7",
    "R9": "G",
    "S9": "=X9*(1+(C33/100))",
    "U9": 18,
    "V9": "=Z9*(1+(C33/100))",
    "X9": 125434.86147086402,
    "Z9": 67851.68544480001,
    "B10": "Fazla Mesai  (Gece)",
    "E10": "=((E3+E4+E18)/180)*2.5*('MAAŞ'!G7)",
    "J10": "İndirim Toplamı",
    "K10": "=H22",
    "R10": "H",
    "S10": "=X10*(1+(C33/100))",
    "U10": 19,
    "V10": "=Z10*(1+(C33/100))",
    "X10": 131220.46943535746,
    "Z10": 69006.37859061237,
    "B11": "Fazla Mesai  (Tatil)",
    "E11": "=((E3+E4+E18)/240)*2*('MAAŞ'!G9)",
    "J11": "Gelir Vergisi İndirimi",
    "K11": 4211,
    "R11": "I",
    "S11": "=X11*(1+(C33/100))",
    "U11": 20,
    "V11": "=Z11*(1+(C33/100))",
    "X11": 137431.7957175702,
    "Z11": 70408.36823843983,
    "J12": "AGİ Öncesi  Gelir Vergisi",
    "K12": "=H5+K11",
    "R12": "J",
    "S12": "=X12*(1+(C33/100))",
    "U12": 21,
    "V12": "=Z12*(1+(C33/100))",
    "X12": 143809.56825934234,
    "Z12": 71795.95388303617,
    "B13": "Dil Tazminatı",
    "E13": 0,
    "I13": 1,
    "J13": "Önceki Ay Devir Sigorta Matrahı",
    "K13": "='MAAŞ'!G13",
    "M13": "Vergi Dilimi",
    "N13": "Yüzde",
    "R13": "K",
    "S13": "=X13*(1+(C33/100))",
    "U13": 22,
    "V13": "=Z13*(1+(C33/100))",
    "X13": 150600.25556040616,
    "Z13": 73135.52618352884,
    "B14": "İkramiye",
    "E14": "=(E3+E4+E18)*(IFS('MAAŞ'!C13 = \"VAR\", 1, 'MAAŞ'!C13 = \"YOK\",0))",
    "J14": "SSK Tavan Sınırı",
    "K14": "=M19",
    "M14": 190000,
    "N14": 0.15,
    "R14": "L",
    "S14": "=X14*(1+(C33/100))",
    "U14": 23,
    "V14": "=Z14*(1+(C33/100))",
    "X14": 157629.40913718494,
    "Z14": 74523.1118281252,
    "B15": "Ünvan",
    "E15": "=IFS('MAAŞ'!C15 = \"ŞEF\",0,'MAAŞ'!C15 = \"BOARDMAN\",S23,'MAAŞ'!C15 = \"C KATEGORİ\",0,'MAAŞ'!C15 = \"BAŞTEKNİSYEN\",S22,'MAAŞ'!C15 = \"YOK\",0,'MAAŞ'!C15 = \"TEKNİK ÖĞRETMEN\",0,'MAAŞ'!C15 = \"KALİTE\",0)",
    "J15": "Vergiye Tabii Ücret",
    "K15": "=E29-E19-E20-E22+K13",
    "M15": 400000,
    "N15": 0.2,
    "R15": "M",
    "S15": "=X15*(1+(C33/100))",
    "U15": 24,
    "V15": "=Z15*(1+(C33/100))",
    "X15": 161617.7175873973,
    "Z15": 75806.66856049691,
    "B16": "Yetki",
    "E16": "=IFS('MAAŞ'!C17 = \"MCC\",S24,'MAAŞ'!C17 = \"ENG RUN UP\",0, 'MAAŞ'!C17 = \"YOK\",0, 'MAAŞ'!C17 = \"KALİBRASYON\",S25, 'MAAŞ'!C17 = \"A KATEGORİ\",S26)",
    "J16": "Sonraki Aya Devir",
    "K16": "=IF(K15>K14,K15-K14,0)",
    "M16": 1500000,
    "N16": 0.27,
    "R16": "N",
    "S16": "=X16*(1+(C33/100))",
    "U16": 25,
    "V16": "=Z16*(1+(C33/100))",
    "X16": 169298.25219918264,
    "Z16": 77008.60260789236,
    "B17": "TOPLAM BRÜT",
    "E17": "=SUM(E3:E16)",
    "J17": "İlgili Ayın Devir Sigorta Matrahı",
    "K17": "=IF(((E31-E21-E22-E24)-K14)>0,((E31-E21-E22-E24)-K14),0)",
    "M17": 5300000,
    "N17": 0.35,
    "R17": "O",
    "S17": "=X17*(1+(C33/100))",
    "U17": 26,
    "V17": "=Z17*(1+(C33/100))",
    "X17": 177330.88466772827,
    "Z17": 78537.02739519284,
    "B18": "Uçuş Görev Ücreti",
    "C18": "='MAAŞ'!G17",
    "E18": "=(C18*S28)",
    "G18": "Diğer Kesintiler Toplamı",
    "J18": "---------------------------------------",
    "K18": "--------------------",
    "M18": 33030,
    "N18": "BRÜT ASGARİ ÜCRET",
    "U18": 27,
    "V18": "=Z18*(1+(C33/100))",
    "Z18": 79900.60636773736,
    "B19": "İşv.Özel Sğlk.Sig.",
    "E19": 1861,
    "G19": "İşv.Özel Sğlk.Sig. Kesintisiz",
    "H19": "=E19",
    "J19": "Kullanılan İzin Gün Sayısı",
    "K19": "='MAAŞ'!G15",
    "M19": 297270,
    "N19": "SGK TAVAN ÜCERTİ",
    "U19": 28,
    "V19": "=Z19*(1+(C33/100))",
    "Z19": 81124.94664238121,
    "B20": "Diğer Ödemeler (Sağlık sigortası vs)",
    "E20": "='MAAŞ'!G3",
    "G20": "Diğer Kesintiler",
    "H20": "=E20",
    "J20": "Bordro Günü",
    "K20": "=30-K19",
    "U20": 29,
    "V20": "=Z20*(1+(C33/100))",
    "Z20": 82395.69981632527,
    "B21": "Yakıt Ücreti",
    "E21": 0,
    "R21": "SOSYAL",
    "S21": "=X21*(1+(C35/100))",
    "U21": 30,
    "V21": "=Z21*(1+(C33/100))",
    "X21": 21196.8,
    "Z21": 83904.91926598425,
    "B22": "Harcırah ve Ek Ödemeler",
    "G22": "Diğer Kesintiler Toplamı",
    "H22": "=(H19+H20)",
    "R22": "BAŞTEKNİSYEN",
    "S22": 25000,
    "U22": 31,
    "V22": "=Z22*(1+(C33/100))",
    "X22": 25000,
    "Z22": 85180.4737743387,
    "R23": "BOARDMAN",
    "S23": 31000,
    "U23": 32,
    "V23": "=Z23*(1+(C33/100))",
    "X23": 31000,
    "Z23": 86467.23139631732,
    "R24": "MCC",
    "S24": 6000,
    "U24": 33,
    "V24": "=Z24*(1+(C33/100))",
    "X24": 6000,
    "Z24": 88050.07130693532,
    "R25": "KALİBRASYON",
    "S25": 7500,
    "U25": 34,
    "V25": "=Z25*(1+(C33/100))",
    "X25": 7500,
    "Z25": 89183.18622778215,
    "R26": "A KATEGORİ",
    "S26": 5000,
    "U26": 35,
    "V26": "=Z26*(1+(C33/100))",
    "X26": 5000,
    "Z26": 90625.186995696,
    "R28": "UCUŞ/ GÖREV",
    "S28": 2482,
    "X28": 2482,
    "B29": "Toplam Brüt",
    "E29": "=SUM(E17+E18+E19+E22)",
    "G29": "Toplam Kesintiler",
    "H29": "=H9+H19",
    "J29": "Net Ücret",
    "K29": "=(E29-H29)",
    "R32": "2'Li VARDİYA",
    "S32": 18000,
    "X32": 18000,
    "B33": "TOPLAM ZAM",
    "C33": "='10.3'!C33",
    "R33": "3'LÜ VARDİYA",
    "S33": 22000,
    "X33": 22000,
    "B34": "TİS İLAVE ZAM",
    "C34": "='10.3'!C34",
    "R34": "2'Li VARDİYA (PAZARLI)",
    "S34": 22000,
    "X34": 22000,
    "B35": "6 AYLIK ENF FARKI",
    "C35": "='10.3'!C35",
    "R35": "3'LÜ VARDİYA (PAZARLI)",
    "S35": 30000,
    "X35": 30000
   },
   "TDP": {
    "B1": "KAZANÇLAR",
    "G1": "KESİNTİLER",
    "J1": "DİĞER BİLGİLER",
    "M1": "MESAİ ÜCRETLERİ (BRÜT ÜCRET)",
    "R1": "A0",
    "S1": "=X1*(1+(C33/100))",
    "U1": 10,
    "V1": "=Z1*(1+(C33/100))",
    "X1": 37943.34540033485,
    "Z1": 57255.91284363841,
    "B2": "TEMEL ÖDEMELER",
    "D2": "Sayı",
    "E2": "Tutar",
    "G2": "YASAL KESİNTİLER",
    "H2": "Tutar",
    "J2": "MATRAHLAR",
    "K2": "Tutar",
    "R2": "A1",
    "S2": "=X2*(1+(C33/100))",
    "U2": 11,
    "V2": "=Z2*(1+(C33/100))",
    "X2": 46587.34778380072,
    "Z2": 58512.26201435137,
    "B3": "İş Tazminatı",
    "E3": "=IFS('MAAŞ'!C5 = \"A0\",S1,'MAAŞ'!C5 = \"A1\",S2,'MAAŞ'!C5 = \"A\",S3,'MAAŞ'!C5 = \"B\",S4,'MAAŞ'!C5 = \"C\",S5,'MAAŞ'!C5 = \"D\", S6,'MAAŞ'!C5 = \"E\",S7,'MAAŞ'!C5 = \"F\",S8,'MAAŞ'!C5 = \"G\",S9,'MAAŞ'!C5 = \"H\",S10,'MAAŞ'!C5 = \"I\",S11,'MAAŞ'!C5 = \"J\",S12,'MAAŞ'!C5 = \"K\",S13,'MAAŞ'!C5 = \"L\",S14,'MAAŞ'!C5 = \"M\",S15,'MAAŞ'!C5 = \"N\",S16,'MAAŞ'!C5 = \"O\",S17)",
    "G3": "İşsizlik İşçi Primi  %1",
    "H3": "=K5*0.01",
    "J3": "Vergi Matrahı",
    "K3": "=E29-H22-E20-H3-H4-H7-14",
    "M3": "3 Saat Gündüz",
    "N3": "=((E3+E4+E8+E13)/180)*1.75*3",
    "R3": "A",
    "S3": "=X3*(1+(C33/100))",
    "U3": 12,
    "V3": "=Z3*(1+(C33/100))",
    "X3": 50742.10249357249,
    "Z3": 59690.189389694984,
    "B4": "Kıdem Ücreti",
    "E4": "=IFS('MAAŞ'!C7 = 10, V1,'MAAŞ'!C7 = 11, V2,'MAAŞ'!C7 = 12, V3,'MAAŞ'!C7 = 13, V4,'MAAŞ'!C7 = 14, V5,'MAAŞ'!C7 = 15, V6,'MAAŞ'!C7 = 16, V7,'MAAŞ'!C7 = 17,V8,'MAAŞ'!C7 = 18,V9,'MAAŞ'!C7 = 19,V10,'MAAŞ'!C7 = 20,V11,'MAAŞ'!C7 = 21,V12,'MAAŞ'!C7 = 22,V13,'MAAŞ'!C7 = 23,V14,'MAAŞ'!C7 = 24,V15,'MAAŞ'!C7 = 25,V16,'MAAŞ'!C7 = 26,V17,'MAAŞ'!C7 = 27,V18,'MAAŞ'!C7 = 28,V19,'MAAŞ'!C7 = 29,V20,'MAAŞ'!C7 = 30,V21,'MAAŞ'!C7 = 31,V22,'MAAŞ'!C7 = 32,V23,'MAAŞ'!C7 = 33,V24,'MAAŞ'!C7 = 33,V25,'MAAŞ'!C7 = 34,V26,'MAAŞ'!C7 = 35,V26)",
    "G4": "Sgk İşçi Payı",
    "H4": "=K5*0.14",
    "J4": "Damga Vergisi Matrahı",
    "K4": "=E29",
    "R4": "B",
    "S4": "=X4*(1+(C33/100))",
    "U4": 13,
    "V4": "=Z4*(1+(C33/100))",
    "X4": 52520.196670212106,
    "Z4": 61220.92449216001,
    "B5": "Sosyal Yardım",
    "E5": "=S21",
    "G5": "Gelir Vergisi",
    "H5": "=IF(K7<=M14,((K7-K6)*0.15),IF(AND(K7>M14,K7<M15,K6<M14),((M14-K6)*0.15+(K7-M14)*0.2),(IF(AND(K7>M14,K7<M15),(K7-K6)*0.2,IF(AND(K7>=M15,K7<M16,K6<M15),((M15-K6)*0.2+(K7-M15)*0.27),IF(AND(K7>M15,K7<M16),(K7-K6)*0.27,IF(AND(K7>=M16,K7<M17,K6<M16),((M16-K6)*0.27+(K7-M16)*0.35),IF(AND(K7>M17,K7<6000000,K6<M17),(M17-K6)*0.35+(K7-M17)*0.4,IF(K7>M17,(K7-K6)*0.4,(K7-K6)*0.35)))))))))-K11",
    "J5": "Prime  Esas Kazanç Tutarı",
    "K5": "=IF(K15>K14,K14,K15)",
    "M5": "3 Saat Gece",
    "N5": "=((E3+E4+E8+E13)/180)*2.5*3",
    "R5": "C",
    "S5": "=X5*(1+(C33/100))",
    "U5": 14,
    "V5": "=Z5*(1+(C33/100))",
    "X5": 54237.473944320394,
    "Z5": 62577.39181512962,
    "G6": "Damga Vergisi",
    "H6": "=(E29-M18)*0.00759",
    "J6": "Bir Önceki Kümüle Vergi Matrahı",
    "K6": "='MAAŞ'!G11",
    "R6": "D",
    "S6": "=X6*(1+(C33/100))",
    "U6": 15,
    "V6": "=Z6*(1+(C33/100))",
    "X6": 55972.356111266694,
    "Z6": 63689.70095353153,
    "B7": "Vardiya Primi",
    "D7": "=30",
    "E7": "=IFS('MAAŞ'!C9=2,S32,'MAAŞ'!C9=3,S33,'MAAŞ'!C9=\"2 (PAZAR)\",S34,'MAAŞ'!C9=\"3 (PAZAR)\",S35)",
    "G7": "Sendika Aidatı",
    "H7": "=IF(((E3+E4)*0.0222)>3650,3650,(E3+E4)*0.0222)",
    "J7": "Kümüle Gelir Vergisi Matrahı",
    "K7": "=K6+K3",
    "M7": "Cumartesi 8 Saat",
    "N7": "=((E3+E4+E8+E13)/180)*1.75*8",
    "R7": "E",
    "S7": "=X7*(1+(C33/100))",
    "U7": 16,
    "V7": "=Z7*(1+(C33/100))",
    "X7": 57936.101885107215,
    "Z7": 64970.056796296325,
    "B8": "Kısmi Yetki Tazminatı",
    "E8": "=IFS('MAAŞ'!C3 = \"TDP/QM\",5000, 'MAAŞ'!C3 = \"TDP\",0)",
    "J8": "-------------------------------------",
    "K8": "---------------------",
    "R8": "F",
    "S8": "=X8*(1+(C33/100))",
    "U8": 17,
    "V8": "=Z8*(1+(C33/100))",
    "X8": 59891.84543493044,
    "Z8": 66384.47618784,
    "B9": "Fazla Mesai  (Gündüz)",
    "E9": "=((E3+E4+E18)/180)*1.75*('MAAŞ'!G5)",
    "G9": "Yasal Kesintileri Toplamı",
    "H9": "=SUM(H3:H7)",
    "J9": "Sendika Kesintisi Muafiyeti",
    "K9": "=H7",
    "M9": "C.tesi (4/12) 8 Saat",
    "N9": "=(((E3+E4+E8+E13)/180)*1.75*4)+(((E3+E4+E8+E13)/180)*2.5*4)",
    "R9": "G",
    "S9": "=X9*(1+(C33/100))",
    "U9": 18,
    "V9": "=Z9*(1+(C33/100))",
    "X9": 61903.60455287463,
    "Z9": 67851.68544480001,
    "B10": "Fazla Mesai  (Gece)",
    "E10": "=((E3+E4+E18)/180)*2.5*('MAAŞ'!G7)",
    "J10": "İndirim Toplamı",
    "K10": "=H22",
    "R10": "H",
    "S10": "=X10*(1+(C33/100))",
    "U10": 19,
    "V10": "=Z10*(1+(C33/100))",
    "X10": 64067.40592714714,
    "Z10": 69006.37859061237,
    "B11": "Fazla Mesai  (Tatil)",
    "E11": "=((E3+E4+E18)/240)*2*('MAAŞ'!G9)",
    "J11": "Gelir Vergisi İndirimi",
    "K11": 4211,
    "M11": "Resmi Tatil Günleri",
    "N11": "=((E3+E4+E8+E13)/240)*2*8",
    "R11": "I",
    "S11": "=X11*(1+(C33/100))",
    "U11": 20,
    "V11": "=Z11*(1+(C33/100))",
    "X11": 66287.22286954061,
    "Z11": 70408.36823843983,
    "J12": "AGİ Öncesi  Gelir Vergisi",
    "K12": "=H5+K11",
    "R12": "J",
    "S12": "=X12*(1+(C33/100))",
    "U12": 21,
    "V12": "=Z12*(1+(C33/100))",
    "X12": 68585.46160730343,
    "Z12": 71795.95388303617,
    "I13": 1,
    "J13": "Önceki Ay Devir Sigorta Matrahı",
    "K13": "='MAAŞ'!G13",
    "M13": "Vergi Dilimi",
    "N13": "Yüzde",
    "R13": "K",
    "S13": "=X13*(1+(C33/100))",
    "U13": 22,
    "V13": "=Z13*(1+(C33/100))",
    "X13": 70834.0865561591,
    "Z13": 73135.52618352884,
    "B14": "İkramiye",
    "E14": "=(E3+E4+E18)*(IFS('MAAŞ'!C13 = \"VAR\", 1, 'MAAŞ'!C13 = \"YOK\",0))",
    "J14": "SSK Tavan Sınırı",
    "K14": "=M19",
    "M14": 190000,
    "N14": 0.15,
    "R14": "L",
    "S14": "=X14*(1+(C33/100))",
    "U14": 23,
    "V14": "=Z14*(1+(C33/100))",
    "X14": 73402.800465706,
    "Z14": 74523.1118281252,
    "B15": "Dil Tazminatı",
    "E15": 0,
    "J15": "Vergiye Tabii Ücret",
    "K15": "=E29-E19-E20-E22+K13",
    "M15": 400000,
    "N15": 0.2,
    "R15": "M",
    "S15": "=X15*(1+(C33/100))",
    "U15": 24,
    "V15": "=Z15*(1+(C33/100))",
    "X15": 74508.70782489408,
    "Z15": 75806.66856049691,
    "J16": "Sonraki Aya Devir",
    "K16": "=IF(K15>K14,K15-K14,0)",
    "M16": 1500000,
    "N16": 0.27,
    "R16": "N",
    "S16": "=X16*(1+(C33/100))",
    "U16": 25,
    "V16": "=Z16*(1+(C33/100))",
    "X16": 77147.84130579304,
    "Z16": 77008.60260789236,
    "B17": "TOPLAM BRÜT",
    "E17": "=SUM(E3:E16)",
    "J17": "İlgili Ayın Devir Sigorta Matrahı",
    "K17": "=IF(((E31-E21-E22-E24)-K14)>0,((E31-E21-E22-E24)-K14),0)",
    "M17": 5300000,
    "N17": 0.35,
    "R17": "O",
    "S17": "=X17*(1+(C33/100))",
    "U17": 26,
    "V17": "=Z17*(1+(C33/100))",
    "X17": 70062.98101866241,
    "Z17": 78537.02739519284,
    "B18": "Uçuş Görev Ücreti",
    "C18": 0,
    "E18": "=(C18*2482)",
    "G18": "DİĞER  KESİNTİLER",
    "J18": "---------------------------------------",
    "K18": "--------------------",
    "M18": 33030,
    "N18": "BRÜT ASGARİ ÜCRET",
    "U18": 27,
    "V18": "=Z18*(1+(C33/100))",
    "Z18": 79900.60636773736,
    "B19": "İşv.Özel Sğlk.Sig.",
    "E19": 1577,
    "G19": "İşv.Özel Sğlk.Sig. Kesintisiz",
    "H19": "=E19-3",
    "J19": "Kullanılan İzin Gün Sayısı",
    "K19": "='MAAŞ'!G15",
    "M19": 297270,
    "N19": "SGK TAVAN ÜCERTİ",
    "U19": 28,
    "V19": "=Z19*(1+(C33/100))",
    "Z19": 81124.94664238121,
    "B20": "Diğer Ödemeler (Sağlık sigortası vs)",
    "E20": "='MAAŞ'!G3",
    "G20": "Diğer Kesintiler",
    "H20": "=E20",
    "J20": "Bordro Günü",
    "K20": "=30-K19",
    "U20": 29,
    "V20": "=Z20*(1+(C33/100))",
    "Z20": 82395.69981632527,
    "B21": "Yakıt Ücreti",
    "E21": 0,
    "R21": "SOSYAL",
    "S21": "=X21*(1+(C35/100))",
    "U21": 30,
    "V21": "=Z21*(1+(C33/100))",
    "X21": 21196.8,
    "Z21": 83904.91926598425,
    "B22": "Harcırah ve Ek Ödemeler",
    "E22": 0,
    "G22": "Diğer Kesintiler Toplamı",
    "H22": "=(H19+H20)",
    "U22": 31,
    "V22": "=Z22*(1+(C33/100))",
    "Z22": 85180.4737743387,
    "U23": 32,
    "V23": "=Z23*(1+(C33/100))",
    "Z23": 86467.23139631732,
    "U24": 33,
    "V24": "=Z24*(1+(C33/100))",
    "Z24": 88050.07130693532,
    "U25": 34,
    "V25": "=Z25*(1+(C33/100))",
    "Z25": 89183.18622778215,
    "U26": 35,
    "V26": "=Z26*(1+(C33/100))",
    "Z26": 90625.186995696,
    "B29": "Toplam Brüt",
    "E29": "=SUM(E17+E18+E19+E22)",
    "G29": "Toplam Kesintiler",
    "H29": "=H9+H19",
    "J29": "Net Ücret",
    "K29": "=(E29-H29)",
    "R32": "2'Li VARDİYA",
    "S32": 18000,
    "X32": 18000,
    "B33": "TOPLAM ZAM",
    "C33": "='10.3'!C33",
    "R33": "3'LÜ VARDİYA",
    "S33": 22000,
    "X33": 22000,
    "B34": "TİS İLAVE ZAM",
    "C34": "='10.3'!C34",
    "R34": "2'Li VARDİYA (PAZARLI)",
    "S34": 22000,
    "X34": 22000,
    "B35": "6 AYLIK ENF FARKI",
    "C35": "='10.3'!C35",
    "R35": "3'LÜ VARDİYA (PAZARLI)",
    "S35": 30000,
    "X35": 30000
   }
  }
 },
 "admin": {
  "quick": [
   {
    "title": "Zam",
    "fields": [
     {
      "label": "6 aylık enflasyon farkı (%) — tüm sayfaları etkiler",
      "sheet": "10.3",
      "cell": "C35",
      "unit": "%"
     }
    ]
   },
   {
    "title": "TDP · Yasal sabitler ve limitler",
    "fields": [
     {
      "label": "Gelir vergisi %15 dilimi üst sınırı",
      "sheet": "TDP",
      "cell": "M14",
      "unit": "₺"
     },
     {
      "label": "Gelir vergisi %20 dilimi üst sınırı",
      "sheet": "TDP",
      "cell": "M15",
      "unit": "₺"
     },
     {
      "label": "Gelir vergisi %27 dilimi üst sınırı",
      "sheet": "TDP",
      "cell": "M16",
      "unit": "₺"
     },
     {
      "label": "Gelir vergisi %35 dilimi üst sınırı",
      "sheet": "TDP",
      "cell": "M17",
      "unit": "₺"
     },
     {
      "label": "Brüt asgari ücret",
      "sheet": "TDP",
      "cell": "M18",
      "unit": "₺"
     },
     {
      "label": "SGK tavan ücreti",
      "sheet": "TDP",
      "cell": "M19",
      "unit": "₺"
     },
     {
      "label": "Gelir vergisi indirimi",
      "sheet": "TDP",
      "cell": "K11",
      "unit": "₺"
     },
     {
      "label": "İşveren özel sağlık sigortası",
      "sheet": "TDP",
      "cell": "E19",
      "unit": "₺"
     }
    ]
   },
   {
    "title": "10.0 · Yasal sabitler ve limitler",
    "fields": [
     {
      "label": "Gelir vergisi %15 dilimi üst sınırı",
      "sheet": "10.0",
      "cell": "M14",
      "unit": "₺"
     },
     {
      "label": "Gelir vergisi %20 dilimi üst sınırı",
      "sheet": "10.0",
      "cell": "M15",
      "unit": "₺"
     },
     {
      "label": "Gelir vergisi %27 dilimi üst sınırı",
      "sheet": "10.0",
      "cell": "M16",
      "unit": "₺"
     },
     {
      "label": "Gelir vergisi %35 dilimi üst sınırı",
      "sheet": "10.0",
      "cell": "M17",
      "unit": "₺"
     },
     {
      "label": "Brüt asgari ücret",
      "sheet": "10.0",
      "cell": "M18",
      "unit": "₺"
     },
     {
      "label": "SGK tavan ücreti",
      "sheet": "10.0",
      "cell": "M19",
      "unit": "₺"
     },
     {
      "label": "Gelir vergisi indirimi",
      "sheet": "10.0",
      "cell": "K11",
      "unit": "₺"
     },
     {
      "label": "İşveren özel sağlık sigortası",
      "sheet": "10.0",
      "cell": "E19",
      "unit": "₺"
     }
    ]
   },
   {
    "title": "10.3 · Yasal sabitler ve limitler",
    "fields": [
     {
      "label": "Gelir vergisi %15 dilimi üst sınırı",
      "sheet": "10.3",
      "cell": "M14",
      "unit": "₺"
     },
     {
      "label": "Gelir vergisi %20 dilimi üst sınırı",
      "sheet": "10.3",
      "cell": "M15",
      "unit": "₺"
     },
     {
      "label": "Gelir vergisi %27 dilimi üst sınırı",
      "sheet": "10.3",
      "cell": "M16",
      "unit": "₺"
     },
     {
      "label": "Gelir vergisi %35 dilimi üst sınırı",
      "sheet": "10.3",
      "cell": "M17",
      "unit": "₺"
     },
     {
      "label": "Brüt asgari ücret",
      "sheet": "10.3",
      "cell": "M18",
      "unit": "₺"
     },
     {
      "label": "SGK tavan ücreti",
      "sheet": "10.3",
      "cell": "M19",
      "unit": "₺"
     },
     {
      "label": "Gelir vergisi indirimi",
      "sheet": "10.3",
      "cell": "K11",
      "unit": "₺"
     },
     {
      "label": "İşveren özel sağlık sigortası",
      "sheet": "10.3",
      "cell": "E21",
      "unit": "₺"
     }
    ]
   }
  ],
  "tables": [
   {
    "title": "TDP · İş/Uçuş, ünvan, yetki ve vardiya tablosu (zamsız / sabit)",
    "sheet": "TDP",
    "rows": [
     {
      "label": "A0",
      "cell": "X1"
     },
     {
      "label": "A1",
      "cell": "X2"
     },
     {
      "label": "A",
      "cell": "X3"
     },
     {
      "label": "B",
      "cell": "X4"
     },
     {
      "label": "C",
      "cell": "X5"
     },
     {
      "label": "D",
      "cell": "X6"
     },
     {
      "label": "E",
      "cell": "X7"
     },
     {
      "label": "F",
      "cell": "X8"
     },
     {
      "label": "G",
      "cell": "X9"
     },
     {
      "label": "H",
      "cell": "X10"
     },
     {
      "label": "I",
      "cell": "X11"
     },
     {
      "label": "J",
      "cell": "X12"
     },
     {
      "label": "K",
      "cell": "X13"
     },
     {
      "label": "L",
      "cell": "X14"
     },
     {
      "label": "M",
      "cell": "X15"
     },
     {
      "label": "N",
      "cell": "X16"
     },
     {
      "label": "O",
      "cell": "X17"
     },
     {
      "label": "SOSYAL",
      "cell": "X21"
     },
     {
      "label": "2'Li VARDİYA",
      "cell": "S32"
     },
     {
      "label": "3'LÜ VARDİYA",
      "cell": "S33"
     },
     {
      "label": "2'Li VARDİYA (PAZARLI)",
      "cell": "S34"
     },
     {
      "label": "3'LÜ VARDİYA (PAZARLI)",
      "cell": "S35"
     }
    ],
    "unit": "₺"
   },
   {
    "title": "TDP · Kıdem tablosu (zamsız)",
    "sheet": "TDP",
    "rows": [
     {
      "label": "Kıdem 10",
      "cell": "Z1"
     },
     {
      "label": "Kıdem 11",
      "cell": "Z2"
     },
     {
      "label": "Kıdem 12",
      "cell": "Z3"
     },
     {
      "label": "Kıdem 13",
      "cell": "Z4"
     },
     {
      "label": "Kıdem 14",
      "cell": "Z5"
     },
     {
      "label": "Kıdem 15",
      "cell": "Z6"
     },
     {
      "label": "Kıdem 16",
      "cell": "Z7"
     },
     {
      "label": "Kıdem 17",
      "cell": "Z8"
     },
     {
      "label": "Kıdem 18",
      "cell": "Z9"
     },
     {
      "label": "Kıdem 19",
      "cell": "Z10"
     },
     {
      "label": "Kıdem 20",
      "cell": "Z11"
     },
     {
      "label": "Kıdem 21",
      "cell": "Z12"
     },
     {
      "label": "Kıdem 22",
      "cell": "Z13"
     },
     {
      "label": "Kıdem 23",
      "cell": "Z14"
     },
     {
      "label": "Kıdem 24",
      "cell": "Z15"
     },
     {
      "label": "Kıdem 25",
      "cell": "Z16"
     },
     {
      "label": "Kıdem 26",
      "cell": "Z17"
     },
     {
      "label": "Kıdem 27",
      "cell": "Z18"
     },
     {
      "label": "Kıdem 28",
      "cell": "Z19"
     },
     {
      "label": "Kıdem 29",
      "cell": "Z20"
     },
     {
      "label": "Kıdem 30",
      "cell": "Z21"
     },
     {
      "label": "Kıdem 31",
      "cell": "Z22"
     },
     {
      "label": "Kıdem 32",
      "cell": "Z23"
     },
     {
      "label": "Kıdem 33",
      "cell": "Z24"
     },
     {
      "label": "Kıdem 34",
      "cell": "Z25"
     },
     {
      "label": "Kıdem 35",
      "cell": "Z26"
     }
    ],
    "unit": "₺"
   },
   {
    "title": "10.0 · İş/Uçuş, ünvan, yetki ve vardiya tablosu (zamsız / sabit)",
    "sheet": "10.0",
    "rows": [
     {
      "label": "A0",
      "cell": "X1"
     },
     {
      "label": "A1",
      "cell": "X2"
     },
     {
      "label": "A",
      "cell": "X3"
     },
     {
      "label": "B",
      "cell": "X4"
     },
     {
      "label": "C",
      "cell": "X5"
     },
     {
      "label": "D",
      "cell": "X6"
     },
     {
      "label": "E",
      "cell": "X7"
     },
     {
      "label": "F",
      "cell": "X8"
     },
     {
      "label": "G",
      "cell": "X9"
     },
     {
      "label": "H",
      "cell": "X10"
     },
     {
      "label": "I",
      "cell": "X11"
     },
     {
      "label": "J",
      "cell": "X12"
     },
     {
      "label": "K",
      "cell": "X13"
     },
     {
      "label": "L",
      "cell": "X14"
     },
     {
      "label": "M",
      "cell": "X15"
     },
     {
      "label": "N",
      "cell": "X16"
     },
     {
      "label": "O",
      "cell": "X17"
     },
     {
      "label": "SOSYAL",
      "cell": "X21"
     },
     {
      "label": "BAŞTEKNİSYEN",
      "cell": "S22"
     },
     {
      "label": "BOARDMAN",
      "cell": "S23"
     },
     {
      "label": "MCC",
      "cell": "S24"
     },
     {
      "label": "KALİBRASYON",
      "cell": "S25"
     },
     {
      "label": "A KATEGORİ",
      "cell": "S26"
     },
     {
      "label": "UCUŞ/ GÖREV",
      "cell": "S28"
     },
     {
      "label": "2'Li VARDİYA",
      "cell": "S32"
     },
     {
      "label": "3'LÜ VARDİYA",
      "cell": "S33"
     },
     {
      "label": "2'Li VARDİYA (PAZARLI)",
      "cell": "S34"
     },
     {
      "label": "3'LÜ VARDİYA (PAZARLI)",
      "cell": "S35"
     }
    ],
    "unit": "₺"
   },
   {
    "title": "10.0 · Kıdem tablosu (zamsız)",
    "sheet": "10.0",
    "rows": [
     {
      "label": "Kıdem 10",
      "cell": "Z1"
     },
     {
      "label": "Kıdem 11",
      "cell": "Z2"
     },
     {
      "label": "Kıdem 12",
      "cell": "Z3"
     },
     {
      "label": "Kıdem 13",
      "cell": "Z4"
     },
     {
      "label": "Kıdem 14",
      "cell": "Z5"
     },
     {
      "label": "Kıdem 15",
      "cell": "Z6"
     },
     {
      "label": "Kıdem 16",
      "cell": "Z7"
     },
     {
      "label": "Kıdem 17",
      "cell": "Z8"
     },
     {
      "label": "Kıdem 18",
      "cell": "Z9"
     },
     {
      "label": "Kıdem 19",
      "cell": "Z10"
     },
     {
      "label": "Kıdem 20",
      "cell": "Z11"
     },
     {
      "label": "Kıdem 21",
      "cell": "Z12"
     },
     {
      "label": "Kıdem 22",
      "cell": "Z13"
     },
     {
      "label": "Kıdem 23",
      "cell": "Z14"
     },
     {
      "label": "Kıdem 24",
      "cell": "Z15"
     },
     {
      "label": "Kıdem 25",
      "cell": "Z16"
     },
     {
      "label": "Kıdem 26",
      "cell": "Z17"
     },
     {
      "label": "Kıdem 27",
      "cell": "Z18"
     },
     {
      "label": "Kıdem 28",
      "cell": "Z19"
     },
     {
      "label": "Kıdem 29",
      "cell": "Z20"
     },
     {
      "label": "Kıdem 30",
      "cell": "Z21"
     },
     {
      "label": "Kıdem 31",
      "cell": "Z22"
     },
     {
      "label": "Kıdem 32",
      "cell": "Z23"
     },
     {
      "label": "Kıdem 33",
      "cell": "Z24"
     },
     {
      "label": "Kıdem 34",
      "cell": "Z25"
     },
     {
      "label": "Kıdem 35",
      "cell": "Z26"
     }
    ],
    "unit": "₺"
   },
   {
    "title": "10.3 · İş/Uçuş, ünvan, yetki ve vardiya tablosu (zamsız / sabit)",
    "sheet": "10.3",
    "rows": [
     {
      "label": "A0",
      "cell": "X1"
     },
     {
      "label": "A1",
      "cell": "X2"
     },
     {
      "label": "A",
      "cell": "X3"
     },
     {
      "label": "B",
      "cell": "X4"
     },
     {
      "label": "C",
      "cell": "X5"
     },
     {
      "label": "D",
      "cell": "X6"
     },
     {
      "label": "E",
      "cell": "X7"
     },
     {
      "label": "F",
      "cell": "X8"
     },
     {
      "label": "G",
      "cell": "X9"
     },
     {
      "label": "H",
      "cell": "X10"
     },
     {
      "label": "I",
      "cell": "X11"
     },
     {
      "label": "J",
      "cell": "X12"
     },
     {
      "label": "K",
      "cell": "X13"
     },
     {
      "label": "L",
      "cell": "X14"
     },
     {
      "label": "M",
      "cell": "X15"
     },
     {
      "label": "N",
      "cell": "X16"
     },
     {
      "label": "O",
      "cell": "X17"
     },
     {
      "label": "SOSYAL",
      "cell": "X20"
     },
     {
      "label": "ŞEFLİK",
      "cell": "S21"
     },
     {
      "label": "BAŞTEKNİSYEN",
      "cell": "S22"
     },
     {
      "label": "C KATEGORİ",
      "cell": "S23"
     },
     {
      "label": "TEKNİK ÖĞRETMEN/ KALİTE",
      "cell": "S24"
     },
     {
      "label": "BOARDMAN",
      "cell": "S25"
     },
     {
      "label": "MCC",
      "cell": "S26"
     },
     {
      "label": "ENGINE RUN-UP",
      "cell": "S27"
     },
     {
      "label": "UCUŞ/ GÖREV",
      "cell": "S29"
     },
     {
      "label": "2'Li VARDİYA",
      "cell": "S32"
     },
     {
      "label": "3'LÜ VARDİYA",
      "cell": "S33"
     },
     {
      "label": "2'Li VARDİYA (PAZARLI)",
      "cell": "S34"
     },
     {
      "label": "3'LÜ VARDİYA (PAZARLI)",
      "cell": "S35"
     }
    ],
    "unit": "₺"
   },
   {
    "title": "10.3 · Kıdem tablosu (zamsız)",
    "sheet": "10.3",
    "rows": [
     {
      "label": "Kıdem 10",
      "cell": "Z1"
     },
     {
      "label": "Kıdem 11",
      "cell": "Z2"
     },
     {
      "label": "Kıdem 12",
      "cell": "Z3"
     },
     {
      "label": "Kıdem 13",
      "cell": "Z4"
     },
     {
      "label": "Kıdem 14",
      "cell": "Z5"
     },
     {
      "label": "Kıdem 15",
      "cell": "Z6"
     },
     {
      "label": "Kıdem 16",
      "cell": "Z7"
     },
     {
      "label": "Kıdem 17",
      "cell": "Z8"
     },
     {
      "label": "Kıdem 18",
      "cell": "Z9"
     },
     {
      "label": "Kıdem 19",
      "cell": "Z10"
     },
     {
      "label": "Kıdem 20",
      "cell": "Z11"
     },
     {
      "label": "Kıdem 21",
      "cell": "Z12"
     },
     {
      "label": "Kıdem 22",
      "cell": "Z13"
     },
     {
      "label": "Kıdem 23",
      "cell": "Z14"
     },
     {
      "label": "Kıdem 24",
      "cell": "Z15"
     },
     {
      "label": "Kıdem 25",
      "cell": "Z16"
     },
     {
      "label": "Kıdem 26",
      "cell": "Z17"
     },
     {
      "label": "Kıdem 27",
      "cell": "Z18"
     },
     {
      "label": "Kıdem 28",
      "cell": "Z19"
     },
     {
      "label": "Kıdem 29",
      "cell": "Z20"
     },
     {
      "label": "Kıdem 30",
      "cell": "Z21"
     },
     {
      "label": "Kıdem 31",
      "cell": "Z22"
     },
     {
      "label": "Kıdem 32",
      "cell": "Z23"
     },
     {
      "label": "Kıdem 33",
      "cell": "Z24"
     },
     {
      "label": "Kıdem 34",
      "cell": "Z25"
     },
     {
      "label": "Kıdem 35",
      "cell": "Z26"
     }
    ],
    "unit": "₺"
   }
  ]
 }
};
