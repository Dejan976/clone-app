export default function Footer() {
  return (
    <>
      <div className="grid grid-cols-3 px-8 bg-purple-300 mt-10 p-16">
        <div>
          <p className="ml-4 font-extrabold text-xl">Our Food</p>
          <ul className="ml-4 text-gray-600 mt-4">
            <li>Our Food</li>
            <li>Menu</li>
            <li>Our Food and Sourcing</li>
            <li>Our Meals</li>
          </ul>
        </div>

        <div>
          <p className="ml-4 font-extrabold text-xl">Careers</p>
          <ul className="ml-4 text-gray-600 mt-4">
            <li>Careers</li>
            <li>Opportunities</li>
            <li>Why work here</li>
          </ul>
        </div>

        <div>
          <p className="ml-4 font-extrabold text-xl">Help</p>
          <ul className="ml-4 text-gray-600 mt-4">
            <li>FAQ's</li>
            <li>Contact Form</li>
            <li>Help</li>
          </ul>
        </div>
        <p className="ml-4 text-gray-600 mt-4">
          © Clone 2026 Clone.All Rights Reserved.
        </p>
      </div>
    </>
  );
}
