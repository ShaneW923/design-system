import type { Meta, StoryObj } from '@storybook/react-vite';
import { BasicTablePage } from '@ds/business';
import { Demo, DocPage, FullscreenLink } from '../../components/DocPage';
export default {title:'业务组件/表格/基础表格'} satisfies Meta;
const fullscreen:Partial<StoryObj>={parameters:{layout:'fullscreen'},decorators:[Story=><div style={{position:'fixed',inset:0,overflow:'auto',display:'flex',flexDirection:'column'}}><Story/></div>]};
export const Page:StoryObj={name:'基础表格',render:()=> <DocPage title="基础表格" desc="用统一的区块组织数据浏览与操作。" usage={['快捷视图和搜索改了就查，筛选变化回到第一页并清空已选。', '高级筛选确认后应用，勾选支持跨页保留。', '固定列用于横向内容较多的表格。']}>
<Demo id="default" title="默认" frame extra={<FullscreenLink id="业务组件-表格-基础表格--default"/>}><BasicTablePage /></Demo>
<Demo id="compact" title="紧凑" frame extra={<FullscreenLink id="业务组件-表格-基础表格--compact"/>}><BasicTablePage density="compact"/></Demo>
<Demo id="loose" title="宽松" frame extra={<FullscreenLink id="业务组件-表格-基础表格--loose"/>}><BasicTablePage density="loose"/></Demo>
<Demo id="zebra" title="斑马纹" frame extra={<FullscreenLink id="业务组件-表格-基础表格--zebra"/>}><BasicTablePage zebra/></Demo>
<Demo id="fixed" title="固定列" frame extra={<FullscreenLink id="业务组件-表格-基础表格--fixed"/>}><BasicTablePage fixedColumns/></Demo>
<Demo id="empty" title="空" frame extra={<FullscreenLink id="业务组件-表格-基础表格--empty"/>}><BasicTablePage empty/></Demo>
<Demo id="error" title="加载失败" frame extra={<FullscreenLink id="业务组件-表格-基础表格--error"/>}><BasicTablePage failFirstLoad/></Demo>
</DocPage>};
export const Default:StoryObj={...fullscreen,tags:['!dev'],name:'默认',render:()=> <BasicTablePage />};
export const Compact:StoryObj={...fullscreen,tags:['!dev'],name:'紧凑',render:()=> <BasicTablePage density="compact"/>};
export const Loose:StoryObj={...fullscreen,tags:['!dev'],name:'宽松',render:()=> <BasicTablePage density="loose"/>};
export const Zebra:StoryObj={...fullscreen,tags:['!dev'],name:'斑马纹',render:()=> <BasicTablePage zebra/>};
export const Fixed:StoryObj={...fullscreen,tags:['!dev'],name:'固定列',render:()=> <BasicTablePage fixedColumns/>};
export const Empty:StoryObj={...fullscreen,tags:['!dev'],name:'空',render:()=> <BasicTablePage empty/>};
export const Error:StoryObj={...fullscreen,tags:['!dev'],name:'加载失败',render:()=> <BasicTablePage failFirstLoad/>};
