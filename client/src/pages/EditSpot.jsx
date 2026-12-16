import SpotForm from "../components/SpotForm";

export default function EditSpot() {
  return (
    <div className="w-full flex flex-col p-4 2xl:my-15 2xl:mx-25 2xl:w-auto gap-5">
      <h1 className="text-2xl font-bold">Edit a spot</h1>
      <SpotForm />
    </div>
  );
}
