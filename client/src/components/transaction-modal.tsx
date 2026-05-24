import { X, Loader2, CheckCircle2, XCircle, ArrowRight } from "lucide-react";
import { useTransactionStore } from "../stores/transaction-store";

export function TransactionModal() {
  const { open, status, amount, walletAddress, networkFee, closeModal, setStatus } = useTransactionStore();

  if (!open) return null;

  const handleConfirm = () => {
    setStatus("pending");
    setTimeout(() => {
      setStatus(Math.random() > 0.2 ? "success" : "failure");
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeModal} />
      <div className="glass-strong relative w-full max-w-md animate-slide-up rounded-2xl p-6">
        <button onClick={closeModal} className="absolute right-4 top-4 text-text-muted hover:text-text-primary">
          <X size={18} />
        </button>

        {status === "confirm" && (
          <div>
            <h3 className="mb-1 text-lg font-bold text-text-primary">Confirm Transfer</h3>
            <p className="mb-5 text-sm text-text-secondary">Review the details below</p>
            <div className="mb-5 space-y-3 rounded-xl bg-surface/80 p-4 text-sm">
              <div className="flex justify-between">
                <span className="text-text-muted">Amount</span>
                <span className="font-semibold text-text-primary">{amount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">To</span>
                <span className="font-mono text-xs text-primary-light">{walletAddress}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Network Fee</span>
                <span className="text-text-secondary">{networkFee}</span>
              </div>
            </div>
            <button onClick={handleConfirm} className="btn-gradient flex w-full items-center justify-center gap-2">
              Send Now <ArrowRight size={16} />
            </button>
          </div>
        )}

        {status === "pending" && (
          <div className="flex flex-col items-center py-8 text-center">
            <Loader2 size={48} className="mb-4 animate-spin text-primary" />
            <h3 className="mb-1 text-lg font-bold">Processing Transfer</h3>
            <p className="text-sm text-text-secondary">Please wait while we process your transaction...</p>
          </div>
        )}

        {status === "success" && (
          <div className="flex flex-col items-center py-8 text-center">
            <CheckCircle2 size={48} className="mb-4 text-green" />
            <h3 className="mb-1 text-lg font-bold">Transfer Complete!</h3>
            <p className="mb-5 text-sm text-text-secondary">{amount} has been sent successfully</p>
            <button onClick={closeModal} className="btn-primary">
              Done
            </button>
          </div>
        )}

        {status === "failure" && (
          <div className="flex flex-col items-center py-8 text-center">
            <XCircle size={48} className="mb-4 text-red" />
            <h3 className="mb-1 text-lg font-bold">Transfer Failed</h3>
            <p className="mb-5 text-sm text-text-secondary">Something went wrong. Please try again.</p>
            <button onClick={() => setStatus("confirm")} className="btn-primary">
              Retry
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
