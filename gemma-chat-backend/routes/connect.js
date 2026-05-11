// Connect as root terminal (server) logic ends---------------------

const express = require('express');
const router = express.Router();
const { createSession } = require('../utils/sshManager');

const ROOT_PASSWORD = 'yourpasswordhere';

router.post('/', async (req, res) => {

  const { host, port, workspaceUser,  password } = req.body;

  if ( !host || !port || !workspaceUser || !password ) 
  {
    return res.status(400).json({
      error: 'Missing required fields'
    });
  }

  // temporary pass validation
  if (password !== ROOT_PASSWORD) {
    return res.status(401).json({
      error: 'Invalid credentials'
    });
  }

  try {

    await createSession( host, port, workspaceUser );
    res.json({
      success: true
    });

  }
  catch (err) {
    console.error(err);

    res.status(500).json({
      error: 'SSH connection failed'
    });
  }
});

module.exports = router;


