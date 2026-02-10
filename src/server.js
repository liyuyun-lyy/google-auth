const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const PORT = 7003;

const app = express();

app.use((req, res, next) => {
  console.log(`[proxy] ${req.method} ${req.originalUrl}`);
  next();
});

const normalizeAuthPath = (req) => {
  const url = new URL(`http://localhost${req.originalUrl}`);
  const params = new URLSearchParams(url.search);
  if (!params.has("redirect_uri")) {
    return req.originalUrl;
  }
  const search = params.toString();
  return `${url.pathname}${search ? `?${search}` : ""}`;
};

const proxyOptions = (target, extraOptions = {}) =>
  createProxyMiddleware({
    target,
    changeOrigin: true,
    secure: true,
    logLevel: "warn",
    timeout: 15000,
    proxyTimeout: 15000,
    onProxyReq: (proxyReq, req) => {
      console.log(
        `[proxy] dispatch ${req.method} ${req.originalUrl} -> ${target}${req.originalUrl}`
      );
    },
    onProxyRes: (proxyRes, req) => {
      const location = proxyRes.headers.location
        ? ` location=${proxyRes.headers.location}`
        : "";
      console.log(
        `[proxy] upstream ${req.method} ${req.originalUrl} -> ${proxyRes.statusCode}${location}`
      );
    },
    onError: (err, req, res) => {
      console.error(
        `[proxy] error ${req.method} ${req.originalUrl} -> ${err.code || err.message}`
      );
      if (!res.headersSent) {
        res.status(502).send("Bad Gateway");
      }
    },
    ...extraOptions,
  });

app.use(
  "/o/oauth2/v2/auth",
  proxyOptions("https://accounts.google.com", {
    pathRewrite: (_path, req) => normalizeAuthPath(req),
  })
);
app.use(
  "/token",
  proxyOptions("https://oauth2.googleapis.com", {
    pathRewrite: (_path, req) => req.originalUrl,
  })
);
app.use(
  "/tokeninfo",
  proxyOptions("https://oauth2.googleapis.com", {
    pathRewrite: (_path, req) => req.originalUrl,
  })
);
app.use(
  "/oauth2/v3/userinfo",
  proxyOptions("https://www.googleapis.com", {
    pathRewrite: (_path, req) => req.originalUrl,
  })
);

app.use(proxyOptions("https://accounts.google.com"));

app.listen(PORT, () => {
  console.log(`google-auth-proxy listening on port ${PORT}`);
});
