import React from "react";
import { AlertTriangle } from "lucide-react";

type Props = {
  title?: string;
  message?: string;
  cta?: string;
  onRetry?: () => void;
};

const ErrorAlert: React.FC<Props> = ({
  title = "Something went wrong",
  message = "Please try again.",
  cta = "Retry",
  onRetry,
}) => (
  <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3">
    <div className="flex items-start gap-3">
      <AlertTriangle className="w-5 h-5 text-red-300 flex-shrink-0" />
      <div>
        <p className="font-semibold text-red-300">{title}</p>
        <p className="text-sm text-red-200/90">{message}</p>
      </div>
    </div>
    {onRetry && (
      <div className="sm:ml-auto">
        <button
          onClick={onRetry}
          className="inline-flex items-center rounded-lg px-3 py-2 text-sm bg-brand-blue text-white hover:bg-brand-teal transition"
        >
          {cta}
        </button>
      </div>
    )}
  </div>
);

export default ErrorAlert;
