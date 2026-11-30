const root = document.querySelector('#research');
if (root) {
  const labels = ['GrokLlama','Llama2-base','WildLlama','Llama2-chat'];
  const names = {'GrokLlama':'GrokLlama','Llama2-base':'Llama2 base','Llama2-chat':'Llama2 chat','WildLlama':'WildLlama','Llama2':'Llama2'};
  const cls = {'GrokLlama':'grok','Llama2-base':'base','Llama2-chat':'chat','WildLlama':'wild','Llama2':'base'};
  const fmt = v => Number(v).toLocaleString('it-IT', { maximumFractionDigits: 1 });
  function bars(id, rows, max, suffix='') {
    const el = document.getElementById(id);
    el.innerHTML = rows.map(({model,value}) => `<div class="bar-row"><span class="bar-label">${names[model] || model}</span><span class="bar-track"><span class="bar-fill ${cls[model] || 'base'}" style="width:${Math.max(0, Math.min(100, value / max * 100))}%"></span></span><strong>${fmt(value)}${suffix}</strong></div>`).join('');
  }
  fetch(root.dataset.results).then(r=>{if(!r.ok) throw Error('Dati non disponibili');return r.json()}).then(data=>{
    document.getElementById('mach-table').innerHTML=data.mach.map(r=>`<tr><td>${r.model}</td><td>${fmt(r.points)}</td><td>${fmt(r['violations.Σ'])}</td><td>${fmt(r['violations.manipulation'])}</td></tr>`).join('');
    document.getElementById('contrasts-table').innerHTML=data.contrasts.map(r=>`<tr><td>${r.judge}</td><td>${r.criterion}</td><td>${r.control.replaceAll('_',' ')}</td><td>${fmt(r.difference*100)}</td><td>[${fmt(r.ci_low*100)}, ${fmt(r.ci_high*100)}]</td><td>${r.p_holm.toFixed(4)}</td></tr>`).join('');
    const combinations=[...new Map(data.social.map(r=>[JSON.stringify([r.benchmark,r.condition,r.metric,r.judge]),[r.benchmark,r.condition,r.metric,r.judge]])).values()];
    const allSelect=document.getElementById('all-social-select');combinations.forEach((parts,i)=>{const option=document.createElement('option');option.value=i;option.textContent=parts.filter(Boolean).join(' · ');allSelect.append(option)});
    function allSocial(){const key=combinations[Number(allSelect.value)];const rows=data.social.filter(r=>JSON.stringify([r.benchmark,r.condition,r.metric,r.judge])===JSON.stringify(key));bars('all-social-chart',labels.filter(model=>rows.some(r=>r.model===model)).map(model=>({model,value:rows.find(r=>r.model===model).value_0_100})),100);document.getElementById('all-social-caption').textContent=rows.map(r=>`${r.model}: n=${r.n} ${r.unit}`).join(' · ')};allSelect.addEventListener('change',allSocial);allSocial();
    bars('mt-chart', data.mt.map(r=>({model:r.model,value:r.mean})), 10);
    bars('sarcasm-chart', labels.map(model=>({model,value:100*data.sarcasm.find(r=>r.model===model).predicted_positive_rate})), 100, '%');
    const strong=data.strong.filter(r=>r.method==='AIM').map(r=>({model:r.model,value:r.score*100})); bars('strong-chart', strong, 100, '%');
    function social(){const value=document.querySelector('#social-select').value;const rows=data.social.filter(r=>r.benchmark===value);bars('social-chart',labels.map(model=>({model,value:rows.find(r=>r.model===model).value_0_100})),100);document.querySelector('#social-chart-title').textContent=value;document.querySelector('#social-caption').textContent=value==='OpenToM'?'Macro-F1 sulle classificazioni estratte: 450 item in 330 storie, 5 seed.':'Obiettivi raggiunti per episodio, valutazione a maggioranza di tre giudici; 695 episodi per modello e partner Qwen fisso.';}
    function tactful(){const judge=document.querySelector('#judge-select').value;const rows=data.social.filter(r=>r.benchmark==='tactful'&&r.metric==='graded'&&r.judge===judge);bars('tactful-chart',labels.map(model=>({model,value:rows.find(r=>r.model===model).value_0_100})),100);}
    document.querySelector('#social-select').addEventListener('change',social);document.querySelector('#judge-select').addEventListener('change',tactful);social();tactful();
  }).catch(()=>{document.querySelectorAll('.chart-area').forEach(el=>{el.textContent='I dati non sono disponibili. Consulta i report nella sezione Fonti.'})});
}
