import burger from "../assets/amirali-mirhashemian-sc5sTPMrVfk-unsplash.jpg";

export default function MainSection() {
  return (
    <>
      <div className="flex flex-row mt-16 mr-4 ">
        <div className="basis-2/4 text-center mt-16">
          <h2 className="font-extrabold text-3xl">
            Your Festive Classics are back
          </h2>
          <p className="text-gray-600 mt-4">
            Including Double Tasty with bacon and Chicken Stack
          </p>
          <button className="rounded-full p-2 border border-black mt-4">
            Find Out More
          </button>
        </div>
        <div className="basis-2/4 rounded-xl overflow-hidden">
          <img src={burger} alt="burger"></img>
        </div>
      </div>
    </>
  );
}
