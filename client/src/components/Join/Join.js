import React, { useState } from 'react';
import { Link } from "react-router-dom";

import './Join.css';

export default function SignIn({ history }) {
  const [name, setName] = useState('');
  const [room, setRoom] = useState('');

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      if (name && room) {
        history.push(`/chat?name=${name}&room=${room}`);
      }
    }
  };

  return (
    <div className="joinOuterContainer">
      <div className="joinInnerContainer">
        <h1 className="heading">Join</h1>
        <div>
          <input placeholder="Name" className="joinInput" type="text" onChange={(event) => setName(event.target.value)} onKeyPress={handleKeyPress} />
        </div>
        <div>
          <input placeholder="Room" className="joinInput mt-20" type="text" onChange={(event) => setRoom(event.target.value)} onKeyPress={handleKeyPress} />
        </div>
        <Link onClick={e => (!name || !room) ? e.preventDefault() : null} to={`/chat?name=${name}&room=${room}`}>
          <button className={'button mt-20'} type="submit">Sign In</button>
        </Link>
      </div>
    </div>
  );
}
