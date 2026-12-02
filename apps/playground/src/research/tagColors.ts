/**
 * 黄色 / 橙色标签对照（只用于 Playground 调研）。
 * 色值取自各方案的官方包：antd Tag preset、arco.css、Semi tag mixin、
 * @atlaskit/tokens、@primer/primitives、@radix-ui/colors。采集时间：2026-11-26。
 */
export interface TagSample {
  label: string;
  /** 原始底色（可能带透明度） */
  bg: string;
  /** 叠在白底上的结果 */
  bgFlat: string;
  text: string;
  bgH: number;
  textH: number;
  contrast: number;
}

export interface TagSystem {
  name: string;
  source: string;
  tags: TagSample[];
  /** 橙 vs 黄：底色差 / 文字色差（OKLab ΔE×100） */
  bgDE: number;
  textDE: number;
  bgHueGap: number;
  textHueGap: number;
}

export const tagSystems: TagSystem[] = [
  {
    "name": "当前（改前）",
    "source": "packages/spec v5 初版",
    "tags": [
      {
        "label": "橙",
        "bg": "#FFE9DD",
        "bgFlat": "#FFE9DD",
        "text": "#833D00",
        "bgH": 51,
        "textH": 52,
        "contrast": 6.82
      },
      {
        "label": "黄",
        "bg": "#F9EBD8",
        "bgFlat": "#F9EBD8",
        "text": "#833D00",
        "bgH": 76,
        "textH": 52,
        "contrast": 6.8
      }
    ],
    "bgDE": 1.3,
    "textDE": 0.0,
    "bgHueGap": 25,
    "textHueGap": 0
  },
  {
    "name": "金黄底方案（已弃用）",
    "source": "packages/spec",
    "tags": [
      {
        "label": "橙",
        "bg": "#FFE9DD",
        "bgFlat": "#FFE9DD",
        "text": "#833D00",
        "bgH": 51,
        "textH": 52,
        "contrast": 6.82
      },
      {
        "label": "黄",
        "bg": "#EEC891",
        "bgFlat": "#EEC891",
        "text": "#323A44",
        "bgH": 76,
        "textH": 254,
        "contrast": 7.29
      }
    ],
    "bgDE": 11.2,
    "textDE": 16.6,
    "bgHueGap": 25,
    "textHueGap": 202
  },
  {
    "name": "当前（主流做法）",
    "source": "浅黄底 yellow/01 + 金棕字 yellow/10",
    "tags": [
      {
        "label": "橙",
        "bg": "#FFE9DD",
        "bgFlat": "#FFE9DD",
        "text": "#833D00",
        "bgH": 51,
        "textH": 52,
        "contrast": 6.82
      },
      {
        "label": "黄",
        "bg": "#FFF7ED",
        "bgFlat": "#FFF7ED",
        "text": "#996800",
        "bgH": 76,
        "textH": 76,
        "contrast": 4.56
      }
    ],
    "bgDE": 3.5,
    "textDE": 12.2,
    "bgHueGap": 25,
    "textHueGap": 24
  },
  {
    "name": "Ant Design 5",
    "source": "antd Tag：底 1 档 / 文字 7 档",
    "tags": [
      {
        "label": "orange",
        "bg": "#FFF7E6",
        "bgFlat": "#FFF7E6",
        "text": "#D46B08",
        "bgH": 86,
        "textH": 53,
        "contrast": 3.34
      },
      {
        "label": "gold",
        "bg": "#FFFBE6",
        "bgFlat": "#FFFBE6",
        "text": "#D48806",
        "bgH": 98,
        "textH": 70,
        "contrast": 2.76
      },
      {
        "label": "yellow",
        "bg": "#FEFFE6",
        "bgFlat": "#FEFFE6",
        "text": "#D4B106",
        "bgH": 109,
        "textH": 95,
        "contrast": 2.05
      }
    ],
    "bgDE": 2.1,
    "textDE": 17.1,
    "bgHueGap": 23,
    "textHueGap": 42
  },
  {
    "name": "Arco Design",
    "source": "arco.css Tag：底 1 档 / 文字 6 档",
    "tags": [
      {
        "label": "orange",
        "bg": "#FFF7E8",
        "bgFlat": "#FFF7E8",
        "text": "#FF7D00",
        "bgH": 83,
        "textH": 52,
        "contrast": 2.41
      },
      {
        "label": "gold",
        "bg": "#FFFCE8",
        "bgFlat": "#FFFCE8",
        "text": "#F7BA1E",
        "bgH": 100,
        "textH": 84,
        "contrast": 1.7
      }
    ],
    "bgDE": 1.3,
    "textDE": 13.8,
    "bgHueGap": 17,
    "textHueGap": 32
  },
  {
    "name": "Semi Design",
    "source": "Tag light：5 档 15% / 文字 8 档",
    "tags": [
      {
        "label": "orange",
        "bg": "rgba(252,136,0,0.15)",
        "bgFlat": "#FFEDD9",
        "text": "#7E3100",
        "bgH": 70,
        "textH": 45,
        "contrast": 7.9
      },
      {
        "label": "amber",
        "bg": "rgba(240,177,20,0.15)",
        "bgFlat": "#FDF3DC",
        "text": "#784606",
        "bgH": 87,
        "textH": 64,
        "contrast": 7.11
      },
      {
        "label": "yellow",
        "bg": "rgba(250,200,0,0.15)",
        "bgFlat": "#FEF7D9",
        "text": "#7D6A00",
        "bgH": 96,
        "textH": 97,
        "contrast": 4.96
      }
    ],
    "bgDE": 2.6,
    "textDE": 14.8,
    "bgHueGap": 26,
    "textHueGap": 52
  },
  {
    "name": "Atlassian",
    "source": "accent subtler / text.accent",
    "tags": [
      {
        "label": "orange",
        "bg": "#FCE4A6",
        "bgFlat": "#FCE4A6",
        "text": "#9E4C00",
        "bgH": 89,
        "textH": 52,
        "contrast": 4.81
      },
      {
        "label": "yellow",
        "bg": "#F5E989",
        "bgFlat": "#F5E989",
        "text": "#7F5F01",
        "bgH": 102,
        "textH": 85,
        "contrast": 4.77
      }
    ],
    "bgDE": 4.2,
    "textDE": 7.2,
    "bgHueGap": 13,
    "textHueGap": 33
  },
  {
    "name": "GitHub Primer",
    "source": "severe / attention（muted 底）",
    "tags": [
      {
        "label": "severe 橙",
        "bg": "#FFF1E5",
        "bgFlat": "#FFF1E5",
        "text": "#BC4C00",
        "bgH": 63,
        "textH": 45,
        "contrast": 4.55
      },
      {
        "label": "attention 黄",
        "bg": "#FFF8C5",
        "bgFlat": "#FFF8C5",
        "text": "#9A6700",
        "bgH": 101,
        "textH": 75,
        "contrast": 4.52
      }
    ],
    "bgDE": 5.1,
    "textDE": 8.4,
    "bgHueGap": 38,
    "textHueGap": 30
  },
  {
    "name": "Radix Colors",
    "source": "a3 底 / 11 档文字",
    "tags": [
      {
        "label": "orange",
        "bg": "#ff9c0029",
        "bgFlat": "#FFEFD6",
        "text": "#CC4E00",
        "bgH": 79,
        "textH": 43,
        "contrast": 3.99
      },
      {
        "label": "amber",
        "bg": "#ffde003d",
        "bgFlat": "#FFF7C2",
        "text": "#AB6400",
        "bgH": 100,
        "textH": 64,
        "contrast": 4.25
      },
      {
        "label": "yellow",
        "bg": "#ffee0047",
        "bgFlat": "#FFFAB8",
        "text": "#9E6C00",
        "bgH": 104,
        "textH": 77,
        "contrast": 4.27
      }
    ],
    "bgDE": 5.5,
    "textDE": 10.2,
    "bgHueGap": 25,
    "textHueGap": 34
  }
];
