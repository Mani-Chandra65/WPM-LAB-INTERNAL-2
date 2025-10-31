function attachUserToLocals(req, res, next) {
  res.locals.currentUser = req.session?.user || null;
  res.locals.currentPath = req.path || '/';
  res.locals.isActive = (prefixes) => {
    try {
      const path = req.path || '/';
      const list = Array.isArray(prefixes) ? prefixes : [prefixes];
      return list.some((p) => (p === '/' ? path === '/' : path.startsWith(p)));
    } catch (_) {
      return false;
    }
  };
  next();
}

module.exports = { attachUserToLocals };
