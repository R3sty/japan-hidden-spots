import { useParams, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import SpotForm from "../components/SpotForm";

export default function EditSpot() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [spot, setSpot] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [saveError, setSaveError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchSpot() {
      try {
        setLoadError(null);
        const response = await fetch(`/api/spots/${id}`);
        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error);
        }
        const data = await response.json();
        setSpot({ ...data, description: data.description ?? "" });
      } catch (error) {
        console.error(error);
        setLoadError(error.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchSpot();
  }, [id]);

  async function handleEditSpot(formData) {
    try {
      setSaveError(null);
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
      setSaveError(error.message);
    }
  }

  let content;
  if (isLoading) {
    content = (
      <p className="text-gray-600 text-base font-medium">Loading spot...</p>
    );
  } else if (loadError) {
    content = <p className="text-lg italic text-red-600">{loadError}</p>;
  } else if (spot) {
    content = (
      <SpotForm
        initialValues={spot}
        onSubmit={handleEditSpot}
        error={saveError}
      />
    );
  } else {
    content = (
      <p className="text-gray-600 text-base font-medium">Spot not found.</p>
    );
  }

  return (
    <div className="w-full flex flex-col p-4 2xl:my-15 2xl:mx-25 2xl:w-auto gap-5">
      <h1 className="text-2xl font-bold">Edit a spot</h1>
      {content}
    </div>
  );
}
