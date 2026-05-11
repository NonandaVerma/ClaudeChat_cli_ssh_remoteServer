const WebSocket = require('ws');
const { getSession } = require('./sshManager');

// terminal setup 
const setupTerminalServer = (server) => {

  // separate websocket path
  const wss = new WebSocket.Server({
    server,
    path: '/terminal'
  });

  wss.on('connection', (ws) => {
    console.log('Terminal WebSocket connected');

    let stream = null;

    ws.on('message', (msg) => {
      try {
        const data = JSON.parse(msg);

        // connect to terminal
        if (data.type === 'connect') {

          const session = getSession();

          if (!session){
            ws.send(JSON.stringify({
              type: 'error',
              data: 'No active SSH session'
            }));
            return;
          }

          // reuse existing shell
          if (session.shell) {
            stream = session.shell;
            attachStream(stream, ws);
          }
          else {
            console.log('Recreating shell...');
            session.conn.shell((err, newStream) => {

              if (err) {
                ws.send(JSON.stringify({
                  type: 'error',
                  data: 'Failed to start shell'
                }));

                return;
              }

              session.shell = newStream;
              stream = newStream;
              attachStream(stream, ws);

            });
          }
        }

        // handle terminal input
        if (data.type === 'input' && stream) {
          stream.write(data.data);
        }
      }
      catch (err) {
        console.error('Terminal WS Error:',err.message);
      }
    });

    // websocket connection -OFF 
    ws.on('close', () => {
      console.log('Terminal WebSocket disconnected');
    });

    ws.on('error', (err) => {
      console.log('Terminal websocket error:', err.message);
    });
  });
};

// attack ssh stream to terminal
function attachStream(stream, ws) {

  //  remove old listener
  // stream.removeAllListeners('data');
  // stream.removeAllListeners('close');

  stream.on('data', (chunk) => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'output',
        data: chunk.toString()
      }));
    }
  });

  stream.on('close', () => {
    console.log('Shell closed');

    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'logout',
        data: 'Shell closed. Session ended.'
      }));
    }
  });

  console.log('Terminal attached');
}

module.exports = setupTerminalServer;