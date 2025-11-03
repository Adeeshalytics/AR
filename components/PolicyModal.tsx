"use client"

import { useState } from "react"
import styles from "./PolicyModal.module.css"

interface PolicyModalProps {
  onAccept: () => void
}

export default function PolicyModal({ onAccept }: PolicyModalProps) {
  const [agreed, setAgreed] = useState(false)

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2 className={styles.title}>Virtual Try-On Tool</h2>

        <div className={styles.content}>
          <p className={styles.text}>
            When you use the Virtual Try-On tool, we may access and temporarily retain a scan of your facial geometry
            from your image to provide you with a virtual try-on experience and related product. Your facial geometry
            data may be shared with our service providers for these purposes. We will retain your facial geometry data
            for the duration of your use of the Virtual Try-On tool and will not use it thereafter.
          </p>

          <p className={styles.text}>
            For information about our privacy practices, see our{" "}
            <a href="#" className={styles.link}>
              Privacy Policy
            </a>
            .
          </p>

          <label className={styles.checkbox}>
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
            <span className={styles.checkboxText}>
              You expressly consent and provide a written release to the temporary access, use, storage, and/or
              disclosure of your facial geometry data for the purposes described above. You also agree to be bound to
              all of the Terms and Conditions of the website in using the Virtual Try-On tool. To review the entirety of
              the Terms and Conditions, please click{" "}
              <a href="#" className={styles.link}>
                here
              </a>
              .
            </span>
          </label>
        </div>

        <div className={styles.actions}>
          <button className={styles.btnPrimary} onClick={onAccept} disabled={!agreed}>
            I AGREE
          </button>
          <button className={styles.btnSecondary} onClick={() => window.history.back()}>
            CANCEL
          </button>
        </div>
      </div>
    </div>
  )
}
