import React from "react";

function Button({ addUser }) {
  return (
    <div className="btn-parent">
      <button
        onClick={() => addUser()}
        type="button"
        className="btn btn--open-modal"
      >
        + add user
      </button>
    </div>
  );
}

export default Button;
