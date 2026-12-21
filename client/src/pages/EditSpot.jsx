import { useParams } from "react-router";
import { useState, useEffect } from "react";
import SpotForm from "../components/SpotForm";

export default function EditSpot() {
  const { id } = useParams();
  const [spot, setSpot] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function handleEditSpot() {
      try {
        setError(null);
        const response = await fetch(`/api/spots/${id}`);
        if (!response.ok) {
          throw new Error("Failed to edit spot");
        }
        const data = await response.json();
        setSpot(data);
      } catch (error) {
        console.error(error);
        setError(error.message);
      }
    }
    handleEditSpot();
  }, [id]);

  return (
    <div className="w-full flex flex-col p-4 2xl:my-15 2xl:mx-25 2xl:w-auto gap-5">
      <h1 className="text-2xl font-bold">Edit a spot</h1>
      {spot && <SpotForm initialValues={spot} error={error} />}
    </div>
  );
}
