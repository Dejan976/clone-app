import meal from "../assets/dextar-studio-yx0L_aKiPX0-unsplash.jpg";

export default function FirstSection() {
  return (
    <div className="flex flex-row mt-16 ml-4 ">
      <div className="basis-2/4 rounded-xl overflow-hidden">
        <img src={meal} alt="meal"></img>
      </div>
      <div className="basis-2/4 text-center mt-16">
        <h2 className="font-extrabold text-3xl">
          The Home Alone Meal is now at Clone{" "}
        </h2>
        <p className="text-gray-600 mt-4">
          For grown-ups only.Grab it before it disappears.
        </p>
        <button className="rounded-full p-2 border border-black mt-4">
          Find Out More
        </button>
      </div>
    </div>
  );
}
