const express = require('express');
const router = express.Router();
const { getSession } = require('../utils/sshManager');

router.post('/', async (req, res) => {

  try {
    const session = getSession();

    if (!session || !session.shell) {
      return res.status(400).json({
        error: 'No active shell session'
      });
    }
    session.shell.write('1\n'); // claude trust screen accept
    console.log('Claude trust accepted');
    return res.json({ success: true });

  }
  catch (err) {
    console.error(err);
    return res.status(500).json({  error: 'Failed to accept Claude trust'});
  }
});

module.exports = router;