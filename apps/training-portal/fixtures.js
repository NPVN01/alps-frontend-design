/* Fictional design examples only. This file contains no production records. */
(() => {
  const directory = {canManage: true, people: [
    {id:'demo-angelo',name:'Angelo',email:'angelo@example.invalid',status:'ACTIVE',color:'#e3ffd6',pipeline:"Angelo's Pipeline",deals:"Angelo's Deals"},
    {id:'demo-hazel',name:'Hazel',email:'hazel@example.invalid',status:'ACTIVE',color:'#ffd6ef',pipeline:"Hazel's Pipeline",deals:"Hazel's Deals"}
  ]};
  const names = ['Demo Company One','Example Learning Group','Sample Services Ltd','Fictional Logistics Co','Demo Manufacturing','Example Retail Group'];
  const courses = ['Leadership Essentials','Practical Project Management','Customer Service Skills','Business Communication','Data Literacy','Team Collaboration'];
  const headers = {
    pipeline:['COMPANY NAME','FULL NAME','EMAIL','COURSE','LEAD TYPE','AMOUNT','FOLLOW UP DATE','ACCOUNT MANAGER'],
    deals:['COMPANY NAME','COURSE','TRAINING DATE','AMOUNT','STATUS','WIN','LOST'],
    checklist:['COMPANY NAME','COURSE','TRAINING DATE','FORMAT','COORDINATOR','SOA','CONFIRMATION','ALIGNMENT','EMAIL TO TRAINER','PAYMENT REMINDERS','SERVICE INVOICE','POST TRAINING EVALUATION','DEBRIEF','CERTIFICATE OF COMPLETION','TRAINING DECK'],
    ar:['COMPANY NAME','NAME OF TRAINING','TYPE','TRAINING DATE','DUE DATE','SOA NUMBER','AMOUNT DUE','STATUS','ACCOUNT MANAGER'],
    materials:['COMPANY NAME','COURSE','TRAINING DATE','COORDINATOR','TRAINING DECK','STATUS'],
    general:['COMPANY NAME','FULL NAME','COURSE','TRAINING DATE','AMOUNT','STATUS']
  };
  const category = name => name==='Training Checklist'?'checklist':name==='Account Receivables'?'ar':name==='Training Materials'?'materials':/Pipeline/.test(name)?'pipeline':/Deals/.test(name)?'deals':'general';
  const store = {};
  function makeSheet(name) {
    const kind=category(name),h=headers[kind].slice();
    const rows=names.map((company,i)=>{
      const person=directory.people[i%2];let values;
      if(kind==='pipeline')values=[company,'Demo Contact '+(i+1),'contact'+(i+1)+'@example.invalid',courses[i],['HOT','WARM','COLD'][i%3],(i+1)*10000,'2026-12-30',person.name];
      else if(kind==='deals')values=[company,courses[i],'2026-12-28',(i+1)*10000,'CONFIRMED',true,false];
      else if(kind==='checklist')values=[company,courses[i],'2026-12-28','Online',person.name,true,i%2===0,false,false,false,false,false,false,false,false];
      else if(kind==='ar')values=[company,courses[i],'EXCLUSIVE','2026-12-28','2027-01-05','DEMO-SOA-'+(i+1),(i+1)*10000,'ON TRACK',person.name];
      else if(kind==='materials')values=[company,courses[i],'2026-12-28',person.name,'Demo deck placeholder','READY'];
      else values=[company,'Demo Contact '+(i+1),courses[i],'2026-12-28',(i+1)*10000,'CONFIRMED'];
      return {_sheetRow:i+2,_startCol:1,values,color:person.color,_guard:{sheet:name,row:i+2,headers:h.slice(),recordVersion:'preview-version-1'}};
    });
    return {headers:h,rows};
  }
  function getSheet(name){return store[name]||(store[name]=makeSheet(name));}
  const dashboard = {
    totalPipeline:420000,totalWon:270000,totalArDue:210000,hotLeadsValue:180000,topSource:'Demo website',
    chartLeadTypes:{labels:['Hot','Warm','Cold'],values:[180000,150000,90000]},
    chartCompanies:{labels:names,values:[60000,50000,40000,30000,20000,10000]},
    chartCourses:{labels:courses,values:[12,10,9,7,6,4]},
    chartTrend:{labels:['Mon','Tue','Wed','Thu','Fri'],values:[8,12,10,16,14]},
    chartArStatus:{labels:['Overdue','On track'],values:[40000,170000]}
  };
  function page(name,options={}){
    const source=getSheet(name),query=String(options.search||'').toLowerCase();
    const matching=source.rows.filter(row=>!query||row.values.some(x=>String(x).toLowerCase().includes(query)));
    const pageSize=Math.max(1,Number(options.pageSize)||50),pageNumber=Math.max(1,Number(options.page)||1);
    const visible=matching.slice((pageNumber-1)*pageSize,pageNumber*pageSize);
    const sheetData={headers:source.headers,rows:visible,_pagination:{page:pageNumber,pageSize,total:matching.length,totalPages:Math.max(1,Math.ceil(matching.length/pageSize))}};
    if(/Pipeline/.test(name))for(const type of ['hot','warm','cold'])sheetData[type]={headers:source.headers,rows:visible.filter(row=>String(row.values[4]).toLowerCase()===type)};
    if(name==='Training Checklist')sheetData.groupedByYear={'2026':visible};
    if(name==='PC 2026'){sheetData.isPC2026=true;sheetData.groupedData=[{month:'December',rows:visible}];}
    const byCoordinator=name==='Account Receivables'?{Angelo:90000,Hazel:120000}:directory.people.map(person=>({...person,count:3,amount:105000,leadTypes:{Hot:60000,Warm:30000,Cold:15000}}));
    const summary={exclusive:210000,publicClass:0,total:210000,onTrackAmount:170000,overdueAmount:40000,byCoordinator,leadTypes:{Hot:180000,Warm:150000,Cold:90000},hot:180000,warm:150000,cold:90000};
    return {sheetData,summary,dropdowns:{coordinators:['Angelo','Hazel'],companies:names,courses},coordinatorDirectory:directory,fetchedAt:'2026-12-28T09:00:00+08:00'};
  }
  window.ALPS_DESIGN_FIXTURES={directory,dashboard,page,getSheet,names,courses};
})();
