// ═══ supabase-config.js ═══
// ملف الإعداد المشترك لجميع صفحات سوق أهلنا
const SUPABASE_URL = 'https://zmspznedsdgbzwzyvnoa.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inptc3B6bmVkc2RnYnp3enl2bm9hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU5MDYzNzAsImV4cCI6MjA5MTQ4MjM3MH0.rC48GyFMbhZzoJu-_RSrGC57VbRqkY4YNMcacUUmE0k';
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Helper: get URL param
function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

// Helper: require login
async function requireLogin(redirectBack = true) {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) {
    window.location.href = 'index.html?login=1';
    return null;
  }
  return session.user;
}

// Helper: get current user store
async function getUserStore(userId) {
  const { data } = await sb.from('stores').select('*').eq('user_id', userId).single();
  return data;
}
