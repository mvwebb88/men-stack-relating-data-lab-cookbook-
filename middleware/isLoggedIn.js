// Protect routes that require login
module.exports = function isLoggedIn(req, res, next) {
  // If there is no user in the session, send them to sign-in
  if (!req.session.user) return res.redirect("/auth/sign-in");
  // If user is logged in, continue
  next();
};

