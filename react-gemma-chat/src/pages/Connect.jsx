import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PiTerminalWindow, PiShieldCheck, PiCpu, PiArrowRight, PiCircleFill} from 'react-icons/pi';
import SSHTrustModal from '../components/SSHTrustModal';
import ClaudeTrustModal from '../components/ClaudeTrustModal';

const Connect = () => {

  const navigate = useNavigate();

  // FORM STATE
  const [hostname, setHostname] = useState('');
  const [port] = useState('12');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // UI STATE
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showTrustModal, setShowTrustModal] = useState(false);
  const [showClaudeModal, setShowClaudeModal] = useState(false);

  // SSH CONNECTION -------------------
  const handleConnect = async () => {

    try {
      setError('');
      setLoading(true);

      const response = await axios.post(
        'http://localhost:3001/api/connect',
        {
          host: hostname,
          port,
          workspaceUser: username,
          password
        }
      );

      console.log( 'SSH connection success:', response.data);

      // STORE SESSION
      localStorage.setItem('connected','true');
      localStorage.setItem( 'host', hostname );
      localStorage.setItem( 'port', port );
      localStorage.setItem( 'username', username );

      // CLOSE SSH MODAL
      setShowTrustModal(false);
      // OPEN CLAUDE MODAL
      setShowClaudeModal(true);

    }
    catch (err) {
      console.log('SSH connection error:', err);
      setError(err.response?.data?.message ||  'Connection failed');
    }
    finally {
      setLoading(false);
    }
  };

  // CLAUDE PERMISSION FLOW ------------------------
  const handleClaudePermission = async () => {
    try {
      // start claude
      const startClaudeResponse =
        await axios.post(
          'http://localhost:3001/api/start-claude'
        );

      console.log('Claude launch response:', startClaudeResponse.data);

      // waiting for claude trust screen
      await new Promise((resolve) =>
        setTimeout(resolve, 3000)
      );

      // accpet yes
      console.log('Injecting Claude trust approval...');

      const trustResponse =
        await axios.post(
          'http://localhost:3001/api/accept-claude-trust'
        );

      console.log('Claude trust response:', trustResponse.data);
      setShowClaudeModal(false);

      window.open('/terminal','_blank'); // opening terminal for debugging issues - later to be removed

      navigate('/chat');

    }
    catch (err) {
      console.log('Claude permission flow error:', err );
      setError(err.response?.data?.error || 'Failed to launch Claude');
    }
  };


  // cancel claude -- choose no
  const handleCancel = async () => {
    try {
      await axios.post(
        'http://localhost:3001/api/disconnect'
      );
    }
    catch (err) {
      console.log(err);
    }

    localStorage.removeItem('connected');
    localStorage.removeItem('host');
    localStorage.removeItem('port');
    localStorage.removeItem('username');

    setShowTrustModal(false);
    setShowClaudeModal(false);

    window.location.href = '/connect';
  };

  return (

    <>
      <div className="
        min-h-screen flex
        bg-(--color-ui-window-bg)
        text-white overflow-hidden
        relative font-sans
      ">

        {/* BACKGROUND GLOWS */}
        <div className="
          absolute top-[-10%] left-[-10%]
          w-[50%] h-[50%]
          rounded-full
          bg-brand-orange/10
          blur-[120px]
          pointer-events-none
        " />

        <div className="
          absolute bottom-[-10%] right-[-10%]
          w-[40%] h-[40%]
          rounded-full
          bg-blue-500/10
          blur-[120px]
          pointer-events-none
        " />



        {/* LEFT SECTION */}
        <div className="
          hidden lg:flex flex-col justify-center
          w-7/12 px-24 z-10
        ">

          <div className="
            flex items-center gap-2
            px-4 py-1.5 rounded-full
            bg-white/5 border border-white/10
            w-fit mb-8 backdrop-blur-md
          ">

            <PiCircleFill className="
              text-brand-orange animate-pulse
              text-[10px]
            " />

            <span className="
              text-[10px]
              font-bold uppercase
              tracking-[0.2em]
              opacity-80
            ">
              Remote Terminal Access
            </span>

          </div>



          <h1 className="
            text-7xl font-black
            mb-6 leading-[1.1]
            tracking-tighter
          ">

            Browser Based <br />

            <span className="
              text-transparent
              bg-clip-text
              bg-linear-to-r
              from-brand-orange
              via-orange-400
              to-yellow-500
            ">
              Linux Workspace.
            </span>

          </h1>



          <p className="
            text-brand-medium mb-12
            text-lg max-w-lg
            leading-relaxed
            font-light opacity-70
          ">

            Secure access to remote company
            terminal environments directly
            from your browser.

          </p>



          <div className="
            grid grid-cols-1
            gap-4 max-w-md
          ">

            <div className="
              group flex items-center gap-5
              p-5 rounded-3xl
              bg-white/3
              border border-white/5
              hover:border-white/20
              hover:bg-white/6
              transition-all duration-300
            ">

              <div className="
                p-3 rounded-2xl
                bg-brand-orange/10
                text-brand-orange
                group-hover:scale-110
                transition-transform
              ">

                <PiShieldCheck size={24} />

              </div>

              <div>

                <h3 className="
                  font-bold text-sm
                  tracking-tight
                ">
                  Secure SSH Access
                </h3>

                <p className="
                  text-xs opacity-40
                ">
                  Browser-based remote
                  terminal infrastructure.
                </p>

              </div>

            </div>



            <div className="
              group flex items-center gap-5
              p-5 rounded-3xl
              bg-white/3
              border border-white/5
              hover:border-white/20
              hover:bg-white/6
              transition-all duration-300
            ">

              <div className="
                p-3 rounded-2xl
                bg-brand-orange/10
                text-brand-orange
                group-hover:scale-110
                transition-transform
              ">

                <PiCpu size={24} />

              </div>

              <div>

                <h3 className="
                  font-bold text-sm
                  tracking-tight
                ">
                  Company Hosted Nodes
                </h3>

                <p className="
                  text-xs opacity-40
                ">
                  Remote environments
                  managed externally.
                </p>

              </div>

            </div>

          </div>

        </div>



        {/* RIGHT SECTION */}
        <div className="
          flex items-center justify-center
          w-full lg:w-5/12
          px-6 z-10
        ">

          <div className="
            w-full max-w-md
            bg-[#0d1117]/60
            backdrop-blur-3xl
            border border-white/10
            rounded-[3rem]
            p-12 shadow-2xl
            relative overflow-hidden
          ">

            {/* Glow */}
            <div className="
              absolute top-0 right-0
              w-32 h-32
              bg-brand-orange/10
              blur-3xl -z-10
            " />



            <div className="mb-10">

              <h2 className="
                text-2xl font-bold mb-2
              ">
                Connect To Server
              </h2>

              <p className="
                text-sm text-brand-medium
                opacity-60
              ">
                Launch your remote
                terminal workspace.
              </p>

            </div>



            <div className="space-y-5">

              {/* HOST + PORT */}
              <div className="
                grid grid-cols-3 gap-3
              ">

                <div className="
                  col-span-2 space-y-1.5
                ">

                  <label className="
                    text-[10px]
                    uppercase tracking-widest
                    font-bold opacity-30 ml-1
                  ">
                    Host
                  </label>

                  <input
                    type="text"
                    value={hostname}
                    onChange={(e) =>
                      setHostname(e.target.value)
                    }
                    placeholder="192.168.x.x"
                    className="
                      w-full p-4 rounded-2xl
                      bg-white/5
                      border border-white/10
                      focus:border-brand-orange/40
                      focus:bg-white/8
                      outline-none transition-all
                      text-sm
                    "
                  />

                </div>



                <div className="
                  space-y-1.5 text-center
                ">

                  <label className="
                    text-[10px]
                    uppercase tracking-widest
                    font-bold opacity-30
                  ">
                    Port
                  </label>

                  <input
                    value={port}
                    disabled
                    className="
                      w-full p-4 rounded-2xl
                      bg-white/3
                      border border-white/5
                      opacity-40 text-sm
                      text-center
                      cursor-not-allowed
                    "
                  />

                </div>

              </div>



              {/* USERNAME */}
              <div className="space-y-1.5">

                <label className="
                  text-[10px]
                  uppercase tracking-widest
                  font-bold opacity-30 ml-1
                ">
                  Username
                </label>

                <div className="
                  relative group
                ">

                  <input
                    type="text"
                    value={username}
                    onChange={(e) =>
                      setUsername(e.target.value)
                    }
                    placeholder="Enter username"
                    className="
                      w-full p-4 rounded-2xl
                      bg-white/5
                      border border-white/10
                      focus:border-brand-orange/40
                      focus:bg-white/8
                      outline-none transition-all
                      placeholder:opacity-20
                      text-sm
                    "
                  />

                  <PiTerminalWindow className="
                    absolute right-4 top-1/2
                    -translate-y-1/2
                    opacity-20
                    group-focus-within:text-brand-orange
                    group-focus-within:opacity-100
                    transition-all
                  " />

                </div>

              </div>



              {/* PASSWORD */}
              <div className="space-y-1.5">

                <label className="
                  text-[10px]
                  uppercase tracking-widest
                  font-bold opacity-30 ml-1
                ">
                  Password
                </label>

                <input
                  type="password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder="Enter password"
                  className="
                    w-full p-4 rounded-2xl
                    bg-white/5
                    border border-white/10
                    focus:border-brand-orange/40
                    focus:bg-white/8
                    outline-none transition-all
                    placeholder:opacity-20
                    text-sm
                  "
                />

              </div>



              {/* ERROR */}
              {error && (

                <div className="
                  p-4 rounded-2xl
                  bg-red-500/10
                  border border-red-500/20
                  text-red-400 text-xs
                  text-center
                ">

                  {error}

                </div>

              )}



              {/* BUTTON */}
              <button

                onClick={() => {

                  if (
                    !hostname ||
                    !username ||
                    !password
                  ) {

                    setError(
                      'All fields are required'
                    );

                    return;
                  }

                  setShowTrustModal(true);
                }}

                disabled={loading}

                className="
                  w-full mt-4 py-4 rounded-2xl
                  bg-brand-orange
                  hover:bg-orange-400
                  active:scale-[0.98]
                  transition-all
                  font-bold text-black
                  flex items-center
                  justify-center gap-3
                  group shadow-xl
                  shadow-brand-orange/10
                "
              >

                {loading
                  ? 'Connecting...'
                  : 'Connect'}

                <PiArrowRight className="
                  text-lg
                  group-hover:translate-x-1
                  transition-transform
                " />

              </button>

            </div>

          </div>

        </div>



        {/* SSH TRUST MODAL */}
        <SSHTrustModal

          isOpen={showTrustModal}

          username={username}

          host={hostname}

          port={port}

          onConnect={handleConnect}

          onCancel={handleCancel}
        />



        {/* CLAUDE TRUST MODAL */}
        <ClaudeTrustModal

          isOpen={showClaudeModal}

          username={username}

          workspacePath={`/shared/${username}`}

          onTrust={
            handleClaudePermission
          }

          onReject={
            handleCancel
          }
        />

      </div>
    </>
  );
};

export default Connect;