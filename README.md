# Sport Center - React

Sport Center fitness merkezi web sitesinin React ile yeniden yapılandırılmış versiyonu.

## Proje Hakkında

Bu proje, orijinal HTML/CSS/JS tabanlı Sport Center web sitesinin React kütüphanesi kullanılarak modern bir yapıya dönüştürülmüş halidir. Her section ayrı bir component olarak ele alınmış ve her section component'i en az 3 alt component içerecek şekilde tasarlanmıştır.

## Teknolojiler

- **React 18** - UI kütüphanesi
- **Vite** - Build tool ve development server
- **React Router DOM** - Sayfa yönlendirme
- **CSS3** - Styling

## Kurulum

```bash
# Proje dizinine gidin
cd sport-center-react

# Bağımlılıkları yükleyin
npm install

# Development server'ı başlatın
npm run dev

# Production build oluşturun
npm run build
```

## Proje Yapısı

```
sport-center-react/
├── src/
│   ├── assets/
│   │   └── images/              # Tüm görseller
│   ├── components/
│   │   ├── Navbar/              # Navigation bar
│   │   │   ├── Logo.jsx
│   │   │   ├── NavLinks.jsx
│   │   │   ├── JoinButton.jsx
│   │   │   ├── HamburgerMenu.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.css
│   │   ├── Hero/                # Hero section
│   │   │   ├── HeroBadge.jsx
│   │   │   ├── HeroContent.jsx
│   │   │   ├── HeroButtons.jsx
│   │   │   ├── Hero.jsx
│   │   │   └── Hero.css
│   │   ├── Stats/               # İstatistikler
│   │   │   ├── StatCard.jsx
│   │   │   ├── StatsContainer.jsx
│   │   │   ├── SectionHeader.jsx
│   │   │   ├── Stats.jsx
│   │   │   └── Stats.css
│   │   ├── Classes/             # Sınıflar
│   │   │   ├── ClassTabs.jsx
│   │   │   ├── ClassInfo.jsx
│   │   │   ├── ClassImage.jsx
│   │   │   ├── ClassContent.jsx
│   │   │   ├── Classes.jsx
│   │   │   └── Classes.css
│   │   ├── BMICalculator/       # BMI Hesaplayıcı
│   │   │   ├── BMIInputGroup.jsx
│   │   │   ├── BMIForm.jsx
│   │   │   ├── BMIScale.jsx
│   │   │   ├── BMIResult.jsx
│   │   │   ├── BMICalculator.jsx
│   │   │   └── BMICalculator.css
│   │   ├── Trainers/            # Eğitmenler
│   │   │   ├── TrainerImage.jsx
│   │   │   ├── TrainerInfo.jsx
│   │   │   ├── TrainerCard.jsx
│   │   │   ├── Trainers.jsx
│   │   │   └── Trainers.css
│   │   ├── Purchase/            # Ürünler
│   │   │   ├── ProductImage.jsx
│   │   │   ├── ProductPrice.jsx
│   │   │   ├── AddToCartButton.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── CartNotification.jsx
│   │   │   ├── Purchase.jsx
│   │   │   └── Purchase.css
│   │   ├── Reviews/             # Müşteri yorumları
│   │   │   ├── ReviewerImage.jsx
│   │   │   ├── ReviewerInfo.jsx
│   │   │   ├── ReviewText.jsx
│   │   │   ├── ReviewCard.jsx
│   │   │   ├── Reviews.jsx
│   │   │   └── Reviews.css
│   │   ├── Contact/             # İletişim
│   │   │   ├── ContactInfo.jsx
│   │   │   ├── ContactForm.jsx
│   │   │   ├── ContactMap.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── Contact.css
│   │   └── Footer/              # Footer
│   │       ├── FooterBrand.jsx
│   │       ├── FooterLinks.jsx
│   │       ├── FooterCopyright.jsx
│   │       ├── Footer.jsx
│   │       └── Footer.css
│   ├── pages/
│   │   ├── Home/                # Ana sayfa
│   │   │   ├── Home.jsx
│   │   │   └── index.js
│   │   └── JoinUs/              # Kayıt sayfası
│   │       ├── PersonalInfoForm.jsx
│   │       ├── MembershipSelection.jsx
│   │       ├── AdditionalOptions.jsx
│   │       ├── BenefitsSection.jsx
│   │       ├── SuccessMessage.jsx
│   │       ├── JoinUs.jsx
│   │       ├── JoinUs.css
│   │       └── index.js
│   ├── App.jsx                  # Ana uygulama
│   ├── App.css
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global stiller
├── index.html
├── package.json
└── README.md
```

## Component Yapısı

Her section component'i en az 3 alt component içerir:

| Section | Alt Component'ler |
|---------|-------------------|
| **Navbar** | Logo, NavLinks, JoinButton, HamburgerMenu |
| **Hero** | HeroBadge, HeroContent, HeroButtons |
| **Stats** | StatCard, StatsContainer, SectionHeader |
| **Classes** | ClassTabs, ClassInfo, ClassImage, ClassContent |
| **BMICalculator** | BMIInputGroup, BMIForm, BMIScale, BMIResult |
| **Trainers** | TrainerImage, TrainerInfo, TrainerCard |
| **Purchase** | ProductImage, ProductPrice, AddToCartButton, ProductCard, CartNotification |
| **Reviews** | ReviewerImage, ReviewerInfo, ReviewText, ReviewCard |
| **Contact** | ContactInfo, ContactForm, ContactMap |
| **Footer** | FooterBrand, FooterLinks, FooterCopyright |
| **JoinUs Page** | PersonalInfoForm, MembershipSelection, AdditionalOptions, BenefitsSection, SuccessMessage |

## Özellikler

### Korunan İşlevsellik
- ✅ Scroll ile navbar renk değişimi
- ✅ Mobil responsive hamburger menü
- ✅ Tab ile sınıf filtreleme sistemi
- ✅ BMI hesaplayıcı (görsel indikatör ile)
- ✅ İstatistik sayaç animasyonu (Intersection Observer)
- ✅ Sepete ekleme bildirimi
- ✅ Smooth scroll navigasyon
- ✅ Form validasyonları
- ✅ Responsive tasarım (mobil uyumlu)
- ✅ Google Maps entegrasyonu

### Sayfalar
- **Ana Sayfa (/)** - Tüm section'ları içeren landing page
- **Kayıt Sayfası (/join-us)** - Üyelik kayıt formu

## Renk Paleti

| Renk | Hex Kodu | Kullanım |
|------|----------|----------|
| Primary Blue | `#355592` | Ana renk, navbar, başlıklar |
| Accent Orange | `#F5A623` | Butonlar, vurgular |
| Light Blue BG | `#EEF8FB` | Arka plan |
| Dark Blue | `#2a4373` | Hover durumları |

## Responsive Breakpoints

- **Desktop**: > 992px
- **Tablet**: 768px - 992px
- **Mobile**: < 768px

## Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint kontrolü
npm run lint
```

## Lisans

Bu proje eğitim amaçlı hazırlanmıştır.
