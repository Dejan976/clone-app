export function Header() {
  return (
    <>
      <nav className="grid grid-cols-7 p-10 font-bold border border-black-200">
        <span>Menu</span>
        <span>Clone </span>
        <span>Clone Delivery</span>
        <span>Latest</span>
        <span>Deals</span>
        <span>More</span>
        <button className="rounded-full bg-purple-400 p-2">Order Now</button>
      </nav>
    </>
  );
}
