// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const totalQuestionsElement = document.getElementById('total-questions');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Solunum Dolaşım 4. Döngü 22-23)
// NOT: PDF'te cevap anahtarı olmadığı için varsayılan olarak A şıkkı doğru kabul edilmiştir.
// Lütfen cevap anahtarını kontrol ederek 'correctAnswer' alanlarını güncelleyiniz.

const questions = [
  {
    "qNumber": "1",
    "question": "Vomik tarzda balgam çıkarma hangi hastalıkta görülebilir?",
    "options": [
      "Akciğer absesi",
      "KOAH",
      "Astım",
      "Pulmoner emboli",
      "Pnomotoraks"
    ],
    "correctAnswer": "Akciğer absesi"
  },
  {
    "qNumber": "2",
    "question": "Size gelmeden 32 gün önce gripal enfeksiyon geçiren hastanın son 15 gündür öksürük şikayeti şiddetlenmiş. FM'de farinksini hiperemik ve postanazal akıntısını (+) saptadıktan sonra tedavisini nasıl planlarsınız?",
    "options": [
      "Birinci kuşak antihistaminikler ve nazal dekonjestan",
      "Birinci kuşak antihistaminikler ve salbutamol",
      "Birinci kuşak antihistaminikler ve tiotroprium",
      "Birinci kuşak antihistaminikler ve sistemik steroid",
      "Birinci kuşak antihistaminikler ve amoksisilin"
    ],
    "correctAnswer": "Birinci kuşak antihistaminikler ve nazal dekonjestan"
  },
  {
    "qNumber": "3",
    "question": "Nefes darlığı ile başvuran 20 yaşındaki erkek hastada sağ hemitoraksda oskültasyonda solunum sesleri azalmış alındı. Perküsyonda hipersonorite saptanan bu olguda vibrasyon torasik de azalmış saptandı. Bu olguda en olası tanı hangisidir?",
    "options": [
      "Pnömotoraks",
      "Plevral efüzyon",
      "Pnömoni",
      "Lober atelektazi",
      "Akciğerde kitle"
    ],
    "correctAnswer": "Pnömotoraks"
  },
  {
    "qNumber": "4",
    "question": "Mesleki akciğer hastalıkları içerisinde akciğerde özellikle alt zonlara lokalize pnömokonyoz, akciğer kanseri, plevral kalınlaşma ve plevral sıvı gibi patolojilere yol açan inorganik toz hangisidir?",
    "options": [
      "Asbest",
      "Silisyum",
      "Kömür",
      "Demir",
      "Berilyum"
    ],
    "correctAnswer": "Asbest"
  },
  {
    "qNumber": "5",
    "question": "Herhangi bir kronik hastalığı olmayan ve tipik pnömoni semptomları ile başvuran 48 yaşındaki erkek hastada saptanan lober pnömoni için en uygun tedavi hangi seçenekte verilmiştir?",
    "options": [
      "Amoksisilin",
      "Levofloksasin",
      "Klaritromisin",
      "Klindamisin",
      "Vankomisin"
    ],
    "correctAnswer": "Amoksisilin"
  },
  {
    "qNumber": "6",
    "question": "48 yaşında, herhangi bir kronik hastalığı olmayan erkek hasta bir gün önce başlayan ateş, öksürük ve plöritik göğüs ağrısı nedeniyle polikliniğe başvurdu. Sağ bazal ralleri duyulan hastanın akciğer grafisinde sağ alt zonda lober konsolidasyon izlendi. Pnömoni tanısı konulan bu olguda en muhtemel patojen hangisidir?",
    "options": [
      "Streptococcus pneumoniae",
      "Staphylococcus aureus",
      "Haemophilus influenzae",
      "Mycoplasma pneumoniae",
      "Escherichia coli"
    ],
    "correctAnswer": "Streptococcus pneumoniae"
  },
  {
    "qNumber": "7",
    "question": "Aşağıda verilenlerden hangisi T4 tümörü en iyi tanımlar?",
    "options": [
      "Myokardı invaze eden tümör",
      "Plevral efüzyona neden olan tümör",
      "Sol ana bronşu tutan tümör",
      "Visseral plevrayı invaze eden tümör",
      "Supraklavikuler lenf noduna ulaşan tümör"
    ],
    "correctAnswer": "Myokardı invaze eden tümör"
  },
  {
    "qNumber": "8",
    "question": "Akciğer kanserinde mediastinal lenf nodu metastazlarını saptamada kullanılan en uygun görüntüleme yöntemi hangisidir?",
    "options": [
      "PET-CT",
      "Akciğer radyografisi",
      "Akciğer tomografisi",
      "Mediastinal MR",
      "Torasik ultrasonografi"
    ],
    "correctAnswer": "PET-CT"
  },
  {
    "qNumber": "9",
    "question": "Aşağıda verilen akciğer kanseri tiplerinden hangisi periferik yerleşmeye eğilimlidir?",
    "options": [
      "Adenokarsinom",
      "Karsinoid tümör",
      "Epidermoid karsinom",
      "Adenoid kistik karsinom",
      "Küçük hücreli akciğer karsinomu"
    ],
    "correctAnswer": "Adenokarsinom"
  },
  {
    "qNumber": "10",
    "question": "Pulmoner tromboembolizim kuşkusunda en sık kullanılan klinik skorlama sistemi hangisidir?",
    "options": [
      "Wells skoru",
      "SPESI skoru",
      "PIOPED kriterleri",
      "Genova skoru",
      "Light kriterleri"
    ],
    "correctAnswer": "Wells skoru"
  },
  {
    "qNumber": "11",
    "question": "Ani gelişen nefes darlığı ve baygınlık şikayeti ile acil servise başvuran hastada arteriyel tansiyon 70/30 olarak ölçüldü ve alınan pulmoner CT anjiyo ile pulmoner tromboemboli tanısı kanıtlandı. Bu olguda en uygun tedavi seçeneği hangisidir?",
    "options": [
      "Trombolitik tedavi",
      "Intravenöz heparin",
      "Warfarin",
      "Yeni oral antikoagülan",
      "Vena cava inferiyor filtresi"
    ],
    "correctAnswer": "Trombolitik tedavi"
  },
  {
    "qNumber": "12",
    "question": "Özefagus endoskopisi sonrası şiddetli göğüs ağrısı ile başvuran hastada plevral efüzyon saptandı. Aşağıda verilen plevral sıvı incelemelerinden hangisi bu hastada özefagus perforasyonuna işaret eder?",
    "options": [
      "Yüksek amilaz düzeyi",
      "Düşük glukoz düzeyi",
      "Sıvıda belirgin eozinofili",
      "Yüksek trigliserit düzeyi",
      "Düşük kolesterol seviyesi"
    ],
    "correctAnswer": "Yüksek amilaz düzeyi"
  },
  {
    "qNumber": "13",
    "question": "Aşağıda verilen plevral sıvı özelliklerden hangisi ampiyem ile uyumsuzdur?",
    "options": [
      "Sıvı protein<1 g/dL",
      "LDH>1000 U/L",
      "Glukoz<60 gr/dL",
      "Nötrofil>1000/mL",
      "pH<7.2"
    ],
    "correctAnswer": "Sıvı protein<1 g/dL"
  },
  {
    "qNumber": "14",
    "question": "Nefes darlığı ile başvuran 18 yaşındaki erkek hastanın akciğer radyografisi ekte verilmiştir. Bu olguda en olası tanı hangisidir?",
    "options": [
      "Pnömotoraks",
      "Akciğer ödemi",
      "Plevral efüzyon",
      "Pnömoni",
      "Akciğer tümörü"
    ],
    "correctAnswer": "Pnömotoraks"
  },
  {
    "qNumber": "15",
    "question": "Kalp arkasında yerleşen muhtemel lezyonları görüntülemek için hangi radyografi istenmelidir?",
    "options": [
      "Lateral akciğer grafisi",
      "Apikolordotik akciğer grafisi",
      "PA akciğer grafisi",
      "AP akciğer grafisi",
      "Lateral dekübit akciğer grafisi"
    ],
    "correctAnswer": "Lateral akciğer grafisi"
  },
  {
    "qNumber": "16",
    "question": "Aşağıdakilerden hangisi ARDS Berlin kriterlerinden değildir?",
    "options": [
      "PaO2/FiO2 oranı >300 mmHg olmalıdır",
      "Pulmoner ödeme bilateral opasiteler eşlik etmeli (başka bir nedene bağlı olmaksızın)",
      "Solunumsal şikayetler en az 1 hf olmalı veya bir önceki haftaya göre kötüleşmeli",
      "Zeminde Kalp yetmezliği olmamalı (EKO ile dışlanmalı)",
      "PaO2/FIO2 oranı < 300 mmHg olmalıdır"
    ],
    "correctAnswer": "PaO2/FiO2 oranı >300 mmHg olmalıdır"
  },
  {
    "qNumber": "17",
    "question": "Polikliniğinize sigarayı bırakmak istediğini söyleyen 64 yaşında kadın hasta başvuruyor. Daha önce bırakma girişimi olmamış. Son 4 yıldır günde 25 adet sigara içiyormuş. İlk sigarasını sabah uyandıktan 15 dakika sonra içiyormuş. Son 1 yıldır HT (Beta blokör kullanıyor) ve Sedef tanısı (20 yıldır) varmış. Tetkiklerinde patoloji saptamadığınız bu hastanın davranış tedavisine ek olarak hangi tedaviyi önerirdiniz?",
    "options": [
      "Nikotin sakızı 4 mg",
      "Nikotin bandı 20TTS",
      "Nikotin Bandı 30TTS",
      "Nikotin bandı 10TTS",
      "Nikotin sakızı 2mg"
    ],
    "correctAnswer": "Nikotin sakızı 4 mg"
  },
  {
    "qNumber": "18",
    "question": "Aşağıdakilerden hangisi rüptüre Kist Hidatik görüntü bulgusudur?",
    "options": [
      "Çift kubbe",
      "Hampton",
      "Satellit",
      "Galaxy",
      "Yumurta kabuğu"
    ],
    "correctAnswer": "Çift kubbe"
  },
  {
    "qNumber": "19",
    "question": "Ampiyem tanı kriterlerinden hangisi doğrudur?",
    "options": [
      "Plevral sıvı pH<7.2",
      "Plevral sıvı LDH 150IU",
      "Plevral sıvı Htc>%68",
      "Plevral kolesterol >20mg/dl",
      "Plevral glukoz>150mg/dl"
    ],
    "correctAnswer": "Plevral sıvı pH<7.2"
  },
  {
    "qNumber": "20",
    "question": "Tütün bağımlılığı sendromunun tedavisinde kullanılan Bupropion için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Başlangıç dozu 3 gün tok karnına tek doz 150mg tablettir",
      "Başlangıç dozu 3 gün tok karnına tek doz 250mg tablettir",
      "Başlangıç dozu 3 gün tok karnına tek doz 350mg tablettir",
      "Başlangıç dozu 3 gün tok karnına tek doz 600mg tablettir",
      "Başlangıç dozu 3 gün tok karnına çift doz 150mg tablettir"
    ],
    "correctAnswer": "Başlangıç dozu 3 gün tok karnına tek doz 150mg tablettir"
  },
  {
    "qNumber": "21",
    "question": "Polikliniğinize sigarayı bırakmak istediğini söyleyen 64 yaşında erkek hasta başvuruyor. Daha önce 3 kez bırakma girişimi olmuş ve sadece 1 gün bırakabilmiş. Hastanın son 1 yıldır günde 10 adet olan sigara miktarı son 6 aydır 32 adete çıkmış ve son 1 yıldır ilk sigarasını sabah uyandıktan sonraki ilk 10 dakika içinde içiyormuş. Hastayı psikiyatri de görmüş ve majör depresyon tanısı almış, antidepresan tedavi başlanmış. Hasta ısrarla sigarayı bırakmak istiyor. Bu hastanın tedavisini nasıl planlarsınız?",
    "options": [
      "Antidepresan tedavisi sonrası değerlendiririm",
      "Sadece davranış değişikliği öneririm",
      "Davranış Tedavisi+Nikotin pastili 2mg/2 satte bir",
      "Davranış Tedavisi+Nikotin sakızı 2mg/1 satte bir",
      "Davranış Tedavisi+Bupropion"
    ],
    "correctAnswer": "Antidepresan tedavisi sonrası değerlendiririm"
  },
  {
    "qNumber": "22",
    "question": "Aşağıdakilerden hangisi nikotin molekülü için doğrudur?",
    "options": [
      "Kotininin yarılanma ömrü 14-20 saattir",
      "Yarı ömrü 4 saattir",
      "Başlıca metabolize olduğu yer böbrektir",
      "Düzenli içenlerde plazma nikotin düzeyi 40-80 ng/ml",
      "Fatal doz 80 mgdır"
    ],
    "correctAnswer": "Kotininin yarılanma ömrü 14-20 saattir"
  },
  {
    "qNumber": "23",
    "question": "Aşağıdakilerden hangisi santral etkili antitüssiftir?",
    "options": [
      "Kodein",
      "Pentoksiverin",
      "Oksalamin",
      "Butamirat",
      "Levodropropizin"
    ],
    "correctAnswer": "Kodein"
  },
  {
    "qNumber": "24",
    "question": "Variköz bronşektazi için hangisi doğrudur?",
    "options": [
      "Variköz venlere benzerler",
      "Şekilleri düzenlidir",
      "Havayolları normaldir",
      "Boru tipinde görünürler",
      "Bronşlar normaldir"
    ],
    "correctAnswer": "Variköz venlere benzerler"
  },
  {
    "qNumber": "25",
    "question": "Plöretik ağrı için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Analjezik cevabı vardır",
      "Göğüs ön bölgede hissedilir",
      "Visseral plevra ağrılıdır",
      "Ağrı dermatomal düzen göstermez",
      "Yan ağrı tipik değildir"
    ],
    "correctAnswer": "Analjezik cevabı vardır"
  },
  {
    "qNumber": "26",
    "question": "Influenza için yanlışı işaretleyiniz?",
    "options": [
      "Çocuklarda bebeklerde pek hastalık yapmaz, yapsa da hafif seyreder",
      "Ülkemizde her yıl güz ve kış mevsimlerinde salgın yapar",
      "Son 10 gün içinde başlayan ateş ve öksürük en sık rastlanan klinik tablodur",
      "Bazen pnomoniye dönüşebilir",
      "Kronik kardiyopulmoner hastalıklarda alevlenmeye yol açabilir"
    ],
    "correctAnswer": "Çocuklarda bebeklerde pek hastalık yapmaz, yapsa da hafif seyreder"
  },
  {
    "qNumber": "27",
    "question": "Aşağıdakilerden hangisi yıllık grip aşısı yapılması tıbben önerilen kişilerden biri değildir?",
    "options": [
      "Gebe olmayan doğurganlık çağındaki kadınlar",
      "65 yaş üzeri kişiler",
      "Kronik akciğer kalp hastalığı olanlar",
      "Sağlık personeli",
      "Diyabetes mellitus ve kronik böbrek hastalığı olanlar"
    ],
    "correctAnswer": "Gebe olmayan doğurganlık çağındaki kadınlar"
  },
  {
    "qNumber": "28",
    "question": "Covid 19 hastalığının tedavisinde etkinliği kanıtlanan en iyi ilaç aşağıdakilerden hangisidir?",
    "options": [
      "Kortikosteroid",
      "Favipiravir",
      "Hidrosiklorakin",
      "Remdesivir",
      "Azitromisin"
    ],
    "correctAnswer": "Kortikosteroid"
  },
  {
    "qNumber": "29",
    "question": "Hangi bulgu bakteriyel pnömonilerden çok viral pnömoniler lehinedir?",
    "options": [
      "Prokalsitonin <0,1 mcg/L",
      "CRP>60 mg/L",
      "Röntgende lober pnomoni",
      "Ani gürültülü başlangıç",
      "Alt solunum yollarıyla sınırlı klinik görünüm"
    ],
    "correctAnswer": "Prokalsitonin <0,1 mcg/L"
  },
  {
    "qNumber": "30",
    "question": "Aşağıdakilerden hangisi tıbben grip aşısının yapılması önerilen riskli kişiler arasındadır?",
    "options": [
      "Riskli kişilere hizmet veren riski olmayan bireyler",
      "Geçen yıl grip geçirmiş olanlar",
      "Geçen yıl grip geçirmemiş olanlar",
      "Geçen yıl grip aşısı yaptırmamış olanlar",
      "Geçen yıl grip aşısı yaptıranlar"
    ],
    "correctAnswer": "Riskli kişilere hizmet veren riski olmayan bireyler"
  },
  {
    "qNumber": "31",
    "question": "Polikliniğinize sigarayı bırakmak istediğini söyleyen 54 yaşında kadın hasta başvuruyor. Daha önce bırakma girişimi olmamış. Son 5 yıldır günde 10 adet sigara içiyormuş. İlk sigarasını sabah uyandıktan 15 dakika sonra içiyormuş. Son 1 yıldır HT (Beta blokör kullanıyor) ve Pemfigus tanısı (20 yıldır) varmış. Tetkiklerinde patoloji saptamadığınız bu hastanın davranış tedavisine ek olarak hangi tedaviyi önerirdiniz?",
    "options": [
      "Nikotin sakızı 4 mg",
      "Nikotin bandı 20TTS",
      "Bupropion",
      "Nikotin bandı 10TTS",
      "Nikotin sakızı 2mg"
    ],
    "correctAnswer": "Nikotin sakızı 4 mg"
  },
  {
    "qNumber": "32",
    "question": "Influenza olgularının hangisinde antiviral tedavi şart değildir?",
    "options": [
      "ILI tablosunda genç ve riski olmayan hastalar",
      "SARI tablosunda genç ve riski olmayan hastalar",
      "ILI tablosunda 65 yaş üstü hastalar",
      "SARI tablosunda 65 yaş üstü hastalar",
      "Yoğun bakımda tedavi gereken olgular"
    ],
    "correctAnswer": "ILI tablosunda genç ve riski olmayan hastalar"
  },
  {
    "qNumber": "33",
    "question": "\"COVID-19 ile uyumlu bir enfeksiyon sırasında veya sonrasında gelişen belirti ve semptomlar 12 haftadan fazla sürer ve alternatif bir tanı ile açıklanmaz\" Bu tanım aşağıdakilerden hangisini ifade eder?",
    "options": [
      "Post COVID-19",
      "Ongoing COVID-19",
      "Long COVID-19",
      "Late COVID-19",
      "Prolonged COVID-19"
    ],
    "correctAnswer": "Post COVID-19"
  },
  {
    "qNumber": "34",
    "question": "Covid 19 ile ilgili hangisi yanlıştır?",
    "options": [
      "Oseltamivir ile tedavi edilir",
      "RT-PCR testi ile tanı konur",
      "Pnömoniyle seyredebilir",
      "ARDS'ye ilerleyebilir",
      "Kortikosteroidler tedavide yararlı olur"
    ],
    "correctAnswer": "Oseltamivir ile tedavi edilir"
  },
  {
    "qNumber": "35",
    "question": "Tüberküloz tanısı konmuş yeni olgunun tedavisinde hangisi yanlıştır?",
    "options": [
      "Tedavinin 2'nci ayı sonunda ARB pozitif çıkarsa tedavi başarısızlığı kabul edilip özel merkezlere hasta sevk edilir.",
      "Tedavi sırasında aylık olarak hasta kontrollere çağrılır",
      "İlk 2 ay 4'lü; sonrasında 4 ay 2'li ilaçla toplam 6 ay tedavi uygulanır",
      "Tedaviye 4 ilaçla başlanır",
      "İlaçlar sabah aç karnına hepsi birlikte alınır"
    ],
    "correctAnswer": "Tedavinin 2'nci ayı sonunda ARB pozitif çıkarsa tedavi başarısızlığı kabul edilip özel merkezlere hasta sevk edilir."
  },
  {
    "qNumber": "36",
    "question": "Akciğer tüberkülozu tanısı için yeterli olmayan yöntem aşağıdakilerden hangisidir?",
    "options": [
      "Semptom ve radyografisi tüberkülozla uyumlu bir hastada radyolojik olarak akciğer üst lop apikoposterior veya alt lop süperior segmentlerinde kaviter lezyonların varlığının görülmesi",
      "Semptom ve radyografisi tüberkülozla uyumlu bir hastada balgam yaymada ARB pozitifliği",
      "Semptom ve radyografisi tüberkülozla uyumlu bir hastada balgam kültüründe tüberküloz basilinin üretilmesi",
      "Semptom ve radyografisi tüberkülozla uyumlu bir hastada alınan biyopside tipik kazeifikasyon nekrozu gösteren granülomların varlığının gösterilmesi",
      "Semptom ve radyografisi tüberkülozla uyumlu bir hastadan alınan örneklerde PCR veya GeneXpert gibi moleküler yöntemlerle tüberküloz basilinin tipik DNA/RNA diziliminin varlığının gösterilmesi"
    ],
    "correctAnswer": "Semptom ve radyografisi tüberkülozla uyumlu bir hastada radyolojik olarak akciğer üst lop apikoposterior veya alt lop süperior segmentlerinde kaviter lezyonların varlığının görülmesi"
  },
  {
    "qNumber": "37",
    "question": "Aşağıdakilerden hangisi spirometri kontrendikasyonlarından biri değildir?",
    "options": [
      "Trakeal darlık",
      "Son 1 ay içerisinde geçirilmiş miyokard enfarktüsü",
      "Yakın tarihli geçirilmiş göz operasyonu",
      "Pnömotoraks",
      "Serebral anevrizma varlığı"
    ],
    "correctAnswer": "Trakeal darlık"
  },
  {
    "qNumber": "38",
    "question": "Aşağıdakilerden hangisi Arter Kan Gazları için yanlıştır?",
    "options": [
      "Hipoventilasyon durumunda PaCO2 değeri 35 mmHg'nın altında saptanır",
      "Oksijenlenme PaO2 ve SaO2 ile değerlendirilir",
      "pH değeri asit-baz bozukluğunun tipi hakkında bilgi vermez",
      "Respiratuvar asidozda kompanzasyon için HCO3 değerinde artma olur",
      "Radial arter AKG almak için en sık kullanılan arterlerden biridir"
    ],
    "correctAnswer": "Hipoventilasyon durumunda PaCO2 değeri 35 mmHg'nın altında saptanır"
  },
  {
    "qNumber": "39",
    "question": "Aşağıdaki bilgilerden hangisi yanlıştır?",
    "options": [
      "Üst solunum yolu kaynaklı hemoptiziler genellikle iatrojeniktir",
      "Hemoptizi en çok bronşial arterlerden kaynaklanır",
      "Hemoptizide kanın pH'sı alkalidir",
      "Masif hemoptizilerde tanı ve tedavi amaçlı rijit bronkoskopinin kullanılması daha uygundur",
      "Tüberküloz en sık görülen hemoptizi nedenlerinden biridir"
    ],
    "correctAnswer": "Üst solunum yolu kaynaklı hemoptiziler genellikle iatrojeniktir"
  },
  {
    "qNumber": "40",
    "question": "Aşağıda verilen asit-baz bozukluğu sebep sonuç İlişkilerinden hangisi yanlıştır?",
    "options": [
      "Pulmoner Emboli-Solunumsal Asidoz",
      "Anksiyete-Solunumsal Alkaloz",
      "Metanol intoksikasyonu-Metabolik asidoz",
      "Solunum depresyonu-Solunumsal asidoz",
      "Diüretik kullanımı-Metabolik alkaloz"
    ],
    "correctAnswer": "Pulmoner Emboli-Solunumsal Asidoz"
  },
  {
    "qNumber": "41",
    "question": "Aşağıdaki PA AC grafisi bulgularından hangisi KOAH'a özgü değildir?",
    "options": [
      "Alt zonlarda retiküler gölgelenme artışı",
      "Diyafragmalarda düzleşme",
      "Damla kalp bulgusu",
      "Retrosternal havalı alanda genişleme (Lateral grafi bulgusu)",
      "Interkostal aralıklarda genişleme"
    ],
    "correctAnswer": "Alt zonlarda retiküler gölgelenme artışı"
  },
  {
    "qNumber": "42",
    "question": "Aşağıdakilerden hangisi restriktif solunum kusurunda görülebilecek anormalliklerden biri değildir?",
    "options": [
      "Rezidüel volüm artar",
      "FVC azalır",
      "Total akciğer kapasitesi azalır",
      "Akım volüm eğrisinin eğimi artar",
      "FEV1/FVC normaldir"
    ],
    "correctAnswer": "Rezidüel volüm artar"
  },
  {
    "qNumber": "43",
    "question": "Astım ve solunum fonksiyon testleri (SFT) ilişkilerinden hangisi yanlıştır?",
    "options": [
      "FVC değerinin %50'nin altında olması ağır astım ile uyumludur",
      "Karbonmonoksit Difüzyon Testi (DLCO) artmış ya da normaldir",
      "Spirometrinin normal olması astım tanısını ekarte ettirmez",
      "Astımda reversibilite testi negatif olabilir",
      "Bronş provokasyon testinin pozitif olması astım için kesin tanı koydurucu değildir"
    ],
    "correctAnswer": "FVC değerinin %50'nin altında olması ağır astım ile uyumludur"
  },
  {
    "qNumber": "44",
    "question": "Aşağıdaki durumlardan hangisi palpasyon ile saptanamaz?",
    "options": [
      "Plevral efüzyon",
      "Servikal lenfadenopati",
      "Trakeal deviasyon",
      "Tek taraflı solunumda azalma",
      "Cilt altı amfizem"
    ],
    "correctAnswer": "Plevral efüzyon"
  },
  {
    "qNumber": "45",
    "question": "Aşağıdakilerden hangisi Alfa 1 Antitripsin eksikliği düşündüren durumlardan biri değildir?",
    "options": [
      "Hastanın sık atak geçirmesi",
      "Erken yaşta gelişen KOAH",
      "Amfizemin alt loblarda yerleşmiş olması",
      "Sigara içme öyküsünün olmaması",
      "Ailede alfa 1 antitripsin öyküsünün olması"
    ],
    "correctAnswer": "Hastanın sık atak geçirmesi"
  },
  {
    "qNumber": "46",
    "question": "Aşağıdaki durumlardan hangisinde vibrasyon torasik artmış olarak saptanır?",
    "options": [
      "Pnömoni",
      "Pnömotoraks",
      "Plevral efüzyon",
      "Ampiyem",
      "Yaygın plevral kalınlaşma"
    ],
    "correctAnswer": "Pnömoni"
  },
  {
    "qNumber": "47",
    "question": "Aşağıdakilerden hangisi astım semptomlarında kötüleşmeye sebep olan ilaç grupları arasında sayılmaz?",
    "options": [
      "Makrolid grubu antibiyotikler",
      "ACE inhibitörleri",
      "Kolinerjik ilaçlar",
      "Nonsteroid anti-inflamatuar ilaçlar",
      "Beta blokörler"
    ],
    "correctAnswer": "Makrolid grubu antibiyotikler"
  },
  {
    "qNumber": "48",
    "question": "Aşağıda verilen ağır astım atağı ile ilgili bilgilerden hangisi yanlıştır?",
    "options": [
      "Uykuya meyil artmıştır",
      "Solunum sayısı artmıştır",
      "PEF değeri >%50'dir",
      "SaO2 %90'ın üzerindedir",
      "Oskültasyonda wheezing duyulabilir"
    ],
    "correctAnswer": "PEF değeri >%50'dir"
  },
  {
    "qNumber": "49",
    "question": "Aşağıdakilerden hangisi yüksek akımlı oksijen verme sistemidir?",
    "options": [
      "Yüksek akışlı nazal kanül",
      "Nazal Kanül",
      "Rezervuarlı maske",
      "Oronazal maske",
      "Orofarengeal kateter"
    ],
    "correctAnswer": "Yüksek akışlı nazal kanül"
  },
  {
    "qNumber": "50",
    "question": "Aşağıdakilerden hangisi noninvaziv mekanik ventilasyonun güçlü kanıt düzeyi ile önerildiği endikasyonlarından değildir?",
    "options": [
      "Astım",
      "KOAH alevlenme",
      "Akut kardiyojenik pulmoner ödem",
      "Immunosupresif hastalar",
      "KOAH'lı hastaları mekanik ventilatörden ayırma dönemleri"
    ],
    "correctAnswer": "Astım"
  },
  {
    "qNumber": "51",
    "question": "Karbonmonoksit intoksikasyonunda hiperbarik oksijen endikasyonlarından değildir?",
    "options": [
      "COHb seviyesi %20 üzerindeki her hasta",
      "COHb düzeyi % 15 olan gebeler",
      "Fokal nörolojik defisit olması",
      "Geçici bilinç kaybı, koma veya nöbet",
      "Iskemik EKG değişiklikleri"
    ],
    "correctAnswer": "COHb seviyesi %20 üzerindeki her hasta"
  },
  {
    "qNumber": "52",
    "question": "Tip-3 solunum yetmezliğinde hangi anatomik komponent etkilenmektedir?",
    "options": [
      "Bölgesel alveoler kollaps olmaktadır",
      "Solunum kasları tutulur",
      "Pulmoner vasküler yetersizlik olur",
      "Hava yolu disfonksiyonu olur",
      "Tüm dokular etkilenir"
    ],
    "correctAnswer": "Bölgesel alveoler kollaps olmaktadır"
  },
  {
    "qNumber": "53",
    "question": "Aşağıdakilerden hangisi aspirasyon pnömonitisi prognostik faktörlerinden değildir?",
    "options": [
      "Genç yaş grubu olması",
      "Büyük partiküllü ve pH>5 sıvı",
      "ARDS gelişmesi",
      "Enfeksiyon eklenmesi",
      "Aspirasyon sonrası şok"
    ],
    "correctAnswer": "Genç yaş grubu olması"
  },
  {
    "qNumber": "54",
    "question": "Eforla olan nefes darlığı, göğüs ağrısı ve senkop şikayeti ile polikliniğe başvuran bir hastanın yapılan fizik muayenesinde anlamlı bulgu olarak sternum sağında, 2. interkostal aralıkta, 4/6 şiddetinde, boyuna doğru yayılan sistolik üfürüm saptanıyor. Bu hasta için en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "İleri Aort darlığı",
      "İleri Mitral Yetersizlik",
      "İleri Pulmoner Darlık",
      "Ventriküler Septal Defekt",
      "İleri mitral Darlık"
    ],
    "correctAnswer": "İleri Aort darlığı"
  },
  {
    "qNumber": "55",
    "question": "Aşağıdaki tanı yöntemlerinden hangisinin ani ölüm riskini değerlendirmede yeri yoktur?",
    "options": [
      "Transözefageal Ekokardiyografi",
      "EKG",
      "Ekokardiyografi",
      "Koroner anjiografi",
      "Ritm holter monitorizasyonu"
    ],
    "correctAnswer": "Transözefageal Ekokardiyografi"
  },
  {
    "qNumber": "56",
    "question": "Preload ve afterload kavramları ile ilgili olarak hangisi yanlıştır?",
    "options": [
      "İleri aort darlığında preload artar",
      "Arteryel hipertansiyon afterload artışının en önemli nedenidir.",
      "İleri mitral yetersizlik preload artışına neden olur.",
      "Preloadun ve afterloadun yüksek olması kalp yetersizliğini kötüleştirir.",
      "Arterial vazodilatasyon afterloadu, venöz vazodilatasyon preloadu azaltır."
    ],
    "correctAnswer": "İleri aort darlığında preload artar"
  },
  {
    "qNumber": "57",
    "question": "Aşağıdakilerden hangisinin tekrarlayan perikardit tedavisinde yeri yoktur?",
    "options": [
      "Vankomisin + Gentamisin",
      "Kolşisin",
      "Ibuprofen",
      "Kortikosteroid",
      "Perikardiyektomi"
    ],
    "correctAnswer": "Vankomisin + Gentamisin"
  },
  {
    "qNumber": "58",
    "question": "Aşağıdakilerden hangisi mitral darlığı için yanlıştır?",
    "options": [
      "Sol ventrikül dilatasyonuna neden olur.",
      "En sık sebebi romatizmal tutulumdur.",
      "Gebelik, ateş ve hızlı ventriküler yanıtlı atrial fibrilasyon mitral darlığı semptomlarını artırır.",
      "Dilate sol atriyumun laringeal sinire basısı sonucu ses kısıklığına neden olabilir.",
      "Atrial fibrilasyona neden olarak tromboembolik olaylara neden olabilir."
    ],
    "correctAnswer": "Sol ventrikül dilatasyonuna neden olur."
  },
  {
    "qNumber": "59",
    "question": "Aşağıdakilerden hangisi aort darlığı için yanlıştır ?",
    "options": [
      "Yetmiş yaş altında en sık sebebi triküspit aort kapak zemininde gelişen kalsifik dejenerasyondur.",
      "AV nodda iletimi bozarak bloklara neden olabilir.",
      "Göğüs ağrısı, nefes darlığı ve senkop gibi semptomlara neden olur.",
      "Semptomlar başladıktan sonra prognozu kötüdür.",
      "GIS kanama insidansında artışa neden olur."
    ],
    "correctAnswer": "Yetmiş yaş altında en sık sebebi triküspit aort kapak zemininde gelişen kalsifik dejenerasyondur."
  },
  {
    "qNumber": "60",
    "question": "Kalp yetmezliği ve hipertansiyonu olan bir hastada uygun olmayan antihipertansif ilaç grubu hangisidir?",
    "options": [
      "Kalsiyum kanal blokeri",
      "Diüretik",
      "Beta bloker",
      "Anjiotensin converting enzim inhibitörü",
      "Anjiotensin reseptör blokeri"
    ],
    "correctAnswer": "Kalsiyum kanal blokeri"
  },
  {
    "qNumber": "61",
    "question": "Aşağıdaki hipertansiyon tiplerinden hangisinin antihipertansif ilaçlar ile tedavi edilmesine gerek yoktur?",
    "options": [
      "Beyaz önlük hipertansiyonu",
      "Maskeli hipertansiyon",
      "Dirençli hipertansiyon",
      "Evre 2 hipertansiyon",
      "Yaşam tarzı değişikliklerine rağmen kan basıncı regüle olmayan evre 1 hipertansiyon."
    ],
    "correctAnswer": "Beyaz önlük hipertansiyonu"
  },
  {
    "qNumber": "62",
    "question": "Aşağıdakilerden hangisi mitral yetmezliği için yanlıştır",
    "options": [
      "Erken diastolik üfürüme neden olur.",
      "Sol ventrikülün dilate olması mitral kapağın temas yüzeyini azaltarak mitral yetmezliğine neden olur.",
      "Kronik ileri derece mitral yetmezliği sağ ventrikülde dilatasyona neden olur.",
      "Kronik ileri mitral yetersizliğinde telegrafide kardiyomegali tespit edilir.",
      "Semptomatik ileri mitral yetmezliği olan hastalarda ilk tedavi seçeneği cerrahidir."
    ],
    "correctAnswer": "Erken diastolik üfürüme neden olur."
  },
  {
    "qNumber": "63",
    "question": "Aşağıdakilerden hangisinin hipertrofik kardiyomyopati tedavisinde yeri yoktur?",
    "options": [
      "Propafenone",
      "Disopramid",
      "Beta bloker",
      "Kalsiyum kanal bloker",
      "Cerrahi myektomi"
    ],
    "correctAnswer": "Propafenone"
  },
  {
    "qNumber": "64",
    "question": "Kalp yetmezliği nedeni ile beta bloker kullanan 68 yaşındaki kadın hastanın EKG'si aşağıdaki gibidir.",
    "options": [
      "1. dereceden AV blok",
      "Mobitz tip 2 AV blok",
      "AV tam blok",
      "Sinüs bradikardisi",
      "Atrial flutter"
    ],
    "correctAnswer": "1. dereceden AV blok"
  },
  {
    "qNumber": "65",
    "question": "Kardiyoloji polikliniğine kontrol amaçlı başvuran 28 yaşındaki erkek hastanın EKG'si aşağıdaki gibidir. olası tanınız nedir?",
    "options": [
      "WOLF PARKINSON WHITE SENDROMU",
      "SOL VENTRIKÜL HİPERTROFİSİ",
      "SAĞ DAL BLOĞU",
      "POSTERIOR MI",
      "SOL DAL BLOĞU"
    ],
    "correctAnswer": "WOLF PARKINSON WHITE SENDROMU"
  },
  {
    "qNumber": "66",
    "question": "Acil servise 45 dk. dır devam eden anginal vasıflı göğüs ağrısı ile başvuran hastanın EKG'si aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "Inferior MI+Sağ ventrikül Ml",
      "Inferior MI+Anterior MI",
      "Inferoposterolateral MI",
      "Yaygın anterior MI",
      "Sol dal bloğu"
    ],
    "correctAnswer": "Inferior MI+Sağ ventrikül Ml"
  },
  {
    "qNumber": "67",
    "question": "Hipertansiyon tanısı ile izlenen hasta kardiyoloji polikliniğine başvurduğunda çekilen EKG aşağıdaki gibidir. Olası tanınız nedir?",
    "options": [
      "Sol ventrikül hipertrofisi",
      "Sağ ventrikül hipertrofisi",
      "Sol dal bloğu",
      "Biventriküler hipertrofi",
      "Sağ dal bloğu"
    ],
    "correctAnswer": "Sol ventrikül hipertrofisi"
  },
  {
    "qNumber": "68",
    "question": "Akut ST elevasyonlu miyokard infarktüsü geçiren bir hastanın, taburcu olduktan sonra 4. haftada çekilen EKG'sinde V 1-3' te 3 mm'lik ST elevasyonu izleniyor. Bu hastada en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "Anteroseptal anevrizma",
      "Serebral emboli",
      "Dressler sendromu",
      "Papiller kas rüptürü",
      "Ventriküler septal defekt"
    ],
    "correctAnswer": "Anteroseptal anevrizma"
  },
  {
    "qNumber": "69",
    "question": "45 yaşında erkek hasta yaklaşık 1 saattir süren, sıkıştırıcı tarzda göğüs ağrısı şikayetiyle başvuruyor. Bu hastanın sol ventrikül akut lateral miyokard infarktüsü tanısı alması İçin EKG'de hangi derivasyonlarda ST yükselmesi olmalıdır?",
    "options": [
      "V5, V6",
      "V3, V4",
      "D1, D2",
      "D3, AVF",
      "V1, V2"
    ],
    "correctAnswer": "V5, V6"
  },
  {
    "qNumber": "70",
    "question": "Koroner stent öyküsü ve hipertansiyon tanısı olan bir kadın hastada tedavide hedeflenen LDL-kolesterol değeri kaç olmalıdır?",
    "options": [
      "LDL-K<55 mg/dL",
      "LDL-K<70 mg/dL",
      "LDL-K<100 mg/dL",
      "LDL-K<116 mg/dL",
      "LDL-K<130 mg/dL"
    ],
    "correctAnswer": "LDL-K<55 mg/dL"
  },
  {
    "qNumber": "71",
    "question": "ST elevasyonlu miyokard infarktüsünde gelişebilecek komplikasyonlara uygun fizik muayene bulgularından hangisi yanlıştır?",
    "options": [
      "Mezokardiyak odakta belirgin diyastolik üfürüm- Ventriküler septal defekt",
      "Akciğerlerde krepitan raller - Kalp yetmezliği",
      "Venöz dolgunluk- Kalp yetmezliği",
      "Apikal odakta belirgin pansistolik üfürüm-Mitral yetmezliği",
      "Venöz dolgunluk-Tamponad"
    ],
    "correctAnswer": "Mezokardiyak odakta belirgin diyastolik üfürüm- Ventriküler septal defekt"
  },
  {
    "qNumber": "72",
    "question": "Daha önce kalp hastalığı öyküsü bulunmayan 65 yaşında bir erkek hasta, acil servise 2 saattir devam eden şiddetli göğüs ağrısı ve nefes darlığı ile getiriliyor. Genel durumu orta olan hastanın TA: 110/70 mmhg ve Nb:100/dak. ölçülüyor. Fizik muayenede akciğer bazallerinde raller, apexte 3. kalp sesi duyuluyor. Oksijen saturasyonu % 88 ve çekilen EKG'de D1, AVL ve V1-6 arasında ST elevasyonları izleniyor. Tedavide uygun olmayan yaklaşım hangisidir?",
    "options": [
      "Hızla izotonik sıvı yüklenmesi",
      "Dil altı nitrat verilmesi",
      "IV diüretik verilmesi",
      "Nazal oksijen inhalasyonu",
      "Antiagreganların yüklenmesi"
    ],
    "correctAnswer": "Hızla izotonik sıvı yüklenmesi"
  },
  {
    "qNumber": "73",
    "question": "Aşağıdakilerden hangisi kurtarıcı perkütan koroner girişim endikasyonlarından değildir ?",
    "options": [
      "Ml'ye bağlı akut perikardit",
      "Kardiyojenik şok",
      "Akciğer ödemi",
      "Hemodinamiyi bozan ventriküler taşikardi",
      "Refrakter anjina"
    ],
    "correctAnswer": "Ml'ye bağlı akut perikardit"
  },
  {
    "qNumber": "74",
    "question": "ATP (Antitaşikardik pacing) uygulaması hangi aritmilerde etkili olabilecek bir tedavidir?",
    "options": [
      "VENTRİKÜLER TAŞİKARDİ",
      "ATRIAL ERKEN VURU",
      "ATRIAL FİBRİLASYON",
      "VENTRİKÜLER ERKEN VURU",
      "SİNÜS TAŞİKARDİSİ"
    ],
    "correctAnswer": "VENTRİKÜLER TAŞİKARDİ"
  },
  {
    "qNumber": "75",
    "question": "HANGİ TAŞİKARDİDE P-QRS İLİŞKİSİ EKG 'DE PSEUDO S VEYA PSEUDO R' GÖRÜNTÜSÜ OLUŞTURUR?",
    "options": [
      "AVNRT",
      "ORTODROMİK AVRT",
      "ANTIDROMİK AVRT",
      "VENTRİKÜLER TAŞİKARDİ",
      "VENTRİKÜLER FİBRİLASYON"
    ],
    "correctAnswer": "AVNRT"
  },
  {
    "qNumber": "76",
    "question": "DELİ BALI (TUTAN BAL) YİYEN BİR HASTADA GELİŞEBİLECEK OLASI RITM BOZUKLUĞU HANGİSİDİR?",
    "options": [
      "SINÜS BRADİKARDİSİ",
      "ATRIAL TAŞİKARDİ",
      "VENTRİKÜLER TAŞİKARDİ",
      "ATRIAL ERKEN VURU",
      "VENTRİKÜLER ERKEN VURU"
    ],
    "correctAnswer": "SINÜS BRADİKARDİSİ"
  },
  {
    "qNumber": "77",
    "question": "Aşağıdaki tedavi metodlarından hangisi ventriküler taşiaritmilerin tedavisinde kullanılmaz ?",
    "options": [
      "Digoksin",
      "Defibrilasyon",
      "Kardiyoversiyon",
      "Antitaşikardik pace tedavisi",
      "Sınıf III anti aritmik ilaçlar"
    ],
    "correctAnswer": "Digoksin"
  },
  {
    "qNumber": "78",
    "question": "Bayılma şikayeti ile kardiyoloji polikliniğe başvuran 24 yaşındaki erkek hastanın öyküsünde kısa süreli ve prodromal dönemi olmayan kısa süreli senkop atakları olduğu öğrenilmiştir. Fizik muayenesinde S2 'de çiftleşme dışında bir bulgu saptanmamış, ekokardiyografisi normal bulgular olarak raporlanmıştır. Çekilen EKG 'sinde görülen anomali nedir? Hastaya nasıl bir tedavi yaklaşımı önerirsiniz?",
    "options": [
      "WPW sendromu, elektrofizyolojik çalışma ve aksesuar yol ablasyonu..",
      "Kısa PR sendromu, amiodarone verilmeli yetersiz kalırsa digoksin verilmelidir...",
      "Uzun QT sendromu, kalıcı pacemeker tedavisi ve anti aritmik ilaç....",
      "Kısa PR sendromu, betabloker veya Ca kanal blokeri verilmeli gerekirse elektrofizyolojik çalışma yapılmalıdır...",
      "WPW sendromu, önce sınıf la veya Ic antiaritmiklerle ilaç tedavisi yapılmalı yetersiz kalırsa kalıcı pacemeker takılmalıdır"
    ],
    "correctAnswer": "WPW sendromu, elektrofizyolojik çalışma ve aksesuar yol ablasyonu.."
  },
  {
    "qNumber": "79",
    "question": "45 yaşında bir bayan hasta 3 haftadır olan halsizlik şikayeti ile başvuruyor. İştahsızlığı ve 38 derece ateşi olan hastanın tansiyonu 90/60, nabız 100/dk, apekste sistolik üfürüm mevcut. Akciğerler dinlemekle normal, hemoglobin 10 g/dl, lökosit 15.000, kreatin 0,9 mg/dl, alınan kan kültürleri negatif, idrar tetkikinde patolojik bulgu yok. Hastanın ateşleri devam etmekte ve yatışının 3. gününde hastada disfazi (konuşma bozukluğu) gelişti. Bu hasta ile ilgili hangisi doğrudur?",
    "options": [
      "Mutlaka transözefageal EKO yapılmalıdır.",
      "Kan kültürü negatif olduğu için infektif endokardit dışlanmış olur.",
      "Transtorasik EKO da vejetasyon yoksa infektif endokardit olamaz.",
      "Kültürde üreme olmadan antibiyoterapi başlanmamalıdır.",
      "Vejetasyon büyüklüğünden bağımsız acil cerrahi endikasyonu vardır."
    ],
    "correctAnswer": "Mutlaka transözefageal EKO yapılmalıdır."
  },
  {
    "qNumber": "80",
    "question": "Aşağıdakilerden hangisi kalp yetersizliği semptom ve bulguları ile başvuran bir hastada beklenmez ?",
    "options": [
      "Normal serum BNP düzeyleri",
      "EKO da normal ejeksiyon fraksiyonu",
      "Sol ventrikül diyastolik disfonksiyonu",
      "Koroner anjiografide normal koroner arterler",
      "Normal EKG bulguları"
    ],
    "correctAnswer": "Normal serum BNP düzeyleri"
  },
  {
    "qNumber": "81",
    "question": "Üç ay önce kalp yetersizliği ve atriyal fibrilasyon tanıları ile tedavi başlanmış olan hasta iştahsızlık, bulantı-kusma şikayetleri ile başvuruyor. EKG de yavaş ventrikül cevaplı atriyal fibrilasyon (45/dk), yaygın ST depresyonu ve bigemine ventriküler ekstrasistol mevcut. Olası tanınız nedir?",
    "options": [
      "Digoksin intoksikasyonu",
      "Akut böbrek yetersizliğine bağlı hiperpotasemi",
      "Akut koroner sendrom",
      "Serebral iskemik inme",
      "Kardiyojenik şok"
    ],
    "correctAnswer": "Digoksin intoksikasyonu"
  },
  {
    "qNumber": "82",
    "question": "75 yaşında AC kanseri tanısı olan hasta nefes darlığında artma, hipotansiyon ve senkop şikayetleri ile başvuruyor. Fizik muayende kalp sesleri zayıf, belirgin juguler dolgunluk tespit ediliyor. AC grafisinde kardiyomegali ve EKG'de düşük voltaja eşlik eden elektriki alternans mevcut. Olası tanı, kesin tanı için gerekli tetkik ve tedavi ne olmalıdır?",
    "options": [
      "Kardiyak tamponad-EKO-perikardiyosentez",
      "Konstrüktif perikardit-MRI-perikardiyosentez",
      "Restriktif kardiyomiyopati-CT-endomiyokardiyal biyopsi",
      "Akut perikardit-EKO-nonsteroid antiinflamatuvar tedavi",
      "Konstrüktif perikardit-EKO-perikardiyosentez"
    ],
    "correctAnswer": "Kardiyak tamponad-EKO-perikardiyosentez"
  },
  {
    "qNumber": "83",
    "question": "Aşağıdakilerden hangisi perikardiyal efüzyon/ tamponat ile ilgili doğru bir ifade değildir?",
    "options": [
      "Travma sonrası gelişen perikardiyal sıvı acil serviste erkenden boşaltılmalıdır.",
      "Kronik efüzyonlar erken dönemde semptom ve bulgu vermeyebilir.",
      "Akut efüzyonlarda çok az sıvı artışı bile tamponat kliniği oluşturabilir.",
      "Künt travmalarda en sık etkilenen kapak aort kapaktır.",
      "Açık kalp cerrahisi sonrası hastalarda perikardiyal efüzyon görülebilir."
    ],
    "correctAnswer": "Travma sonrası gelişen perikardiyal sıvı acil serviste erkenden boşaltılmalıdır."
  },
  {
    "qNumber": "84",
    "question": "Koroner Bypass ameliyatlarında Kalp akciğer makinesinden gelen oksijenlenmiş basınçlı kanın vücut dolaşımına veriliken en sık kullanılan yol hangisidir?",
    "options": [
      "Asendan Aort",
      "Sağ atriyum",
      "Sol atriyum",
      "Pulmoner arter",
      "Vena kavalar"
    ],
    "correctAnswer": "Asendan Aort"
  },
  {
    "qNumber": "85",
    "question": "Erken dönemde gebelik planlayan kadınlarda kalp kapak replasmanı yapılacaksa seçilmesi gereken kapak türü hangisidir?",
    "options": [
      "Biyolojik kapak",
      "Mekanik Kapak",
      "Titanyum kapak",
      "Toplu-kafesli kapak",
      "Tilting disk kapak"
    ],
    "correctAnswer": "Biyolojik kapak"
  },
  {
    "qNumber": "86",
    "question": "Tip A Aort diseksiyonlarında en uygun tedavi yöntemi hangisidir?",
    "options": [
      "Acil cerrahi girişim yapılmalıdır",
      "Cerrahi girişim öncesinde mümkünse Perkütan girişim denenmelidir",
      "Semptom yoksa medikal tedavi ile devam edilmelidir",
      "TAVİ yapılmalıdır",
      "Endovasküler girişim yapılmalıdır"
    ],
    "correctAnswer": "Acil cerrahi girişim yapılmalıdır"
  },
  {
    "qNumber": "87",
    "question": "Sol klavikula üzerinde şişlik dışında hiçbir yakınması olmayan 35 yaşındaki bir kadında bu şişliğin valsalva manevrasıyla arttığı, üzerine bastırdığınızda sünger gibi tamamen kaybolduğunu görüyorsunuz, oskültasyonda hiçbir ses duymuyorsunuz. Direkt grafide şişlik olan bölgede 3-4 mm çapında birkaç tane yuvarlak kalsifik yapılar görülüyor. Bu hastada olası tanınız nedir?",
    "options": [
      "Venöz malformasyon",
      "Kapiller hemanjioma",
      "Arteriyo-venöz fistül",
      "Lenfatik malformasyon",
      "Kavernöz hemanjioma"
    ],
    "correctAnswer": "Venöz malformasyon"
  },
  {
    "qNumber": "88",
    "question": "Fotoğrafta ekstremitelerinin görüntüsü verilen 72 yaşında, bilinen multiple miyeloma hastalığı olan erkek hastada 3 gündür sol alt ekstremitesinde ağrı, ödem ve gerginlik var. Palpasyonda ısı artışı mevcut ve distal nabızlar azalmış. baldırda 4, uylukta 8 cm çap farkı var. Fibrinojen: 4.25g/L, D-Dimer: 2780 olarak ölçüldü. Aşağıdaki seçeneklerden hangisi bu hastanın ön tanısı olabilir?",
    "options": [
      "Derin ven trombozu",
      "Gecikmiş arteriyel emboli",
      "Evre 4 periferik arter hastalığı",
      "Diyabetik anjiyopati",
      "Miyelomatoz deri lezyonları"
    ],
    "correctAnswer": "Derin ven trombozu"
  },
  {
    "qNumber": "89",
    "question": "Aşağıdaki seçeneklerden hangisi ateroskleroz obliterans için risk faktörü değildir?",
    "options": [
      "Tiroid nodülü",
      "Hipertansiyon",
      "Hiperkolesterolemi",
      "Diyabetes mellitus",
      "Erkek cinsiyeti"
    ],
    "correctAnswer": "Tiroid nodülü"
  },
  {
    "qNumber": "90",
    "question": "Aşağıdaki seçeneklerden hangisi akut arter tıkanıklığının belirti ve bulgularından değildir?",
    "options": [
      "Trofik bozukluklar",
      "Soğukluk",
      "Nabızsızlık",
      "Motor kayıp",
      "Duyu kaybı"
    ],
    "correctAnswer": "Trofik bozukluklar"
  },
  {
    "qNumber": "91",
    "question": "İş kazası nedeniyle getirilen 28 yaşındaki erkek hastada sağ uyluk mediyalinden elektrikli testere kesisi olmuş. Kaza sırasında çok kanaması olduğu söyleniyor. Turnike yapılarak getirilmiş. TA: 80/50mmHg, Nabız: 120/dk, terliyor ve ajite. Turnike gevşetildiğinde sağ uyluk mediyalinde transvers 10 cm düzgün kesi ve açık kırmızı kan sızıntısı olduğu görülüyor. Ayak soğuk, soluk ve nabızlar palpe edilemiyor. Bu hastanın yönetiminde mutlaka yapmanıza gerek olmayan nedir?",
    "options": [
      "BT anjiyografi",
      "Damar yolu açılması",
      "CBC, kan grubu tayini",
      "Sıvı replasmanı",
      "Ameliyathaneye haber vermek"
    ],
    "correctAnswer": "BT anjiyografi"
  },
  {
    "qNumber": "92",
    "question": "İki yıldır 150 metre yürüdüğünde sol baldırında ve ayak parmaklarında ağrısı olan 68 yaşındaki erkek hastada son 1 aydan beri sol ayak parmak ucunda siyahlaşma başlamış. Beş yıl önce sağ ayak 4. parmak benzer siyahlaşma nedeniyle ampute edilmiş. Sigara içiyor. Poplitea ve distal nabızlar palpe edilemiyor. Bu hasta Fontaine sınıflamasına göre hangi evrededir? Kesin tanı için ne yapılmalıdır?",
    "options": [
      "Fontaine Evre 4- Anjiyografi",
      "Fontaine Evre 2b-Doppler USG",
      "Fontaine Evre 3- Anjiyografi",
      "Fontaine Evre 2a- Ayak bileği/Kol basınç indeksi ölçümü",
      "Fontaine Evre 4- Doppler USG"
    ],
    "correctAnswer": "Fontaine Evre 4- Anjiyografi"
  },
  {
    "qNumber": "93",
    "question": "Aşağıdakilerden hangisi kardiyak tamponat kliniği içinde yer almaz?",
    "options": [
      "Öksürükle boyun ve kollara yayılan ağrı",
      "Pulsus paradoksus",
      "Nabız basıncında daralma",
      "Taşikardi",
      "Hepatik konjesyon"
    ],
    "correctAnswer": "Öksürükle boyun ve kollara yayılan ağrı"
  },
  {
    "qNumber": "94",
    "question": "Erişkin travmatik kot fraktürü olgularında aşağıdakilerden hangisi cerrahi endikasyonlardan değildir?",
    "options": [
      "4 veya daha fazla kot fraktürü",
      "Kırık uçlarının uygun birleşememesine bağlı analjeziğe dirençli ağrı olması",
      "Göğüs duvar bütünlüğünde ağır derecede bozulma",
      "Masif hemotoraks nedeniyle toraks cerrahisi yapılacak olgular",
      "Yelken göğüs ve buna bağlı solunum yetmezliği oluşan olgularda uzamış mekanik ventilatör süresi"
    ],
    "correctAnswer": "4 veya daha fazla kot fraktürü"
  },
  {
    "qNumber": "95",
    "question": "Aşağıdakilerden hangisi bölgesel hiperhidroziste tanı kriterlerinden biri değildir?",
    "options": [
      "Uykuda terlemenin devam etmesi",
      "Bilateral ve simetrik olması",
      "En az 6 aylık öykü olması",
      "25 yaşından önce başlamış olması",
      "Görünür şekilde fokal terleme artışı"
    ],
    "correctAnswer": "Uykuda terlemenin devam etmesi"
  },
  {
    "qNumber": "96",
    "question": "Özofagus kaynaklı disfaji için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Özofagus kanserinde disfaji katı gıdalardan sıvı gıdalara doğru ilerler.",
      "Akalazyadaki disfajide hasta tükrüğünü yutamaz",
      "Özofagus striktüründe disfaji olmaz",
      "Diffüz özofageal spazmda sadece ağrı olur, disfaji olmaz",
      "Özofageal yabancı cisimlerde yutma güçlüğü görülmez."
    ],
    "correctAnswer": "Özofagus kanserinde disfaji katı gıdalardan sıvı gıdalara doğru ilerler."
  },
  {
    "qNumber": "97",
    "question": "İyot alerjisi olan hastada pulmoner tromboemboli varlığı aşağıdaki tetkiklerden hangisi ile değerlendirilebilir?",
    "options": [
      "MR anjiografi",
      "BT anjiografi",
      "Ultrasonografi",
      "Floroskopi",
      "Kateter anjiografi"
    ],
    "correctAnswer": "MR anjiografi"
  },
  {
    "qNumber": "98",
    "question": "Adenokarsinomun radyolojik görünümü ile ilgili hangisi yanlıştır?",
    "options": [
      "Minimal invaziv adenokarsinomda solid kompenent 5 mm'den büyüktür.",
      "En erken dönem atipik adenomoid hiperplazidir",
      "Adenoma karsinoma insutu solid komponenti olmayan 3 Cm'den küçük buzlu cam nodülüdür",
      "Minimal invaziv adenokarsinomda buzlu cam nodülü 3 cm'den küçüktür",
      "Invaziv müsinöz adenokarsinom multifokal olabilir"
    ],
    "correctAnswer": "Minimal invaziv adenokarsinomda solid kompenent 5 mm'den büyüktür."
  },
  {
    "qNumber": "99",
    "question": "Aşağıdaki işaretlerden hangisi hiler genişlemenin vasküler bir patolojiyle ilişkili olduğunu gösterir?",
    "options": [
      "Hilum konverjans işareti",
      "Hilum overlay işareti",
      "Paraözefagial çizgi",
      "Silüet işareti",
      "Halo işareti"
    ],
    "correctAnswer": "Hilum konverjans işareti"
  },
  {
    "qNumber": "100",
    "question": "BT'de sağ üst lob apikoposteriorda ince düzensiz duvarlı içerisinde sıvı olmayan kavite ve çevresinde asiner ve sentrilobüler nodüler lezyonlar izlenmektedir. Radyolojik tanı nedir?",
    "options": [
      "Tüberküloz",
      "Yassı hücreli ca",
      "Mantar",
      "Abse",
      "Kist hidatik"
    ],
    "correctAnswer": "Tüberküloz"
  }
];

// --- Test Mantığı ---

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    // Soruların sırasını karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    
    // İlk soruyu göster
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Seçenekleri karıştırmak için kopyasını al ve karıştır
    const shuffledOptions = [...question.options].sort(() => Math.random() - 0.5);
    
    // Karıştırılmış seçenekler için buton oluştur
    shuffledOptions.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score}`;
    if(totalQuestionsElement) {
        totalQuestionsElement.innerText = `${questions.length}`;
    }
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
