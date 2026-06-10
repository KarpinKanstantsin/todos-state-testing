import { FILTER_OPTIONS, type FilterTabsProps } from "../model";

export const FilterTabs = ({ value, onChange }: FilterTabsProps) => {
    return (
      <div role="tablist" aria-label="Todo filter" className="inline-flex rounded-md border border-gray-300 bg-white p-1">
        {FILTER_OPTIONS.map((option) => {
          const isActive = option.value === value;
          const handleClick = () => {
            onChange(option.value);
          };
          return (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={handleClick}
              className={
                isActive
                  ? 'rounded px-3 py-1.5 text-sm font-medium bg-blue-600 text-white'
                  : 'rounded px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100'
              }
            >
              {option.label}
            </button>
          );
        })}
      </div>
    );
  }