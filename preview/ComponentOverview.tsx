import { useState } from 'react';
import { findAntdComponent, type AntdCategory, type AntdComponentEntry } from './antd-overview';
import { ComponentThumbnail } from './ComponentThumbnails';
import { sidebarGroups, type SidebarGroupDef } from './sidebar-navigation';

type OverviewTab = 'components' | 'foundations' | 'modules' | 'recipes' | 'all';

const tierGroups = sidebarGroups.filter(group => group.tier !== 'top');

const groupFallbackCategory: Record<string, AntdCategory> = {
  foundations: '通用',
  'comp-actions': '通用',
  'comp-layout': '布局',
  'comp-nav': '导航',
  'comp-entry': '数据录入',
  'comp-display': '数据展示',
  'comp-feedback': '反馈',
  modules: '数据展示',
  'recipe-layout': '布局',
  'recipe-forms': '数据录入',
  'recipe-settings': '数据录入',
  'recipe-business': '数据展示',
};

function countTier(tier: SidebarGroupDef['tier']) {
  return tierGroups.filter(group => group.tier === tier).reduce((sum, group) => sum + group.items.length, 0);
}

function itemSummary(id: string, tier: SidebarGroupDef['tier'], aliasHint?: string) {
  const official = findAntdComponent(id);
  if (official?.note) return official.note;
  if (aliasHint) return aliasHint;
  if (tier === 'foundations') return '设计规范与主题基础';
  if (tier === 'modules') return '成套领域组件与状态契约';
  return '由现有组件组合的场景配方';
}

export function ComponentOverview() {
  const [tab, setTab] = useState<OverviewTab>('components');
  const counts = {
    components: countTier('components'),
    foundations: countTier('foundations'),
    modules: countTier('modules'),
    recipes: countTier('recipes'),
  };
  const totalCount = counts.components + counts.foundations + counts.modules + counts.recipes;
  const visibleGroups = tab === 'all' ? tierGroups : tierGroups.filter(group => group.tier === tab);

  return (
    <div className="ds-taxonomy">
      <div className="ds-overview-filters" role="group" aria-label="组件总览筛选">
        <button type="button" className="ds-overview-filter" aria-pressed={tab === 'components'} onClick={() => setTab('components')}>
          基础组件<span>{counts.components}</span>
        </button>
        <button type="button" className="ds-overview-filter" aria-pressed={tab === 'foundations'} onClick={() => setTab('foundations')}>
          基础规范<span>{counts.foundations}</span>
        </button>
        <button type="button" className="ds-overview-filter" aria-pressed={tab === 'modules'} onClick={() => setTab('modules')}>
          领域套件<span>{counts.modules}</span>
        </button>
        <button type="button" className="ds-overview-filter" aria-pressed={tab === 'recipes'} onClick={() => setTab('recipes')}>
          场景配方<span>{counts.recipes}</span>
        </button>
        <button type="button" className="ds-overview-filter" aria-pressed={tab === 'all'} onClick={() => setTab('all')}>
          全部<span>{totalCount}</span>
        </button>
      </div>
      {visibleGroups.map((group, index) => {
        const fallbackCategory = groupFallbackCategory[group.id] ?? '通用';
        return (
          <section key={group.id} className="ds-taxonomy-section" aria-labelledby={`overview-${group.id}`}>
            <h2 id={`overview-${group.id}`}>
              <span className="ds-taxonomy-idx">{String(index + 1).padStart(2, '0')}</span>
              {group.label}
              <span>{group.items.length}</span>
            </h2>
            <ul>
              {group.items.map(item => {
                const official = findAntdComponent(item.id);
                const category = official?.category ?? fallbackCategory;
                const summary = itemSummary(item.id, group.tier, item.aliasHint);
                const dotKind = group.tier === 'recipes' ? 'pattern' : group.tier === 'modules' ? 'partial' : 'present';
                const dotLabel = group.tier === 'recipes' ? '场景配方' : group.tier === 'modules' ? '领域套件' : '公开组件';
                return (
                  <li key={item.id}>
                    <a href={`#${item.id}`} title={`${item.label} · ${summary}`}>
                      <div className="ds-overview-thumb">
                        <ComponentThumbnail id={item.id} category={category} />
                      </div>
                      <div className="ds-overview-meta">
                        <div className="ds-overview-title">
                          <strong>{item.label}</strong>
                          <span className="ds-overview-sub">{summary}</span>
                        </div>
                        <span
                          className="ds-status-dot"
                          data-coverage={dotKind}
                          aria-label={dotLabel}
                          title={dotLabel}
                        />
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

export function GapPanel({ entry }: { entry: AntdComponentEntry }) {
  return (
    <section aria-labelledby={`gap-${entry.id}`}>
      <div className="ds-section-title">
        <span>{entry.category}</span>
        <h2 id={`gap-${entry.id}`}>{entry.en} {entry.zh}</h2>
      </div>
      <p>未提供。{entry.note}</p>
      <p className="ds-caption">这一项只说明缺口。它不是公共导出，也不能当作已经实现的组件。</p>
    </section>
  );
}
