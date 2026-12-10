export default function SpotCard() {
  return (
    <div className="w-40 h-37 md:w-58 xl:w-65.5 border border-[#737373] rounded-xl overflow-hidden">
      <div className="w-39.5 md:w-58 xl:w-65.5 h-22.5 bg-gray-300 relative">
        <img src="" alt="" />
        <span className="absolute bottom-2 left-2">category</span>
      </div>
      <div className="p-0.5">
        <h2 className="font-bold">Spot Name</h2>
        <div className="flex items-center gap-1.5">
          <span>Prefecture</span>
          <span>·</span>
          <span>rating</span>
        </div>
      </div>
    </div>
  );
}
