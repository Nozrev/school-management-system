# Demo Users

Use these seeded accounts on `/login`. Password is not validated in the mock auth flow, so any value works.

| Email | Role | What to test |
| --- | --- | --- |
| `student@demo.test` | Student | Student dashboard, own grades, own payment status, QR instructions, payment proof submission, submitted proof history. |
| `teacher@demo.test` | Teacher | Assigned classes, manual grade entry, CSV template download, CSV validation preview, CSV import, import history. |
| `admin@demo.test` | Admin | Setup pages, student registration review, grade records, payment QR settings, payment proof review, audit logs. |
| `superadmin@demo.test` | SuperAdmin | Platform school dashboard plus Admin-level review/settings/audit pages. |

## Mocked Limitations

- Authentication uses browser local storage, not Supabase Auth.
- Mock data is reset when browser storage is cleared.
- Payment QR and proof images are stored as local data URLs.
- File uploads do not use Supabase Storage yet.
- Admin setup pages are CRUD scaffolds except for Phase 3 enrollment review.
- Parent, Attendance, and messaging/communication modules are intentionally not included.
