window.KenteiEngineStatus=(()=>{
  const $=id=>document.getElementById(id);

  function render(){
    const box=$('seedEngineStatus');
    if(!box)return;
    const result=KenteiTemplateEngine.diagnostics();
    const seed=KenteiRandomEngine.createSeed();
    const sampleCode=KenteiProblemCode.create('CAL-DEMO',seed);
    box.className=`engine-status ${result.valid?'ok':'ng'}`;
    box.innerHTML=`
      <strong>${result.valid?'✅ シードエンジン正常':'❌ エンジンエラー'}</strong>
      <span>同じSeedから同じ数値を再現できます。</span>
      <code>${sampleCode}</code>
    `;
  }

  function init(){
    $('regenerateSeedSampleButton')?.addEventListener('click',render);
    document.addEventListener('kentei:route',event=>{
      if(event.detail==='calculation')render();
    });
    render();
  }

  return{init,render};
})();
