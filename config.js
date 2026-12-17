/* 只放公开值。绝对不要放 service_role / secret key;store.js 会拒绝这类 key。
   publishable key 受 RLS 保护,设计上可以出现在浏览器里。 */
window.APP_CONFIG = {
  backend: 'supabase',
  supabaseUrl: 'https://wrymptcqavapgjqtkejh.supabase.co',
  supabaseAnonKey: 'sb_publishable_Tw_WcNLcJP7Y4UhfZS4Rzg_oYauh0bf'
};
