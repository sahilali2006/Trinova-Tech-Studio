export const markPath = "M17 63H349Q442 63 469 203Q409 126 347 126H85ZM195 126Q256 149 265 191V406L222 363Q195 333 195 303ZM322 408Q345 378 355 349V142Q392 149 417 173L542 298V138Q542 132 547 127L646 27L602 105Q599 111 599 118V407Q574 412 553 389L412 245V337Q412 345 406 349Z";

export default function BrandMark({ id, ...props }) {
  return (
    <svg viewBox="16 26 631 384" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id={id} x1="30%" y1="40%" x2="100%" y2="68%">
          <stop stopColor="var(--ink, #151721)" />
          <stop offset=".42" stopColor="var(--mid, #292458)" />
          <stop offset=".76" stopColor="var(--purple, #5841ce)" />
          <stop offset="1" stopColor="var(--sky, #268cf6)" />
        </linearGradient>
      </defs>
      <path d={markPath} fill={`url(#${id})`} />
    </svg>
  );
}
