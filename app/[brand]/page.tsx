//[brand]/page.tsx
"use client" 

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import styles from "./brand.module.css"

const LIPSTICK_COLORS = {
  revlon: [
    { name: "Blushing Nude 429", hex: "#904e50", bgr: [80,78,144], image: "/images/revlon/429.png" },
    { name: "Bombshell Red 398", hex: "#a32346", bgr: [70,35,163], image: "/images/revlon/398.png" },
    { name: "Chocolate Velvet 302", hex: "#804540", bgr: [64,69,128], image: "/images/revlon/302.png" },
    { name: "Love that Pink 422", hex: "#f02a53", bgr: [83,42,240], image: "/images/revlon/422.png" },
    { name: "Love that Red 725", hex: "#af232c", bgr: [44,35,175], image: "/images/revlon/725.png" },
    { name: "Mad About Mauve 304", hex: "#9f4e57", bgr: [87,78,159], image: "/images/revlon/304.png" },
    { name: "Pink Velvet 428", hex: "#d43f64", bgr: [100,63,212], image: "/images/revlon/428.png" },
  ],
  british: [
    { name: "Chronical", hex: "#a46a74", bgr: [116, 106, 164], image: "/images/british/chronical.png" },
    { name: "Double Jeopardy", hex: "#a02040", bgr: [64, 32, 160], image: "/images/british/double.png" },
    { name: "Love Bites", hex: "#8e5150", bgr: [80, 81, 142], image: "/images/british/lovebites.png" },
    { name: "Ma Bella de Teinte", hex: "#c84b51", bgr: [81, 75, 200], image: "/images/british/mabella.png" },
    { name: "Lolita", hex: "#621516", bgr: [22, 21, 98], image: "/images/british/lolita.png" },

  ],
  viana: [
    { name: "Crimson", hex: "#DC143C", bgr: [60, 20, 220], image: "/images/viana/viana.png" },
    { name: "Fuchsia", hex: "#FF00FF", bgr: [255, 0, 255], image: "/images/viana/viana.png" },
    { name: "Wine", hex: "#722F37", bgr: [55, 47, 114], image: "/images/viana/viana.png" },
    { name: "Peach", hex: "#FFDAB9", bgr: [185, 218, 255], image: "/images/viana/viana.png" },
    { name: "Lavender", hex: "#E6E6FA", bgr: [250, 230, 230], image: "/images/viana/viana.png" },
    { name: "Tan", hex: "#D2691E", bgr: [30, 105, 210], image: "/images/viana/viana.png" },
  ],
  mac: [
    { name: "Ruby Woo", hex: "#D10000", bgr: [0, 0, 209], image: "/images/mac/mac.png" },
    { name: "Velvet Teddy", hex: "#A0522D", bgr: [45, 82, 160], image: "/images/mac/mac.png" },
    { name: "Diva", hex: "#8B0000", bgr: [0, 0, 139], image: "/images/mac/mac.png" },
    { name: "Candy Yum-Yum", hex: "#FF1493", bgr: [147, 20, 255], image: "/images/mac/mac.png" },
    { name: "Rebel", hex: "#4B0082", bgr: [130, 0, 75], image: "/images/mac/mac.png" },
    { name: "CrÃ¨me D'Nude", hex: "#C19A6B", bgr: [107, 154, 193], image: "/images/mac/mac.png" },
  ],
  loreal: [
    { name: "Red Passion", hex: "#FF0000", bgr: [0, 0, 255], image: "/images/loreal/loreal.png" },
    { name: "Pink Fever", hex: "#FF69B4", bgr: [180, 105, 255], image: "/images/loreal/loreal.png" },
    { name: "Plum Perfection", hex: "#8E4585", bgr: [133, 69, 142], image: "/images/loreal/loreal.png" },
    { name: "Coral Bliss", hex: "#FF6347", bgr: [71, 99, 255], image: "/images/loreal/loreal.png" },
    { name: "Violet Vibe", hex: "#8A2BE2", bgr: [226, 43, 138], image: "/images/loreal/loreal.png" },
    { name: "Natural Nude", hex: "#C68E6E", bgr: [110, 142, 198], image: "/images/loreal/loreal.png" },
  ],
  maybelline: [
    { name: "Red Revival", hex: "#E32636", bgr: [54, 38, 227], image: "/images/maybelline/maybelline.png" },
    { name: "Pink Alert", hex: "#FFC0CB", bgr: [203, 192, 255], image: "/images/maybelline/maybelline.png" },
    { name: "Berry Bossy", hex: "#B5338A", bgr: [138, 51, 181], image: "/images/maybelline/maybelline.png" },
    { name: "Peachy", hex: "#FFE5B4", bgr: [180, 229, 255], image: "/images/maybelline/maybelline.png" },
    { name: "Violet Vixen", hex: "#9400D3", bgr: [211, 0, 148], image: "/images/maybelline/maybelline.png" },
    { name: "Nude Nuance", hex: "#D2B48C", bgr: [140, 180, 210], image: "/images/maybelline/maybelline.png" },
  ],
}

const BRAND_NAMES: Record<string, string> = {
  revlon: "REVLON",
  british: "British Cosmetics",
  viana: "VIANA Cosmetics",
  mac: "MAC Cosmetics",
  loreal: "L'Oreal Paris",
  maybelline: "Maybelline",
}

const BRAND_DESCRIPTIONS: Record<string, string> = {
  revlon: "Truly addictive to wear. Revlon Super Lustrousâ„¢ Lipstick is an iconic cult classic for a reason. It glides on effortlessly with 80% conditioning ingredients, and minimizes lines for smooth, fuller-looking lipsâ€”creamy, moisturized feel.",
  british: "Elevate your makeup game with CCUK Matte Colour Lipstick, delivering long-lasting and flawless matte hues. Each shade is carefully curated to complement a wide range of skin tones and suit various occasions. Infused with nourishing ingredients, these lipsticks not only deliver stunning colour but also keep your lips hydrated and comfortable throughout the day. With a velvety texture, they glide on effortlessly, ensuring a seamless application. The rich pigment and impeccable matte finish make these lipsticks a must-have in your makeup collection.",
  viana: "Viana's innovative formula guarantees bold and lasting color to keep you stunning.",
  mac: "With iconic shades and high-performance textures, MAC empowers you to make a statement.",
  loreal: "L'Oreal Paris brings elegance and sophistication with every swipe of color.",
  maybelline: "Stay bold and trendy with Maybelline's stunning lipstick shades for all-day wear.",
}

const BRAND_PRODUCT_NAMES: Record<string, string> = {
  revlon: "Revlon Super Lustrous™ Lipstick - Creme",
  british: "Matte Colour Lipstick",
  viana: "Long-Wear Lipstick",
  mac: "Matte Lipstick",
  loreal: "Infallible Lip Color",
  maybelline: "Super Stay Ink Crayon",
}

export default function Page() {
  const params = useParams()
  const router = useRouter()
  const brand = params.brand as string
  const [selectedColor, setSelectedColor] = useState(0)

  const colors = LIPSTICK_COLORS[brand as keyof typeof LIPSTICK_COLORS] || LIPSTICK_COLORS.revlon
  const brandName = BRAND_NAMES[brand] || brand.toUpperCase()
  const brandDescription = BRAND_DESCRIPTIONS[brand] || "Discover the best in beauty with our range of shades."
  const productName = BRAND_PRODUCT_NAMES[brand] || "Lipstick"

  const handleTryOn = () => {
    router.push(`/try-on?brand=${brand}&color=${selectedColor}`)
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button onClick={() => router.push("/")} className={styles.backBtn}>
           Back
        </button>
        <h1 className={styles.brandTitle}>{brandName}</h1>
      </header>

      <main className={styles.main}>
        <div className={styles.productSection}>
          <div className={styles.productImage}>
            <div className={styles.lipstickMockup}>
             
              <img src={colors[selectedColor].image} alt={colors[selectedColor].name} className={styles.productImage} />
            </div>
          </div>

          <div className={styles.productDetails}>
            <h2 className={styles.productName}>{productName}</h2>  {/* Dynamic Product Name */}
            <p className={styles.productDesc}>{brandDescription}</p>
            <div className={styles.price}>$12.99</div>

            <div className={styles.colorSection}>
              <h3 className={styles.sectionTitle}>Choose Your Shade</h3>
              <div className={styles.colorGrid}>
                {colors.map((color, idx) => (
                  <div key={idx} className={styles.colorItem}>
                    <button
                      className={`${styles.colorSwatch} ${selectedColor === idx ? styles.active : ""}`}
                      style={{ background: color.hex }}
                      onClick={() => setSelectedColor(idx)}
                      aria-label={color.name}
                    />
                    <span className={styles.colorName}>{color.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <button className={styles.tryOnBtn} onClick={handleTryOn}>
              TRY IT ON
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}