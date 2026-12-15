/** Mobile overflow destination: everything that is not a primary tab. */

import { FiBookOpen, FiChevronRight, FiSettings } from 'react-icons/fi';

import { MORE_VIEWS, type ViewKey } from '../state/navigation';

interface MoreViewProps {
  onSelect: (view: ViewKey) => void;
  onOpenManual: () => void;
}

export function MoreView({ onSelect, onOpenManual }: MoreViewProps) {
  return (
    <section className="view">
      <header className="view__header">
        <div>
          <h1 className="view__title">More</h1>
          <p className="view__subtitle">Planning and settings</p>
        </div>
      </header>

      <div className="more-list">
        {MORE_VIEWS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.view}
              type="button"
              className="more-list__item"
              onClick={() => onSelect(item.view)}
            >
              <Icon aria-hidden="true" />
              <span>{item.label}</span>
              <FiChevronRight className="more-list__chevron" aria-hidden="true" />
            </button>
          );
        })}
        <button
          type="button"
          className="more-list__item"
          onClick={() => onSelect('settings')}
        >
          <FiSettings aria-hidden="true" />
          <span>Settings</span>
          <FiChevronRight className="more-list__chevron" aria-hidden="true" />
        </button>
        <button type="button" className="more-list__item" onClick={onOpenManual}>
          <FiBookOpen aria-hidden="true" />
          <span>User manual</span>
          <FiChevronRight className="more-list__chevron" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
