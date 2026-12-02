/**
 * 国内主流设计系统的色板色相（只用于 Playground 调研）。
 * 取每个色板的基准档：Arco 第 6 档（arco.css）、Ant Design 主色（@ant-design/colors presetPrimaryColors）、
 * Semi 第 5 档（@douyinfe/semi-theme-default _palette.scss）。H 为 OKLCH 色相角。采集时间：2026-11-26。
 */
export interface HueSwatch {
  name: string;
  hex: string;
  H: number;
  L: number;
  C: number;
}

export const hueSystems: Record<string, HueSwatch[]> = {
  "当前色板": [
    {
      "name": "red",
      "hex": "#F5212D",
      "H": 26,
      "L": 62,
      "C": 0.238
    },
    {
      "name": "orange",
      "hex": "#FF7D00",
      "H": 52,
      "L": 73,
      "C": 0.188
    },
    {
      "name": "yellow",
      "hex": "#FAAD14",
      "H": 76,
      "L": 80,
      "C": 0.165
    },
    {
      "name": "green",
      "hex": "#00B42A",
      "H": 144,
      "L": 67,
      "C": 0.214
    },
    {
      "name": "brand",
      "hex": "#2E81FD",
      "H": 259,
      "L": 62,
      "C": 0.201
    },
    {
      "name": "purple",
      "hex": "#8170F9",
      "H": 285,
      "L": 63,
      "C": 0.197
    }
  ],
  "Arco Design": [
    {
      "name": "red",
      "hex": "#F53F3F",
      "H": 26,
      "L": 64,
      "C": 0.218
    },
    {
      "name": "orangered",
      "hex": "#F77234",
      "H": 43,
      "L": 70,
      "C": 0.179
    },
    {
      "name": "orange",
      "hex": "#FF7D00",
      "H": 52,
      "L": 73,
      "C": 0.188
    },
    {
      "name": "gold",
      "hex": "#F7BA1E",
      "H": 84,
      "L": 82,
      "C": 0.163
    },
    {
      "name": "yellow",
      "hex": "#FADC19",
      "H": 99,
      "L": 89,
      "C": 0.181
    },
    {
      "name": "lime",
      "hex": "#9FDB1D",
      "H": 127,
      "L": 82,
      "C": 0.206
    },
    {
      "name": "green",
      "hex": "#00B42A",
      "H": 144,
      "L": 67,
      "C": 0.214
    },
    {
      "name": "cyan",
      "hex": "#14C9C9",
      "H": 195,
      "L": 76,
      "C": 0.127
    },
    {
      "name": "blue",
      "hex": "#3491FA",
      "H": 254,
      "L": 66,
      "C": 0.178
    },
    {
      "name": "arcoblue",
      "hex": "#165DFF",
      "H": 263,
      "L": 55,
      "C": 0.249
    },
    {
      "name": "purple",
      "hex": "#722ED1",
      "H": 296,
      "L": 49,
      "C": 0.228
    },
    {
      "name": "pinkpurple",
      "hex": "#D91AD9",
      "H": 328,
      "L": 63,
      "C": 0.278
    },
    {
      "name": "magenta",
      "hex": "#F5319D",
      "H": 353,
      "L": 65,
      "C": 0.243
    }
  ],
  "Ant Design": [
    {
      "name": "red",
      "hex": "#F5222D",
      "H": 26,
      "L": 62,
      "C": 0.238
    },
    {
      "name": "volcano",
      "hex": "#FA541C",
      "H": 37,
      "L": 67,
      "C": 0.211
    },
    {
      "name": "orange",
      "hex": "#FA8C16",
      "H": 58,
      "L": 74,
      "C": 0.172
    },
    {
      "name": "gold",
      "hex": "#FAAD14",
      "H": 76,
      "L": 80,
      "C": 0.165
    },
    {
      "name": "yellow",
      "hex": "#FADB14",
      "H": 99,
      "L": 89,
      "C": 0.182
    },
    {
      "name": "lime",
      "hex": "#A0D911",
      "H": 127,
      "L": 82,
      "C": 0.206
    },
    {
      "name": "green",
      "hex": "#52C41A",
      "H": 138,
      "L": 73,
      "C": 0.218
    },
    {
      "name": "cyan",
      "hex": "#13C2C2",
      "H": 195,
      "L": 74,
      "C": 0.124
    },
    {
      "name": "blue",
      "hex": "#1677FF",
      "H": 259,
      "L": 60,
      "C": 0.219
    },
    {
      "name": "geekblue",
      "hex": "#2F54EB",
      "H": 267,
      "L": 52,
      "C": 0.23
    },
    {
      "name": "purple",
      "hex": "#722ED1",
      "H": 296,
      "L": 49,
      "C": 0.228
    },
    {
      "name": "magenta",
      "hex": "#EB2F96",
      "H": 353,
      "L": 63,
      "C": 0.235
    }
  ],
  "Semi Design": [
    {
      "name": "pink",
      "hex": "#E91E63",
      "H": 10,
      "L": 61,
      "C": 0.23
    },
    {
      "name": "red",
      "hex": "#F93920",
      "H": 31,
      "L": 64,
      "C": 0.23
    },
    {
      "name": "orange",
      "hex": "#FC8800",
      "H": 57,
      "L": 74,
      "C": 0.179
    },
    {
      "name": "amber",
      "hex": "#F0B114",
      "H": 82,
      "L": 80,
      "C": 0.161
    },
    {
      "name": "yellow",
      "hex": "#FAC800",
      "H": 90,
      "L": 85,
      "C": 0.174
    },
    {
      "name": "lime",
      "hex": "#9BD100",
      "H": 126,
      "L": 79,
      "C": 0.202
    },
    {
      "name": "light-green",
      "hex": "#7BB63C",
      "H": 132,
      "L": 71,
      "C": 0.164
    },
    {
      "name": "green",
      "hex": "#3BB346",
      "H": 145,
      "L": 68,
      "C": 0.183
    },
    {
      "name": "teal",
      "hex": "#00B3A1",
      "H": 182,
      "L": 69,
      "C": 0.123
    },
    {
      "name": "cyan",
      "hex": "#05A4B6",
      "H": 209,
      "L": 66,
      "C": 0.113
    },
    {
      "name": "light-blue",
      "hex": "#0095EE",
      "H": 246,
      "L": 65,
      "C": 0.168
    },
    {
      "name": "blue",
      "hex": "#0064FA",
      "H": 261,
      "L": 56,
      "C": 0.237
    },
    {
      "name": "indigo",
      "hex": "#3F51B5",
      "H": 271,
      "L": 48,
      "C": 0.159
    },
    {
      "name": "violet",
      "hex": "#6A3AC7",
      "H": 293,
      "L": 49,
      "C": 0.205
    },
    {
      "name": "ai-purple",
      "hex": "#A647FF",
      "H": 303,
      "L": 61,
      "C": 0.256
    },
    {
      "name": "purple",
      "hex": "#9E28B3",
      "H": 321,
      "L": 52,
      "C": 0.217
    }
  ]
};
