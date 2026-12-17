import React from "react";
import Tablemap from "./Tablemap";

function Table({ users, onEdit, onDelete }) {
  return (
    <table className="users-table">
      <thead className="users-table__head">
        <tr className="table-row table-row--head">
          <th className="table-header">id</th>
          <th className="table-header">name</th>
          <th className="table-header">lastname</th>
          <th className="table-header">age</th>
          <th className="table-header">job</th>
          <th className="table-header">actions</th>
        </tr>
      </thead>
      <tbody className="users-table__body">
        {users &&
          users.map((user) => (
            <Tablemap key={user.id} user={user} onDelete={onDelete} />
          ))}
      </tbody>
    </table>
  );
}

export default Table;
