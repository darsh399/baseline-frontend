import { createGlobalStyle } from 'styled-components'
import theme from './theme'

const GlobalStyle = createGlobalStyle`
  :root{
    --primary: ${theme.colors.primary};
    --muted: ${theme.colors.muted};
    --bg: ${theme.colors.bg};
    --card: ${theme.colors.card};
    --success: ${theme.colors.success};
    --danger: ${theme.colors.danger};
  }

  *, *::before, *::after { box-sizing: border-box; }

  html, body, #root { height: 100%; }

  body {
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
    margin: 0;
    background: var(--bg);
    color: ${theme.colors.text};
    -webkit-font-smoothing:antialiased;
    -moz-osx-font-smoothing:grayscale;
  }

  /* Layout helpers */
  .container{max-width:1100px;margin:0 auto;padding:16px}

  /* Header */
  .site-header{background:linear-gradient(90deg,var(--card),#f8fafc);border-bottom:1px solid #e6edf6}
  .header-inner{display:flex;align-items:center;justify-content:space-between}
  .brand{display:flex;align-items:center;gap:12px}
  .logo{width:48px;height:48px}
  .brand-title{margin:0;font-size:1.25rem;color:var(--primary)}
  .brand-sub{font-size:0.8rem;color:var(--muted)}

  /* Cards */
  .auth-card{background:var(--card);padding:20px;border-radius:8px;box-shadow:${theme.shadows.light};max-width:720px}

  /* Buttons */
  .btn{display:inline-flex;align-items:center;gap:8px;padding:8px 12px;border-radius:6px;border:1px solid transparent;cursor:pointer}
  .btn-outline{background:transparent;border-color:#e6eef8;color:#111827}
  .btn-danger{background:#ef4444;color:#fff;border-color:#ef4444}
  .btn-edit{background:#f59e0b;color:#fff;border-color:#f59e0b}
  .btn-small{padding:6px 8px;font-size:.875rem}

  /* Tables */
  table{border-collapse:collapse;width:100%}
  thead th{background:#fafafa;padding:10px 12px;text-align:left;color:#374151;font-weight:600;font-size:.875rem}
  tbody td{padding:10px 12px;border-top:1px solid #f1f5f9}
  tbody tr:hover{background:#fbfdff}

  /* Modal */
  .modal-overlay{position:fixed;inset:0;background:rgba(2,6,23,0.5);display:flex;align-items:center;justify-content:center;z-index:60}
  .modal-dialog{background:#fff;border-radius:8px;max-width:720px;width:90%;box-shadow:0 10px 30px rgba(2,6,23,0.3);overflow:hidden}
  .modal-header{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid #eef2f7}
  .modal-body{padding:16px}
  .modal-close{background:transparent;border:none;font-size:20px;cursor:pointer}

  /* Utilities (kept small, used across components) */
  .flex{display:flex}
  .items-center{align-items:center}
  .gap-4{gap:1rem}
  .gap-2{gap:0.5rem}
  .text-2xl{font-size:1.5rem;font-weight:600}
  .font-semibold{font-weight:600}
  .mb-4{margin-bottom:1rem}
  .text-lg{font-size:1.125rem}
  .font-medium{font-weight:500}
  .bg-white{background:#fff}
  .rounded-md{border-radius:8px}
  .shadow{box-shadow:${theme.shadows.light}}
  .overflow-auto{overflow:auto}
  .min-w-full{min-width:100%}
  .table-auto{table-layout:auto}
  .bg-gray-50{background:#f9fafb}
  .px-4{padding-left:1rem;padding-right:1rem}
  .py-2{padding-top:0.5rem;padding-bottom:0.5rem}
  .text-left{text-align:left}
  .text-center{text-align:center}
  .text-sm{font-size:0.875rem}
  .text-red-600{color:#dc2626}
  .hover\:underline:hover{text-decoration:underline}
  .hover-text-primary:hover{color:var(--primary)}
  .text-primary{color:var(--primary)}
  .ml-2{margin-left:0.5rem}
  .bg-transparent{background:transparent}
  .text-gray-700{color:#374151}
  .mt-3{margin-top:0.75rem}
  .mt-2{margin-top:0.5rem}

  @media (max-width:720px){
    .card-grid{grid-template-columns:1fr}
    .header-inner{flex-direction:column;gap:12px}
  }

  /* MR Dashboard */
.page-title {
  font-size: 1.6rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: var(--primary);
}

.section-title {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 12px;
  color: #111827;
}

.card {
  background: var(--card);
  padding: 16px;
  border-radius: 10px;
}

.table-wrapper {
  overflow-x: auto;
}

.modern-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
}

.modern-table thead th {
  background: #f1f5f9;
  font-size: 0.85rem;
  letter-spacing: 0.02em;
}

.modern-table tbody tr {
  transition: background 0.2s ease;
}

.modern-table tbody tr:hover {
  background: #f8fafc;
}

.modern-table td {
  font-size: 0.9rem;
  color: #334155;
}

/* Buttons */
.btn-primary {
  background: var(--primary);
  color: #fff;
  border: none;
}

.btn-primary:hover {
  opacity: 0.9;
}

.empty-text {
  text-align: center;
  padding: 16px;
  color: var(--muted);
  font-size: 0.9rem;
}

/* Add Doctor Section */
.add-doctor-section {
  margin-top: 24px;
  animation: slideDown 0.3s ease;
}

.add-doctor-card {
  border: 1px solid #eef2f7;
  background: linear-gradient(180deg, #ffffff, #f9fafb);
}

.add-doctor-card label {
  display: block;
  margin-top: 12px;
  font-size: 0.85rem;
  font-weight: 500;
  color: #374151;
}

.add-doctor-card input {
  width: 100%;
  margin-top: 4px;
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
}

.add-doctor-card input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 1px var(--primary);
}

.map-wrapper {
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e5e7eb;
}

.error {
  margin-top: 8px;
  font-size: 0.85rem;
  color: var(--danger);
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}


`

export default GlobalStyle
