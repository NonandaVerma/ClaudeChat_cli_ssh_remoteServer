const { getSession } = require('../utils/sshManager');

const registerClaudeSocket = (io) => {
  io.on('connection', (socket) => {
    console.log('Claude socket connected');

    socket.on('claude-message', async ({ prompt }) => {
      try {

        let responseBuffer = "";

        const session = getSession();
        if (!session || !session.shell) {
          socket.emit('claude-error', 'No active Claude session');
          return;
        }

        const stream = session.shell;
        socket.emit('claude-response-start');

        const stripAnsi = (text) => text.replace(/\x1B(?:[@-Z\\-_]|\[[0-?]*[ -/]*[@-~])/g, '');

        const handleData = (chunk) => {
          const raw = chunk.toString();
          const clean = stripAnsi(raw);

          // prompt end detection
          const isFinished = /Cogitated for|Brewed for/.test(clean) || clean.includes('? for shortcuts');

          if (isFinished) {
            stream.off('data', handleData);

            // extracting prompt and response via bullet and time based mention
            const bulletToFooterRegex = /●\s*([\s\S]*?)(?=Cogitated|Brewed|✻|\? for shortcuts)/;
            const match = clean.match(bulletToFooterRegex);

            let finalOutput = '';

            if (match && match[1]) {
              finalOutput = match[1].trim();
            } else {
              // If no bullet found, we clean the whole buffer  but explicitly strip the dynamic "Cogitated" line using regex
              finalOutput = responseBuffer
                .replace(/\x1B(?:[@-Z\\-_]|\[[0-?]*[ -/]*[@-~])/g, '') // Strip ANSI
                .replace(/(Cogitated for|Brewed for|Precipitating)[\s\S]*$/i, '') // Strip dynamic footer
                .replace(/●/g, '') // Remove bullet icon
                .trim();
            }

            console.log('Clean Extracted Response:', finalOutput);
            socket.emit('claude-response-complete', finalOutput);
            socket.emit('claude-response-end');

            responseBuffer = '';

            return;
          }
          responseBuffer += raw;
        };

        stream.on('data', handleData);
        stream.write(`${prompt}\r\n`);

      } catch (err) {
        console.error('Claude socket error:', err);
        socket.emit('claude-error', 'Claude response failed');
      }
    });

    socket.on('disconnect', () => {
      console.log('Claude socket disconnected');
    });
  });
};

module.exports = { registerClaudeSocket };