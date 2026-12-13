export default function SpotPage() {
  return (
    <div className="w-full flex flex-col p-2.5 2xl:my-15 2xl:mx-25 2xl:w-auto gap-5">
      <div className="w-full h-35 rounded-xl bg-gray-300">
        <p>Photo -Placeholder</p>
      </div>
      <div>
        <div className="flex flex-col gap-5 md:w-173">
          <section className="flex flex-col gap-2">
            <h1 className="text-[22px] font-bold">Spot name</h1>
            <div className="flex items-center gap-1.5 text-gray-600 text-[13px]">
              <span>Prefecture</span>
              <span>·</span>
              <span>Category</span>
              <span>·</span>
              <span>Rating and review count</span>
            </div>
            <p className="text-sm">
              Description. "Lorem ipsum dolor sit amet, consectetur adipiscing
              elit, sed do eiusmod tempor incididunt ut labore et dolore magna
              aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
              laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
