import { useEffect, useRef, useState } from 'react';
import { Terminal } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';

const TerminalComponent = () => {

  const terminalRef = useRef(null);
  const termRef = useRef(null);
  const wsRef = useRef(null);
  const fitAddonRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);
  const [connectionStatus, setConnectionStatus] = useState('connecting');

  useEffect(() => {
    // prevent duplicate terminal
    if (termRef.current) {
      return;
    }

    // TERMINAL
    const term = new Terminal({
      cursorBlink: true,
      theme: {
        background: '#0b0f14'
      }
    });

    termRef.current = term;

    // FIT
    const fitAddon = new FitAddon();
    fitAddonRef.current = fitAddon;
    term.loadAddon(fitAddon);

    // OPEN
    term.open(terminalRef.current);

    setTimeout(() => {
      fitAddon.fit();
    }, 0);

    // RESIZE
    const handleResize = () => {
      fitAddon.fit();
    };

    window.addEventListener('resize', handleResize);

    // CONNECT FUNCTION
    const connectWebSocket = () => {
      setConnectionStatus('connecting' );

      const ws = new WebSocket('ws://localhost:3002/terminal');
      wsRef.current = ws;

      ws.onopen = () => {
        console.log('Terminal websocket connected');
        setConnectionStatus('connected');

        ws.send(JSON.stringify({
          type: 'connect'
        }));
      };

      ws.onmessage = (event) => {
        const msg =JSON.parse(event.data);

        if (msg.type === 'output') {
          term.write(msg.data);
        }

        if (msg.type === 'error') {
          term.write( `\r\n${msg.data}\r\n`);
        }

        if (msg.type === 'logout') {
          term.write( '\r\nSession ended.\r\n');
          setConnectionStatus( 'ended');
        }
      };

      ws.onerror = (err) => {
        console.error( 'Terminal websocket error:', err);
      };

      ws.onclose = () => {
        console.log( 'Terminal websocket disconnected');
        setConnectionStatus('disconnected');

        // AUTO RECONNECT
        reconnectTimeoutRef.current =
          setTimeout(() => {
            console.log('Reconnecting terminal...');
            connectWebSocket();
          }, 2000);
      };
    };

    // INITIAL CONNECT
    connectWebSocket();

    // TERMINAL INPUT
    term.onData((data) => {

      const ws = wsRef.current;

      if ( ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({
          type: 'input',
          data
        }));
      }
    });

    // CLEANUP
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(reconnectTimeoutRef.current);

      if (wsRef.current) {
        wsRef.current.onclose = null;
        wsRef.current.close();
      }

      if (termRef.current) {
        termRef.current.dispose();
        termRef.current = null;
      }
    };

  }, []);

  return (

    <div className="relative w-full h-full">

      {/* CONNECTION STATUS */}
      {connectionStatus !== 'connected' && (

        <div className="
          absolute top-4 right-4 z-50
          px-3 py-2 rounded-lg
          text-xs font-bold
          bg-black/80 text-orange-400
          border border-orange-500/20
          backdrop-blur-md
        ">
          {connectionStatus === 'connecting' && 'Connecting...'}
          {connectionStatus ===  'disconnected' && 'Reconnecting terminal...'}
          {connectionStatus === 'ended' && 'Session ended'}

        </div>
      )}

      <div  ref={terminalRef}  className="w-full h-full" style={{ background: '#0b0f14'}}/>
    </div>
  );
};

export default TerminalComponent;