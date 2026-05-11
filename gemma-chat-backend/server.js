const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

//routes-----
const connectRoute = require('./routes/connect');
const acceptClaudeTrustRoute = require('./routes/acceptClaudeTrust');
const startClaudeRoute = require('./routes/startClaude');
const disconnectRoute = require('./routes/disconnect');


//socket-----
// const setupTerminalServer = require('./utils/terminalSocket');
const { registerClaudeSocket } = require('./sockets/claudeSocket');
// TERMINAL WS
const setupTerminalServer =  require('./utils/terminalSocket');
const app = express();
const PORT = 1234;
const TERMINAL_PORT = 1234;

//create http server
const server = http.createServer(app);
const terminalHttpServer = http.createServer();


// socket io server
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
});

// MAKE IO AVAILABLE INSIDE ROUTES
app.set('io', io);

registerClaudeSocket(io);
setupTerminalServer(terminalHttpServer); // websocket terminal server


// middleware
app.use(cors());
app.use(express.json());


// verification route -- backend running
app.get('/', (req, res) => {
  res.json({
    status: 'Backend running'
  });
});


// routes
app.use('/api/connect', connectRoute);
app.use('/api/accept-claude-trust',acceptClaudeTrustRoute);
app.use('/api/start-claude', startClaudeRoute);
app.use('/api/disconnect', disconnectRoute);



// start server
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

terminalHttpServer.listen(3002, () => {
  console.log('Terminal WS running on ws://localhost:3002');
});

