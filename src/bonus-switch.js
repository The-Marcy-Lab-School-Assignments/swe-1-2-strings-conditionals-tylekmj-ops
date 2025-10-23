const measureRainSwitch = (inches) => {
  switch(inches) {
    case 0:
      return "drought"
    case 2:
      return "dry"
    case 4:
      return "average"
    case 6:
      return "rainy"
    default:
      return "flood"
  }
};

const rounderSwitch = (float, roundingSetting) => {
  switch (roundingSetting) {
    case "up":
      return Math.ceil(float);
    case "down":
      return Math.floor(float);
    case "honest":
      return Math.round(float);
  }
};

module.exports = {
  measureRainSwitch,
  rounderSwitch,
};
