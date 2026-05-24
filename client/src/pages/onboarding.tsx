import { useCallback } from "preact/hooks";
import { useOnboardingStore } from "../stores/onboarding-store";
import {
  Building2,
  FileCheck,
  Wallet,
  ClipboardCheck,
  ChevronRight,
  ChevronLeft,
  Loader2,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const steps = [
  { icon: Building2, label: "Company" },
  { icon: FileCheck, label: "Verification" },
  { icon: Wallet, label: "Wallet" },
  { icon: ClipboardCheck, label: "Review" },
];

export function OnboardingPage() {
  const store = useOnboardingStore();

  const validateStep = useCallback((): boolean => {
    store.clearErrors();
    let valid = true;
    if (store.step === 0) {
      if (!store.data.companyName.trim()) {
        store.setError("companyName", "Required");
        valid = false;
      }
      if (!store.data.registrationNumber.trim()) {
        store.setError("registrationNumber", "Required");
        valid = false;
      }
      if (!store.data.country.trim()) {
        store.setError("country", "Required");
        valid = false;
      }
      if (!store.data.email.trim() || !store.data.email.includes("@")) {
        store.setError("email", "Valid email required");
        valid = false;
      }
    }
    if (store.step === 2) {
      if (!store.data.walletAddress.trim() || store.data.walletAddress.length < 10) {
        store.setError("walletAddress", "Valid address required");
        valid = false;
      }
    }
    return valid;
  }, [store]);

  const handleNext = useCallback(() => {
    if (!validateStep()) return;
    if (store.step === 3) {
      store.setStatus("loading");
      setTimeout(() => store.setStatus(Math.random() > 0.15 ? "success" : "error"), 2500);
      return;
    }
    store.nextStep();
  }, [validateStep, store]);

  if (store.status === "loading") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <Loader2 size={56} className="mb-4 animate-spin text-primary" />
        <h2 className="text-xl font-bold">Submitting your application...</h2>
        <p className="text-sm text-text-secondary">This may take a moment</p>
      </div>
    );
  }

  if (store.status === "success") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <CheckCircle2 size={56} className="mb-4 text-green" />
        <h2 className="mb-2 text-xl font-bold">Application Submitted!</h2>
        <p className="mb-6 text-sm text-text-secondary">We'll review your details and get back to you shortly.</p>
        <button onClick={() => store.reset()} className="btn-primary">
          Start Over
        </button>
      </div>
    );
  }

  if (store.status === "error") {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <XCircle size={56} className="mb-4 text-red" />
        <h2 className="mb-2 text-xl font-bold">Submission Failed</h2>
        <p className="mb-6 text-sm text-text-secondary">Something went wrong. Please try again.</p>
        <button onClick={() => store.setStatus("idle")} className="btn-primary">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div className="text-center">
        <h1 className="text-2xl font-bold sm:text-3xl">
          <span className="gradient-text">Business Onboarding</span>
        </h1>
        <p className="mt-1 text-sm text-text-secondary">Complete all steps to activate your account</p>
      </div>

      <div className="flex items-center justify-center gap-2">
        {steps.map((s, i) => {
          const Icon = s.icon;
          const active = i === store.step;
          const done = i < store.step;
          return (
            <div key={i} className="flex items-center gap-2">
              <button
                onClick={() => i <= store.step && store.setStep(i)}
                className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all ${
                  active
                    ? "border-primary bg-primary/20 text-primary-light"
                    : done
                      ? "border-green/40 bg-green/10 text-green"
                      : "border-border text-text-muted"
                }`}
              >
                <Icon size={18} />
              </button>
              {i < steps.length - 1 && (
                <div className={`h-0.5 w-8 rounded ${i < store.step ? "bg-green/40" : "bg-border"}`} />
              )}
            </div>
          );
        })}
      </div>

      <div className="glass animate-slide-up rounded-2xl p-6">
        {store.step === 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Company Information</h3>
            {(["companyName", "registrationNumber", "country", "email"] as const).map((field) => (
              <div key={field}>
                <label className="mb-1 block text-sm text-text-secondary capitalize">
                  {field.replace(/([A-Z])/g, " $1")}
                </label>
                <input
                  value={store.data[field] ?? ""}
                  onInput={(e) => store.setField(field, (e.target as HTMLInputElement).value)}
                  placeholder={`Enter ${field.replace(/([A-Z])/g, " $1").toLowerCase()}`}
                />
                {store.errors[field] && <p className="mt-1 text-xs text-red">{store.errors[field]}</p>}
              </div>
            ))}
          </div>
        )}

        {store.step === 1 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Verification Documents</h3>
            <p className="text-sm text-text-secondary">Upload your KYC and KYB documents for compliance review.</p>
            {(["kycFile", "kybFile"] as const).map((field) => (
              <div key={field}>
                <label className="mb-1 block text-sm text-text-secondary uppercase">{field.replace("File", "")}</label>
                <div
                  onClick={() => store.setField(field, `${field}-uploaded.pdf`)}
                  className="flex cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-border py-8 text-sm text-text-muted transition-colors hover:border-primary/40 hover:text-text-secondary"
                >
                  {store.data[field] ? <span className="text-green">✓ {store.data[field]}</span> : "Click to upload"}
                </div>
              </div>
            ))}
          </div>
        )}

        {store.step === 2 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Wallet Setup</h3>
            <div>
              <label className="mb-1 block text-sm text-text-secondary">Network</label>
              <select
                value={store.data.walletNetwork}
                onChange={(e) => store.setField("walletNetwork", (e.target as HTMLSelectElement).value)}
              >
                <option value="ethereum">Ethereum</option>
                <option value="polygon">Polygon</option>
                <option value="solana">Solana</option>
                <option value="avalanche">Avalanche</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm text-text-secondary">Wallet Address</label>
              <input
                value={store.data.walletAddress}
                onInput={(e) => store.setField("walletAddress", (e.target as HTMLInputElement).value)}
                placeholder="0x..."
              />
              {store.errors.walletAddress && <p className="mt-1 text-xs text-red">{store.errors.walletAddress}</p>}
            </div>
          </div>
        )}

        {store.step === 3 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Review & Submit</h3>
            <div className="space-y-2 rounded-xl bg-surface/80 p-4 text-sm">
              {Object.entries(store.data).map(([key, val]) => (
                <div key={key} className="flex justify-between">
                  <span className="text-text-muted capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
                  <span className="text-text-primary">{val || "—"}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-between">
          <button
            onClick={() => store.prevStep()}
            disabled={store.step === 0}
            className="btn-ghost flex items-center gap-1 disabled:opacity-30"
          >
            <ChevronLeft size={16} /> Back
          </button>
          <button onClick={handleNext} className="btn-primary flex items-center gap-1">
            {store.step === 3 ? "Submit" : "Continue"} <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
