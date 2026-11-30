import { useState } from 'react';
import { BadgeGallery } from './BadgeGallery';
import { CollapseGallery } from './CollapseGallery';
import { ConfigProviderGallery } from './ConfigProviderGallery';
import { DescriptionsGallery } from './DescriptionsGallery';
import { EventTimelineGallery } from './EventTimelineGallery';
import { GridGallery } from './GridGallery';
import { ListGallery } from './ListGallery';
import { ManagementIconsGallery } from './ManagementIconsGallery';
import { MenuGallery } from './MenuGallery';
import { UtilGallery } from './UtilGallery';
import { ControlledTreeGallery } from './ControlledTreeGallery';
import { ImageResourceGallery } from './MediaGuideGallery';
import { AutoComplete, Card, Dropdown, Flex, Form, Image, Message, Notification, Popconfirm } from '../components';
import { Button, Text, Dialog, Cascader, Mentions, TreeSelect } from '../components';

export const parityGalleryIds = ['icon', 'flex', 'grid', 'dropdown', 'auto-complete', 'form', 'badge', 'card', 'collapse', 'descriptions', 'image', 'list', 'timeline', 'tree', 'message', 'notification', 'popconfirm', 'config-provider', 'menu', 'tree-select', 'util'] as const;

export function ParityGallery({ id }: { id: string }) {
  const [picked, setPicked] = useState('未选择');
  const [treeValue, setTreeValue] = useState<string[]>([]);
  const [expanded, setExpanded] = useState<string[]>(['root']);
  const [text, setText] = useState('');
  const [saved, setSaved] = useState('未提交');
  const [confirmed, setConfirmed] = useState('未确认');
  const [note, setNote] = useState(true);
  const [notice, setNotice] = useState(true);
  if (id === 'icon') return <ManagementIconsGallery/>;
  if (id === 'flex') return <Flex wrap gap={3}><Button>第一项</Button><Button variant="secondary">第二项</Button><Button variant="quiet">窄容器可换行</Button></Flex>;
  if (id === 'grid') return <GridGallery />;
  if (id === 'dropdown') return <><Dropdown label="更多操作" items={[{ id: 'copy', label: '复制' }, { id: 'disabled', label: '不可用', disabled: true }]} onSelect={setPicked} /><Text>{picked}</Text><NestedOverlayExample /></>;
  if (id === 'auto-complete') return <AutoComplete label="工作区" value={text} onChange={setText} options={['研究工作区', '协作工作区']} />;
  if (id === 'form') return <Form label="示例表单" onSubmit={() => setSaved('已提交本地草稿')}><Text>{saved}</Text><Button type="submit">提交</Button></Form>;
  if (id === 'badge') return <BadgeGallery />;
  if (id === 'card') return <Card title="研究计划" extra={<Button variant="quiet">详情</Button>}><Text>卡片只组织标题和内容，不请求数据。</Text></Card>;
  if (id === 'collapse') return <CollapseGallery />;
  if (id === 'descriptions') return <DescriptionsGallery />;
  if (id === 'image') return <ImageResourceGallery />;
  if (id === 'list') return <ListGallery />;
  if (id === 'timeline') return <EventTimelineGallery />;
  if (id === 'tree') return <ControlledTreeGallery/>;
  if (id === 'message') return note ? <Message title="已保存演示" onClose={() => setNote(false)}>这不是全局队列。</Message> : <Text>提示已关闭。</Text>;
  if (id === 'notification') return notice ? <Notification title="有一条待查看事项" description="通知留在页面上，直到明确关闭。" onClose={() => setNotice(false)} /> : <Text>通知已关闭。</Text>;
  if (id === 'popconfirm') return <><Popconfirm label="移除示例" title="确认移除这项演示？" onConfirm={() => setConfirmed('已确认移除')} /><Text>{confirmed}</Text></>;
  if (id === 'config-provider') return <ConfigProviderGallery />;
  if (id === 'menu') return <MenuGallery />;
  if (id === 'tree-select') return <><TreeSelect presentation="dropdown" label="下拉资料选择" nodes={[{ id:'root', label:'研究', selectable:false, children:[{ id:'a', label:'资料 A' }, { id:'b', label:'资料 B' }, { id:'locked', label:'不可选', disabled:true }] }]} value={treeValue} onValueChange={setTreeValue} expandedKeys={expanded} onExpandedChange={setExpanded} /><Text>当前选择：{treeValue.join('、') || '无'}</Text></>;
  if (id === 'util') return <UtilGallery />;
  return null;
}

function NestedOverlayExample() {
  const [path, setPath] = useState<string[]>([]), [text, setText] = useState(''), [mention, setMention] = useState('请 @');
  return <Dialog title="嵌套浮层检查" trigger={<Button variant="secondary">在对话框中检查浮层</Button>}>
    <Dropdown label="对话框操作" items={[{ id:'view', label:'查看示例' }, { id:'locked', label:'不可用', disabled:true }]} onSelect={() => undefined} />
    <AutoComplete label="对话框补全" value={text} onChange={setText} options={['研究工作区', '协作工作区']} />
    <Cascader label="对话框级联" value={path} onChange={setPath} options={[{ value:'east', label:'东区', children:[{ value:'docs', label:'资料库' }] }]} />
    <Mentions label="对话框备注" value={mention} onChange={setMention} options={['林可', '周宁']} />
    <Popconfirm label="确认示例" title="是否执行本地演示？" onConfirm={() => undefined} />
    <Image alt="嵌套预览" />
    <Button variant="secondary">末尾动作</Button>
  </Dialog>;
}
