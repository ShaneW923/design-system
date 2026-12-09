import type { Meta, StoryObj } from '@storybook/react-vite';
import { CrossTablePage } from '@ds/business';
import { Demo, DocPage, FullscreenLink } from '../../components/DocPage';
export default {title:'业务组件/表格/交叉表格'} satisfies Meta;
const fullscreen:Partial<StoryObj>={parameters:{layout:'fullscreen'},decorators:[Story=><div style={{position:'fixed',inset:0,overflow:'auto',display:'flex',flexDirection:'column'}}><Story/></div>]};
export const Page:StoryObj={name:'交叉表格',render:()=> <DocPage title="交叉表格" desc="用统一的区块组织数据浏览与操作。" usage={['多级表头组织对比维度，分组合并减少重复。', '数字右对齐，合计使用加粗。', '差值上升为绿、下降为红，沿用参考图方向；业务语义确定后再调整。']}>
<Demo id="default" title="分组与合计" frame extra={<FullscreenLink id="业务组件-表格-交叉表格--default"/>}><CrossTablePage /></Demo>
</DocPage>};
export const Default:StoryObj={...fullscreen,tags:['!dev'],name:'分组与合计',render:()=> <CrossTablePage />};
