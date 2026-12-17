import React from "react";
import { users } from "../data/users";

function Tablemap({ user, onDelete }) {
  return (
    <tr className="table-row">
      <td className="table-cell table-cell--id">#{user.id}</td>
      <td className="table-cell table-cell--name">{user.name}</td>
      <td className="table-cell table-cell--lastname">{user.lastname}</td>
      <td className="table-cell table-cell--age">{user.age}</td>
      <td className="table-cell table-cell--job">{user.job}</td>
      <td className="table-cell table-cell--actions">
        <button
          onClick={() => {
            onDelete(user.id);
          }}
          className="btn btn--delete"
        >
          delete
        </button>
        <button className="btn btn--update">update</button>
      </td>
    </tr>
  );
}

export default Tablemap;
