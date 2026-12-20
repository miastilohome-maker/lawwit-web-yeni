export type FilterTab = 'Tümü' | 'Danışmanlık' | 'Belge' | 'Analiz' | 'Sesli İçerik';

export interface MainProductCard {
  id: string;
  title: string;
  description: string;
  iconType: 'assistant' | 'petition' | 'risk' | 'precedent' | 'legislation' | 'time';
  href: string;
}

export interface DeepStep {
  stepLabel: string;
  title: string;
  description: string;
  visualType: 'context' | 'rag' | 'agents' | 'synthesis' | 'grounding' | 'answer';
}

export interface ModuleItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<FilterTab, 'Tümü'>;
  iconKey:
    | 'consultant'
    | 'petition'
    | 'review'
    | 'strategy'
    | 'risk'
    | 'file'
    | 'hearing'
    | 'podcast';
}

export interface SearchDecision {
  id: string;
  court: string;
  meta: string;
  relevance: string;
  excerpt: string;
  fullText: string;
  keywords: string[];
}

export interface PetitionCategoryPreview {
  id: string;
  label: string;
  courtTitle: string;
  plaintiff: string;
  defendant: string;
  attorney: string;
  subject: string;
  bodyLines: string[];
}

export interface CorporateCard {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  iconKey: 'room' | 'lifecycle' | 'department' | 'api';
}

export interface SecurityCard {
  title: string;
  description: string;
  iconKey: 'eu' | 'encryption' | 'vault' | 'zero' | 'iso' | 'trace';
}

export interface StatBox {
  value: string;
  label: string;
}

export interface TestimonialCard {
  id: string;
  initials: string;
  name: string;
  role: string;
  quote: string;
}

export interface ComparisonRow {
  capability: string;
  separateCost: string;
}

export interface PlanCard {
  id: string;
  name: string;
  price: string;
  period: string;
  subtitle: string;
  popular?: boolean;
  features: string[];
  ctaText: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const TRUST_LOGOS = [
  'Yargıtay',
  'Danıştay',
  'AYM',
  'Resmi Gazete',
  'mevzuat.gov.tr',
  'KVKK Uyumlu',
  'ISO 27001',
  'EU Frankfurt',
];

export const MAIN_PRODUCTS: MainProductCard[] = [
  {
    id: 'hukuk-asistani',
    title: 'Hukuk Asistanı',
    description: 'Karmaşık hukuki sorularınıza kaynaklı ve denetlenebilir yanıtları saniyeler içinde alın.',
    iconType: 'assistant',
    href: '#moduller',
  },
  {
    id: 'dilekce-sozlesme',
    title: 'Dilekçe & Sözleşme',
    description: 'Mahkeme standartlarına uygun dilekçe ve sözleşme hazırlama süreçlerini hızlandırın.',
    iconType: 'petition',
    href: '#dilekce',
  },
  {
    id: 'risk-analizi',
    title: 'Risk Analizi',
    description: 'Sözleşme ve dava dosyalarındaki kritik riskleri imza veya duruşma öncesinde tespit edin.',
    iconType: 'risk',
    href: '#kurumsal',
  },
  {
    id: 'emsal-karar',
    title: 'Emsal Karar',
    description: '11 milyondan fazla yargı kararı arasında doğrudan uyuşmazlığınıza uyan içtihatlara erişin.',
    iconType: 'precedent',
    href: '#emsal',
  },
  {
    id: 'mevzuat-kanun',
    title: 'Mevzuat & Kanun',
    description: 'Yürürlükteki güncel kanun, tüzük ve yönetmelik maddelerine tek tıkla ulaşın.',
    iconType: 'legislation',
    href: '#emsal',
  },
  {
    id: 'sure-yonetimi',
    title: 'Süre Yönetimi',
    description: 'Takviminizi, görev ve duruşma takibinizi tek merkezden eksiksiz yönetin.',
    iconType: 'time',
    href: '#buro-yonetimi',
  },
];

export const DEEP_ANALYSIS_STEPS: DeepStep[] = [
  {
    stepLabel: 'ADIM 01',
    title: 'Soru & Bağlam',
    description: 'Sorunuzu doğal dille yazın, sistem dava bağlamını anlar.',
    visualType: 'context',
  },
  {
    stepLabel: 'ADIM 02',
    title: 'RAG — 11M+ Karar',
    description: 'İlgili Yargıtay/Danıştay kararları ve güncel kanun maddeleri getirilir.',
    visualType: 'rag',
  },
  {
    stepLabel: 'ADIM 03',
    title: 'Paralel AI Ajanlar',
    description: 'Lehine ve karşı görüş ajanları analitik konularla münazara eder.',
    visualType: 'agents',
  },
  {
    stepLabel: 'ADIM 04',
    title: 'Opus ile Sentez',
    description: 'En güçlü model tüm bulguları tutarlı bir yanıtta sentezler.',
    visualType: 'synthesis',
  },
  {
    stepLabel: 'ADIM 05',
    title: 'Kaynak Doğrulama',
    description: 'Her iddia kaynağa bağlanır (grounding) — uydurma değil.',
    visualType: 'grounding',
  },
  {
    stepLabel: 'ADIM 06',
    title: 'Kaynaklı Yanıt',
    description: 'Düşünce haritası + kaynak notlarıyla güvenilir sonuç.',
    visualType: 'answer',
  },
];

export const PRACTICAL_MODULES: ModuleItem[] = [
  {
    id: 'hukuk-danismani',
    title: 'Hukuk Danışmanı',
    description: 'Madde gerekçeleri, güncel mevzuat açıklamaları ve tıklanabilir içtihat atıflarıyla yazılı görüş üretin.',
    category: 'Danışmanlık',
    iconKey: 'consultant',
  },
  {
    id: 'dilekce-sozlesme-mod',
    title: 'Dilekçe & Sözleşme',
    description: '812+ resmi şablonla dilekçe, sözleşme ve ihtarname taslaklarını UYAP (.udf) ve Word çıktısıyla oluşturun.',
    category: 'Belge',
    iconKey: 'petition',
  },
  {
    id: 'belge-inceleme',
    title: 'Belge İnceleme',
    description: 'Yüklediğiniz PDF, taranmış belge (OCR) ve sözleşmeleri madde bazında özetleyip kontrol edin.',
    category: 'Belge',
    iconKey: 'review',
  },
  {
    id: 'dava-stratejisi',
    title: 'Dava Stratejisi',
    description: 'Olay örgüsü ve delil listesine göre lehine ve aleyhine argümanları karşılaştıran strateji raporu çıkarın.',
    category: 'Analiz',
    iconKey: 'strategy',
  },
  {
    id: 'risk-analizi-mod',
    title: 'Risk Analizi',
    description:
      'Sözleşmeleri büro standardına göre tarayın; cezai şart, yetki ve fesih maddeleri için revizyon önerileri alın.',
    category: 'Analiz',
    iconKey: 'risk',
  },
  {
    id: 'dosya-analizi',
    title: 'Dosya Analizi',
    description:
      'Çok belgeli dava dosyalarından kronolojik zaman çizelgesi, zamanaşımı kontrolü ve eksik evrak listesi üretin.',
    category: 'Analiz',
    iconKey: 'file',
  },
  {
    id: 'durusma-zapt',
    title: 'Duruşma & Zapt Analizi',
    description:
      'Duruşma zabıtlarını inceleyerek ara kararları, kesin süreleri ve bir sonraki celse hazırlık notlarını çıkarın.',
    category: 'Sesli İçerik',
    iconKey: 'hearing',
  },
  {
    id: 'hukuk-akademi',
    title: 'Hukuk Akademi (Podcast)',
    description:
      'İki konuşmacılı sesli özetler üretin; güncel içtihat ve hukuki konuları podcast formatında dinleyerek takip edin.',
    category: 'Sesli İçerik',
    iconKey: 'podcast',
  },
];

export const SAMPLE_DECISIONS: SearchDecision[] = [
  {
    id: 'yargitay-3hd',
    court: 'Yargıtay 3. Hukuk Dairesi',
    meta: 'E. 2023/4182 · K. 2024/1094',
    relevance: '%96 ilgili',
    excerpt:
      '...kira sözleşmesinin süresinden önce feshinde kiracı, makul süre kirasından sorumludur. Kiraya verenin zararı azaltma yükümlülüğü...',
    fullText:
      'TBK m. 325 uyarınca kiracı, sözleşme süresine veya fesih dönemine uymaksızın kiralananı geri verdiği takdirde, kira sözleşmesinden doğan borçları kiralananın benzer koşullarla kiraya verilebileceği makul bir süre için devam eder. Kiraya verenin kiralananı yeniden kiraya vermek için gerekli özeni göstermesi ve tasarruf ettiği giderleri mahsup etmesi gerekir.',
    keywords: ['kira', 'sözleşme', 'erken', 'fesih', 'tazminat', 'makul süre'],
  },
  {
    id: 'yargitay-9hd',
    court: 'Yargıtay 9. Hukuk Dairesi',
    meta: 'E. 2022/1761 · K. 2023/3120',
    relevance: '%91 ilgili',
    excerpt:
      '...erken tahliye halinde tazminat hesabında, taşınmazın yeniden kiraya verilebileceği makul süre esas alınır...',
    fullText:
      'Taraflar arasındaki kira ilişkisinde anahtar teslim tarihinden itibaren kiralananın aynı niteliklerle kiraya verilebileceği makul süre bilirkişi incelemesi ile belirlenerek, bu dönem için kira bedeline hükmedilmesi gerekir.',
    keywords: ['kira', 'erken', 'tahliye', 'tazminat', 'fesih', 'işe iade'],
  },
  {
    id: 'danistay-13d',
    court: 'Danıştay 13. Daire',
    meta: 'E. 2021/2904 · K. 2023/4412',
    relevance: '%88 ilgili',
    excerpt:
      '...idari sözleşmelerde fesih ve tazminat ilkeleri bakımından özel hükümler saklıdır...',
    fullText:
      'İdari sözleşmenin kamu yararı gerekçesiyle tek taraflı feshi halinde, yüklenicinin kusuru bulunmadığı ölçüde doğan gerçek zararının tazmini hukuki güvenlik ve ölçülülük ilkelerinin gereğidir.',
    keywords: ['danıştay', 'sözleşme', 'fesih', 'tazminat', 'idari', 'ihale'],
  },
];

export const PETITION_PREVIEWS: PetitionCategoryPreview[] = [
  {
    id: 'hukuk',
    label: 'Hukuk',
    courtTitle: 'İSTANBUL ASLİYE HUKUK MAHKEMESİNE',
    plaintiff: 'Ahmet Yılmaz (T.C. 12345678901)',
    defendant: 'Mert Demir',
    attorney: 'Av. Elif Kaya — İstanbul Barosu',
    subject: 'Kira sözleşmesinin erken feshi nedeniyle makul süre tazminatı talebidir.',
    bodyLines: [
      '1. Müvekkil davacı ile davalı arasında 01.05.2022 tarihli işyeri kira sözleşmesi akdedilmiştir.',
      '2. Davalı kiracı sözleşme süresi dolmadan kiralananı tahliye etmiş, TBK m. 325 uyarınca makul süre kira zararı doğmuştur.',
      '3. Yargıtay 3. Hukuk Dairesinin yerleşik içtihatları uyarınca talebimizin kabulünü arz ederiz.',
    ],
  },
  {
    id: 'ceza',
    label: 'Ceza',
    courtTitle: 'İSTANBUL CUMHURİYET BAŞSAVCILIĞINA',
    plaintiff: 'Müşteki: Selin Aydın',
    defendant: 'Şüpheli: Belirlenecek Failler',
    attorney: 'Av. Can Öztürk — İstanbul Barosu',
    subject: 'TCK m. 158 kapsamında nitelikli dolandırıcılık suçundan şikayet dilekçesidir.',
    bodyLines: [
      '1. Müvekkil adına sahte ticari kayıtlar kullanılarak haksız menfaat temin edilmiştir.',
      '2. Banka dekontları, HTS ve IP kayıtlarının ivedilikle celbi ile kamu davası açılmasını talep ederiz.',
    ],
  },
  {
    id: 'icra',
    label: 'İcra',
    courtTitle: 'İSTANBUL 14. İCRA MÜDÜRLÜĞÜNE',
    plaintiff: 'Borçlu: Vera Tekstil Ltd. Şti.',
    defendant: 'Alacaklı: Delta Tedarik A.Ş.',
    attorney: 'Av. Burak Şahin — İstanbul Barosu',
    subject: '2024/8912 E. sayılı ilamsız takipte borca ve ferilerine itirazdır (İİK m. 62).',
    bodyLines: [
      '1. Örnek 7 ödeme emri tarafımıza tebliğ edilmiş olup yasal 7 günlük süre içinde itiraz ederiz.',
      '2. Takibe dayanak faturalar ödenmiş olduğundan İİK m. 66 gereğince takibin durdurulmasını talep ederiz.',
    ],
  },
  {
    id: 'is',
    label: 'İş Hukuku',
    courtTitle: 'ANKARA İŞ MAHKEMESİNE',
    plaintiff: 'Zeynep Arslan',
    defendant: 'Anadolu Lojistik A.Ş.',
    attorney: 'Av. Deniz Kaya — Ankara Barosu',
    subject: 'Feshin geçersizliğinin tespiti ve işe iade talebidir (4857 s. K. m. 18-21).',
    bodyLines: [
      '1. Müvekkilin iş sözleşmesi geçerli neden olmaksızın ve savunması alınmadan feshedilmiştir.',
      '2. Boşta geçen 4 aylık ücret ile işe başlatmama tazminatının hüküm altına alınmasını talep ederiz.',
    ],
  },
  {
    id: 'tuketici',
    label: 'Tüketici',
    courtTitle: 'İZMİR TÜKETİCİ MAHKEMESİNE',
    plaintiff: 'Kemal Arıkan',
    defendant: 'Kuzey Otomotiv A.Ş.',
    attorney: 'Av. Tolga Taşlı — İzmir Barosu',
    subject: '6502 s. Kanun m. 11 uyarınca ayıplı malın bedel iadesi talebidir.',
    bodyLines: [
      '1. Satın alınan araçta teslimden itibaren ilk 6 ay içinde gizli ayıp ortaya çıkmıştır.',
      '2. Sözleşmeden dönme ve güncel bedel iadesi seçimlik hakkımızın kabulünü arz ederiz.',
    ],
  },
];

export const CORPORATE_CARDS: CorporateCard[] = [
  {
    id: 'sozlesme-odasi',
    title: 'Sözleşme Odası',
    description:
      'Karşı taraf taslağını standartlarınıza göre yapay zeka ile inceleyin; kırmızı çizgileri tek tıkla düzeltin, onaya sunun.',
    bullets: [
      'Madde bazlı kırmızı/sarı/yeşil risk taraması',
      'Müzakere ve onaya hazır revizyon taslağı',
      'Onaylanan madde kütüphanesi',
    ],
    iconKey: 'room',
  },
  {
    id: 'sozlesme-yonetimi',
    title: 'Sözleşme Yönetimi & Takip',
    description:
      'Tüm sözleşmeleri tek depoda; fesih-ihtar son günü hesaplama, süre bitmeden hatırlatma gelir.',
    bullets: [
      'Bitişten önce 90 / 60 / 30 gün hatırlatma',
      'Otomatik yenileme ve süre dolumu uyarısı',
      'Sorumlu kişi ve belge bağlantısı',
    ],
    iconKey: 'lifecycle',
  },
  {
    id: 'hukuk-birimi-modu',
    title: 'Şirket Hukuk Birimi Modu',
    description:
      'Yapay zekayı kendi dosya akışınızla ekip olarak yönetin; üye bazlı kullanım limiti ve rol yetkileri tek yerde.',
    bullets: [
      'Yönetici & üye rol bazlı erişim',
      'Ekip aktiviteleri ve denetim kaydı',
      'Üye bazlı aylık kullanım limiti',
    ],
    iconKey: 'department',
  },
  {
    id: 'hukuk-api',
    title: 'Hukuk API',
    description:
      'Emsal arama, kaynaklı hukuki yanıt ve sözleşme risk incelemesini ERP ve iç portallarınıza bağlayın.',
    bullets: [
      'REST + JSON, yaygın entegrasyon anahtarları',
      'Sözleşme inceleme yapılandırılmış çıktı',
      'Panelle aynı kullanım bakiyesi',
    ],
    iconKey: 'api',
  },
];

export const SECURITY_CARDS: SecurityCard[] = [
  {
    title: 'AB Sunucuları (Frankfurt)',
    description: 'Verileriniz KVKK uyumlu olarak Avrupa’da barındırılır.',
    iconKey: 'eu',
  },
  {
    title: 'Uçtan Uca Şifreleme',
    description: 'Veriler aktarımda ve depolamada şifrelenir.',
    iconKey: 'encryption',
  },
  {
    title: 'Sözleşme Vault',
    description: 'T.C. kimlik ve hassas veriler ayrı kasada şifreli tutulur.',
    iconKey: 'vault',
  },
  {
    title: 'Sıfır-Veri Gizlilik (AI)',
    description: 'Her büro yalnızca kendi verisine erişir; modeller eğitilmez.',
    iconKey: 'zero',
  },
  {
    title: 'ISO 27001',
    description: 'Bilgi güvenliği yönetim standardına uygun altyapı.',
    iconKey: 'iso',
  },
  {
    title: 'Kaynak İzlenebilirliği',
    description: 'Her AI iddiası kaynağa bağlanır ve denetlenebilir.',
    iconKey: 'trace',
  },
];

export const STAT_BOXES: StatBox[] = [
  { value: '11 milyon+', label: 'Emsal Karar & İçtihat' },
  { value: '4.465+', label: 'Güncel Kanun & Mevzuat' },
  { value: '812+', label: 'Resmi Dilekçe Şablonu' },
  { value: '11', label: 'Modül & Araç' },
  { value: '81,1%', label: 'Zaman Tasarrufu' },
];

export const TESTIMONIAL_CARDS: TestimonialCard[] = [
  {
    id: 'sehnaz',
    initials: 'Ş',
    name: 'Av. Şehnaz Uğur',
    role: 'Avukat',
    quote:
      'Dilekçe hazırlama sürem %70 kısaldı. Emsal kararları kaynak gösteriyor, aklımda soru işareti kalmıyor.',
  },
  {
    id: 'ihsan',
    initials: 'İ',
    name: 'Av. İhsan Berat Karakaya',
    role: 'Avukat',
    quote:
      'Sesli sekreter sayesinde duruşma ve randevularımı araba kullanırken bile ekliyorum.',
  },
  {
    id: 'tolga',
    initials: 'T',
    name: 'Av. Tolga Taşlı',
    role: 'Avukat',
    quote:
      'Emsal karar araması dakikalar yerine saniyeler sürüyor. Dilekçe çıktıları mahkeme formatında, tek tıkla UDF.',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  { capability: 'İçtihat & mevzuat veritabanı', separateCost: '₺1.500' },
  { capability: 'Hukuk AI asistan aboneliği', separateCost: '₺900' },
  { capability: 'Resmi dilekçe şablon paketi', separateCost: '₺400' },
  { capability: 'Sesli sekreter / santral', separateCost: '₺600' },
  { capability: 'Takvim & müvekkil CRM', separateCost: '₺700' },
  { capability: 'Büro muhasebe yazılımı', separateCost: '₺600' },
  { capability: 'Belge OCR & analiz aracı', separateCost: '₺500' },
  { capability: 'Hukuki içtihat botu', separateCost: '₺800' },
];

export const PRICING_CARDS: PlanCard[] = [
  {
    id: 'baslangic',
    name: 'Başlangıç',
    price: '₺1.900',
    period: '/ay',
    subtitle: 'Bireysel avukatlar için',
    features: [
      'Tüm AI hukuk modülleri',
      'Sekreter asistanı',
      'Aylık 500 kullanım',
      'Dilekçe & sözleşme üretimi',
    ],
    ctaText: 'Demo Talep Et',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '₺3.900',
    period: '/ay',
    subtitle: 'Tüm özellikler — tek kullanıcı',
    popular: true,
    features: [
      'Başlangıç’taki her şey',
      'Müvekkil & muhasebe yönetimi',
      'UYAP entegrasyonu',
      'SMS & WhatsApp hatırlatma',
      'Aylık 1.500 kullanım',
    ],
    ctaText: 'Demo Talep Et',
  },
  {
    id: 'buro',
    name: 'Büro',
    price: '₺6.900',
    period: '/ay',
    subtitle: 'Hukuk büroları — ekip çalışması',
    features: [
      'Pro’daki her şey',
      'Ekip: 10 kullanıcı',
      'Ortak ofis kütüphanesi',
      'Aylık 5.000 kullanım',
      'Sınırsız CRM',
    ],
    ctaText: 'Demo Talep Et',
  },
  {
    id: 'kurumsal',
    name: 'Kurumsal',
    price: 'Teklif Al',
    period: '',
    subtitle: 'Büyük ekipler & özel ihtiyaçlar',
    features: [
      'Sınırsız kullanıcı',
      'Entegrasyon & eğitim',
      'Dedicated hesap yöneticisi',
      'SLA garantisi',
    ],
    ctaText: 'Teklif Al',
  },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    question: 'Lawwit nedir?',
    answer:
      'Lawwit, Türk hukukuna göre eğitilmiş yapay zeka tabanlı bir hukuk platformudur. Dilekçe hazırlama, emsal karar arama, risk analizi, sesli sekreter, takvim, müvekkil ve muhasebe yönetimini tek platformda sunar.',
  },
  {
    question: 'Verilerim güvende mi?',
    answer:
      'Evet. Tüm verileriniz KVKK uyumlu olarak AB (Frankfurt) sunucularında uçtan uca şifrelenerek saklanır ve yapay zeka modellerini eğitmek için kullanılmaz.',
  },
  {
    question: 'Yapay zeka bilgi uyduruyor mu?',
    answer:
      'Hayır. 6 aşamalı Derin Analiz mimarisindeki Kaynak Doğrulama (grounding) katmanı her hukuki iddiayı doğrudan Yargıtay, Danıştay kararlarına ve güncel kanun maddelerine bağlar.',
  },
  {
    question: 'Demo nasıl işler?',
    answer:
      'Demo talebinizin ardından ekibimiz büronuzun çalışma alanına özel 25 dakikalık canlı bir oturum planlar; dilerseniz kendi örnek dosyalarınız üzerinde platformu birlikte test edersiniz.',
  },
  {
    question: 'Hangi dosya formatlarını destekler?',
    answer:
      'PDF, taranmış görseller (OCR), Word (.docx), UDF ve ses dosyaları desteklenir. Ürettiğiniz dilekçeleri doğrudan UYAP uyumlu .UDF, .DOCX veya PDF olarak indirebilirsiniz.',
  },
  {
    question: 'Lawwit şirket hukuk departmanları için uygun mu?',
    answer:
      'Evet. Sözleşme Odası, Sözleşme Yönetimi & Takip, Şirket Hukuk Birimi Modu ve Hukuk API modülleri doğrudan kurum içi hukuk departmanları için geliştirilmiştir.',
  },
  {
    question: 'Yapay zeka ile sözleşme imzalayabilir miyim?',
    answer:
      'Sözleşmelerinizi yapay zeka ile inceleyip onay sürecinden geçirdikten sonra e-imza ve kurum içi onay akışlarınıza hazır nihai belge olarak dışa aktarabilirsiniz.',
  },
  {
    question: 'İstediğim zaman iptal edebilir miyim?',
    answer:
      'Evet. Aylık aboneliklerde taahhüt bulunmaz; panel ayarlarından dilediğiniz zaman plan değişikliği yapabilir veya aboneliğinizi iptal edebilirsiniz.',
  },
];
