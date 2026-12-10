/** 本地生成的内容插画，仅用于展示；业务包只按 key 请求配图。 */
const palettes = {
  collaboration: ['#E8F0FF', '#3269CE', '#ABC6F5'],
  documents: ['#E5F4EE', '#26866A', '#A5D9C6'],
  planning: ['#FFF1DE', '#B77A22', '#F0D19D'],
};
export function demoImage(key: string) {
  const colors =
    palettes[
      (key === 'team-logo' ? 'collaboration' : key) as keyof typeof palettes
    ];
  if (!colors) return undefined;
  const [background, accent, soft] = colors;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200">
    <rect width="320" height="200" fill="${background}"/>
    <circle cx="274" cy="30" r="76" fill="${soft}" opacity=".45"/>
    <circle cx="36" cy="184" r="50" fill="${soft}" opacity=".6"/>
    <rect x="64" y="34" width="192" height="134" rx="12" fill="white"/>
    <rect x="84" y="56" width="96" height="12" rx="6" fill="${accent}"/>
    <rect x="84" y="82" width="152" height="6" rx="3" fill="${soft}"/>
    <rect x="84" y="98" width="120" height="6" rx="3" fill="${soft}"/>
    <rect x="84" y="122" width="40" height="24" rx="5" fill="${accent}"/>
    <rect x="136" y="114" width="40" height="32" rx="5" fill="${soft}"/>
    <rect x="188" y="104" width="40" height="42" rx="5" fill="${accent}" opacity=".7"/>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
