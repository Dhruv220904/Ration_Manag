import { formatMonthLabel } from '../utils/format';

export default function MonthPicker({ value, onChange }) {
  return (
    <label className="month-picker">
      <span className="field-label">Operational month</span>
      <div className="month-picker-row">
        <input type="month" value={value} onChange={(event) => onChange(event.target.value)} />
        <span className="month-chip">{formatMonthLabel(value)}</span>
      </div>
    </label>
  );
}
