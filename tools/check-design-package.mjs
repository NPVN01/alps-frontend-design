import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),files=[];
function walk(dir){for(const item of fs.readdirSync(dir,{withFileTypes:true})){if(['.git','node_modules'].includes(item.name))continue;const p=path.join(dir,item.name);item.isDirectory()?walk(p):files.push(p);}}walk(root);
const failures=[];
const signatures=[/-----BEGIN [^-]*PRIVATE KEY-----/,/github_pat_[A-Za-z0-9_]{30,}/,/gh[pousr]_[A-Za-z0-9]{30,}/,/AIza[A-Za-z0-9_-]{30,}/,/"private_key"\s*:\s*"-----BEGIN/,/DB_PASSWORD\s*=\s*[^\s#]+/,new RegExp('mysql:'+'host='),/\b(?:access_token|refresh_token|client_secret)\s*[:=]\s*["'][A-Za-z0-9._~-]{16,}["']/i];
for(const file of files){const relative=path.relative(root,file).replaceAll('\\','/');if(/\.(sqlite|sql|pem|key|p12|pfx|har|log)(\.gz)?$/i.test(file)||/(^|\/)\.env($|\.)/.test(relative))failures.push(relative+': forbidden file type');if(/\.(html|css|js|mjs|md|json)$/.test(file)){const text=fs.readFileSync(file,'utf8');if(signatures.some(re=>re.test(text)))failures.push(relative+': possible credential or server configuration');if(/^apps\/training-portal\/(index\.html|mock-runtime\.js|fixtures\.js)$/.test(relative)&&/https?:\/\/(?:[^/]+\.)?(?:alprograms\.com|hostingersite\.com|script\.google\.com)/i.test(text))failures.push(relative+': live app address in preview');}}
if(fs.existsSync(path.join(root,'.github/workflows')))failures.push('Automatic workflow folder must not be present in design-only package');
const html=fs.readFileSync(path.join(root,'apps/training-portal/index.html'),'utf8');if(!html.includes("connect-src 'none'")||!html.includes('mock-runtime.js'))failures.push('Preview network isolation missing');
const report={passed:failures.length===0,filesChecked:files.length,totalBytes:files.reduce((n,p)=>n+fs.statSync(p).size,0),credentialPatternsDetected:failures,automaticDeployment:false};console.log(JSON.stringify(report,null,2));if(failures.length)process.exitCode=1;

