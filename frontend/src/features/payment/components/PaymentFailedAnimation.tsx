export function PaymentFailedAnimation() {
    return (
        <>
            <style>{`
                @keyframes drawFailCircle {
                    from { stroke-dashoffset: 188; }
                    to { stroke-dashoffset: 0; }
                }
                @keyframes drawCross {
                    from { stroke-dashoffset: 30; }
                    to { stroke-dashoffset: 0; }
                }
                @keyframes gentleShake {
                    0%, 100% { transform: translateX(0); }
                    20% { transform: translateX(-5px); }
                    40% { transform: translateX(5px); }
                    60% { transform: translateX(-3px); }
                    80% { transform: translateX(3px); }
                }
                .animate-fail-circle {
                    stroke-dasharray: 188;
                    stroke-dashoffset: 188;
                    animation: drawFailCircle 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
                }
                .animate-draw-cross-1 {
                    stroke-dasharray: 30;
                    stroke-dashoffset: 30;
                    animation: drawCross 0.3s 0.38s ease-out forwards;
                }
                .animate-draw-cross-2 {
                    stroke-dasharray: 30;
                    stroke-dashoffset: 30;
                    animation: drawCross 0.3s 0.55s ease-out forwards;
                }
                .animate-gentle-shake {
                    animation: gentleShake 0.55s 0.78s ease-in-out forwards;
                }
            `}</style>

            <div className="relative w-16 h-16 flex items-center justify-center animate-gentle-shake">
                <span className="absolute inset-0.5 rounded-full bg-red-50" />
                <svg
                    viewBox="0 0 64 64"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="relative w-16 h-16"
                    aria-hidden="true"
                >
                    <circle
                        cx="32"
                        cy="32"
                        r="29"
                        stroke="#EF4444"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        className="animate-fail-circle"
                    />
                    <path
                        d="M23 23L41 41"
                        stroke="#DC2626"
                        strokeWidth="4"
                        strokeLinecap="round"
                        className="animate-draw-cross-1"
                    />
                    <path
                        d="M41 23L23 41"
                        stroke="#DC2626"
                        strokeWidth="4"
                        strokeLinecap="round"
                        className="animate-draw-cross-2"
                    />
                </svg>
            </div>
        </>
    );
}
