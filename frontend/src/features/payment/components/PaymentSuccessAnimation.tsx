const CONFETTI_PIECES = [
    { x: "-130px", y: "-85px", color: "#22c55e" },
    { x: "130px", y: "-90px", color: "#eab308" },
    { x: "-100px", y: "55px", color: "#3b82f6" },
    { x: "110px", y: "65px", color: "#ec4899" },
    { x: "-60px", y: "-105px", color: "#a855f7" },
    { x: "70px", y: "-105px", color: "#22c55e" },
    { x: "-145px", y: "0px", color: "#eab308" },
    { x: "145px", y: "10px", color: "#3b82f6" },
    { x: "-40px", y: "95px", color: "#ec4899" },
    { x: "50px", y: "95px", color: "#a855f7" },
    { x: "-120px", y: "-50px", color: "#22c55e" },
    { x: "120px", y: "-45px", color: "#eab308" },
];

export function PaymentSuccessAnimation() {
    return (
        <>
            <style>{`
                .success-circle {
                    animation: successPop 0.6s cubic-bezier(0.17, 0.89, 0.32, 1.49) both;
                }
                .success-check {
                    stroke-dasharray: 50;
                    stroke-dashoffset: 50;
                    animation: successDraw 0.6s 0.3s ease forwards;
                }
                .success-confetti span {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    width: 9px;
                    height: 13px;
                    border-radius: 2px;
                    opacity: 0;
                    animation: confettiBurst 1.7s ease-out forwards;
                }
                @keyframes successPop {
                    0% { transform: scale(0); }
                    70% { transform: scale(1.2); }
                    100% { transform: scale(1); }
                }
                @keyframes successDraw {
                    to { stroke-dashoffset: 0; }
                }
                @keyframes confettiBurst {
                    0% {
                        transform: translate(-50%, -50%) rotate(0deg);
                        opacity: 1;
                    }
                    100% {
                        transform: translate(calc(-50% + var(--x)), calc(-50% + var(--y))) rotate(720deg);
                        opacity: 0;
                    }
                }
            `}</style>

            <div className="relative flex items-center justify-center py-1">
                <div className="success-confetti pointer-events-none absolute inset-0">
                    {CONFETTI_PIECES.map((piece, idx) => (
                        <span
                            key={idx}
                            style={{
                                ["--x" as string]: piece.x,
                                ["--y" as string]: piece.y,
                                backgroundColor: piece.color,
                            }}
                        />
                    ))}
                </div>

                <div className="success-circle relative z-10 flex h-22 w-22 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-green-100">
                    <div className="flex h-16 w-16 sm:h-[70px] sm:w-[70px] items-center justify-center rounded-full bg-green-600 shadow-lg shadow-green-200">
                        <svg viewBox="0 0 52 52" className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden="true">
                            <path
                                className="success-check"
                                d="M14 27L22 35L39 17"
                                fill="none"
                                stroke="white"
                                strokeWidth="5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                </div>
            </div>
        </>
    );
}
