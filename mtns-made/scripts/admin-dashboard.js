(function(){console.log("Admin dashboard v2 loaded");const h="https://epszwomtxkpjegbjbixr.supabase.co",A="sb_publishable_567NLTP3qU8_ONMFs44eow_WoNrIlCH",_="https://www.mtnsmade.com.au";let N=null,q=null,C=[];class w extends Error{}async function B(){const e=window.$memberstackDom;return(e&&typeof e.getMemberCookie=="function"?await e.getMemberCookie():"")||""}async function g(){return{"Content-Type":"application/json",Authorization:`Bearer ${A}`,apikey:A,"X-Member-Token":await B()}}async function y(e,t){const i=await fetch(e,t);return i.status===401&&window.dispatchEvent(new CustomEvent("mtns:login-expired")),i}async function b(e,t={}){const i=await y(`${h}/functions/v1/admin-data`,{method:"POST",headers:await g(),body:JSON.stringify({action:e,...t})}),a=await i.json().catch(()=>({}));if(i.status===401)throw new w("Staff login required");if(!i.ok)throw new Error(a.error||`admin-data ${e} failed`);return a.data}const W=`
    .admin-dashboard {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      max-width: 1200px;
      margin: 0 auto;
      padding: 32px 24px;
    }

    .admin-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
    }

    .admin-header h1 {
      margin: 0;
      font-size: 24px;
      font-weight: 600;
      color: #1a1a1a;
    }

    .admin-timestamp {
      font-size: 12px;
      color: #888;
    }

    .admin-btn {
      background: #fff;
      color: #1a1a1a;
      border: 1px solid #d0d0d0;
      padding: 8px 16px;
      font-family: inherit;
      font-size: 13px;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.15s;
    }

    .admin-btn:hover {
      background: #1a1a1a;
      color: #fff;
      border-color: #1a1a1a;
    }

    .admin-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .admin-btn.primary {
      background: #1a1a1a;
      color: #fff;
      border-color: #1a1a1a;
    }

    .admin-btn.primary:hover {
      background: #333;
    }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-bottom: 32px;
    }

    .stat-cell {
      background: #fff;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 24px;
      text-align: center;
    }

    .stat-value {
      font-size: 36px;
      font-weight: 600;
      color: #1a1a1a;
      margin-bottom: 4px;
      font-variant-numeric: tabular-nums;
    }

    .stat-label {
      font-size: 12px;
      color: #888;
    }

    .stat-cell.alert .stat-value {
      color: #dc3545;
    }

    .stat-cell.success .stat-value {
      color: #1a1a1a;
    }

    /* Section */
    .admin-section {
      background: #fff;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      margin-bottom: 24px;
      overflow: hidden;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 20px;
      border-bottom: 1px solid #e0e0e0;
    }

    .section-title {
      font-size: 14px;
      font-weight: 600;
      color: #1a1a1a;
      margin: 0;
    }

    .section-badge {
      font-size: 11px;
      padding: 4px 10px;
      border: 1px solid #d0d0d0;
      border-radius: 4px;
      color: #666;
    }

    .section-badge.alert {
      border-color: #dc3545;
      color: #dc3545;
    }

    .section-badge.success {
      border-color: #1a1a1a;
      color: #1a1a1a;
    }

    /* Tabs */
    .tabs-container {
      border-bottom: 1px solid #e0e0e0;
      display: flex;
      padding: 0 8px;
    }

    .tab-btn {
      background: transparent;
      border: none;
      padding: 14px 16px;
      font-family: inherit;
      font-size: 13px;
      color: #888;
      cursor: pointer;
      border-bottom: 2px solid transparent;
      margin-bottom: -1px;
      transition: all 0.15s;
    }

    .tab-btn:hover {
      color: #1a1a1a;
    }

    .tab-btn.active {
      color: #1a1a1a;
      font-weight: 500;
      border-bottom-color: #1a1a1a;
    }

    .tab-content {
      display: none;
    }

    .tab-content.active {
      display: block;
    }

    /* Table */
    .admin-table {
      width: 100%;
      border-collapse: collapse;
    }

    .admin-table th {
      text-align: left;
      padding: 12px 16px;
      font-size: 11px;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #888;
      border-bottom: 1px solid #e0e0e0;
    }

    .admin-table td {
      padding: 14px 16px;
      font-size: 13px;
      color: #333;
      border-bottom: 1px solid #f0f0f0;
    }

    .admin-table tr:hover td {
      background: #fafafa;
    }

    .admin-table .name-cell {
      color: #1a1a1a;
      font-weight: 500;
    }

    .admin-table .email-cell {
      color: #888;
      font-size: 12px;
    }

    .admin-table .time-cell {
      color: #888;
      font-size: 12px;
      font-variant-numeric: tabular-nums;
    }

    /* Status indicators */
    .status {
      display: inline-block;
      font-size: 11px;
      padding: 3px 8px;
      border: 1px solid;
      border-radius: 4px;
    }

    .status.active {
      border-color: #1a1a1a;
      color: #1a1a1a;
    }

    .status.lapsed {
      border-color: #dc3545;
      color: #dc3545;
    }

    .status.synced {
      border-color: #1a1a1a;
      color: #1a1a1a;
    }

    .status.pending {
      border-color: #888;
      color: #888;
    }

    .status.complete {
      border-color: #1a1a1a;
      color: #1a1a1a;
    }

    .status.incomplete {
      border-color: #dc3545;
      color: #dc3545;
    }

    .status.draft {
      border-color: #888;
      color: #888;
    }

    /* Action buttons in table */
    .action-btn {
      background: #fff;
      border: 1px solid #d0d0d0;
      color: #333;
      padding: 6px 12px;
      font-family: inherit;
      font-size: 12px;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.15s;
      text-decoration: none;
      display: inline-block;
    }

    .action-btn:hover {
      background: #1a1a1a;
      color: #fff;
      border-color: #1a1a1a;
    }

    .action-btn.contact-btn {
      background: #1a1a1a;
      color: #fff;
      border-color: #1a1a1a;
    }

    .action-btn.contact-btn:hover {
      background: #333;
    }

    .action-btn.contacted {
      background: #fff;
      color: #888;
      border-color: #d0d0d0;
      cursor: default;
    }

    .action-btn.contacted:hover {
      background: #fff;
      color: #888;
      border-color: #d0d0d0;
    }

    .action-btns {
      display: flex;
      gap: 6px;
      flex-wrap: nowrap;
      align-items: center;
    }

    /* Approve/Reject buttons */
    .action-btn.approve-btn {
      background: #10b981;
      color: #fff;
      border-color: #10b981;
    }

    .action-btn.approve-btn:hover {
      background: #059669;
      border-color: #059669;
    }

    .action-btn.reject-btn {
      background: #ef4444;
      color: #fff;
      border-color: #ef4444;
    }

    .action-btn.reject-btn:hover {
      background: #dc2626;
      border-color: #dc2626;
    }

    .action-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .action-btn.delete-btn {
      background: #fff;
      color: #dc3545;
      border-color: #dc3545;
    }

    .action-btn.delete-btn:hover {
      background: #dc3545;
      color: #fff;
    }

    .action-btn.edit-btn {
      background: #fff;
      color: #0066cc;
      border-color: #0066cc;
    }

    .action-btn.edit-btn:hover {
      background: #0066cc;
      color: #fff;
    }

    .action-btn.preview-btn {
      background: #fff;
      color: #555;
      border-color: #bbb;
    }

    .action-btn.preview-btn:hover {
      background: #555;
      color: #fff;
      border-color: #555;
    }

    /* Event Preview Modal */
    .modal-preview {
      max-width: 680px;
    }

    .event-preview-image {
      width: 100%;
      height: 220px;
      object-fit: cover;
      border-radius: 6px;
      margin-bottom: 20px;
      background: #f0f0f0;
      display: block;
    }

    .preview-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0 24px;
    }

    .preview-field {
      margin-bottom: 16px;
    }

    .preview-label {
      font-size: 11px;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #888;
      margin-bottom: 4px;
    }

    .preview-value {
      font-size: 14px;
      color: #1a1a1a;
      line-height: 1.5;
      word-break: break-word;
    }

    .preview-value a {
      color: #0066cc;
      text-decoration: none;
    }

    .preview-value a:hover {
      text-decoration: underline;
    }

    .type-cell {
      font-size: 12px;
      color: #666;
    }

    /* Empty state */
    .empty-state {
      padding: 48px 24px;
      text-align: center;
      color: #888;
      font-size: 13px;
    }

    /* Loading */
    .admin-loading {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 80px 24px;
      color: #888;
    }

    .loader {
      width: 32px;
      height: 32px;
      border: 2px solid #e0e0e0;
      border-top-color: #1a1a1a;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin-bottom: 16px;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .loading-text {
      font-size: 13px;
      color: #888;
    }

    /* Issues list */
    .issues-list {
      padding: 0;
    }

    .issue-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 20px;
      border-bottom: 1px solid #f0f0f0;
    }

    .issue-item:last-child {
      border-bottom: none;
    }

    .issue-icon {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    .issue-icon.warning {
      background: #f59f00;
    }

    .issue-icon.error {
      background: #dc3545;
    }

    .issue-icon.info {
      background: #888;
    }

    .issue-text {
      flex: 1;
      font-size: 13px;
      color: #333;
    }

    .issue-count {
      font-size: 13px;
      color: #888;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
    }

    /* Missing fields */
    .missing-fields {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin-top: 4px;
    }

    .missing-field {
      font-size: 10px;
      padding: 2px 6px;
      background: #fff;
      color: #dc3545;
      border: 1px solid #dc3545;
      border-radius: 3px;
    }

    /* Activity Feed */
    .activity-feed {
      padding: 0;
    }

    .activity-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 14px 20px;
      border-bottom: 1px solid #f0f0f0;
      transition: background 0.15s;
    }

    .activity-item:last-child {
      border-bottom: none;
    }

    .activity-item:hover {
      background: #fafafa;
    }

    .activity-icon {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      flex-shrink: 0;
      background: #f0f0f0;
      color: #666;
    }

    .activity-icon.profile {
      background: #e3f2fd;
      color: #1976d2;
    }

    .activity-icon.project {
      background: #e8f5e9;
      color: #388e3c;
    }

    .activity-icon.event {
      background: #fff3e0;
      color: #f57c00;
    }

    .activity-icon.canceled {
      background: #ffebee;
      color: #c62828;
    }

    .activity-icon.reactivated {
      background: #e8f5e9;
      color: #2e7d32;
    }

    .activity-icon.signup {
      background: #fff8e1;
      color: #ff8f00;
    }

    .activity-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      flex-shrink: 0;
      overflow: hidden;
      background: #f0f0f0;
    }

    .activity-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .activity-content {
      flex: 1;
      min-width: 0;
    }

    .activity-text {
      font-size: 13px;
      color: #333;
      line-height: 1.4;
    }

    .activity-text strong {
      font-weight: 600;
      color: #1a1a1a;
    }

    .activity-text .entity-name {
      font-style: italic;
      color: #555;
    }

    .activity-meta {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-top: 4px;
    }

    .activity-time {
      font-size: 11px;
      color: #888;
    }

    .activity-action {
      margin-left: auto;
      flex-shrink: 0;
    }

    /* Modal Overlay */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      padding: 24px;
    }

    .modal {
      background: #fff;
      border-radius: 12px;
      width: 100%;
      max-width: 560px;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 20px 40px rgba(0,0,0,0.15);
    }

    .modal-header {
      padding: 20px 24px;
      border-bottom: 1px solid #e0e0e0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .modal-title {
      font-size: 16px;
      font-weight: 600;
      color: #1a1a1a;
      margin: 0;
    }

    .modal-close {
      background: transparent;
      border: none;
      color: #888;
      font-size: 20px;
      cursor: pointer;
      padding: 0;
      line-height: 1;
    }

    .modal-close:hover {
      color: #1a1a1a;
    }

    .modal-body {
      padding: 24px;
    }

    .modal-footer {
      padding: 16px 24px;
      border-top: 1px solid #e0e0e0;
      display: flex;
      gap: 12px;
      justify-content: flex-end;
    }

    /* Form fields in modal */
    .form-field {
      margin-bottom: 20px;
    }

    .form-label {
      display: block;
      font-size: 12px;
      font-weight: 500;
      color: #333;
      margin-bottom: 6px;
    }

    .form-input {
      width: 100%;
      background: #fff;
      border: 1px solid #d0d0d0;
      color: #1a1a1a;
      padding: 10px 12px;
      font-family: inherit;
      font-size: 14px;
      border-radius: 6px;
      box-sizing: border-box;
    }

    .form-input:focus {
      outline: none;
      border-color: #1a1a1a;
    }

    textarea.form-input {
      min-height: 140px;
      resize: vertical;
      line-height: 1.5;
    }

    .form-hint {
      font-size: 11px;
      color: #888;
      margin-top: 4px;
    }

    /* Responsive */
    @media (max-width: 900px) {
      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 600px) {
      .admin-dashboard {
        padding: 16px;
      }

      .stats-grid {
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }

      .stat-cell {
        padding: 16px;
      }

      .stat-value {
        font-size: 28px;
      }

      .admin-table {
        display: block;
        overflow-x: auto;
      }

      .tabs-container {
        overflow-x: auto;
      }
    }

    /* Support Tracker: extends existing .status and .action-btn systems */

    /* Category badges: coloured backgrounds on top of existing .status base */
    .status.member_support  { background: #fff3e0; border-color: #e65100; color: #e65100; }
    .status.website_bug     { background: #fce4ec; border-color: #c62828; color: #c62828; }
    .status.feature_request { background: #e8f5e9; border-color: #2e7d32; color: #2e7d32; }

    /* Task status modifiers: added to existing .status system */
    .status.not_started     { border-color: #bbb; color: #888; }
    .status.in_progress     { border-color: #f57f17; color: #f57f17; }
    .status.feedback_needed { border-color: #1565c0; color: #1565c0; }
    .status.stalled         { border-color: #dc3545; color: #dc3545; }

    /* Hours logged this month */
    .month-hours {
      margin: 0 20px 12px;
      padding: 14px 16px;
      border-radius: 8px;
      border: 1px solid #e0e0e0;
      background: #f9f9f9;
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .month-hours-label {
      font-size: 12px;
      font-weight: 600;
      color: #555;
    }

    .month-hours-total {
      font-size: 13px;
      font-weight: 600;
      color: #1a1a1a;
    }

    /* Support toolbar: two-button layout */
    .support-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 16px 20px;
      flex-wrap: wrap;
    }

    .support-toolbar-actions { display: flex; gap: 8px; align-items: center; }

    .support-stalled-title {
      margin: 0;
      padding: 32px 20px 12px;
      font-size: 14px;
      font-weight: 600;
      color: #1a1a1a;
    }

    /* Archive view */
    .archive-header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 20px;
      border-bottom: 1px solid #e8e8e8;
    }

    .archive-header h4 {
      margin: 0;
      font-size: 14px;
      font-weight: 600;
      color: #1a1a1a;
    }

    .archive-month-grid {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 20px;
    }

    .month-card {
      background: #fff;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 16px;
      cursor: pointer;
      transition: all 0.15s;
    }

    .month-card:hover { border-color: #bbb; background: #fafafa; }

    .month-card.expanded { border-color: #1a1a1a; }

    .month-card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 8px;
    }

    .month-card-name {
      font-size: 14px;
      font-weight: 600;
      color: #1a1a1a;
    }

    .month-card-chevron {
      font-size: 10px;
      color: #aaa;
      transition: transform 0.15s;
    }

    .month-card.expanded .month-card-chevron { transform: rotate(180deg); }

    .month-card-stats {
      display: flex;
      gap: 12px;
      font-size: 12px;
      color: #888;
    }

    .month-card-stat strong { color: #1a1a1a; }

    .month-tasks {
      display: none;
      margin-top: 10px;
      border-top: 1px solid #e8e8e8;
      padding-top: 10px;
    }

    .month-card.expanded .month-tasks { display: block; }

    .month-task-item {
      padding: 6px 0;
      border-bottom: 1px solid #f0f0f0;
      font-size: 12px;
      color: #333;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
    }

    .month-task-item:last-child { border-bottom: none; }

    .month-task-title {
      flex: 1;
      line-height: 1.4;
      cursor: pointer;
    }

    .month-task-title:hover { color: #0066cc; }

    .month-task-meta { color: #aaa; white-space: nowrap; }

    /* Comments */
    .comments-section { margin-top: 16px; }
    .comments-title { font-size: 11px; font-weight: 500; color: #888; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 10px; }
    .comment-item { display: flex; gap: 10px; margin-bottom: 12px; }
    .comment-author-badge {
      background: #1a1a1a; color: #fff; border-radius: 50%;
      width: 26px; height: 26px; display: flex; align-items: center;
      justify-content: center; font-size: 10px; font-weight: 700; flex-shrink: 0;
    }
    .comment-author-badge.staff { background: #6366f1; }
    .comment-body { flex: 1; }
    .comment-meta { font-size: 11px; color: #999; margin-bottom: 3px; }
    .comment-text { font-size: 13px; line-height: 1.5; }
    .comment-input-row { display: flex; gap: 8px; margin-top: 12px; align-items: flex-end; }

    /* Member autocomplete */
    .member-search-wrap { position: relative; }
    .member-suggestions {
      position: absolute; top: 100%; left: 0; right: 0; background: #fff;
      border: 1px solid #e0e0e0; border-top: none; border-radius: 0 0 6px 6px;
      z-index: 100; max-height: 200px; overflow-y: auto;
    }
    .member-suggestion-item { padding: 8px 12px; font-size: 13px; cursor: pointer; }
    .member-suggestion-item:hover { background: #f5f5f5; }

    @media (max-width: 768px) {
      .support-toolbar { flex-direction: column; align-items: flex-start; }
    }
  `;function S(e){if(!e)return"--";const t=new Date(e),a=Math.floor((new Date-t)/1e3);return a<60?"now":a<3600?`${Math.floor(a/60)}m`:a<86400?`${Math.floor(a/3600)}h`:a<604800?`${Math.floor(a/86400)}d`:t.toLocaleDateString("en-AU",{day:"2-digit",month:"short"})}function V(){return new Date().toLocaleString("en-AU",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"}).toUpperCase()}function D(e){const t=[];return e.profile_image_url||t.push("Profile Image"),e.header_image_url||t.push("Header Image"),(!e.bio||e.bio.length<50)&&t.push("Bio"),e.suburb_id||t.push("Location"),t}function J(e,t){const i=e.first_name||e.name||"there",a=t.length>0?`

To complete your profile, you'll need:
${t.map(n=>`- ${n}`).join(`
`)}`:"";return`Hi ${i},

Thanks for being part of MTNS MADE! We noticed your profile isn't quite complete yet.

A complete profile helps other creatives find you in the directory and shows off your amazing work.${a}

Complete your profile here: ${_}/profile/start

Let us know if you need any help!

MTNS MADE Team`}async function P(){const[e,t,i,a,n,s,o,l,r,d,c,p]=await Promise.all([Y(),G(),Q(),Z(),ee(),te(),ae(),oe(),ie(),X(),ne(),K()]);return C=p,{recentMembers:e,memberStats:t,incompleteProfiles:i,failedSignups:a,recentEvents:n,eventStats:s,recentOpportunities:o,opportunityStats:l,recentProjects:r,messageStats:d,recentActivity:c,membershipTypes:p,loadedAt:new Date}}async function Y(){try{return await b("recent-members")||[]}catch(e){if(e instanceof w)throw e;return console.error("Error loading recent members:",e),[]}}async function G(){const e=await b("member-stats").catch(l=>{if(l instanceof w)throw l;return console.error("Error loading member stats:",l),[]}),t=(e==null?void 0:e.length)||0,i=(e==null?void 0:e.filter(l=>l.subscription_status==="active").length)||0,a=(e==null?void 0:e.filter(l=>l.subscription_status==="lapsed").length)||0,n=(e==null?void 0:e.filter(l=>l.profile_complete).length)||0,s=(e==null?void 0:e.filter(l=>l.webflow_id).length)||0,o=(e==null?void 0:e.filter(l=>l.profile_complete&&!l.webflow_id&&l.subscription_status==="active").length)||0;return{total:t,active:i,lapsed:a,complete:n,synced:s,pendingSync:o}}async function K(){const{data:e,error:t}=await N.from("membership_types").select("id, name").order("name");return t?(console.error("Error loading membership types:",t),[]):e||[]}async function X(){try{const e=new Date,t=new Date(e.getFullYear(),e.getMonth(),1).toISOString(),i=await b("message-stats",{month_start:t}),a=i&&i[0]||{};return{total:Number(a.total)||0,unread:Number(a.unread)||0,thisMonth:Number(a.this_month)||0}}catch(e){return console.error("Error loading message stats:",e),{total:0,unread:0,thisMonth:0}}}async function Q(){try{return await b("incomplete-profiles")||[]}catch(e){if(e instanceof w)throw e;return console.error("Error loading incomplete profiles:",e),[]}}async function Z(){try{return await b("failed-signups")||[]}catch(e){if(e instanceof w)throw e;return console.error("Error loading failed signups:",e),[]}}async function ee(){try{return await b("events-recent")}catch(e){if(e instanceof w)throw e;return console.error("Error loading recent events:",e),[]}}async function te(){const e=await b("events-stats").catch(()=>null),t=(e==null?void 0:e.length)||0,i=(e==null?void 0:e.filter(n=>n.is_draft&&!n.is_archived).length)||0,a=(e==null?void 0:e.filter(n=>!n.is_draft&&!n.is_archived).length)||0;return{total:t,pending:i,published:a}}async function ae(){let e;try{e=await b("opportunities-recent")}catch(i){if(i instanceof w)throw i;return console.error("Error loading recent opportunities:",i),[]}const t=[...new Set(e.map(i=>i.memberstack_id).filter(Boolean))];if(t.length>0){const i=await b("names-by-memberstack-id",{ids:t}).catch(()=>null);if(i){const a=Object.fromEntries(i.map(n=>[n.memberstack_id,n]));e.forEach(n=>{const s=a[n.memberstack_id];s&&(n.member_name=[s.first_name,s.last_name].filter(Boolean).join(" ")||s.name||null)})}}return e}async function oe(){const e=await b("opportunities-stats").catch(()=>null),t=(e==null?void 0:e.length)||0,i=(e==null?void 0:e.filter(n=>n.is_draft&&!n.is_archived).length)||0,a=(e==null?void 0:e.filter(n=>!n.is_draft&&!n.is_archived).length)||0;return{total:t,pending:i,published:a}}async function ie(){try{return await b("projects-recent")||[]}catch(e){if(e instanceof w)throw e;return console.error("Error loading recent projects:",e),[]}}async function ne(){let e;try{e=await b("activity-recent")}catch(a){if(a instanceof w)throw a;return console.error("Error loading recent activity:",a),[]}e=e||[];const t=[...new Set(e.filter(a=>a.member_id).map(a=>a.member_id))];let i={};if(t.length>0){const a=await b("names-by-member-id",{ids:t}).catch(()=>null);a&&a.forEach(n=>{i[n.id]={name:n.name||`${n.first_name||""} ${n.last_name||""}`.trim()||"Unknown Member",profile_image_url:n.profile_image_url||null}})}return e.map(a=>{var n,s;return{...a,member_name:a.member_id&&((n=i[a.member_id])==null?void 0:n.name)||"Unknown Member",member_profile_image:a.member_id&&((s=i[a.member_id])==null?void 0:s.profile_image_url)||null}})}function re(e){const t=D(e),i=J(e,t),a=document.createElement("div");a.className="modal-overlay",a.innerHTML=`
      <div class="modal">
        <div class="modal-header">
          <h3 class="modal-title">Contact Member</h3>
          <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
          <div class="form-field">
            <label class="form-label">To</label>
            <input type="text" class="form-input" id="modal-to" value="${e.email||""}" readonly>
          </div>
          <div class="form-field">
            <label class="form-label">Subject</label>
            <input type="text" class="form-input" id="modal-subject" value="Complete your MTNS MADE profile">
          </div>
          <div class="form-field">
            <label class="form-label">Message</label>
            <textarea class="form-input" id="modal-body">${i}</textarea>
            <div class="form-hint">Edit the message above as needed</div>
          </div>
          ${t.length>0?`
            <div class="form-field">
              <label class="form-label">Missing Fields Detected</label>
              <div class="missing-fields">
                ${t.map(s=>`<span class="missing-field">${s}</span>`).join("")}
              </div>
            </div>
          `:""}
        </div>
        <div class="modal-footer">
          <button class="admin-btn" id="modal-cancel">Cancel</button>
          ${e.memberstack_id?'<button class="admin-btn" id="modal-password-reset">Send Password Reset</button>':""}
          <button class="admin-btn primary" id="modal-send">Send Email</button>
        </div>
      </div>
    `,document.body.appendChild(a),a.querySelector(".modal-close").addEventListener("click",()=>a.remove()),a.querySelector("#modal-cancel").addEventListener("click",()=>a.remove()),a.addEventListener("click",s=>{s.target===a&&a.remove()});const n=a.querySelector("#modal-password-reset");n&&n.addEventListener("click",async()=>{if(confirm(`Send a password reset email to ${e.email||e.first_name||"this member"}?`)){n.disabled=!0,n.textContent="Sending...";try{if(!e.email)throw new Error("No email address on file for this member");if(!window.$memberstackDom)throw new Error("Memberstack is not loaded on this page - refresh and try again");await window.$memberstackDom.sendMemberResetPasswordEmail({email:e.email}),alert(`Password reset email sent to ${e.email}.`),n.textContent="Sent"}catch(s){console.error("Password reset error:",s),alert(`Error sending password reset: ${s.message||s}`),n.disabled=!1,n.textContent="Send Password Reset"}}}),a.querySelector("#modal-send").addEventListener("click",async()=>{const s=a.querySelector("#modal-to").value,o=a.querySelector("#modal-subject").value,l=a.querySelector("#modal-body").value;if(!s){alert("No email address available for this member");return}const r=a.querySelector("#modal-send");r.disabled=!0,r.textContent="Sending...";try{const c=await(await y(`${h}/functions/v1/send-email`,{method:"POST",headers:await g(),body:JSON.stringify({to:s,subject:o,text:l,html:l.replace(/\n/g,"<br>")})})).json();if(c.success){await b("mark-reminder-sent",{id:e.id}).catch(u=>console.error("Could not record reminder:",u)),alert("Email sent successfully!"),a.remove();const p=document.querySelector(".dashboard-feed");p&&$(p)}else alert("Failed to send email: "+(c.error||"Unknown error")),r.disabled=!1,r.textContent="Send Email"}catch(d){console.error("Error sending email:",d),alert("Error sending email. Check console for details."),r.disabled=!1,r.textContent="Send Email"}})}function se(e,t,i){var s;const a=((s=C.find(o=>o.id===i))==null?void 0:s.name)||"Not set",n=document.createElement("div");n.className="modal-overlay",n.innerHTML=`
      <div class="modal">
        <div class="modal-header">
          <h3 class="modal-title">Edit Member</h3>
          <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
          <div class="form-field">
            <label class="form-label">Member</label>
            <input type="text" class="form-input" value="${t}" readonly>
          </div>
          <div class="form-field">
            <label class="form-label">Current Type</label>
            <input type="text" class="form-input" value="${a}" readonly>
          </div>
          <div class="form-field">
            <label class="form-label">New Membership Type</label>
            <select class="form-input" id="modal-membership-type">
              <option value="">-- Select New Type --</option>
              ${C.map(o=>`
                <option value="${o.id}" ${o.id===i?"disabled":""}>
                  ${o.name}${o.id===i?" (current)":""}
                </option>
              `).join("")}
            </select>
          </div>
          <div class="form-field">
            <label class="form-label" style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
              <input type="checkbox" id="modal-skip-billing" style="width: auto;">
              <span>Skip billing change (update label only)</span>
            </label>
            <div class="form-hint">If unchecked, this will change their Memberstack plan and Stripe subscription</div>
          </div>
          <div style="background: #fff3cd; border: 1px solid #ffc107; border-radius: 4px; padding: 12px; margin-top: 12px; font-size: 12px;">
            <strong>Warning:</strong> Changing membership type will:
            <ul style="margin: 8px 0 0 16px; padding: 0;">
              <li>Update Memberstack custom field</li>
              <li>Change Stripe subscription (unless skipped)</li>
              <li>Update Supabase database</li>
              <li>Sync changes to Webflow</li>
            </ul>
          </div>
        </div>
        <div class="modal-footer">
          <button class="admin-btn" id="modal-cancel">Cancel</button>
          <button class="admin-btn primary" id="modal-save">Update Membership</button>
        </div>
      </div>
    `,document.body.appendChild(n),n.querySelector(".modal-close").addEventListener("click",()=>n.remove()),n.querySelector("#modal-cancel").addEventListener("click",()=>n.remove()),n.addEventListener("click",o=>{o.target===n&&n.remove()}),n.querySelector("#modal-save").addEventListener("click",async()=>{var p;const o=n.querySelector("#modal-membership-type").value,l=n.querySelector("#modal-skip-billing").checked;if(!o){alert("Please select a new membership type");return}const r=((p=C.find(u=>u.id===o))==null?void 0:p.name)||"Unknown",d=l?`Change ${t}'s type from "${a}" to "${r}"?

This will update the label only (no billing change).`:`Change ${t}'s type from "${a}" to "${r}"?

This WILL change their Stripe subscription and billing.`;if(!confirm(d))return;const c=n.querySelector("#modal-save");c.disabled=!0,c.textContent="Updating Memberstack...";try{const u=await y(`${h}/functions/v1/admin-update-member`,{method:"POST",headers:await g(),body:JSON.stringify({memberId:e,newMembershipTypeId:o,skipPlanChange:l})}),f=await u.json();if(!u.ok)throw new Error(f.error||"Update failed");let v=`Membership type updated!

${f.change.from} → ${f.change.to}`;f.results.warnings&&f.results.warnings.length>0&&(v+=`

Warnings:
- ${f.results.warnings.join(`
- `)}`),alert(v),n.remove();const x=document.querySelector(".dashboard-feed");x&&$(x)}catch(u){console.error("Error updating membership type:",u),alert("Error updating membership type: "+u.message),c.disabled=!1,c.textContent="Update Membership"}})}const le={job:"Job / Employment",commission:"Commission",collaboration:"Collaboration","call-for-entries":"Call for Entries",residency:"Residency / Fellowship",volunteer:"Volunteer"};function de(){const e=document.createElement("div");e.className="modal-overlay",e.innerHTML=`
      <div class="modal">
        <div class="modal-header">
          <h3 class="modal-title">New Opportunity</h3>
          <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
          <div class="form-field">
            <label class="form-label">Title *</label>
            <input type="text" class="form-input" id="modal-opp-name">
          </div>
          <div class="form-field">
            <label class="form-label">Type *</label>
            <select class="form-input" id="modal-opp-type">
              <option value="">-- Select Type --</option>
              ${Object.entries(le).map(([t,i])=>`
                <option value="${t}">${i}</option>
              `).join("")}
            </select>
          </div>
          <div class="form-field">
            <label class="form-label">Organization</label>
            <input type="text" class="form-input" id="modal-opp-org">
          </div>
          <div class="form-field">
            <label class="form-label">Contact Name</label>
            <input type="text" class="form-input" id="modal-opp-contact-name">
          </div>
          <div class="form-field">
            <label class="form-label">Contact Email</label>
            <input type="email" class="form-input" id="modal-opp-contact-email">
          </div>
          <div class="form-field">
            <label class="form-label">Description</label>
            <textarea class="form-input" id="modal-opp-description" rows="4"></textarea>
          </div>
          <div class="form-field">
            <label class="form-label">Criteria / How to Apply</label>
            <textarea class="form-input" id="modal-opp-criteria" rows="4"></textarea>
          </div>
          <div class="form-field">
            <label class="form-label">More Info URL</label>
            <input type="url" class="form-input" id="modal-opp-url">
          </div>
          <div class="form-field">
            <label class="form-label">Closing Date</label>
            <input type="date" class="form-input" id="modal-opp-closing-date">
          </div>
        </div>
        <div class="modal-footer">
          <button class="admin-btn" id="modal-cancel">Cancel</button>
          <button class="admin-btn primary" id="modal-save">Create & Publish</button>
        </div>
      </div>
    `,document.body.appendChild(e),e.querySelector(".modal-close").addEventListener("click",()=>e.remove()),e.querySelector("#modal-cancel").addEventListener("click",()=>e.remove()),e.addEventListener("click",t=>{t.target===e&&e.remove()}),e.querySelector("#modal-save").addEventListener("click",async()=>{const t=e.querySelector("#modal-opp-name").value.trim(),i=e.querySelector("#modal-opp-type").value;if(!t||!i){alert("Title and Type are required.");return}const a=e.querySelector("#modal-save");a.disabled=!0,a.textContent="Creating...";try{const n={name:t,opportunity_type:i,organization:e.querySelector("#modal-opp-org").value.trim()||null,contact_name:e.querySelector("#modal-opp-contact-name").value.trim()||null,member_contact_email:e.querySelector("#modal-opp-contact-email").value.trim()||null,description:e.querySelector("#modal-opp-description").value.trim()||null,criteria:e.querySelector("#modal-opp-criteria").value.trim()||null,opportunity_url:e.querySelector("#modal-opp-url").value.trim()||null,closing_date:e.querySelector("#modal-opp-closing-date").value||null},s=await b("opportunity-create",{fields:n});a.textContent="Publishing...";const l=await(await y(`${h}/functions/v1/manage-opportunity`,{method:"POST",headers:await g(),body:JSON.stringify({opportunityId:s.id,action:"approve"})})).json();if(!l.success)throw new Error(l.error||"Failed to publish");alert(`"${t}" has been created and published.`),e.remove(),$(document.querySelector(".dashboard-feed"))}catch(n){console.error("Error creating opportunity:",n),alert("Error creating opportunity: "+n.message),a.disabled=!1,a.textContent="Create & Publish"}})}async function ce(e){const t=document.createElement("div");t.className="modal-overlay",t.innerHTML=`
      <div class="modal modal-preview">
        <div class="modal-header">
          <h3 class="modal-title">Event Preview</h3>
          <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
          <div class="admin-loading" style="padding: 40px 0;">
            <div class="loader"></div>
          </div>
        </div>
      </div>
    `,document.body.appendChild(t),t.querySelector(".modal-close").addEventListener("click",()=>t.remove()),t.addEventListener("click",o=>{o.target===t&&t.remove()});let i=null,a=null;try{i=await b("event-get",{id:e})}catch(o){a=o}if(a||!i){t.querySelector(".modal-body").innerHTML='<div style="padding: 24px; color: #dc3545;">Failed to load event details.</div>';return}const n=o=>o?new Date(o).toLocaleDateString("en-AU",{weekday:"long",day:"numeric",month:"long",year:"numeric"}):"--",s=[i.location_name,i.location_address].filter(Boolean).join(", ")||"--";t.querySelector(".modal-title").textContent=i.name||"Event Preview",t.querySelector(".modal-body").innerHTML=`
      ${i.feature_image_url?`<img src="${i.feature_image_url}" class="event-preview-image" alt="${i.name}">`:""}
      <div class="preview-grid">
        <div class="preview-field">
          <div class="preview-label">Start</div>
          <div class="preview-value">${n(i.date_start)}</div>
        </div>
        <div class="preview-field">
          <div class="preview-label">End</div>
          <div class="preview-value">${n(i.date_end)}</div>
        </div>
      </div>
      <div class="preview-field">
        <div class="preview-label">Location</div>
        <div class="preview-value">${s}</div>
      </div>
      <div class="preview-field">
        <div class="preview-label">Description</div>
        <div class="preview-value">${i.description||"--"}</div>
      </div>
      <div class="preview-field">
        <div class="preview-label">RSVP / Tickets</div>
        <div class="preview-value">${i.rsvp_link?`<a href="${i.rsvp_link}" target="_blank">${i.rsvp_link}</a>`:"--"}</div>
      </div>
      <div class="preview-field">
        <div class="preview-label">Submitted by</div>
        <div class="preview-value">${i.member_contact_email||"--"}</div>
      </div>
    `}async function pe(e){const t=document.createElement("div");t.className="modal-overlay",t.innerHTML=`
      <div class="modal modal-preview">
        <div class="modal-header">
          <h3 class="modal-title">Opportunity Preview</h3>
          <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
          <div class="admin-loading" style="padding: 40px 0;">
            <div class="loader"></div>
          </div>
        </div>
      </div>
    `,document.body.appendChild(t),t.querySelector(".modal-close").addEventListener("click",()=>t.remove()),t.addEventListener("click",s=>{s.target===t&&t.remove()});let i=null,a=null;try{i=await b("opportunity-get",{id:e})}catch(s){a=s}if(a||!i){t.querySelector(".modal-body").innerHTML='<div style="padding: 24px; color: #dc3545;">Failed to load opportunity details.</div>';return}const n=s=>s?new Date(s).toLocaleDateString("en-AU",{day:"numeric",month:"long",year:"numeric"}):"--";t.querySelector(".modal-title").textContent=i.name||"Opportunity Preview",t.querySelector(".modal-body").innerHTML=`
      <div class="preview-grid">
        <div class="preview-field">
          <div class="preview-label">Type</div>
          <div class="preview-value">${i.opportunity_type||"--"}</div>
        </div>
        <div class="preview-field">
          <div class="preview-label">Closes</div>
          <div class="preview-value">${n(i.closing_date)}</div>
        </div>
      </div>
      <div class="preview-field">
        <div class="preview-label">Organisation</div>
        <div class="preview-value">${i.organization||"--"}</div>
      </div>
      <div class="preview-field">
        <div class="preview-label">Description</div>
        <div class="preview-value">${i.description||"--"}</div>
      </div>
      <div class="preview-field">
        <div class="preview-label">How to Apply</div>
        <div class="preview-value">${i.how_to_apply||"--"}</div>
      </div>
      <div class="preview-field">
        <div class="preview-label">URL</div>
        <div class="preview-value">${i.opportunity_url?`<a href="${i.opportunity_url}" target="_blank">${i.opportunity_url}</a>`:"--"}</div>
      </div>
      <div class="preview-field">
        <div class="preview-label">Remote</div>
        <div class="preview-value">${i.is_remote?"Yes":"No"}</div>
      </div>
      <div class="preview-field">
        <div class="preview-label">Submitted by</div>
        <div class="preview-value">${i.member_name||i.member_contact_email||"--"}</div>
      </div>
    `}function I(e,t){var s;const i=t.incompleteProfiles.length,a=t.eventStats.pending,n=t.opportunityStats.pending;e.innerHTML=`
      <div class="admin-dashboard">
        <div class="admin-header">
          <h1>MTNS MADE // System Dashboard</h1>
          <div style="display: flex; align-items: center; gap: 16px;">
            <span class="admin-timestamp">Updated: ${V()}</span>
            <button class="admin-btn" id="refresh-btn">Refresh</button>
          </div>
        </div>

        <!-- Stats Grid -->
        <div class="stats-grid">
          <div class="stat-cell">
            <div class="stat-value">${t.memberStats.total}</div>
            <div class="stat-label">Total Members</div>
          </div>
          <div class="stat-cell success">
            <div class="stat-value">${t.memberStats.active}</div>
            <div class="stat-label">Active</div>
          </div>
          <div class="stat-cell ${i>5?"alert":""}">
            <div class="stat-value">${t.memberStats.complete}/${t.memberStats.total}</div>
            <div class="stat-label">Profiles Complete</div>
          </div>
          <div class="stat-cell">
            <div class="stat-value">${t.messageStats.thisMonth}</div>
            <div class="stat-label">Messages This Month</div>
          </div>
        </div>

        <!-- Issues Section -->
        ${me(t)}

        <!-- Activity Tabs -->
        <div class="admin-section">
          <div class="tabs-container">
            <button class="tab-btn active" data-tab="activity">Activity</button>
            <button class="tab-btn" data-tab="members">Recent Members</button>
            <button class="tab-btn" data-tab="incomplete">Incomplete (${i})</button>
            <button class="tab-btn" data-tab="failed">Failed Signups (${t.failedSignups.length})</button>
            <button class="tab-btn" data-tab="events">Events ${a>0?`(${a})`:""}</button>
            <button class="tab-btn" data-tab="opportunities">Opportunities ${n>0?`(${n})`:""}</button>
            <button class="tab-btn" data-tab="projects">Projects</button>
            <button class="tab-btn" data-tab="support">Support</button>
            <button class="tab-btn" data-tab="sop">SOPs</button>
          </div>

          <div class="tab-content active" id="tab-activity">
            ${ye(t.recentActivity)}
          </div>

          <div class="tab-content" id="tab-members">
            ${ue(t.recentMembers)}
          </div>

          <div class="tab-content" id="tab-incomplete">
            ${be(t.incompleteProfiles)}
          </div>

          <div class="tab-content" id="tab-failed">
            ${fe(t.failedSignups)}
          </div>

          <div class="tab-content" id="tab-events">
            ${ve(t.recentEvents,t.eventStats)}
          </div>

          <div class="tab-content" id="tab-opportunities">
            ${he(t.recentOpportunities,t.opportunityStats)}
          </div>

          <div class="tab-content" id="tab-projects">
            ${ge(t.recentProjects)}
          </div>

          <div class="tab-content" id="tab-support">
            <div id="support-tracker-root">Loading...</div>
          </div>

          <div class="tab-content" id="tab-sop">
            <div id="sop-root">Loading...</div>
          </div>
        </div>
      </div>
    `,e.querySelectorAll(".tab-btn").forEach(o=>{o.addEventListener("click",()=>{e.querySelectorAll(".tab-btn").forEach(l=>l.classList.remove("active")),e.querySelectorAll(".tab-content").forEach(l=>l.classList.remove("active")),o.classList.add("active"),e.querySelector(`#tab-${o.dataset.tab}`).classList.add("active"),o.dataset.tab==="support"&&k(),o.dataset.tab==="sop"&&_e()})}),e.querySelector("#refresh-btn").addEventListener("click",()=>$(e)),e.querySelectorAll(".contact-btn").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.memberId,r=t.incompleteProfiles.find(d=>d.id===l)||t.recentMembers.find(d=>d.id===l)||t.failedSignups.find(d=>d.id===l);r&&re(r)})}),e.querySelectorAll(".approve-btn").forEach(o=>{o.addEventListener("click",async()=>{const l=o.dataset.eventId,r=o.dataset.eventName;if(confirm(`Approve event "${r}"?

This will publish the event and notify the member.`)){o.disabled=!0,o.textContent="Approving...";try{const c=await(await y(`${h}/functions/v1/manage-event`,{method:"POST",headers:await g(),body:JSON.stringify({eventId:l,action:"approve"})})).json();c.success?(alert(`Event "${r}" has been approved!

The member will be notified and the event will sync to Webflow.`),$(e)):(alert(`Failed to approve event: ${c.error}`),o.disabled=!1,o.textContent="Approve")}catch(d){console.error("Approve error:",d),alert("Error approving event. Please try again."),o.disabled=!1,o.textContent="Approve"}}})}),e.querySelectorAll(".reject-btn").forEach(o=>{o.addEventListener("click",async()=>{const l=o.dataset.eventId,r=o.dataset.eventName,d=prompt(`Reject event "${r}"?

Optionally enter a reason (or leave blank):`);if(d!==null){o.disabled=!0,o.textContent="Rejecting...";try{const p=await(await y(`${h}/functions/v1/manage-event`,{method:"POST",headers:await g(),body:JSON.stringify({eventId:l,action:"reject",rejectionReason:d||void 0})})).json();p.success?(alert(`Event "${r}" has been rejected.

The member will be notified.`),$(e)):(alert(`Failed to reject event: ${p.error}`),o.disabled=!1,o.textContent="Reject")}catch(c){console.error("Reject error:",c),alert("Error rejecting event. Please try again."),o.disabled=!1,o.textContent="Reject"}}})}),e.querySelectorAll(".preview-btn").forEach(o=>{o.addEventListener("click",()=>{ce(o.dataset.eventId)})}),(s=e.querySelector("#new-opportunity-btn"))==null||s.addEventListener("click",()=>{de()}),e.querySelectorAll(".preview-opp-btn").forEach(o=>{o.addEventListener("click",()=>{pe(o.dataset.oppId)})}),e.querySelectorAll(".approve-opp-btn").forEach(o=>{o.addEventListener("click",async()=>{const l=o.dataset.oppId,r=o.dataset.oppName;if(confirm(`Approve opportunity "${r}"?

This will publish it and notify the member.`)){o.disabled=!0,o.textContent="Approving...";try{const c=await(await y(`${h}/functions/v1/manage-opportunity`,{method:"POST",headers:await g(),body:JSON.stringify({opportunityId:l,action:"approve"})})).json();c.success?(alert(`Opportunity "${r}" has been approved!

The member will be notified.`),$(e)):(alert(`Failed to approve opportunity: ${c.error}`),o.disabled=!1,o.textContent="Approve")}catch(d){console.error("Opportunity approve error:",d),alert("Error approving opportunity. Please try again."),o.disabled=!1,o.textContent="Approve"}}})}),e.querySelectorAll(".reject-opp-btn").forEach(o=>{o.addEventListener("click",async()=>{const l=o.dataset.oppId,r=o.dataset.oppName,d=prompt(`Reject opportunity "${r}"?

Optionally enter a reason (or leave blank):`);if(d!==null){o.disabled=!0,o.textContent="Rejecting...";try{const p=await(await y(`${h}/functions/v1/manage-opportunity`,{method:"POST",headers:await g(),body:JSON.stringify({opportunityId:l,action:"reject",rejectionReason:d||void 0})})).json();p.success?(alert(`Opportunity "${r}" has been rejected.

The member will be notified.`),$(e)):(alert(`Failed to reject opportunity: ${p.error}`),o.disabled=!1,o.textContent="Reject")}catch(c){console.error("Opportunity reject error:",c),alert("Error rejecting opportunity. Please try again."),o.disabled=!1,o.textContent="Reject"}}})}),e.querySelectorAll(".edit-btn").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.memberId,r=o.dataset.memberName,d=o.dataset.currentType;se(l,r,d)})}),e.querySelectorAll(".delete-btn").forEach(o=>{o.addEventListener("click",async()=>{const l=o.dataset.memberId,r=o.dataset.memberName;if(confirm(`Delete "${r}"?

This will remove them from the dashboard and Webflow directory. This action cannot be undone.`)){o.disabled=!0,o.textContent="Deleting...";try{await b("soft-delete-member",{id:l}),alert(`"${r}" has been deleted.`),$(e)}catch(d){console.error("Delete error:",d),alert("Error deleting member. Please try again."),o.disabled=!1,o.textContent="Delete"}}})}),e.querySelectorAll(".delete-project-btn").forEach(o=>{o.addEventListener("click",async()=>{const l=o.dataset.projectId,r=o.dataset.projectName;if(confirm(`Delete project "${r}"?

This will remove it from Webflow and the directory. This cannot be undone.`)){o.disabled=!0,o.textContent="Deleting...";try{const c=await(await y(`${h}/functions/v1/admin-tools`,{method:"POST",headers:await g(),body:JSON.stringify({action:"delete-project",projectId:l})})).json();c.success?(alert(`Project "${r}" has been deleted.`),$(e)):(alert(`Failed to delete project: ${c.error}`),o.disabled=!1,o.textContent="Delete")}catch(d){console.error("Delete project error:",d),alert("Error deleting project. Please try again."),o.disabled=!1,o.textContent="Delete"}}})}),e.querySelectorAll(".delete-opp-btn").forEach(o=>{o.addEventListener("click",async()=>{const l=o.dataset.oppId,r=o.dataset.oppName;if(confirm(`Delete "${r}"?

This will remove it from the site. This cannot be undone.`)){o.disabled=!0,o.textContent="Deleting...";try{const c=await(await y(`${h}/functions/v1/admin-tools`,{method:"POST",headers:await g(),body:JSON.stringify({action:"delete-opportunity",opportunityId:l})})).json();c.success?(alert(`"${r}" has been deleted.`),$(e)):(alert(`Failed to delete: ${c.error}`),o.disabled=!1,o.textContent="Delete")}catch(d){console.error("Delete opportunity error:",d),alert("Error deleting opportunity. Please try again."),o.disabled=!1,o.textContent="Delete"}}})})}function me(e){const t=[];e.memberStats.pendingSync>0&&t.push({type:"warning",text:"Members pending Webflow sync",count:e.memberStats.pendingSync});const i=e.incompleteProfiles.filter(a=>(Date.now()-new Date(a.created_at))/864e5>7&&!a.profile_reminder_sent_at);return i.length>0&&t.push({type:"info",text:"Incomplete profiles (7+ days, no reminder sent)",count:i.length}),e.eventStats.pending>0&&t.push({type:"info",text:"Events pending review",count:e.eventStats.pending}),e.opportunityStats.pending>0&&t.push({type:"info",text:"Opportunities pending review",count:e.opportunityStats.pending}),e.memberStats.lapsed>0&&t.push({type:"error",text:"Lapsed subscriptions",count:e.memberStats.lapsed}),t.length===0?`
        <div class="admin-section">
          <div class="section-header">
            <h2 class="section-title">System Status</h2>
            <span class="section-badge success">All Systems Nominal</span>
          </div>
          <div class="empty-state">No issues detected</div>
        </div>
      `:`
      <div class="admin-section">
        <div class="section-header">
          <h2 class="section-title">Attention Required</h2>
          <span class="section-badge alert">${t.length} Issue${t.length>1?"s":""}</span>
        </div>
        <div class="issues-list">
          ${t.map(a=>`
            <div class="issue-item">
              <div class="issue-icon ${a.type}"></div>
              <div class="issue-text">${a.text}</div>
              <div class="issue-count">${a.count}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `}function ue(e){return e.length===0?'<div class="empty-state">No members found</div>':`
      <table class="admin-table">
        <thead>
          <tr>
            <th>Member</th>
            <th>Type</th>
            <th>Status</th>
            <th>Profile</th>
            <th>Joined</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${e.map(t=>{var i;return`
            <tr>
              <td>
                <div class="name-cell">${t.name||t.first_name||"No name"}</div>
                <div class="email-cell">${t.email||"--"}</div>
              </td>
              <td>
                <span class="type-cell">${((i=t.membership_types)==null?void 0:i.name)||"Not set"}</span>
              </td>
              <td>
                <span class="status ${t.subscription_status||"active"}">
                  ${t.subscription_status||"active"}
                </span>
              </td>
              <td>
                <span class="status ${t.profile_complete?"complete":"incomplete"}">
                  ${t.profile_complete?"Complete":"Incomplete"}
                </span>
              </td>
              <td class="time-cell">${S(t.created_at)}</td>
              <td>
                <div class="action-btns">
                  <button class="action-btn edit-btn" data-member-id="${t.id}" data-member-name="${t.name||t.first_name||"this member"}" data-current-type="${t.membership_type_id||""}">Edit</button>
                  ${t.webflow_id&&t.slug?`
                    <a href="${_}/members/${t.slug}" target="_blank" class="action-btn view-btn">View</a>
                  `:""}
                  <button class="action-btn delete-btn" data-member-id="${t.id}" data-member-name="${t.name||t.first_name||"this member"}">Delete</button>
                </div>
              </td>
            </tr>
          `}).join("")}
        </tbody>
      </table>
    `}function be(e){return e.length===0?'<div class="empty-state">All active members have complete profiles</div>':`
      <table class="admin-table">
        <thead>
          <tr>
            <th>Member</th>
            <th>Missing</th>
            <th>Reminder</th>
            <th>Joined</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${e.map(t=>{const i=D(t);return`
              <tr>
                <td>
                  <div class="name-cell">${t.name||t.first_name||"No name"}</div>
                  <div class="email-cell">${t.email||"--"}</div>
                </td>
                <td>
                  <div class="missing-fields">
                    ${i.slice(0,3).map(a=>`<span class="missing-field">${a}</span>`).join("")}
                    ${i.length>3?`<span class="missing-field">+${i.length-3}</span>`:""}
                  </div>
                </td>
                <td class="time-cell">
                  ${t.profile_reminder_sent_at?S(t.profile_reminder_sent_at):"--"}
                </td>
                <td class="time-cell">${S(t.created_at)}</td>
                <td>
                  <div class="action-btns">
                    ${t.profile_reminder_sent_at?`
                      <button class="action-btn contacted" disabled>Contacted</button>
                    `:`
                      <button class="action-btn contact-btn" data-member-id="${t.id}">Contact</button>
                    `}
                    ${t.webflow_id&&t.slug?`
                      <a href="${_}/members/${t.slug}" target="_blank" class="action-btn">View</a>
                    `:""}
                  </div>
                </td>
              </tr>
            `}).join("")}
        </tbody>
      </table>
    `}function fe(e){return e.length===0?'<div class="empty-state">No failed signups found</div>':`
      <div style="padding: 12px 16px; border-bottom: 1px solid #e0e0e0; font-size: 12px; color: #666;">
        Members who started signup but never completed payment (not active, not lapsed)
      </div>
      <table class="admin-table">
        <thead>
          <tr>
            <th>Member</th>
            <th>Status</th>
            <th>Started</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${e.map(t=>`
            <tr>
              <td>
                <div class="name-cell">${t.name||t.first_name||"No name"}</div>
                <div class="email-cell">${t.email||"--"}</div>
              </td>
              <td>
                <span class="status pending">
                  ${t.subscription_status||"no status"}
                </span>
              </td>
              <td class="time-cell">${S(t.created_at)}</td>
              <td>
                <div class="action-btns">
                  ${t.profile_reminder_sent_at?`
                    <button class="action-btn contacted" disabled>Contacted</button>
                  `:`
                    <button class="action-btn contact-btn" data-member-id="${t.id}">Contact</button>
                  `}
                  <button class="action-btn delete-btn" data-member-id="${t.id}" data-member-name="${t.name||t.first_name||"this member"}">Delete</button>
                </div>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `}function ve(e,t){return`
      <div style="padding: 12px 16px; border-bottom: 1px solid #e0e0e0; font-size: 11px; color: #666;">
        <span style="margin-right: 24px;"><strong style="color: #f59f00;">${t.pending}</strong> Pending</span>
        <span><strong style="color: #1a1a1a;">${t.published}</strong> Published</span>
      </div>
      ${e.length===0?'<div class="empty-state">No events found</div>':`
        <table class="admin-table">
          <thead>
            <tr>
              <th>Event</th>
              <th>Status</th>
              <th>Webflow</th>
              <th>Created</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${e.map(i=>{let a="draft";return i.is_archived?a="archived":i.is_draft?a="pending":a="published",`
                <tr>
                  <td>
                    <div class="name-cell">${i.name||"Untitled"}</div>
                    <div class="email-cell">${i.member_contact_email||"--"}</div>
                  </td>
                  <td>
                    <span class="status ${a==="published"?"complete":a==="pending"?"pending":"draft"}">
                      ${a}
                    </span>
                  </td>
                  <td>
                    <span class="status ${i.webflow_id?"synced":"pending"}">
                      ${i.webflow_id?"Synced":"--"}
                    </span>
                  </td>
                  <td class="time-cell">${S(i.created_at)}</td>
                  <td>
                    <div class="action-btns">
                      ${a==="pending"?`
                        <button class="action-btn preview-btn" data-event-id="${i.id}">Preview</button>
                        <button class="action-btn approve-btn" data-event-id="${i.id}" data-event-name="${i.name}">Approve</button>
                        <button class="action-btn reject-btn" data-event-id="${i.id}" data-event-name="${i.name}">Reject</button>
                      `:""}
                      ${i.webflow_id&&i.slug?`
                        <a href="${_}/event/${i.slug}" target="_blank" class="action-btn view-btn">View</a>
                      `:""}
                    </div>
                  </td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      `}
    `}function he(e,t){return`
      <div style="padding: 12px 16px; border-bottom: 1px solid #e0e0e0; font-size: 11px; color: #666; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <span style="margin-right: 24px;"><strong style="color: #f59f00;">${t.pending}</strong> Pending</span>
          <span><strong style="color: #1a1a1a;">${t.published}</strong> Published</span>
        </div>
        <button class="admin-btn primary" id="new-opportunity-btn">+ New Opportunity</button>
      </div>
      ${e.length===0?'<div class="empty-state">No opportunities found</div>':`
        <table class="admin-table">
          <thead>
            <tr>
              <th>Opportunity</th>
              <th>Type</th>
              <th>Status</th>
              <th>Created</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${e.map(i=>{let a="draft";return i.is_archived?a="archived":i.is_draft?a="pending":a="published",`
                <tr>
                  <td>
                    <div class="name-cell">${i.name||"Untitled"}</div>
                    <div class="email-cell">${i.member_contact_email||"--"}</div>
                  </td>
                  <td>
                    <span class="type-cell">${i.opportunity_type||"--"}</span>
                  </td>
                  <td>
                    <span class="status ${a==="published"?"complete":a==="pending"?"pending":"draft"}">
                      ${a}
                    </span>
                  </td>
                  <td class="time-cell">${S(i.created_at)}</td>
                  <td>
                    <div class="action-btns">
                      ${a==="pending"?`
                        <button class="action-btn preview-opp-btn" data-opp-id="${i.id}">Preview</button>
                        <button class="action-btn approve-opp-btn" data-opp-id="${i.id}" data-opp-name="${i.name}">Approve</button>
                        <button class="action-btn reject-opp-btn" data-opp-id="${i.id}" data-opp-name="${i.name}">Reject</button>
                      `:""}
                      ${i.webflow_id&&i.slug?`
                        <a href="${_}/opportunities/${i.slug}" target="_blank" class="action-btn view-btn">View</a>
                      `:""}
                      <button class="action-btn delete-opp-btn" data-opp-id="${i.id}" data-opp-name="${m(i.name||"this opportunity")}" style="color:#dc3545;border-color:#dc3545;">Delete</button>
                    </div>
                  </td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      `}
    `}function ge(e){return e.length===0?'<div class="empty-state">No projects found</div>':`
      <table class="admin-table">
        <thead>
          <tr>
            <th>Project</th>
            <th>Webflow</th>
            <th>Updated</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${e.map(t=>`
            <tr>
              <td>
                <div class="name-cell">${t.name||"Untitled"}</div>
              </td>
              <td>
                <span class="status ${t.webflow_id?"synced":"pending"}">
                  ${t.webflow_id?"Synced":"Pending"}
                </span>
              </td>
              <td class="time-cell">${S(t.updated_at)}</td>
              <td>
                <div class="action-btns">
                  ${t.webflow_id&&t.slug?`
                    <a href="${_}/projects/${t.slug}" target="_blank" class="action-btn view-btn">View</a>
                  `:""}
                  <button class="action-btn delete-project-btn" data-project-id="${t.id}" data-project-name="${(t.name||"this project").replace(/"/g,"&quot;")}">Delete</button>
                </div>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `}function ye(e){if(!e||e.length===0)return'<div class="empty-state">No recent activity</div>';const t=a=>a==="member_signup"?{class:"signup",icon:"🎉"}:a==="profile_update"?{class:"profile",icon:"👤"}:a.startsWith("project_")?{class:"project",icon:"📁"}:a.startsWith("event_")?{class:"event",icon:"📅"}:a.startsWith("opportunity_")?{class:"event",icon:"💼"}:a==="subscription_canceled"?{class:"canceled",icon:"🚫"}:a==="subscription_reactivated"?{class:"reactivated",icon:"✅"}:{class:"",icon:"📝"},i=a=>a.activity_type==="member_signup"?null:a.entity_webflow_url?a.entity_webflow_url:a.member_webflow_url?a.member_webflow_url:null;return`
      <div class="activity-feed">
        ${e.map(a=>{const n=t(a.activity_type),s=i(a);return`
            <div class="activity-item">
              ${a.member_profile_image?`
                <div class="activity-avatar">
                  <img src="${a.member_profile_image}" alt="${a.member_name}">
                </div>
              `:`
                <div class="activity-icon ${n.class}">${n.icon}</div>
              `}
              <div class="activity-content">
                <div class="activity-text">
                  <strong>${a.member_name}</strong> ${a.description}
                </div>
                <div class="activity-meta">
                  <span class="activity-time">${S(a.created_at)}</span>
                </div>
              </div>
              <div class="activity-action">
                ${s?`
                  <a href="${s}" target="_blank" class="action-btn">View</a>
                `:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `}const L={member_support:"Member Support",website_bug:"Website Bug",feature_request:"Feature Request"},O={not_started:"Not Started",in_progress:"In Progress",feedback_needed:"Feedback Needed",complete:"Complete",stalled:"Stalled"};let z="main";const xe=new Set(["not_started","in_progress","feedback_needed"]);async function we(){let e;try{e=await b("support-tasks-list")}catch(t){if(t instanceof w)throw t;return console.error("loadSupportTasks:",t),[]}return(e||[]).forEach(t=>{var i;return(i=t.support_task_comments)==null?void 0:i.sort((a,n)=>new Date(a.created_at)-new Date(n.created_at))}),e||[]}function $e(e){const t=new Date,i=e.filter(n=>{const s=new Date(n.created_at);return s.getFullYear()===t.getFullYear()&&s.getMonth()===t.getMonth()}).reduce((n,s)=>n+(parseFloat(s.hours)||0),0),a=document.createElement("div");return a.className="month-hours",a.innerHTML=`
      <div class="month-hours-label">Hours logged in ${t.toLocaleDateString("en-AU",{month:"long"})}</div>
      <div class="month-hours-total">${i%1===0?i:i.toFixed(1)}h</div>
    `,a}async function k(){const e=document.getElementById("support-tracker-root");if(!e)return;e.innerHTML='<div style="padding:20px;color:#888;font-size:13px;">Loading...</div>';const t=await we();Se(e,t)}async function _e(){const e=document.getElementById("sop-root");if(!e)return;e.innerHTML='<div style="padding:20px;color:#888;font-size:13px;">Loading...</div>';let t=null,i=null;try{t=await b("sops-list")}catch(a){i=a}if(i){e.innerHTML=`<div class="empty-state" style="padding:40px 20px;">Error loading SOPs: ${m(i.message)}</div>`;return}if(!t||t.length===0){e.innerHTML='<div class="empty-state" style="padding:40px 20px;">No SOPs yet.</div>';return}e.innerHTML=t.map(a=>`
      <div class="admin-section" style="margin-bottom:16px;border:1px solid #eee;border-radius:8px;padding:20px;">
        <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:12px;">
          <h3 style="margin:0;font-size:16px;">${m(a.title)}</h3>
          ${a.category?`<span class="status" style="font-size:10px;padding:2px 8px;">${m(a.category)}</span>`:""}
        </div>
        <div style="font-size:13px;line-height:1.6;color:#333;white-space:pre-wrap;">${m(a.content)}</div>
      </div>
    `).join("")}function Se(e,t){var a,n;const i=z==="archive";if(e.innerHTML=`
      <div class="support-toolbar">
        <div class="support-toolbar-actions">
          <button class="admin-btn primary" id="new-task-btn">+ New Task</button>
          <button class="admin-btn ${i?"primary":""}" id="archive-view-btn">Archive</button>
        </div>
        ${i?'<span style="font-size:12px;color:#888;">Completed tasks</span>':'<span style="font-size:12px;color:#888;">Active tasks</span>'}
      </div>
    `,e.appendChild($e(t)),i)ke(e,t.filter(s=>s.status==="complete"));else{const s=t.filter(d=>xe.has(d.status)),o=t.filter(d=>d.status==="stalled"),l=d=>`<table class="admin-table">
            <thead>
              <tr>
                <th>Category</th>
                <th>Date</th>
                <th>Task</th>
                <th>Member</th>
                <th>Status</th>
                <th>Hours</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${d.map(c=>Ee(c)).join("")}
            </tbody>
          </table>`,r=document.createElement("div");r.innerHTML=(s.length===0?'<div class="empty-state" style="padding:40px 20px;">No active tasks.</div>':l(s))+(o.length===0?"":`
          <h4 class="support-stalled-title">Stalled (${o.length})</h4>
          ${l(o)}`),e.appendChild(r),e.querySelectorAll(".task-detail-btn").forEach(d=>{d.addEventListener("click",()=>{const c=t.find(p=>p.id===d.dataset.taskId);c&&R(c)})}),e.querySelectorAll(".form-input[data-task-id]").forEach(d=>{d.addEventListener("change",async()=>{const c=t.find(p=>p.id===d.dataset.taskId);await Te(d.dataset.taskId,d.value,c),await k()})}),e.querySelectorAll(".task-edit-btn").forEach(d=>{d.addEventListener("click",()=>{const c=t.find(p=>p.id===d.dataset.taskId);c&&qe(c)})})}(a=e.querySelector("#new-task-btn"))==null||a.addEventListener("click",()=>Me()),(n=e.querySelector("#archive-view-btn"))==null||n.addEventListener("click",()=>{z=z==="archive"?"main":"archive",k()})}function ke(e,t){const i={};t.forEach(o=>{const l=new Date(o.created_at),r=`${l.getFullYear()}-${String(l.getMonth()+1).padStart(2,"0")}`;i[r]||(i[r]=[]),i[r].push(o)});const a=Object.keys(i).sort((o,l)=>l.localeCompare(o));if(a.length===0){const o=document.createElement("div");o.className="empty-state",o.style.padding="40px 20px",o.textContent="No archived tasks yet.",e.appendChild(o);return}function n(o){const[l,r]=o.split("-");return new Date(parseInt(l),parseInt(r)-1,1).toLocaleDateString("en-AU",{month:"long",year:"numeric"})}const s=document.createElement("div");s.className="archive-month-grid",a.forEach(o=>{const l=i[o].slice().sort((p,u)=>new Date(u.updated_at)-new Date(p.updated_at)),r=l.reduce((p,u)=>p+(parseFloat(u.hours)||0),0),d=r>0?`${r%1===0?r:r.toFixed(2)}h`:"-",c=document.createElement("div");c.className="month-card expanded",c.innerHTML=`
        <div class="month-card-header">
          <div class="month-card-name">${n(o)}</div>
          <div class="month-card-chevron">▼</div>
        </div>
        <div class="month-card-stats">
          <div class="month-card-stat"><strong>${l.length}</strong> task${l.length!==1?"s":""}</div>
          <div class="month-card-stat"><strong>${d}</strong></div>
        </div>
        <div class="month-tasks">
          ${l.map(p=>`
            <div class="month-task-item">
              <div class="month-task-title" data-task-id="${p.id}">
                <span class="status ${p.category}" style="font-size:10px;padding:2px 6px;margin-right:4px;">${L[p.category]||p.category}</span>
                ${m(p.title.length>80?p.title.substring(0,77)+"…":p.title)}
              </div>
              <div class="month-task-meta">${p.hours!=null?p.hours+"h":""}</div>
            </div>
          `).join("")}
        </div>
      `,c.addEventListener("click",()=>{c.classList.toggle("expanded")}),c.querySelectorAll(".month-task-title").forEach(p=>{p.addEventListener("click",u=>{u.stopPropagation();const f=p.dataset.taskId;b("support-task-get",{id:f}).catch(()=>null).then(v=>{var x;v&&((x=v.support_task_comments)==null||x.sort((T,M)=>new Date(T.created_at)-new Date(M.created_at)),R(v))})})}),s.appendChild(c)}),e.appendChild(s)}function Ee(e){const t=e.support_task_comments||[];return`
      <tr>
        <td>
          <span class="status ${e.category}">${L[e.category]||e.category}</span>
          ${e.source==="member"?'<span style="display:inline-block;margin-left:4px;padding:1px 6px;border-radius:8px;font-size:10px;font-weight:600;background:#e8f4fc;color:#0066cc;" title="Submitted directly by the member">M</span>':""}
        </td>
        <td class="time-cell">${U(e.created_at)}</td>
        <td>
          <div class="name-cell" title="${m(e.title)}" style="cursor:default;">${m(e.title.length>80?e.title.substring(0,77)+"…":e.title)}</div>
        </td>
        <td>
          ${e.member_name?e.member_profile_url?`<a class="email-cell" href="${e.member_profile_url}" target="_blank" style="color:#0066cc;text-decoration:none;">${m(e.member_name)}</a>`:`<span class="email-cell">${m(e.member_name)}</span>`:""}
        </td>
        <td>
          <select class="form-input" data-task-id="${e.id}" style="padding:4px 8px;font-size:12px;width:auto;">
            ${Object.entries(O).map(([i,a])=>`<option value="${i}" ${e.status===i?"selected":""}>${a}</option>`).join("")}
          </select>
        </td>
        <td class="time-cell">${e.hours!=null?e.hours+"h":""}</td>
        <td>
          <div class="action-btns">
            <button class="action-btn task-detail-btn" data-task-id="${e.id}">
              ${t.length>0?`Comments (${t.length})`:"Comments"}
            </button>
            <button class="action-btn edit-btn task-edit-btn" data-task-id="${e.id}">Edit</button>
          </div>
        </td>
      </tr>
    `}function R(e){const t=e.support_task_comments||[],i=!!(e.member_id||e.submitted_email),a=document.createElement("div");a.className="modal-overlay",a.innerHTML=`
      <div class="modal" style="max-width:620px;">
        <div class="modal-header">
          <div>
            <span class="status ${e.category}" style="margin-bottom:6px;display:inline-block;">${L[e.category]||e.category}</span>
            ${e.source==="member"?'<span style="margin:0 0 6px 6px;display:inline-block;padding:2px 8px;border-radius:10px;font-size:11px;font-weight:600;background:#e8f4fc;color:#0066cc;" title="Submitted directly by the member via /profile/support">Member submitted</span>':""}
            <h3 class="modal-title" style="margin-top:6px;">${m(e.title)}</h3>
          </div>
          <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
          ${e.description?`
            <div class="form-field">
              <div class="form-label">Description</div>
              <div style="font-size:13px;line-height:1.7;color:#333;white-space:pre-wrap;">${m(e.description)}</div>
            </div>
          `:""}
          ${e.notes?`
            <div class="form-field">
              <div class="form-label">Notes</div>
              <div style="font-size:13px;line-height:1.7;color:#555;white-space:pre-wrap;">${m(e.notes)}</div>
            </div>
          `:""}
          ${e.member_note?`
            <div class="form-field">
              <div class="form-label">Message to member</div>
              <div style="font-size:13px;line-height:1.7;color:#333;white-space:pre-wrap;">${m(e.member_note)}</div>
            </div>
          `:""}
          ${e.member_name?`
            <div class="form-field">
              <div class="form-label">Member</div>
              <div style="font-size:13px;">
                ${e.member_profile_url?`<a href="${e.member_profile_url}" target="_blank" style="color:#0066cc;">${m(e.member_name)}</a>`:m(e.member_name)}
              </div>
            </div>
          `:""}

          <div class="comments-section">
            <div class="comments-title">Comments (${t.length}/5)</div>
            <div id="task-comments-list">
              ${t.map(r=>`
                <div class="comment-item">
                  <div class="comment-author-badge ${r.author==="MTNS MADE"?"staff":""}">${r.author.charAt(0).toUpperCase()}</div>
                  <div class="comment-body">
                    <div class="comment-meta">${m(r.author)} &middot; ${U(r.created_at)}${r.visible_to_member?' &middot; <span style="color:#0066cc;font-weight:600;">Sent to member</span>':""}</div>
                    <div class="comment-text">${m(r.body)}</div>
                    ${r.image_url?`<img src="${m(r.image_url)}" style="max-width:100%;border-radius:4px;margin-top:8px;display:block;" loading="lazy">`:""}
                  </div>
                </div>
              `).join("")}
            </div>
            ${t.length<5?`
              <div class="comment-input-row" style="margin-top:16px;">
                <textarea class="form-input" id="task-comment-input" placeholder="${e.source==="member"?`Reply to ${m(e.member_name||"member")}...`:"Add a comment..."}" style="min-height:70px;resize:none;flex:1;"></textarea>
                <div style="margin-top:8px;">
                  <label style="font-size:12px;color:#666;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
                    <input type="file" id="task-comment-image" accept="image/*" style="display:none;">
                    <span style="padding:4px 8px;border:1px solid #ddd;border-radius:4px;background:#fafafa;">Attach screenshot</span>
                    <span id="task-comment-image-name" style="color:#888;"></span>
                  </label>
                </div>
              </div>
              ${i?`
                <label style="display:inline-flex;align-items:center;gap:6px;font-size:12px;color:#333;margin-top:8px;cursor:pointer;">
                  <input type="checkbox" id="task-comment-reply" ${e.source==="member"?"checked":""}>
                  Reply to member
                </label>
              `:""}
              <div style="font-size:11px;color:#999;margin-top:6px;" id="task-comment-hint">
                ${i&&e.source==="member"?"Emailed to the member from support@ and shown on their Support page.":"Internal note only: emails hello@mtnsmade.com.au, not the member."}
              </div>
            `:'<div style="font-size:12px;color:#999;margin-top:8px;">Maximum 5 comments reached.</div>'}
          </div>
        </div>
        <div class="modal-footer">
          <button class="admin-btn" id="td-close">Close</button>
          ${t.length<5?'<button class="admin-btn primary" id="td-add-comment">Add Comment</button>':""}
        </div>
      </div>
    `,document.body.appendChild(a),a.querySelector(".modal-close").addEventListener("click",()=>a.remove()),a.querySelector("#td-close").addEventListener("click",()=>a.remove()),a.addEventListener("click",r=>{r.target===a&&a.remove()});const n=a.querySelector("#task-comment-image");n&&n.addEventListener("change",()=>{var d;const r=a.querySelector("#task-comment-image-name");r&&(r.textContent=((d=n.files[0])==null?void 0:d.name)||"")});const s=a.querySelector("#task-comment-reply"),o=a.querySelector("#task-comment-hint");s&&o&&s.addEventListener("change",()=>{o.textContent=s.checked?"Emailed to the member from support@ and shown on their Support page.":"Internal note only: emails hello@mtnsmade.com.au, not the member."});const l=a.querySelector("#td-add-comment");l&&l.addEventListener("click",async()=>{var f;const r=a.querySelector("#task-comment-input"),d=r==null?void 0:r.value.trim();if(!d)return;l.disabled=!0,l.textContent="Saving...";let c=null;const p=!!(s!=null&&s.checked);let u=null;try{if((f=n==null?void 0:n.files)!=null&&f[0]){const v=n.files[0],x=v.name.split(".").pop()||"png",T=await b("support-screenshot-sign",{task_id:e.id,ext:x}),{error:M}=await N.storage.from("support-screenshots").uploadToSignedUrl(T.path,T.token,v,{contentType:v.type||void 0});M||(c=T.path)}u=await b("support-comment-add",{task_id:e.id,body:d,image_path:c,visible_to_member:p})}catch(v){alert("Error saving comment: "+v.message),l.disabled=!1,l.textContent="Add Comment";return}a.remove(),p?u!=null&&u.emailed||alert("Reply saved and shown on the member's Support page, but the email to the member was not sent"+(u!=null&&u.email_error?` (${u.email_error})`:"")+"."):await E("comment",e,d),await k()})}async function Te(e,t,i){await b("support-task-update",{id:e,fields:{status:t}}),t==="feedback_needed"?await E("feedback_needed",i||{id:e,title:"(task)",status:t}):t==="complete"?await E("complete",i||{id:e,title:"(task)",status:t}):t==="in_progress"?await E("in_progress",i||{id:e,title:"(task)",status:t}):t==="stalled"&&await E("stalled",i||{id:e,title:"(task)",status:t})}async function E(e,t,i){const a=L[t.category]||t.category||"",n=t.member_name?`
Member: ${t.member_name}${t.member_profile_url?", "+t.member_profile_url:""}`:"";let s,o,l,r,d;const c="https://www.mtnsmade.com.au/admin/dashboard";if(e==="created")s="support@mtnsmade.com.au",o=`New MTNS MADE support task: ${t.title}`,l=`A new support task has been logged.

Category: ${a}${n}
Task: ${t.title}
${t.description?`
`+t.description:""}

View on dashboard: ${c}`;else if(e==="comment")s="hello@mtnsmade.com.au",o=`New comment on: ${t.title}`,l=`A comment was added to a support task.

Category: ${a}${n}
Task: ${t.title}

Comment:
${i}

View on dashboard: ${c}`;else if(e==="in_progress")s="hello@mtnsmade.com.au",o=`Task in progress: ${t.title}`,l=`A support task is now in progress.

Category: ${a}${n}
Task: ${t.title}
${t.notes?`
Notes:
`+t.notes:""}

View on dashboard: ${c}`;else if(e==="feedback_needed")s="hello@mtnsmade.com.au",o=`Feedback needed: ${t.title}`,l=`A support task requires your feedback.

Category: ${a}${n}
Task: ${t.title}
${t.description?`
`+t.description:""}

View on dashboard: ${c}`;else if(e==="complete")s="hello@mtnsmade.com.au",o=`Task complete: ${t.title}`,l=`A support task has been marked complete.

Category: ${a}${n}
Task: ${t.title}

View on dashboard: ${c}`;else if(e==="stalled")s="hello@mtnsmade.com.au",o=`Task stalled: ${t.title}`,l=`A support task has been marked stalled.

Category: ${a}${n}
Task: ${t.title}
${t.notes?`
Notes:
`+t.notes:""}

View on dashboard: ${c}`;else return;try{if(await y(`${h}/functions/v1/send-email`,{method:"POST",headers:await g(),body:JSON.stringify({to:s,cc:r,subject:o,text:l,html:d||l.replace(/\n/g,"<br>")})}),e==="complete"&&t.category==="member_support"){let p=t.submitted_email||null,u=t.member_name;if(!p&&t.member_id){const f=await b("member-email",{id:t.member_id}).catch(()=>null);p=(f==null?void 0:f.email)||null,u=(f==null?void 0:f.name)||u}if(p){const f=(u==null?void 0:u.split(" ")[0])||"there",v=`Your support request has been resolved: ${t.title}`,x=(t.member_note||"").trim(),T=x?`

${x}`:"",M=x?`<br><br>${m(x).replace(/\n/g,"<br>")}`:"",Ce=`Hi ${f},

We wanted to let you know that your support request has been resolved.

Request: ${t.title}${T}

If you have any further questions or need anything else, feel free to reach out at hello@mtnsmade.com.au.

Thanks,
The MTNS MADE Team`,Le=`Hi ${m(f)},<br><br>We wanted to let you know that your support request has been resolved.<br><br>Request: ${m(t.title)}${M}<br><br>If you have any further questions or need anything else, feel free to reach out at hello@mtnsmade.com.au.<br><br>Thanks,<br>The MTNS MADE Team`;await y(`${h}/functions/v1/send-email`,{method:"POST",headers:await g(),body:JSON.stringify({to:p,cc:"hello@mtnsmade.com.au",subject:v,text:Ce,html:Le})})}}}catch(p){console.error("sendTaskNotification error:",p)}}let j=null;async function H(e){return!e||e.length<2?[]:await b("search-members",{query:e}).catch(()=>null)||[]}function Me(){const e=document.createElement("div");e.className="modal-overlay",e.innerHTML=`
      <div class="modal" style="max-width:560px;">
        <div class="modal-header">
          <h3 class="modal-title">New Support Task</h3>
          <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
          <div class="form-field">
            <label class="form-label">Category</label>
            <select class="form-input" id="st-category">
              <option value="member_support">Member Support</option>
              <option value="website_bug">Website Bug</option>
              <option value="feature_request">Feature Request</option>
            </select>
          </div>
          <div class="form-field" id="st-member-field">
            <label class="form-label">Member</label>
            <div class="member-search-wrap">
              <input type="text" class="form-input" id="st-member-search" placeholder="Search by name or trading name..." autocomplete="off">
              <div class="member-suggestions" id="st-member-suggestions" style="display:none;"></div>
            </div>
            <input type="hidden" id="st-member-id">
            <input type="hidden" id="st-member-name">
            <input type="hidden" id="st-member-url">
          </div>
          <div class="form-field">
            <label class="form-label">Title</label>
            <input type="text" class="form-input" id="st-title" placeholder="Brief summary of the task">
          </div>
          <div class="form-field">
            <label class="form-label">Description</label>
            <textarea class="form-input" id="st-description" style="min-height:80px;" placeholder="Full details, context, links..."></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button class="admin-btn" id="st-cancel">Cancel</button>
          <button class="admin-btn primary" id="st-save">Create Task</button>
        </div>
      </div>
    `,document.body.appendChild(e);const t=e.querySelector("#st-category"),i=e.querySelector("#st-member-field"),a=()=>{i.style.display=t.value==="member_support"?"block":"none"};a(),t.addEventListener("change",a);const n=e.querySelector("#st-member-search"),s=e.querySelector("#st-member-suggestions");n.addEventListener("input",()=>{clearTimeout(j);const o=n.value.trim();if(o.length<2){s.style.display="none";return}j=setTimeout(async()=>{const l=await H(o);if(l.length===0){s.style.display="none";return}s.innerHTML=l.map(r=>`<div class="member-suggestion-item" data-id="${r.id}" data-name="${m(r.name||"")}" data-slug="${r.slug||""}">
            ${m(r.name||r.id)}
            ${r.business_name?`<span style="display:block;font-size:11px;color:#888;margin-top:1px;">${m(r.business_name)}</span>`:""}
          </div>`).join(""),s.style.display="block",s.querySelectorAll(".member-suggestion-item").forEach(r=>{r.addEventListener("click",()=>{e.querySelector("#st-member-id").value=r.dataset.id,e.querySelector("#st-member-name").value=r.dataset.name,e.querySelector("#st-member-url").value=r.dataset.slug?`${_}/members/${r.dataset.slug}`:"",n.value=r.dataset.name,s.style.display="none"})})},250)}),e.querySelector(".modal-close").addEventListener("click",()=>e.remove()),e.querySelector("#st-cancel").addEventListener("click",()=>e.remove()),e.addEventListener("click",o=>{o.target===e&&e.remove()}),e.querySelector("#st-save").addEventListener("click",async()=>{const o=e.querySelector("#st-title").value.trim(),l=e.querySelector("#st-category").value;if(!o){alert("Please enter a task title.");return}const r=e.querySelector("#st-save");r.disabled=!0,r.textContent="Saving...";const d=e.querySelector("#st-member-id").value,c={category:l,title:o,description:e.querySelector("#st-description").value.trim()||null,status:"not_started",hours:null,member_id:d||null,member_name:e.querySelector("#st-member-name").value||null,member_profile_url:e.querySelector("#st-member-url").value||null};let p=null,u=null;try{p=await b("support-task-create",{fields:c})}catch(f){u=f}if(u){alert("Error creating task: "+u.message),r.disabled=!1,r.textContent="Create Task";return}e.remove(),await E("created",p),await k()})}function qe(e){const t=document.createElement("div");t.className="modal-overlay",t.innerHTML=`
      <div class="modal" style="max-width:560px;">
        <div class="modal-header">
          <h3 class="modal-title">Edit Task</h3>
          <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
          <div class="form-field">
            <label class="form-label">Category</label>
            <select class="form-input" id="et-category">
              <option value="member_support" ${e.category==="member_support"?"selected":""}>Member Support</option>
              <option value="website_bug" ${e.category==="website_bug"?"selected":""}>Website Bug</option>
              <option value="feature_request" ${e.category==="feature_request"?"selected":""}>Feature Request</option>
            </select>
          </div>
          <div class="form-field">
            <label class="form-label">Title</label>
            <input type="text" class="form-input" id="et-title" value="${m(e.title)}">
          </div>
          <div class="form-field">
            <label class="form-label">Member</label>
            <div class="member-search-wrap">
              <input type="text" class="form-input" id="et-member-search" placeholder="Search by name or trading name..." autocomplete="off" value="${m(e.member_name||"")}">
              <div class="member-suggestions" id="et-member-suggestions" style="display:none;"></div>
            </div>
            <input type="hidden" id="et-member-id" value="${m(e.member_id||"")}">
            <input type="hidden" id="et-member-name" value="${m(e.member_name||"")}">
            <input type="hidden" id="et-member-url" value="${m(e.member_profile_url||"")}">
          </div>
          <div class="form-field">
            <label class="form-label">Description</label>
            <textarea class="form-input" id="et-description" style="min-height:80px;">${m(e.description||"")}</textarea>
          </div>
          <div class="form-field">
            <label class="form-label">Notes (internal only, not sent to the member)</label>
            <textarea class="form-input" id="et-notes" style="min-height:60px;" placeholder="Internal notes, resolution summary...">${m(e.notes||"")}</textarea>
          </div>
          <div class="form-field">
            <label class="form-label">Message to member (sent with the resolution email)</label>
            <textarea class="form-input" id="et-member-note" style="min-height:60px;" placeholder="Optional. What you did, or what they need to do next...">${m(e.member_note||"")}</textarea>
            <div style="font-size:11px;color:#999;margin-top:4px;">Emailed to the member when a Member Support task is marked Complete. Leave blank to send the standard message.</div>
          </div>
          <div class="form-field">
            <label class="form-label">Status</label>
            <select class="form-input" id="et-status">
              ${Object.entries(O).map(([n,s])=>`<option value="${n}" ${e.status===n?"selected":""}>${s}</option>`).join("")}
            </select>
          </div>
          <div class="form-field">
            <label class="form-label">Hours</label>
            <input type="number" class="form-input" id="et-hours" value="${e.hours!=null?e.hours:""}" step="0.25" min="0" style="max-width:120px;">
          </div>
        </div>
        <div class="modal-footer">
          <button class="admin-btn" id="et-delete" style="color:#dc3545;border-color:#dc3545;margin-right:auto;">Delete</button>
          <button class="admin-btn" id="et-cancel">Cancel</button>
          <button class="admin-btn primary" id="et-save">Save Changes</button>
        </div>
      </div>
    `,document.body.appendChild(t);const i=t.querySelector("#et-member-search"),a=t.querySelector("#et-member-suggestions");i.addEventListener("input",()=>{clearTimeout(j);const n=i.value.trim();if(n.length<2){a.style.display="none";return}j=setTimeout(async()=>{const s=await H(n);if(s.length===0){a.style.display="none";return}a.innerHTML=s.map(o=>`<div class="member-suggestion-item" data-id="${o.id}" data-name="${m(o.name||"")}" data-slug="${o.slug||""}">
            ${m(o.name||o.id)}
            ${o.business_name?`<span style="display:block;font-size:11px;color:#888;margin-top:1px;">${m(o.business_name)}</span>`:""}
          </div>`).join(""),a.style.display="block",a.querySelectorAll(".member-suggestion-item").forEach(o=>{o.addEventListener("click",()=>{t.querySelector("#et-member-id").value=o.dataset.id,t.querySelector("#et-member-name").value=o.dataset.name,t.querySelector("#et-member-url").value=o.dataset.slug?`${_}/members/${o.dataset.slug}`:"",i.value=o.dataset.name,a.style.display="none"})})},250)}),t.querySelector(".modal-close").addEventListener("click",()=>t.remove()),t.querySelector("#et-cancel").addEventListener("click",()=>t.remove()),t.addEventListener("click",n=>{n.target===t&&t.remove()}),t.querySelector("#et-delete").addEventListener("click",async()=>{if(!confirm(`Delete "${e.title}"? This cannot be undone.`))return;const n=t.querySelector("#et-delete");n.disabled=!0,n.textContent="Deleting...",await b("support-task-delete",{id:e.id}).catch(s=>alert("Error deleting: "+s.message)),t.remove(),await k()}),t.querySelector("#et-save").addEventListener("click",async()=>{const n=t.querySelector("#et-save"),s=t.querySelector("#et-status").value,o=s!==e.status;n.disabled=!0,n.textContent="Saving...";const l=t.querySelector("#et-hours").value,r=t.querySelector("#et-member-name").value||t.querySelector("#et-member-search").value.trim()||null,d={category:t.querySelector("#et-category").value,title:t.querySelector("#et-title").value.trim(),description:t.querySelector("#et-description").value.trim()||null,notes:t.querySelector("#et-notes").value.trim()||null,member_note:t.querySelector("#et-member-note").value.trim()||null,status:s,hours:l?parseFloat(l):null,member_id:t.querySelector("#et-member-id").value||null,member_name:r,member_profile_url:t.querySelector("#et-member-url").value||null};let c=null;try{await b("support-task-update",{id:e.id,fields:d})}catch(p){c=p}if(c){alert("Error saving: "+c.message),n.disabled=!1,n.textContent="Save Changes";return}if(o){const p=["feedback_needed","complete","in_progress","stalled"].includes(s)?s:null;await E(p,{...e,...d})}t.remove(),await k()})}function U(e){return e?new Date(e).toLocaleDateString("en-AU",{day:"2-digit",month:"2-digit",year:"2-digit"}):""}function m(e){return e?String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"):""}async function $(e){const t=e.querySelector("#refresh-btn");t&&(t.disabled=!0,t.textContent="Loading...");try{q=await P(),I(e,q)}catch(i){console.error("Error refreshing dashboard:",i),t&&(t.disabled=!1,t.textContent="Refresh")}}async function F(){const e=document.querySelector(".dashboard-feed");if(!e){console.warn("Could not find .dashboard-feed container");return}if(typeof window.supabase>"u"){e.innerHTML=`
        <div class="admin-dashboard">
          <div class="admin-loading">
            <div class="loading-text">Error: Supabase library not loaded</div>
          </div>
        </div>
      `;return}if(N=window.supabase.createClient(h,A),!document.querySelector("#admin-dashboard-styles")){const t=document.createElement("style");t.id="admin-dashboard-styles",t.textContent=W,document.head.appendChild(t)}e.innerHTML=`
      <div class="admin-dashboard">
        <div class="admin-loading">
          <div class="loader"></div>
          <div class="loading-text">Loading system data...</div>
        </div>
      </div>
    `;try{for(let t=0;t<20&&!window.$memberstackDom;t++)await new Promise(i=>setTimeout(i,250));await b("whoami"),q=await P(),I(e,q)}catch(t){if(t instanceof w){e.innerHTML=`
          <div class="admin-dashboard">
            <div class="admin-loading">
              <div class="loading-text">Staff login required</div>
              <div style="color: #666; font-size: 11px; margin-top: 8px;">Log in with your MTNS MADE account that has admin access, then reload this page.</div>
            </div>
          </div>
        `;return}console.error("Error loading dashboard:",t),e.innerHTML=`
        <div class="admin-dashboard">
          <div class="admin-loading">
            <div class="loading-text">Error loading dashboard</div>
            <div style="color: #666; font-size: 11px; margin-top: 8px;">${t.message}</div>
          </div>
        </div>
      `}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",F):F()})();
