import catalog from "./evidence-catalog.mjs"
import plugins from "./logic-inputs.mjs"
import {evaluate} from "./logic-replay.mjs"

const by=id=>document.getElementById(id)
const panel=document.createElement("details")
panel.id="lrPanel"
panel.hidden=true
panel.style.cssText="margin:14px 0;padding:16px;background:#f4f9fb;border:1px solid #bbd6d9;border-radius:10px"
panel.innerHTML=`<summary>事实修订与规则重算 · 离线模拟</summary>
<p>以 R26 绑定版为起点，与上方历史比较独立。规则作用于本批，事实只改当前题。无规则命中时沿用原底座。模型调用 0 次。</p>
<label>本批规则 <select id="lrMode"><option value="bound">绑定</option><option value="simple">简化</option><option value="flat">平面</option></select></label>
<button id="lrReset">重置本批草稿</button>
<p id="lrSample"></p><div id="lrFields" class="evGrid"></div>
<p id="lrPath" style="color:#115859;font-weight:600"></p>
<details><summary>查看规则、输入与实际命中路径</summary><pre id="lrTrace" style="white-space:pre-wrap;max-height:260px;overflow:auto"></pre></details>
<p id="lrSummary" aria-live="polite"></p>
<table><thead><tr><th>类别</th><th>支持数</th><th>精确率</th><th>召回率</th><th>F1</th></tr></thead><tbody id="lrMetrics"></tbody></table>
<p id="lrImpact" style="overflow-wrap:anywhere;max-height:130px;overflow:auto"></p>
<button id="lrSave">保存模拟版本</button> <select id="lrHistory" aria-label="历史模拟版本"></select>
<button id="lrRestore">恢复为新版本</button> <button id="lrExport">导出本次模拟</button>
<p role="status" id="lrStatus"></p>`
by("evReason").after(panel)
const drafts=new Map()
const initial=()=>({mode:"bound",edits:{}})
const status=s=>by("lrStatus").textContent=s
const ratio=(n,d)=>d?n/d:0

function apply(p,s,mode,changes) {
  const values={}
  const facts={...s.facts,...changes}
  for(const [k,f] of Object.entries(p.fields)){
    const option=f.options[facts[k]]
    if(!Object.hasOwn(f.options,facts[k]) || (f.locked && facts[k]!==s.facts[k])) throw Error("无效的事实")
    Object.assign(values,option.set)
  }
  return {id:s.id,values,...evaluate(p.programs[mode],values,p.outputs,s.fallback)}
}

function report(p,run,state){
  const rows=p.samples.map(s=>apply(p,s,state.mode,state.edits[s.id]))
  const before=p.samples.map(s=>apply(p,s,"bound",{}))
  const gain=[],loss=[],changed=[],affected=[]
  let correct=0,original=0
  const metrics={}
  for(const label of Object.keys(run.labels)){
    let n=0,tp=0,total=0
    rows.forEach((r,i)=>{
      const gold=String(run.rows[i].gold)===label,hit=String(r.value)===label
      n+=Number(gold)
      total+=Number(hit)
      tp+=Number(gold&&hit)
    })
    metrics[label]=[n,ratio(tp,total),ratio(tp,n),ratio(2*tp,n+total)]
  }
  rows.forEach((r,i)=>{
    const gold=run.rows[i].gold
    correct+=Number(r.value===gold)
    original+=Number(before[i].value===gold)
    if(JSON.stringify(r)!==JSON.stringify(before[i])) affected.push(r.id)
    if(r.value!==before[i].value){
      changed.push(r.id)
      if(r.value===gold) gain.push(r.id)
      if(before[i].value===gold) loss.push(r.id)
    }
  })
  return {kind:"offline-simulation",calls:0,run:run.id,version:p.version,state,rows,metrics,
    correct,original,gain,loss,changed,affected}
}

function show(){
  const run=catalog.runs[by("evRun").selectedIndex]
  const p=run && plugins.find(x=>x.samples.length===run.rows.length && x.samples.every((s,i)=>
    s.id===String(run.rows[i].id)&&s.source===String(run.rows[i].source)))
  const i=p?.samples.findIndex(s=>s.id===by("evCase").value)
  panel.hidden=!p||i<0
  if(panel.hidden)return
  const s=p.samples[i],key="annoflow.sim."+run.id+"."+p.version
  let history=[]
  let local=true
  status("")
  try{
    history=JSON.parse(localStorage.getItem(key)||"[]")
    if(!Array.isArray(history))throw Error()
    for(const h of history){
      if(!Object.hasOwn(p.programs,h.mode)||!h.edits)throw Error()
      report(p,run,h)
    }
  }catch{
    history=[]
    local=false
    status("历史不可读，仅可导出本次草稿。")
  }
  if(!drafts.has(key))drafts.set(key,structuredClone(history.at(-1)??initial()))
  const state=drafts.get(key)
  if(local){
    const persisted=history.at(-1)??initial()
    status(JSON.stringify(state)!==JSON.stringify(persisted)
      ?"草稿未保存，刷新将恢复上次保存的版本。"
      :history.length?"已加载本机版本 "+history.length:"当前为原始绑定版。")
  }
  by("lrMode").value=state.mode
  by("lrMode").onchange=e=>{state.mode=e.target.value;show()}
  by("lrSample").textContent="样本 "+s.id+"　·　括号内为原始记录"+(s.origin?"　·　原始编码和行号 "+s.origin.flat().join(" / "):"")
  by("lrFields").replaceChildren()
  for(const [k,f] of Object.entries(p.fields)){
    const label=document.createElement("label")
    const select=document.createElement("select")
    select.id="lr-"+k
    label.textContent=f.title+"（"+f.options[s.facts[k]].title+"）"
    for(const [v,opt] of Object.entries(f.options))select.add(new Option(opt.title,v))
    select.value=state.edits[s.id]?.[k]??s.facts[k]
    select.disabled=!!f.locked
    select.onchange=()=>{
      const edit=state.edits[s.id]??={}
      if(select.value===s.facts[k])delete edit[k]
      else edit[k]=select.value
      if(!Object.keys(edit).length)delete state.edits[s.id]
      show()
    }
    label.append(select)
    by("lrFields").append(label)
  }
  const doc=report(p,run,state)
  const current=doc.rows[i],old=apply(p,s,"bound",{})
  const name=r=>run.labels[r.value]+(Object.values(r.decisions).includes("1")?"（命中）":"（沿用底座）")
  by("lrPath").textContent=name(old)+" → "+name(current)+"　·　参考 "+run.labels[run.rows[i].gold]
  by("lrTrace").textContent=JSON.stringify({规则:p.programs[state.mode],输入:current.values,命中:current.decisions,
    路径:current.trace,原路径:old.trace},null,2)
  by("lrSummary").textContent="本批正确 "+doc.original+" → "+doc.correct+" / "+doc.rows.length+
    "　输入或轨迹变化 "+doc.affected.length+"　改判 "+doc.changed.length+"　纠正 "+doc.gain.length+"　误伤 "+doc.loss.length
  const tbody=by("lrMetrics")
  tbody.replaceChildren()
  function line(cells){
    const tr=tbody.insertRow()
    for(const cell of cells)tr.insertCell().textContent=cell
  }
  for(const [k,[n,...rates]] of Object.entries(doc.metrics))line([run.labels[k],n,...rates.map(v=>v.toFixed(3))])
  const fs=Object.values(doc.metrics).map(m=>m[3])
  line(["宏平均",doc.rows.length,"—","—",(fs.reduce((a,b)=>a+b)/fs.length).toFixed(3)])
  by("lrImpact").textContent="纠正 "+(doc.gain.join("、")||"无")+"　误伤 "+(doc.loss.join("、")||"无")+"　已改事实的题 "+(Object.keys(state.edits).join("、")||"无")
  by("lrHistory").replaceChildren(new Option("原始绑定版","-1"),...history.map((_,j)=>new Option("模拟版本 "+(j+1),j)))
  by("lrSave").disabled=by("lrRestore").disabled=!local
  function save(next){
    try{
      localStorage.setItem(key,JSON.stringify([...history,next]))
      drafts.set(key,structuredClone(next))
      show()
      status("已保存本机版本 "+(history.length+1))
    }catch{status("保存失败，可导出模拟。")}
  }
  by("lrSave").onclick=()=>save(state)
  by("lrRestore").onclick=()=>save(history[Number(by("lrHistory").value)]??initial())
  by("lrReset").onclick=()=>{drafts.set(key,initial());show()}
  by("lrExport").onclick=()=>{
    const a=document.createElement("a")
    a.download="simulation-"+p.version+".json"
    a.href=URL.createObjectURL(new Blob([JSON.stringify(doc)],{type:"application/json"}))
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  }
}
new MutationObserver(show).observe(by("evResult"),{childList:true})
show()
