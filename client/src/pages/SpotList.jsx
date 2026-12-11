import FilterButton from "../components/FilterButton";
import SpotCard from "../components/SpotCard";
import { useEffect, useState } from "react";

export default function SpotList() {
  const [spots, setSpots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchSpots() {
      try {
        const response = await fetch("/api/spots");
        if (!response.ok) {
          throw new Error("Failed to fetch spots");
        }
        const data = await response.json();
        setSpots(data);
      } catch (error) {
        console.error(error);
        setError(error);
      } finally {
        setLoading(false);
      }
    }
    fetchSpots();
  }, []);

  let content;
  if (loading) {
    content = <p>Fetching Spots</p>;
  } else if (error) {
    content = <p>{error.message}</p>;
  } else if (spots.length === 0) {
    content = <p>No spots yet.</p>;
  } else {
    content = spots.map((spot) => <SpotCard key={spot.spot_id} spot={spot} />);
  }

  return (
    <div className="w-full flex flex-col 2xl:flex-row p-2.5 2xl:my-15 2xl:mx-25 2xl:w-auto">
      <div>
        <h1 className="font-bold text-2xl xl:text-[36px]">All Spots</h1>
        <div className="m-2.5">
          <h3 className="font-semibold text-[13px]">Prefecture</h3>
          <div className="m-2">
            <FilterButton>All</FilterButton>
            <FilterButton>Tokyo</FilterButton>
            <FilterButton>Osaka</FilterButton>
            <FilterButton>Ibaraki</FilterButton>
            <FilterButton>Tochigi</FilterButton>
          </div>
        </div>
        <div className="m-2.5">
          <h3 className="font-semibold text-[13px]">Category</h3>
          <div className="m-2">
            <FilterButton>All</FilterButton>
            <FilterButton>Restaurant</FilterButton>
            <FilterButton>Food Stall</FilterButton>
            <FilterButton>Sightseeing</FilterButton>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 justify-items-center p-1.5 m-1">
        {content}
      </div>
    </div>
  );
}
