# Zentek Enterprises Website

## Current State
Empty project — no App.tsx or pages exist. Backend is an empty actor. Frontend scaffolding only.

## Requested Changes (Diff)

### Add
- Five-page React app: Home, Products, Services, Locations, Contact
- Backend: inquiry submission storage and retrieval (admin-only read)
- Authorization with role-based access (admin role for inquiry management)
- Contact form that stores inquiries in backend
- Admin panel on Contact page to view submitted inquiries (logged-in admin only)

### Modify
- index.css: add CSS custom properties for the Industrial Luxury palette
- main.tsx: wire up router and app shell

### Remove
- Nothing

## Implementation Plan
1. Generate Motoko backend with inquiry CRUD and authorization
2. Wire authorization component
3. Build all 5 pages with full UI in frontend agent
4. Deploy
