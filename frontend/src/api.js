const API_BASE = "http://localhost:5000/api";

export default {
  async getQuestions() {
    const r = await fetch(`${API_BASE}/questions`);
    return r.json();
  },
  async getResults() {
    const r = await fetch(`${API_BASE}/results`);
    return r.json();
  },
  async getLeaderboard() {   // 👈 add this
    const r = await fetch(`${API_BASE}/results`);
    return r.json();
  },
  async saveResult(data) {
    const r = await fetch(`${API_BASE}/results`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    return r.json();
  }
};