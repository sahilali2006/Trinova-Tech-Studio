import BrandMark from "./BrandMark";
export default function WebsitePreview() {
  return (
    <svg className="website-preview" viewBox="0 0 600 500" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#5451dc" /><stop offset=".39" stopColor="#d49df6" />
          <stop offset=".62" stopColor="#ffbc94" /><stop offset="1" stopColor="#5656ba" />
        </linearGradient>
        <linearGradient id="shade">
          <stop stopColor="#151543" stopOpacity=".85" /><stop offset=".78" stopColor="#23125b" stopOpacity="0" />
        </linearGradient>
        <g id="landscape">
          <rect width="540" height="320" fill="url(#sky)" />
          <circle cx="373" cy="139" r="52" fill="#fff1cd" />
          <path fill="#a274cd" d="M0 215L150 130 240 173 310 131 340 155 365 168 413 137 480 90 540 115V225H0Z" />
          <path fill="#6953b3" d="M0 210L140 140 215 184 267 164 325 189 380 178 421 151 447 145 500 110 540 98V212H0Z" />
          <path fill="#49409a" d="M0 140L120 111 215 170 315 204H0ZM360 204L420 175 462 166 540 123V204Z" />
          <path fill="#ffceae" opacity=".75" d="M336 206h68l-41 4 28 3-44 3 32 4-22 4 17 2-24 5 10 3-30 4 20-9-7-4 21-6-28-6 26-3Z" />
          <path fill="#272464" d="M540 165L483 184 460 196 395 207 540 210ZM540 219L440 230 395 253 262 287 0 235V320H540Z" />
          {Array.from({length:38},(_,i)=>{
            const x=320+i*6;
            const h=18+(i*23%39)+i;
            return <path key={i} transform={`translate(${x} ${292-i*1.8}) scale(1 ${h/60})`} fill="#14163e" d="M0-60L-6-35H-3L-9-18H-5L-12 4H12L5-18H9L3-35H6Z" />;
          })}
          <path fill="#14163e" d="M0 215L125 233 300 291 540 221V320H0Z" />
          <rect width="540" height="320" fill="url(#shade)" />
        </g>
        <clipPath id="screen"><rect width="540" height="320" rx="12" /></clipPath>
        <clipPath id="mobile"><rect width="136" height="270" rx="19" /></clipPath>
      </defs>
      <g transform="translate(23 52) rotate(-3 270 180)">
        <rect x="-9" y="-9" width="558" height="380" rx="21" fill="var(--card)" stroke="var(--edge)" />
        {["#ff7064","#ffbd47","#27c696"].map((fill,i)=><circle key={fill} cx={16+i*15} cy="16" r="5" fill={fill} />)}
        <rect x="122" y="3" width="296" height="25" rx="8" fill="var(--bg)" />
        <BrandMark id="tab-mark" x="201" y="10" width="17" height="11" />
        <text x="280" y="20" textAnchor="middle" fill="var(--mute)" fontSize="12">Trinova Tech Studio</text>
        <g transform="translate(0 41)" clipPath="url(#screen)" fill="white">
          <use href="#landscape" />
          <BrandMark className="on-photo" id="desktop-mark" x="20" y="18" width="33" height="20" />
          <text x="59" y="35" fontSize="17" fontWeight="700">Trinova Tech Studio</text>
          <text x="266" y="33" fontSize="12">Destinations　　 Trips　　 About　　 Contact</text>
          <text x="30" y="108" fontSize="10" letterSpacing="3">THE ALPINE EDIT</text>
          <text x="28" y="161" fontSize="48" fontFamily="Georgia,serif">Beyond the<tspan x="28" dy="46" fontStyle="italic">ordinary.</tspan></text>
          <rect x="30" y="237" width="124" height="34" rx="17" />
          <text x="47" y="259" fontSize="13" fontWeight="700" fill="#181844">Explore trips ↗</text>
          <g className="preview-pointer">
            <path d="M143 259l9 29 5-12 13-4Z" fill="#8455ff" stroke="white" strokeWidth="2" />
            <rect x="162" y="279" width="64" height="24" rx="8" fill="#7642ef" />
            <text x="174" y="295" fontSize="13">Design</text>
          </g>
        </g>
      </g>
      <g transform="translate(434 202) rotate(5 68 135)">
        <g className="phone">
          <rect x="-6" y="-6" width="148" height="282" rx="25" fill="#10132b" stroke="#777ba3" strokeWidth="2" />
          <g clipPath="url(#mobile)" fill="white">
            <use href="#landscape" transform="translate(-250 0) scale(.85)" />
            <rect width="136" height="270" fill="#171439" opacity=".18" />
            <rect x="47" y="5" width="42" height="10" rx="6" fill="#10132b" />
            <BrandMark className="on-photo" id="phone-mark" x="7" y="27" width="24" height="16" />
            <text x="34" y="34" fontSize="11" fontWeight="700">Trinova<tspan x="34" dy="12">Tech Studio</tspan></text>
            <path stroke="white" strokeWidth="2" d="M109 27h14m-14 5h14" />
            <text x="11" y="163" fontFamily="Georgia,serif" fontSize="22">Beyond the<tspan x="11" dy="22" fontStyle="italic">ordinary.</tspan></text>
            <rect x="12" y="207" width="92" height="25" rx="13" />
            <text x="24" y="223" fontSize="10" fill="#181844">Explore trips ↗</text>
            <rect x="46" y="261" width="44" height="3" rx="2" />
          </g>
        </g>
      </g>
    </svg>
  );
}


