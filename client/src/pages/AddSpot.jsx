import SpotForm from "../components/SpotForm";
import { useState } from "react";
import { useNavigate } from "react-router";

export default function AddSpot() {
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const initialValues = {
    spot_name: "",
    prefecture: "",
    category: "",
    description: "",
  };

  async function handleAddSpot(formData) {
    try {
      setError(null);
      const response = await fetch("/api/spots", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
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
      <h1 className="text-2xl font-bold">Add a spot</h1>
      <SpotForm
        initialValues={initialValues}
        onSubmit={handleAddSpot}
        error={error}
      />
    </div>
  );
}
