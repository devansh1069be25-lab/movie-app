import { useState } from "react";

const App = () => {
  const credential = {
    username: "xyz",
    password: "123", // Stored as string to match input state
  };

  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page reload on form submit

    if (user === credential.username && pass === credential.password) {
      alert("Success");
    } else {
      alert("Wrong");
    }
  };

  return (
    <>
      <h1>Login Form</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />
        <br />
        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default App;