function Navigation() {
  return (
    <nav>
      <div className="logo">
        <img src="/public/brand_logo.png" alt="Brand Logo" />
      </div>

      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
      </ul>

      <button>Login</button>
    </nav>
  );
}

export default Navigation;
