/** Toolbar for the ledger: live search, filters and sorting. */

import type { RefObject } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';

import type { Account, Category } from '../domain/types';
import type { LedgerFilters, LedgerSort } from '../domain/ledger';

interface FilterBarProps {
  filters: LedgerFilters;
  onChange: (next: LedgerFilters) => void;
  accounts: Account[];
  categories: Category[];
  tags: string[];
  showAccountFilter: boolean;
  hideBalances: boolean;
  searchRef: RefObject<HTMLInputElement>;
}

const SORT_LABELS: { value: LedgerSort; label: string }[] = [
  { value: 'date-desc', label: 'Sort: Newest' },
  { value: 'date-asc', label: 'Sort: Oldest' },
  { value: 'amount-desc', label: 'Sort: Largest' },
  { value: 'amount-asc', label: 'Sort: Smallest' },
];

export function FilterBar({
  filters,
  onChange,
  accounts,
  categories,
  tags,
  showAccountFilter,
  hideBalances,
  searchRef,
}: FilterBarProps) {
  function patch(next: Partial<LedgerFilters>) {
    onChange({ ...filters, ...next });
  }

  const hasFilters =
    filters.search ||
    filters.from ||
    filters.to ||
    filters.categoryId !== 'all' ||
    filters.accountId !== 'all' ||
    filters.tag ||
    filters.cleared !== 'all' ||
    filters.sort !== 'date-desc';

  return (
    <div className="filter-bar">
      <div className="filter-bar__row">
        <label className="search-field">
          <span className="search-field__icon" aria-hidden="true">
            <FiSearch />
          </span>
          <input
            ref={searchRef}
            className="input search-field__input"
            value={filters.search}
            onChange={(event) => patch({ search: event.target.value })}
            placeholder={
              hideBalances ? 'Search payee, notes…' : 'Search payee, notes, amount…'
            }
            aria-label="Search transactions"
          />
          <kbd className="search-field__kbd">/</kbd>
        </label>

        <label className="filter-field">
          <span className="sr-only">From date</span>
          <input
            className="input"
            aria-label="From date"
            type="date"
            value={filters.from}
            onChange={(event) => patch({ from: event.target.value })}
          />
        </label>
        <label className="filter-field">
          <span className="sr-only">To date</span>
          <input
            className="input"
            aria-label="To date"
            type="date"
            value={filters.to}
            onChange={(event) => patch({ to: event.target.value })}
          />
        </label>

        {showAccountFilter && (
          <label className="filter-field filter-field--account">
            <span className="sr-only">Account</span>
            <select
              className="input"
              aria-label="Filter by account"
              value={filters.accountId}
              onChange={(event) => patch({ accountId: event.target.value })}
            >
              <option value="all">Account: all</option>
              {accounts
                .filter((account) => !account.archived)
                .map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.name}
                  </option>
                ))}
            </select>
          </label>
        )}

        <label className="filter-field filter-field--category">
          <span className="sr-only">Category</span>
          <select
            className="input"
            aria-label="Filter by category"
            value={filters.categoryId}
            onChange={(event) => patch({ categoryId: event.target.value })}
          >
            <option value="all">Category: all</option>
            <option value="uncategorized">Category: uncategorized</option>
            {categories
              .filter((category) => !category.archived)
              .map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
          </select>
        </label>

        <label className="filter-field filter-field--tag">
          <span className="sr-only">Tag</span>
          <select className="input"
            aria-label="Filter by tag" value={filters.tag} onChange={(event) => patch({ tag: event.target.value })}>
            <option value="">Tag: all</option>
            {tags.map((tag) => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-field filter-field--status">
          <span className="sr-only">Status</span>
          <select
            className="input"
            aria-label="Filter by status"
            value={filters.cleared}
            onChange={(event) =>
              patch({ cleared: event.target.value as LedgerFilters['cleared'] })
            }
          >
            <option value="all">Status: all</option>
            <option value="cleared">Status: cleared</option>
            <option value="uncleared">Status: uncleared</option>
          </select>
        </label>

        <label className="filter-field filter-field--sort">
          <span className="sr-only">Sort</span>
          <select
            className="input"
            aria-label="Sort transactions"
            value={filters.sort}
            onChange={(event) => patch({ sort: event.target.value as LedgerSort })}
          >
            {SORT_LABELS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        {hasFilters && (
          <button
            type="button"
            className="button button--ghost filter-bar__clear"
            onClick={() => {
              const { search, ...rest } = filters;
              onChange({
                ...rest,
                search: '',
                from: '',
                to: '',
                categoryId: 'all',
                accountId: 'all',
                tag: '',
                cleared: 'all',
                sort: 'date-desc',
              });
              if (search) searchRef.current?.focus();
            }}
          >
            <FiX aria-hidden="true" />
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
