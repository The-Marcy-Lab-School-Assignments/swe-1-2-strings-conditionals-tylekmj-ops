const wildlyBiasedReview = (location) => {
  if (location === 'NYC') {
    console.log('THE GREATEST CITY IN THE WORLD');
    console.log('THE CITY THAT NEVER SLEEPS');
    console.log('WOW WHAT A CITY');
  } else {
    console.log('Yea that place is cool I guess');
  }
};

const getWeatherReport = (temperature) => {
  if (temperature > 90) {
    const weatherReport = "It's hot and gross out.\nAnd that's your report!";
    console.log(weatherReport);
  } else if (temperature > 70) {
    const weatherReport = "It's really nice!\nAnd that's your report!";
    console.log(weatherReport);
  } else if (temperature < 32) {
    const weatherReport = "Wow, it's cold out.\nAnd that's your report!";
    console.log(weatherReport);
  }
};

module.exports = {
  wildlyBiasedReview,
  getWeatherReport,
};
