import React from "react";
import { UserProvider } from "../components/UserContext";
import UserProfile from "../components/UserProfile";
import Notifications from "../components/Notifications";
import NotificationCounter from "../components/NotificationCounter";

export default function Exercice4() {
  return (
    <UserProvider>
      <h1> Exercice 4 : Application complète</h1>
      <UserProfile />
      <Notifications />
      <NotificationCounter />
    </UserProvider>
  );
}
