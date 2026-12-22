import { useRef } from "react";
import ContactIcon from "./ContactIcon";
import BrandMark from "./BrandMark";
import { email, phone, whatsapp, hindi } from "./data";
import "./footer.css";

function Notice({ title, id, hi, children }) {
  const dialog = useRef(null);
  return (
    <>
      <button onClick={() => dialog.current.showModal()} aria-haspopup="dialog">{title}</button>
      <dialog ref={dialog} aria-labelledby={id} className="footer-notice">
        <div className="notice-title">
          <h2 id={id}>{title}</h2>
          <form method="dialog"><button aria-label={hi ? "बंद करें" : "Close"}>×</button></form>
        </div>
        {children}
        <a href={`mailto:${email}`}>{email}</a>
      </dialog>
    </>
  );
}

export default function Footer({ hi, pages }) {
  const links = [
    [`tel:+91${phone}`, "+91 " + phone, "phone"],
    [`mailto:${email}`, email, "email"],
    [whatsapp, hi ? "WhatsApp पर पूछें" : "WhatsApp enquiry", "whatsapp"],
  ];
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <nav aria-label={hi ? "फ़ुटर मेन्यू" : "Footer"}>
          <h3>{hi ? "पेज देखें" : "Explore"}</h3>
          {pages.map(([id, label]) => (
            <a key={id} href={`#${id}`}>{hi ? hindi.nav[id] : label}</a>
          ))}
        </nav>
        <div className="footer-identity">
          <a className="footer-brand logo" href="#top" aria-label="Trinova Tech Studio">
            <BrandMark id="footer-mark" />
            <span>Trinova<small>Tech Studio</small></span>
          </a>
          <p>{hi ? "हम आपके कारोबार के लिए वेबसाइट, ऐप और AI टूल बनाते हैं।" : "We build websites, apps and AI tools that help your business grow."}</p>
        </div>
        <address className="studio-details">
          <h3>{hi ? "हमसे जुड़ें" : "Connect"}</h3>
          {links.map(([href, label, type]) => (
            <a key={href} href={href}><ContactIcon type={type} /><span>{label}</span></a>
          ))}
        </address>
      </div>
      <div className="footer-base">
        <small>© {new Date().getFullYear()} Trinova Tech Studio. {hi ? "सर्वाधिकार सुरक्षित।" : "All rights reserved."}</small>
        <div className="footer-legal">
          <Notice title={hi ? "गोपनीयता नीति" : "Privacy Policy"} id="privacy" hi={hi}>
            <p>{hi ? "यह साइट आपकी भाषा और थीम की पसंद आपके ब्राउज़र में सेव करती है। इन्हें हटाने के लिए साइट का डेटा साफ़ करें।" : "This site saves your language and theme preferences in your browser. Clear this site’s data to remove them."}</p>
            <p>{hi ? "फ़ॉर्म से WhatsApp खोलते समय फ़ॉर्म में दी गई जानकारी लिंक में शामिल होती है। लिंक ब्राउज़र के इतिहास में रह सकता है। चैट में संदेश भेजने के लिए भेजें दबाएँ।" : "Opening WhatsApp from the form includes only the details you enter in the link. The link may remain in your browser history. Tap Send in WhatsApp to deliver the message."}</p>
            <p>{hi ? "साइट Google Fonts से फ़ॉन्ट लोड करती है। अपनी जानकारी के बारे में सवाल या उसे हटाने का अनुरोध हमें ईमेल करें।" : "The site loads fonts from Google Fonts. Email us with privacy questions or to request deletion of an enquiry."}</p>
          </Notice>
          <Notice title={hi ? "नियम और शर्तें" : "Terms & Conditions"} id="terms" hi={hi}>
            <p>{hi ? "सेवाओं और प्रोजेक्ट के उदाहरण हमारे काम का परिचय देते हैं। अपने प्रोजेक्ट का दायरा, कीमत और समयसीमा तय करने के लिए हमसे संपर्क करें।" : "Service descriptions and portfolio examples illustrate our work. Contact us to confirm the scope, price and timeline for your project."}</p>
            <p>{hi ? "पूछताछ करने से कोई बुकिंग या भुगतान नहीं होता। कृपया केवल वही जानकारी साझा करें जिसे साझा करने की आपको अनुमति है। पासवर्ड या भुगतान की जानकारी न भेजें।" : "Sending an enquiry does not book a service or take payment. Only share information you have permission to provide. Leave out passwords and payment details."}</p>
            <p>{hi ? "WhatsApp जैसे बाहरी प्लेटफ़ॉर्म की अपनी शर्तें हैं। कोई सवाल हो तो हमें ईमेल करें।" : "External services such as WhatsApp have their own terms. Email us with any questions."}</p>
          </Notice>
        </div>
      </div>
    </footer>
  );
}







