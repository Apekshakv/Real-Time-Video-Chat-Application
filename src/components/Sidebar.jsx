import React, { useContext, useState } from 'react';
import { SocketContext } from '../Context';

const Sidebar = () => {
  const { me, callAccepted, name, setName, callEnded, leaveCall, callUser } =
    useContext(SocketContext);

  const [idToCall, setIdToCall] = useState('');
  const [copied, setCopied] = useState(false);

  const copyId = () => {
    navigator.clipboard.writeText(me);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="sidebar">
      <h2>Video Chat</h2>

      <div className="field-group">
        <label>Your name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />
      </div>

      <div className="field-group">
        <label>Your ID</label>
        <div className="id-row">
          <input type="text" readOnly value={me} />
          <button type="button" onClick={copyId}>
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>

      <div className="field-group">
        <label>ID to call</label>
        <input
          type="text"
          value={idToCall}
          onChange={(e) => setIdToCall(e.target.value)}
          placeholder="Paste a friend's ID here"
        />
      </div>

      <div className="call-buttons">
        {callAccepted && !callEnded ? (
          <button type="button" className="btn-danger" onClick={leaveCall}>
            End Call
          </button>
        ) : (
          <button type="button" className="btn-primary" onClick={() => callUser(idToCall)}>
            Call
          </button>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
