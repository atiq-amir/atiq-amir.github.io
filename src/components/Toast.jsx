import { useEffect, useState } from "react";
import { FaExclamationCircle } from "react-icons/fa";
import { NOT_HOSTED } from "../openProject";
import "./css/Toast.css";

// A short popup that animates in and fades away by itself.
function Toast() {
  const [message, setMessage] = useState(null);

  useEffect(() => {
    let timer = 0;
    let count = 0;
    const show = (event) => {
      window.clearTimeout(timer);
      count += 1;
      setMessage({ id: count, title: event.detail });
      timer = window.setTimeout(() => setMessage(null), 2600);
    };
    window.addEventListener(NOT_HOSTED, show);
    return () => {
      window.removeEventListener(NOT_HOSTED, show);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="toast-area" role="status">
      {message && (
        <p className="toast" key={message.id}>
          <FaExclamationCircle aria-hidden="true" />
          <span>
            <strong>{message.title}</strong>
            This website is not hosted
          </span>
        </p>
      )}
    </div>
  );
}

export default Toast;
