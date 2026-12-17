import { useState, useRef } from "react";
// import { supabase } from "../supabaseClient";
import Account from "./Account";
import About from "./About";
import PropTypes from "prop-types";
import Dialog from "./Dialog";

export default function Footer({ session, onMotivationChange }) {
  const [dialogContent, setDialogContent] = useState(null);
  const dialogRef = useRef(null);

  Footer.propTypes = {
    session: PropTypes.object.isRequired,
    onMotivationChange: PropTypes.func.isRequired,
  };

  function toggleDialog() {
    if (!dialogRef.current) {
      return;
    }
    dialogRef.current.hasAttribute("open")
      ? dialogRef.current.close()
      : dialogRef.current.showModal();
  }

  return (
    <footer className="footer">
      <div className="footer-container">
        <button
          className="button"
          onClick={() => {
            setDialogContent(
              <Account
                key={session.user.id}
                session={session}
                onMotivationChange={onMotivationChange}
              />,
            );
            toggleDialog();
          }}
        >
          Customize
        </button>
        <button
          className="button"
          onClick={() => {
            setDialogContent(<About />);
            toggleDialog();
          }}
        >
          About <span className="app-title">Pebli</span>
        </button>
        <Dialog toggleDialog={toggleDialog} ref={dialogRef}>
          {dialogContent}
        </Dialog>
      </div>
    </footer>
  );
}
