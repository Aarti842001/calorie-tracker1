/**
 * BudgetExceededModal.jsx — Daily Budget Exceeded Warning Modal
 *
 * This modal appears ONCE — the moment a newly added food item
 * pushes the user's total calories over their daily target.
 * It does NOT reappear for every subsequent meal added while over budget.
 *
 * Features:
 *   - Full-screen backdrop with blur effect
 *   - Animated scale-in entrance (modal-in class from index.html)
 *   - Shows exact number of kcal the user is over by
 *   - "Got it!" button closes the modal and resumes normal usage
 *
 * Props:
 *   exceeded → number of kcal over the budget (shown in modal)
 *   onClose  → function() — called when user closes the modal
 */

function BudgetExceededModal({ exceeded, onClose }) {
  return (
    /* ── Backdrop ─────────────────────────────────────────────────────── */
    /* Semi-transparent black overlay with blur — clicking it closes modal */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
      onClick={onClose} // click outside to close
    >
      {/* ── Modal Card ─────────────────────────────────────────────────── */}
      {/* stop click propagation so clicking inside doesn't close modal */}
      <div
        className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-8 text-center modal-in"
        onClick={e => e.stopPropagation()}
      >
        {/* Warning icon */}
        <div className="text-7xl mb-4">🚨</div>

        {/* Main heading — red bold text */}
        <h2 className="text-2xl font-black text-red-600 mb-2">
          Daily Budget Exceeded!
        </h2>

        {/* How much they're over by */}
        <div className="bg-red-50 border border-red-100 rounded-xl px-4 py-3 mb-4">
          <p className="text-red-500 font-bold text-sm">
            You are <span className="text-red-700 text-lg font-black">{exceeded} kcal</span> over your daily target
          </p>
        </div>

        {/* Helpful suggestion */}
        <p className="text-slate-400 text-sm mb-6 leading-relaxed">
          Consider adjusting your upcoming meals or switching to a
          higher calorie goal using the Fitness Goal toggle.
        </p>

        {/* Close button */}
        <button
          onClick={onClose}
          className="
            w-full bg-gradient-to-r from-red-500 to-rose-500
            hover:from-red-600 hover:to-rose-600
            text-white font-black py-3.5 rounded-xl
            transition-all duration-200 shadow-lg hover:shadow-xl
            active:scale-95 text-base
          "
        >
          I Understand — Got It!
        </button>

        {/* Dismiss hint */}
        <p className="text-slate-300 text-xs mt-3">
          or click anywhere outside to dismiss
        </p>
      </div>
    </div>
  );
}

export default BudgetExceededModal;
