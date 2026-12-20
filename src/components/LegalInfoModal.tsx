import { useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

export type LegalDocKey = 'gizlilik' | 'kvkk' | 'kullanim' | 'cerez';

interface LegalDocContent {
  title: string;
  subtitle: string;
  sections: { heading: string; body: string }[];
}

const LEGAL_DOCS: Record<LegalDocKey, LegalDocContent> = {
  gizlilik: {
    title: 'Gizlilik Politikası',
    subtitle: 'Hukuk&Adliye Huk. Teknol. Tic. Ltd. Şti. — Lawwit.ai',
    sections: [
      {
        heading: '1. Veri Gizliliği ve Sıfır-Eğitim İlkesi',
        body: 'Avukatlar ve hukuk büroları tarafından sisteme yüklenen dava dosyaları, dilekçeler, sözleşmeler ve müvekkil kayıtları yalnızca ilgili büronun çalışma alanı içinde işlenir; hiçbir yapay zeka modelinin eğitiminde kullanılmaz.',
      },
      {
        heading: '2. Barındırma ve Şifreleme',
        body: 'Tüm veriler AB (Frankfurt) veri merkezlerinde aktarım sırasında TLS 1.3, depolamada ise AES-256 standardı ile şifrelenerek saklanır.',
      },
      {
        heading: '3. Üçüncü Taraflarla Paylaşım',
        body: 'Kullanıcı verileri açık hukuki zorunluluklar dışında üçüncü kişi veya kurumlarla paylaşılmaz, satılmaz ve reklam amacıyla işlenmez.',
      },
    ],
  },
  kvkk: {
    title: 'KVKK Aydınlatma Metni',
    subtitle: '6698 Sayılı Kişisel Verilerin Korunması Kanunu Kapsamında',
    sections: [
      {
        heading: '1. Veri Sorumlusu',
        body: 'Kişisel verileriniz, veri sorumlusu sıfatıyla Hukuk&Adliye Huk. Teknol. Tic. Ltd. Şti. (İstanbul, Türkiye) tarafından 6698 sayılı KVKK hükümlerine uygun olarak işlenmektedir.',
      },
      {
        heading: '2. İşleme Amaçları ve Hukuki Sebep',
        body: 'Kimlik, iletişim ve mesleki hesap bilgileriniz; abonelik sözleşmesinin kurulması ve ifası, destek taleplerinin yanıtlanması ve bilgi güvenliği süreçlerinin yürütülmesi amaçlarıyla işlenir.',
      },
      {
        heading: '3. İlgili Kişi Hakları (KVKK m. 11)',
        body: 'KVKK m. 11 uyarınca verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini talep etme haklarınızı 0212 988 13 30 numaralı destek hattı veya kayıtlı iletişim kanallarımız üzerinden kullanabilirsiniz.',
      },
    ],
  },
  kullanim: {
    title: 'Kullanım Şartları',
    subtitle: 'Lawwit.ai Platform ve Abonelik Koşulları',
    sections: [
      {
        heading: '1. Hizmetin Kapsamı ve Mesleki Sorumluluk',
        body: 'Lawwit.ai, avukatların ve hukuk departmanlarının araştırma, taslak oluşturma ve büro yönetimi süreçlerini hızlandıran yapay zeka destekli bir hukuk işletim sistemidir. Üretilen her taslak ve analiz, nihai kullanım öncesinde yetkili hukukçu incelemesine tabidir.',
      },
      {
        heading: '2. Abonelik ve İptal',
        body: 'Aylık aboneliklerde taahhüt bulunmaz; kullanıcılar hesap ayarlarından plan değişikliği yapabilir veya aboneliklerini diledikleri dönem sonunda sonlandırabilirler.',
      },
      {
        heading: '3. Fikri Mülkiyet',
        body: 'Platform yazılımı, arayüz bileşenleri ve marka unsurları Hukuk&Adliye Huk. Teknol. Tic. Ltd. Şti.’ye aittir. Kullanıcıların oluşturduğu dilekçe ve belgeler üzerindeki tüm haklar ilgili kullanıcıya aittir.',
      },
    ],
  },
  cerez: {
    title: 'Çerez Politikası',
    subtitle: 'Zorunlu ve İşlevsel Çerez Bilgilendirmesi',
    sections: [
      {
        heading: '1. Zorunlu Oturum Çerezleri',
        body: 'Platformun güvenli şekilde çalışması, oturum doğrulaması ve yetkilendirme kontrolleri için yalnızca temel zorunlu teknik çerezler kullanılır.',
      },
      {
        heading: '2. Tercih ve Performans',
        body: 'Arayüz dili ve erişilebilirlik tercihlerinizi korumak amacıyla tarayıcı içi depolama kullanılabilir; üçüncü taraf reklam takipçileri çalıştırılmaz.',
      },
      {
        heading: '3. Çerez Yönetimi',
        body: 'Tarayıcı ayarlarınız üzerinden çerezleri dilediğiniz zaman silebilir veya engelleyebilirsiniz.',
      },
    ],
  },
};

interface LegalInfoModalProps {
  docKey: LegalDocKey | null;
  onClose: () => void;
}

export default function LegalInfoModal({ docKey, onClose }: LegalInfoModalProps) {
  useEffect(() => {
    if (!docKey) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [docKey, onClose]);

  if (!docKey) return null;

  const doc = LEGAL_DOCS[docKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07182F]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl bg-white rounded-[12px] border border-[#E1E8F0] shadow-xl overflow-hidden max-h-[88dvh] flex flex-col">
        <div className="px-6 py-5 border-b border-[#E1E8F0] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg bg-[#F5F7FA] border border-[#E1E8F0] text-[#2165D5] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="legal-modal-title" className="text-[18px] font-bold text-[#07182F]">
                {doc.title}
              </h2>
              <p className="text-[12.5px] text-[#64748B] mt-0.5">{doc.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="w-9 h-9 rounded-md flex items-center justify-center text-[#64748B] hover:bg-[#F5F7FA] hover:text-[#142239] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto">
          {doc.sections.map((section) => (
            <div key={section.heading}>
              <h3 className="text-[15px] font-semibold text-[#142239]">{section.heading}</h3>
              <p className="mt-1.5 text-[14px] text-[#64748B] leading-[1.65]">{section.body}</p>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 bg-[#F5F7FA] border-t border-[#E1E8F0] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-10 px-5 text-[14px] font-medium text-white bg-[#07182F] hover:bg-[#102846] rounded-lg transition-colors cursor-pointer"
          >
            Anladım
          </button>
        </div>
      </div>
    </div>
  );
}
