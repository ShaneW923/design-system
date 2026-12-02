import { palettes, resolveSemantic } from '@ds/spec';

/**
 * 配色方案调研数据（只用于 Playground 对比，不属于 spec）。
 * 色值取自各方案发布在 npm 上的官方包，来源见 source 字段。采集时间：2026-11-26。
 */
export interface ColorSystem {
  id: string;
  name: string;
  source: string;
  note: string;
  /** 状态实底（按钮等） */
  solid: { primary: string; success: string; warning: string; danger: string };
  /** 提示条里的状态图标 */
  icon: { info: string; success: string; warning: string; danger: string };
  /** 提示条浅底 */
  alertBg: { info: string; success: string; warning: string; danger: string };
  /** 该方案设计为配深色文字的实底 */
  darkText: string[];
  /** 成功 / 警告色阶（用于对比明度曲线） */
  scales: { success: string[]; warning: string[] } | null;
}

const others: ColorSystem[] = [
  {
    "id": "arco",
    "name": "Arco Design",
    "source": "@arco-design/web-react 2.66 arco.css",
    "note": "第 6 档为主色；警告用橙",
    "solid": {
      "primary": "#165DFF",
      "success": "#00B42A",
      "warning": "#FF7D00",
      "danger": "#F53F3F"
    },
    "icon": {
      "success": "#00B42A",
      "warning": "#FF7D00",
      "danger": "#F53F3F",
      "info": "#165DFF"
    },
    "alertBg": {
      "info": "#E8F3FF",
      "success": "#E8FFEA",
      "warning": "#FFF7E8",
      "danger": "#FFECE8"
    },
    "darkText": [],
    "scales": {
      "success": [
        "#E8FFEA",
        "#AFF0B5",
        "#7BE188",
        "#4CD263",
        "#23C343",
        "#00B42A",
        "#009A29",
        "#008026",
        "#006622",
        "#004D1C"
      ],
      "warning": [
        "#FFF7E8",
        "#FFE4BA",
        "#FFCF8B",
        "#FFB65D",
        "#FF9A2E",
        "#FF7D00",
        "#D25F00",
        "#A64500",
        "#792E00",
        "#4D1B00"
      ]
    }
  },
  {
    "id": "antd",
    "name": "Ant Design 5",
    "source": "@ant-design/colors 7 · antd/theme seed",
    "note": "警告用金色 gold；危险用 red-5",
    "solid": {
      "primary": "#1677FF",
      "success": "#52C41A",
      "warning": "#FAAD14",
      "danger": "#FF4D4F"
    },
    "icon": {
      "success": "#52C41A",
      "warning": "#FAAD14",
      "danger": "#FF4D4F",
      "info": "#1677FF"
    },
    "alertBg": {
      "info": "#E6F4FF",
      "success": "#F6FFED",
      "warning": "#FFFBE6",
      "danger": "#FFF1F0"
    },
    "darkText": [],
    "scales": {
      "success": [
        "#F6FFED",
        "#D9F7BE",
        "#B7EB8F",
        "#95DE64",
        "#73D13D",
        "#52C41A",
        "#389E0D",
        "#237804",
        "#135200",
        "#092B00"
      ],
      "warning": [
        "#FFFBE6",
        "#FFF1B8",
        "#FFE58F",
        "#FFD666",
        "#FFC53D",
        "#FAAD14",
        "#D48806",
        "#AD6800",
        "#874D00",
        "#613400"
      ]
    }
  },
  {
    "id": "semi",
    "name": "Semi Design（抖音）",
    "source": "@douyinfe/semi-theme-default 2",
    "note": "第 0–9 档，状态色取第 5 档",
    "solid": {
      "primary": "#0064FA",
      "success": "#3BB346",
      "warning": "#FC8800",
      "danger": "#F93920"
    },
    "icon": {
      "success": "#3BB346",
      "warning": "#FC8800",
      "danger": "#F93920",
      "info": "#0064FA"
    },
    "alertBg": {
      "info": "#EAF5FF",
      "success": "#ECF7EC",
      "warning": "#FFF8EA",
      "danger": "#FEF2ED"
    },
    "darkText": [],
    "scales": {
      "success": [
        "#ECF7EC",
        "#D0F0D1",
        "#A4E0A7",
        "#7DD182",
        "#5AC262",
        "#3BB346",
        "#30953B",
        "#25772F",
        "#1B5924",
        "#113C18"
      ],
      "warning": [
        "#FFF8EA",
        "#FEEECC",
        "#FED998",
        "#FDC165",
        "#FDA633",
        "#FC8800",
        "#D26700",
        "#A84A00",
        "#7E3100",
        "#541D00"
      ]
    }
  },
  {
    "id": "element",
    "name": "Element Plus",
    "source": "element-plus 2 theme-chalk",
    "note": "只定义主色，浅色按比例与白色混合",
    "solid": {
      "primary": "#409EFF",
      "success": "#67C23A",
      "warning": "#E6A23C",
      "danger": "#F56C6C"
    },
    "icon": {
      "success": "#67C23A",
      "warning": "#E6A23C",
      "danger": "#F56C6C",
      "info": "#409EFF"
    },
    "alertBg": {
      "info": "#ECF5FF",
      "success": "#F0F9EB",
      "warning": "#FDF6EC",
      "danger": "#FEF0F0"
    },
    "darkText": [],
    "scales": {
      "success": [
        "#F0F9EB",
        "#E1F3D8",
        "#D1EDC4",
        "#B3E19D",
        "#95D475",
        "#67C23A",
        "#529B2E"
      ],
      "warning": [
        "#FDF6EC",
        "#FAECD8",
        "#F8E3C5",
        "#F3D19E",
        "#EEBE77",
        "#E6A23C",
        "#B88230"
      ]
    }
  },
  {
    "id": "radix",
    "name": "Radix Colors",
    "source": "@radix-ui/colors 3",
    "note": "12 档，第 9 档为实底；amber 设计为配深色文字",
    "solid": {
      "primary": "#0090FF",
      "success": "#46A758",
      "warning": "#FFC53D",
      "danger": "#E5484D"
    },
    "icon": {
      "success": "#46A758",
      "warning": "#FFC53D",
      "danger": "#E5484D",
      "info": "#0090FF"
    },
    "alertBg": {
      "info": "#FBFDFF",
      "success": "#FBFEFB",
      "warning": "#FEFDFB",
      "danger": "#FFFCFC"
    },
    "darkText": [
      "warning"
    ],
    "scales": {
      "success": [
        "#FBFEFB",
        "#F5FBF5",
        "#E9F6E9",
        "#DAF1DB",
        "#C9E8CA",
        "#B2DDB5",
        "#94CE9A",
        "#65BA74",
        "#46A758",
        "#3E9B4F",
        "#2A7E3B",
        "#203C25"
      ],
      "warning": [
        "#FEFDFB",
        "#FEFBE9",
        "#FFF7C2",
        "#FFEE9C",
        "#FBE577",
        "#F3D673",
        "#E9C162",
        "#E2A336",
        "#FFC53D",
        "#FFBA18",
        "#AB6400",
        "#4F3422"
      ]
    }
  },
  {
    "id": "carbon",
    "name": "IBM Carbon",
    "source": "@carbon/colors 11 · @carbon/themes white",
    "note": "support 色用于状态图标；警告用黄色配深色",
    "solid": {
      "primary": "#0F62FE",
      "success": "#24A148",
      "warning": "#F1C21B",
      "danger": "#DA1E28"
    },
    "icon": {
      "success": "#24A148",
      "warning": "#F1C21B",
      "danger": "#DA1E28",
      "info": "#0F62FE"
    },
    "alertBg": {
      "info": "#EDF5FF",
      "success": "#DEFBE6",
      "warning": "#FCF4D6",
      "danger": "#FFF1F1"
    },
    "darkText": [
      "warning"
    ],
    "scales": {
      "success": [
        "#DEFBE6",
        "#A7F0BA",
        "#6FDC8C",
        "#42BE65",
        "#24A148",
        "#198038",
        "#0E6027",
        "#044317",
        "#022D0D"
      ],
      "warning": [
        "#FCF4D6",
        "#FDDC69",
        "#F1C21B",
        "#D2A106",
        "#B28600",
        "#8E6A00",
        "#684E00",
        "#483700",
        "#302400"
      ]
    }
  },
  {
    "id": "primer",
    "name": "GitHub Primer",
    "source": "@primer/primitives 9 light",
    "note": "emphasis 实底均满足白字 4.5",
    "solid": {
      "primary": "#0969DA",
      "success": "#1F883D",
      "warning": "#9A6700",
      "danger": "#CF222E"
    },
    "icon": {
      "success": "#1F883D",
      "warning": "#9A6700",
      "danger": "#CF222E",
      "info": "#0969DA"
    },
    "alertBg": {
      "info": "#DDF4FF",
      "success": "#DAFBE1",
      "warning": "#FFF8C5",
      "danger": "#FFEBE9"
    },
    "darkText": [],
    "scales": null
  },
  {
    "id": "tailwind",
    "name": "Tailwind CSS",
    "source": "tailwindcss 3.4 colors",
    "note": "无语义；常见用法 green-600 / amber-500",
    "solid": {
      "primary": "#2563EB",
      "success": "#16A34A",
      "warning": "#F59E0B",
      "danger": "#DC2626"
    },
    "icon": {
      "success": "#16A34A",
      "warning": "#F59E0B",
      "danger": "#DC2626",
      "info": "#2563EB"
    },
    "alertBg": {
      "info": "#EFF6FF",
      "success": "#F0FDF4",
      "warning": "#FFFBEB",
      "danger": "#FEF2F2"
    },
    "darkText": [
      "warning"
    ],
    "scales": {
      "success": [
        "#F0FDF4",
        "#DCFCE7",
        "#BBF7D0",
        "#86EFAC",
        "#4ADE80",
        "#22C55E",
        "#16A34A",
        "#15803D",
        "#166534",
        "#14532D",
        "#052E16"
      ],
      "warning": [
        "#FFFBEB",
        "#FEF3C7",
        "#FDE68A",
        "#FCD34D",
        "#FBBF24",
        "#F59E0B",
        "#D97706",
        "#B45309",
        "#92400E",
        "#78350F",
        "#451A03"
      ]
    }
  }
];

/** 当前色板：直接从 spec 读取，改了色板会自动同步 */
const ours: ColorSystem = {
  id: 'ours',
  name: '当前色板',
  source: 'packages/spec',
  note: '主要操作用 brand 07；状态实底跟随国内主流 B 端设计系统用 06',
  solid: {
    primary: resolveSemantic('fill.primary', 'light'),
    success: resolveSemantic('fill.success', 'light'),
    warning: resolveSemantic('fill.warning', 'light'),
    danger: resolveSemantic('fill.error', 'light'),
  },
  icon: {
    info: resolveSemantic('icon.info', 'light'),
    success: resolveSemantic('icon.success', 'light'),
    warning: resolveSemantic('icon.warning', 'light'),
    danger: resolveSemantic('icon.error', 'light'),
  },
  alertBg: {
    info: palettes.brand[0],
    success: palettes.green[0],
    warning: palettes.orange[0],
    danger: palettes.red[0],
  },
  darkText: [],
  scales: { success: [...palettes.green], warning: [...palettes.orange] },
};

export const colorSystems: ColorSystem[] = [ours, ...others];
