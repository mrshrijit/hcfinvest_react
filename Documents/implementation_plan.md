# Implementation Plan - Fix Sidebar Menu Tracking, Highlights, and Scroll Focus

Resolve the navigation tracking and focus issues in the Admin Layout sidebar, ensuring that active pages keep their respective sidebar tabs highlighted (including sub-pages like Create Competition or User Details) and that the sidebar automatically scrolls the active tab into view when navigating to options below "Fund Management".

## Proposed Changes

### Frontend - Layout and Navigation

#### [MODIFY] [AdminLayout.jsx](file:///d:/Hc%20new/frontend/src/components/AdminLayout.jsx)

- **Intelligent Sub-route Matching (`isActive`)**:
  - Refactor `isActive` to map sub-routes back to their parent links:
    - User Details (`/admin/users/:userId`) matches `/admin/users`.
    - Competition creation/details (`/admin/create-competition`, `/admin/competition-details/:id`) matches `/admin/competition`.
    - General sub-paths (`itemPath + '/'` prefix) match the base tab path.
- **Scroll Viewpoint Focus (React Refs & ScrollIntoView)**:
  - Add `activeItemRef` (`useRef(null)`) to track the currently highlighted sidebar menu item.
  - Map `activeItemRef` dynamically to the active `<button>` element in the loop.
  - Add a `useEffect` hook that triggers on mount and on route change (`location.pathname`) to automatically call `activeItemRef.current.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'auto' })`. This guarantees that the scroll container instantly adjusts to keep the active tab fully visible.

## Verification Plan

### Automated / Manual Verification
1. **Highlight Persistency**: Navigate to User Details of any user and verify that "User Management" remains highlighted in the sidebar.
2. **Scroll View Alignment**: Navigate to "Announcement Management" or "Set Withdrawable Limit" near the bottom of the sidebar. Verify that upon loading, the sidebar automatically scrolls down so the active tab is instantly visible.
3. **Accessibility**: Verify transitions are instant and don't affect main window scroll bounds.
