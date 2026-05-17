'use strict';

const bcrypt = require('bcryptjs');

module.exports = {
  up: async (queryInterface) => {
    const passwordHash = await bcrypt.hash('demo1234', 10);
    await queryInterface.bulkInsert('Users', [
      {
        name: 'Demo User',
        email: 'demo@taskmanager.local',
        password_hash: passwordHash,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('Users', { email: 'demo@taskmanager.local' });
  },
};
