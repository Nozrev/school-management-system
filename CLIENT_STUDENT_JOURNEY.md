# School Management System - Student Journey Flow

## 1. Overview

The School Management System is designed to help the school manage the full student journey in one organized flow.

The journey starts when a student registers, continues through admin review, enrollment, class and curriculum assignment, grading, payments, clearance, and graduation.

The goal is to make the process clearer for students, teachers, accounting staff, registrars, administrators, and school leadership.

## 2. Student Journey Summary

High-level student journey:

Registration  
-> Admin Review  
-> Enrollment  
-> Curriculum/Section Assignment  
-> Quarterly or Semester Grading  
-> Payment Monitoring  
-> End-of-Quarter or End-of-Semester Review  
-> Year-End Promotion  
-> Graduating Student Clearance  
-> Graduation Completion / Alumni Archive

## 3. New Student Journey

1. The student submits a registration form.
2. The admin reviews the application.
3. The admin accepts or rejects the application.
4. If accepted, the student is assigned to a grade level and section.
5. The student receives an enrollment status.
6. The student can view the school payment QR code and payment instructions.
7. The student submits payment proof after paying.
8. The admin verifies the payment proof.
9. The student becomes officially enrolled after admin approval.

Important note: uploading payment proof does not automatically enroll the student. Enrollment remains an admin approval step.

Payment amounts are based on the grade-level payment plan selected by the school, not a fixed amount typed directly into the student record.

## 4. Continuing Student Journey

1. The admin opens a new school year.
2. The student is assigned to the next grade level and section if promoted.
3. The curriculum is assigned based on the student's grade level.
4. Teachers are assigned to subjects and sections.
5. The student continues through the grading periods for the school year.
6. The student can view grades and payment status in the student portal.

## 5. Teacher Grade Journey

1. The teacher logs in.
2. The teacher sees only assigned classes and subjects.
3. The teacher enters grades manually or uploads a CSV file.
4. The system checks the CSV before saving.
5. Grades are saved only for the teacher's assigned students, subjects, sections, and grading periods.
6. Students can view their grades in their own portal.

This helps prevent teachers from entering grades for classes or subjects they are not assigned to.

## 6. End of Quarter / Semester Journey

1. The admin reviews or closes the grading period.
2. Teachers finalize grades for their assigned classes.
3. Students view their grades in the student portal.
4. The admin checks for incomplete or missing grades.
5. Payment status can also be reviewed.
6. The school can prepare reports for review and filing.

## 7. Year-End Journey

1. The admin reviews final grades.
2. Students are marked as promoted, retained, graduating, or archived.
3. Promoted students move to the next grade level.
4. Retained students remain in the appropriate grade level.
5. Graduating students enter the clearance process.
6. Archived students remain in the records but are no longer active.

## 8. Graduating Student Clearance Journey

This is a proposed workflow for a future clearance module.

1. A graduating student is flagged for clearance.
2. A clearance checklist is generated.
3. Different departments review their assigned items.
4. Each department marks items as cleared or not cleared.
5. Only students with completed clearance can be marked as ready for graduation.

Possible clearance departments:

| Department | Possible responsibility |
| --- | --- |
| Registrar | Verify student records and documents. |
| Accounting | Confirm no unpaid balance. |
| Library | Confirm borrowed books or materials are returned. |
| Guidance | Confirm guidance requirements are complete. |
| Class Adviser | Confirm class-level clearance. |
| Subject Teachers | Confirm grades and subject requirements are complete. |
| Principal/Admin Office | Give final approval for graduation clearance. |

Clearance statuses:

| Status | Meaning |
| --- | --- |
| Not Started | Clearance has not begun. |
| In Progress | Clearance is being checked. |
| Pending Requirement | The student still needs to submit or complete something. |
| Cleared | The requirement is complete. |
| Blocked | The student cannot proceed until the issue is resolved. |

Sample clearance items:

- No unpaid balance.
- All grades completed.
- No missing documents.
- Library books returned.
- Adviser clearance completed.
- Registrar records verified.
- Graduation fee or payment verified, if applicable.

Only students with completed clearance can be marked as ready for graduation.

## 9. Graduation Completion Journey

1. The admin verifies that clearance is complete.
2. The student is marked as graduation-approved.
3. The student record is archived as graduated or alumni.
4. Final records, report cards, certificates, or other required documents can be prepared.

## 10. Role Responsibilities

| Role | Responsibilities |
| --- | --- |
| Student | Register, view enrollment status, view grades, submit payment proof, track payment and clearance status. |
| Teacher | View assigned classes, encode grades, upload CSV grades, finalize grades. |
| Admin | Review registrations, manage grade levels, sections, subjects, curriculum, assign teachers, review payments, monitor grades, manage enrollment and promotion, manage clearance process. |
| SuperAdmin | Manage system settings, manage admin access, view audit logs, oversee all workflows. |

## 11. What Is Included in Current Demo

The current demo includes:

- Registration and enrollment flow.
- Admin curriculum setup.
- Teacher assignments.
- Teacher manual grade entry.
- CSV grade upload and validation.
- Student grade viewing.
- Payment QR and payment proof workflow.
- Tuition and payment plan setup by grade level.
- Admin payment review.
- Audit logs.
- Role-based access.

## 12. Proposed Next Additions

Recommended additions after client approval:

- Real database through Supabase/Postgres.
- Real authentication.
- Graduation clearance module.
- Promotion and retention workflow.
- Printable report cards.
- Student records export.
- Optional parent access.
- Optional attendance.
- Optional SMS/email notifications.

## 13. Client Review Checklist

Please confirm the following:

- Is this student journey accurate for the school?
- Are the enrollment statuses correct?
- Are the grading periods quarterly, semester-based, or both?
- Who approves final grades?
- Who checks student clearance?
- What departments should be included in clearance?
- Does accounting need to block graduation if unpaid?
- What reports or printed documents are required?
- Should parents have access later?
- Should attendance be added later?
