import { prefectures } from "../utils/prefectures";
import { categoryLabels } from "../utils/categoryLabels";
const inputStyles =
  "flex items-center gap-1 rounded-lg border border-gray-300 px-2 py-1 mb-4";
const labelStyles = "mb-2 text-sm font-medium";

export default function SpotForm() {
  return (
    <form className="flex flex-col">
      <label htmlFor="spot_name" className={labelStyles}>
        Name
      </label>
      <input
        id="spot_name"
        name="spot_name"
        type="text"
        className={inputStyles}
        placeholder="Yamada Taro"
      />
      <label htmlFor="prefecture" className={labelStyles}>
        Prefecture
      </label>
      <select id="prefecture" name="prefecture" className={inputStyles}>
        <option value="" disabled selected>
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
      <select name="category" id="category" className={inputStyles}>
        <option value="" disabled selected>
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
        placeholder="What makes it special"
        className={inputStyles}
      />
      <button
        type="submit"
        className="w-83.75 h-10.5 inline-flex items-center justify-center bg-red-400 p-2.5 rounded-md text-white cursor-pointer mx-auto my-5"
      >
        Save Spot
      </button>
    </form>
  );
}
