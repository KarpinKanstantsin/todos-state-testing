export type TodoFilter = 'all' | 'active' | 'completed';

export type FilterTabsProps = {
  value: TodoFilter;
  onChange: (value: TodoFilter) => void;
};