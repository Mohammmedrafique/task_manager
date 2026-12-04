import React from "react";
import { Route, Routes } from "react-router-dom";
import { Login } from "./Login";
import { Homepage } from "./Homepage";
import { PrivateRoute } from "../Components/PrivateRoute";
import { Register } from "./Register";
import { AddNote } from "../Components/AddNote";
import EditNote from "./EditNote";
import { NoteList } from "../Components/NoteList";

export const MainRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/addnote"
        element={
          <PrivateRoute>
            <AddNote />
          </PrivateRoute>
        }
      />
      <Route
        path="/update/:id"
        element={
          <PrivateRoute>
            <EditNote />
          </PrivateRoute>
        }
      />
      <Route
        path="/notes"
        element={
          <PrivateRoute>
            <NoteList />
          </PrivateRoute>
        }
      />
    </Routes>
  );
};
