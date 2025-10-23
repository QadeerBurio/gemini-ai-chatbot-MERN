const jwt = require('jsonwebtoken');

// Optional: use a cookie name from .env or default to 'token'
const cookieName = process.env.COOKIE_NAME || "token";

const generateToken = (user, message, statusCode, res) => {
  const token = jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res
    .status(statusCode)
    .cookie(cookieName, token, {
      expires: new Date(Date.now() + (process.env.COOKIE_EXPIRE || 7) * 24 * 60 * 60 * 1000), // Default 7 days
      path: '/',
      httpOnly: true,
      sameSite: "Lax",
      secure: process.env.NODE_ENV === "production",
      signed: true,
    })
    .json({
      success: true,
      message,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
      token,
    });
};

const verifyToken = async (req, res, next) => {
  try {
    const token = req.signedCookies[cookieName];

    if (!token) {
      return res.status(401).json({ message: "No token found" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    res.locals.jwtData = decoded;
    next();
  } catch (err) {
    console.error(err);
    return res.status(401).json({ message: "Token is invalid" });
  }
};

module.exports = {
  generateToken,
  verifyToken,
  cookieName,
};
