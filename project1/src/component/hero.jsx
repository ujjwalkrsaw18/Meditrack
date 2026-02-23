function HeroSelection() {
  return (
    <main className="hero">
      <div className="hero-content">
        <h1>
          YOUR FEET <br />
          DESERVE <br />
          THE BEST
        </h1>

        <p>
          YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.
          YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.
        </p>

        <div className="btn">
          <button>Shop Now</button>
          <button className="second">Category</button>
        </div>

        <div className="available">
          <p>Available on the following platforms</p>

          <div className="platform-logos">
            <img src="/public/flipkart.png" alt="Flipkart" />
            <img src="/public/amazon.png" alt="Amazon" />
          </div>
        </div>
      </div>

      <div className="heroImage">
        <img src="/public/shoe_image.png" alt="Hero Shoe" />
      </div>
    </main>
  );
}

export default HeroSelection;
