'use strict';

async function checkHealth() {
  const statusEl = document.getElementById('status');
  if (!statusEl) return;

  try {
    const response = await fetch('/api/health');
    if (!response.ok) {
      statusEl.textContent = 'Backend is not responding correctly.';
      return;
    }
    const data = await response.json();
    statusEl.textContent = `Backend status: ${data.status}`;
  } catch (err) {
    statusEl.textContent = 'Unable to reach the backend.';
  }
}

document.addEventListener('DOMContentLoaded', checkHealth);
