"use strict";
const el=id=>document.getElementById(id);
let token="", filter={}, cursor={}, pending=false;
function clearSession(){
  token="";
  el("desk").hidden=true;
  el("login").hidden=false;
  el("entries").replaceChildren();
  el("summary").textContent="";
  el("filters").reset();
  filter=cursor={};
}
async function api(op,params={}){
  const headers={"Content-Type":"application/json"};
  if(token) headers.Authorization="Bearer "+token;
  const response=await fetch("/api/feedback",{method:"POST",headers,
    body:JSON.stringify({op,...params}),signal:AbortSignal.timeout(15000)});
  if([401,403].includes(response.status)){
    clearSession();
    throw Error("請使用有管理權限的帳號登入。");
  }
  if(!response.ok)throw Error(response.status===400?"請確認篩選條件。":"操作失敗，請稍後重試。");
  return response.json();
}
function task(action){
  return async event=>{
    event.preventDefault();
    if(pending)return;
    pending=true;
    el("inbox-status").textContent="處理中…";
    try{await action();el("inbox-status").textContent="";}
    catch(error){el("inbox-status").textContent=error.message;}
    finally{pending=false;}
  };
}
function node(tag,text){
  const item=document.createElement(tag);
  item.textContent=text;
  return item;
}
function values(row){
  const {academics,energy,social,stress,money}=row.stats;
  return [row.submitted,row.category,row.status,row.message,row.ending,row.semester,
    academics,energy,social,stress,money,row.version];
}
function display(row){
  const article=node("article","");
  const time=new Date(row.submitted).toLocaleString("zh-TW",{timeZone:"Asia/Taipei"});
  const info=node("details","");
  const [a,e,s,t,m]=values(row).slice(6);
  info.append(node("summary",row.ending+" · 第 "+row.semester+" 學期"),
    node("p",`學業 ${a}、體力 ${e}、社交 ${s}、壓力 ${t}、金錢 ${m}\n版本 ${row.version}`));
  const status=node("select","");
  status.setAttribute("aria-label","處理狀態");
  for(const value of ["未讀","已讀","待處理","已處理"])status.add(new Option(value,value));
  status.value=row.status;
  const save=node("button","更新狀態"),remove=node("button","刪除");
  save.onclick=task(async()=>{await api("status",{id:row.id,status:status.value});await refresh();});
  remove.onclick=task(async()=>{
    if(confirm("確定永久刪除這則留言？")){await api("delete",{id:row.id});await refresh();}
  });
  const nav=node("nav","");
  nav.append(status,save,remove);
  article.append(node("strong",row.category+" · "+time+" · "+row.status),node("p",row.message),info,nav);
  el("entries").append(article);
}
function next(items){
  const last=items.at(-1);
  return items.length===100?{before:last.submitted,id:last.id}:null;
}
async function refresh(more=false,criteria=filter){
  const data=await api("list",{...criteria,...(more?cursor:{})});
  filter=criteria;
  el("summary").textContent="全部 "+data.total+" 則 · 未讀 "+data.unread+" 則";
  if(!more)el("entries").replaceChildren();
  data.items.forEach(display);
  cursor=next(data.items);
  el("more").hidden=!cursor;
  el("desk").hidden=false;
  el("login").hidden=true;
}
el("login").onsubmit=task(async()=>{
  const {url,publishableKey:apikey}=await api("config");
  const [email,pass]=el("login").elements;
  const credentials={email:email.value,...Object.fromEntries(new FormData(el("login")))};
  pass.value="";
  const result=await fetch(url+"/auth/v1/token?grant_type=password",{
    method:"POST",redirect:"error",headers:{apikey,"Content-Type":"application/json"},
    body:JSON.stringify(credentials),signal:AbortSignal.timeout(12000)});
  if(!result.ok)throw Error("登入失敗。");
  token=(await result.json()).access_token;
  await refresh();
});
el("logout").onclick=()=>{clearSession();location.reload();};
el("more").onclick=task(()=>refresh(true));
function criteria(){
  const fields=Object.fromEntries(new FormData(el("filters")));
  fields.ending=fields.ending.trim().toUpperCase();
  return Object.fromEntries(Object.entries(fields).filter(([,v])=>v));
}
el("filters").onsubmit=task(()=>refresh(false,criteria()));
function quote(value){
  let text=String(value);
  if(/^[\s\u0000-\u001f]*[=+@\-＝＋＠－]/u.test(text))text="'"+text;
  return '"'+text.replaceAll('"','""')+'"';
}
el("export").onclick=task(async()=>{
  const rows=["提交時間 UTC,分類,狀態,留言,結局,學期,學業,體力,社交,壓力,金錢,版本"];
  const fields=criteria();
  let page={};
  while(page){
    const {items}=await api("list",{...fields,...page});
    for(const item of items)rows.push(values(item).map(quote).join(","));
    page=next(items);
  }
  const link=node("a","");
  link.href=URL.createObjectURL(new Blob(["\uFEFF"+rows.join("\r\n")],{type:"text/csv;charset=utf-8"}));
  link.download="feedback.csv";
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),10000);
});
