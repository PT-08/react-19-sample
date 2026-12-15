import { useState } from "react";
import type { Route } from "./+types/home";

export function loader() {
  return { name: "React Router" };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const [responseData, setResponseData] = useState<unknown>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function runApiCall(url: string) {
    setLoading(true);
    setError(null);
    setResponseData(null);

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setResponseData(await response.json());
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "An unexpected error occurred",
      );
    } finally {
      setLoading(false);
    }
  }

  async function exportExcel() {
    setLoading(true);
    setError(null);
    setResponseData(null);

    try {
      const response = await fetch(
        "https://cuddly-train-5g9w5q5q6w57f7pr-5284.app.github.dev/api/export",
      );
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const file = await response.blob();
      const objectUrl = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = "products.xlsx";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      setResponseData({ message: "Excel file download started" });
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "An unexpected error occurred",
      );
    } finally {
      setLoading(false);
    }
  }

  async function fetchProducts() {
    await runApiCall("https://cuddly-train-5g9w5q5q6w57f7pr-5284.app.github.dev/api/products/1a0fd986-4292-43fa-892a-1ad2eaad6165.pdf/file");
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="API Studio home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M7 7.5h10M7 12h10M7 16.5h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </span>
          <span>API Studio</span>
        </a>
        <div className="status">
          <span className="status-dot" />
          Systems operational
        </div>
      </header>

      <main className="workspace">
        <section className="intro">
          <p className="eyebrow">Developer console</p>
          <h1>Build with<br /><span>{loaderData.name}</span></h1>
          <p className="intro-copy">
            Send a request, inspect the response, and keep your workflow moving.
          </p>
        </section>

        <section className="request-grid" aria-label="API actions">
          <article className="request-card">
            <div className="method-row">
              <span className="method method-get">GET</span>
              <span className="endpoint">/api/export</span>
            </div>
            <h2>Export products as Excel</h2>
            <p>Download an Excel file containing the product list.</p>
            <button
              className="primary-button"
              disabled={loading}
              onClick={exportExcel}
              type="button"
            >
              <span>{loading ? "Sending..." : "Export"}</span>
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </article>

          <article className="request-card">
            <div className="method-row">
              <span className="method method-get">GET</span>
              <span className="endpoint">/products</span>
            </div>
            <h2>Download image</h2>
            <p>Load a complete product collection from the DummyJSON catalog.</p>
            <button
              className="primary-button secondary-button"
              disabled={loading}
              onClick={fetchProducts}
              type="button"
            >
              <span>{loading ? "Sending..." : "Send request"}</span>
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </article>
        </section>

        <section
          aria-busy={loading}
          aria-live="polite"
          className="response-panel"
        >
          <div className="response-header">
            <div>
              <span className="panel-kicker">Console</span>
              <h2>Response</h2>
            </div>
            <span className={`response-state ${responseData !== null ? "success" : ""} ${error ? "failed" : ""}`}>
              <span />
              {loading ? "Running" : error ? "Failed" : responseData !== null ? "200 OK" : "Ready"}
            </span>
          </div>

          <div className="response-body">
            {loading && (
              <div className="loading-state">
                <span className="spinner" />
                <p>Waiting for a response...</p>
              </div>
            )}
            {error && (
              <div className="error-state">
                <strong>Request could not be completed</strong>
                <p>{error}</p>
              </div>
            )}
            {responseData !== null && (
              <pre>{JSON.stringify(responseData, null, 2)}</pre>
            )}
            {!loading && !error && responseData === null && (
              <div className="empty-state">
                <div className="terminal-icon" aria-hidden="true">
                  <span>&gt;_</span>
                </div>
                <p>No response yet</p>
                <span>Choose a request above to get started.</span>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
