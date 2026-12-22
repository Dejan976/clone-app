import wings from "../assets/chad-montano-gE28aTnlqJA-unsplash.jpg";

export default function SecondSection() {
  return (
    <>
      <div className="flex flex-row mt-16 ml-4 ">
        <div className="basis-2/4 rounded-xl overflow-hidden">
          <img src={wings} alt="wings"></img>
        </div>
        <div className="basis-2/4 text-center mt-16">
          <h2 className="font-extrabold text-3xl">The Spicy Kings are Back</h2>
          <p className="text-gray-600 mt-4">
            For grown-ups only.To spacy for Kids .
          </p>
          <button className="rounded-full p-2 border border-black mt-4">
            Find Out More
          </button>
        </div>
      </div>
    </>
  );
}
