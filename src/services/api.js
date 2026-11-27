const LOCAL_CACHE_KEY = 'resumeai_pro_cv_records_v2';

const readLocalCache = () => {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_CACHE_KEY) || '[]');
  } catch {
    return [];
  }
};

const writeLocalCache = (records) => {
  try {
    localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(records.slice(0, 50)));
  } catch {
    // Ignore storage quota errors
  }
};

export async function fetchHealthStatus() {
  try {
    const res = await fetch('/api/health');
    if (!res.ok) throw new Error('Health endpoint unavailable');
    return await res.json();
  } catch {
    return {
      ok: false,
      server: 'offline',
      mongodb: { status: 'disconnected', connected: false, error: 'Backend server unreachable' },
      aiConfigured: false,
    };
  }
}

export async function fetchCvRecords({ q = '', minScore = 0, starred = false, sort = 'newest' } = {}) {
  try {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (minScore) params.set('minScore', String(minScore));
    if (starred) params.set('starred', 'true');
    if (sort) params.set('sort', sort);

    const res = await fetch(`/api/cvs?${params.toString()}`);
    if (!res.ok) throw new Error('MongoDB unavailable');
    const data = await res.json();
    return { records: data.records || [], source: 'mongodb' };
  } catch {
    // Graceful localStorage fallback when MongoDB is not running
    let local = readLocalCache();
    if (q.trim()) {
      const needle = q.toLowerCase();
      local = local.filter(
        (r) =>
          r.candidateName?.toLowerCase().includes(needle) ||
          r.targetRole?.toLowerCase().includes(needle) ||
          r.fileName?.toLowerCase().includes(needle)
      );
    }
    if (Number(minScore) > 0) {
      local = local.filter((r) => r.overallScore >= Number(minScore));
    }
    if (starred) {
      local = local.filter((r) => r.isStarred);
    }
    if (sort === 'highest') local.sort((a, b) => b.overallScore - a.overallScore);
    if (sort === 'lowest') local.sort((a, b) => a.overallScore - b.overallScore);
    if (sort === 'oldest') local.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

    return { records: local, source: 'local' };
  }
}

export async function saveCvRecord(analysisPayload) {
  try {
    const res = await fetch('/api/cvs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(analysisPayload),
    });
    if (!res.ok) throw new Error('Failed to save to MongoDB');
    const data = await res.json();
    return { record: data.record, source: 'mongodb' };
  } catch {
    const fallbackRecord = {
      ...analysisPayload,
      _id: `local-${Date.now()}`,
      isStarred: false,
      notes: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const existing = readLocalCache();
    writeLocalCache([fallbackRecord, ...existing]);
    return { record: fallbackRecord, source: 'local' };
  }
}

export async function updateCvRecord(id, updates) {
  if (String(id).startsWith('local-')) {
    const updated = readLocalCache().map((r) => (r._id === id ? { ...r, ...updates } : r));
    writeLocalCache(updated);
    return { record: updated.find((r) => r._id === id), source: 'local' };
  }

  const res = await fetch(`/api/cvs/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  if (!res.ok) throw new Error('Failed to update CV record');
  const data = await res.json();
  return { record: data.record, source: 'mongodb' };
}

export async function deleteCvRecord(id) {
  if (String(id).startsWith('local-')) {
    const filtered = readLocalCache().filter((r) => r._id !== id);
    writeLocalCache(filtered);
    return { source: 'local' };
  }

  const res = await fetch(`/api/cvs/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete CV record');
  return { source: 'mongodb' };
}
