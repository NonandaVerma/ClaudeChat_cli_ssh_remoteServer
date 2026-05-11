const express = require('express');
const router = express.Router();
const { closeSession } = require('../utils/sshManager');


router.post('/', (req, res) => {
  try {
    closeSession();
    console.log('SSH session disconnected');

    return res.json({
      success: true
    });
  }
  catch (err) {
    console.error(err);
    return res.status(500).json({
      error: 'Failed to disconnect session'
    });
  }
});

module.exports = router;