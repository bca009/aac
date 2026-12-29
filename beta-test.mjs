import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('speakeasy.html',import.meta.url),'utf8');
const nodes={}, spoken=[];
function element(){
  return {value:'',style:{},options:[],children:[],classList:{add(){},remove(){}},
    focus(){},setSelectionRange(){},setAttribute(){},addEventListener(){},
    appendChild(x){this.children.push(x)},append(x){this.appendChild(x)},replaceChildren(){this.children=[]}};
}
const context={assert,spoken,AbortController,location:{origin:'http://127.0.0.1:8787'},navigator:{},
  document:{getElementById:id=>nodes[id]??=element(),createElement:element},
  localStorage:{getItem:()=>null},clearTimeout(){},setTimeout(){},
  window:{speechSynthesis:{getVoices:()=>[],cancel(){},speak:u=>spoken.push(u.text)}},
  SpeechSynthesisUtterance:class{constructor(text){this.text=text}}};
vm.createContext(context);
vm.runInContext(html.split('<script>')[1].split('</script>')[0],context);
await vm.runInContext(`
(async()=>{
  assert.equal(rankSentences('can you get').length,3);
  textEl.value='ND WR';
  renderPredict();
  byId('sentences').children[0].onclick();
  assert.equal(textEl.value,'I need some water.');
  assert.equal(spoken.length,0);
  textEl.value='Please open the window.';
  byId('speakBtn').onclick();
  assert.equal(rankSentences('please op')[0],spoken[0]);
  assert.equal(rankSentences('potw')[0],spoken[0]);
  S.personal=false;
  assert.equal(rankSentences('potw').length,0);
  S.shortcuts='xx = Hello there!';
  assert.equal(normalizeState(JSON.parse(JSON.stringify(S))).shortcuts,S.shortcuts);
  assert.equal(rankSentences('xx')[0],'Hello there!');
  assert.equal(typeof normalizeState({phrases:[]}).shortcuts,'string');
  S.cloud=true;
  let finish;
  globalThis.fetch=()=>new Promise(resolve=>finish=resolve);
  const task=byId('askAI').onclick();
  textEl.value='bk';
  renderPredict();
  finish({ok:true,json:async()=>['old answer']});
  await task;
  assert.equal(byId('sentences').children.length,0);
  globalThis.fetch=async()=>({ok:true,json:async()=>['New answer']});
  await byId('askAI').onclick();
  assert.equal(byId('sentences').children[0].textContent,'New answer');
  assert.equal(spoken.length,1);
})()`,context);
console.log('Beta v3 logic checks passed');
