/* Preview-only adapter. Never deploy this file with a production app. */
(() => {
  'use strict';
  const f=window.ALPS_DESIGN_FIXTURES;
  const clone=value=>JSON.parse(JSON.stringify(value));
  window.ALPS_DESIGN_PREVIEW=true;
  window.__ALPS_DESIGN_CALLS=[];
  function dispatch(method,args){
    window.__ALPS_DESIGN_CALLS.push({method,at:Date.now()});
    if(method==='checkGoogleAuth')return {authed:true,previewOnly:true};
    if(method==='getCoordinatorDirectory')return clone(f.directory);
    if(method==='getDashboardData')return clone(f.dashboard);
    if(method==='getPagePayload')return clone(f.page(args[0],args[1]||{}));
    if(method==='getWebsiteInquiries')return {rows:[],missing:[],coordinatorDirectory:clone(f.directory),previewOnly:true};
    if(method==='updateSheetRow'){
      const [name,number,values]=args,sheet=f.getSheet(name),row=sheet.rows.find(r=>r._sheetRow===number);
      if(!row)throw Error('This fictional preview row is unavailable.');
      row.values=clone(values);row._guard.recordVersion='preview-version-'+Date.now();
      return {success:true,message:'Preview only: fictional record updated in memory.'};
    }
    if(method==='deleteSheetRow'){
      const sheet=f.getSheet(args[0]),i=sheet.rows.findIndex(r=>r._sheetRow===args[1]);
      if(i>=0)sheet.rows.splice(i,1);
      return {success:true,message:'Preview only: fictional row removed until refresh.'};
    }
    if(method==='addNewTrainingChecklist'){
      const data=args[0],sheet=f.getSheet('Training Checklist'),number=Math.max(1,...sheet.rows.map(r=>r._sheetRow))+1;
      sheet.rows.push({_sheetRow:number,_startCol:1,values:[data.companyName||'Demo Company',data.course||'Demo Course',data.trainingDate||'2026-12-28',data.format||'Online',data.coordinator||'Angelo',false,false,false,false,false,false,false,false,false,false],color:'#e3ffd6',_guard:{sheet:'Training Checklist',row:number,headers:sheet.headers.slice(),recordVersion:'preview-version-1'}});
      return {success:true,message:'Preview only: fictional checklist created in memory.'};
    }
    throw Error('This action is disabled in the design preview. No email, report, invitation, source sync or live save was requested.');
  }
  function transport(state={}){
    return new Proxy({}, {get(_target,key){
      if(key==='withSuccessHandler')return fn=>transport({...state,success:fn});
      if(key==='withFailureHandler')return fn=>transport({...state,failure:fn});
      if(key==='withRefreshContext')return context=>transport({...state,refresh:context});
      if(key==='withUserObject')return object=>transport({...state,userObject:object});
      if(key==='then')return undefined;
      return (...args)=>setTimeout(()=>{try{const result=dispatch(String(key),args);state.success?.(result,state.userObject);}catch(error){state.failure?.(error,state.userObject);}},100);
    }});
  }
  window.google={script:{run:transport()}};
  // Preview does not load the production adapter and does not provide a CSRF value.
  const blocked=()=>Promise.reject(new Error('Network saves are disabled in this design preview.'));
  window.fetch=blocked;
  if(navigator.sendBeacon)navigator.sendBeacon=()=>false;
  document.addEventListener('DOMContentLoaded',()=>{
    const notice=document.createElement('div');notice.id='design-preview-notice';notice.setAttribute('role','status');notice.textContent='DESIGN PREVIEW · Fictional data · Changes stay in this browser · No live connection';
    Object.assign(notice.style,{position:'fixed',bottom:'0',left:'0',right:'0',zIndex:'999999',padding:'6px 12px',font:'12px system-ui',background:'#fff3ca',color:'#684400',textAlign:'center'});document.body.appendChild(notice);
  });
})();
