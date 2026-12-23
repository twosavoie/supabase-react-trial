import { useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { getProfile } from "./profileService";
import { ProfileContext } from "./ProfileContext";

export default function ProfileProvider({ session, children }) {
  const [motivation, setMotivation] = useState("");
  const userId = session?.user?.id;

  useEffect(() => {
    if (!userId) {
      // ? Remove setMotivation to drop the clearing of the motivation so a new user doesn't see a flash of a previous user's motivation
      setMotivation("");
      return;
    }

    let ignore = false;

    getProfile(userId, "motivation").then(({ data, error }) => {
      if (ignore) return;
      if (error) {
        console.warn("Error loading motivation:", error);
        return;
      }
      setMotivation(data?.motivation ?? "");
    });

    return () => {
      ignore = true;
    };
  }, [userId]);

  const value = useMemo(() => ({ motivation, setMotivation }), [motivation]);

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

ProfileProvider.propTypes = {
  session: PropTypes.object,
  children: PropTypes.node,
};
