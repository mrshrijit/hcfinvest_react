# Implementation Plan - Add Website Management to Sidebar & Fix Competition Fonts

We have two tasks to address:
1. **Website Management sidebar addition**: Combine **Banner Management** (`/admin/banners`) and **Carousel Management** (`/admin/carousel`) under a single collapsible dropdown named **Website Management** (using a premium `Globe` icon) to match the **IB Management** dropdown style.
2. **Competition Fonts & Weights Fix**: Fix the font family (`'Manrope', sans-serif`) and font weights across all Trading Competition pages (`/admin/competition` and its sub-pages/popups) to match the rest of the website's premium aesthetic.

To adhere to the **🛑 STRICT CODE PRESERVATION INSTRUCTION**, we will comment out original styles or lists rather than deleting them.

---

## Proposed Changes

### 1. Frontend - Layout and Navigation

#### [MODIFY] [AdminLayout.jsx](file:///d:/Hc%20new/frontend/src/components/AdminLayout.jsx)

- **Import `Globe` from `lucide-react`**:
  - Comment out the old `lucide-react` import statement.
  - Write a new import statement containing `Globe`.
- **Website Management Dropdown (`menuItems`)**:
  - Comment out the active `menuItems` array definition.
  - Declare a new `menuItems` array incorporating `Website Management` as a collapsible dropdown folder:
    ```javascript
    { 
      name: 'Website Management', 
      icon: Globe, 
      id: 'website',
      subItems: [
        { name: 'Banner Management', path: '/admin/banners' },
        { name: 'Carousel Management', path: '/admin/carousel' },
      ]
    }
    ```

---

### 2. Frontend - Trading Competition Pages

To guarantee complete font family and visual sync, we will explicitly inject the standard `'Manrope', sans-serif` font styling and clean up bold text values across the three competition files:

#### [MODIFY] [AdminCompitition.jsx](file:///d:/Hc%20new/frontend/src/pages/AdminCompitition.jsx)
- Set `fontFamily: "'Manrope', sans-serif"` explicitly in `thStyle`, `tdStyle`, tabs buttons, and the "Create Competition" header button so that browser form controls and table headers inherit the font correctly.
- Ensure font weights are styled premiumly (e.g. `500` or `600` instead of bold).

#### [MODIFY] [AdminCompititionDetails.jsx](file:///d:/Hc%20new/frontend/src/pages/AdminCompititionDetails.jsx)
- Wrap the container in a `div` with `fontFamily: "'Manrope', sans-serif"`.
- Set `fontFamily: "'Manrope', sans-serif"` explicitly in `thStyle`, `tdStyle`, `valueStyle`, `labelStyle`, and table header definitions.
- Set premium `fontWeight` values (e.g. `500` or `600` instead of browser default bold).

#### [MODIFY] [AdminCreateCompitition.jsx](file:///d:/Hc%20new/frontend/src/pages/AdminCreateCompitition.jsx)
- Ensure `<DialogContent>` container explicitly enforces `fontFamily: "'Manrope', sans-serif"` on all nested controls.
- Add `fontFamily: "'Manrope', sans-serif"` to `inputStyle`, popup headers (`<h2>` / `<h3>`), and buttons inside the popup.
- Set font weights consistently using premium HSL-level sizing.

---

## Verification Plan

### Automated / Manual Verification
1. **Dropdown Behavior**: Click on **Website Management** in the sidebar. Verify it expands to reveal **Banner Management** and **Carousel Management** with perfect highlighting.
2. **Auto-Expansion**: Navigate directly to `/admin/banners` or `/admin/carousel` and verify that the "Website Management" dropdown automatically expands and stays highlighted.
3. **Competition Fonts**: Navigate to `/admin/competition` and `/admin/competition-details/:id` and click "Create Competition".
4. **Compare Fonts**: Verify that all table headers, list cards, buttons, dialog inputs, labels, and text render exactly in `'Manrope', sans-serif` without browser-default bolding or typography mismatches.
