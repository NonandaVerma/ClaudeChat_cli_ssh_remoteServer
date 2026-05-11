// Direct login claude -----------------------------------
const { Client } = require('ssh2');

let activeSession = null;
const ROOT_USERNAME = 'username';
const ROOT_PASSWORD = 'password@123';

const createSession = (
  host,
  port,
  workspaceUser
) => {

  return new Promise((resolve, reject) => {

    const conn = new Client();

    conn.on('ready', () => {

      console.log(`SSH connected to ${host}`);

      conn.shell((err, stream) => {

        if (err) {
          return reject(err);
        }

        // sanitize username
        const safeUser =
          workspaceUser.replace(/[^a-zA-Z0-9._-]/g, '');

        // workspace path
        const workspaceDir =
          `/shared/${safeUser}`;

        // setup workspace
        stream.write(`
        mkdir -p ${workspaceDir} >/dev/null 2>&1
        cd ${workspaceDir}
        export PS1="${workspaceDir}# "
        `);

        activeSession = {
          conn,
          shell: stream,
          workspaceUser: safeUser,
          workspaceDir
        };

        console.log(
          `Workspace started for ${safeUser}`
        );

        resolve(activeSession);
      });
    });

    conn.on('error', (err) => {
      console.error('SSH error:', err.message);
      reject(err);
    });

    conn.on('close', () => {
      console.log('SSH connection closed');
      activeSession = null;
    });

    // ALWAYS LOGIN AS ROOT
    conn.connect({
      host,
      port: Number(port),
      username: ROOT_USERNAME,
      password: ROOT_PASSWORD
    });

  });
};

const getSession = () => {
  return activeSession;
};

const closeSession = () => {
  if (activeSession) {
    activeSession.conn.end();
    activeSession = null;
  }
};

module.exports = { createSession, getSession, closeSession };