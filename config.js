// Preencha com os dados do seu projeto Supabase
// (Supabase > Project Settings > API: "Project URL" e a chave "anon public").
// A chave anon é pública por natureza: a proteção dos dados está nas regras do schema.sql.
window.APP_CONFIG = {
  SUPABASE_URL: "https://zwslgxtlwslvqqeaogpz.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp3c2xneHRsd3NsdnFxZWFvZ3B6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzMDQ1MTcsImV4cCI6MjExMTg4MDUxN30.tw_KQm5nxz2rCuodkrqKXgh7Vrf3KAKS9-vtc_yOt3k",
  EMAIL_DOMAIN: "seara.com.br",   // igual ao app_config.email_domain do banco
  DEFAULT_PASSWORD: "123456",     // igual ao app_config.default_password do banco
  MIN_PASSWORD: 8                 // tamanho mínimo da nova senha
};
