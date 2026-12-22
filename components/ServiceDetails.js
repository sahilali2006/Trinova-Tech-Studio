const features = [
  ["Landing pages", "Online stores", "Payments"],
  ["Android", "iOS", "Notifications"],
  ["Google Ads", "Meta Ads", "Analytics"],
  ["Keywords", "Site audits", "On-page SEO"],
  ["Reels", "Post scheduling", "Community"],
  ["Chatbots", "Workflows", "CRM sync"],
  ["Wireframes", "Logos", "Prototypes"],
  ["Dashboards", "CRM", "ERP"],
  ["Hosting", "CI/CD", "Backups"],
];
const hindiFeatures = [
  ["लैंडिंग पेज", "ऑनलाइन स्टोर", "भुगतान"],
  ["Android", "iOS", "नोटिफ़िकेशन"],
  ["Google Ads", "Meta Ads", "एनालिटिक्स"],
  ["कीवर्ड", "साइट ऑडिट", "ऑन-पेज SEO"],
  ["रील", "पोस्ट शेड्यूलिंग", "कम्युनिटी"],
  ["चैटबॉट", "वर्कफ़्लो", "CRM सिंक"],
  ["वायरफ़्रेम", "लोगो", "प्रोटोटाइप"],
  ["डैशबोर्ड", "CRM", "ERP"],
  ["होस्टिंग", "CI/CD", "बैकअप"],
];

// Source photos in service order, hosted locally for the card previews.
const photos = [
  "website", // https://images.unsplash.com/photo-1498050108023-c5249f4df085
  "app", // https://images.unsplash.com/photo-1551650975-87deedd944c3
  "marketing", // https://images.unsplash.com/photo-1460925895917-afdab827c52f
  "seo", // https://images.unsplash.com/photo-1573804633927-bfcbcd909acd
  "social", // https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07
  "automation", // https://images.unsplash.com/photo-1485827404703-89b55fcc595e
  "design", // https://images.unsplash.com/photo-1581291518857-4e27b48ff24e
  "software", // https://images.unsplash.com/photo-1551288049-bebda4e38f71
  "cloud", // https://images.unsplash.com/photo-1558494949-ef010cbdcc31
];

export default function ServiceDetails({ index, hi, description }) {
  return (
    <span className="service-details">
      <img className="service-art" src={`/services/${photos[index]}.webp`}
        width="1000" height="460" alt="" loading="lazy" decoding="async" />
      <span>{description}</span>
      <span className="service-tags">
        {(hi ? hindiFeatures : features)[index].map(item => <span key={item}>{item}</span>)}
      </span>
    </span>
  );
}
