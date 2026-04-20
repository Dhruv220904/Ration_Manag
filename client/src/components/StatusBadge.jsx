import { titleCase } from '../utils/format';

export default function StatusBadge({ status, children }) {
  return <span className={`status-badge ${status}`}>{children || titleCase(status)}</span>;
}
