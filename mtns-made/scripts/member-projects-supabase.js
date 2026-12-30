(function(){console.log("Member projects Supabase script loaded");const z="https://epszwomtxkpjegbjbixr.supabase.co",k="sb_publishable_567NLTP3qU8_ONMFs44eow_WoNrIlCH";async function v(e,t){const i=window.$memberstackDom,r=(i&&typeof i.getMemberCookie=="function"?await i.getMemberCookie():"")||"",o=await fetch(`${z}/functions/v1/${e}`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${k}`,apikey:k,"X-Member-Token":r},body:JSON.stringify(t)}),s=await o.json().catch(()=>({}));if(o.status===401&&window.dispatchEvent(new CustomEvent("mtns:login-expired")),!o.ok||s.success===!1){const c=new Error(s.error||`${e} failed`);throw c.status=o.status,c}return s}async function ee(e,t,i){const r=await v("member-upload",{action:"sign",bucket:e,path:t}),{error:o}=await _.storage.from(e).uploadToSignedUrl(r.path,r.token,i,{cacheControl:"3600",contentType:i.type||void 0});if(o)throw o;return r.publicUrl}async function te(e,t={}){try{const i=window.$memberstackDom,r=(i&&typeof i.getMemberCookie=="function"?await i.getMemberCookie():"")||"",o=await fetch(`${z}/functions/v1/member-self`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${k}`,apikey:k,"X-Member-Token":r},body:JSON.stringify({action:e,...t})}),s=await o.json().catch(()=>({}));return o.status===401&&window.dispatchEvent(new CustomEvent("mtns:login-expired")),o.ok?{data:"member"in s?s.member:s,error:null}:{data:null,error:{message:s.error||`member-self ${e} failed`,status:o.status}}}catch(i){return{data:null,error:i}}}const re="project-images",S=20,oe={emerging:2,professional:5,"small-business":5,"not-for-profit":5,"large-business":8,"spaces-suppliers":5};let _=null,b=null,f=[],h={directories:[],subDirectories:[]},M=!1;const ie=`
    .mp-container {
      font-family: inherit;
      width: 100% !important;
      max-width: 100% !important;
      box-sizing: border-box !important;
      overflow-x: visible !important;
      overflow: visible !important;
    }
    .mp-container * {
      box-sizing: border-box !important;
    }
    .mp-projects-list {
      width: 100% !important;
      max-width: 100% !important;
    }
    .mp-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }
    .mp-header h2 {
      margin: 0;
      font-size: 24px;
      color: #333;
    }
    .mp-header-right {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .mp-project-count {
      font-size: 14px;
      color: #666;
    }
    .mp-btn-disabled {
      background: #ccc !important;
      cursor: not-allowed !important;
    }
    .mp-btn-disabled:hover {
      background: #ccc !important;
    }
    .mp-btn {
      background: #333;
      color: #fff;
      border: none;
      padding: 10px 20px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      transition: background 0.2s;
    }
    .mp-btn:hover {
      background: #555;
    }
    .mp-btn:disabled {
      background: #999;
      cursor: not-allowed;
    }
    .mp-btn-secondary {
      background: #fff;
      color: #333;
      border: 1px solid #ddd;
    }
    .mp-btn-secondary:hover {
      background: #f5f5f5;
    }
    .mp-btn-danger {
      background: #dc3545;
    }
    .mp-btn-danger:hover {
      background: #c82333;
    }
    .mp-btn-small {
      padding: 6px 12px;
      font-size: 12px;
    }
    a.mp-btn {
      text-decoration: none !important;
      display: inline-block;
    }
    .mp-view-btn {
      background: #007bff !important;
      color: #fff !important;
      border: none !important;
    }
    .mp-view-btn:hover {
      background: #0056b3 !important;
    }
    .mp-loading {
      text-align: center;
      padding: 40px;
      color: #666;
    }
    .mp-empty {
      text-align: center;
      padding: 40px;
      background: #f9f9f9;
      border-radius: 8px;
      border: 2px dashed #ddd;
    }
    .mp-empty p {
      margin: 0 0 16px 0;
      color: #666;
    }
    .mp-project-card {
      border: 1px solid #e0e0e0 !important;
      border-radius: 8px !important;
      margin-bottom: 12px !important;
      background: #fff !important;
      overflow: visible !important;
      position: relative !important;
      box-sizing: border-box !important;
      width: 100% !important;
      max-width: 100% !important;
    }
    .mp-project-card * {
      box-sizing: border-box;
    }
    .mp-project-header {
      display: flex !important;
      justify-content: space-between !important;
      align-items: center !important;
      padding: 16px 20px !important;
      flex-wrap: nowrap !important;
    }
    .mp-project-header-left {
      display: flex !important;
      align-items: center !important;
      gap: 10px !important;
      cursor: pointer;
      flex: 1;
      min-width: 0;
    }
    .mp-project-header-left:hover .mp-project-title {
      color: #555;
    }
    .mp-project-header-actions {
      display: flex !important;
      gap: 8px !important;
      flex-shrink: 0 !important;
      visibility: visible !important;
      opacity: 1 !important;
      margin-left: auto !important;
      position: relative !important;
      z-index: 10 !important;
    }
    .mp-project-header-actions button,
    .mp-project-header-actions a {
      display: inline-flex !important;
      visibility: visible !important;
      opacity: 1 !important;
      white-space: nowrap !important;
    }
    .mp-toggle-icon {
      font-size: 10px;
      color: #999;
      transition: transform 0.2s;
    }
    .mp-toggle-icon.open {
      transform: rotate(90deg);
    }
    .mp-project-title {
      margin: 0 !important;
      font-size: 16px !important;
      font-weight: 600 !important;
      color: #333 !important;
      text-transform: none !important;
      letter-spacing: normal !important;
    }
    .mp-project-content {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.5s ease-out;
      border-top: 0 solid #e0e0e0;
    }
    .mp-project-content.open {
      max-height: 2000px;
      border-top-width: 1px;
    }
    .mp-project-fields {
      padding: 20px;
    }
    .mp-field {
      margin-bottom: 16px;
    }
    .mp-field:last-child {
      margin-bottom: 0;
    }
    .mp-field-label {
      font-size: 12px;
      font-weight: 600;
      color: #666;
      margin-bottom: 4px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .mp-field-value {
      padding: 8px 12px;
      background: #f5f5f5;
      border-radius: 4px;
      min-height: 20px;
      color: #333;
    }
    .mp-field-value.empty {
      color: #999;
      font-style: italic;
    }
    .mp-modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
    }
    .mp-modal {
      background: #fff;
      border-radius: 8px;
      width: 90%;
      max-width: 600px;
      max-height: 90vh;
      overflow-y: auto;
    }
    .mp-modal-header {
      padding: 20px;
      border-bottom: 1px solid #e0e0e0;
    }
    .mp-modal-header h3 {
      margin: 0;
      font-size: 20px;
      color: #333;
    }
    .mp-modal-body {
      padding: 20px;
    }
    .mp-modal-footer {
      padding: 20px;
      border-top: 1px solid #e0e0e0;
      display: flex;
      gap: 10px;
      justify-content: flex-end;
    }
    .mp-form-field {
      margin-bottom: 20px;
    }
    .mp-form-field label {
      display: block;
      font-size: 14px;
      font-weight: 600;
      color: #333;
      margin-bottom: 6px;
    }
    .mp-form-field label span {
      color: #dc3545;
    }
    .mp-form-input {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
      font-family: inherit;
      box-sizing: border-box;
    }
    .mp-form-input:focus {
      outline: none;
      border-color: #333;
    }
    textarea.mp-form-input {
      min-height: 80px;
      resize: vertical;
    }
    .mp-form-input.error {
      border-color: #dc3545;
    }
    .mp-form-input.valid {
      border-color: #28a745;
    }
    .mp-input-hint {
      font-size: 11px;
      color: #666;
      margin-top: 4px;
    }
    .mp-input-error {
      font-size: 11px;
      color: #dc3545;
      margin-top: 4px;
      display: none;
    }
    .mp-input-error.visible {
      display: block;
    }

    /* Category Selector Styles */
    .mp-category-section {
      margin-bottom: 20px;
    }
    .mp-category-section h4 {
      margin: 0 0 12px 0;
      font-size: 14px;
      font-weight: 600;
      color: #333;
    }
    .mp-parent-categories {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 16px;
    }
    .mp-parent-btn {
      padding: 8px 16px;
      border: 1px solid #333;
      border-radius: 20px;
      background: #fff;
      color: #333;
      font-size: 13px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .mp-parent-btn:hover {
      background: #f5f5f5;
    }
    .mp-parent-btn.active {
      background: #333;
      color: #fff;
    }
    .mp-child-categories {
      display: none;
      flex-wrap: wrap;
      gap: 8px;
      padding: 16px;
      background: #f9f9f9;
      border-radius: 8px;
      margin-top: 12px;
    }
    .mp-child-categories.visible {
      display: flex;
    }
    .mp-child-btn {
      padding: 6px 14px;
      border: 1px solid #ddd;
      border-radius: 16px;
      background: #fff;
      color: #666;
      font-size: 12px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .mp-child-btn:hover {
      border-color: #333;
      color: #333;
    }
    .mp-child-btn.selected {
      background: #e8f4fc;
      border-color: #007bff;
      color: #007bff;
    }
    .mp-selected-categories {
      margin-top: 16px;
      padding: 12px;
      background: #f0f0f0;
      border-radius: 8px;
    }
    .mp-selected-categories h5 {
      margin: 0 0 8px 0;
      font-size: 12px;
      font-weight: 600;
      color: #666;
      text-transform: uppercase;
    }
    .mp-selected-list {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .mp-selected-tag {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      background: #333;
      color: #fff;
      border-radius: 12px;
      font-size: 12px;
    }
    .mp-selected-tag button {
      background: none;
      border: none;
      color: #fff;
      cursor: pointer;
      padding: 0;
      font-size: 14px;
      line-height: 1;
    }

    /* Image Upload Styles */
    .mp-image-section {
      margin-bottom: 20px;
    }
    .mp-image-section h4 {
      margin: 0 0 12px 0;
      font-size: 14px;
      font-weight: 600;
      color: #333;
    }

    /* Feature Image */
    .mp-feature-upload {
      margin-bottom: 20px;
    }
    .mp-feature-upload-area {
      aspect-ratio: 16/9;
      border: 2px dashed #ddd;
      border-radius: 8px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s;
      background: #fafafa;
      position: relative;
      overflow: hidden;
    }
    .mp-feature-upload-area:hover {
      border-color: #333;
      background: #f5f5f5;
    }
    .mp-feature-upload-area.has-image {
      border-style: solid;
      border-color: #ddd;
    }
    .mp-feature-upload-area img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      position: absolute;
      top: 0;
      left: 0;
    }
    .mp-feature-upload-area .mp-upload-placeholder {
      text-align: center;
      color: #999;
      font-size: 14px;
    }
    .mp-feature-upload-area .mp-upload-placeholder span {
      display: block;
      font-size: 32px;
      margin-bottom: 8px;
    }
    .mp-feature-upload-area .mp-remove-image {
      position: absolute;
      top: 8px;
      right: 8px;
      background: rgba(220, 53, 69, 0.9);
      color: #fff;
      border: none;
      border-radius: 50%;
      width: 28px;
      height: 28px;
      cursor: pointer;
      font-size: 16px;
      line-height: 1;
      display: none;
    }
    .mp-feature-upload-area.has-image .mp-remove-image {
      display: block;
    }
    .mp-feature-upload-area.has-image .mp-upload-placeholder {
      display: none;
    }

    /* Gallery Grid */
    .mp-gallery-section {
      margin-top: 20px;
    }
    .mp-gallery-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }
    .mp-gallery-header h4 {
      margin: 0;
      font-size: 14px;
      font-weight: 600;
      color: #333;
    }
    .mp-gallery-count {
      font-size: 12px;
      color: #666;
    }
    .mp-gallery-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
    }
    .mp-gallery-item {
      aspect-ratio: 1;
      border: 2px dashed #ddd;
      border-radius: 8px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s;
      background: #fafafa;
      position: relative;
      overflow: hidden;
    }
    .mp-gallery-item:hover {
      border-color: #333;
      background: #f5f5f5;
    }
    .mp-gallery-item.has-image {
      border-style: solid;
      border-color: #ddd;
      cursor: grab;
    }
    .mp-gallery-item.has-image:active {
      cursor: grabbing;
    }
    .mp-gallery-item.dragging {
      opacity: 0.5;
    }
    .mp-gallery-item.drag-over {
      border-color: #007bff;
      border-width: 3px;
    }
    .mp-gallery-item img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      position: absolute;
      top: 0;
      left: 0;
    }
    .mp-gallery-item .mp-upload-placeholder {
      text-align: center;
      color: #999;
      font-size: 12px;
    }
    .mp-gallery-item .mp-upload-placeholder span {
      display: block;
      font-size: 24px;
      margin-bottom: 4px;
    }
    .mp-gallery-item .mp-remove-image {
      position: absolute;
      top: 4px;
      right: 4px;
      background: rgba(220, 53, 69, 0.9);
      color: #fff;
      border: none;
      border-radius: 50%;
      width: 24px;
      height: 24px;
      cursor: pointer;
      font-size: 14px;
      line-height: 1;
      display: none;
      z-index: 10;
    }
    .mp-gallery-item.has-image .mp-remove-image {
      display: block;
    }
    .mp-gallery-item.has-image .mp-upload-placeholder {
      display: none;
    }
    .mp-gallery-item .mp-drag-handle {
      position: absolute;
      bottom: 4px;
      left: 4px;
      background: rgba(0,0,0,0.5);
      color: #fff;
      border-radius: 4px;
      padding: 2px 6px;
      font-size: 10px;
      display: none;
    }
    .mp-gallery-item.has-image .mp-drag-handle {
      display: block;
    }

    /* Upload Progress */
    .mp-upload-progress {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: #e0e0e0;
    }
    .mp-upload-progress-bar {
      height: 100%;
      background: #007bff;
      transition: width 0.3s;
    }

    /* Display styles for project card */
    .mp-categories-display {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .mp-category-tag {
      padding: 4px 10px;
      background: #e8f4fc;
      color: #007bff;
      border-radius: 12px;
      font-size: 11px;
    }
    .mp-images-display {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
    }
    .mp-images-display img {
      width: 100%;
      aspect-ratio: 1;
      object-fit: cover;
      border-radius: 4px;
    }
    .mp-images-display .mp-feature-thumb {
      grid-column: span 4;
      aspect-ratio: 16/9;
    }

    /* Progress Bar Styles */
    .mp-progress-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(255, 255, 255, 0.95);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 10001;
    }
    .mp-progress-container {
      width: 320px;
      text-align: center;
    }
    .mp-progress-title {
      font-size: 18px;
      font-weight: 600;
      color: #333;
      margin-bottom: 24px;
    }
    .mp-progress-bar-wrapper {
      width: 100%;
      height: 8px;
      background: #e0e0e0;
      border-radius: 4px;
      overflow: hidden;
      margin-bottom: 16px;
    }
    .mp-progress-bar-fill {
      height: 100%;
      background: linear-gradient(90deg, #333 0%, #555 50%, #333 100%);
      background-size: 200% 100%;
      border-radius: 4px;
      transition: width 0.5s ease-out;
      animation: mp-progress-shimmer 1.5s infinite;
    }
    @keyframes mp-progress-shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
    .mp-progress-status {
      font-size: 14px;
      color: #666;
      min-height: 20px;
      transition: opacity 0.3s;
    }
    .mp-progress-status.fade {
      opacity: 0;
    }
    .mp-progress-spinner {
      width: 40px;
      height: 40px;
      border: 3px solid #e0e0e0;
      border-top-color: #333;
      border-radius: 50%;
      animation: mp-spin 1s linear infinite;
      margin: 0 auto 20px;
    }
    .mp-progress-done-icon {
      font-size: 32px;
      line-height: 1;
      margin-bottom: 16px;
      color: #333;
    }
    .mp-progress-actions {
      display: flex;
      gap: 12px;
      justify-content: center;
      margin-top: 24px;
    }
    @keyframes mp-spin {
      to { transform: rotate(360deg); }
    }
  `;function ae(){return window.supabase?(_=window.supabase.createClient(z,k),console.log("Supabase client initialized"),!0):(console.error("Supabase JS library not loaded"),!1)}function U(e){if(!e)return 2;const t=e.toLowerCase();return oe[t]||2}function E(e){if(!e||e.trim()==="")return"";let t=e.trim();/^https?:\/\//i.test(t)||(t="https://"+t);try{return new URL(t),t}catch{return""}}function j(e){if(!e||e.trim()==="")return!0;let t=e.trim();/^https?:\/\//i.test(t)||(t="https://"+t);try{const i=new URL(t);if(!i.hostname||!i.hostname.includes("."))return!1;const r=i.hostname.split(".");return!(r[r.length-1].length<2)}catch{return!1}}function $(e){if(!e||e.trim()==="")return!0;let t=e.trim();/^https?:\/\//i.test(t)||(t="https://"+t);try{const r=new URL(t).hostname.toLowerCase();return!!(r.includes("youtube.com")||r.includes("youtu.be")||r.includes("vimeo.com"))}catch{return!1}}async function se(){try{const{data:e,error:t}=await _.from("directories").select("id, webflow_id, name, slug").order("display_order");if(t)throw t;const{data:i,error:r}=await _.from("sub_directories").select("id, webflow_id, name, slug, directory_slug").order("name");if(r)throw r;return console.log(`Loaded ${e.length} directories and ${i.length} sub-directories`),{directories:e,subDirectories:i}}catch(e){return console.error("Error loading categories:",e),{directories:[],subDirectories:[]}}}async function ne(e){try{const i=(await v("member-projects",{action:"list"})).projects||[];return console.log(`Loaded ${i.length} projects for member ${e}`),i}catch(t){return console.error("Error loading projects:",t),[]}}async function le(e){try{const{categories:t,...i}=e,r=await v("member-projects",{action:"save",fields:i,categories:t||[]});return console.log("Project created:",r.project.id),r.project}catch(t){throw console.error("Error creating project:",t),t}}async function de(e,t){try{const{categories:i,...r}=t,o=await v("member-projects",{action:"save",id:e,fields:r,categories:i||[]});return console.log("Project updated:",e),o.project}catch(i){throw console.error("Error updating project:",i),i}}async function ce(e){try{return await v("member-projects",{action:"delete",id:e}),console.log("Project deleted:",e),!0}catch(t){throw console.error("Error deleting project:",t),t}}const T=3*1024*1024,pe=400*1024,q=1600;async function me(e){const t=(e.size/1024/1024).toFixed(1);return e.size<=pe?(console.log(`Image ${e.name} is ${t}MB - no compression needed`),e):(console.log(`Compressing image ${e.name} from ${t}MB...`),new Promise((i,r)=>{const o=new Image,s=document.createElement("canvas"),c=s.getContext("2d");o.onload=()=>{let{width:n,height:a}=o;if(n>q||a>q){const m=Math.min(q/n,q/a);n=Math.round(n*m),a=Math.round(a*m)}s.width=n,s.height=a,c.fillStyle="#ffffff",c.fillRect(0,0,n,a),c.drawImage(o,0,0,n,a);const d=m=>{s.toBlob(p=>{if(!p){r(new Error("Failed to compress image"));return}const u=(p.size/1024/1024).toFixed(1);if(console.log(`Compressed to ${u}MB at quality ${m}`),p.size>=e.size&&e.size<=T){i({file:e,compressed:!1,originalSize:t,finalSize:t});return}if(p.size<=T||m<=.3){const l=new File([p],e.name,{type:"image/jpeg",lastModified:Date.now()});i(l)}else d(m-.1)},"image/jpeg",m)};d(.8)},o.onerror=()=>r(new Error("Failed to load image for compression")),o.src=URL.createObjectURL(e)}))}async function A(e,t){const i=await me(e),r=Date.now(),o=i.type==="image/jpeg"?"jpg":e.name.split(".").pop(),s=await ee(re,`${t||"new"}/${r}.${o}`,i);return console.log("Image uploaded:",s),s}function N(e){const t=h.subDirectories.find(i=>i.id===e);return t?t.name:e}function ue(e){return h.subDirectories.filter(t=>t.directory_slug===e)}function D(e){const t=e.querySelector("#mp-form-external_link"),i=e.querySelector("#mp-url-error");if(!t||!i)return;const r=()=>{const o=t.value.trim();o===""?(t.classList.remove("error","valid"),i.classList.remove("visible")):j(o)?(t.classList.remove("error"),t.classList.add("valid"),i.classList.remove("visible")):(t.classList.remove("valid"),t.classList.add("error"),i.classList.add("visible"))};t.addEventListener("blur",r),t.addEventListener("input",()=>{t.classList.contains("error")&&j(t.value)&&(t.classList.remove("error"),t.classList.add("valid"),i.classList.remove("visible"))}),t.value.trim()&&r()}function F(e){const t=e.querySelector("#mp-form-showreel_link"),i=e.querySelector("#mp-showreel-error");if(!t||!i)return;const r=()=>{const o=t.value.trim();o===""?(t.classList.remove("error","valid"),i.classList.remove("visible")):$(o)?(t.classList.remove("error"),t.classList.add("valid"),i.classList.remove("visible")):(t.classList.remove("valid"),t.classList.add("error"),i.classList.add("visible"))};t.addEventListener("blur",r),t.addEventListener("input",()=>{t.classList.contains("error")&&$(t.value)&&(t.classList.remove("error"),t.classList.add("valid"),i.classList.remove("visible"))}),t.value.trim()&&r()}const R=e=>new Promise(t=>setTimeout(t,e));function B(e){const t=document.createElement("div");return t.className="mp-progress-overlay",t.id="mp-progress-overlay",t.innerHTML=`
      <div class="mp-progress-container">
        <div class="mp-progress-spinner"></div>
        <div class="mp-progress-title">${e}</div>
        <div class="mp-progress-bar-wrapper">
          <div class="mp-progress-bar-fill" style="width: 5%;"></div>
        </div>
        <div class="mp-progress-status">Starting...</div>
      </div>
    `,document.body.appendChild(t),t}function y(e,t,i){if(!e)return;const r=e.querySelector(".mp-progress-bar-fill"),o=e.querySelector(".mp-progress-status");r&&(r.style.width=t+"%"),o&&(o.classList.add("fade"),setTimeout(()=>{o.textContent=i,o.classList.remove("fade")},150))}function P(e,{title:t,message:i,viewUrl:r}){if(!e)return;const o=e.querySelector(".mp-progress-container");o.innerHTML=`
      <div class="mp-progress-done-icon">${r?"&#10003;":"&#8987;"}</div>
      <div class="mp-progress-title">${t}</div>
      <div class="mp-progress-status">${i}</div>
      <div class="mp-progress-actions">
        ${r?`<a href="${r}" target="_blank" class="mp-btn">View project</a>`:""}
        <button type="button" class="mp-btn mp-btn-secondary mp-progress-close">Done</button>
      </div>
    `,o.querySelector(".mp-progress-close").addEventListener("click",()=>e.remove())}function O(e){return e&&e.slug?`/projects/${encodeURIComponent(e.slug)}`:null}async function H(e){try{const t=await fetch(`${e}?check=${Date.now()}`,{method:"HEAD",cache:"no-store"});return{ok:t.ok,lastModified:t.headers.get("last-modified")}}catch{return{ok:!1,lastModified:null}}}async function G(e,t){const i=Date.now()+t;for(;Date.now()<i;){await R(2500);try{const o=((await v("member-projects",{action:"list"})).projects||[]).find(s=>s.id===e);if(o&&o.webflow_id)return o}catch{}}return null}async function Y(e,t,i){const r=Date.now()+i;for(;Date.now()<r;){const o=await H(e);if(o.ok&&(!t||o.lastModified&&o.lastModified!==t))return!0;await R(2500)}return!1}function C(e){const t=f.findIndex(i=>i.id===e.id);t>-1?f[t]=e:f.push(e),f.sort((i,r)=>(i.display_order||0)-(r.display_order||0))}async function V(e,t){const i=await G(e,24e4);i&&(C(i),x(t))}async function ge(e,t){const i=B("Creating Project");y(i,15,"Saving your project...");let r;try{r=await le(e)}catch(s){throw i.remove(),s}C(r),x(t),y(i,45,"Saved. Building your project page...");const o=await G(r.id,45e3);if(o){C(o),x(t),y(i,80,"Publishing to the website...");const s=O(o);if(s&&await Y(s,null,3e4)){y(i,100,"Live"),P(i,{title:"Your project is live",message:"It now shows on your public profile.",viewUrl:s});return}}else V(r.id,t);P(i,{title:"Project saved",message:"The website is taking a little longer than usual to publish it. It should appear within a few minutes, and a View button will show on the project when it does."})}async function fe(e,t,i){const r=B("Saving Changes"),o=e.webflow_id?O(e):null,s=o?(await H(o)).lastModified:null;y(r,20,"Saving your changes...");let c;try{c=await de(e.id,t)}catch(n){throw r.remove(),n}if(C(c),x(i),o&&s){if(y(r,60,"Saved. Publishing your changes to the website..."),await Y(o,s,45e3)){y(r,100,"Live"),P(r,{title:"Your changes are live",message:"Your project page has been updated.",viewUrl:o});return}}else e.webflow_id||V(e.id,i);P(r,{title:"Changes saved",message:"The website can take a minute or two to show them. If your project page looks unchanged, refresh it shortly."})}function x(e){var c;if(!M){e.innerHTML=`
        <div class="mp-empty">
          <p>Complete your profile to start adding projects to your portfolio.</p>
          <a href="/profile/onboarding" class="mp-btn">Complete Profile</a>
        </div>
      `;return}if(f.length===0){e.innerHTML=`
        <div class="mp-empty">
          <p>You don't have any projects yet</p>
          <button class="mp-btn" id="mp-add-first">Add Your First Project</button>
        </div>
      `,e.querySelector("#mp-add-first").addEventListener("click",()=>Q(e));return}const t=(c=b==null?void 0:b.customFields)==null?void 0:c["membership-type"],i=U(t),o=i-f.length<=0;let s=`
      <div class="mp-header">
        <h2>My Projects</h2>
        <div class="mp-header-right">
          <span class="mp-project-count">${f.length} of ${i} projects</span>
          <button class="mp-btn ${o?"mp-btn-disabled":""}" id="mp-add-project" ${o?"disabled":""}>
            ${o?"Limit Reached":"Add Another Project"}
          </button>
        </div>
      </div>
      <div class="mp-projects-list">
    `;f.forEach((n,a)=>{s+=be(n)}),s+="</div>",e.innerHTML=s,e.querySelector("#mp-add-project").addEventListener("click",()=>{var d;const n=(d=b==null?void 0:b.customFields)==null?void 0:d["membership-type"],a=U(n);if(f.length>=a){ve(a,n);return}Q(e)}),e.querySelectorAll(".mp-project-card").forEach((n,a)=>{const d=f[a];he(n,d,e)})}function be(e,t){let i="";const r=e.description||"";i+=`
      <div class="mp-field">
        <div class="mp-field-label">Description</div>
        <div class="mp-field-value ${r?"":"empty"}">
          ${r||"No description"}
        </div>
      </div>
    `;const o=e.categories||[];i+=`
      <div class="mp-field">
        <div class="mp-field-label">Categories</div>
        <div class="mp-categories-display">
          ${o.length>0?o.map(a=>`<span class="mp-category-tag">${N(a)}</span>`).join(""):'<span class="mp-field-value empty">No categories selected</span>'}
        </div>
      </div>
    `;const s=e.feature_image_url,c=e.gallery_images||[];return(s||c.length>0)&&(i+=`
        <div class="mp-field">
          <div class="mp-field-label">Images</div>
          <div class="mp-images-display">
            ${s?`<img src="${e.feature_image_url}" class="mp-feature-thumb" alt="Feature">`:""}
            ${c.map((a,d)=>`<img src="${a}" alt="Gallery ${d+1}">`).join("")}
          </div>
        </div>
      `),e.external_link&&(i+=`
        <div class="mp-field">
          <div class="mp-field-label">External Link</div>
          <div class="mp-field-value">
            <a href="${e.external_link}" target="_blank">${e.external_link}</a>
          </div>
        </div>
      `),e.showreel_link&&(i+=`
        <div class="mp-field">
          <div class="mp-field-label">Showreel</div>
          <div class="mp-field-value">
            <a href="${e.showreel_link}" target="_blank">${e.showreel_link}</a>
          </div>
        </div>
      `),`
      <div class="mp-project-card" data-project-id="${e.id}">
        <div class="mp-project-header">
          <div class="mp-project-header-left mp-toggle-details">
            <span class="mp-toggle-icon">&#9654;</span>
            <h3 class="mp-project-title">${e.name||"Untitled Project"}</h3>
          </div>
          <div class="mp-project-header-actions">
            ${e.webflow_id?`<a href="/projects/${e.slug}" target="_blank" class="mp-btn mp-btn-secondary mp-btn-small mp-view-btn">View</a>`:""}
            <button class="mp-btn mp-btn-secondary mp-btn-small mp-edit-btn">Edit</button>
            <button class="mp-btn mp-btn-danger mp-btn-small mp-delete-btn">Delete</button>
          </div>
        </div>
        <div class="mp-project-content">
          <div class="mp-project-fields">
            ${i}
          </div>
        </div>
      </div>
    `}function he(e,t,i){const r=e.querySelector(".mp-project-content"),o=e.querySelector(".mp-toggle-details"),s=e.querySelector(".mp-toggle-icon"),c=e.querySelector(".mp-edit-btn"),n=e.querySelector(".mp-delete-btn");o.addEventListener("click",a=>{a.stopPropagation();const d=r.classList.toggle("open");s.classList.toggle("open",d)}),c.addEventListener("click",a=>{a.stopPropagation(),xe(t,i)}),n.addEventListener("click",async()=>{if(confirm("Are you sure you want to delete this project?")){n.disabled=!0,n.textContent="Deleting...";try{const a=t.name,d=t.id;await ce(d),f=f.filter(m=>m.id!==d),x(i)}catch(a){console.error("Error deleting project:",a),alert("Error deleting project. Please try again."),n.disabled=!1,n.textContent="Delete"}}})}function W(e=[]){let t=`
      <div class="mp-category-section">
        <h4>Choose Project Categories</h4>
        <p style="font-size: 12px; color: #666; margin: 0 0 12px 0;">Select a category to see subcategories. You can choose from multiple categories.</p>
        <div class="mp-parent-categories">
    `;return h.directories.forEach(i=>{t+=`<button type="button" class="mp-parent-btn" data-parent="${i.slug}">${i.name}</button>`}),t+="</div>",h.directories.forEach(i=>{const r=ue(i.slug);t+=`<div class="mp-child-categories" data-parent="${i.slug}">`,r.forEach(o=>{const s=e.includes(o.id);t+=`<button type="button" class="mp-child-btn ${s?"selected":""}" data-id="${o.id}">${o.name}</button>`}),t+="</div>"}),t+=`
        <div class="mp-selected-categories" style="${e.length?"":"display: none;"}">
          <h5>Selected Categories</h5>
          <div class="mp-selected-list"></div>
        </div>
      </div>
    `,t}function X(e,t,i){const r=e.querySelectorAll(".mp-parent-btn"),o=e.querySelectorAll(".mp-child-categories"),s=e.querySelector(".mp-selected-list"),c=e.querySelector(".mp-selected-categories");function n(){s.innerHTML=t.map(a=>`<span class="mp-selected-tag">${N(a)}<button type="button" data-id="${a}">&times;</button></span>`).join(""),c.style.display=t.length?"":"none",e.querySelectorAll(".mp-child-btn").forEach(a=>{a.classList.toggle("selected",t.includes(a.dataset.id))})}r.forEach(a=>{a.addEventListener("click",()=>{const d=a.dataset.parent,m=a.classList.contains("active");r.forEach(p=>p.classList.remove("active")),o.forEach(p=>p.classList.remove("visible")),m||(a.classList.add("active"),e.querySelector(`.mp-child-categories[data-parent="${d}"]`).classList.add("visible"))})}),e.querySelectorAll(".mp-child-btn").forEach(a=>{a.addEventListener("click",()=>{const d=a.dataset.id,m=t.indexOf(d);m>-1?t.splice(m,1):t.push(d),n()})}),s.addEventListener("click",a=>{if(a.target.tagName==="BUTTON"){const d=a.target.dataset.id,m=t.indexOf(d);m>-1&&(t.splice(m,1),n())}}),n()}function J(e={}){const t=(e.gallery_images||[]).length;return`
      <div class="mp-image-section">
        <div class="mp-feature-upload">
          <h4>Feature Image</h4>
          <div class="mp-feature-upload-area ${e.feature_image_url?"has-image":""}" id="mp-feature-upload">
            ${e.feature_image_url?`<img src="${e.feature_image_url}" alt="Feature">`:""}
            <div class="mp-upload-placeholder"><span>+</span>Click to upload feature image</div>
            <button type="button" class="mp-remove-image">&times;</button>
            <input type="file" accept="image/*" style="display: none;" id="mp-feature-input">
          </div>
        </div>

        <div class="mp-gallery-section">
          <div class="mp-gallery-header">
            <h4>Gallery Images</h4>
            <span class="mp-gallery-count"><span id="mp-gallery-count-num">${t}</span> / ${S}</span>
          </div>
          <div class="mp-gallery-grid" id="mp-gallery-grid">
            ${(e.gallery_images||[]).map((i,r)=>`
              <div class="mp-gallery-item has-image" data-index="${r}" draggable="true">
                <img src="${i}" alt="Gallery ${r+1}">
                <button type="button" class="mp-remove-image">&times;</button>
                <span class="mp-drag-handle">Drag</span>
              </div>
            `).join("")}
            ${t<S?`
              <div class="mp-gallery-item mp-gallery-add" id="mp-gallery-add">
                <div class="mp-upload-placeholder"><span>+</span>Add</div>
                <input type="file" accept="image/*" multiple style="display: none;" id="mp-gallery-input">
              </div>
            `:""}
          </div>
        </div>
      </div>
    `}function K(e,t,i){const r=e.querySelector("#mp-feature-upload"),o=e.querySelector("#mp-feature-input");r.addEventListener("click",s=>{if(s.target.classList.contains("mp-remove-image")){s.stopPropagation(),t.feature_image_url="",r.classList.remove("has-image");const c=r.querySelector("img");c&&c.remove();return}r.classList.contains("has-image")||o.click()}),o.addEventListener("change",async s=>{const c=s.target.files[0];if(c){try{r.style.opacity="0.5";const n=await A(c,t.id);t.feature_image_url=n,r.classList.add("has-image");let a=r.querySelector("img");a||(a=document.createElement("img"),r.insertBefore(a,r.firstChild)),a.src=n,a.alt="Feature",r.style.opacity="1"}catch(n){console.error("Error uploading feature image:",n),alert("Error uploading image. Please try again."),r.style.opacity="1"}o.value=""}}),ye(e,t,i)}function ye(e,t,i){const r=e.querySelector("#mp-gallery-grid"),o=e.querySelector("#mp-gallery-input"),s=e.querySelector("#mp-gallery-add"),c=e.querySelector("#mp-gallery-count-num");t.gallery_images||(t.gallery_images=[]);function n(){if(r.innerHTML="",t.gallery_images.forEach((p,u)=>{const l=document.createElement("div");l.className="mp-gallery-item has-image",l.dataset.index=u,l.draggable=!0,l.innerHTML=`
          <img src="${p}" alt="Gallery ${u+1}">
          <button type="button" class="mp-remove-image">&times;</button>
          <span class="mp-drag-handle">Drag</span>
        `,r.appendChild(l)}),t.gallery_images.length<S){const p=document.createElement("div");p.className="mp-gallery-item mp-gallery-add",p.id="mp-gallery-add",p.innerHTML=`
          <div class="mp-upload-placeholder"><span>+</span>Add</div>
          <input type="file" accept="image/*" multiple style="display: none;" id="mp-gallery-input">
        `,r.appendChild(p);const u=p.querySelector("#mp-gallery-input");p.addEventListener("click",()=>u.click()),u.addEventListener("change",m)}c.textContent=t.gallery_images.length,a(),d()}function a(){const p=r.querySelectorAll(".mp-gallery-item.has-image");let u=null;p.forEach(l=>{l.addEventListener("dragstart",g=>{u=l,l.classList.add("dragging")}),l.addEventListener("dragend",()=>{l.classList.remove("dragging"),r.querySelectorAll(".mp-gallery-item").forEach(g=>g.classList.remove("drag-over"))}),l.addEventListener("dragover",g=>{g.preventDefault(),l!==u&&l.classList.contains("has-image")&&l.classList.add("drag-over")}),l.addEventListener("dragleave",()=>{l.classList.remove("drag-over")}),l.addEventListener("drop",g=>{if(g.preventDefault(),l.classList.remove("drag-over"),u&&l!==u){const L=parseInt(u.dataset.index),w=parseInt(l.dataset.index),Le=t.gallery_images[L];t.gallery_images[L]=t.gallery_images[w],t.gallery_images[w]=Le,n()}})})}function d(){r.querySelectorAll(".mp-gallery-item.has-image .mp-remove-image").forEach(p=>{p.addEventListener("click",u=>{u.stopPropagation();const l=p.closest(".mp-gallery-item"),g=parseInt(l.dataset.index);t.gallery_images.splice(g,1),n()})})}async function m(p){const u=Array.from(p.target.files);if(!u.length)return;const l=S-t.gallery_images.length,g=u.slice(0,l);for(const L of g)try{const w=await A(L,t.id);t.gallery_images.push(w),n()}catch(w){console.error("Error uploading gallery image:",w),alert("Error uploading image: "+L.name)}p.target.value=""}s&&s.addEventListener("click",()=>o==null?void 0:o.click()),o&&o.addEventListener("change",m),a(),d()}function ve(e,t){const i=t?t.replace(/-/g," ").replace(/\b\w/g,o=>o.toUpperCase()):"your membership",r=document.createElement("div");r.className="mp-modal-overlay",r.innerHTML=`
      <div class="mp-modal" style="max-width: 450px;">
        <div class="mp-modal-header">
          <h3>Project Limit Reached</h3>
        </div>
        <div class="mp-modal-body" style="text-align: center; padding: 30px;">
          <p style="margin-bottom: 16px; font-size: 16px;">
            You've reached the maximum of <strong>${e} projects</strong> for ${i} members.
          </p>
          <p style="margin-bottom: 0; color: #666;">
            To add a new project, please delete an existing one or consider upgrading your membership.
          </p>
        </div>
        <div class="mp-modal-footer">
          <button class="mp-btn" id="mp-modal-close">Got it</button>
        </div>
      </div>
    `,document.body.appendChild(r),r.querySelector("#mp-modal-close").addEventListener("click",()=>r.remove()),r.addEventListener("click",o=>{o.target===r&&r.remove()})}function Q(e){const t=[],i={feature_image_url:"",gallery_images:[]},r=document.createElement("div");r.className="mp-modal-overlay",r.innerHTML=`
      <div class="mp-modal">
        <div class="mp-modal-header">
          <h3>Add New Project</h3>
        </div>
        <div class="mp-modal-body">
          <div class="mp-form-field">
            <label>Project Name <span>*</span></label>
            <input type="text" class="mp-form-input" id="mp-form-name" required>
          </div>
          <div class="mp-form-field">
            <label>Project Description <span>*</span></label>
            <textarea class="mp-form-input" id="mp-form-description"></textarea>
            <div class="mp-input-hint">Minimum 20 words required (<span id="mp-word-count">0</span> words)</div>
            <div class="mp-input-error" id="mp-description-error">Please enter at least 20 words</div>
          </div>

          ${W(t)}
          ${J(i)}

          <div class="mp-form-field">
            <label>Showreel Link</label>
            <input type="text" class="mp-form-input" id="mp-form-showreel_link" placeholder="https://youtube.com/watch?v=... or https://vimeo.com/...">
            <div class="mp-input-hint">YouTube or Vimeo URL only</div>
            <div class="mp-input-error" id="mp-showreel-error">Please enter a valid YouTube or Vimeo URL</div>
          </div>
          <div class="mp-form-field">
            <label>Project External Link</label>
            <input type="text" class="mp-form-input" id="mp-form-external_link" placeholder="https://example.com">
            <div class="mp-input-hint">Enter a complete URL including https://</div>
            <div class="mp-input-error" id="mp-url-error">Please enter a valid URL (e.g., https://example.com)</div>
          </div>
          <div class="mp-form-field">
            <label>Display Order</label>
            <input type="number" class="mp-form-input" id="mp-form-display_order" value="0">
          </div>
        </div>
        <div class="mp-modal-footer">
          <button class="mp-btn mp-btn-secondary" id="mp-modal-cancel">Cancel</button>
          <button class="mp-btn" id="mp-modal-save">Create Project</button>
        </div>
      </div>
    `,document.body.appendChild(r),X(r,t),K(r,i,null),D(r),F(r);const o=r.querySelector("#mp-form-description"),s=r.querySelector("#mp-word-count"),c=()=>{const a=o.value.trim(),d=a?a.split(/\s+/).filter(m=>m.length>0).length:0;s.textContent=d,s.style.color=d>=20?"#28a745":"#666",r.querySelector("#mp-description-error").style.display="none"};o.addEventListener("input",c),c(),r.addEventListener("click",a=>{a.target===r&&r.remove()}),r.querySelector("#mp-modal-cancel").addEventListener("click",()=>r.remove());const n=r.querySelector("#mp-modal-save");n.addEventListener("click",async()=>{const a=r.querySelector("#mp-form-name").value.trim(),d=r.querySelector("#mp-form-description").value.trim(),m=d?d.split(/\s+/).filter(l=>l.length>0).length:0;if(!a){alert("Project name is required");return}if(m<20){const l=r.querySelector("#mp-description-error");l&&(l.style.display="block"),r.querySelector("#mp-form-description").focus();return}const p=r.querySelector("#mp-form-showreel_link").value.trim();if(p&&!$(p)){const l=r.querySelector("#mp-showreel-error");l&&l.classList.add("visible"),r.querySelector("#mp-form-showreel_link").classList.add("error"),r.querySelector("#mp-form-showreel_link").focus();return}const u=r.querySelector("#mp-form-external_link").value.trim();if(u&&!j(u)){const l=r.querySelector("#mp-url-error");l&&l.classList.add("visible"),r.querySelector("#mp-form-external_link").classList.add("error"),r.querySelector("#mp-form-external_link").focus();return}n.disabled=!0,n.textContent="Creating...",r.style.display="none";try{await ge({name:a,description:d,external_link:E(r.querySelector("#mp-form-external_link").value),showreel_link:E(r.querySelector("#mp-form-showreel_link").value),display_order:parseInt(r.querySelector("#mp-form-display_order").value)||0,categories:[...t],feature_image_url:i.feature_image_url||"",gallery_images:i.gallery_images||[]},e),r.remove()}catch(l){console.error("Error creating project:",l),r.style.display="",alert("Error creating project. Please try again."),n.disabled=!1,n.textContent="Create Project"}}),r.querySelector("#mp-form-name").focus()}function xe(e,t){const i=[...e.categories||[]],r={id:e.id,feature_image_url:e.feature_image_url||"",gallery_images:[...e.gallery_images||[]]},o=document.createElement("div");o.className="mp-modal-overlay",o.innerHTML=`
      <div class="mp-modal">
        <div class="mp-modal-header">
          <h3>Edit Project</h3>
        </div>
        <div class="mp-modal-body">
          <div class="mp-form-field">
            <label>Project Name <span>*</span></label>
            <input type="text" class="mp-form-input" id="mp-form-name" value="${e.name||""}" required>
          </div>
          <div class="mp-form-field">
            <label>Project Description <span>*</span></label>
            <textarea class="mp-form-input" id="mp-form-description">${e.description||""}</textarea>
            <div class="mp-input-hint">Minimum 20 words required (<span id="mp-word-count">0</span> words)</div>
            <div class="mp-input-error" id="mp-description-error">Please enter at least 20 words</div>
          </div>

          ${W(i)}
          ${J(r)}

          <div class="mp-form-field">
            <label>Showreel Link</label>
            <input type="text" class="mp-form-input" id="mp-form-showreel_link" value="${e.showreel_link||""}" placeholder="https://youtube.com/watch?v=... or https://vimeo.com/...">
            <div class="mp-input-hint">YouTube or Vimeo URL only</div>
            <div class="mp-input-error" id="mp-showreel-error">Please enter a valid YouTube or Vimeo URL</div>
          </div>
          <div class="mp-form-field">
            <label>Project External Link</label>
            <input type="text" class="mp-form-input" id="mp-form-external_link" value="${e.external_link||""}" placeholder="https://example.com">
            <div class="mp-input-hint">Enter a complete URL including https://</div>
            <div class="mp-input-error" id="mp-url-error">Please enter a valid URL (e.g., https://example.com)</div>
          </div>
          <div class="mp-form-field">
            <label>Display Order</label>
            <input type="number" class="mp-form-input" id="mp-form-display_order" value="${e.display_order||0}">
          </div>
        </div>
        <div class="mp-modal-footer">
          <button class="mp-btn mp-btn-secondary" id="mp-modal-cancel">Cancel</button>
          <button class="mp-btn" id="mp-modal-save">Save Changes</button>
        </div>
      </div>
    `,document.body.appendChild(o),X(o,i),K(o,r,null),D(o),F(o);const s=o.querySelector("#mp-form-description"),c=o.querySelector("#mp-word-count"),n=()=>{const d=s.value.trim(),m=d?d.split(/\s+/).filter(p=>p.length>0).length:0;c.textContent=m,c.style.color=m>=20?"#28a745":"#666",o.querySelector("#mp-description-error").style.display="none"};s.addEventListener("input",n),n(),o.addEventListener("click",d=>{d.target===o&&o.remove()}),o.querySelector("#mp-modal-cancel").addEventListener("click",()=>o.remove());const a=o.querySelector("#mp-modal-save");a.addEventListener("click",async()=>{const d=o.querySelector("#mp-form-name").value.trim(),m=o.querySelector("#mp-form-description").value.trim(),p=m?m.split(/\s+/).filter(g=>g.length>0).length:0;if(!d){alert("Project name is required");return}if(p<20){const g=o.querySelector("#mp-description-error");g&&(g.style.display="block"),o.querySelector("#mp-form-description").focus();return}const u=o.querySelector("#mp-form-showreel_link").value.trim();if(u&&!$(u)){const g=o.querySelector("#mp-showreel-error");g&&g.classList.add("visible"),o.querySelector("#mp-form-showreel_link").classList.add("error"),o.querySelector("#mp-form-showreel_link").focus();return}const l=o.querySelector("#mp-form-external_link").value.trim();if(l&&!j(l)){const g=o.querySelector("#mp-url-error");g&&g.classList.add("visible"),o.querySelector("#mp-form-external_link").classList.add("error"),o.querySelector("#mp-form-external_link").focus();return}a.disabled=!0,a.textContent="Saving...",o.style.display="none";try{await fe(e,{name:d,description:m,external_link:E(o.querySelector("#mp-form-external_link").value),showreel_link:E(o.querySelector("#mp-form-showreel_link").value),display_order:parseInt(o.querySelector("#mp-form-display_order").value)||0,categories:[...i],feature_image_url:r.feature_image_url||"",gallery_images:r.gallery_images||[]},t),o.remove()}catch(g){console.error("Error updating project:",g),o.style.display="",alert("Error updating project. Please try again."),a.disabled=!1,a.textContent="Save Changes"}})}let I=!1;function we(){return new Promise(e=>{if(window.$memberstackDom)e();else{const t=setInterval(()=>{window.$memberstackDom&&(clearInterval(t),e())},100)}})}function ke(){return new Promise((e,t)=>{if(window.supabase){e();return}let i=0;const r=50,o=setInterval(()=>{i++,window.supabase?(clearInterval(o),e()):i>=r&&(clearInterval(o),t(new Error("Supabase library not loaded")))},100)})}async function Z(){if(I){console.log("Member projects already initialized, skipping");return}const e=document.querySelector(".supabase-project-container");if(!e){console.warn("Could not find .supabase-project-container");return}if(e.querySelector(".mp-container")){console.log("Member projects container already exists, skipping initialization"),I=!0;return}I=!0;const t=document.createElement("style");t.textContent=ie,document.head.appendChild(t);const i=document.createElement("div");i.className="mp-container",i.innerHTML='<div class="mp-loading">Loading projects...</div>',e.appendChild(i);try{if(await ke(),await we(),!ae()){i.innerHTML='<div class="mp-loading">Error: Could not initialize Supabase</div>';return}const{data:r}=await window.$memberstackDom.getCurrentMember();if(!r){i.innerHTML='<div class="mp-loading">Please log in to view your projects.</div>';return}b=r,console.log("Current member:",b.id);const{data:o}=await te("get");M=(o==null?void 0:o.profile_complete)||!1,console.log("Profile complete:",M),h=await se(),console.log(`Categories loaded: ${h.directories.length} directories, ${h.subDirectories.length} sub-directories`),f=await ne(r.id),x(i)}catch(r){console.error("Error initializing member projects:",r),i.innerHTML='<div class="mp-loading">Error loading projects. Please refresh the page.</div>'}}window.addEventListener("error",e=>{console.error("Member Projects - Unhandled error:",e.error)}),window.addEventListener("unhandledrejection",e=>{console.error("Member Projects - Unhandled promise rejection:",e.reason)}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Z):Z()})();
