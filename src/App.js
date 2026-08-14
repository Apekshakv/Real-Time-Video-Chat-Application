import React from 'react';
import VideoPlayer from './components/VideoPlayer';
import Sidebar from './components/Sidebar';
import Notifications from './components/Notifications';

const App = () => {
  return (
    <div className="app">
      <VideoPlayer />
      <Sidebar />
      <Notifications />
    </div>
  );
};

export default App;
