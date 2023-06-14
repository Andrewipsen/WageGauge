import React, { useState } from "react";
import gauge from "../img/wagegaugelogo/gauge.png";
import init from "../img/wagegaugelogo/init.png";
import mid from "../img/wagegaugelogo/mid.png";
import max from "../img/wagegaugelogo/max.png";

function BigWageLogo() {
  const [rotate, setRotate] = useState(false);
  const [bounce, setBounce] = useState(false);

  function handleGaugeHover() {
    setBounce(true);
  }

  function handleGaugeUnhover() {
    setBounce(false);
  }

  function handleGaugeClick() {
    setRotate(!rotate);
  }

  return (
    <>
      <div
        className="mb-[12px]"
        onMouseEnter={() => handleGaugeHover()}
        onMouseLeave={() => handleGaugeUnhover()}
        onClick={() => handleGaugeClick()}
      >
        <div
          className={`logobigcanvas ${
            bounce && !rotate ? "animate-bounce" : ""
          }`}
        >
          <img className="logolayerinit" src={init} />
          <img className="logolayermid" src={mid} />
          <img className="logolayermax" src={max} />
          <img
            src={gauge}
            className={`logogauge ${rotate ? "biglogorotate" : ""}`}
          />
        </div>
      </div>
    </>
  );
}

export default BigWageLogo;
