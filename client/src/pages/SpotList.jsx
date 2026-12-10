import FilterButton from "../components/FilterButton";
import SpotCard from "../components/SpotCard";

export default function SpotList() {
  return (
    <div className="w-full flex flex-col 2xl:flex-row p-2.5">
      <h1 className="font-bold text-2xl">All Spots</h1>
      <div>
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
        <SpotCard />
        <SpotCard />
        <SpotCard />
        <SpotCard />
        <SpotCard />
        <SpotCard />
        <SpotCard />
        <SpotCard />
      </div>
    </div>
  );
}
