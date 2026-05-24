import { useState, useCallback, useMemo } from "preact/hooks";
import { Send, ArrowRight, Shield, Zap, Globe, Lock } from "lucide-react";
import { TransactionModal } from "../components/transaction-modal";
import { useTransactionStore } from "../stores/transaction-store";

export function TransactionPage() {
  const { openModal } = useTransactionStore();
  const [amount, setAmount] = useState("");
  const [wallet, setWallet] = useState("");

  const handleSend = useCallback(() => {
    if (!amount || !wallet) return;
    openModal(`$${parseFloat(amount).toLocaleString()}`, wallet, "$2.40");
  }, [amount, wallet, openModal]);

  const handleAmountInput = useCallback((e: Event) => {
    setAmount((e.target as HTMLInputElement).value);
  }, []);

  const handleWalletInput = useCallback((e: Event) => {
    setWallet((e.target as HTMLInputElement).value);
  }, []);

  const featureCards = useMemo(
    () => [
      { icon: Shield, title: "Secure", desc: "Multi-sig validation" },
      { icon: Zap, title: "Instant", desc: "Sub-second finality" },
      { icon: Globe, title: "Cross-chain", desc: "10+ networks" },
      { icon: Lock, title: "Compliant", desc: "KYC/AML verified" },
    ],
    [],
  );

  return (
    <div className="space-y-8">
      <div className="glass glow-purple animate-fade-in-up rounded-2xl p-8 text-center">
        <div className="mb-4 inline-flex rounded-2xl bg-primary/10 p-4">
          <Send size={32} className="text-primary-light" />
        </div>
        <h1 className="mb-2 text-2xl font-bold sm:text-3xl">
          <span className="gradient-text">Send Funds Instantly</span>
        </h1>
        <p className="mx-auto max-w-md text-sm text-text-secondary">
          Transfer crypto across chains with enterprise-grade security and real-time settlement.
        </p>
      </div>

      <div className="mx-auto max-w-lg">
        <div className="glass animate-fade-in-up rounded-2xl p-6" style={{ animationDelay: "100ms" }}>
          <h3 className="mb-4 text-lg font-semibold">Quick Transfer</h3>
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm text-text-secondary">Amount (USD)</label>
              <input type="number" value={amount} onInput={handleAmountInput} placeholder="0.00" />
            </div>
            <div>
              <label className="mb-1 block text-sm text-text-secondary">Recipient Wallet</label>
              <input value={wallet} onInput={handleWalletInput} placeholder="0x..." />
            </div>
            <button
              onClick={handleSend}
              disabled={!amount || !wallet}
              className="btn-gradient flex w-full items-center justify-center gap-2 disabled:opacity-40"
            >
              Send <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {featureCards.map((card, i) => (
          <div
            key={card.title}
            className="glass animate-fade-in-up rounded-2xl p-5 text-center transition-all hover:scale-[1.03]"
            style={{ animationDelay: `${200 + i * 80}ms` }}
          >
            <div className="mb-3 inline-flex rounded-xl bg-primary/10 p-3">
              <card.icon size={20} className="text-primary-light" />
            </div>
            <h4 className="mb-1 font-semibold">{card.title}</h4>
            <p className="text-xs text-text-secondary">{card.desc}</p>
          </div>
        ))}
      </div>

      <TransactionModal />
    </div>
  );
}
