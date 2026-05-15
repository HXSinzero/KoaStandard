const { User } = require('../models');

async function listUsers() {
  return User.findAll({
    order: [['createdAt', 'DESC']]
  });
}

async function createUser(payload) {
  return User.create({
    name: payload.name,
    email: payload.email,
    status: payload.status
  });
}

module.exports = {
  listUsers,
  createUser
};
