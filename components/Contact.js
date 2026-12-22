import ContactIcon from "./ContactIcon";
import { phone, whatsapp, email, services, hindi } from "./data";

export default function Contact({ hi }) {
  function compose(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = fields.get("name").trim();
    const details = fields.get("message").trim();
    const service = fields.get("service") && event.currentTarget.elements.service.selectedOptions[0].text;
    const message = [
      hi ? "नमस्ते, मुझे आपकी सेवाओं के बारे में जानकारी चाहिए।" : "Hi, I’d like to enquire about your services.",
      name && (hi ? "नाम: " : "Name: ") + name,
      fields.get("email") && (hi ? "ईमेल: " : "Email: ") + fields.get("email"),
      service && (hi ? "सेवा: " : "Service: ") + service,
      details && (hi ? "विवरण: " : "Details: ") + details,
    ].filter(Boolean).join("\n");
    const chat = new URL(whatsapp);
    chat.searchParams.set("text", message);
    window.location.assign(chat.href);
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="contact-info">
        <div className="eyebrow">04 / {hi ? "संपर्क" : "Contact"}</div>
        <h2 id="contact-title">{hi ? <>अपने प्रोजेक्ट पर <span>बात करें।</span></> : <>Let’s talk about <span>your project.</span></>}</h2>
        <p>{hi ? "आप क्या बनाना चाहते हैं और किसके लिए? फ़ॉर्म भरकर हमें WhatsApp पर बताएँ।" : "What would you like to build, and who is it for? Send your details on WhatsApp using the form, or give us a call."}</p>
        <a className="contact-link" href={`tel:+91${phone}`}>
          <ContactIcon type="phone" />
          <span><small>{hi ? "कॉल करें" : "Call us"}</small>+91 {phone}</span>
        </a>
        <a className="contact-link" href={`mailto:${email}`}>
          <ContactIcon type="email" />
          <span><small>{hi ? "ईमेल करें" : "Email us"}</small>{email}</span>
        </a>
        <a className="contact-link" href={whatsapp} target="_blank" rel="noopener noreferrer">
          <ContactIcon type="whatsapp" />
          <span><small>WhatsApp</small>{hi ? "मैसेज करें" : "Message us"}</span>
        </a>
      </div>
      <form className="project-form" onSubmit={compose}>
        <h3>{hi ? "प्रोजेक्ट की जानकारी" : "Project details"}</h3>
        <div className="contact-fields">
          <label>{hi ? "नाम" : "Your name"} *
            <input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={70} />
          </label>
          <label>{hi ? "ईमेल (वैकल्पिक)" : "Email address (optional)"}
            <input name="email" type="email" autoComplete="email" maxLength={120} />
          </label>
        </div>
        <label>{hi ? "सेवा (वैकल्पिक)" : "Service (optional)"}
          <select name="service" defaultValue="">
            <option value="">{hi ? "अभी तय नहीं किया" : "Not sure yet"}</option>
            {services.map(([name], i) => (
              <option key={name} value={name}>{hi ? hindi.services[i][0] : name}</option>
            ))}
            <option value="Other">{hi ? "अन्य" : "Other"}</option>
          </select>
        </label>
        <label>{hi ? "प्रोजेक्ट का विवरण (वैकल्पिक)" : "Project details (optional)"}
          <textarea name="message" rows="3" maxLength={500}
            placeholder={hi ? "अपने लक्ष्य, ज़रूरी फ़ीचर और समयसीमा बताएँ…" : "Your goals, key features and timeline…"} />
        </label>
        <button className="btn" type="submit">{hi ? "WhatsApp पर आगे बढ़ें" : "Continue to WhatsApp"} <span aria-hidden="true">↗</span></button>
        <small>{hi ? "WhatsApp में संदेश जाँचें और भेजें बटन दबाएँ।" : "Review your message in WhatsApp and tap Send."}</small>
      </form>
    </section>
  );
}



