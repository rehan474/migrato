import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/common/Button";
import WhatsAppButton from "@/components/common/WhatsAppButton";

interface FormSuccessProps {
  onReset: () => void;
  /** Seconds remaining before a new submission is allowed (0 = allowed now). */
  cooldownRemaining?: number;
}

export default function FormSuccess({ onReset, cooldownRemaining = 0 }: FormSuccessProps) {
  const locked = cooldownRemaining > 0;

  return (
    <div className="flex flex-col items-center rounded-2xl border border-green-100 bg-green-50 px-6 py-12 text-center">
      <CheckCircle2 className="h-12 w-12 text-green-600" />
      <h3 className="mt-4 text-xl font-bold text-migdark">
        Thank you. Your eligibility request has been received.
      </h3>
      <p className="mt-2 max-w-sm text-sm text-migdark/65">
        Our team will contact you shortly.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <WhatsAppButton label="Continue on WhatsApp" />
        <Button variant="ghost" onClick={onReset} disabled={locked}>
          {locked ? `Submit another request (${cooldownRemaining}s)` : "Submit another request"}
        </Button>
      </div>
    </div>
  );
}
