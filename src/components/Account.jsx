import { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import { getProfile, saveProfile } from "../profileService";
import { useProfile } from "../ProfileContext";
// import Avatar from "./Avatar";
import PropTypes from "prop-types";
import Theme from "./Theme.jsx";

export default function Account({ session }) {
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState(null);
  const [motivation, setMotivation] = useState(null);
  // const [avatar_url, setAvatarUrl] = useState(null);
  const { setMotivation: setSharedMotivation } = useProfile();

  const userId = session.user.id;

  useEffect(() => {
    let ignore = false;

    async function loadProfile() {
      setLoading(true);

      const { data, error } = await getProfile(
        userId,
        "username, motivation, avatar_url",
      );

      if (!ignore) {
        if (error) {
          console.warn(error);
        } else if (data) {
          setUsername(data.username);
          setMotivation(data.motivation);
          // setAvatarUrl(data.avatar_url);
        }
        setLoading(false);
      }
    }

    loadProfile();

    return () => {
      ignore = true;
    };
  }, [userId]);

  async function updateProfile(event, avatarUrl) {
    event.preventDefault();
    setLoading(true);

    const { error } = await saveProfile(userId, {
      username,
      motivation,
      avatar_url: avatarUrl,
    });

    if (error) {
      alert(error.message);
    } else {
      // Only update the shared value once Supabase confirms the save
      setSharedMotivation(motivation ?? "");
      // setAvatarUrl(avatarUrl);
    }
    setLoading(false);
  }

  return (
    <div className="account-form-widget">
      <h2>Account</h2>
      <p>Completing this form is totally optional. You do you! 🙂</p>
      <form onSubmit={updateProfile} className="form-widget form-layout">
        <div className="account-form-widget-elements">
          <label htmlFor="email">Email</label>
          <input id="email" type="text" value={session.user.email} disabled />
        </div>
        <div className="account-form-widget-elements">
          <label htmlFor="username">Your Name</label>
          <input
            id="username"
            type="text"
            required
            value={username || ""}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="account-form-widget-elements">
          <label htmlFor="motivation">My motivational message</label>
          <input
            id="motivation"
            type="text"
            value={motivation || ""}
            maxLength="100"
            onChange={(e) => setMotivation(e.target.value)}
          />
        </div>
        <Theme />
        {/* <Avatar
          url={avatar_url}
          size={150}
          onUpload={(event, url) => {
            updateProfile(event, url);
          }}
        /> */}

        <div className="account-form-widget-elements account-form-buttons">
          <button
            className="button block primary"
            type="submit"
            disabled={loading}
          >
            {loading ? "Loading ..." : "Update Your Account"}
          </button>
          <button
            className="button block"
            type="button"
            onClick={() => supabase.auth.signOut()}
          >
            Sign Out
          </button>
        </div>
      </form>
    </div>
  );
}

Account.propTypes = {
  session: PropTypes.object.isRequired,
};
