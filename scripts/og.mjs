// Regenerar la vista previa con bun run gen:og al cambiar el retrato o la presentación.
import { Resvg } from "@resvg/resvg-js";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { profile } from "../src/data/portfolio.ts";

// Resvg admite PNG dentro de las imágenes SVG.
const portraitPath = fileURLToPath(new URL("../src/assets/me.webp", import.meta.url));
const portrait = await sharp(portraitPath).png().toBuffer();
const [firstName, lastName] = profile.name.split(" ");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" font-family="Arial" fill="#f4f6ef">
  <rect width="1200" height="630" fill="#10191a"/>
  <text x="74" y="78" font-size="34" font-weight="bold">IN<tspan fill="#69dfcd">_</tspan></text>
  <text x="1126" y="78" font-size="24" text-anchor="end" fill="#c1d0ce">archidemus.me</text>
  <path d="M74 108H1126" stroke="#354547" stroke-width="2"/>
  <g font-size="100" letter-spacing="-5" font-weight="bold">
    <text x="70" y="263">${firstName}</text>
    <text x="70" y="361">${lastName}</text>
  </g>
  <text x="74" y="443" font-size="39" fill="#69dfcd" letter-spacing="-1">${profile.role}</text>
  <text x="74" y="512" font-size="28" fill="#c1d0ce">Tecnología para minería subterránea</text>
  <image x="806" y="168" width="320" height="400" preserveAspectRatio="xMidYMid slice" xlink:href="data:image/png;base64,${portrait.toString("base64")}"/>
  <rect x="806" y="562" width="109" height="6" fill="#69dfcd"/>
</svg>`;

const image = new Resvg(svg).render().asPng();
writeFileSync(new URL("../public/og.png", import.meta.url), image);
