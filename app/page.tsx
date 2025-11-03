"use client";
import { useState } from "react";
import styles from "./page.module.css";

const BRANDS = [
  { id: "revlon", name: "REVLON", color: "#E31837", tagline: "Live Boldly" },
  { id: "british", name: "British Cosmetics", color: "#FF6B9D", tagline: "Timeless Elegance" },
  { id: "viana", name: "VIANA Cosmetics", color: "#FF6B9D", tagline: "Natural Beauty" },
  { id: "mac", name: "MAC Cosmetics", color: "#E31837", tagline: "For All Ages" },
  { id: "loreal", name: "L'Oreal Paris", color: "#E31837", tagline: "Because You're Worth It" },
  { id: "maybelline", name: "Maybelline", color: "#FF6B9D", tagline: "Make It Happen" },
];

export default function Page() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className={styles.container}>
      {/* Navigation */}
      <nav className={styles.navbar}>
        <div className={styles.navContent}>
          <div className={styles.logo}>
            <span className={styles.logoText}>BITZIFY LIPSTICK TRY-ON</span>
          </div>
          
          <div className={styles.navTabs}>
            <button
              onClick={() => setActiveTab('home')}
              className={activeTab === 'home' ? styles.activeTab : styles.tab}
            >
              HOME
            </button>
            <button
              onClick={() => setActiveTab('pricing')}
              className={activeTab === 'pricing' ? styles.activeTab : styles.tab}
            >
              PRICING
            </button>
          </div>

          <a href="#quote" className={styles.quoteButton}>
            GET A QUOTE
          </a>
        </div>
      </nav>

      {/* Home Tab Content */}
      <div style={{ display: activeTab === 'home' ? 'block' : 'none' }}>
        {/* Hero Section */}
        <section className={styles.heroSection}>
          <div className={styles.heroOverlay}>
            <div className={styles.heroContent}>
              <p className={styles.subHeading}>AR LIPSTICK TRY-ON TOOL</p>
              <h1 className={styles.mainHeading}>
                EXPERIENCE YOUR
                <br />
                PERFECT SHADE IN REAL TIME
              </h1>
              <p className={styles.heroDescription}>
                Discover your ideal lipstick instantly using advanced AR technology —
                powered by <strong>Bitzify</strong>. Try on shades virtually, experiment
                freely, and shop with total confidence.
              </p>
              <div className={styles.heroButtons}>
                <a href="#brands" className={styles.heroButton}>
                  Try Now →
                </a>
                <a href="#demo" className={styles.heroButtonSecondary}>
                  Watch Demo
                </a>
              </div>
            </div>
          </div>
          <div className={styles.decorCircle1} />
          <div className={styles.decorCircle2} />
        </section>

        {/* Brands Section */}
        <main id="brands" className={styles.brandsSection}>
          <h2 className={styles.sectionTitle}>Choose Your Brand</h2>
          <p className={styles.sectionSubtitle}>
            Try on makeup from the world's leading beauty brands
          </p>

          <div className={styles.brandsGrid}>
            {BRANDS.map((brand, index) => (
              <a
                key={brand.id}
                href={`/${brand.id}`}
                className={`${styles.brandCard} ${
                  index % 2 === 0 ? styles.brandCardLeft : styles.brandCardRight
                }`}
                style={{ borderColor: brand.color }}
              >
                {/* Brand Image Section */}
                <div className={styles.brandImageContainer}>
                  <img
                    src={`/images/brands/${brand.id}.png`}
                    alt={brand.name}
                    className={styles.brandImage}
                  />
                </div>

                {/* Brand Info */}
                <div className={styles.brandInfo}>
                  <h3 className={styles.brandName}>{brand.name}</h3>
                  <p className={styles.brandTagline}>{brand.tagline}</p>
                  <div className={styles.brandActions}>
                    <button
                      className={styles.tryButton}
                      style={{ backgroundColor: brand.color, color: "white" }}
                    >
                      Try Now
                    </button>
                    <span className={styles.productCount}>100+ products available</span>
                  </div>
                </div>

                {/* Hover Arrow */}
                <div className={styles.brandArrow}>→</div>
              </a>
            ))}
          </div>
        </main>

        {/* Footer */}
        <footer className={styles.footer}>
          <p>© 2025 Bitzify AR Technology • Try Before You Buy</p>
        </footer>
      </div>

      {/* Pricing Tab Content */}
      <div style={{ display: activeTab === 'pricing' ? 'block' : 'none' }}>
        <section className={styles.pricingSection}>
          <div className={styles.pricingContainer}>
            <h1 className={styles.pricingTitle}>Plans and Pricing</h1>
            <p className={styles.pricingSubtitle}>
              Receive unlimited credits when you pay yearly, and save on your plan.
            </p>

            <div className={styles.toggleRow}>
              <button className={styles.activeToggle}>Monthly</button>
              <button className={styles.toggleButton}>
                Annual <span className={styles.saveLabel}>Save 35%</span>
              </button>
            </div>

            <div className={styles.pricingCards}>
              {/* Essential Plan */}
              <div className={styles.pricingCard}>
                <div className={styles.planHeader}>Essential</div>
                <p className={styles.planDescription}>The Easiest Self-Service Virtual Makeup Try-On Widget Designed for Small Beauty E-commerce</p>
                <p className={styles.price}>$329<span className={styles.priceMonth}>/month</span></p>
                <p className={styles.billingCycle}>or Subscribe now</p>
                <div className={styles.planIncludesTitle}>Plan includes:</div>
                <ul className={styles.featureList}>
                  <li>✓ 200 Makeup SKUs</li>
                  <li>✓ Lipstick, Blush and 5 more Makeup Try-On</li>
                  <li>✓ Unlimited Try-Ons</li>
                  <li>✓ 1 Admin Account</li>
                  <li>✓ Document Center and Email Support</li>
                  <li>✓ Web Browser Support</li>
                </ul>
                <a href="#" className={styles.planButton}>Subscribe Now</a>
              </div>

              {/* Premium Plan */}
              <div className={`${styles.pricingCard} ${styles.popularCard}`}>
                <div className={styles.popularBadge}>Most Popular</div>
                <div className={styles.planHeader}>Premium</div>
                <p className={styles.planDescription}>The Easiest Self-Service Virtual Makeup Try-On Widget Designed for Medium Beauty E-commerce</p>
                <p className={styles.price}>$489<span className={styles.priceMonth}>/month</span></p>
                <p className={styles.billingCycle}>or Subscribe now</p>
                <div className={styles.planIncludesTitle}>Plan includes:</div>
                <ul className={styles.featureList}>
                  <li>✓ 400 Makeup SKUs</li>
                  <li>✓ Lipstick, Blush and 5 more Makeup Try-On</li>
                  <li>✓ Unlimited Try-Ons</li>
                  <li>✓ 3 Admin Accounts</li>
                  <li>✓ Document Center and Email Support</li>
                  <li>✓ Web Browser Support</li>
                </ul>
                <a href="#" className={styles.planButtonPrimary}>Subscribe Now</a>
              </div>

              {/* Enterprise Plan */}
              <div className={`${styles.pricingCard} ${styles.enterpriseCard}`}>
                <div className={styles.planHeader}>Enterprise</div>
                <p className={styles.planDescription}>Complete Suite of Beauty & Fashion Tech Services</p>
                <p className={styles.price}>Custom</p>
                <p className={styles.billingCycle}>Contact our team for details and a quote</p>
                <div className={styles.planIncludesTitle}>Plan includes:</div>
                <ul className={styles.featureList}>
                  <li>✓ AI Skin Analysis</li>
                  <li>✓ All Fashion Accessories Try-Ons</li>
                  <li>✓ All Jewelry and Watch Try-Ons</li>
                  <li>✓ Hair and Nail Art Try-Ons</li>
                  <li>✓ Men's Grooming Solutions</li>
                  <li>✓ Unlimited SKUs</li>
                  <li>✓ All 14 Makeup Try-On</li>
                  <li>✓ Unlimited Try-Ons</li>
                  <li>✓ Unlimited Accounts Access</li>
                  <li>✓ Full Customization Option</li>
                  <li>✓ Full support with dedicated customer success manager</li>
                  <li>✓ Web Browser, In-Store, Mobile SDK, Social Media, and Professional Consultant Service Support</li>
                </ul>
                <a href="#" className={styles.planButtonEnterprise}>Contact Sales</a>
              </div>
            </div>

            <footer className={styles.footer}>
              <p>© 2025 Bitzify AR Technology • Try Before You Buy</p>
            </footer>
          </div>
        </section>
      </div>
    </div>
  );
}