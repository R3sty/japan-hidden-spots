import { Link } from "react-router";
const categoryLabels = {
  restaurant: "Restaurant",
  food_stall: "Food Stall",
  sightseeing: "Sightseeing",
};

export default function SpotCard({ spot }) {
  return (
    <Link
      to={`/spots/${spot.spot_id}`}
      className="w-40 h-37 md:w-58 xl:w-65.5 border border-[#737373] rounded-xl overflow-hidden"
    >
      <div className="w-39.5 md:w-58 xl:w-65.5 h-22.5 bg-gray-300 relative">
        <span className="absolute bottom-2 left-2">
          {categoryLabels[spot.category]}
        </span>
      </div>
      <div className="p-0.5">
        <h2 className="font-bold">{spot.spot_name}</h2>
        <div className="flex items-center gap-1.5">
          <span>{spot.prefecture}</span>
        </div>
      </div>
    </Link>
  );
}
