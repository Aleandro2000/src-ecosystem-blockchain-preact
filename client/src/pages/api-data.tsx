import { memo } from "preact/compat";
import { useCallback } from "preact/hooks";
import { useQuery } from "@tanstack/react-query";
import { TrendingUp, TrendingDown, RefreshCw, ExternalLink, Inbox } from "lucide-react";

interface CoinData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  price_change_percentage_24h: number;
  total_volume: number;
  sparkline_in_7d?: { price: number[] };
}

async function fetchMarketData(): Promise<CoinData[]> {
  const res = await fetch(
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=true",
  );
  if (res.status === 429) {
    throw new Error("RATE_LIMITED");
  }
  if (!res.ok) throw new Error("Failed to fetch market data");
  return res.json();
}

const MiniSparkline = memo(function MiniSparkline({ data }: { data: number[] }) {
  const sliced = data.slice(-30);
  const min = Math.min(...sliced);
  const max = Math.max(...sliced);
  const range = max - min || 1;
  const points = sliced.map((v, i) => `${(i / (sliced.length - 1)) * 80},${40 - ((v - min) / range) * 36}`).join(" ");
  const up = sliced[sliced.length - 1] >= sliced[0];

  return (
    <svg viewBox="0 0 80 40" className="h-8 w-20">
      <polyline fill="none" stroke={up ? "#34d399" : "#f87171"} strokeWidth="1.5" points={points} />
    </svg>
  );
});

export function ApiDataPage() {
  const { data, isLoading, error, refetch, dataUpdatedAt, isFetching } = useQuery({
    queryKey: ["market-data"],
    queryFn: fetchMarketData,
    refetchInterval: 60_000,
    staleTime: 55_000,
    gcTime: 5 * 60_000,
    retry: (failureCount, err) => {
      if (err instanceof Error && err.message === "RATE_LIMITED") return failureCount < 2;
      return failureCount < 3;
    },
    retryDelay: (attempt, err) => {
      if (err instanceof Error && err.message === "RATE_LIMITED") return 30_000 * (attempt + 1);
      return Math.min(1000 * 2 ** attempt, 10_000);
    },
    refetchOnWindowFocus: false,
  });

  const isRateLimited = error instanceof Error && error.message === "RATE_LIMITED";

  const handleRefetch = useCallback(() => {
    refetch();
  }, [refetch]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            <span className="gradient-text">Live Market Data</span>
          </h1>
          <p className="text-sm text-text-secondary">
            CoinGecko API &mdash; auto-refreshes every 60s
            {dataUpdatedAt > 0 && (
              <span className="ml-2 text-text-muted">(updated {new Date(dataUpdatedAt).toLocaleTimeString()})</span>
            )}
            {isFetching && !isLoading && <span className="ml-2 text-cyan">↻ updating...</span>}
          </p>
        </div>
        <button
          onClick={handleRefetch}
          disabled={isFetching}
          className="btn-primary flex items-center gap-2 text-sm disabled:opacity-40"
        >
          <RefreshCw size={14} className={isFetching ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      {isLoading && (
        <div className="flex items-center justify-center py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      )}

      {error && (
        <div className="glass rounded-2xl p-8 text-center">
          <p className="mb-3 text-red">
            {isRateLimited ? "Rate limited by CoinGecko — retrying automatically..." : "Failed to load market data"}
          </p>
          {data && <p className="mb-3 text-xs text-text-muted">Showing cached data from last successful fetch</p>}
          <button onClick={handleRefetch} disabled={isFetching} className="btn-primary text-sm disabled:opacity-40">
            Retry
          </button>
        </div>
      )}

      {data && data.length === 0 && (
        <div className="glass flex flex-col items-center rounded-2xl py-16 text-center">
          <Inbox size={48} className="mb-4 text-text-muted" />
          <h3 className="mb-1 text-lg font-semibold">No Market Data</h3>
          <p className="mb-4 text-sm text-text-secondary">No coins returned from the API right now.</p>
          <button onClick={handleRefetch} className="btn-primary text-sm">
            Try Again
          </button>
        </div>
      )}

      {data && data.length > 0 && (
        <div className="glass overflow-hidden rounded-2xl">
          <div className="hidden md:block">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-text-muted">
                  <th className="px-5 py-3 font-medium">#</th>
                  <th className="px-5 py-3 font-medium">Coin</th>
                  <th className="px-5 py-3 font-medium text-right">Price</th>
                  <th className="px-5 py-3 font-medium text-right">24h</th>
                  <th className="px-5 py-3 font-medium text-right">Market Cap</th>
                  <th className="px-5 py-3 font-medium text-right">Volume</th>
                  <th className="px-5 py-3 font-medium text-right">7d</th>
                </tr>
              </thead>
              <tbody>
                {data.map((coin, i) => (
                  <tr key={coin.id} className="border-b border-border/50 transition-colors hover:bg-white/[0.02]">
                    <td className="px-5 py-3 text-text-muted">{i + 1}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <img src={coin.image} alt={coin.name} className="h-7 w-7 rounded-full" />
                        <div>
                          <span className="font-medium text-text-primary">{coin.name}</span>
                          <span className="ml-2 text-xs uppercase text-text-muted">{coin.symbol}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-right font-semibold">${coin.current_price.toLocaleString()}</td>
                    <td className="px-5 py-3 text-right">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium ${
                          coin.price_change_percentage_24h >= 0 ? "text-green" : "text-red"
                        }`}
                      >
                        {coin.price_change_percentage_24h >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                        {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right text-text-secondary">${(coin.market_cap / 1e9).toFixed(2)}B</td>
                    <td className="px-5 py-3 text-right text-text-secondary">
                      ${(coin.total_volume / 1e9).toFixed(2)}B
                    </td>
                    <td className="px-5 py-3 text-right">
                      {coin.sparkline_in_7d && <MiniSparkline data={coin.sparkline_in_7d.price} />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-3 p-4 md:hidden">
            {data.map((coin, i) => (
              <div key={coin.id} className="rounded-xl border border-border bg-surface/50 p-4">
                <div className="mb-2 flex items-center gap-3">
                  <img src={coin.image} alt={coin.name} className="h-8 w-8 rounded-full" />
                  <div className="flex-1">
                    <div className="font-medium">{coin.name}</div>
                    <div className="text-xs uppercase text-text-muted">{coin.symbol}</div>
                  </div>
                  <span className="text-xs text-text-muted">#{i + 1}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold">${coin.current_price.toLocaleString()}</span>
                  <span
                    className={`flex items-center gap-1 text-xs font-medium ${
                      coin.price_change_percentage_24h >= 0 ? "text-green" : "text-red"
                    }`}
                  >
                    {coin.price_change_percentage_24h >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="text-center">
        <a
          href="https://www.coingecko.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-text-muted transition-colors hover:text-primary-light"
        >
          Powered by CoinGecko <ExternalLink size={12} />
        </a>
      </div>
    </div>
  );
}
