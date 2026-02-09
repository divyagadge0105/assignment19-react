import React from "react";
import RegistrationForm from "./RegistrationForm";
import LoginRoleForm from "./LoginRoleForm";
import FeedbackForm from "./FeedbackForm";
import ShowHidePassword from "./ShowHidePassword";
import MultiStepForm from "./MultiStepForm";

function App() {
  return (
    <div>
      <h1>Assignment 19 - React Forms</h1>

      <RegistrationForm />
      <hr />

      <LoginRoleForm />
      <hr />

      <FeedbackForm />
      <hr />

      <ShowHidePassword />
      <hr />

      <MultiStepForm />
    </div>
  );
}

export default App;
