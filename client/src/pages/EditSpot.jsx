import { useParams, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import SpotForm from "../components/SpotForm";

export default function EditSpot() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [spot, setSpot] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchSpot() {
      try {
        setError(null);
        const response = await fetch(`/api/spots/${id}`);
        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error);
        }
        const data = await response.json();
        setSpot(data);
      } catch (error) {
        console.error(error);
        setError(error.message);
      }
    }
    fetchSpot();
  }, [id]);

  async function handleEditSpot(formData) {
    try {
      setError(null);
      const response = await fetch(`/api/spots/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error);
      }
      const data = await response.json();
      navigate(`/spots/${data.spot_id}`);
    } catch (error) {
      console.error(error);
      setError(error.message);
    }
  }

  return (
    <div className="w-full flex flex-col p-4 2xl:my-15 2xl:mx-25 2xl:w-auto gap-5">
      <h1 className="text-2xl font-bold">Edit a spot</h1>
      {spot && (
        <SpotForm
          initialValues={spot}
          onSubmit={handleEditSpot}
          error={error}
        />
      )}
      {error && <p className="text-lg italic text-red-600">{error}</p>}
    </div>
  );
}
