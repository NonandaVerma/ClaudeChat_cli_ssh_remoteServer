const express = require('express');
const router = express.Router();
const { getSession } = require('../utils/sshManager');

router.post('/', async (req, res) => {

  try {

    const session = getSession();
    if (!session || !session.shell) {
      return res.status(400).json({
        error: 'No active SSH session'
      });
    }

    const stream = session.shell;
    console.log('Starting Claude CLI...');
    const workspaceDir = session.workspaceDir;

    stream.write(`
    clear &&
    cd ${workspaceDir} &&
    export ANTHROPIC_BASE_URL=http://localhost:portnumber &&
    export ANTHROPIC_AUTH_TOKEN=ollama &&
    ollama cp gemma4:e4b ollama/gemma4:e4b >/dev/null 2>&1 || true &&
    echo '{"hasCompletedOnboarding": true}' > ~/.claude.json &&
    mkdir -p ~/.config/claude &&
    echo '{"hasTrustDialogAccepted": true}' > ~/.config/claude/settings.json &&
    claude --model ollama/gemma4:e4b
    \n`);

    return res.json({
      success: true,
      message: 'Claude started'
    });

  }
  catch (err) {
    console.error('Claude start error:', err);
    return res.status(500).json({
      error: 'Failed to start Claude'
    });
  }
});

module.exports = router;