const jwt = require('jsonwebtoken'); // default in Netlify functions? If not, use netlify-identity-widget's token introspection with the Identity API

exports.handler = async (event) => {
  const auth = event.headers.authorization || '';
  const token = auth.replace('Bearer ', '');

  if (!token) {
    return { statusCode: 401, body: JSON.stringify({ msg: 'Missing token' }) };
  }

  // Option A: verify token signature using Netlify's JWT public key (for production you'd validate properly).
  // For a quick demo, call Netlify Identity API to validate the token (requires site id & token) or parse.
  // Here we just return the decoded token for demo purposes (DON'T do this in production).
  try {
    const decoded = jwt.decode(token); // NOTE: decode without verification is only for demo.
    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true, user: decoded })
    };
  } catch (err) {
    return { statusCode: 403, body: JSON.stringify({ msg: 'Invalid token' }) };
  }
};
