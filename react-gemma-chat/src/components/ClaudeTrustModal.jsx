const ClaudeTrustModal = ({ isOpen, username, workspacePath, onTrust, onReject }) => {

  if (!isOpen) return null;

  return (

    <div className="fixed inset-0 z-1000 flex items-center justify-center bg-black/80 backdrop-blur-md px-4">

      <div className="w-full max-w-2xl  rounded-3xl overflow-hidden  border border-(--color-ui-border)  bg-(--color-ui-window-bg) shadow-[0_25px_100px_rgba(0,0,0,0.7)]">

        {/* TOP LINE */}
        <div className="h-1.5 bg-linear-to-r from-brand-orange via-orange-400 to-brand-orange" />

        {/* BODY */}
        <div className="p-8">

          {/* HEADER */}
          <div className="mb-7">

            <div className="
              w-16 h-16 rounded-2xl
              bg-brand-orange/10
              border border-brand-orange/20
              flex items-center justify-center
              mb-5
            ">
              <span className="text-3xl">🤖</span>
            </div>

            <h2 className="text-3xl font-black text-white tracking-tight mb-3">
              Allow Claude Workspace Access
            </h2>

            <p className="text-sm leading-relaxed text-brand-medium max-w-xl">
              Claude Code is requesting permission to access and operate
              inside the connected remote workspace.
            </p>

          </div>



          {/* STATUS */}
          <div className="
            rounded-2xl
            border border-(--color-ui-border)
            bg-black/20
            p-5
            mb-6
          ">

            <div className="flex items-center gap-3 mb-5">

              <div className="relative flex items-center justify-center">

                <div className="w-3 h-3 rounded-full bg-yellow-400 animate-pulse" />

                <div className="absolute w-5 h-5 rounded-full border border-yellow-400/30 animate-ping" />

              </div>

              <div>

                <p className="text-sm font-black uppercase tracking-[0.2em] text-yellow-300">
                  Claude Waiting For Approval
                </p>

                <p className="text-xs text-brand-medium mt-1">
                  Chat remains locked until workspace permission is granted.
                </p>

              </div>

            </div>


            <div className="space-y-4">

              <div className="flex items-center justify-between">

                <span className="text-xs uppercase tracking-[0.2em] text-brand-medium font-bold">
                  Workspace User
                </span>

                <span className="font-semibold text-brand-orange">
                  {username}
                </span>

              </div>


              <div className="flex items-center justify-between">

                <span className="text-xs uppercase tracking-[0.2em] text-brand-medium font-bold">
                  Workspace Path
                </span>

                <span className="font-mono text-sm text-green-400">
                  {workspacePath}
                </span>

              </div>

            </div>

          </div>



          {/* PERMISSIONS */}
          <div className="
            rounded-2xl
            border border-brand-orange/20
            bg-brand-orange/5
            p-5
            mb-8
          ">

            <div className="flex items-start gap-4">

              <div className="
                w-10 h-10 rounded-xl
                bg-brand-orange/10
                border border-brand-orange/20
                flex items-center justify-center
                shrink-0
              ">
                <span className="text-brand-orange text-lg">
                  ⚡
                </span>
              </div>


              <div>

                <h3 className="text-sm font-black uppercase tracking-wider text-brand-light mb-2">
                  Claude Workspace Permissions
                </h3>

                <ul className="space-y-2 text-sm text-brand-medium leading-relaxed">

                  <li>
                    • Read and analyze project files
                  </li>

                  <li>
                    • Generate and edit source code
                  </li>

                  <li>
                    • Execute development-related commands
                  </li>

                  <li>
                    • Operate only inside the assigned workspace
                  </li>

                </ul>

              </div>

            </div>

          </div>



          {/* ACTIONS */}
          <div className="flex items-center justify-end gap-4">

            <button
              onClick={onReject}
              className="
                px-5 py-3 rounded-xl
                border border-white/10
                bg-white/5
                hover:bg-white/10
                text-brand-light
                font-semibold
                transition-all duration-200
              "
            >
              Deny Access
            </button>


            <button
              onClick={onTrust}
              className="
                px-6 py-3 rounded-xl
                bg-brand-orange
                hover:brightness-110
                text-brand-dark
                font-black
                shadow-[0_8px_30px_rgba(255,155,81,0.35)]
                transition-all duration-200
                hover:scale-[1.02]
                active:scale-[0.98]
              "
            >
              Allow Claude Access
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ClaudeTrustModal;