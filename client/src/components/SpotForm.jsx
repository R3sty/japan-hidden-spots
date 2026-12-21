import { prefectures } from "../utils/prefectures";
import { categoryLabels } from "../utils/categoryLabels";
import { useState } from "react";
const inputStyles =
  "flex items-center gap-1 rounded-lg border border-gray-300 px-2 py-1 mb-4";
const labelStyles = "mb-2 text-sm font-medium";

export default function SpotForm({ initialValues, onSubmit, error }) {
  const [form, setForm] = useState(initialValues);
  const [validationError, setValidationError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setValidationError(null);
    if (
      !form.spot_name.trim() ||
      !form.prefecture.trim() ||
      !form.category.trim()
    ) {
      setValidationError("Please fill in all the required fields.");
      return;
    }
    setIsSaving(true);
    try {
      await onSubmit(form);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form className="flex flex-col" onSubmit={handleSubmit}>
      {error && <p className="text-lg italic text-red-600">{error}</p>}
      {validationError && (
        <p className="text-lg italic text-red-600">{validationError}</p>
      )}
      <label htmlFor="spot_name" className={labelStyles}>
        Name
      </label>
      <input
        id="spot_name"
        name="spot_name"
        value={form.spot_name}
        onChange={handleChange}
        type="text"
        className={inputStyles}
        placeholder="Yamada Taro"
      />
      <label htmlFor="prefecture" className={labelStyles}>
        Prefecture
      </label>
      <select
        id="prefecture"
        name="prefecture"
        value={form.prefecture}
        onChange={handleChange}
        className={inputStyles}
      >
        <option value="" disabled>
          Select Prefecture
        </option>
        {prefectures.map((prefecture) => (
          <option key={prefecture} value={prefecture}>
            {prefecture}
          </option>
        ))}
      </select>
      <label htmlFor="category" className={labelStyles}>
        Category
      </label>
      <select
        name="category"
        id="category"
        value={form.category}
        onChange={handleChange}
        className={inputStyles}
      >
        <option value="" disabled>
          Select Category
        </option>
        {Object.entries(categoryLabels).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <label htmlFor="description" className={labelStyles}>
        Description
      </label>
      <textarea
        name="description"
        id="description"
        value={form.description}
        onChange={handleChange}
        placeholder="What makes it special"
        className={inputStyles}
      />
      <button
        type="submit"
        className="w-83.75 h-10.5 inline-flex items-center justify-center bg-red-400 p-2.5 rounded-md text-white cursor-pointer mx-auto my-5"
        disabled={isSaving}
      >
        {isSaving ? "Saving..." : "Save Spot"}
      </button>
    </form>
  );
}
