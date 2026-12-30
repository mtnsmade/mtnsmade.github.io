(function(){console.log("Member onboarding Supabase script loaded");const q="https://epszwomtxkpjegbjbixr.supabase.co",C="sb_publishable_567NLTP3qU8_ONMFs44eow_WoNrIlCH";async function F(e,t){const r=window.$memberstackDom,i=(r&&typeof r.getMemberCookie=="function"?await r.getMemberCookie():"")||"",a=await fetch(`${q}/functions/v1/${e}`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${C}`,apikey:C,"X-Member-Token":i},body:JSON.stringify(t)}),n=await a.json().catch(()=>({}));if(a.status===401&&window.dispatchEvent(new CustomEvent("mtns:login-expired")),!a.ok||n.success===!1){const o=new Error(n.error||`${e} failed`);throw o.status=a.status,o}return n}async function le(e,t,r){const i=await F("member-upload",{action:"sign",bucket:e,path:t}),{error:a}=await b.storage.from(e).uploadToSignedUrl(i.path,i.token,r,{cacheControl:"3600",contentType:r.type||void 0});if(a)throw a;return i.publicUrl}async function _(e,t={}){try{const r=window.$memberstackDom,i=(r&&typeof r.getMemberCookie=="function"?await r.getMemberCookie():"")||"",a=await fetch(`${q}/functions/v1/member-self`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${C}`,apikey:C,"X-Member-Token":i},body:JSON.stringify({action:e,...t})}),n=await a.json().catch(()=>({}));return a.status===401&&window.dispatchEvent(new CustomEvent("mtns:login-expired")),a.ok?{data:"member"in n?n.member:n,error:null}:{data:null,error:{message:n.error||`member-self ${e} failed`,status:a.status}}}catch(r){return{data:null,error:r}}}const z="member-images",ce=["small-business","large-business","not-for-profit","partner","spaces-suppliers"],de="spaces-suppliers",pe=["Bilpin","Penrith"];let b=null,g=1,B=5,U=!1,u=null,M=null,k={directories:[],subDirectories:[],spaceCategories:[],supplierCategories:[]},T=[],s={profileImageUrl:null,profileImageFile:null,featureImageUrl:null,featureImageFile:null,bio:"",businessName:"",suburb:null,spaceOrSupplier:null,chosenDirectories:[],spaceCategories:[],supplierCategories:[],businessAddress:"",displayAddress:!1,openingHours:{monday:"",tuesday:"",wednesday:"",thursday:"",friday:"",saturday:"",sunday:""},displayOpeningHours:!1,website:"",instagram:"",facebook:"",linkedin:"",tiktok:"",youtube:""};const R=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],ue=`
    .ms-container {
      font-family: inherit;
      width: 100%;
      max-width: 700px;
      margin: 0 auto;
    }
    .ms-header {
      text-align: center;
      margin-bottom: 32px;
    }
    .ms-header h2 {
      margin: 0 0 8px 0;
      font-size: 28px;
      color: #333;
    }
    .ms-header p {
      margin: 0;
      color: #666;
      font-size: 16px;
      line-height: 1.5;
    }
    .ms-progress {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-bottom: 32px;
    }
    .ms-progress-step {
      width: 40px;
      height: 4px;
      background: #e0e0e0;
      border-radius: 2px;
      transition: background 0.3s;
    }
    .ms-progress-step.active {
      background: #333;
    }
    .ms-progress-step.completed {
      background: #28a745;
    }
    .ms-form {
      background: #fff;
      border-radius: 8px;
      padding: 32px;
      border: 1px solid #e0e0e0;
    }
    @media (max-width: 600px) {
      .ms-form {
        padding: 24px 16px;
      }
    }
    .ms-step-title {
      font-size: 18px;
      font-weight: 600;
      color: #333;
      margin: 0 0 8px 0;
    }
    .ms-step-description {
      font-size: 14px;
      color: #666;
      margin: 0 0 24px 0;
      line-height: 1.5;
    }
    .ms-form-field {
      margin-bottom: 20px;
    }
    .ms-form-field label {
      display: block;
      font-size: 14px;
      font-weight: 600;
      color: #333;
      margin-bottom: 8px;
      text-align: left;
    }
    .ms-form-field label span.required {
      color: #dc3545;
    }
    .ms-form-field .ms-hint {
      font-size: 12px;
      color: #666;
      margin-top: 4px;
    }
    .ms-form-input {
      width: 100%;
      padding: 12px 14px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
      font-family: inherit;
      box-sizing: border-box;
      transition: border-color 0.2s;
    }
    .ms-form-input:focus {
      outline: none;
      border-color: #333;
    }
    .ms-form-input.error {
      border-color: #dc3545;
    }
    textarea.ms-form-input {
      min-height: 120px;
      resize: vertical;
    }
    .ms-image-upload {
      border: 2px dashed #ddd;
      border-radius: 8px;
      padding: 32px;
      text-align: center;
      cursor: pointer;
      transition: border-color 0.2s, background 0.2s;
      position: relative;
    }
    .ms-image-upload:hover {
      border-color: #999;
      background: #fafafa;
    }
    .ms-image-upload.has-image {
      padding: 0;
      border-style: solid;
    }
    .ms-image-upload input[type="file"] {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      cursor: pointer;
    }
    .ms-image-upload-text {
      color: #666;
      font-size: 14px;
    }
    .ms-image-upload-text strong {
      color: #333;
    }
    .ms-image-preview {
      width: 100%;
      max-height: 200px;
      object-fit: cover;
      border-radius: 6px;
    }
    .ms-image-preview.profile {
      width: 150px;
      height: 150px;
      border-radius: 50%;
      margin: 0 auto;
      display: block;
    }
    .ms-image-remove {
      position: absolute;
      top: 8px;
      right: 8px;
      background: rgba(0,0,0,0.7);
      color: #fff;
      border: none;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      cursor: pointer;
      font-size: 16px;
      line-height: 1;
    }
    .ms-image-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    @media (max-width: 600px) {
      .ms-image-row {
        grid-template-columns: 1fr;
      }
    }
    .ms-category-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 8px;
    }
    .ms-category-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border: 1px solid #e0e0e0;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.2s;
      font-size: 13px;
    }
    .ms-category-item:hover {
      background: #f5f5f5;
    }
    .ms-category-item.selected {
      background: #333;
      color: #fff;
      border-color: #333;
    }
    .ms-category-item input {
      display: none;
    }
    .ms-radio-group {
      display: flex;
      gap: 16px;
      margin-bottom: 24px;
    }
    .ms-radio-item {
      flex: 1;
      padding: 16px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      cursor: pointer;
      text-align: center;
      transition: all 0.2s;
    }
    .ms-radio-item:hover {
      border-color: #999;
    }
    .ms-radio-item.selected {
      border-color: #333;
      background: #f5f5f5;
    }
    .ms-radio-item input {
      display: none;
    }
    .ms-radio-item-title {
      font-weight: 600;
      color: #333;
      margin-bottom: 4px;
    }
    .ms-radio-item-desc {
      font-size: 12px;
      color: #666;
    }
    .ms-hours-grid {
      display: grid;
      gap: 12px;
    }
    .ms-hours-row {
      display: grid;
      grid-template-columns: 100px 1fr;
      gap: 12px;
      align-items: center;
    }
    .ms-hours-day {
      font-size: 14px;
      font-weight: 500;
      color: #333;
    }
    .ms-hours-input {
      padding: 10px 12px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
      font-family: inherit;
    }
    .ms-toggle-field {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px;
      background: #f8f9fa;
      border-radius: 8px;
      margin-bottom: 16px;
    }
    .ms-toggle-label {
      font-size: 14px;
      color: #333;
    }
    .ms-toggle {
      position: relative;
      width: 48px;
      height: 26px;
    }
    .ms-toggle input {
      opacity: 0;
      width: 0;
      height: 0;
    }
    .ms-toggle-slider {
      position: absolute;
      cursor: pointer;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: #ccc;
      transition: 0.3s;
      border-radius: 26px;
    }
    .ms-toggle-slider:before {
      position: absolute;
      content: "";
      height: 20px;
      width: 20px;
      left: 3px;
      bottom: 3px;
      background-color: white;
      transition: 0.3s;
      border-radius: 50%;
    }
    .ms-toggle input:checked + .ms-toggle-slider {
      background-color: #333;
    }
    .ms-toggle input:checked + .ms-toggle-slider:before {
      transform: translateX(22px);
    }
    .ms-links-grid {
      display: grid;
      gap: 16px;
    }
    .ms-link-field {
      display: grid;
      grid-template-columns: 120px 1fr;
      gap: 12px;
      align-items: center;
    }
    .ms-link-label {
      font-size: 14px;
      font-weight: 500;
      color: #333;
    }
    .ms-btn-row {
      display: flex;
      gap: 12px;
      margin-top: 24px;
    }
    .ms-btn {
      background: #333;
      color: #fff;
      border: none;
      padding: 14px 28px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 16px;
      font-weight: 600;
      transition: background 0.2s;
      flex: 1;
    }
    .ms-btn:hover {
      background: #555;
    }
    .ms-btn:disabled {
      background: #999;
      cursor: not-allowed;
    }
    .ms-btn-secondary {
      background: #fff;
      color: #333;
      border: 1px solid #333;
    }
    .ms-btn-secondary:hover {
      background: #f5f5f5;
    }
    .ms-loading {
      text-align: center;
      padding: 60px 20px;
      color: #666;
    }
    .ms-error-banner {
      background: #f8d7da;
      border: 1px solid #f5c6cb;
      color: #721c24;
      padding: 12px 16px;
      border-radius: 4px;
      margin-bottom: 20px;
      font-size: 14px;
    }
    .ms-char-count {
      font-size: 12px;
      color: #666;
      text-align: right;
      margin-top: 4px;
    }
    .ms-selected-count {
      font-size: 12px;
      color: #666;
      margin-top: 8px;
    }
    .ms-parent-categories {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 16px;
    }
    .ms-parent-btn {
      padding: 8px 16px;
      border: 1px solid #333;
      border-radius: 20px;
      background: #fff;
      color: #333;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.2s;
    }
    .ms-parent-btn:hover {
      background: #f5f5f5;
    }
    .ms-parent-btn.active {
      background: #333;
      color: #fff;
    }
    .ms-child-categories {
      display: none;
      flex-wrap: wrap;
      gap: 8px;
      padding: 16px;
      background: #f9f9f9;
      border-radius: 8px;
      margin-bottom: 16px;
    }
    .ms-child-categories.visible {
      display: flex;
    }
    .ms-child-btn {
      padding: 6px 14px;
      border: 1px solid #ddd;
      border-radius: 16px;
      background: #fff;
      color: #333;
      cursor: pointer;
      font-size: 13px;
      transition: all 0.2s;
    }
    .ms-child-btn:hover {
      border-color: #999;
    }
    .ms-child-btn.selected {
      border-color: #007bff;
      color: #007bff;
    }
    .ms-selected-categories {
      margin-top: 16px;
      padding: 12px;
      background: #f0f0f0;
      border-radius: 8px;
    }
    .ms-selected-categories h5 {
      margin: 0 0 8px 0;
      font-size: 12px;
      font-weight: 600;
      color: #666;
      text-transform: uppercase;
    }
    .ms-selected-list {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .ms-selected-tag {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      background: #333;
      color: #fff;
      border-radius: 12px;
      font-size: 12px;
    }
    .ms-selected-tag button {
      background: none;
      border: none;
      color: #fff;
      cursor: pointer;
      padding: 0;
      font-size: 14px;
      line-height: 1;
    }
    .ms-suburb-search {
      position: relative;
    }
    .ms-suburb-dropdown {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      max-height: 200px;
      overflow-y: auto;
      background: #fff;
      border: 1px solid #ddd;
      border-radius: 4px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      z-index: 100;
      display: none;
    }
    .ms-suburb-dropdown.visible {
      display: block;
    }
    .ms-suburb-option {
      padding: 10px 14px;
      cursor: pointer;
      font-size: 14px;
    }
    .ms-suburb-option:hover {
      background: #f5f5f5;
    }
    .ms-field-error {
      color: #dc3545;
      font-size: 12px;
      margin-top: 4px;
    }
    .ms-slug-status {
      display: none;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      margin-top: 6px;
      padding: 6px 10px;
      border-radius: 4px;
    }
    .ms-slug-status.available {
      display: flex;
      background: #d4edda;
      color: #155724;
    }
    .ms-slug-status.taken {
      display: flex;
      background: #f8d7da;
      color: #721c24;
    }
    .ms-slug-status.checking {
      display: flex;
      background: #fff3cd;
      color: #856404;
    }
    .ms-slug-status.invalid {
      display: flex;
      background: #f8d7da;
      color: #721c24;
    }
    .ms-slug-preview {
      font-size: 11px;
      color: #666;
      margin-top: 4px;
    }
    /* Loading animation styles */
    .ms-loading-screen {
      text-align: center;
      padding: 60px 32px;
    }
    .ms-loading-spinner {
      width: 48px;
      height: 48px;
      border: 3px solid #e0e0e0;
      border-top-color: #333;
      border-radius: 50%;
      animation: ms-spin 0.8s linear infinite;
      margin: 0 auto 24px;
    }
    @keyframes ms-spin {
      to { transform: rotate(360deg); }
    }
    .ms-loading-steps {
      max-width: 300px;
      margin: 0 auto;
      text-align: left;
    }
    .ms-loading-step {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 0;
      color: #999;
      font-size: 14px;
      transition: all 0.3s ease;
    }
    .ms-loading-step.active {
      color: #333;
    }
    .ms-loading-step.complete {
      color: #28a745;
    }
    .ms-loading-step-icon {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      flex-shrink: 0;
      background: #e0e0e0;
      color: #999;
      transition: all 0.3s ease;
    }
    .ms-loading-step.active .ms-loading-step-icon {
      background: #333;
      color: #fff;
    }
    .ms-loading-step.complete .ms-loading-step-icon {
      background: #28a745;
      color: #fff;
    }
    .ms-success-screen {
      text-align: center;
      padding: 60px 32px;
      animation: ms-fade-in 0.5s ease;
    }
    @keyframes ms-fade-in {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .ms-success-icon {
      width: 80px;
      height: 80px;
      background: #28a745;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 24px;
      font-size: 40px;
      color: #fff;
    }
    .ms-success-title {
      font-size: 28px;
      font-weight: 600;
      color: #333;
      margin: 0 0 8px 0;
    }
    .ms-success-subtitle {
      color: #666;
      font-size: 16px;
      margin: 0 0 32px 0;
    }
    .ms-success-buttons {
      display: flex;
      gap: 16px;
      justify-content: center;
      flex-wrap: wrap;
    }
    .ms-success-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 14px 28px;
      border-radius: 4px;
      font-size: 16px;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
      min-width: 200px;
    }
    .ms-success-btn-primary {
      background: #333;
      color: #fff;
      border: 2px solid #333;
    }
    .ms-success-btn-primary:hover {
      background: #555;
      border-color: #555;
    }
    .ms-success-btn-secondary {
      background: #fff;
      color: #333;
      border: 2px solid #333;
    }
    .ms-success-btn-secondary:hover {
      background: #f5f5f5;
    }
  `;function me(){return new Promise((e,t)=>{let r=0;const i=50,a=setInterval(()=>{r++,window.$memberstackDom&&window.supabase?(clearInterval(a),e()):r>=i&&(clearInterval(a),t(new Error("Dependencies not loaded (Memberstack or Supabase)")))},100)})}function H(e){return ce.includes(e)}function ge(e){return e===de}function fe(e){return e.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").replace(/-+/g,"-")}async function be(e,t=null){if(!e||e.length<3)return{available:!1,error:"Slug must be at least 3 characters"};try{let r=b.from("members").select("id, slug").eq("slug",e);t&&(r=r.neq("id",t));const{data:i,error:a}=await r;return a?(console.error("Error checking slug:",a),{available:!0}):{available:!i||i.length===0,error:i&&i.length>0?"This name is already taken":null}}catch(r){return console.error("Error checking slug:",r),{available:!0}}}const j={instagram:{baseUrl:"https://www.instagram.com/",patterns:[/instagram\.com\/([^\/\?]+)/i,/^@?([a-zA-Z0-9._]+)$/]},facebook:{baseUrl:"https://www.facebook.com/",patterns:[/facebook\.com\/([^\/\?]+)/i,/^([a-zA-Z0-9.]+)$/]},linkedin:{baseUrl:"https://www.linkedin.com/in/",patterns:[/linkedin\.com\/(in|company)\/([^\/\?]+)/i,/^([a-zA-Z0-9-]+)$/]},tiktok:{baseUrl:"https://www.tiktok.com/@",patterns:[/tiktok\.com\/@?([^\/\?]+)/i,/^@?([a-zA-Z0-9._]+)$/]},youtube:{baseUrl:"https://www.youtube.com/",patterns:[/youtube\.com\/(channel|c|user|@)\/([^\/\?]+)/i,/youtube\.com\/([^\/\?]+)/i,/^@?([a-zA-Z0-9_-]+)$/]}};function Y(e,t=null){if(!e||!e.trim())return{valid:!0,url:""};if(e=e.trim(),e.includes(" "))return{valid:!1,error:"Please enter only one URL (no spaces)"};if((e.match(/https?:\/\//gi)||[]).length>1)return{valid:!1,error:"Please enter only one URL"};if(/^https?:\/\//i.test(e))try{return new URL(e),{valid:!0,url:e}}catch{return{valid:!1,error:"Invalid URL format"}}if(t==="website")return/^[a-zA-Z0-9][a-zA-Z0-9-]*\.[a-zA-Z]{2,}/.test(e)?{valid:!0,url:"https://"+e}:{valid:!1,error:"Please enter a full website URL (e.g., https://example.com)"};if(t&&j[t]){const i=j[t];if(e.toLowerCase().includes(t.toLowerCase()+".com"))return{valid:!0,url:"https://"+e.replace(/^(https?:\/\/)?/i,"")};for(const a of i.patterns){const n=e.match(a);if(n){const o=n[n.length-1];return o.toLowerCase()===t.toLowerCase()?{valid:!1,error:`Please enter your ${t} profile URL or username`}:{valid:!0,url:i.baseUrl+o.replace(/^@/,"")}}}return{valid:!1,error:`Please enter a valid ${t} URL or username`}}return{valid:!1,error:"Invalid URL"}}function ye(){const e=[];return["website","instagram","facebook","linkedin","tiktok","youtube"].forEach(r=>{const i=s[r];if(i&&i.trim()){const a=Y(i,r);a.valid?s[r]=a.url:e.push({platform:r,error:a.error})}}),e}async function he(){try{const{data:e,error:t}=await b.from("directories").select("id, name, slug").order("display_order");if(t)throw t;const{data:r,error:i}=await b.from("sub_directories").select("id, name, slug, directory_id").order("name");if(i)throw i;const{data:a,error:n}=await b.from("creative_space_categories").select("id, name, slug").order("name");if(n)throw n;const{data:o,error:l}=await b.from("supplier_categories").select("id, name, slug").order("name");if(l)throw l;return k={directories:e||[],subDirectories:r||[],spaceCategories:a||[],supplierCategories:o||[]},k}catch(e){throw console.error("Error loading categories:",e),e}}async function ve(){try{const{data:e,error:t}=await b.from("suburbs").select("id, name, webflow_id").order("name");if(t)throw t;return T=e||[],T}catch(e){return console.error("Error loading suburbs:",e),[]}}async function xe(e){const{data:t,error:r}=await _("ensure");return t||(console.error("getOrCreateMember failed:",r),null)}async function we(e){if(!e)return null;try{const{data:t,error:r}=await b.from("membership_types").select("id").eq("slug",e).single();return r||!t?(console.warn("Membership type not found for slug:",e),null):t.id}catch(t){return console.error("Error looking up membership type:",t),null}}async function ke(e,t){if(!e)return null;let r=e,i=1;for(;;){const{data:a,error:n}=await _("slug-check",{slug:r});if(n)return console.error("Error checking slug:",n),r;if(a!=null&&a.available)return r;i++,r=`${e}-${i}`,console.log(`Slug conflict, trying: ${r}`)}}const W=3*1024*1024,Se=400*1024,A=1600;async function _e(e){return e.size<=Se?(console.log(`Image ${e.name} is ${(e.size/1024/1024).toFixed(2)}MB - no compression needed`),e):(console.log(`Compressing image ${e.name} from ${(e.size/1024/1024).toFixed(2)}MB...`),new Promise((t,r)=>{const i=new Image,a=document.createElement("canvas"),n=a.getContext("2d");i.onload=()=>{let{width:o,height:l}=i;if(o>A||l>A){const d=Math.min(A/o,A/l);o=Math.round(o*d),l=Math.round(l*d)}a.width=o,a.height=l,n.fillStyle="#ffffff",n.fillRect(0,0,o,l),n.drawImage(i,0,0,o,l);const c=d=>{a.toBlob(p=>{if(!p){r(new Error("Failed to compress image"));return}if(console.log(`Compressed to ${(p.size/1024/1024).toFixed(2)}MB at quality ${d}`),p.size>=e.size&&e.size<=W){t({file:e,compressed:!1,originalSize,finalSize:originalSize});return}if(p.size<=W||d<=.3){const m=new File([p],e.name,{type:"image/jpeg",lastModified:Date.now()});t(m)}else c(d-.1)},"image/jpeg",d)};c(.8)},i.onerror=()=>r(new Error("Failed to load image for compression")),i.src=URL.createObjectURL(e)}))}async function E(e,t,r){try{const i=await _e(e);try{const l=((await F("member-upload",{action:"list",bucket:z})).files||[]).filter(c=>c.name.startsWith(`${r}_`)).map(c=>c.name);l.length>0&&(await F("member-upload",{action:"remove",bucket:z,paths:l}),console.log(`Deleted ${l.length} old ${r} image(s)`))}catch(o){console.warn("Error deleting old images:",o)}const a=`${r}_${Date.now()}.jpg`;return await le(z,a,i)}catch(i){throw console.error(`Error uploading ${r} image:`,i),i}}async function L(e){var t;if(!(!(u!=null&&u.id)||!b))try{const r=u.id,i={onboarding_step:e,onboarding_started_at:new Date().toISOString()};if(s.profileImageFile){const n=await E(s.profileImageFile,r,"profile");i.profile_image_url=n,s.profileImageUrl=n,s.profileImageFile=null}else s.profileImageUrl&&(i.profile_image_url=s.profileImageUrl);if(s.featureImageFile){const n=await E(s.featureImageFile,r,"feature");i.header_image_url=n,s.featureImageUrl=n,s.featureImageFile=null}else s.featureImageUrl&&(i.header_image_url=s.featureImageUrl);s.bio&&(i.bio=s.bio),s.businessName&&(i.business_name=s.businessName),(t=s.suburb)!=null&&t.id&&(i.suburb_id=s.suburb.id),s.businessAddress&&(i.business_address=s.businessAddress),i.show_address=s.displayAddress,i.show_opening_hours=s.displayOpeningHours,s.openingHours.monday&&(i.opening_monday=s.openingHours.monday),s.openingHours.tuesday&&(i.opening_tuesday=s.openingHours.tuesday),s.openingHours.wednesday&&(i.opening_wednesday=s.openingHours.wednesday),s.openingHours.thursday&&(i.opening_thursday=s.openingHours.thursday),s.openingHours.friday&&(i.opening_friday=s.openingHours.friday),s.openingHours.saturday&&(i.opening_saturday=s.openingHours.saturday),s.openingHours.sunday&&(i.opening_sunday=s.openingHours.sunday),s.website&&(i.website=s.website),s.instagram&&(i.instagram=s.instagram),s.facebook&&(i.facebook=s.facebook),s.linkedin&&(i.linkedin=s.linkedin),s.tiktok&&(i.tiktok=s.tiktok),s.youtube&&(i.youtube=s.youtube);const{error:a}=await _("save",{fields:i});a?console.warn("Error saving progress:",a):console.log(`Progress saved at step ${e}`)}catch(r){console.warn("Error saving progress:",r)}}async function Ce(){if(!(u!=null&&u.id)||!b)return null;try{const{data:e,error:t}=await _("get");if(t||!e)return null;if(e.onboarding_step&&e.onboarding_step>0){if(console.log("Restoring progress from step",e.onboarding_step),e.profile_image_url&&(s.profileImageUrl=e.profile_image_url),e.header_image_url&&(s.featureImageUrl=e.header_image_url),e.bio&&(s.bio=e.bio),e.business_name&&(s.businessName=e.business_name),e.suburb_id){const o=T.find(l=>l.id===e.suburb_id);o&&(s.suburb={id:o.id,name:o.name})}e.business_address&&(s.businessAddress=e.business_address),s.displayAddress=e.show_address||!1,s.displayOpeningHours=e.show_opening_hours||!1,s.openingHours={monday:e.opening_monday||"",tuesday:e.opening_tuesday||"",wednesday:e.opening_wednesday||"",thursday:e.opening_thursday||"",friday:e.opening_friday||"",saturday:e.opening_saturday||"",sunday:e.opening_sunday||""},e.website&&(s.website=e.website),e.instagram&&(s.instagram=e.instagram),e.facebook&&(s.facebook=e.facebook),e.linkedin&&(s.linkedin=e.linkedin),e.tiktok&&(s.tiktok=e.tiktok),e.youtube&&(s.youtube=e.youtube),e.is_creative_space?s.spaceOrSupplier="space":e.is_supplier&&(s.spaceOrSupplier="supplier");const r=e.id,{data:i}=await b.from("member_sub_directories").select("sub_directory_id").eq("member_id",r);i&&(s.chosenDirectories=i.map(o=>o.sub_directory_id));const{data:a}=await b.from("member_space_categories").select("space_category_id").eq("member_id",r);a&&(s.spaceCategories=a.map(o=>o.space_category_id));const{data:n}=await b.from("member_supplier_categories").select("supplier_category_id").eq("member_id",r);return n&&(s.supplierCategories=n.map(o=>o.supplier_category_id)),e.onboarding_step}return null}catch(e){return console.warn("Error loading saved progress:",e),null}}async function Le(){var t,r,i,a,n,o,l;const e=u.id;try{let c=s.profileImageUrl,d=s.featureImageUrl;s.profileImageFile&&(c=await E(s.profileImageFile,e,"profile")),s.featureImageFile&&(d=await E(s.featureImageFile,e,"feature"));const p=(t=u==null?void 0:u.customFields)==null?void 0:t["membership-type"],m=await we(p);console.log("Membership type:",p,"-> ID:",m);const f=["small-business","large-business","not-for-profit","partner","spaces-suppliers"],h=(p==null?void 0:p.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""))||"",v=f.includes(h)&&s.businessName,S=`${((r=u.customFields)==null?void 0:r["first-name"])||""} ${((i=u.customFields)==null?void 0:i["last-name"])||""}`.trim(),x=v?s.businessName:S||s.businessName||"member",I=x.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),Q=await ke(I,e);console.log("Slug generation:",{membershipType:p,useBusinessName:v,displayName:x,slug:Q});const K=!!c,ee=!!d,se=s.bio&&s.bio.length>=50,te=s.chosenDirectories.length>0||s.spaceCategories.length>0||s.supplierCategories.length>0,re=!!((a=s.suburb)!=null&&a.id),N=K&&ee&&se&&te&&re,{data:D}=await _("get"),ie=(D==null?void 0:D.profile_completed_at)||(N?new Date().toISOString():null);console.log("Profile completion check:",{hasProfileImage:K,hasFeatureImage:ee,hasBio:se,hasCategories:te,hasLocation:re,isProfileComplete:N,profileCompletedAt:ie});const Ze={membership_type_id:m,profile_image_url:c,header_image_url:d,bio:s.bio,slug:Q,name:x,business_name:s.businessName||null,suburb_id:((n=s.suburb)==null?void 0:n.id)||null,business_address:s.businessAddress||null,show_address:s.displayAddress,show_opening_hours:s.displayOpeningHours,opening_monday:s.openingHours.monday||null,opening_tuesday:s.openingHours.tuesday||null,opening_wednesday:s.openingHours.wednesday||null,opening_thursday:s.openingHours.thursday||null,opening_friday:s.openingHours.friday||null,opening_saturday:s.openingHours.saturday||null,opening_sunday:s.openingHours.sunday||null,website:s.website||null,instagram:s.instagram||null,facebook:s.facebook||null,linkedin:s.linkedin||null,tiktok:s.tiktok||null,youtube:s.youtube||null,is_creative_space:s.spaceOrSupplier==="space",is_supplier:s.spaceOrSupplier==="supplier",profile_complete:N,profile_completed_at:ie},{data:oe,error:ae}=await _("save",{fields:{first_name:((o=u.customFields)==null?void 0:o["first-name"])||null,last_name:((l=u.customFields)==null?void 0:l["last-name"])||null,...Ze}});if(ae)throw ae;const Xe=oe.id,{error:ne}=await _("categories-save",{sub_directory_ids:s.chosenDirectories,space_category_ids:s.spaceCategories,supplier_category_ids:s.supplierCategories});if(ne)throw new Error(ne.message||"Could not save categories");return await window.$memberstackDom.updateMember({customFields:{"onboarding-complete":"true"}}),console.log("Onboarding data saved to Supabase successfully"),await Ee(Xe),console.log("Onboarding data synced to Webflow successfully"),oe}catch(c){throw console.error("Error saving onboarding data:",c),c}}async function Ee(e){var t;try{const{data:r,error:i}=await _("get");if(i||!r){console.warn("Failed to fetch member for Webflow sync:",i);return}const a=await fetch(`${q}/functions/v1/sync-to-webflow`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${C}`,apikey:C,"X-Member-Token":(typeof((t=window.$memberstackDom)==null?void 0:t.getMemberCookie)=="function"?await window.$memberstackDom.getMemberCookie():"")||""},body:JSON.stringify({type:"UPDATE",table:"members",schema:"public",record:r,old_record:null})});if(a.ok)console.log("Webflow sync completed");else{const n=await a.text();console.warn("Webflow sync returned error:",a.status,n)}}catch(r){console.warn("Failed to sync to Webflow:",r)}}function $(){var e;return U&&!H((e=u==null?void 0:u.customFields)==null?void 0:e["membership-type"])}function Z(e){return e===5&&$()?4:e}function O(e){B=$()?4:5;const t=Z(g);let r='<div class="ms-progress">';for(let i=1;i<=B;i++){let a="ms-progress-step";i<t&&(a+=" completed"),i===t&&(a+=" active"),r+=`<div class="${a}"></div>`}return r+="</div>",r}function $e(e){e.innerHTML=`
      <div class="ms-container">
        <div class="ms-header">
          <h2>COMPLETE YOUR PROFILE</h2>
          <p>Let's set up your public profile. This should only take a few minutes.</p>
        </div>
        ${O()}
        <div class="ms-form">
          <div class="ms-error-banner" id="ms-error-banner" style="display: none;"></div>

          <h3 class="ms-step-title">Step 1: Profile Images</h3>
          <p class="ms-step-description">Upload images that will appear on your public profile.</p>

          <div class="ms-image-row">
            <div class="ms-form-field">
              <label>Profile Image <span class="required">*</span></label>
              <div class="ms-image-upload" id="profile-upload">
                <input type="file" accept="image/*" id="profile-file-input">
                <div class="ms-image-upload-text" id="profile-upload-text">
                  <strong>Click to upload</strong><br>
                  Square image recommended
                </div>
              </div>
              <div class="ms-hint">This will be your profile photo</div>
            </div>

            <div class="ms-form-field">
              <label>Feature Image <span class="required">*</span></label>
              <div class="ms-image-upload" id="feature-upload">
                <input type="file" accept="image/*" id="feature-file-input">
                <div class="ms-image-upload-text" id="feature-upload-text">
                  <strong>Click to upload</strong><br>
                  Landscape image recommended
                </div>
              </div>
              <div class="ms-hint">This appears as the header on your profile page</div>
            </div>
          </div>

          <div class="ms-btn-row">
            <button type="button" class="ms-btn" id="ms-next-btn">Next</button>
          </div>
        </div>
      </div>
    `,Ie(e)}function Ie(e){const t=e.querySelector("#profile-upload"),r=e.querySelector("#feature-upload"),i=e.querySelector("#profile-file-input"),a=e.querySelector("#feature-file-input"),n=e.querySelector("#ms-next-btn"),o=e.querySelector("#ms-error-banner");function l(){s.profileImageUrl?(t.innerHTML=`
          <img src="${s.profileImageUrl}" class="ms-image-preview profile" alt="Profile preview">
          <button type="button" class="ms-image-remove" data-remove="profile">&times;</button>
        `,t.classList.add("has-image")):(t.innerHTML=`
          <input type="file" accept="image/*" id="profile-file-input">
          <div class="ms-image-upload-text">
            <strong>Click to upload</strong><br>
            Square image recommended
          </div>
        `,t.classList.remove("has-image"),t.querySelector("#profile-file-input").addEventListener("change",d))}function c(){s.featureImageUrl?(r.innerHTML=`
          <img src="${s.featureImageUrl}" class="ms-image-preview" alt="Feature preview">
          <button type="button" class="ms-image-remove" data-remove="feature">&times;</button>
        `,r.classList.add("has-image")):(r.innerHTML=`
          <input type="file" accept="image/*" id="feature-file-input">
          <div class="ms-image-upload-text">
            <strong>Click to upload</strong><br>
            Landscape image recommended
          </div>
        `,r.classList.remove("has-image"),r.querySelector("#feature-file-input").addEventListener("change",p))}async function d(m){const f=m.target.files[0];if(f){s.profileImageFile=f,s.profileImageUrl=URL.createObjectURL(f),l(),o.style.display="none";try{const h=await E(f,u.id,"profile");s.profileImageUrl=h,s.profileImageFile=null,l(),await L(1),console.log("Profile image auto-saved")}catch(h){console.error("Auto-save profile image failed:",h)}}}async function p(m){const f=m.target.files[0];if(f){s.featureImageFile=f,s.featureImageUrl=URL.createObjectURL(f),c(),o.style.display="none";try{const h=await E(f,u.id,"feature");s.featureImageUrl=h,s.featureImageFile=null,c(),await L(1),console.log("Feature image auto-saved")}catch(h){console.error("Auto-save feature image failed:",h)}}}i.addEventListener("change",d),a.addEventListener("change",p),t.addEventListener("click",m=>{m.target.dataset.remove==="profile"&&(m.stopPropagation(),s.profileImageUrl=null,s.profileImageFile=null,l())}),r.addEventListener("click",m=>{m.target.dataset.remove==="feature"&&(m.stopPropagation(),s.featureImageUrl=null,s.featureImageFile=null,c())}),l(),c(),n.addEventListener("click",async()=>{if(!s.profileImageUrl){y(o,"Please upload a profile image");return}if(!s.featureImageUrl){y(o,"Please upload a feature image");return}g=2,await L(g),w(e)})}function Ue(e){var i;const t=(i=u==null?void 0:u.customFields)==null?void 0:i["membership-type"],r=H(t);e.innerHTML=`
      <div class="ms-container">
        <div class="ms-header">
          <h2>COMPLETE YOUR PROFILE</h2>
          <p>Tell us about yourself${r?" and your business":""}.</p>
        </div>
        ${O()}
        <div class="ms-form">
          <div class="ms-error-banner" id="ms-error-banner" style="display: none;"></div>

          <h3 class="ms-step-title">Step 2: About You</h3>
          <p class="ms-step-description">This information will be displayed on your public profile.</p>

          ${r?`
            <div class="ms-form-field">
              <label>Business / Trading Name <span class="required">*</span></label>
              <input type="text" class="ms-form-input" id="ms-business-name" value="${s.businessName}" placeholder="Enter your business or trading name">
              <div class="ms-slug-preview" id="ms-slug-preview"></div>
              <div class="ms-slug-status" id="ms-slug-status">
                <span class="ms-slug-icon"></span>
                <span class="ms-slug-message"></span>
              </div>
            </div>
          `:""}

          <div class="ms-form-field">
            <label>Bio <span class="required">*</span></label>
            <textarea class="ms-form-input" id="ms-bio" maxlength="2000" placeholder="Tell us about your creative practice, skills, and what you offer...">${s.bio}</textarea>
            <div class="ms-char-count"><span id="ms-bio-count">${s.bio.length}</span> / 2000 characters (minimum 50)</div>
          </div>

          <div class="ms-btn-row">
            <button type="button" class="ms-btn ms-btn-secondary" id="ms-back-btn">Back</button>
            <button type="button" class="ms-btn" id="ms-next-btn">Next</button>
          </div>
        </div>
      </div>
    `,Te(e,r)}function Te(e,t){const r=e.querySelector("#ms-bio"),i=e.querySelector("#ms-bio-count"),a=t?e.querySelector("#ms-business-name"):null,n=t?e.querySelector("#ms-slug-preview"):null,o=t?e.querySelector("#ms-slug-status"):null,l=e.querySelector("#ms-back-btn"),c=e.querySelector("#ms-next-btn"),d=e.querySelector("#ms-error-banner");let p=null,m=!0;if(r.addEventListener("input",()=>{s.bio=r.value,i.textContent=r.value.length}),a&&o){const f=(v,S)=>{o.className="ms-slug-status "+v;const x=o.querySelector(".ms-slug-icon"),I=o.querySelector(".ms-slug-message");v==="available"?(x.textContent="✓",I.textContent=S||"This name is available",m=!0):v==="taken"?(x.textContent="✗",I.textContent=S||"This name is already taken",m=!1):v==="checking"?(x.textContent="...",I.textContent="Checking availability..."):v==="invalid"?(x.textContent="!",I.textContent=S||"Name must be at least 4 characters",m=!1):(o.className="ms-slug-status",m=!0)},h=async v=>{const S=fe(v);if(n&&(n.textContent=S?`Your URL: mtnsmade.com.au/members/${S}`:""),v.trim().length<4){v.trim().length>0?f("invalid","Name must be at least 4 characters"):f("");return}f("checking");const x=await be(S,M==null?void 0:M.id);x.available?f("available"):f("taken",x.error)};a.addEventListener("input",()=>{s.businessName=a.value,p&&clearTimeout(p),p=setTimeout(()=>{h(a.value)},500)}),s.businessName&&h(s.businessName)}l.addEventListener("click",()=>{g=1,w(e)}),c.addEventListener("click",async()=>{if(t&&!s.businessName.trim()){y(d,"Please enter your business name");return}if(t&&!m){y(d,"This business name is already taken. Please choose a different name.");return}if(!s.bio.trim()){y(d,"Please enter a bio");return}if(s.bio.trim().length<50){y(d,"Please enter at least 50 characters for your bio");return}g=3,await L(g),w(e)})}function Oe(e){var i;const t=(i=u==null?void 0:u.customFields)==null?void 0:i["membership-type"],r=ge(t);e.innerHTML=`
      <div class="ms-container">
        <div class="ms-header">
          <h2>COMPLETE YOUR PROFILE</h2>
          <p>Select the categories that best describe your work.</p>
        </div>
        ${O()}
        <div class="ms-form">
          <div class="ms-error-banner" id="ms-error-banner" style="display: none;"></div>

          <h3 class="ms-step-title">Step 3: Categories</h3>
          <p class="ms-step-description">Choose categories so people can find you in the directory. Select at least one.</p>

          <div id="categories-container">
            ${r?qe():Pe()}
          </div>

          <div class="ms-btn-row">
            <button type="button" class="ms-btn ms-btn-secondary" id="ms-back-btn">Back</button>
            <button type="button" class="ms-btn" id="ms-next-btn">Next</button>
          </div>
        </div>
      </div>
    `,Fe(e,r)}function qe(){return`
      <div class="ms-form-field">
        <label>What type of listing are you? <span class="required">*</span></label>
        <div class="ms-radio-group">
          <label class="ms-radio-item ${s.spaceOrSupplier==="space"?"selected":""}" id="radio-space">
            <input type="radio" name="space-supplier" value="space" ${s.spaceOrSupplier==="space"?"checked":""}>
            <div class="ms-radio-item-title">Creative Space</div>
            <div class="ms-radio-item-desc">Studios, venues, galleries, etc.</div>
          </label>
          <label class="ms-radio-item ${s.spaceOrSupplier==="supplier"?"selected":""}" id="radio-supplier">
            <input type="radio" name="space-supplier" value="supplier" ${s.spaceOrSupplier==="supplier"?"checked":""}>
            <div class="ms-radio-item-title">Supplier</div>
            <div class="ms-radio-item-desc">Materials, services, equipment, etc.</div>
          </label>
        </div>
      </div>
      <div id="space-supplier-categories" style="${s.spaceOrSupplier?"":"display: none;"}">
        ${s.spaceOrSupplier==="space"?X():""}
        ${s.spaceOrSupplier==="supplier"?G():""}
      </div>
    `}function X(){let e='<div class="ms-category-section"><div class="ms-category-header" style="font-weight:600;margin-bottom:12px;">Select Space Categories</div><div class="ms-category-grid">';return k.spaceCategories.forEach(t=>{const r=s.spaceCategories.includes(t.id);e+=`
        <label class="ms-category-item ${r?"selected":""}" data-id="${t.id}">
          <input type="checkbox" value="${t.id}" ${r?"checked":""}>
          ${t.name}
        </label>
      `}),e+='</div><div class="ms-selected-count"><span id="space-count">'+s.spaceCategories.length+"</span> selected</div></div>",e}function G(){let e='<div class="ms-category-section"><div class="ms-category-header" style="font-weight:600;margin-bottom:12px;">Select Supplier Categories</div><div class="ms-category-grid">';return k.supplierCategories.forEach(t=>{const r=s.supplierCategories.includes(t.id);e+=`
        <label class="ms-category-item ${r?"selected":""}" data-id="${t.id}">
          <input type="checkbox" value="${t.id}" ${r?"checked":""}>
          ${t.name}
        </label>
      `}),e+='</div><div class="ms-selected-count"><span id="supplier-count">'+s.supplierCategories.length+"</span> selected</div></div>",e}function Ae(e){const t=k.subDirectories.find(r=>r.id===e);return t?t.name:e}function Pe(){let e='<div class="ms-category-selector">';return e+='<div class="ms-parent-categories">',k.directories.forEach(t=>{e+=`<button type="button" class="ms-parent-btn" data-parent="${t.id}">${t.name}</button>`}),e+="</div>",k.directories.forEach(t=>{const r=k.subDirectories.filter(i=>i.directory_id===t.id);e+=`<div class="ms-child-categories" data-parent="${t.id}">`,r.forEach(i=>{const a=s.chosenDirectories.includes(i.id);e+=`<button type="button" class="ms-child-btn ${a?"selected":""}" data-id="${i.id}">${i.name}</button>`}),e+="</div>"}),e+=`
      <div class="ms-selected-categories" id="ms-selected-section" style="${s.chosenDirectories.length?"":"display: none;"}">
        <h5>Selected Categories</h5>
        <div class="ms-selected-list" id="ms-selected-list"></div>
      </div>
    </div>`,e}function Fe(e,t){const r=e.querySelector("#ms-back-btn"),i=e.querySelector("#ms-next-btn"),a=e.querySelector("#ms-error-banner");if(r.addEventListener("click",()=>{g=2,w(e)}),t){const n=e.querySelector("#radio-space"),o=e.querySelector("#radio-supplier"),l=e.querySelector("#space-supplier-categories");n.addEventListener("click",()=>{s.spaceOrSupplier="space",s.supplierCategories=[],n.classList.add("selected"),o.classList.remove("selected"),l.innerHTML=X(),l.style.display="block",P(e,"spaceCategories","space-count")}),o.addEventListener("click",()=>{s.spaceOrSupplier="supplier",s.spaceCategories=[],o.classList.add("selected"),n.classList.remove("selected"),l.innerHTML=G(),l.style.display="block",P(e,"supplierCategories","supplier-count")}),s.spaceOrSupplier==="space"?P(e,"spaceCategories","space-count"):s.spaceOrSupplier==="supplier"&&P(e,"supplierCategories","supplier-count"),i.addEventListener("click",async()=>{if(!s.spaceOrSupplier){y(a,"Please select whether you are a Creative Space or Supplier");return}if((s.spaceOrSupplier==="space"?s.spaceCategories.length:s.supplierCategories.length)===0){y(a,"Please select at least one category");return}g=$()?5:4,await L(g),w(e)})}else ze(e),i.addEventListener("click",async()=>{if(s.chosenDirectories.length===0){y(a,"Please select at least one category");return}g=$()?5:4,await L(g),w(e)})}function ze(e){const t=e.querySelectorAll(".ms-parent-btn"),r=e.querySelectorAll(".ms-child-categories"),i=e.querySelector("#ms-selected-list"),a=e.querySelector("#ms-selected-section");function n(){!i||!a||(i.innerHTML=s.chosenDirectories.map(o=>`<span class="ms-selected-tag">${Ae(o)}<button type="button" data-id="${o}">&times;</button></span>`).join(""),a.style.display=s.chosenDirectories.length?"":"none",e.querySelectorAll(".ms-child-btn").forEach(o=>{const l=o.dataset.id;o.classList.toggle("selected",s.chosenDirectories.includes(l))}))}n(),t.forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.parent,c=o.classList.contains("active");t.forEach(d=>d.classList.remove("active")),r.forEach(d=>d.classList.remove("visible")),c||(o.classList.add("active"),e.querySelector(`.ms-child-categories[data-parent="${l}"]`).classList.add("visible"))})}),e.querySelectorAll(".ms-child-btn").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.id,c=s.chosenDirectories.indexOf(l);c===-1?s.chosenDirectories.push(l):s.chosenDirectories.splice(c,1),n()})}),i&&i.addEventListener("click",o=>{if(o.target.tagName==="BUTTON"){const l=o.target.dataset.id,c=s.chosenDirectories.indexOf(l);c!==-1&&(s.chosenDirectories.splice(c,1),n())}})}function P(e,t,r){e.querySelectorAll(".ms-category-item").forEach(i=>{i.addEventListener("click",a=>{a.preventDefault();const n=i.dataset.id,o=s[t].indexOf(n);o===-1?(s[t].push(n),i.classList.add("selected")):(s[t].splice(o,1),i.classList.remove("selected"));const l=e.querySelector("#"+r);l&&(l.textContent=s[t].length),t==="chosenDirectories"&&Me(e)})})}function Me(e){e.querySelectorAll(".ms-accordion").forEach(t=>{const r=t.dataset.parent,a=k.subDirectories.filter(o=>o.directory_id===r).filter(o=>s.chosenDirectories.includes(o.id)).length,n=t.querySelector(".ms-accordion-count");n.textContent=a>0?`(${a} selected)`:""})}function He(e){var n;const t=(n=u==null?void 0:u.customFields)==null?void 0:n["membership-type"],r=H(t),i=r?U?"Step 4: Address & Hours":"Step 4: Location & Hours":"Step 4: Location",a=r?U?"Optionally add your address and opening hours.":"Select your suburb and optionally add address details.":"Select your suburb so members can find you in the directory.";e.innerHTML=`
      <div class="ms-container">
        <div class="ms-header">
          <h2>COMPLETE YOUR PROFILE</h2>
          <p>${r?"Add your business location and hours.":"Add your location."}</p>
        </div>
        ${O()}
        <div class="ms-form">
          <div class="ms-error-banner" id="ms-error-banner" style="display: none;"></div>

          <h3 class="ms-step-title">${i}</h3>
          <p class="ms-step-description">${a}</p>

          ${U?"":`
          <div class="ms-form-field">
            <label>Suburb <span class="required">*</span></label>
            <select class="ms-form-input" id="ms-suburb-select">
              <option value="">Select your suburb...</option>
              ${T.filter(o=>{var l;return!pe.includes(o.name)||((l=s.suburb)==null?void 0:l.id)===o.id}).map(o=>{var l;return`<option value="${o.id}" ${((l=s.suburb)==null?void 0:l.id)===o.id?"selected":""}>${o.name}</option>`}).join("")}
            </select>
            <div class="ms-hint">This helps members find you in the directory</div>
          </div>
          `}

          ${r?`
          <div class="ms-form-field">
            <label>Business Address</label>
            <input type="text" class="ms-form-input" id="ms-address" value="${s.businessAddress}" placeholder="Enter your business address (optional)">
            <div class="ms-hint">This is where customers can find you</div>
          </div>

          <div class="ms-toggle-field">
            <span class="ms-toggle-label">Display address publicly on my profile</span>
            <label class="ms-toggle">
              <input type="checkbox" id="ms-display-address" ${s.displayAddress?"checked":""}>
              <span class="ms-toggle-slider"></span>
            </label>
          </div>

          <div class="ms-form-field">
            <label>Opening Hours</label>
            <div class="ms-hours-grid">
              ${R.map(o=>`
                <div class="ms-hours-row">
                  <span class="ms-hours-day">${o}</span>
                  <input type="text" class="ms-hours-input" id="ms-hours-${o.toLowerCase()}"
                    value="${s.openingHours[o.toLowerCase()]}"
                    placeholder="e.g., 9am - 5pm or Closed">
                </div>
              `).join("")}
            </div>
          </div>

          <div class="ms-toggle-field">
            <span class="ms-toggle-label">Display opening hours publicly on my profile</span>
            <label class="ms-toggle">
              <input type="checkbox" id="ms-display-hours" ${s.displayOpeningHours?"checked":""}>
              <span class="ms-toggle-slider"></span>
            </label>
          </div>
          `:""}

          <div class="ms-btn-row">
            <button type="button" class="ms-btn ms-btn-secondary" id="ms-back-btn">Back</button>
            <button type="button" class="ms-btn" id="ms-next-btn">Next</button>
          </div>
        </div>
      </div>
    `,Ne(e)}function Ne(e){const t=e.querySelector("#ms-suburb-select"),r=e.querySelector("#ms-address"),i=e.querySelector("#ms-display-address"),a=e.querySelector("#ms-display-hours"),n=e.querySelector("#ms-back-btn"),o=e.querySelector("#ms-next-btn"),l=e.querySelector("#ms-error-banner");t&&t.addEventListener("change",()=>{const c=t.options[t.selectedIndex];c.value?s.suburb={id:c.value,name:c.text}:s.suburb=null}),r&&r.addEventListener("input",()=>{s.businessAddress=r.value}),i&&i.addEventListener("change",()=>{s.displayAddress=i.checked}),a&&a.addEventListener("change",()=>{s.displayOpeningHours=a.checked}),R.forEach(c=>{const d=e.querySelector(`#ms-hours-${c.toLowerCase()}`);d&&d.addEventListener("input",()=>{s.openingHours[c.toLowerCase()]=d.value})}),n.addEventListener("click",()=>{g=3,w(e)}),o.addEventListener("click",async()=>{if(!s.suburb){y(l,"Please select your suburb");return}g=5,await L(g),w(e)})}function De(e){const t=Z(5);e.innerHTML=`
      <div class="ms-container">
        <div class="ms-header">
          <h2>COMPLETE YOUR PROFILE</h2>
          <p>Almost done! Add your online presence.</p>
        </div>
        ${O()}
        <div class="ms-form">
          <div class="ms-error-banner" id="ms-error-banner" style="display: none;"></div>

          <h3 class="ms-step-title">Step ${t}: Links</h3>
          <p class="ms-step-description">Add your website and social media links. All fields are optional.</p>

          <div class="ms-links-grid">
            <div class="ms-link-field">
              <span class="ms-link-label">Website</span>
              <input type="url" class="ms-form-input" id="ms-website" value="${s.website}" placeholder="https://yourwebsite.com">
            </div>
            <div class="ms-link-field">
              <span class="ms-link-label">Instagram</span>
              <input type="url" class="ms-form-input" id="ms-instagram" value="${s.instagram}" placeholder="https://instagram.com/username">
            </div>
            <div class="ms-link-field">
              <span class="ms-link-label">Facebook</span>
              <input type="url" class="ms-form-input" id="ms-facebook" value="${s.facebook}" placeholder="https://facebook.com/page">
            </div>
            <div class="ms-link-field">
              <span class="ms-link-label">LinkedIn</span>
              <input type="url" class="ms-form-input" id="ms-linkedin" value="${s.linkedin}" placeholder="https://linkedin.com/in/username">
            </div>
            <div class="ms-link-field">
              <span class="ms-link-label">TikTok</span>
              <input type="url" class="ms-form-input" id="ms-tiktok" value="${s.tiktok}" placeholder="https://tiktok.com/@username">
            </div>
            <div class="ms-link-field">
              <span class="ms-link-label">YouTube</span>
              <input type="url" class="ms-form-input" id="ms-youtube" value="${s.youtube}" placeholder="https://youtube.com/channel">
            </div>
          </div>

          <div class="ms-btn-row">
            <button type="button" class="ms-btn ms-btn-secondary" id="ms-back-btn">Back</button>
            <button type="button" class="ms-btn" id="ms-submit-btn">Complete Profile</button>
          </div>
        </div>
      </div>
    `,Be(e)}function Be(e){const t=e.querySelector("#ms-back-btn"),r=e.querySelector("#ms-submit-btn"),i=e.querySelector("#ms-error-banner"),a=["website","instagram","facebook","linkedin","tiktok","youtube"];a.forEach(n=>{const o=e.querySelector(`#ms-${n}`),l=o.closest(".ms-link-field");let c=l.querySelector(".ms-field-error");c||(c=document.createElement("div"),c.className="ms-field-error",c.style.cssText="grid-column: 2;",l.appendChild(c)),o.addEventListener("input",()=>{s[n]=o.value,o.classList.remove("error"),c.textContent=""}),o.addEventListener("blur",()=>{const d=o.value.trim();if(!d){o.classList.remove("error"),c.textContent="";return}const p=Y(d,n);p.valid?(p.url!==d&&(o.value=p.url,s[n]=p.url),o.classList.remove("error"),c.textContent=""):(o.classList.add("error"),c.textContent=p.error)})}),t.addEventListener("click",()=>{g=$()?3:4,w(e)}),r.addEventListener("click",async()=>{const n=ye();if(n.length>0){n.forEach(({platform:o,error:l})=>{const c=e.querySelector(`#ms-${o}`),p=c.closest(".ms-link-field").querySelector(".ms-field-error");c.classList.add("error"),p&&(p.textContent=l)}),y(i,"Please fix the highlighted fields before continuing");return}a.forEach(o=>{const l=e.querySelector(`#ms-${o}`);s[o]&&(l.value=s[o])}),r.disabled=!0,r.textContent="Saving...";try{await Le(),Re(e)}catch(o){console.error("Submit error:",o),r.disabled=!1,r.textContent="Complete Profile",y(i,"An error occurred. Please try again.")}})}function Re(e){var c,d;const i=`/members/${(s.businessName||`${((c=u.customFields)==null?void 0:c["first-name"])||""} ${((d=u.customFields)==null?void 0:d["last-name"])||""}`.trim()).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}`,a=[{text:"Creating your profile page",icon:"1",duration:800},{text:"Uploading profile images",icon:"2",duration:1200},{text:"Setting up your categories",icon:"3",duration:900},{text:"Finalizing your listing",icon:"4",duration:700}];e.innerHTML=`
      <div class="ms-container">
        <div class="ms-form ms-loading-screen">
          <div class="ms-loading-spinner"></div>
          <h2 style="margin: 0 0 24px 0; color: #333;">Setting Up Your Profile</h2>
          <div class="ms-loading-steps">
            ${a.map((p,m)=>`
              <div class="ms-loading-step" data-step="${m}">
                <span class="ms-loading-step-icon">${p.icon}</span>
                <span>${p.text}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;const n=e.querySelectorAll(".ms-loading-step");let o=0;function l(){if(o>0&&n[o-1]){n[o-1].classList.remove("active"),n[o-1].classList.add("complete");const p=n[o-1].querySelector(".ms-loading-step-icon");p&&(p.textContent="✓")}if(o<n.length){n[o].classList.add("active");const p=a[o].duration;o++,setTimeout(l,p)}else setTimeout(()=>{je(e,i)},500)}setTimeout(l,300)}function je(e,t){e.innerHTML=`
      <div class="ms-container">
        <div class="ms-form ms-success-screen">
          <div class="ms-success-icon">✓</div>
          <h2 class="ms-success-title">Profile Complete!</h2>
          <p class="ms-success-subtitle">Your MTNS MADE profile is now live and ready to be discovered.</p>
          <div class="ms-success-buttons">
            <a href="${t}" class="ms-success-btn ms-success-btn-primary">View my MTNS MADE Profile</a>
            <a href="/profile/start" class="ms-success-btn ms-success-btn-secondary">Go to my Dashboard</a>
          </div>
        </div>
      </div>
    `}function w(e){switch(g){case 1:$e(e);break;case 2:Ue(e);break;case 3:Oe(e);break;case 4:He(e);break;case 5:De(e);break}}function y(e,t){e.textContent=t,e.style.display="block",e.scrollIntoView({behavior:"smooth",block:"center"})}function Ye(e){e.innerHTML=`
      <div class="ms-container">
        <div class="ms-form">
          <div class="ms-error-banner" style="display: block;">
            Please log in to complete your profile.
          </div>
          <p style="text-align: center; margin-top: 20px;">
            <a href="/login" style="color: #333; font-weight: 600;">Log in</a>
          </p>
        </div>
      </div>
    `}function We(e){e.innerHTML=`
      <div class="ms-container">
        <div class="ms-form" style="text-align: center; padding: 48px 32px;">
          <div style="font-size: 48px; margin-bottom: 16px;">&#10003;</div>
          <h2 style="margin: 0 0 8px 0;">Profile Already Complete</h2>
          <p style="color: #666; margin-bottom: 24px;">You've already completed your profile setup.</p>
          <a href="/profile/start" class="ms-btn" style="display: inline-block; text-decoration: none;">Go to Dashboard</a>
        </div>
      </div>
    `}function J(e,t){e.innerHTML=`
      <div class="ms-container">
        <div class="ms-form">
          <div class="ms-error-banner" style="display: block;">${t}</div>
        </div>
      </div>
    `}async function V(){var r,i,a;const e=document.querySelector(".onboarding-form")||document.querySelector(".supabase-onboarding-container");if(!e){console.warn("Could not find onboarding container (.onboarding-form or .supabase-onboarding-container)");return}const t=document.createElement("style");t.textContent=ue,document.head.appendChild(t),e.innerHTML='<div class="ms-loading">Loading...</div>';try{await me(),b=window.supabase.createClient(q,C);const{data:n}=await window.$memberstackDom.getCurrentMember();if(!n){Ye(e);return}if(u=n,!await xe(u.id)){J(e,"Unable to load your profile. Please refresh or contact support.");return}if(String((r=n.customFields)==null?void 0:r["onboarding-complete"])==="true"){We(e);return}await he(),await ve();const l=(a=(i=n.customFields)==null?void 0:i.suburb)==null?void 0:a.trim(),c=l&&T.find(p=>p.name===l);c?(s.suburb={id:c.id,name:c.name},U=!0):l&&console.warn("Suburb from sign-up not found, asking again:",l);const d=await Ce();d&&d>1&&(g=d===4&&$()?5:d,console.log("Resuming onboarding from step",g)),w(e)}catch(n){console.error("Init error:",n),J(e,"Error loading onboarding. Please refresh the page.")}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",V):V()})();
