import { FlaskConical } from "lucide-react";
import { USE_MOCKS } from "@/services/config";

export function MockNotice({ className = "" }: { className?: string }) {
  if (!USE_MOCKS) return null;
  return (
    <div
      className={`flex items-start gap-2 rounded-xl border border-dashed border-warning/40 bg-warning-soft px-4 py-3 text-sm text-warning ${className}`}
    >
      <FlaskConical className="mt-0.5 size-4 shrink-0" />
      <p>
        <span className="font-semibold">Prévia com dados fictícios.</span> Estes dados serão
        substituídos pela API quando <code className="font-mono text-xs">VITE_USE_MOCKS=false</code>.
      </p>
    </div>
  );
}
