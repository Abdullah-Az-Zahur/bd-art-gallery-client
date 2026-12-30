import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { apiFetch, readApiResponse } from "../lib/api";

export const AuthContext = createContext(null);

const TOKEN_KEY = "bd-art-gallery-token";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loader, setLoader] = useState(true);

  const saveSession = useCallback(({ token, user: signedInUser }) => {
    localStorage.setItem(TOKEN_KEY, token);
    setUser(signedInUser);
    return signedInUser;
  }, []);

  const requestAuth = useCallback(async (path, body) => {
    const response = await apiFetch(path, {
      method: "POST",
      body: JSON.stringify(body),
    });
    return saveSession(await readApiResponse(response));
  }, [saveSession]);

  const creatUser = useCallback((name, email, password, photoURL) => (
    requestAuth("/auth/register", { name, email, password, photoURL })
  ), [requestAuth]);

  const signInUser = useCallback((email, password) => (
    requestAuth("/auth/login", { email, password })
  ), [requestAuth]);

  const signInGoogle = useCallback((credential) => (
    requestAuth("/auth/google", { credential })
  ), [requestAuth]);

  const logOut = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setLoader(false);
      return;
    }

    let active = true;
    apiFetch("/auth/me")
      .then(readApiResponse)
      .then(({ user: currentUser }) => {
        if (active) setUser(currentUser);
      })
      .catch((error) => {
        if (error.status === 401) {
          localStorage.removeItem(TOKEN_KEY);
        } else {
          console.error("Could not restore the saved session:", error);
        }
      })
      .finally(() => {
        if (active) setLoader(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const authInfo = useMemo(() => ({
    user,
    loader,
    creatUser,
    signInUser,
    signInGoogle,
    logOut,
  }), [user, loader, creatUser, signInUser, signInGoogle, logOut]);

  return <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>;
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AuthProvider;
