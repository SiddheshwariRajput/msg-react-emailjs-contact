import { CheckCircle2, XCircle, X } from "lucide-react";
import { content } from "../data/contactFormData.js";

export default function Toast({ toast, onClose }) {
  const success = toast.type === "success";
  return (
    <div
      role="status"
      className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-xl"
    >
      {success ? (
        <CheckCircle2 className="shrink-0 text-green-600" aria-hidden="true" />
      ) : (
        <XCircle className="shrink-0 text-red-600" aria-hidden="true" />
      )}
      <p className="flex-1 text-sm text-gray-700">{toast.message}</p>
      <button type="button" aria-label={content.toast.close} onClick={onClose}>
        <X size={16} />
      </button>
    </div>
  );
}