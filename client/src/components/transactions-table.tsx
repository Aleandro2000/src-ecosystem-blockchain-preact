import { memo } from "preact/compat";
import { Search, ArrowUpDown } from "lucide-react";
import { useState, useMemo, useCallback } from "preact/hooks";

interface Transaction {
  id: string;
  type: string;
  amount: string;
  status: "completed" | "pending" | "failed";
  date: string;
  from: string;
  to: string;
}

interface TransactionsTableProps {
  transactions: Transaction[];
}

const statusStyles: Record<string, string> = {
  completed: "bg-green/10 text-green",
  pending: "bg-yellow/10 text-yellow",
  failed: "bg-red/10 text-red",
};

export const TransactionsTable = memo(function TransactionsTable({ transactions }: TransactionsTableProps) {
  const [search, setSearch] = useState("");
  const [sortAsc, setSortAsc] = useState(false);

  const handleSearch = useCallback((e: Event) => {
    setSearch((e.target as HTMLInputElement).value);
  }, []);

  const toggleSort = useCallback(() => {
    setSortAsc((prev) => !prev);
  }, []);

  const filtered = useMemo(() => {
    let items = transactions.filter(
      (t) =>
        t.id.toLowerCase().includes(search.toLowerCase()) ||
        t.from.toLowerCase().includes(search.toLowerCase()) ||
        t.to.toLowerCase().includes(search.toLowerCase()),
    );
    items = items.sort((a, b) => {
      const da = new Date(a.date).getTime();
      const db = new Date(b.date).getTime();
      return sortAsc ? da - db : db - da;
    });
    return items;
  }, [transactions, search, sortAsc]);

  return (
    <div className="glass animate-fade-in-up rounded-2xl p-5">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-lg font-semibold text-text-primary">Recent Transactions</h3>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onInput={handleSearch}
              className="!rounded-lg !py-2 !pl-9 !pr-3 !text-xs"
            />
          </div>
          <button
            onClick={toggleSort}
            className="rounded-lg border border-border p-2 text-text-secondary transition-colors hover:text-text-primary"
          >
            <ArrowUpDown size={14} />
          </button>
        </div>
      </div>

      <div className="hidden md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-text-muted">
              <th className="pb-3 font-medium">TX ID</th>
              <th className="pb-3 font-medium">Type</th>
              <th className="pb-3 font-medium">Amount</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium">Date</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((tx) => (
              <tr key={tx.id} className="border-b border-border/50 transition-colors hover:bg-white/[0.02]">
                <td className="py-3 font-mono text-xs text-primary-light">{tx.id}</td>
                <td className="py-3 text-text-secondary">{tx.type}</td>
                <td className="py-3 font-semibold">{tx.amount}</td>
                <td className="py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[tx.status]}`}>
                    {tx.status}
                  </span>
                </td>
                <td className="py-3 text-text-secondary">{tx.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 md:hidden">
        {filtered.map((tx) => (
          <div key={tx.id} className="rounded-xl border border-border bg-surface/50 p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-xs text-primary-light">{tx.id}</span>
              <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[tx.status]}`}>
                {tx.status}
              </span>
            </div>
            <div className="text-lg font-bold">{tx.amount}</div>
            <div className="mt-1 text-xs text-text-muted">{tx.date}</div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && <div className="py-8 text-center text-sm text-text-muted">No transactions found</div>}
    </div>
  );
});
