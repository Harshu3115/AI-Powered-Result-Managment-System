import React, { useEffect } from "react";
import { AlertTriangle, X, LogOut } from "lucide-react";

const LogoutModal = ({ isOpen, onConfirm, onCancel }) => {
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onCancel?.();
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [isOpen, onCancel]);

    if (!isOpen) return null;

    return (
        <>
            <div
                className="logout-overlay fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm"
                onMouseDown={(event) => {
                    if (event.target === event.currentTarget) {
                        onCancel?.();
                    }
                }}
            >
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="logout-modal-title"
                    aria-describedby="logout-modal-description"
                    className="logout-modal relative my-auto w-full max-w-md overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl"
                    onMouseDown={(event) => event.stopPropagation()}
                >
                    {/* Header */}
                    <div className="relative border-b border-slate-100 px-6 pb-5 pt-7 sm:px-8">
                        <button
                            type="button"
                            onClick={onCancel}
                            aria-label="Close logout dialog"
                            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-all duration-300 hover:rotate-90 hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        >
                            <X size={20} />
                        </button>

                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 ring-8 ring-red-50/60">
                            <AlertTriangle
                                size={32}
                                strokeWidth={1.8}
                                className="text-red-500"
                            />
                        </div>

                        <h2
                            id="logout-modal-title"
                            className="mt-5 text-center text-2xl font-bold tracking-tight text-slate-800"
                        >
                            Confirm Logout
                        </h2>

                        <p
                            id="logout-modal-description"
                            className="mx-auto mt-2 max-w-xs text-center text-sm leading-6 text-slate-500 sm:text-base"
                        >
                            Are you sure you want to log out of your student
                            account?
                        </p>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col-reverse gap-3 bg-slate-50/80 px-6 py-5 sm:flex-row sm:px-8">
                        <button
                            type="button"
                            onClick={onCancel}
                            className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-100 hover:shadow-md active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-slate-300"
                        >
                            Cancel
                        </button>

                        <button
                            type="button"
                            onClick={onConfirm}
                            className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-lg active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2"
                        >
                            <LogOut size={17} />
                            Yes, Logout
                        </button>
                    </div>
                </div>
            </div>

            <style>{`
                .logout-overlay {
                    animation: logoutOverlayEnter 500ms ease-out both;
                }

                .logout-modal {
                    animation: logoutModalEnter 650ms cubic-bezier(0.22, 1, 0.36, 1) both;
                    transform-origin: center center;
                }

                @keyframes logoutOverlayEnter {
                    from {
                        opacity: 0;
                        backdrop-filter: blur(0px);
                    }
                    to {
                        opacity: 1;
                        backdrop-filter: blur(5px);
                    }
                }

                @keyframes logoutModalEnter {
                    0% {
                        opacity: 0;
                        transform: translateY(24px) scale(0.96);
                    }
                    100% {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .logout-overlay,
                    .logout-modal {
                        animation: none;
                    }
                }
            `}</style>
        </>
    );
};

export default LogoutModal;