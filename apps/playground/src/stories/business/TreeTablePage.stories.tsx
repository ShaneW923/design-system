import type { Meta, StoryObj } from '@storybook/react-vite';
import { TreeTablePage } from '@ds/business';
import { Demo, DocPage, FullscreenLink } from '../../components/DocPage';
export default {title:'业务组件/表格/树形表格'} satisfies Meta;
const fullscreen:Partial<StoryObj>={parameters:{layout:'fullscreen'},decorators:[Story=><div style={{position:'fixed',inset:0,overflow:'auto',display:'flex',flexDirection:'column'}}><Story/></div>]};
export const Page:StoryObj={name:'树形表格',render:()=> <DocPage title="树形表格" desc="用统一的区块组织数据浏览与操作。" usage={['筛选命中子行时保留父行并自动展开，便于理解所属关系。', '勾选父行默认联动所有子行，避免遗漏下级。', '状态、人员、成员组与空值使用共用单元格。']}>
<Demo id="default" title="序号" frame extra={<FullscreenLink id="业务组件-表格-树形表格--default"/>}><TreeTablePage /></Demo>
<Demo id="selection" title="勾选" frame extra={<FullscreenLink id="业务组件-表格-树形表格--selection"/>}><TreeTablePage selection/></Demo>
<Demo id="expanded" title="展开全部" frame extra={<FullscreenLink id="业务组件-表格-树形表格--expanded"/>}><TreeTablePage expandAll/></Demo>
<Demo id="filtered" title="筛选命中子行" frame extra={<FullscreenLink id="业务组件-表格-树形表格--filtered"/>}><TreeTablePage initialKeyword="任务 1-2"/></Demo>
<Demo id="empty" title="空" frame extra={<FullscreenLink id="业务组件-表格-树形表格--empty"/>}><TreeTablePage empty/></Demo>
</DocPage>};
export const Default:StoryObj={...fullscreen,tags:['!dev'],name:'序号',render:()=> <TreeTablePage />};
export const Selection:StoryObj={...fullscreen,tags:['!dev'],name:'勾选',render:()=> <TreeTablePage selection/>};
export const Expanded:StoryObj={...fullscreen,tags:['!dev'],name:'展开全部',render:()=> <TreeTablePage expandAll/>};
export const Filtered:StoryObj={...fullscreen,tags:['!dev'],name:'筛选命中子行',render:()=> <TreeTablePage initialKeyword="任务 1-2"/>};
export const Empty:StoryObj={...fullscreen,tags:['!dev'],name:'空',render:()=> <TreeTablePage empty/>};
