import { useState } from "react";
import "../styles/likes.css"


function Like() {

    const [like, setlike] = useState(0);
     const [deslike, setDeslike] = useState(0);

  return (
    <div className="like-container">
        <div className="like-contente">
        <button onClick={() => setlike(like + 1)}> 👍</button>
        <p>{like}</p>
    </div>

        <div className="deslike-contente">
        <button onClick={() => setDeslike(deslike + 1)}> 👎</button>
        <p>{deslike}</p>
    </div>
    </div>
  );
}

export default Like;
