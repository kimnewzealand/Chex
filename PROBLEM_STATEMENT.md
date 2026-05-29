# Compliance Assistant - Problem Statement

## Problem Overview

- The business must comply with obligations across legislation, internal policies, procedures, contracts, standards, and ecosystem rules.
- The current compliance process is too manual for a small organisation with limited resources.
- The business needs a highly automated solution that identifies obligations and supports an operational process for managing them.
- The solution must provide a complete and transparent view of all obligations in one place.

## Business Need

- The system must extract compliance obligations from source documents and present them in a format that is easy to review and manage.
- The system must support ongoing compliance management, not just one-time extraction.
- The system must help the business track responsibility, timing, and current compliance state for each obligation.
- The system must support documentation of the compliance journey through comments and status updates.

## Key Requirements

- The system must ingest legislation and extract individual compliance obligations.
- The system must ingest internal policies and procedures and extract obligations from those documents.
- The system must ingest contracts with people and organisations and identify obligations relevant to counterparties.
- The system must capture obligations derived from standards and operational rules across the participant ecosystem.
- The system must support document inputs primarily PDF, Word, then email, spreadsheet, PowerPoint, and scanned image files.
- The system must export extracted obligations to Excel for review and management.
- The system must capture metadata including source document, page number, and sentence number for each obligation.
- The system must allow an owner to be assigned to each obligation.
- The system must allow a due date to be assigned to each obligation.
- The system must allow a status to be assigned to each obligation.
- The system must support obligation statuses of Not Started, In Progress, and Overdue.
- The system must allow comments to be recorded against each obligation.
- The system must support scheduled runs so new or upcoming obligations can be tracked over time.
- The system must detect new and changed documents during scheduled runs.
- The system must provide a clear operating model for how obligations are assigned, monitored, and actioned.
- The system must distinguish between obligations that apply to the organisation and obligations that apply to customers, suppliers, or counterparties.
- The system must integrate with Microsoft 365, SharePoint, and a shared Microsoft Outlook calendar.

## Operational Requirements

- The system should centralise obligations from multiple document types into a single register.
- The system should make upcoming obligations visible so the business can act before deadlines are missed.
- The system should make ownership clear so each obligation has an accountable person.
- The system should support transparency by showing how obligations move from extraction to review and action.
- The system should produce management-level dashboards that show compliance status and trends.
- The system should allow management to review duplicate or overlapping obligations and make the final decision on treatment.
- The system should refer ambiguous language, conditional obligations, and cross-referenced clauses to management for assessment.

## Technical Constraints and Non-Functional Requirements

- The solution must minimise manual effort because the organisation has limited compliance capacity.
- The solution must be highly automated to reduce dependency on repeated manual review.
- The solution must be clear and transparent so users can trust and review extracted obligations.
- The solution must classify extracted obligations using confidence levels of High, Medium, and Low.
- The solution must produce output in Excel or Word because that is the required working format.
- The solution should support repeatable scheduled execution as part of normal operations.
- The solution should handle multiple source types without requiring separate tracking processes.
- The solution must maintain a high degree of privacy and use only local storage for sensitive documents and outputs.
- The solution should support the expected workload efficiently because the document set is not large.

## Assumptions and Dependencies

- Source documents will be available in a format that can be uploaded and processed by the system.
- Extracted obligations will require human review before being treated as final compliance records, especially where ambiguity exists.
- High-confidence, medium-confidence, and low-confidence results will be used to guide the level of human review required.
- Owners, due dates, statuses, and comments may be added or updated after extraction.
- A scheduling mechanism or host environment will be available to run the process regularly.
- Excel or Word remains the primary reporting and working output for the business.
- Management will review edge cases such as overlapping obligations, ambiguous text, and conditional clauses.
- A shared Microsoft Outlook calendar will be available for deadline tracking and notifications.

## Success Criteria

- The system extracts obligations from legislation, policies, procedures, contracts, standards, and rules into a single output set.
- The system exports obligations into Excel with fields for obligation text, source document, page number, sentence number, owner, due date, status, and comments.
- The system applies one of the defined statuses and one of the defined confidence levels to each extracted obligation.
- The system supports scheduled execution without requiring manual reprocessing each time.
- The system identifies obligations from both new documents and changed documents during scheduled runs.
- The system enables users to identify who owns each obligation and when action is due.
- The system gives the business a consolidated view of compliance obligations across all relevant sources.
- The system reduces manual effort compared with the current process.
- The system provides a transparent workflow that users can follow to manage compliance obligations over time.
- The system provides dashboards for management-level visibility into compliance status and trends.
- The system maintains a detailed log showing how obligations were extracted, reviewed, assigned, and updated.

## Recommendations

### Recommended Preparation Steps Regardless of Solution

| Preparation Area | Recommended Action | Implementation Purpose |
|---|---|---|
| Document Readiness | Organise source materials into agreed groups such as legislation, policies, procedures, contracts, and standards before implementation begins. | Ensures consistent scoping and ingestion readiness across all solution options. |
| Document Readiness | Standardise document naming, version labels, and storage locations so source materials can be identified and tracked consistently. | Reduces duplicate handling and avoidable setup effort during implementation. |
| Metadata and Classification Readiness | Prepare core metadata in advance, including likely owners, due date rules, document type, business area, and sensitivity classification. | Improves downstream assignment, reporting, and workflow setup from day one. |
| Metadata and Classification Readiness | Define a practical classification approach so high-risk, confidential, and general documents can be handled with appropriate controls. | Supports secure handling and consistent business treatment of source materials. |
| Governance Readiness | Confirm who will review extracted obligations, who can approve final records, and who will decide ambiguous or overlapping cases. | Clarifies accountability and reduces decision delays during rollout. |
| Governance Readiness | Define approval and escalation paths early so reviewers know when management input is required. | Supports timely resolution of exceptions and edge cases without stalling the process. |
| Security and Access Readiness | Review local storage arrangements and Microsoft 365 access controls to ensure sensitive documents and outputs are protected before any pilot starts. | Reduces security risk and supports controlled access from the outset. |
| Security and Access Readiness | Confirm data handling rules for scanned or image-based documents that may contain sensitive content requiring additional controls. | Prevents gaps in privacy and security coverage for non-standard document formats. |
| Integration Readiness | Confirm how SharePoint libraries, Outlook calendars, and Microsoft 365 permissions are currently structured before designing integrations. | Improves implementation planning and reduces integration rework. |
| Process Readiness | Map the end-to-end operating process for reviewing, assigning, updating, and monitoring obligations so implementation aligns with real business workflows. | Ensures the solution supports practical day-to-day compliance operations. |
| Process Readiness | Agree how obligations will transition between statuses (Not Started, In Progress, Overdue) and who is responsible for updating status at each stage. | Provides a clear workflow foundation that any solution option can implement consistently. |
| Reporting Readiness | Agree what dashboards, summaries, audit logs, and management reports will be most useful so reporting design reflects actual decision-making needs. | Aligns reporting outputs with stakeholder expectations and management use. |
| Pilot Readiness | Select a small, representative pilot document set that includes a manageable mix of source types and obligation complexity. | Enables controlled testing and early feedback before broader rollout. |
| Pilot Readiness | Define pilot success measures in advance, such as extraction quality, review effort, user adoption, and reporting usefulness. | Creates a clear basis for evaluating whether the approach is viable before scaling. |
| Operating Model Readiness | Assess the organisation's technical capacity and preferred working style to inform the choice between solution options below. | Ensures the selected delivery model matches the organisation's skills, risk appetite, budget, and long-term operating preferences. |

## Initial Solution Options

- **Readiness Tool** - Use an app to pop up suggestions for actions to take to get ready for full agentic solution.
- **Copilot Prompt Approach - no code** — Uses Microsoft 365 Copilot to extract obligations through structured prompts applied to source documents within the Microsoft ecosystem. This approach requires minimal technical setup and leverages existing Microsoft licensing. It is best suited for organisations that already use Microsoft 365 extensively and prefer a low-code, conversational interface for compliance tasks.
- **SharePoint-Native Solution - no code** — Uses SharePoint lists, libraries, and built-in features such as metadata columns, views, and alerts to manage obligations directly within the existing document management environment. This approach avoids external tooling and keeps all data within the Microsoft 365 tenant. It is best suited for organisations with a mature SharePoint environment that prefer to manage compliance records alongside source documents.
- **Power Automate Workflow - low code** — Uses Microsoft Power Automate to orchestrate document ingestion, obligation extraction, and notification workflows within the Microsoft 365 environment. This approach integrates natively with SharePoint, Outlook, and Teams without requiring custom code. It is best suited for organisations that want a managed, low-code automation layer with built-in scheduling and alerting.
- **Python Script Approach - custom code, rn locally** — Uses a locally run Python application to read source documents, detect obligation language, and export results to Excel. This approach offers full control over extraction logic, runs independently of cloud services, and supports iterative development. It is best suited for organisations with some technical capability that need a lightweight, privacy-focused solution using local storage.
- **Third-Party Platform - custom code** — Uses a dedicated governance, risk, and compliance platform to manage the full obligation lifecycle, including extraction, assignment, tracking, reporting, and audit. This approach provides purpose-built compliance features but introduces additional licensing, integration, and vendor management considerations. It is best suited for organisations with complex regulatory obligations or formalreporting requirements.
- **Fully Agentic Microsoft 365 Solution - highest code and governance complexity** — Uses an AI agent operating within the Microsoft 365 environment to autonomously monitor documents, extract obligations, assign owners, track deadlines, and generate reports with minimal human intervention. This approach offers the highest level of automation but requires careful governance, testing, and oversight. It is best suited for organisations that are ready to adopt autonomous AI workflows and have the governance maturity to manage them.