import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import { MotivationContext } from "./MotivationContext";
import { getProfile } from "./profileService";

export default function MotivationProvider({ userId, children }) {
  const [motivation, setMotivation] = useState(null);
  const profileRequest = useRef(null);

  useEffect(() => {
    let ignore = false;
    const request = { updated: false };
    profileRequest.current = request;

    getProfile(userId, "motivation").then(({ data, error }) => {
      if (ignore) return;
      if (error) {
        console.error("Error fetching profile:", error);
      } else if (!request.updated) {
        setMotivation(data?.motivation);
      }
    });

    return () => {
      ignore = true;
      if (profileRequest.current === request) profileRequest.current = null;
    };
  }, [userId]);

  const updateMotivation = useCallback((value) => {
    if (!profileRequest.current) return;
    profileRequest.current.updated = true;
    setMotivation(value);
  }, []);

  const value = useMemo(
    () => ({ motivation, updateMotivation }),
    [motivation, updateMotivation],
  );

  return (
    <MotivationContext.Provider value={value}>
      {children}
    </MotivationContext.Provider>
  );
}

MotivationProvider.propTypes = {
  userId: PropTypes.string.isRequired,
  children: PropTypes.node,
};
