import React, { useState } from "react";
import styles from "./LoginCard.module.css";
import CreateAccountCard from "./CreateAccountCard";

const LoginCard = () => {
  const [showCreateAccount, setShowCreateAccount] = useState(false);

  const openCreateAccount = () => setShowCreateAccount(true);
  const closeCreateAccount = () => setShowCreateAccount(false);

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginCard}>
        <h2 className={styles.heading}>Login</h2>
        <form className={styles.form}>
          <input
            type="text"
            placeholder="Username or Email"
            className={styles.input}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className={styles.input}
            required
          />
          <button type="submit" className={styles.button}>
            Login
          </button>
        </form>
        <p className={styles.signupText}>
          Don't have an account?{" "}
          <span onClick={openCreateAccount} className={styles.signupLink}>
            Create one
          </span>
        </p>
      </div>

      {/* Show CreateAccountCard if true */}
      {showCreateAccount && <CreateAccountCard onClose={closeCreateAccount} />}
    </div>
  );
};

export default LoginCard;
