interface SummaryCardProps {
  title: string;
  value: number;
  color: string;
}

const SummaryCard = ({ title, value, color }: SummaryCardProps) => (
  <div className="p-4 bg-white rounded-lg shadow">
    <p className="text-sm font-semibold text-gray-500">{title}</p>
    <p className="text-2xl font-bold" style={{ color }}>
      {value.toFixed(2)}
    </p>
  </div>
);

export default SummaryCard;
