"use client";

import { useEffect } from "react";
import Image from "@/components/ui/image";
import { FooterSection } from "@/components/sections/footer-section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionOverline } from "@/components/ui/section-overline";
import { navigateToRoute, openContactModal } from "@/lib/routes";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Compass,
  Cookie,
  Flame,
  Globe,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  Tag,
  UtensilsCrossed,
} from "lucide-react";

interface VitagreenPageProps {
  onBackToHome?: () => void;
}

const PRODUCT_RANGE = [
  {
    num: "01",
    code: "Ground",
    title: "1. Ground Spices",
    desc: "A range of finely processed spices used to add flavour, colour, and aroma to traditional and contemporary dishes.",
    icon: Flame,
    accent: "#F37021",
  },
  {
    num: "02",
    code: "Blended",
    title: "2. Blended Spices",
    desc: "Carefully formulated spice blends that bring together complementary ingredients to create distinctive flavours for different cuisines and recipes.",
    icon: Sparkles,
    accent: "#008744",
  },
  {
    num: "03",
    code: "Instant",
    title: "3. Instant Food Mixes",
    desc: "Convenient food preparation mixes designed to help consumers prepare popular dishes with less preparation time.",
    icon: UtensilsCrossed,
    accent: "#0284C7",
  },
  {
    num: "04",
    code: "Snacks",
    title: "4. Snacks",
    desc: "A selection of snack products inspired by Indian food traditions and flavour preferences.",
    icon: Cookie,
    accent: "#E31E24",
  },
];

const QUALITY_PILLARS = [
  {
    title: "Authentic Indian Flavours",
    desc: "Products inspired by India's diverse culinary traditions.",
    icon: Sparkles,
    accent: "#F37021",
  },
  {
    title: "Product Variety",
    desc: "Ground spices, blended spices, instant food mixes, and snacks.",
    icon: UtensilsCrossed,
    accent: "#008744",
  },
  {
    title: "Quality-Focused Manufacturing",
    desc: "Emphasis on consistent product quality and processing standards.",
    icon: ShieldCheck,
    accent: "#0284C7",
  },
  {
    title: "Competitive Pricing",
    desc: "Quality products offered with a focus on value for customers.",
    icon: Tag,
    accent: "#008744",
  },
  {
    title: "Market Reach",
    desc: "Serving customers across domestic and international markets.",
    icon: Globe,
    accent: "#F37021",
  },
];

const FAQS = [
  {
    q: "1. What is Vitagreen?",
    a: "Vitagreen is an Indian spices manufacturer and exporter offering ground spices, blended spices, instant food mixes, and snacks.",
  },
  {
    q: "2. What products does Vitagreen offer?",
    a: "Its product range includes ground spices, blended spices, instant food mixes, and snack products.",
  },
  {
    q: "3. Does Vitagreen offer blended spices?",
    a: "Yes. Blended spices are part of Vitagreen's product portfolio, offering combinations of spices for different culinary applications.",
  },
  {
    q: "4. Does Vitagreen manufacture instant food mixes?",
    a: "Yes. Instant food mixes are included in its product range, providing convenient options for food preparation.",
  },
  {
    q: "5. Does Vitagreen serve international markets?",
    a: "Yes. Vitagreen operates as an Indian spices manufacturer and exporter serving both domestic and international markets. Specific export destinations and shipping specifications can be confirmed directly with our team.",
  },
];

export function VitagreenPage({ onBackToHome }: VitagreenPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title =
      "Vitagreen – Indian Spices Manufacturer & Exporter | Radhe Group";

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      "Vitagreen is an Indian spices manufacturer and exporter offering ground spices, blended spices, instant food mixes, and snacks for domestic and international markets."
    );
  }, []);

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onBackToHome) {
      onBackToHome();
    } else {
      navigateToRoute("home");
    }
  };

  return (
    <div className="w-full min-h-screen bg-white dark:bg-[#070908] text-neutral-900 dark:text-neutral-100 font-sans antialiased selection:bg-[#008744]/20 selection:text-[#008744]">
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 max-w-[1560px] mx-auto py-6 sm:py-10 space-y-14 sm:space-y-20 md:space-y-24">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-xs text-neutral-500 pb-4 border-b border-neutral-200 dark:border-neutral-800"
        >
          <button
            type="button"
            onClick={handleHomeClick}
            className="inline-flex items-center gap-1.5 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#008744]" />
            <span>Back to Home</span>
          </button>
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs">
            <span
              className="hover:text-neutral-900 dark:hover:text-white cursor-pointer"
              onClick={handleHomeClick}
            >
              Home
            </span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span
              className="hover:text-neutral-900 dark:hover:text-white cursor-pointer"
              onClick={() => navigateToRoute("/about-us/#portfolio")}
            >
              Group of Companies
            </span>
            <ChevronRight className="h-3 w-3 text-neutral-400" />
            <span className="text-neutral-900 dark:text-white font-semibold">
              Vitagreen
            </span>
          </div>
        </nav>

        {/* HERO HEADER */}
        <header className="space-y-6 lg:space-y-8">
          <SectionOverline>
            Group of Companies &middot; Indian Spices &amp; Food Exports
          </SectionOverline>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="space-y-2.5">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-black tracking-tight text-neutral-950 dark:text-white leading-[1.08]">
                  Vitagreen –{" "}
                  <span className="bg-gradient-to-r from-[#008744] via-[#F37021] to-[#E31E24] bg-clip-text text-transparent">
                    Indian Spices Manufacturer &amp; Exporter
                  </span>
                </h1>
                <p className="text-base sm:text-lg md:text-xl font-bold text-[#F37021] tracking-tight">
                  Bringing the Authentic Taste of Indian Spices to the World
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base md:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <p>
                  India is globally renowned for its rich culinary heritage, traditional recipes, and diverse range of aromatic spices. Indian spices are appreciated worldwide for their distinctive flavours, natural aromas, and cultural significance.
                </p>

                <p>
                  <strong className="text-neutral-950 dark:text-white font-semibold">
                    Vitagreen
                  </strong>{" "}
                  is an Indian spices manufacturer and exporter offering a diverse range of quality spice products, including ground spices, blended spices, instant food mixes, and snacks.
                </p>

                <p>
                  With a focus on product quality, authentic taste, and competitive pricing, Vitagreen aims to bring the richness of Indian flavours to customers across domestic and international markets.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={openContactModal}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#008744] hover:bg-[#00733a] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#008744]/20 active:scale-95 cursor-pointer"
                >
                  <span>Request Export Inquiry</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateToRoute("about-us")}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-neutral-100 dark:bg-neutral-900 hover:bg-neutral-200 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all border border-neutral-300 dark:border-neutral-700 cursor-pointer"
                >
                  <span>Explore Radhe Group</span>
                </button>
              </div>
            </div>

            {/* Brand Snapshot Card */}
            <aside className="lg:col-span-4 p-6 sm:p-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/50 space-y-6 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Culinary Portfolio
                </span>
                <span className="text-[11px] font-mono text-[#008744] font-bold">
                  India &amp; Global
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-2xl sm:text-3xl font-black text-[#F37021]">
                    04
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">
                    Product Lines
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-xl sm:text-2xl font-black text-[#008744]">
                    Export
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">
                    Global Markets
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-lg sm:text-xl font-black text-neutral-900 dark:text-white leading-tight">
                    Spices
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">
                    Ground &amp; Blended
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
                  <div className="text-lg sm:text-xl font-black text-[#0284C7] leading-tight">
                    Mixes
                  </div>
                  <div className="text-[11px] font-medium text-neutral-500 uppercase mt-0.5">
                    Instant &amp; Snacks
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-orange-50/70 dark:bg-orange-950/25 border border-[#F37021]/25 flex items-start gap-2.5">
                <Award className="h-4 w-4 text-[#F37021] shrink-0 mt-0.5" />
                <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                  Authentic Indian flavours engineered for{" "}
                  <strong className="text-neutral-950 dark:text-white">
                    consistent quality, purity, and competitive export value
                  </strong>
                  .
                </p>
              </div>
            </aside>
          </div>
        </header>

        {/* SECTION 1: OUR PRODUCT RANGE */}
        <section className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-4 border-b border-neutral-200 dark:border-neutral-800">
            <div className="lg:col-span-7 space-y-3">
              <SectionOverline>Spice &amp; Food Categories</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
                Our Product Range
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Vitagreen offers a variety of spice and food products designed to meet different culinary preferences and consumer requirements.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 shadow-lg">
                <Image
                  src="/images/vitagreen-spices.jpg"
                  alt="Authentic Indian ground and blended spices offered by Vitagreen"
                  fill
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs text-white">
                  <span className="font-semibold">
                    Authentic Indian Spices &amp; Blends
                  </span>
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded-full bg-white/15 backdrop-blur-sm">
                    Export Quality
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRODUCT_RANGE.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.num}
                  className="group relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between space-y-4"
                >
                  <span
                    className="pointer-events-none absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
                    style={{ backgroundColor: item.accent }}
                    aria-hidden="true"
                  />

                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <div
                        className="h-10 w-10 rounded-xl flex items-center justify-center"
                        style={{
                          backgroundColor: `${item.accent}18`,
                          color: item.accent,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border"
                        style={{
                          color: item.accent,
                          borderColor: `${item.accent}40`,
                          backgroundColor: `${item.accent}0f`,
                        }}
                      >
                        {item.num} &middot; {item.code}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-neutral-950 dark:text-white leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SECTION 2: OUR FOCUS ON QUALITY */}
        <section className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-3 border-b border-neutral-200 dark:border-neutral-800">
            <div className="space-y-2.5 max-w-3xl">
              <SectionOverline>Processing &amp; Value Standards</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
                Our Focus on Quality
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                At Vitagreen, product quality and customer satisfaction are central to our approach. Our focus includes:
              </p>
            </div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#008744] shrink-0">
              5 Core Pillars
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {QUALITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-5 sm:p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/50 space-y-3 shadow-xs hover:border-[#008744]/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="h-9 w-9 rounded-xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: `${pillar.accent}18`,
                        color: pillar.accent,
                      }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-base font-bold text-neutral-950 dark:text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: GLOBAL HERITAGE & OUR VISION */}
        <section className="relative p-6 sm:p-10 lg:p-12 rounded-2xl sm:rounded-3xl bg-neutral-950 text-white overflow-hidden border border-neutral-800 shadow-2xl">
          <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-[#F37021]/15 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 bg-[#008744]/15 rounded-full blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Culinary Heritage */}
            <div className="lg:col-span-6 space-y-4">
              <SectionOverline tone="light" theme="inverse">
                Global Culinary Identity
              </SectionOverline>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Bringing Indian Culinary Heritage to Global Markets
              </h2>
              <div className="space-y-3.5 text-sm sm:text-base text-neutral-300 leading-relaxed">
                <p>
                  Indian spices are an important part of the country&apos;s food culture and culinary identity. Their distinctive aromas and flavour profiles have created demand across international markets.
                </p>
                <p>
                  Vitagreen aims to share this heritage through its range of spice products and food offerings, combining traditional Indian flavours with the convenience and consistency expected by modern consumers.
                </p>
              </div>
            </div>

            {/* Our Vision */}
            <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-neutral-900/85 border border-neutral-800 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
                  <Compass className="h-4 w-4" />
                  <span>Our Vision</span>
                </div>
                <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
                  Our vision is to strengthen Vitagreen&apos;s presence in the Indian and international food markets by offering quality spice products and food mixes that reflect the richness of Indian culinary heritage.
                </p>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                  Through product development, quality-focused manufacturing, and customer-oriented business practices, we aim to build lasting relationships with consumers and business partners.
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-800 flex items-center gap-2 text-xs font-semibold text-[#F37021]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Consistent Quality · Authentic Taste · Global Reach</span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: FREQUENTLY ASKED QUESTIONS & CTA */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-3 border-b border-neutral-200 dark:border-neutral-800">
            <div className="space-y-2 max-w-2xl">
              <SectionOverline>Product &amp; Export Information</SectionOverline>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-neutral-950 dark:text-white">
                Frequently Asked Questions
              </h2>
            </div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500">
              5 Key Questions
            </span>
          </div>

          <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3">
            {FAQS.map((faq, idx) => (
              <AccordionItem
                key={faq.q}
                value={`faq-${idx}`}
                className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/40 px-5 sm:px-6"
              >
                <AccordionTrigger className="text-left text-sm sm:text-base font-bold text-neutral-950 dark:text-white hover:text-[#008744] py-4 sm:py-5 cursor-pointer">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Bottom Inquiry CTA */}
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-neutral-50 via-white to-orange-50/40 dark:from-neutral-900 dark:via-neutral-950 dark:to-orange-950/20 border border-neutral-200 dark:border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-neutral-950 dark:text-white">
                Partner With Vitagreen for Domestic &amp; Export Supply
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Connect with our team for wholesale spice inquiries, export packaging details, and product range catalogues.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-neutral-600 dark:text-neutral-300">
                <a
                  href="tel:+919227874005"
                  className="inline-flex items-center gap-1.5 font-semibold hover:text-[#008744] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#008744]" />
                  <span>+91 92278 74005</span>
                </a>
                <a
                  href="mailto:info@radhegroup.com"
                  className="inline-flex items-center gap-1.5 font-semibold hover:text-[#008744] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[#008744]" />
                  <span>info@radhegroup.com</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={openContactModal}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#008744] via-[#059669] to-[#0284C7] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                <span>Send Inquiry</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateToRoute("about-us")}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs sm:text-sm font-bold uppercase tracking-wider border border-neutral-300 dark:border-neutral-700 transition-colors cursor-pointer"
              >
                <span>About Radhe Group</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      <FooterSection />
    </div>
  );
}
