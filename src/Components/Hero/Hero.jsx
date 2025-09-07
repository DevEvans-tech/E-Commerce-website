import React from "react";
import { HeroContainer, HeroLeft, HeroRight } from "./HeroSyl";

const Hero = () => {
  return (
    <HeroContainer>
      <HeroLeft>
        <h1 className="men"> Mens Collection</h1>
        <p className="new">New Arrivals On Sale</p>
        <button className="shop-btn">Shop Now</button>
      </HeroLeft>
      <HeroRight>
        <img
          src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQL0iAEJaiwrFOxzDAe9RWq00Lvuev-gdxU0hZP4meO1eWgWrq6WRJY4aaQLmLP2qKkU7-G86Nd65jqWRERkwBwMryWEHfMeuTcsX0Qus01ML4HOKRnsTiAcg&usqp=CAc"
          alt=""
          className="model"
        />
      </HeroRight>
    </HeroContainer>
  );
};

export default Hero;
