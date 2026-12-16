// Turns Firebase error codes into short, actionable messages.
export function friendlyAuthError(err) {
  const map = {
    "auth/invalid-credential": "Incorrect email or password.",
    "auth/wrong-password": "Incorrect email or password.",
    "auth/user-not-found": "Incorrect email or password.",
    "auth/email-already-in-use": "An account with this email already exists. Try signing in.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/too-many-requests": "Too many attempts. Wait a few minutes and try again.",
    "auth/network-request-failed": "Network error. Check your connection.",
    "auth/popup-closed-by-user": "The Google sign-in window was closed.",
    "auth/operation-not-allowed": "This sign-in method is not enabled in Firebase.",
  };
  return map[err?.code] || err?.message || "Something went wrong. Please try again.";
}
