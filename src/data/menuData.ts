import type { FilterTab } from './lawwitData';

export type Resource = 'ozellikler' | 'mevzuat' | 'ictihat' | 'hesaplama';

export interface MenuItem {
  title: string;
  description?: string;
  badge?: 'YAPAY ZEKA' | 'YENİ' | 'SESLİ';
  icon: [number, number, number, number];
  target?: string;
  route: string;
  moduleFilter?: FilterTab;
  searchPreset?: string;
  detailSummary: string;
  detailPoints: string[];
  legalBasis?: string;
}

export interface MenuGroup {
  title: string;
  sourceSize: [number, number];
  items: MenuItem[];
}

export const MENU_DATA: Record<Resource, MenuGroup> = {
  ozellikler: {
    title: 'Özellikler',
    sourceSize: [1867, 708],
    items: [
      {
        title: 'Hukuk Danışmanı (Beyin)',
        badge: 'YAPAY ZEKA',
        description: 'Türk hukukuna göre eğitilmiş ajentik yapay zeka hukuk danışmanı.',
        icon: [52, 56, 56, 56],
        target: '#moduller',
        moduleFilter: 'Danışmanlık',
        route: '/panel/hukuk-danismani',
        detailSummary:
          'Karmaşık hukuki uyuşmazlıklarda 6 aşamalı Derin Analiz ile kaynaklı ve denetlenebilir hukuki görüş üretir.',
        detailPoints: [
          'Yargıtay, Danıştay ve AYM kararlarına tıklanabilir atıf',
          'Lehine ve aleyhine argüman karşılaştırması',
          'Yürürlükteki kanun maddeleriyle doğrulama (grounding)',
        ],
      },
      {
        title: 'Dilekçe & Sözleşme',
        description: 'Hazır şablonlar + Canvas editör. Word ve UYAP (.udf) çıktısı.',
        icon: [508, 56, 56, 56],
        target: '#dilekce',
        route: '/panel/dilekce-sozlesme',
        detailSummary:
          '812+ resmi şablonla mahkeme formatında dilekçe, ihtarname ve sözleşme taslakları oluşturur.',
        detailPoints: [
          'UYAP uyumlu .UDF, Word (.DOCX) ve PDF çıktı desteği',
          'Antetli tablo, makam hitabı ve imza bloğu standardı',
          'Canvas editör üzerinde anlık revizyon imkânı',
        ],
      },
      {
        title: 'Sözleşme Odası',
        badge: 'YENİ',
        description: 'Karşı taraf taslağını standartlarınıza göre inceleyin ve düzeltin.',
        icon: [963, 56, 56, 56],
        target: '#kurumsal',
        route: '/panel/sozlesme-odasi',
        detailSummary:
          'Karşı taraf sözleşme taslaklarını kurum standartlarınıza göre inceleyip müzakereye hazır revizyon çıkarır.',
        detailPoints: [
          'Madde bazlı kırmızı/sarı/yeşil risk işaretleme',
          'Onaylanan madde kütüphanesi ile tek tıkla düzeltme',
          'Kurum içi onay akışı ve sürüm karşılaştırması',
        ],
      },
      {
        title: 'Sözleşme Yönetimi & Takip',
        description: 'Tüm sözleşmeleriniz tek depoda: bitiş, yenileme ve ihtar takibi.',
        icon: [1419, 56, 56, 56],
        target: '#kurumsal',
        route: '/panel/sozlesme-yonetimi',
        detailSummary:
          'Aktif sözleşmelerinizi merkezi kasada saklar; bitiş, yenileme ve fesih-ihtar tarihlerini otomatik hatırlatır.',
        detailPoints: [
          'Bitiş öncesi 90 / 60 / 30 gün otomatik uyarılar',
          'Sorumlu kişi, taraf ve ek belge bağlantıları',
          'Yenileme ve fesih son günü takibi',
        ],
      },
      {
        title: 'Emsal Karar Arama',
        badge: 'YENİ',
        description: '11 Milyon+ kararda anlam bazlı arama ve kaynaklı içtihat erişimi.',
        icon: [52, 179, 56, 56],
        target: '#emsal',
        route: '/ictihat',
        detailSummary:
          'Doğal dil veya anahtar kelimeyle 11 milyondan fazla yargı kararı içinde doğrudan uyuşmazlığa uyan içtihatları bulur.',
        detailPoints: [
          'Yargıtay, Danıştay, AYM, BAM ve BİM içtihat arşivi',
          'Anlam bazlı benzerlik sıralaması',
          'Karar metni ve ilgili madde bağlantıları',
        ],
      },
      {
        title: 'Mevzuat ve Kanun',
        badge: 'YENİ',
        description: 'Kanun maddelerinin sürümleri, olay bazlı arama ve gerekçeler.',
        icon: [508, 179, 56, 56],
        target: 'mevzuat',
        route: '/mevzuat',
        detailSummary:
          'Yürürlükteki kanun, KHK, yönetmelik ve tebliğlere madde gerekçeleri ve değişiklik tarihçeleriyle erişim sağlar.',
        detailPoints: [
          '4.465+ güncel kanun ve ikincil mevzuat metni',
          'Madde bazlı değişiklik ve yürürlük tarihçesi',
          'İlgili emsal karar atıflarıyla çapraz okuma',
        ],
      },
      {
        title: 'Mevzuat Takip ve Resmî Gazete Uyarısı',
        badge: 'YENİ',
        description: 'Takip ettiğiniz kanun ve alanlardaki Resmî Gazete değişiklikleri.',
        icon: [963, 179, 56, 56],
        target: 'mevzuat',
        route: '/panel/mevzuat-takip',
        detailSummary:
          'Seçtiğiniz hukuk dalları ve kanun maddelerinde Resmî Gazete’de yayımlanan değişiklikleri anında bildirir.',
        detailPoints: [
          'Günlük Resmî Gazete taraması ve özet bildirim',
          'Eski-yeni madde karşılaştırması',
          'Uzmanlık alanına göre özelleştirilebilir takip listesi',
        ],
      },
      {
        title: 'Sözleşme Risk Analizi',
        badge: 'YENİ',
        description: 'Sözleşmeyi büro standardınıza göre tarayın, riskleri tespit edin.',
        icon: [1419, 179, 56, 56],
        target: '#moduller',
        moduleFilter: 'Analiz',
        route: '/panel/risk-analizi',
        detailSummary:
          'Cezai şart, yetki, mücbir sebep, fesih ve tazminat maddelerini tarayarak imza öncesi risk raporu oluşturur.',
        detailPoints: [
          'Yüksek, orta ve düşük risk derecelendirmesi',
          'Alternatif koruyucu madde önerileri',
          'PDF ve Word belgelerinde otomatik madde ayrıştırma',
        ],
      },
      {
        title: 'Dosya Analisti',
        badge: 'YENİ',
        description: 'Belge analizi, iki belgeyi karşılaştırma ve kronolojik dosya özeti.',
        icon: [52, 302, 56, 56],
        target: '#moduller',
        moduleFilter: 'Analiz',
        route: '/panel/dosya-analisti',
        detailSummary:
          'Çok belgeli dava dosyalarını OCR ile okur; olay örgüsü, zamanaşımı ve eksik evrak listesi çıkarır.',
        detailPoints: [
          'Çoklu PDF ve taranmış evrak (OCR) desteği',
          'İki belge arasında madde bazlı fark karşılaştırması',
          'Kronolojik zaman çizelgesi ve delil haritası',
        ],
      },
      {
        title: 'Hukuki Çeviri',
        description: 'TR ↔ EN / DE / AR profesyonel hukuki belge ve sözleşme çevirisi.',
        icon: [508, 302, 56, 56],
        target: '#moduller',
        moduleFilter: 'Belge',
        route: '/panel/hukuki-ceviri',
        detailSummary:
          'Sözleşme, mahkeme kararı ve vekaletname metinlerini hukuk terminolojisine sadık kalarak çevirir.',
        detailPoints: [
          'Türkçe, İngilizce, Almanca ve Arapça dil çiftleri',
          'Belge biçimlendirme ve madde numaralarını koruma',
          'Hukuki terim tutarlılığı kontrolü',
        ],
      },
      {
        title: 'Sekreter Asistan',
        badge: 'SESLİ',
        description: 'Metin + sesli ofis asistanı; duruşma, müvekkil ve hatırlatma yönetimi.',
        icon: [963, 302, 56, 56],
        target: '#sekreter',
        route: '/panel/sekreter',
        detailSummary:
          'Sesli veya yazılı komutlarınızla duruşma, toplantı, müvekkil kaydı ve hatırlatma oluşturur.',
        detailPoints: [
          'Onay mekanizmalı güvenli görev ve kayıt oluşturma',
          'SMS, e-posta ve mobil bildirim hatırlatmaları',
          'Günlük ajanda ve dosya özeti brifingi',
        ],
      },
      {
        title: 'Mizan — Takvim / Ajanda',
        description: 'Duruşma takvimi + SMS/E-posta ve bildirim hatırlatmaları.',
        icon: [1419, 302, 56, 56],
        target: '#buro-yonetimi',
        route: '/panel/takvim',
        detailSummary:
          'Duruşma, kesin süre, keşif ve toplantılarınızı İstanbul (UTC+3) saat standardıyla tek takvimde toplar.',
        detailPoints: [
          'Duruşma öncesi otomatik çok kanallı hatırlatma',
          'Avukat ve ekip bazlı görev paylaşımı',
          'Dava dosyalarıyla doğrudan ilişkili takvim kayıtları',
        ],
      },
      {
        title: 'Müvekkillerim (CRM)',
        description: 'Şahıs/Tüzel müvekkil yönetimi + dava ve belge takibi.',
        icon: [52, 391, 56, 56],
        target: '#buro-yonetimi',
        route: '/panel/muvekkiller',
        detailSummary:
          'Gerçek ve tüzel kişi müvekkil kartlarını, vekaletnameleri ve aktif dava dosyalarını tek ekranda yönetir.',
        detailPoints: [
          'Şahıs ve tüzel kişi detaylı müvekkil profilleri',
          'Bağlı dosyalar, evraklar ve iletişim geçmişi',
          'KVKK uyumlu hassas veri kasası',
        ],
      },
      {
        title: 'Muhasebe',
        description: 'Gelir/gider + dava bazlı vekalet ücreti ve tahsilat takibi.',
        icon: [508, 391, 56, 56],
        target: '#buro-yonetimi',
        route: '/panel/muhasebe',
        detailSummary:
          'Büro gelir-gider dengesini, dosya masraf avanslarını ve vekalet ücreti tahsilatlarını takip eder.',
        detailPoints: [
          'Dosya bazlı masraf, avans ve tahsilat izleme',
          'Bekleyen alacak ve aylık nakit akışı özeti',
          'Serbest meslek makbuzu ve raporlama entegrasyonu',
        ],
      },
      {
        title: 'Hukuk Akademi',
        description: 'İki konuşmacılı sesli içerik (podcast) ile güncel hukuk özetleri.',
        icon: [963, 391, 56, 56],
        target: '#moduller',
        moduleFilter: 'Sesli İçerik',
        route: '/panel/akademi',
        detailSummary:
          'Güncel içtihatları, kanun değişikliklerini ve dosya özetlerini iki konuşmacılı sesli podcast formatına dönüştürür.',
        detailPoints: [
          'Yolda veya duruşma arasında dinlenebilir sesli özetler',
          'İlgili karar ve madde metinleriyle senkron içerik',
          'Mobil uygulama üzerinden çevrimdışı erişim',
        ],
      },
      {
        title: 'UYAP Entegrasyonu',
        description: 'Chrome eklentisiyle UYAP Avukat Portalı doğrudan entegrasyon.',
        icon: [1419, 391, 56, 56],
        target: '#buro-yonetimi',
        route: '/panel/uyap',
        detailSummary:
          'UYAP Avukat Portalı süreçlerinizi UDF çıktıları ve tarayıcı eklentisiyle büro panelinize bağlar.',
        detailPoints: [
          'Tek tıkla UYAP uyumlu .UDF dilekçe çıktısı',
          'Duruşma ve dosya güncellemelerini takvime aktarma',
          'Evrak düzeni ve antet formatı doğrulaması',
        ],
      },
      {
        title: 'Duruşma, Zapt ve Süre Hesaplama',
        badge: 'YENİ',
        description: 'Hesap zincirli mühlet hesabı, duruşma zaptı ve ara karar analizi.',
        icon: [52, 481, 56, 56],
        target: 'hesaplama',
        route: '/panel/durusma-zapt',
        detailSummary:
          'Duruşma zabıtlarındaki ara kararları ve kesin süreleri ayrıştırır; tatil ve adli tatile göre son günleri hesaplar.',
        detailPoints: [
          'Ara karar ve kesin süre otomatik çıkarımı',
          'HMK, CMK ve İYUK süre zinciri hesaplamaları',
          'Sonraki celse hazırlık kontrol listesi',
        ],
      },
      {
        title: 'Şirket Hukuk Birimleri İçin',
        description: 'In-house hukuk ekipleri için: şirket çalışma alanı ve rol yetkileri.',
        icon: [508, 481, 56, 56],
        target: '#kurumsal',
        route: '/kurumsal',
        detailSummary:
          'Kurum içi hukuk departmanlarına rol bazlı yetkilendirme, denetim kaydı ve merkezi sözleşme yönetimi sunar.',
        detailPoints: [
          'Yönetici ve üye bazlı erişim yetkileri',
          'Ekip aktiviteleri ve denetim izi (audit log)',
          'Kullanıcı bazlı aylık kullanım kotası yönetimi',
        ],
      },
      {
        title: 'Hukuk API',
        description: 'Emsal karar arama, kaynaklı hukuki yanıt ve sözleşme risk analizi API.',
        icon: [963, 481, 56, 56],
        target: '#kurumsal',
        route: '/api-dokumantasyon',
        detailSummary:
          'Lawwit’in emsal arama, mevzuat sorgulama ve sözleşme inceleme yeteneklerini ERP ve kurum portallarınıza entegre eder.',
        detailPoints: [
          'REST + JSON yapılandırılmış yanıt formatı',
          'API anahtarı yönetimi ve hız limiti kontrolü',
          'Kurumsal panelle ortak bakiye kullanımı',
        ],
      },
    ],
  },

  mevzuat: {
    title: 'Mevzuat',
    sourceSize: [1669, 502],
    items: [
      {
        title: 'Kanun',
        icon: [50, 46, 80, 79],
        route: '/mevzuat/kanun',
        legalBasis: 'TBMM Yürürlükteki Kanunlar',
        detailSummary:
          'Türkiye Büyük Millet Meclisi tarafından kabul edilip yürürlüğe giren tüm güncel kanun metinleri, madde gerekçeleri ve değişiklik tarihçeleri.',
        detailPoints: [
          'TMK, TBK, TCK, HMK, CMK, İİK, TTK ve İş Kanunu dahil tam arşiv',
          'Madde bazlı eski/yeni metin sürüm karşılaştırması',
          'Her maddeye bağlı Yargıtay ve AYM içtihat bağlantıları',
        ],
      },
      {
        title: 'Cumhurbaşkanlığı Kararnamesi',
        icon: [586, 47, 80, 79],
        route: '/mevzuat/cumhurbaskanligi-kararnamesi',
        legalBasis: 'T.C. Cumhurbaşkanlığı · Resmî Gazete',
        detailSummary:
          'Yürütme yetkisine ilişkin konularda yayımlanan güncel Cumhurbaşkanlığı Kararnameleri ve teşkilat düzenlemeleri.',
        detailPoints: [
          'Kararname numarası, tarih ve Resmî Gazete sayısına göre erişim',
          'Bakanlık ve kurum teşkilat değişikliklerinin güncel metinleri',
          'İlgili kanun ve yönetmeliklerle çapraz atıf',
        ],
      },
      {
        title: 'Kanun Hükmünde Kararname',
        icon: [1126, 46, 79, 79],
        route: '/mevzuat/khk',
        legalBasis: 'Yürürlükteki KHK Arşivi',
        detailSummary:
          'Yürürlüğünü koruyan Kanun Hükmünde Kararnameler, kanunlaşma durumları ve iptal edilen hükümlerin madde bazlı kayıtları.',
        detailPoints: [
          'KHK numarası ve konu başlığıyla hızlı filtreleme',
          'Anayasa Mahkemesi iptal kararlarına ilişkin şerhler',
          'Değişiklik ve yürürlükten kaldırma tarihçesi',
        ],
      },
      {
        title: 'Yönetmelik',
        icon: [53, 172, 73, 42],
        route: '/mevzuat/yonetmelik',
        legalBasis: 'Bakanlık & Kamu Kurumu Yönetmelikleri',
        detailSummary:
          'Bakanlıklar, kamu tüzel kişileri ve düzenleyici kurumlar tarafından çıkarılan güncel uygulama yönetmelikleri.',
        detailPoints: [
          'Dayanak kanun maddesiyle doğrudan ilişkilendirme',
          'Kurum, sektör ve yayımlanma tarihine göre tarama',
          'Değişiklik yönetmeliklerinin işlenmiş güncel tam metni',
        ],
      },
      {
        title: 'Cumhurbaşkanlığı Kararı',
        icon: [588, 155, 78, 78],
        route: '/mevzuat/cumhurbaskanligi-karari',
        legalBasis: 'Resmî Gazete · Cumhurbaşkanı Kararları',
        detailSummary:
          'Vergi oranları, teşvikler, ithalat rejimleri ve idari düzenlemelere ilişkin güncel Cumhurbaşkanı Kararları.',
        detailPoints: [
          'Karar sayısı ve Resmî Gazete tarihine göre arama',
          'Ekli cetvel ve tarife listelerine doğrudan erişim',
          'İlgili vergi ve ticaret mevzuatıyla bağlantı',
        ],
      },
      {
        title: 'Uluslararası Anlaşmalar ve Sözleşmeler',
        icon: [1127, 166, 65, 68],
        route: '/mevzuat/uluslararasi-anlasmalar',
        legalBasis: 'Anayasa m. 90 · Onaylanmış Antlaşmalar',
        detailSummary:
          'Türkiye Cumhuriyeti’nin taraf olduğu çok taraflı sözleşmeler, çifte vergilendirmeyi önleme ve adli yardımlaşma anlaşmaları.',
        detailPoints: [
          'AİHS, CISG, New York ve Lahey sözleşmeleri tam metinleri',
          'Onay kanunu ve yürürlük tarihi bilgileri',
          'İkili ticari ve vergi anlaşmalarında ülke bazlı arama',
        ],
      },
      {
        title: 'Bakanlar Kurulu Kararı',
        icon: [58, 281, 64, 65],
        route: '/mevzuat/bakanlar-kurulu-karari',
        legalBasis: 'Yürürlükteki BKK Arşivi',
        detailSummary:
          'Halen yürürlükte bulunan Bakanlar Kurulu Kararları ile daha sonra yapılan tadil ve ilga kayıtları.',
        detailPoints: [
          'Karar numarası ve tarih bazlı arşiv sorgulama',
          'Yürürlük durumu ve güncel değişiklik notları',
          'İlgili kanun ve Cumhurbaşkanı Kararı bağlantıları',
        ],
      },
      {
        title: 'Tebliğ',
        icon: [597, 276, 67, 73],
        route: '/mevzuat/teblig',
        legalBasis: 'Vergi, Ticaret, İhale & Sektörel Tebliğler',
        detailSummary:
          'Gelir İdaresi, Ticaret Bakanlığı, KİK, SPK ve BDDK başta olmak üzere kurumların genel tebliğleri.',
        detailPoints: [
          'Seri numarası ve yayımlayan kuruma göre filtreleme',
          'Güncel parasal sınır, tarife ve usul tebliğleri',
          'İlgili kanun ve yönetmelik maddeleriyle eşleştirme',
        ],
      },
      {
        title: 'Tüzük',
        icon: [1134, 276, 60, 76],
        route: '/mevzuat/tuzuk',
        legalBasis: 'Yürürlükteki Tüzükler',
        detailSummary:
          'Yürürlüğünü koruyan tüzük metinleri, dayanak kanun bağlantıları ve yürürlükten kalkan hükümlere ilişkin şerhler.',
        detailPoints: [
          'Yürürlükteki tüzüklerin güncel işlenmiş tam metni',
          'Dayanak kanun ve ilgili yargı kararlarına atıf',
          'Resmî Gazete yayım tarih ve sayı kayıtları',
        ],
      },
      {
        title: 'Genelge',
        icon: [51, 395, 73, 55],
        route: '/mevzuat/genelge',
        legalBasis: 'Bakanlık & Kamu Kurumu Genelgeleri',
        detailSummary:
          'Adalet Bakanlığı, Hazine ve Maliye, SGK, Tapu ve Kadastro ile diğer kurumların uygulama genelgeleri.',
        detailPoints: [
          'Kurum ve genelge numarasına göre hızlı erişim',
          'Uygulama birliği sağlayan güncel talimat metinleri',
          'İlgili ikincil mevzuatla birlikte inceleme',
        ],
      },
    ],
  },

  ictihat: {
    title: 'İçtihat',
    sourceSize: [1689, 274],
    items: [
      {
        title: 'Yüksek Mahkeme Kararları',
        icon: [63, 46, 76, 76],
        target: '#emsal',
        searchPreset: 'Yargıtay',
        route: '/ictihat/yuksek-mahkeme',
        legalBasis: 'Yargıtay · Danıştay · Anayasa Mahkemesi · Uyuşmazlık Mahkemesi',
        detailSummary:
          'Yargıtay Hukuk/Ceza Daireleri, Hukuk ve Ceza Genel Kurulları, İçtihadı Birleştirme Kararları, Danıştay ve Anayasa Mahkemesi karar arşivi.',
        detailPoints: [
          'Daire, esas/karar numarası ve tarih bazlı detaylı filtreleme',
          'Anlam bazlı arama ile uyuşmazlığa en yakın emsal sıralaması',
          'Atıf yapılan kanun maddeleriyle doğrudan çapraz eşleştirme',
        ],
      },
      {
        title: 'İstinaf Kararları',
        icon: [601, 46, 77, 76],
        target: '#emsal',
        searchPreset: 'kira',
        route: '/ictihat/istinaf',
        legalBasis: 'Bölge Adliye Mahkemeleri (BAM) · Bölge İdare Mahkemeleri (BİM)',
        detailSummary:
          'Türkiye genelindeki Bölge Adliye Mahkemeleri ve Bölge İdare Mahkemelerinin güncel istinaf kararları.',
        detailPoints: [
          'İstanbul, Ankara, İzmir ve diğer tüm BAM/BİM daireleri',
          'Kaldırma, düzelterek yeniden esas ve esastan ret karar filtreleri',
          'Bölgesel içtihat farklılıklarını hızlı karşılaştırma',
        ],
      },
      {
        title: 'Yürütmeyi Durdurma Kararları',
        icon: [1138, 46, 78, 76],
        target: '#emsal',
        searchPreset: 'Danıştay',
        route: '/ictihat/yurutmeyi-durdurma',
        legalBasis: '2577 s. İYUK m. 27 · İdari Yargı YD İçtihatları',
        detailSummary:
          'Açıkça hukuka aykırılık ve telafisi güç zarar ölçütlerine ilişkin Danıştay ve İdare/Vergi Mahkemesi yürütmeyi durdurma kararları.',
        detailPoints: [
          'İYUK m. 27 kapsamında kabul ve itiraz karar örnekleri',
          'İhale, imar, vergi ve kamu personeli uyuşmazlıkları',
          'Acil başvuru dilekçeleri için kaynaklı emsal desteği',
        ],
      },
      {
        title: 'Kurum Kararları',
        icon: [62, 154, 79, 76],
        target: '#emsal',
        searchPreset: 'sözleşme',
        route: '/ictihat/kurum-kararlari',
        legalBasis: 'Rekabet Kurumu · KVKK · KİK · SPK · EPDK · BDDK',
        detailSummary:
          'Bağımsız idari otoriteler ve düzenleyici kurulların emsal nitelikteki kurul kararları ve ilke kararları.',
        detailPoints: [
          'KVKK kurul karar özetleri ve idari para cezası ölçütleri',
          'Rekabet Kurumu soruşturma ve muafiyet kararları',
          'Kamu İhale Kurulu (KİK) itirazen şikayet kararları',
        ],
      },
    ],
  },

  hesaplama: {
    title: 'Hesaplama',
    sourceSize: [1687, 529],
    items: [
      {
        title: 'İnfaz Süresi Hesaplama',
        icon: [61, 46, 80, 80],
        route: '/hesaplama/infaz-suresi',
        legalBasis: '5275 s. CGTİK · Güncel İnfaz Oranları',
        detailSummary:
          'Suç tarihi, ceza türü, tekerrür ve mahsup sürelerine göre koşullu salıverilme, denetimli serbestlik ve bihakkın tahliye tarihlerini hesaplar.',
        detailPoints: [
          '1/2, 2/3 ve 3/4 infaz oranları ile istisna suç kontrolleri',
          'Tutukluluk mahsup süresi ve açık cezaevine ayrılma tarihi',
          'Resmi infaz rejimine uygun tarih dökümü',
        ],
      },
      {
        title: 'Miras Saklı Pay Hesaplama',
        icon: [600, 48, 78, 77],
        route: '/hesaplama/miras-sakli-pay',
        legalBasis: '4721 s. TMK m. 495–506',
        detailSummary:
          'Sağ kalan eş ve zümre mirasçılarına göre yasal miras paylarını, saklı pay oranlarını ve tasarruf nisabını belirler.',
        detailPoints: [
          '1., 2. ve 3. zümre mirasçılık pay dağılımı',
          'Altsoy, anne-baba ve sağ kalan eş saklı pay oranları',
          'Tenkis davasına esas tasarruf edilebilir kısım hesabı',
        ],
      },
      {
        title: 'Yerel Mahkeme - Hukuk Harç Hesaplama',
        icon: [1136, 57, 68, 69],
        route: '/hesaplama/yerel-mahkeme-harc',
        legalBasis: '492 s. Harçlar Kanunu · Güncel (1) Sayılı Tarife',
        detailSummary:
          'Asliye Hukuk, Sulh Hukuk, Ticaret, İş, Aile ve Tüketici mahkemelerinde açılacak davalarda başvurma, peşin nispi/maktu harç ve gider avansını hesaplar.',
        detailPoints: [
          'Dava değerine göre peşin nispi karar ve ilam harcı (1/4)',
          'Başvurma harcı, vekalet suret harcı ve gider avansı kalemleri',
          'Maktu ve nispi dava türleri arasında hızlı seçim',
        ],
      },
      {
        title: 'Bölge Adliye Mahkemesi (İstinaf) - Hukuk Harç Hesaplama',
        icon: [61, 187, 53, 50],
        route: '/hesaplama/bam-istinaf-harc',
        legalBasis: '492 s. Harçlar Kanunu · HMK İstinaf Kanun Yolu',
        detailSummary:
          'Hukuk davalarında Bölge Adliye Mahkemesi’ne yapılacak istinaf başvurularında istinaf yoluna başvurma ve karar harcı kalemlerini hesaplar.',
        detailPoints: [
          'İstinaf kanun yoluna başvurma harcı',
          'Nispi/maktu istinaf karar harcı ve peşin yatırılacak tutar',
          'Gider avansı ve tebligat kalemleri özeti',
        ],
      },
      {
        title: 'Yargıtay - Hukuk Harç Hesaplama',
        icon: [600, 175, 75, 74],
        route: '/hesaplama/yargitay-harc',
        legalBasis: '492 s. Harçlar Kanunu · HMK Temyiz Kanun Yolu',
        detailSummary:
          'Yargıtay hukuk dairelerine yapılacak temyiz başvurularında temyiz başvurma harcı ve nispi/maktu temyiz karar harcını hesaplar.',
        detailPoints: [
          'Temyiz yoluna başvurma harcı ve peşin karar harcı',
          'Tehiri icra talepli başvurular için harç kalemleri',
          'Güncel yıllık Harçlar Kanunu tarifesine tam uyum',
        ],
      },
      {
        title: 'İdare Mahkemesi - Harç Hesaplama',
        icon: [1137, 176, 73, 73],
        route: '/hesaplama/idare-mahkemesi-harc',
        legalBasis: '492 s. Harçlar Kanunu · 2577 s. İYUK',
        detailSummary:
          'İdare mahkemelerinde açılacak iptal ve tam yargı davaları için başvurma, karar, yürütmeyi durdurma harcı ve posta giderlerini hesaplar.',
        detailPoints: [
          'İptal davası maktu harç ve tam yargı davası nispi harç hesabı',
          'Yürütmeyi durdurma (YD) harcı dahil toplam açılış masrafı',
          'Güncel İYUK posta ve tebligat gider avansı kalemleri',
        ],
      },
      {
        title: 'Bölge İdare Mahkemesi - Harç Hesaplama',
        icon: [65, 302, 57, 60],
        route: '/hesaplama/bim-harc',
        legalBasis: '492 s. Harçlar Kanunu · İdari Yargı İstinaf',
        detailSummary:
          'İdare ve vergi mahkemesi kararlarına karşı Bölge İdare Mahkemesi istinaf ve YD itiraz başvurularındaki harç kalemlerini hesaplar.',
        detailPoints: [
          'İdari yargı istinaf başvurma ve karar harcı',
          'Yürütmeyi durdurma itiraz harç kalemleri',
          'Tam yargı ve iptal davası ayrımına göre döküm',
        ],
      },
      {
        title: 'Vergi Mahkemesi - Harç Hesaplama',
        icon: [598, 294, 73, 76],
        route: '/hesaplama/vergi-mahkemesi-harc',
        legalBasis: '492 s. Harçlar Kanunu · Vergi Yargısı',
        detailSummary:
          'Vergi ve ceza ihbarnamelerine karşı açılacak davalarda başvurma harcı, YD harcı ve dava sonucuna göre nispi/maktu harçları hesaplar.',
        detailPoints: [
          'Vergi mahkemesi başvurma ve yürütmeyi durdurma harcı',
          'Uyuşmazlık tutarına göre nispi karar harcı hesaplaması',
          'Güncel tarife maktu alt sınır kontrolü',
        ],
      },
      {
        title: 'Danıştay Dairesi - Harç Hesaplama',
        icon: [1138, 296, 72, 72],
        route: '/hesaplama/danistay-harc',
        legalBasis: '492 s. Harçlar Kanunu · Danıştay İlk Derece & Temyiz',
        detailSummary:
          'Danıştay’da ilk derece veya temyiz yoluyla görülen davalarda başvurma, yürütmeyi durdurma ve karar harcı tutarlarını hesaplar.',
        detailPoints: [
          'Danıştay ilk derece dava ve temyiz başvuru harçları',
          'Yürütmeyi durdurma talepli dosya toplam harç dökümü',
          'Güncel yıllık tarife kalemleri',
        ],
      },
      {
        title: 'Vekalet Ücreti Hesaplama',
        icon: [61, 407, 80, 78],
        route: '/hesaplama/vekalet-ucreti',
        legalBasis: 'Güncel Avukatlık Asgari Ücret Tarifesi (AAÜT)',
        detailSummary:
          'Mahkeme türü ve dava değerine göre güncel AAÜT kademeli dilimlerinden nispi ve maktu karşı vekalet ücretini hesaplar.',
        detailPoints: [
          'AAÜT kademeli yüzdelik dilim tablosu (1., 2., 3. kısım)',
          'Mahkeme bazlı maktu alt sınır ve asıl alacağı aşmama kuralı',
          'Kısmi kabul/ret ve icra vekalet ücreti kalemleri',
        ],
      },
      {
        title: 'Arabuluculuk Tarifesi',
        icon: [605, 418, 68, 56],
        route: '/hesaplama/arabuluculuk-tarifesi',
        legalBasis: 'Güncel Arabuluculuk Asgari Ücret Tarifesi',
        detailSummary:
          'İş, ticari, tüketici ve kira uyuşmazlıklarında anlaşma veya anlaşamama durumuna göre arabuluculuk ücretini kademeli olarak hesaplar.',
        detailPoints: [
          'Konusu para olan uyuşmazlıklarda kademeli anlaşma tarifesi',
          'Tek arabulucu ve birden fazla arabulucu oranları',
          'Taraf sayısına göre saatlik ücret hesaplama',
        ],
      },
      {
        title: 'Makbuz Hesaplama',
        icon: [1137, 407, 80, 79],
        route: '/hesaplama/makbuz',
        legalBasis: 'GVK m. 94 · KDVK · e-SMM Standardı',
        detailSummary:
          'Brütten nete, netten brüte ve tahsil edilenden hareketle KDV ve gelir vergisi stopajı dahil serbest meslek makbuzu kalemlerini hesaplar.',
        detailPoints: [
          'Brüt ücret, %20 stopaj, net ücret ve %20 / %10 KDV ayrımı',
          'Gerçek kişi (stopajsız) ve tüzel kişi (stopajlı) seçenekleri',
          'e-SMM kesimine hazır kalem bazlı döküm',
        ],
      },
    ],
  },
};
