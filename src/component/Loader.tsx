export default function Loader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <img
          src="/logo.png"
          alt="Logo"
          className="w-80 animate-pulse"
        />
        <div className="h-1 w-24 bg-gray-200 overflow-hidden rounded">
          <div className="h-full w-1/2 bg-black animate-loader" />
        </div>
      </div>
    </div>
  );
}
