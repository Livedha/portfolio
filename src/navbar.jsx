function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4">
      <h2 className="text-2xl font-bold">Livedha.</h2>

      <ul className="flex gap-6 list-none">
        <li>Home</li>
        <li>About</li>
        <li>Skills</li>
        <li>Projects</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;
