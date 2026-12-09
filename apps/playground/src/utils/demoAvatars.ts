/**
 * 演示用人物头像（本地生成的插画 SVG，不是真人照片）。
 * 只在 Storybook 里通过 PersonAvatarProvider 提供；业务接入时由产品传真实头像。
 * 这里是插画素材的配色，不属于界面颜色，所以直接写色值。
 */
const backgrounds = ['#DCEBFF', '#FFE4D6', '#E2F5E6', '#F1E4FF', '#FFF1C7', '#DFF4F7'];
const skins = ['#F6D2B5', '#E8B994', '#C98E66', '#F3C9A4'];
const hairs = ['#2B2B33', '#5A3A28', '#1F1F24', '#8A5A3B'];
const shirts = ['#3E6FD8', '#E0734F', '#3D9A6A', '#7A5AC8', '#C9A227', '#2F8F9D'];

const hairShapes = [
  // 短发
  'M19 27c0-10 6-16 13-16s13 6 13 16c-3-5-7-8-13-8s-10 3-13 8z',
  // 长发
  'M18 30c0-12 6-19 14-19s14 7 14 19v15h-6V29c-2-5-5-7-8-7s-6 2-8 7v16h-6z',
  // 侧分
  'M19 28c0-11 6-17 14-17 7 0 12 5 12 13-5-1-9-4-11-8-3 6-9 10-15 12z',
  // 丸子头
  'M19 27c0-10 6-16 13-16s13 6 13 16c-3-5-7-8-13-8s-10 3-13 8zM32 4a6 6 0 1 1 0 12a6 6 0 1 1 0-12z',
];

function svg(index: number) {
  const pick = <T,>(list: T[], salt: number) => list[(index * 7 + salt) % list.length];
  const skin = pick(skins, 1);
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">',
    `<rect width="64" height="64" fill="${pick(backgrounds, 0)}"/>`,
    `<path d="M10 64c2-13 10-20 22-20s20 7 22 20z" fill="${pick(shirts, 3)}"/>`,
    `<rect x="27" y="35" width="10" height="11" rx="3" fill="${skin}"/>`,
    `<ellipse cx="32" cy="27" rx="12" ry="13" fill="${skin}"/>`,
    `<path d="${hairShapes[index % hairShapes.length]}" fill="${pick(hairs, 2)}"/>`,
    '<circle cx="27.5" cy="28" r="1.6" fill="#2B2B33"/>',
    '<circle cx="36.5" cy="28" r="1.6" fill="#2B2B33"/>',
    '<path d="M28.5 33.5q3.5 3 7 0" stroke="#9C5B45" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
    '</svg>',
  ].join('');
}

const avatars = Array.from({ length: 12 }, (_, index) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg(index))}`,
);

/** 每个新名字按出现顺序分到下一张，同一个名字总是同一张（12 人以内不重复）。 */
const assigned = new Map<string, string>();
export function demoAvatar(name: string) {
  if (!assigned.has(name)) assigned.set(name, avatars[assigned.size % avatars.length]);
  return assigned.get(name);
}
