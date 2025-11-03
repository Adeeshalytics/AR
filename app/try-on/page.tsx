//try-on/page.tsx

"use client"

import { useState, useEffect, useRef, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import styles from "./try-on.module.css"
import PolicyModal from "@/components/PolicyModal"

const LIPSTICK_COLORS = {
  revlon: [
    { name: "Blushing Nude 429", hex: "#904e50", bgr: [80,78,144] },
    { name: "Bombshell Red 398", hex: "#a32346", bgr: [70,35,163]},
    { name: "Chocolate Velvet 302", hex: "#804540", bgr: [64,69,128]},
    { name: "Love that Pink 422", hex: "#f02a53", bgr: [83,42,240] },
    { name: "Love that Red 725", hex: "#af232c", bgr: [44,35,175] },
    { name: "Mad About Mauve 304", hex: "#9f4e57", bgr: [87,78,159]},
    { name: "Pink Velvet 428", hex: "#d43f64", bgr: [100,63,212]},
  ],
  british: [
    { name: "Chronical", hex: "#a46a74", bgr: [116, 106, 164]},
    { name: "Double Jeopardy", hex: "#a02040", bgr: [64, 32, 160]},
    { name: "Love Bites", hex: "#8e5150", bgr: [80, 81, 142]},
    { name: "Ma Bella de Teinte", hex: "#c84b51", bgr: [81, 75, 200]},
    { name: "Lolita", hex: "#621516", bgr: [22, 21, 98]},
  ],
  viana: [
    { name: "Crimson", hex: "#DC143C", bgr: [60, 20, 220]},
    { name: "Fuchsia", hex: "#FF00FF", bgr: [255, 0, 255]},
    { name: "Wine", hex: "#722F37", bgr: [55, 47, 114]},
    { name: "Peach", hex: "#FFDAB9", bgr: [185, 218, 255]},
    { name: "Lavender", hex: "#E6E6FA", bgr: [250, 230, 230]},
    { name: "Tan", hex: "#D2691E", bgr: [30, 105, 210]},
  ],
  mac: [
    { name: "Ruby Woo", hex: "#D10000", bgr: [0, 0, 209]},
    { name: "Velvet Teddy", hex: "#A0522D", bgr: [45, 82, 160]},
    { name: "Diva", hex: "#8B0000", bgr: [0, 0, 139]},
    { name: "Candy Yum-Yum", hex: "#FF1493", bgr: [147, 20, 255]},
    { name: "Rebel", hex: "#4B0082", bgr: [130, 0, 75]},
    { name: "CrÃ¨me D'Nude", hex: "#C19A6B", bgr: [107, 154, 193]},
  ],
  loreal: [
    { name: "Red Passion", hex: "#FF0000", bgr: [0, 0, 255]},
    { name: "Pink Fever", hex: "#FF69B4", bgr: [180, 105, 255]},
    { name: "Plum Perfection", hex: "#8E4585", bgr: [133, 69, 142]},
    { name: "Coral Bliss", hex: "#FF6347", bgr: [71, 99, 255]},
    { name: "Violet Vibe", hex: "#8A2BE2", bgr: [226, 43, 138]},
    { name: "Natural Nude", hex: "#C68E6E", bgr: [110, 142, 198]},
  ],
  maybelline: [
    { name: "Red Revival", hex: "#E32636", bgr: [54, 38, 227]},
    { name: "Pink Alert", hex: "#FFC0CB", bgr: [203, 192, 255]},
    { name: "Berry Bossy", hex: "#B5338A", bgr: [138, 51, 181]},
    { name: "Peachy", hex: "#FFE5B4", bgr: [180, 229, 255]},
    { name: "Violet Vixen", hex: "#9400D3", bgr: [211, 0, 148]},
    { name: "Nude Nuance", hex: "#D2B48C", bgr: [140, 180, 210]},
  ],
}

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

function TryOnContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [showPolicy, setShowPolicy] = useState(true)
  const [activeTab, setActiveTab] = useState<"shades" | "compare">("shades")
  const [primaryColor, setPrimaryColor] = useState(0)
  const [secondaryColor, setSecondaryColor] = useState<number | null>(null)
  const [compareMode, setCompareMode] = useState(false)
  const [currentBrand, setCurrentBrand] = useState("revlon")
  const [fps, setFps] = useState(0)
  const lastSentRef = useRef<number>(0)
  const frameInterval = 100 // milliseconds

  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const displayCanvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const animationFrameRef = useRef<number | null>(null)
  const lastFrameTimeRef = useRef<number>(0)
  const fpsCounterRef = useRef<number>(0)
  const fpsUpdateTimeRef = useRef<number>(Date.now())
  const lastDisplayedTimestampRef = useRef<number>(0)
  const inFlightRequestsRef = useRef<number>(0)
  const MAX_IN_FLIGHT = 30

  useEffect(() => {
    const brand = searchParams.get("brand") || "revlon"
    const colorParam = searchParams.get("color")
    
    setCurrentBrand(brand)
    
    if (colorParam) {
      setPrimaryColor(Number.parseInt(colorParam))
    }
  }, [searchParams])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640},
          height: { ideal: 360},
          facingMode: "user"
        }
      })
      
      streamRef.current = stream
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.onloadedmetadata = () => {
          videoRef.current?.play()
          startProcessing()
        }
      }
    } catch (error) {
      console.error("Error accessing camera:", error)
      alert("Could not access camera. Please ensure you have granted camera permissions.")
    }
  }

  const stopCamera = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }
    
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
  }

  const processFrame = () => {
    if (!videoRef.current || !canvasRef.current || !displayCanvasRef.current) {
      animationFrameRef.current = requestAnimationFrame(processFrame)
      return
    }

    const video = videoRef.current
    const canvas = canvasRef.current
    const displayCanvas = displayCanvasRef.current
    const ctx = canvas.getContext('2d')
    const displayCtx = displayCanvas.getContext('2d')

    if (!ctx || !displayCtx || video.readyState !== video.HAVE_ENOUGH_DATA) {
      animationFrameRef.current = requestAnimationFrame(processFrame)
      return
    }

    // Keep canvas sizes in sync
    if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      displayCanvas.width = video.videoWidth
      displayCanvas.height = video.videoHeight
    }

    const now = Date.now()
    
    // CRITICAL: Only send if we haven't exceeded max in-flight requests
    if (
      now - lastSentRef.current > frameInterval &&
      inFlightRequestsRef.current < MAX_IN_FLIGHT
    ) {
      const frameId = now
      lastSentRef.current = now

      ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
      const imageData = canvas.toDataURL('image/jpeg', 0.5)

      const currentFrameId = frameId
      
      inFlightRequestsRef.current++

      fetch(`${BACKEND_URL}/process_frame`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: imageData })
      })
        .then(res => {
          if (!res.ok) throw new Error('Server error')
          return res.json()
        })
        .then(data => {
          
          inFlightRequestsRef.current = Math.max(0, inFlightRequestsRef.current - 1)

          // Only display if this frame is newer than last displayed
          if (currentFrameId > lastDisplayedTimestampRef.current) {
            lastDisplayedTimestampRef.current = currentFrameId

            const img = new Image()
            img.onload = () => {
              displayCtx.drawImage(img, 0, 0, displayCanvas.width, displayCanvas.height)

              // Update FPS counter
              fpsCounterRef.current++
              const t = Date.now()
              if (t - fpsUpdateTimeRef.current >= 1000) {
                setFps(fpsCounterRef.current)
                fpsCounterRef.current = 0
                fpsUpdateTimeRef.current = t
              }
            }
            img.src = data.image
          }
        })
        .catch(err => {
          // Decrement counter even on error
          inFlightRequestsRef.current = Math.max(0, inFlightRequestsRef.current - 1)
          if (Math.random() < 0.1) console.error("Frame processing error:", err)
        })
    }

    // Continue loop immediately
    animationFrameRef.current = requestAnimationFrame(processFrame)
  }

  const startProcessing = () => {
    lastFrameTimeRef.current = Date.now()
    fpsUpdateTimeRef.current = Date.now()
    processFrame()
  }

  const handlePolicyAccept = async () => {
    setShowPolicy(false)
    
    const brand = searchParams.get("brand") || "revlon"
    const colorIndex = primaryColor || 0

    try {
      
      await fetch(`${BACKEND_URL}/set_brand`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `brand=${brand}`,
      })
      
     
      await fetch(`${BACKEND_URL}/set_color`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `idx=${colorIndex}`,
      })

      
      await startCamera()
    } catch (error) {
      console.error("Error setting initial brand/color:", error)
    }
  }

  useEffect(() => {
    return () => {
      stopCamera()
    }
  }, [])

  const setColor = async (idx: number) => {
    if (compareMode) {
      if (primaryColor === idx) {
        setSecondaryColor(null)
      } else {
        setSecondaryColor(idx)
      }
    } else {
      setPrimaryColor(idx)
      setSecondaryColor(null)
    }

    try {
      await fetch(`${BACKEND_URL}/set_color`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `idx=${idx}`,
      })
    } catch (error) {
      console.error("Error setting color:", error)
    }
  }

  const handleTabChange = async (tab: "shades" | "compare") => {
    setActiveTab(tab)
    const newCompareMode = tab === "compare"
    setCompareMode(newCompareMode)
    
    if (!newCompareMode) {
      setSecondaryColor(null)
    }
    
    try {
      await fetch(`${BACKEND_URL}/toggle_compare`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `mode=${newCompareMode ? "on" : "off"}`,
      })
    } catch (error) {
      console.error("Error toggling compare mode:", error)
    }
  }

  const handleSaveSnapshot = () => {
    if (!displayCanvasRef.current) return

    try {
      displayCanvasRef.current.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob)
          const link = document.createElement("a")
          link.href = url
          link.download = `lipstick-tryon-${Date.now()}.jpg`
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
          URL.revokeObjectURL(url)
        }
      }, "image/jpeg", 0.95)
    } catch (error) {
      console.error("Error saving snapshot:", error)
      alert("Failed to save snapshot. Please try again.")
    }
  }

  const currentColors = LIPSTICK_COLORS[currentBrand as keyof typeof LIPSTICK_COLORS] || LIPSTICK_COLORS.revlon

  return (
    <>
      {showPolicy && <PolicyModal onAccept={handlePolicyAccept} />}

      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.logo}>VIRTUAL TRY-ON</div>
          <button className={styles.closeBtn} onClick={() => router.back()}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </header>

        <div className={styles.mainContent}>
          <div className={styles.videoSection}>
            <div className={styles.videoContainer}>
              
              <video 
                ref={videoRef} 
                style={{ display: 'none' }}
                autoPlay 
                playsInline 
                muted
              />
              
             
              <canvas 
                ref={canvasRef} 
                style={{ display: 'none' }}
              />
              
              
              <canvas 
                ref={displayCanvasRef}
                className={styles.videoFeed}
                style={{ transform: 'scaleX(-1)' }}
              />
              
              <div className={styles.videoTopButtons}>
                <button className={styles.iconBtn} onClick={handleSaveSnapshot} aria-label="Save snapshot">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                </button>
              </div>
              
              {/* FPS Counter */}
              <div style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                color: '#1eff1e',
                fontSize: '18px',
                fontWeight: 'bold',
                textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
              }}>
                {fps} FPS
              </div>
            </div>
          </div>

          <div className={styles.controlsSection}>
            <div className={styles.productInfo}>
              <h2 className={styles.productTitle}>Super Stay Teddy Tintâ„¢ Liquid Lip Tint</h2>
              <p className={styles.productSubtitle}>Blurred matte color for up to 12 hour wear, with no transfer.</p>
              <div className={styles.productPrice}>$12.99</div>
            </div>

            <div className={styles.tabs}>
              <button
                className={`${styles.tab} ${activeTab === "shades" ? styles.active : ""}`}
                onClick={() => handleTabChange("shades")}
              >
                SHADES
              </button>
              <button
                className={`${styles.tab} ${activeTab === "compare" ? styles.active : ""}`}
                onClick={() => handleTabChange("compare")}
              >
                COMPARE
              </button>
            </div>

            {activeTab === "shades" && (
              <div className={styles.tabContent}>
                <div className={styles.controlGroup}>
                  <label className={styles.controlLabel}>Choose Your Shade</label>
                  <div className={styles.palette}>
                    {currentColors.map((color, idx) => (
                      <div key={idx} className={styles.colorItem}>
                        <button
                          className={`${styles.colorSwatch} ${primaryColor === idx ? styles.active : ""}`}
                          style={{ background: color.hex }}
                          onClick={() => setColor(idx)}
                          aria-label={color.name}
                        />
                        <div className={styles.colorName}>{color.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "compare" && (
              <div className={styles.tabContent}>
                <div className={styles.controlGroup}>
                  <label className={styles.controlLabel}>Select Two Shades to Compare</label>
                  <div className={styles.palette}>
                    {currentColors.map((color, idx) => (
                      <div key={idx} className={styles.colorItem}>
                        <button
                          className={`${styles.colorSwatch} ${
                            primaryColor === idx ? styles.active : secondaryColor === idx ? styles.secondary : ""
                          }`}
                          style={{ background: color.hex }}
                          onClick={() => setColor(idx)}
                          aria-label={color.name}
                        />
                        <div className={styles.colorName}>{color.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className={styles.actionButtons}>
              
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <TryOnContent />
    </Suspense>
  )
}