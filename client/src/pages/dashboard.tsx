import { useState, useEffect, useCallback, useMemo } from "preact/hooks";
import { DollarSign, Activity, ArrowUpRight, Clock, Zap, BarChart3 } from "lucide-react";
import { StatCard } from "../components/stat-card";
import { TransactionsTable } from "../components/transactions-table";
import logoImg from "../assets/logo.png";

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function generateMetrics() {
  const treasury = randomBetween(2_000_000, 3_500_000);
  const volume = randomBetween(400_000, 900_000);
  const tps = randomBetween(1000, 2500);
  const pending = Math.floor(randomBetween(5, 30));
  return {
    treasury: `$${(treasury / 1_000_000).toFixed(2)}M`,
    treasuryChange: `${randomBetween(-5, 15).toFixed(1)}%`,
    volume: `$${(volume / 1_000).toFixed(0)}K`,
    volumeChange: `${randomBetween(-3, 12).toFixed(1)}%`,
    tps: `${tps.toFixed(0)} TPS`,
    tpsChange: `${randomBetween(1, 20).toFixed(1)}%`,
    pending: `${pending}`,
    pendingChange: `${Math.floor(randomBetween(-5, 5))}`,
  };
}

const txTypes = ["Transfer", "Swap", "Stake", "Bridge", "Mint"];
const statuses = ["completed", "pending", "failed"] as const;

function generateTransactions() {
  const now = Date.now();
  return Array.from({ length: 12 }, (_, i) => ({
    id: `TX-${(1000 + Math.floor(Math.random() * 9000)).toString()}`,
    type: txTypes[Math.floor(Math.random() * txTypes.length)],
    amount: `$${randomBetween(100, 50_000).toFixed(2)}`,
    status: statuses[Math.random() > 0.3 ? 0 : Math.random() > 0.5 ? 1 : 2],
    date: new Date(now - i * 3_600_000 * Math.random() * 10).toLocaleDateString(),
    from: `0x${Math.random().toString(16).slice(2, 10)}`,
    to: `0x${Math.random().toString(16).slice(2, 10)}`,
  }));
}

export function DashboardPage() {
  const [metrics, setMetrics] = useState(generateMetrics);
  const [transactions, setTransactions] = useState(generateTransactions);

  const refresh = useCallback(() => {
    setMetrics(generateMetrics());
    setTransactions(generateTransactions());
  }, []);

  useEffect(() => {
    const id = setInterval(refresh, 8000);
    return () => clearInterval(id);
  }, [refresh]);

  const chartBars = useMemo(() => Array.from({ length: 24 }, () => 20 + Math.random() * 80), [metrics]);

  const priorityQueue = useMemo(
    () => [
      { label: "High Priority", count: Math.floor(randomBetween(2, 8)), color: "bg-red" },
      { label: "Medium", count: Math.floor(randomBetween(5, 15)), color: "bg-yellow" },
      { label: "Normal", count: Math.floor(randomBetween(10, 40)), color: "bg-green" },
    ],
    [metrics],
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <img src={logoImg} alt="Logo" className="h-12 w-12 animate-float rounded-xl glow-purple" />
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            <span className="gradient-text">Treasury Overview</span>
          </h1>
          <p className="text-sm text-text-secondary">Real-time financial dashboard &mdash; auto-refreshes every 8s</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Treasury"
          value={metrics.treasury}
          change={metrics.treasuryChange}
          trend={parseFloat(metrics.treasuryChange) >= 0 ? "up" : "down"}
          icon={DollarSign}
          glow="purple"
          delay={0}
        />
        <StatCard
          title="24h Volume"
          value={metrics.volume}
          change={metrics.volumeChange}
          trend={parseFloat(metrics.volumeChange) >= 0 ? "up" : "down"}
          icon={Activity}
          glow="cyan"
          delay={80}
        />
        <StatCard
          title="Throughput"
          value={metrics.tps}
          change={metrics.tpsChange}
          trend="up"
          icon={Zap}
          glow="purple"
          delay={160}
        />
        <StatCard
          title="Pending"
          value={metrics.pending}
          change={`${metrics.pendingChange} txns`}
          trend={parseInt(metrics.pendingChange) <= 0 ? "up" : "down"}
          icon={Clock}
          glow="cyan"
          delay={240}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="glass animate-fade-in-up rounded-2xl p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-text-primary">Throughput (24h)</h3>
            <BarChart3 size={18} className="text-text-muted" />
          </div>
          <div className="flex h-40 items-end gap-1.5">
            {chartBars.map((h, i) => (
              <div key={i} className="group relative flex-1">
                <div
                  className="w-full rounded-t-sm bg-gradient-to-t from-primary/60 to-cyan/40 transition-all group-hover:from-primary group-hover:to-cyan"
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="glass animate-fade-in-up rounded-2xl p-5">
          <h3 className="mb-4 font-semibold text-text-primary">Priority Queue</h3>
          <div className="space-y-3">
            {priorityQueue.map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${item.color}`} />
                  <span className="text-sm text-text-secondary">{item.label}</span>
                </div>
                <span className="text-sm font-semibold">{item.count}</span>
              </div>
            ))}
          </div>
          <button onClick={refresh} className="btn-primary mt-5 w-full text-sm flex items-center justify-center gap-2">
            <ArrowUpRight size={14} /> Refresh Now
          </button>
        </div>
      </div>

      <TransactionsTable transactions={transactions} />
    </div>
  );
}
