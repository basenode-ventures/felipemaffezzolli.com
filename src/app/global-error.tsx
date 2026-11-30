"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="pt-BR">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          background: "#000000",
          color: "#ece8e1",
          fontFamily:
            "IBM Plex Sans, Helvetica Neue, Helvetica, Arial, sans-serif",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "2rem",
        }}
      >
        <main>
          <h1
            style={{
              margin: 0,
              fontFamily: "Archivo, Helvetica Neue, Helvetica, Arial, sans-serif",
              fontWeight: 600,
              fontSize: "2rem",
              letterSpacing: "-0.04em",
            }}
          >
            Algo deu errado
          </h1>
          <p style={{ margin: "1rem 0 0", color: "#8a8680" }}>
            Tente recarregar a página.
          </p>
        </main>
      </body>
    </html>
  );
}
