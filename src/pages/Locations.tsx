import { useState, useEffect } from "react";
import Layout from "@/components/common/Layout";
import { usePageMeta } from "@/hooks/use-page-meta";
import { PHONE_NUMBER, PHONE_TEL } from "@/lib/business";
import CTAButtons from "@/components/common/CTAButtons";
import {
  colors,
  MapPin,
  Building,
  Phone,
  ArrowRight,
  dallasSuburbs,
  fortWorthSuburbs,
  cityLandings,
  DFWMap,
  CitySection,
  CityChip,
} from "@/components/locations";

export default function Locations() {
  usePageMeta({
    title: "We Buy Houses in Dallas and Fort Worth | Victory Springs",
    description:
      "We buy houses in Dallas, Plano, Frisco, Arlington, Garland, Richardson, Irving, Fort Worth and across the DFW metroplex.",
  });
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Layout>
      <div
        className="min-h-screen font-sans pt-12 md:pt-20"
        style={{ backgroundColor: colors.background }}
      >
        {/* Hero */}
        <section className="py-12 pt-16 md:py-20 md:pt-16" style={{ backgroundColor: colors.background }}>
          <div className="max-w-5xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div
                className="transition-all duration-700"
                style={{
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? "translateY(0)" : "translateY(20px)",
                }}
              >
                <div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                  style={{ backgroundColor: colors.card }}
                >
                  <MapPin className="w-4 h-4" style={{ color: colors.trustBlue }} />
                  <span
                    className="text-sm font-semibold"
                    style={{ color: colors.primary }}
                  >
                    Serving the DFW Metroplex
                  </span>
                </div>

                <h1
                  className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
                  style={{ color: colors.primary }}
                >
                  We Buy Houses Across{" "}
                  <span style={{ color: colors.trustBlue }}>Dallas-Fort Worth</span>
                </h1>

                <p
                  className="text-xl leading-relaxed mb-8"
                  style={{ color: colors.mutedForeground }}
                >
                  From growing suburbs to established neighborhoods, we help
                  homeowners in every situation. No matter why you're selling—we're
                  here to make it simple.
                </p>

                <div className="grid grid-cols-3 gap-6">
                  {[
                    { value: "As-Is", label: "No Repairs" },
                    { value: "48hr", label: "Call Back" },
                    { value: "$0", label: "Agent Commission" },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div
                        className="text-2xl font-bold"
                        style={{ color: colors.primary }}
                      >
                        {stat.value}
                      </div>
                      <div
                        className="text-sm"
                        style={{ color: colors.mutedForeground }}
                      >
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="transition-all duration-700"
                style={{
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? "translateY(0)" : "translateY(20px)",
                  transitionDelay: "0.2s",
                }}
              >
                <DFWMap />
              </div>
            </div>
          </div>
        </section>

        {/* City List */}
        <section className="py-16" style={{ backgroundColor: colors.muted }}>
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="mb-3">Cities We Serve</h2>
              <p style={{ color: colors.mutedForeground }}>
                Choose an underlined city to read about selling your home there.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div
                className="rounded-2xl p-6"
                style={{ backgroundColor: colors.background }}
              >
                <div
                  className="flex items-center gap-3 mb-4 pb-3"
                  style={{ borderBottom: `2px solid ${colors.trustBlue}20` }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${colors.trustBlue}20` }}
                  >
                    <Building className="w-4 h-4" style={{ color: colors.trustBlue }} />
                  </div>
                  <div>
                    <h3 className="font-bold" style={{ color: colors.primary }}>
                      Dallas Area
                    </h3>
                    <p className="text-xs" style={{ color: colors.mutedForeground }}>
                      Collin, Dallas & Denton Counties
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {dallasSuburbs.map((suburb) => (
                    <CityChip key={suburb} city={suburb} backgroundColor={colors.card} />
                  ))}
                </div>
              </div>

              <div
                className="rounded-2xl p-6"
                style={{ backgroundColor: colors.background }}
              >
                <div
                  className="flex items-center gap-3 mb-4 pb-3"
                  style={{ borderBottom: `2px solid ${colors.secondary}40` }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${colors.secondary}20` }}
                  >
                    <Building className="w-4 h-4" style={{ color: colors.secondary }} />
                  </div>
                  <div>
                    <h3 className="font-bold" style={{ color: colors.primary }}>
                      Fort Worth Area
                    </h3>
                    <p className="text-xs" style={{ color: colors.mutedForeground }}>
                      Tarrant & Mid-Cities
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {fortWorthSuburbs.map((suburb) => (
                    <CityChip key={suburb} city={suburb} backgroundColor={colors.accent} />
                  ))}
                </div>
              </div>
            </div>

            <div
              className="mt-8 text-center p-5 rounded-xl"
              style={{ backgroundColor: colors.background }}
            >
              <p style={{ color: colors.foreground }} className="mb-2">
                <span className="font-semibold">Don't see your city?</span> Call us
                and ask. We also look at houses in other parts of Texas.
              </p>
              <a
                href={PHONE_TEL}
                className="inline-flex items-center gap-2 font-semibold min-h-[56px] px-6 rounded-xl transition-all hover:scale-105"
                style={{ color: colors.trustBlue }}
              >
                <Phone className="w-4 h-4" /> {PHONE_NUMBER}{" "}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Section Intro */}
        <section
          className="py-14 text-center"
          style={{ backgroundColor: colors.primary }}
        >
          <h2 className="mb-3 text-primary-foreground">Every City. Every Situation.</h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto px-4">
            Whether you're in a fast-growing suburb or an established neighborhood,
            we understand the unique challenges homeowners face in each area.
          </p>
        </section>

        {/* City Sections */}
        {cityLandings.map((city, index) => (
          <CitySection key={city.city} city={city} index={index} />
        ))}

        {/* Final CTA */}
        <section className="py-20" style={{ backgroundColor: colors.primary }}>
          <div className="max-w-3xl mx-auto px-4 text-center text-white">
            <h2 className="mb-6 text-primary-foreground">
              Your Home. Your Story. Your Terms.
            </h2>
            <p className="text-xl text-white/80 mb-10">
              Whatever brought you here, we're ready to listen. Ask for a cash offer
              with no pressure, no judgment, and no obligation.
            </p>
            <CTAButtons variant="dark" />
            <p className="mt-6 text-white/60 text-sm">
              No obligation • No pressure
            </p>
          </div>
        </section>
      </div>
    </Layout>
  );
}
