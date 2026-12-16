export function FullPageSpinner() {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-4"
      role="status"
      aria-label="Loading"
    >
      <img
        src="/dealio-logo.png"
        alt="Dealio"
        className="h-9 sm:h-11 w-auto object-contain"
      />
      <div className="mt-4 w-32 sm:w-40 h-1 overflow-hidden rounded-full bg-[#e2ecf6]">
        <div className="h-full w-1/2 rounded-full bg-[#355982] animate-[indeterminateBar_1.4s_ease-in-out_infinite]" />
      </div>
    </div>
  );
}

export default FullPageSpinner;
