// Mr. Cards 공통 화면 조각 (Mr. Stocks·Hotels와 같은 타일·칩·행 모양)
import {useState, type ReactNode} from 'react';
import images from '@/data/card-images.json';
import {assetPath} from '@/lib/site-path';
import {issuerTile} from '@/lib/mc-text';
import type {Card} from '@/lib/catalog-types';

export function IssuerTile({issuer, size}: {issuer: string; size?: 'xs' | 'sm' | 'lg'}) {
  const [label, tone] = issuerTile(issuer);
  return <span className={'mc-tile' + (size ? ' ' + size : '')} data-tone={tone} data-len={Math.min(label.length, 4)} aria-hidden="true">{label}</span>;
}

const cached = images as Record<string, string | null>;
export function cardImage(card: Pick<Card, 'id' | 'imageUrl'>) {
  return Object.hasOwn(cached, card.id) ? cached[card.id] : card.imageUrl;
}

/** 카드 실물 이미지. 세로 카드는 가로로 눕혀 다른 카드와 같은 크기로 보이게. 없거나 깨지면 카드사 타일 */
export function CardArt({card, large}: {card: Pick<Card, 'id' | 'name' | 'imageUrl' | 'issuer'>; large?: boolean}) {
  const [failed, setFailed] = useState(false);
  const [portrait, setPortrait] = useState(false);
  const src = cardImage(card);
  return <span className={'mc-art' + (large ? ' lg' : '') + (portrait ? ' portrait' : '')}>
    {src && !failed
      ? <img src={assetPath(src)} alt={`${card.name} 카드 이미지`} loading={large ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)}
          ref={i => { if (i?.complete && i.naturalWidth) setPortrait(i.naturalHeight > i.naturalWidth * 1.15); }}
          onLoad={e => { const i = e.currentTarget; setPortrait(i.naturalHeight > i.naturalWidth * 1.15); }}/>
      : <span className="mc-art-ph"><IssuerTile issuer={card.issuer} size={large ? 'lg' : undefined}/></span>}
  </span>;
}

export function Chips<T extends string>({items, value, onChange, label, multi, issuers}: {
  items: {value: T; label: string; count?: number; issuer?: string}[]; value: T | T[]; onChange: (v: T) => void; label: string; multi?: boolean;
  /** 카드사 줄: 칩마다 카드사 타일을 붙여 혜택 칩과 한눈에 구분 */
  issuers?: boolean;
}) {
  const on = (v: T) => Array.isArray(value) ? value.includes(v) : value === v;
  return <div className={'mc-chiprow' + (issuers ? ' issuers' : '')}>
    <span className="mc-chiprow-label" aria-hidden="true">{label}</span>
    <div className="mc-chips" role="group" aria-label={label} data-multi={multi ? '' : undefined}>
      {items.map(it => <button key={it.value} type="button" aria-pressed={on(it.value)} onClick={() => onChange(it.value)}>
        {issuers && it.issuer && <IssuerTile issuer={it.issuer} size="xs"/>}
        {it.label}{it.count !== undefined && <span>{it.count.toLocaleString('ko-KR')}</span>}
      </button>)}
    </div>
  </div>;
}

export function Tabs<T extends string>({items, value, onChange, label}: {items: {value: T; label: string; count?: number; icon?: ReactNode}[]; value: T; onChange: (v: T) => void; label: string}) {
  return <div className="mc-tabs" role="tablist" aria-label={label}>
    {items.map(it => <button key={it.value} type="button" role="tab" aria-selected={value === it.value} onClick={() => onChange(it.value)}>
      {it.icon && <span className="mc-tab-ico" aria-hidden="true">{it.icon}</span>}{it.label}{it.count !== undefined && <span>{it.count.toLocaleString('ko-KR')}</span>}
    </button>)}
  </div>;
}

export function SearchBox({value, onChange, placeholder}: {value: string; onChange: (v: string) => void; placeholder: string}) {
  return <label className="mc-search">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
    <input type="search" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} autoComplete="off"/>
    {value && <button type="button" aria-label="검색어 지우기" onClick={() => onChange('')}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
    </button>}
  </label>;
}

export function Empty({title, action, kind = 'empty'}: {title: string; action?: {label: string; onClick: () => void}; kind?: 'empty' | 'error'}) {
  return <div className={'mc-empty' + (kind === 'error' ? ' is-error' : '')} role={kind === 'error' ? 'alert' : 'status'}>
    <span className="mc-empty-ico" aria-hidden="true">
      {kind === 'error'
        ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4.5M12 16h.01"/></svg>
        : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>}
    </span>
    <p>{title}</p>
    {action && <button type="button" className="mc-btn" onClick={action.onClick}>{action.label}</button>}
  </div>;
}

export function SkeletonList({rows = 5, label = '불러오는 중…'}: {rows?: number; label?: string}) {
  return <div className="mc-skel-list" role="status" aria-busy="true" aria-label={label}>
    <span className="mc-sr">{label}</span>
    {Array.from({length: rows}, (_, i) => <div key={i} className="mc-skel-row" aria-hidden="true">
      <span className="mc-skel-box mc-skel-art"/>
      <span className="mc-skel-lines">
        <span className="mc-skel-box mc-skel-line sm"/>
        <span className="mc-skel-box mc-skel-line lg"/>
        <span className="mc-skel-box mc-skel-line"/>
      </span>
      <span className="mc-skel-box mc-skel-pill"/>
    </div>)}
  </div>;
}
