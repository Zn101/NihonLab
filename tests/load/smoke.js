/**
 * NihonLab API Smoke & Load Test (k6)
 * Install k6: https://k6.io/docs/get-started/installation/
 * Run locally: k6 run tests/load/smoke.js
 * Override base URL: k6 run -e BASE_URL=http://localhost:8080 tests/load/smoke.js
 */
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '15s', target: 10 },
    { duration: '30s', target: 25 },
    { duration: '15s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<300'],
    http_req_failed: ['rate<0.01'],
  },
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:8080';

export default function () {
  // 1. Public health check + security headers check
  const healthRes = http.get(`${BASE_URL}/api/v1/health`);
  check(healthRes, {
    'health status 200': (r) => r.status === 200,
    'has X-Content-Type-Options': (r) => r.headers['X-Content-Type-Options'] === 'nosniff',
    'has X-Frame-Options': (r) => r.headers['X-Frame-Options'] === 'DENY',
  });

  // 2. Public OpenAPI spec availability
  const docsRes = http.get(`${BASE_URL}/v3/api-docs`);
  check(docsRes, {
    'openapi docs 200': (r) => r.status === 200,
  });

  sleep(1);
}
