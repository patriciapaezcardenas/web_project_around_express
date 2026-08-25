const fs = require('fs');

module.exports.readUsersFile = (filepath, callback) => {
  fs.readFile(
    filepath,
    { encoding: 'utf8' },
    (err, data) => {
      if (err) {
        return callback(null, err);
      }
      const users = JSON.parse(data);
      return callback(users, null);
    },
  );
};
