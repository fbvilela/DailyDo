export function SummaryStats({
  weekTotal,
  monthTotal,
  allTimeTotal,
}: {
  weekTotal: number;
  monthTotal: number;
  allTimeTotal: number;
}) {
  return (
    <div className="grid grid-cols-3 gap-2">
      <StatCard label="This Week" amount={weekTotal} />
      <StatCard label="This Month" amount={monthTotal} />
      <StatCard label="All Time" amount={allTimeTotal} />
    </div>
  );
}

function StatCard({ label, amount }: { label: string; amount: number }) {
  return (
    <div className="rounded-lg bg-white p-3 text-center shadow-sm">
      <div className="text-lg font-bold text-green-600">${amount}</div>
      <div className="text-xs text-gray-400">{label}</div>
    </div>
  );
}
