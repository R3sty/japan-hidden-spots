import { useParams } from "react-router";
import { useEffect, useState } from "react";
const categoryLabels = {
  restaurant: "Restaurant",
  food_stall: "Food Stall",
  sightseeing: "Sightseeing",
};

export default function SpotPage() {
  const { id } = useParams();
  const [spotPage, setSpotPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchSpotPage() {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`/api/spots/${id}`);
        if (response.status === 404) {
          throw new Error("Spot Not Found");
        } else if (!response.ok) {
          throw new Error("Failed to fetch spot");
        }
        const data = await response.json();
        setSpotPage(data);
      } catch (error) {
        console.error(error);
        setError(error);
      } finally {
        setLoading(false);
      }
    }
    fetchSpotPage();
  }, [id]);

  if (loading) {
    return (
      <div className="w-full border border-[#000000] rounded-xl p-2.5 text-center">
        <p className="text-xl font-bold">Fetching Spot Data...</p>
      </div>
    );
  } else if (error) {
    return (
      <div className="w-full border border-[#000000] rounded-xl p-2.5 text-center">
        <p className="text-xl font-bold">{error.message}</p>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col p-2.5 2xl:my-15 2xl:mx-25 2xl:w-auto gap-5">
      <div className="w-full h-35 rounded-xl bg-gray-300">
        <p>Photo -Placeholder</p>
      </div>
      <div>
        <div className="flex flex-col gap-5 md:w-173">
          <section className="flex flex-col gap-2">
            <h1 className="text-[22px] font-bold">{spotPage.spot_name}</h1>
            <div className="flex items-center gap-1.5 text-gray-600 text-[13px]">
              <span>{spotPage.prefecture}</span>
              <span>·</span>
              <span>{categoryLabels[spotPage.category]}</span>
              <span>·</span>
              <span>Rating and review count</span>
            </div>
            <p className="text-sm">{spotPage.description}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
