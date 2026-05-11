const SSHTrustModal = ({
  isOpen,
  host,
  port,
  username,
  onConnect,
  onCancel
}) => {

  if (!isOpen) return null;

  return (

    <div className="fixed inset-0 z-1000 flex items-center justify-center bg-black/80 backdrop-blur-md px-4">

      <div className="
        w-full max-w-2xl
        rounded-3xl
        overflow-hidden
        border border-(--color-ui-border)
        bg-(--color-ui-window-bg)
        shadow-[0_25px_100px_rgba(0,0,0,0.7)]
      ">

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
              <span className="text-3xl">🔐</span>
            </div>

            <h2 className="text-3xl font-black text-white tracking-tight mb-3">
              Trust SSH Connection
            </h2>

            <p className="text-sm leading-relaxed text-brand-medium max-w-xl">
              You are about to establish a secure SSH connection with a remote
              isolated development environment.
            </p>

          </div>



          {/* CONNECTION INFO */}
          <div className="
            rounded-2xl
            border border-(--color-ui-border)
            bg-black/20
            p-5
            mb-6
          ">

            <div className="space-y-4">

              <div className="flex items-center justify-between">

                <span className="text-xs uppercase tracking-[0.2em] text-brand-medium font-bold">
                  Remote Host
                </span>

                <span className="font-semibold text-brand-orange">
                  {host}
                </span>

              </div>


              <div className="flex items-center justify-between">

                <span className="text-xs uppercase tracking-[0.2em] text-brand-medium font-bold">
                  SSH Port
                </span>

                <span className="font-semibold text-white">
                  {port}
                </span>

              </div>


              <div className="flex items-center justify-between">

                <span className="text-xs uppercase tracking-[0.2em] text-brand-medium font-bold">
                  Workspace User
                </span>

                <span className="font-semibold text-green-400">
                  {username}
                </span>

              </div>

            </div>

          </div>



          {/* WARNING */}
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
                  ⚠️
                </span>
              </div>


              <div>

                <h3 className="text-sm font-black uppercase tracking-wider text-brand-light mb-2">
                  SSH Session Access
                </h3>

                <ul className="space-y-2 text-sm text-brand-medium leading-relaxed">

                  <li>
                    • A secure SSH tunnel will be created
                  </li>

                  <li>
                    • An isolated workspace container will be assigned
                  </li>

                  <li>
                    • Terminal processes may execute remotely
                  </li>

                  <li>
                    • Connection can be terminated anytime
                  </li>

                </ul>

              </div>

            </div>

          </div>



          {/* ACTIONS */}
          <div className="flex items-center justify-end gap-4">

            <button
              onClick={onCancel}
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
              Cancel
            </button>


            <button
              onClick={onConnect}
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
              Trust & Connect
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};

export default SSHTrustModal;