const colors = require('colors');


const requestTime = (req, res, next) => {
  const time = Date.now();
  const date = new Date(time);
  
  req.requestTime = date.toLocaleString();

  //обов'язково!
  next();
};

const logger = (req, res, next) => {
  console.log(colors.bgMagenta.black(`${req.method} ${req.url} - ${req.requestTime}`));

  //обов'язково!
  next();
};


module.exports = {
  requestTime,
  logger
};