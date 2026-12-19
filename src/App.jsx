import React from "react";
import { useState } from "react";
import { users as data } from "./data/users";
import Table from "./components/Table";
import UserModal from "./components/UserModal";
import Button from "./components/Button";

function App() {
  let [users, setUsers] = useState(data);
  let [showModal, SetShowModal] = useState(false);
  function onDelete(id) {
    let Newusers = users.filter((user) => user.id !== id);
    setUsers(Newusers);
  }
  function addUser() {
    SetShowModal(true);
  }
  function hideModal() {
    SetShowModal(false);
  }
  function AddUser(newUser) {
    setUsers([...users, newUser]);
  }
  return (
    <div className="app">
      <h1 className="app__title">users table</h1>
      <Button addUser={addUser} />
      <Table users={users} onDelete={onDelete} />

      {showModal && <UserModal hideModal={hideModal} AddUser={AddUser} />}
    </div>
  );
}

export default App;
