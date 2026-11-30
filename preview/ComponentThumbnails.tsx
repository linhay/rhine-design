import type { AntdCategory } from './antd-overview';

interface ComponentThumbnailProps {
  id: string;
  category: AntdCategory;
}

export function ComponentThumbnail({ id, category }: ComponentThumbnailProps) {
  return (
    <svg
      width="164"
      height="50"
      viewBox="0 0 164 50"
      fill="none"
      aria-hidden="true"
      style={{ maxWidth: '100%', height: 'auto' }}
    >
      {renderGraphic(id, category)}
    </svg>
  );
}

function renderGraphic(id: string, category: AntdCategory) {
  switch (id) {
    case 'button':
    case 'button-actions':
    case 'float-button':
    case 'actions':
      return (
        <>
          <rect x="26" y="13" width="54" height="24" rx="5" fill="var(--ds-accent)" />
          <rect x="38" y="23" width="30" height="4" rx="2" fill="var(--ds-stage-bg)" opacity="0.9" />
          <rect x="88" y="13" width="50" height="24" rx="5" fill="var(--ds-stage-bg)" stroke="var(--ds-line-strong)" />
          <rect x="100" y="23" width="26" height="4" rx="2" fill="var(--ds-muted)" opacity="0.7" />
        </>
      );
    case 'input':
    case 'input-number':
    case 'auto-complete':
    case 'mentions':
    case 'forms':
    case 'single-search':
      return (
        <>
          <rect x="22" y="12" width="120" height="26" rx="5" fill="var(--ds-stage-bg)" stroke="var(--ds-accent)" strokeWidth="1.2" />
          <rect x="32" y="20" width="2" height="10" rx="1" fill="var(--ds-accent)" />
          <rect x="40" y="23" width="44" height="4" rx="2" fill="var(--ds-muted)" opacity="0.45" />
        </>
      );
    case 'segmented':
    case 'selection':
      return (
        <>
          <rect x="24" y="13" width="116" height="24" rx="12" fill="var(--ds-sidebar-bg)" stroke="var(--ds-line)" />
          <rect x="27" y="16" width="38" height="18" rx="9" fill="var(--ds-stage-bg)" stroke="var(--ds-line-strong)" />
          <rect x="37" y="23" width="18" height="4" rx="2" fill="var(--ds-ink)" opacity="0.75" />
          <rect x="75" y="23" width="18" height="4" rx="2" fill="var(--ds-muted)" opacity="0.5" />
          <rect x="111" y="23" width="18" height="4" rx="2" fill="var(--ds-muted)" opacity="0.5" />
        </>
      );
    case 'tabs':
    case 'summary-tabs':
      return (
        <>
          <line x1="20" y1="32" x2="144" y2="32" stroke="var(--ds-line)" />
          <rect x="24" y="18" width="28" height="4" rx="2" fill="var(--ds-ink)" />
          <rect x="20" y="30" width="36" height="2.5" rx="1" fill="var(--ds-accent)" />
          <rect x="68" y="18" width="24" height="4" rx="2" fill="var(--ds-muted)" opacity="0.55" />
          <rect x="108" y="18" width="28" height="4" rx="2" fill="var(--ds-muted)" opacity="0.55" />
        </>
      );
    case 'select':
    case 'cascader':
    case 'tree-select':
    case 'dropdown':
    case 'date-picker':
    case 'time-picker':
      return (
        <>
          <rect x="24" y="12" width="116" height="26" rx="5" fill="var(--ds-stage-bg)" stroke="var(--ds-line-strong)" />
          <rect x="34" y="23" width="48" height="4" rx="2" fill="var(--ds-ink)" opacity="0.65" />
          <path d="M122 23L126 27L130 23" stroke="var(--ds-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case 'progress':
    case 'slider':
      return (
        <>
          <rect x="22" y="22" width="120" height="6" rx="3" fill="var(--ds-line)" />
          <rect x="22" y="22" width="74" height="6" rx="3" fill="var(--ds-accent)" />
          {id === 'slider' && <circle cx="96" cy="25" r="6" fill="var(--ds-stage-bg)" stroke="var(--ds-accent)" strokeWidth="1.8" />}
        </>
      );
    case 'switch':
      return (
        <>
          <rect x="44" y="15" width="34" height="20" rx="10" fill="var(--ds-accent)" />
          <circle cx="68" cy="25" r="7" fill="var(--ds-stage-bg)" />
          <rect x="88" y="15" width="34" height="20" rx="10" fill="var(--ds-line-strong)" />
          <circle cx="98" cy="25" r="7" fill="var(--ds-stage-bg)" />
        </>
      );
    case 'checkbox':
    case 'radio':
    case 'checkbox-rows':
      return (
        <>
          <rect x="34" y="16" width="18" height="18" rx={id === 'radio' ? 9 : 4} fill="var(--ds-accent)" />
          {id === 'radio'
            ? <circle cx="43" cy="25" r="3.5" fill="var(--ds-stage-bg)" />
            : <path d="M39 25L42 28L47.5 22" stroke="var(--ds-stage-bg)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />}
          <rect x="60" y="23" width="66" height="4" rx="2" fill="var(--ds-ink)" opacity="0.65" />
        </>
      );
    case 'badge':
    case 'tag':
    case 'tag-input':
      return (
        <>
          <rect x="32" y="15" width="44" height="20" rx="10" fill="var(--ds-accent-soft)" stroke="var(--ds-accent)" strokeOpacity="0.35" />
          <rect x="43" y="23" width="22" height="4" rx="2" fill="var(--ds-accent)" />
          <rect x="84" y="15" width="48" height="20" rx="10" fill="var(--ds-stage-bg)" stroke="var(--ds-line-strong)" />
          <rect x="95" y="23" width="26" height="4" rx="2" fill="var(--ds-muted)" opacity="0.7" />
        </>
      );
    case 'table':
    case 'advanced-data':
    case 'data':
    case 'descriptions':
      return (
        <>
          <rect x="20" y="8" width="124" height="34" rx="5" fill="var(--ds-stage-bg)" stroke="var(--ds-line)" />
          <rect x="20" y="8" width="124" height="11" rx="5" fill="var(--ds-sidebar-bg)" />
          <line x1="20" y1="19" x2="144" y2="19" stroke="var(--ds-line)" />
          <line x1="20" y1="30" x2="144" y2="30" stroke="var(--ds-line)" />
          <rect x="28" y="23" width="32" height="3.5" rx="1.5" fill="var(--ds-ink)" opacity="0.6" />
          <rect x="74" y="23" width="26" height="3.5" rx="1.5" fill="var(--ds-muted)" opacity="0.5" />
          <rect x="114" y="23" width="20" height="3.5" rx="1.5" fill="var(--ds-accent)" opacity="0.7" />
          <rect x="28" y="34" width="28" height="3.5" rx="1.5" fill="var(--ds-ink)" opacity="0.5" />
          <rect x="74" y="34" width="34" height="3.5" rx="1.5" fill="var(--ds-muted)" opacity="0.45" />
        </>
      );
    case 'modal':
    case 'drawer':
    case 'popover':
    case 'popconfirm':
    case 'overlays':
    case 'settings-dialog':
      return (
        <>
          <rect x="34" y="7" width="96" height="36" rx="6" fill="var(--ds-stage-bg)" stroke="var(--ds-line-strong)" />
          <rect x="44" y="14" width="42" height="4" rx="2" fill="var(--ds-ink)" opacity="0.75" />
          <rect x="44" y="22" width="72" height="3.5" rx="1.5" fill="var(--ds-muted)" opacity="0.45" />
          <rect x="94" y="31" width="26" height="7" rx="3" fill="var(--ds-accent)" />
          <rect x="64" y="31" width="24" height="7" rx="3" fill="var(--ds-sidebar-bg)" stroke="var(--ds-line)" />
        </>
      );
    case 'alert':
    case 'notification':
    case 'message':
    case 'feedback':
      return (
        <>
          <rect x="22" y="11" width="120" height="28" rx="6" fill="var(--ds-accent-soft)" stroke="var(--ds-accent)" strokeOpacity="0.35" />
          <circle cx="36" cy="25" r="5" fill="var(--ds-accent)" />
          <rect x="48" y="19" width="52" height="4" rx="2" fill="var(--ds-ink)" opacity="0.75" />
          <rect x="48" y="27" width="76" height="3.5" rx="1.5" fill="var(--ds-muted)" opacity="0.55" />
        </>
      );
    case 'steps':
    case 'timeline':
    case 'navigation':
      return (
        <>
          <line x1="34" y1="25" x2="130" y2="25" stroke="var(--ds-line-strong)" strokeWidth="1.5" />
          <line x1="34" y1="25" x2="82" y2="25" stroke="var(--ds-accent)" strokeWidth="1.5" />
          <circle cx="34" cy="25" r="6" fill="var(--ds-accent)" />
          <circle cx="82" cy="25" r="6" fill="var(--ds-stage-bg)" stroke="var(--ds-accent)" strokeWidth="2" />
          <circle cx="130" cy="25" r="6" fill="var(--ds-stage-bg)" stroke="var(--ds-line-strong)" strokeWidth="1.5" />
        </>
      );
    case 'typography':
    case 'component-typography':
      return (
        <>
          <text x="34" y="34" fill="var(--ds-ink)" fontSize="26" fontWeight="600" fontFamily="var(--ds-font-sans)">Aa</text>
          <rect x="78" y="16" width="52" height="4.5" rx="2" fill="var(--ds-ink)" opacity="0.75" />
          <rect x="78" y="25" width="42" height="3.5" rx="1.5" fill="var(--ds-muted)" opacity="0.55" />
          <rect x="78" y="33" width="30" height="3" rx="1.5" fill="var(--ds-index)" opacity="0.7" />
        </>
      );
    case 'card':
    case 'compact-account':
      return (
        <>
          <rect x="30" y="8" width="104" height="34" rx="6" fill="var(--ds-stage-bg)" stroke="var(--ds-line-strong)" />
          <rect x="40" y="15" width="44" height="4" rx="2" fill="var(--ds-ink)" opacity="0.75" />
          <rect x="40" y="23" width="84" height="3.5" rx="1.5" fill="var(--ds-muted)" opacity="0.45" />
          <rect x="40" y="31" width="58" height="3.5" rx="1.5" fill="var(--ds-muted)" opacity="0.35" />
        </>
      );
    case 'layout':
    case 'app-shell':
    case 'grid':
    case 'flex':
    case 'splitter':
      return (
        <>
          <rect x="22" y="8" width="120" height="34" rx="5" fill="var(--ds-stage-bg)" stroke="var(--ds-line-strong)" />
          <rect x="22" y="8" width="32" height="34" rx="5" fill="var(--ds-sidebar-bg)" />
          <line x1="54" y1="8" x2="54" y2="42" stroke="var(--ds-line)" />
          <rect x="64" y="15" width="68" height="8" rx="3" fill="var(--ds-accent-soft)" />
          <rect x="64" y="27" width="31" height="9" rx="3" fill="var(--ds-sidebar-bg)" />
          <rect x="101" y="27" width="31" height="9" rx="3" fill="var(--ds-sidebar-bg)" />
        </>
      );
    case 'tree':
    case 'resident-tree':
      return (
        <>
          <rect x="32" y="10" width="52" height="4" rx="2" fill="var(--ds-ink)" opacity="0.75" />
          <line x1="38" y1="18" x2="38" y2="38" stroke="var(--ds-line-strong)" />
          <line x1="38" y1="24" x2="48" y2="24" stroke="var(--ds-line-strong)" />
          <line x1="38" y1="36" x2="48" y2="36" stroke="var(--ds-line-strong)" />
          <rect x="52" y="22" width="64" height="4" rx="2" fill="var(--ds-accent)" opacity="0.75" />
          <rect x="52" y="34" width="48" height="4" rx="2" fill="var(--ds-muted)" opacity="0.55" />
        </>
      );
    case 'skeleton':
      return (
        <>
          <circle cx="38" cy="25" r="10" fill="var(--ds-line)" />
          <rect x="56" y="17" width="76" height="5" rx="2.5" fill="var(--ds-line)" />
          <rect x="56" y="27" width="54" height="5" rx="2.5" fill="var(--ds-line)" opacity="0.7" />
        </>
      );
    case 'avatar':
      return (
        <>
          <circle cx="62" cy="25" r="12" fill="var(--ds-accent-soft)" stroke="var(--ds-accent)" strokeOpacity="0.4" />
          <circle cx="62" cy="22" r="4" fill="var(--ds-accent)" opacity="0.75" />
          <path d="M54 33C56 29.5 68 29.5 70 33" stroke="var(--ds-accent)" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="102" cy="25" r="12" fill="var(--ds-sidebar-bg)" stroke="var(--ds-line-strong)" />
          <rect x="96" y="23" width="12" height="4" rx="2" fill="var(--ds-muted)" opacity="0.7" />
        </>
      );
    default:
      return renderCategoryFallback(category);
  }
}

function renderCategoryFallback(category: AntdCategory) {
  switch (category) {
    case '布局':
      return (
        <>
          <rect x="26" y="11" width="52" height="28" rx="4" fill="var(--ds-stage-bg)" stroke="var(--ds-line-strong)" />
          <rect x="86" y="11" width="52" height="12" rx="4" fill="var(--ds-accent-soft)" />
          <rect x="86" y="27" width="52" height="12" rx="4" fill="var(--ds-sidebar-bg)" stroke="var(--ds-line)" />
        </>
      );
    case '导航':
      return (
        <>
          <rect x="24" y="21" width="24" height="4" rx="2" fill="var(--ds-accent)" />
          <path d="M55 20L59 23L55 26" stroke="var(--ds-muted)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="66" y="21" width="28" height="4" rx="2" fill="var(--ds-muted)" opacity="0.6" />
          <path d="M101 20L105 23L101 26" stroke="var(--ds-muted)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="112" y="21" width="28" height="4" rx="2" fill="var(--ds-ink)" opacity="0.75" />
        </>
      );
    case '数据录入':
      return (
        <>
          <rect x="26" y="14" width="112" height="22" rx="5" fill="var(--ds-stage-bg)" stroke="var(--ds-line-strong)" />
          <rect x="36" y="23" width="42" height="4" rx="2" fill="var(--ds-muted)" opacity="0.55" />
          <rect x="108" y="18" width="24" height="14" rx="3" fill="var(--ds-accent-soft)" />
        </>
      );
    case '数据展示':
      return (
        <>
          <rect x="26" y="10" width="112" height="30" rx="5" fill="var(--ds-stage-bg)" stroke="var(--ds-line)" />
          <rect x="36" y="28" width="12" height="8" rx="2" fill="var(--ds-line-strong)" />
          <rect x="54" y="22" width="12" height="14" rx="2" fill="var(--ds-accent-soft)" />
          <rect x="72" y="16" width="12" height="20" rx="2" fill="var(--ds-accent)" />
          <rect x="90" y="24" width="12" height="12" rx="2" fill="var(--ds-index)" opacity="0.75" />
          <rect x="108" y="19" width="12" height="17" rx="2" fill="var(--ds-accent)" opacity="0.55" />
        </>
      );
    case '反馈':
      return (
        <>
          <rect x="28" y="13" width="108" height="24" rx="6" fill="var(--ds-stage-bg)" stroke="var(--ds-line-strong)" />
          <circle cx="42" cy="25" r="4.5" fill="var(--ds-index)" opacity="0.85" />
          <rect x="54" y="23" width="68" height="4" rx="2" fill="var(--ds-ink)" opacity="0.65" />
        </>
      );
    default:
      return (
        <>
          <rect x="30" y="12" width="104" height="26" rx="6" fill="var(--ds-stage-bg)" stroke="var(--ds-line-strong)" />
          <rect x="42" y="20" width="38" height="4" rx="2" fill="var(--ds-accent)" opacity="0.8" />
          <rect x="42" y="28" width="66" height="3.5" rx="1.5" fill="var(--ds-muted)" opacity="0.45" />
        </>
      );
  }
}
