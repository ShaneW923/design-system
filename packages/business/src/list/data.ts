export const contractStates = ['待签署', '履约中', '已完成'];
export const contractTypes = ['服务合同', '协作合同', '采购合同'];
export const listPeople = ['林一', '陈二', '周三', '王四'];
export interface ContractRecord {
  id: string;
  name: string;
  type: string;
  partyA: string;
  partyB: string;
  amount: number;
  signedAt: string;
  owner: string;
  note: string;
  status: string;
  done: number;
  total: number;
  marked: boolean;
}
export function makeContracts(count = 27): ContractRecord[] {
  const names = ['平台维护服务', '项目协作支持', '设备采购支持'];
  return Array.from({ length: count }, (_, index) => ({
    id: `CT202612${String(index + 1).padStart(3, '0')}`,
    name: `${names[index % 3]}合同 ${String(index + 1).padStart(2, '0')}`,
    type: contractTypes[index % 3],
    partyA: '协作中心',
    partyB: ['项目服务组', '技术支持组', '运营支持组'][index % 3],
    amount: 12800.5 + index * 2400,
    signedAt: `2026-12-${String((index % 9) + 1).padStart(2, '0')}`,
    owner: listPeople[index % 4],
    note: index % 2 ? '按阶段确认交付，完成后统一归档。' : '请在签署前核对双方信息。',
    status: contractStates[index % 3],
    done: index % 3 === 2 ? 5 : index % 3 === 1 ? 3 : 0,
    total: 5,
    marked: false,
  }));
}
export const formatAmount = (amount: number) =>
  `¥${amount.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
export const articleTypes = ['公告', '制度', '经验分享'];
export interface ArticleRecord {
  id: string;
  title: string;
  type: string;
  body: string;
  summary: string;
  owner: string;
  time: string;
  image?: string;
  views: number;
  likes: number;
  favorites: number;
  comments: number;
  liked: boolean;
  favorited: boolean;
}
export function makeArticles(count = 23): ArticleRecord[] {
  const titles = [
    '本月项目协作与交付安排',
    '文档归档和版本管理规范',
    '如何组织一次有效的阶段评审',
  ];
  const paragraphs = [
    '为便于成员及时了解项目安排，本次集中整理了近期需要关注的协作' +
    '事项、交付节点和资料要求。请结合当前任务核对进度，并在需要支' +
    '持时联系负责人。',
    '第一步，确认本阶段的目标和分工。每个任务应写明负责人、计划完' +
    '成时间与交付内容，相关资料放在统一目录中，便于后续查阅。',
    '第二步，在阶段评审前同步进展与风险。对尚未解决的问题补充背景' +
    '、影响范围与需要协助的事项，避免遗漏关键信息。',
    '第三步，完成验收后整理结论与经验。保留关键决定和版本记录，让' +
    '后续协作可以沿用已确认的流程。',
  ];
  return Array.from({ length: count }, (_, index) => ({
    id: `DOC${1001 + index}`,
    title: `${titles[index % 3]}${index > 2 ? ` · ${index + 1}` : ''}`,
    type: articleTypes[index % 3],
    body: paragraphs.join('\n\n'),
    summary: paragraphs[0],
    owner: listPeople[index % 4],
    time: `2026-12-${String(9 - (index % 9)).padStart(2, '0')} 10:30`,
    image: index % 3 === 2 ? undefined : ['collaboration', 'documents'][index % 2],
    views: 1260 - index * 31,
    likes: 12 + index,
    favorites: 4 + (index % 5),
    comments: index % 6,
    liked: false,
    favorited: false,
  }));
}
