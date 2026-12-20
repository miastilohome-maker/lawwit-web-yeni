interface HesaplamaIconProps {
  route: string;
}

export default function HesaplamaIcon({ route }: HesaplamaIconProps) {
  return (
    <span
      className="shrink-0 w-[52px] h-[52px] rounded-[10px] bg-gradient-to-br from-[#F5F8FD] to-[#EAF1FB] border border-[#D4E2F4] flex items-center justify-center text-[#07182F] group-hover:border-[#2165D5]/60 group-hover:from-[#EDF4FF] group-hover:to-[#DFEBFD] transition-colors"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 28 28"
        fill="none"
        className="w-[24px] h-[24px]"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* 1. İnfaz Süresi Hesaplama — Kum saati & tahliye dönüm noktası */}
        {route === '/hesaplama/infaz-suresi' && (
          <>
            <path d="M7.5 4.5H20.5M7.5 23.5H20.5" stroke="#07182F" strokeWidth="1.8" />
            <path
              d="M9 4.5V8.2C9 10.6 11.4 12.6 14 14C16.6 12.6 19 10.6 19 8.2V4.5"
              stroke="#07182F"
              strokeWidth="1.7"
            />
            <path
              d="M9 23.5V19.8C9 17.4 11.4 15.4 14 14C16.6 15.4 19 17.4 19 19.8V23.5"
              stroke="#07182F"
              strokeWidth="1.7"
            />
            <path d="M11.2 21H16.8L14 17.6L11.2 21Z" fill="#2165D5" />
            <circle cx="14" cy="9.2" r="1.4" fill="#77A9F8" />
          </>
        )}

        {/* 2. Miras Saklı Pay Hesaplama — Zümre pay ağaç diyagramı */}
        {route === '/hesaplama/miras-sakli-pay' && (
          <>
            <rect x="10.5" y="4" width="7" height="5" rx="1.4" fill="#2165D5" />
            <path d="M14 9V14M6.5 14H21.5M6.5 14V18M14 14V18M21.5 14V18" stroke="#07182F" strokeWidth="1.7" />
            <rect x="4" y="18" width="5" height="5" rx="1.2" stroke="#07182F" strokeWidth="1.6" fill="#FFFFFF" />
            <rect x="11.5" y="18" width="5" height="5" rx="1.2" stroke="#2165D5" strokeWidth="1.6" fill="#DBEAFE" />
            <rect x="19" y="18" width="5" height="5" rx="1.2" stroke="#07182F" strokeWidth="1.6" fill="#FFFFFF" />
          </>
        )}

        {/* 3. Yerel Mahkeme - Hukuk Harç Hesaplama — Tokmak & TL */}
        {route === '/hesaplama/yerel-mahkeme-harc' && (
          <>
            <path d="M13.5 5.5L20 12L17.2 14.8L10.7 8.3L13.5 5.5Z" fill="#2165D5" fillOpacity="0.18" stroke="#07182F" strokeWidth="1.7" />
            <path d="M12.5 10.5L6 17" stroke="#07182F" strokeWidth="1.9" />
            <path d="M5 22H17" stroke="#07182F" strokeWidth="1.8" />
            <path d="M21 15.5V22.5M19 18.2L23 17M19 20.5L23 19.3" stroke="#2165D5" strokeWidth="1.7" />
          </>
        )}

        {/* 4. Bölge Adliye Mahkemesi (İstinaf) — Çift katmanlı istinaf sütunları & yükselen ok */}
        {route === '/hesaplama/bam-istinaf-harc' && (
          <>
            <path d="M5 10.5L14 5L23 10.5H5Z" fill="#2165D5" fillOpacity="0.16" stroke="#07182F" strokeWidth="1.7" />
            <path d="M7.5 13.5V20.5M12 13.5V20.5M16 13.5V20.5" stroke="#07182F" strokeWidth="1.7" />
            <path d="M5 22.5H18" stroke="#07182F" strokeWidth="1.8" />
            <path d="M21.5 22V14.5M19 17L21.5 14.5L24 17" stroke="#2165D5" strokeWidth="1.8" />
          </>
        )}

        {/* 5. Yargıtay - Hukuk Harç Hesaplama — Yüksek yargı terazisi & kalkan */}
        {route === '/hesaplama/yargitay-harc' && (
          <>
            <path d="M14 4.5V22.5M9.5 22.5H18.5" stroke="#07182F" strokeWidth="1.8" />
            <path d="M6.5 9.5H21.5" stroke="#2165D5" strokeWidth="1.9" />
            <path d="M6.5 9.5L4.5 15.2C5.4 16.4 7.6 16.4 8.5 15.2L6.5 9.5Z" fill="#DBEAFE" stroke="#07182F" strokeWidth="1.5" />
            <path d="M21.5 9.5L19.5 15.2C20.4 16.4 22.6 16.4 23.5 15.2L21.5 9.5Z" fill="#DBEAFE" stroke="#07182F" strokeWidth="1.5" />
            <circle cx="14" cy="6.2" r="1.6" fill="#2165D5" />
          </>
        )}

        {/* 6. İdare Mahkemesi - Harç Hesaplama — İdari işlem belgesi & onay mührü */}
        {route === '/hesaplama/idare-mahkemesi-harc' && (
          <>
            <path d="M7 4.5H17.5L21 8V23.5H7V4.5Z" fill="#FFFFFF" stroke="#07182F" strokeWidth="1.7" />
            <path d="M17.5 4.5V8H21" stroke="#07182F" strokeWidth="1.5" />
            <path d="M10 11.5H18M10 15H15.5" stroke="#07182F" strokeWidth="1.6" />
            <circle cx="17" cy="19" r="3" fill="#2165D5" />
            <path d="M15.8 19L16.7 19.9L18.3 18.2" stroke="#FFFFFF" strokeWidth="1.4" />
          </>
        )}

        {/* 7. Bölge İdare Mahkemesi - Harç Hesaplama — İdari kalkan & kademeli inceleme */}
        {route === '/hesaplama/bim-harc' && (
          <>
            <path
              d="M14 4.5L22 7.8V14.2C22 19 18.6 22.4 14 24C9.4 22.4 6 19 6 14.2V7.8L14 4.5Z"
              fill="#2165D5"
              fillOpacity="0.12"
              stroke="#07182F"
              strokeWidth="1.7"
            />
            <path d="M10.5 12H17.5M10.5 15.5H15.5" stroke="#2165D5" strokeWidth="1.8" />
            <circle cx="17.2" cy="15.5" r="1.1" fill="#07182F" />
          </>
        )}

        {/* 8. Vergi Mahkemesi - Harç Hesaplama — Mali oran (%) & hesap çerçevesi */}
        {route === '/hesaplama/vergi-mahkemesi-harc' && (
          <>
            <rect x="5" y="5" width="18" height="18" rx="3.5" fill="#FFFFFF" stroke="#07182F" strokeWidth="1.7" />
            <path d="M9.5 18.5L18.5 9.5" stroke="#2165D5" strokeWidth="1.9" />
            <circle cx="10.2" cy="10.2" r="2.1" fill="#DBEAFE" stroke="#07182F" strokeWidth="1.5" />
            <circle cx="17.8" cy="17.8" r="2.1" fill="#DBEAFE" stroke="#2165D5" strokeWidth="1.5" />
          </>
        )}

        {/* 9. Danıştay Dairesi - Harç Hesaplama — Yüksek idari yargı kubbesi & daire yıldızı */}
        {route === '/hesaplama/danistay-harc' && (
          <>
            <path d="M7.5 13C7.5 9.2 10.4 6.5 14 6.5C17.6 6.5 20.5 9.2 20.5 13H7.5Z" fill="#2165D5" fillOpacity="0.18" stroke="#07182F" strokeWidth="1.7" />
            <path d="M14 4V6.5" stroke="#2165D5" strokeWidth="1.8" />
            <path d="M8.5 13V20.5M14 13V20.5M19.5 13V20.5" stroke="#07182F" strokeWidth="1.7" />
            <path d="M5.5 22.5H22.5" stroke="#07182F" strokeWidth="1.9" />
          </>
        )}

        {/* 10. Vekalet Ücreti Hesaplama — Avukat çantası & kademeli AAÜT dilim çizgileri */}
        {route === '/hesaplama/vekalet-ucreti' && (
          <>
            <rect x="4.5" y="9" width="19" height="13.5" rx="2.5" fill="#FFFFFF" stroke="#07182F" strokeWidth="1.7" />
            <path d="M10.5 9V7C10.5 6.2 11.2 5.5 12 5.5H16C16.8 5.5 17.5 6.2 17.5 7V9" stroke="#07182F" strokeWidth="1.7" />
            <path d="M4.5 14.5H23.5" stroke="#07182F" strokeWidth="1.5" />
            <rect x="12" y="13" width="4" height="3.2" rx="0.8" fill="#2165D5" />
            <path d="M8.5 19H11.5M16.5 19H19.5" stroke="#77A9F8" strokeWidth="1.7" />
          </>
        )}

        {/* 11. Arabuluculuk Tarifesi — İki tarafı uzlaştıran köprü & denge halkası */}
        {route === '/hesaplama/arabuluculuk-tarifesi' && (
          <>
            <circle cx="8" cy="14" r="3.2" fill="#FFFFFF" stroke="#07182F" strokeWidth="1.7" />
            <circle cx="20" cy="14" r="3.2" fill="#FFFFFF" stroke="#07182F" strokeWidth="1.7" />
            <path d="M11.2 14H16.8" stroke="#2165D5" strokeWidth="2" />
            <path d="M9.5 9.2C11.2 6.8 16.8 6.8 18.5 9.2" stroke="#2165D5" strokeWidth="1.7" />
            <path d="M9.5 18.8C11.2 21.2 16.8 21.2 18.5 18.8" stroke="#77A9F8" strokeWidth="1.7" />
          </>
        )}

        {/* 12. Makbuz Hesaplama — e-SMM tırtıklı serbest meslek makbuzu */}
        {route === '/hesaplama/makbuz' && (
          <>
            <path
              d="M7.5 4.5H20.5V23L18 21.2L15.5 23L14 21.5L12.5 23L10 21.2L7.5 23V4.5Z"
              fill="#FFFFFF"
              stroke="#07182F"
              strokeWidth="1.7"
            />
            <path d="M10.5 9.5H17.5M10.5 13H17.5" stroke="#07182F" strokeWidth="1.6" />
            <path d="M10.5 16.8H14.5" stroke="#2165D5" strokeWidth="1.8" />
            <circle cx="17" cy="16.8" r="1.2" fill="#2165D5" />
          </>
        )}
      </svg>
    </span>
  );
}
