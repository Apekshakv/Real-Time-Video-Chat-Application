import React, { useContext } from 'react';
import { SocketContext } from '../Context';

const Notifications = () => {
  const { call, callAccepted, answerCall } = useContext(SocketContext);

  if (!(call.isReceivingCall && !callAccepted)) return null;

  return (
    <div className="notification">
      <p>{call.name || 'Someone'} is calling...</p>
      <button type="button" className="btn-primary" onClick={answerCall}>
        Answer
      </button>
    </div>
  );
};

export default Notifications;
