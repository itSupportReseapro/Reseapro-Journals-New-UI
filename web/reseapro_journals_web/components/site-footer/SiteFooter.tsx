import Image from "next/image";
import PrimaryButton from "@/assets/buttons/primary-button";
import InputField from "@/assets/textbox/InputField";
import ArrowIcon from "@/assets/icons/button-icon/arrow-up-right-white.svg";
import styles from "./site-footer.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brandBlock}>
            <p className={styles.logo}>RESEAPRO<br /><span>JOURNALS</span></p>
            <p>
              Reseapro Journals supports global researchers by publishing peer-reviewed
              open-access journals with rigorous and impartial peer-review research,
              DOI assignment, and wide research sharing across academic disciplines.
            </p>
          </div>
          <div className={styles.subscribe}>
            <h2>Get the latest information</h2>
            <div className={styles.subscribeForm}>
              <InputField aria-label="Your email address" inputSize="md" placeholder="Enter your email" />
              <PrimaryButton
                className={styles.subscribeButton}
                leftIcon={null}
                rightIcon={<Image src={ArrowIcon} width={16} height={16} alt="" aria-hidden="true" />}
                size="md"
                style={{ backgroundColor: "#0466C8", borderColor: "#0466C8", color: "#fff" }}
              >
                Subscribe Now
              </PrimaryButton>
            </div>
          </div>
        </div>
        <div className={styles.links}>
          <div><h3>Further Information</h3><a href="#">Peer Review Policy</a><a href="#">Registration</a><a href="#">Contact Reseapro Journal</a></div>
          <div><h3>Roles and Responsibility</h3><a href="#">For Authors</a><a href="#">For Reviewers</a><a href="#">For Editors</a></div>
          <div><h3>E-mail</h3><a href="mailto:Support@reseaprojournals.com">Support@reseaprojournals.com</a><h3>Contact</h3><a href="tel:+16469938590">+1 (646) 993-8590</a></div>
          <div><h3>Follow Us</h3><p>LinkedIn | Facebook | Instagram | X</p><h3>Office Address</h3><p>Unit No - DCB-401, 4th Floor, DLF Cyber City,<br />Chandaka Industrial Estate, Patia,<br />Bhubaneswar - 751024, Odisha, India</p></div>
        </div>
        <div className={styles.bottom}>
          <span>Copyright 2026 - www.reseaprojournals.com. All rights reserved.</span>
          <span>Privacy Policy | Terms and Conditions</span>
        </div>
      </div>
    </footer>
  );
}

