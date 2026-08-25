const fs = require('fs');

module.exports.readCardsFile = (filepath, callback) => {
  fs.readFile(
    filepath,
    { encoding: 'utf8' },
    (err, data) => {
      if (err) {
        return callback(null, err);
      }
      const cards = JSON.parse(data);
      return callback(cards, null);
    },
  );
};
