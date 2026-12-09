import type { Meta, StoryObj } from '@storybook/react-vite';
import { NestedTablePage } from '@ds/business';
import { Demo, DocPage, FullscreenLink } from '../../components/DocPage';
export default {title:'业务组件/表格/嵌套表格'} satisfies Meta;
const fullscreen:Partial<StoryObj>={parameters:{layout:'fullscreen'},decorators:[Story=><div style={{position:'fixed',inset:0,overflow:'auto',display:'flex',flexDirection:'column'}}><Story/></div>]};
export const Page:StoryObj={name:'嵌套表格',render:()=> <DocPage title="嵌套表格" desc="用统一的区块组织数据浏览与操作。" usage={['展开行用于查看关联明细，主表保持当前浏览位置。', '默认允许多行同时展开，以便比较。']}>
<Demo id="default" title="子表格" frame extra={<FullscreenLink id="业务组件-表格-嵌套表格--default"/>}><NestedTablePage /></Demo>
<Demo id="detail" title="描述列表" frame extra={<FullscreenLink id="业务组件-表格-嵌套表格--detail"/>}><NestedTablePage detail/></Demo>
</DocPage>};
export const Default:StoryObj={...fullscreen,tags:['!dev'],name:'子表格',render:()=> <NestedTablePage />};
export const Detail:StoryObj={...fullscreen,tags:['!dev'],name:'描述列表',render:()=> <NestedTablePage detail/>};
