'use strict';
const $ = id => document.getElementById(id);
const language = $('lang');
const fields = ['vin','r1','r2','rl'].map($);
const labels = [
 ['分圧抵抗計算','入力電圧 (V)','負荷なしの場合は RL を空欄にします。','初期値に戻す','出力電圧','入力電流','理想抵抗の直流計算です。抵抗の公差や入力保護は考慮しません。入力値はブラウザ内で処理します。','電圧は0以上、抵抗は正の数を入力してください。'],
 ['Voltage divider','Input (V)','Leave RL blank for no load.','Reset','Output voltage','Input current','Ideal DC model. Tolerances and input protection are excluded. Values stay in this browser.','Enter a nonnegative voltage and positive resistances.'],
 ['分压电阻计算','输入电压 (V)','空载时请将 RL 留空。','重置','输出电压','输入电流','理想直流模型，不考虑电阻公差和输入保护。输入数据仅在浏览器中处理。','电压应为非负数，电阻应为正数。']
];
language.selectedIndex=navigator.language.startsWith('ja')?0:navigator.language.startsWith('zh')?2:1;
function update(){
 const words=labels[language.selectedIndex];
 document.documentElement.lang=['ja','en','zh-Hans'][language.selectedIndex];
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=words[+el.dataset.t]);
 const [v,a,b,l]=fields.map(el=>el.valueAsNumber);
 const open=fields[3].value===''&&!fields[3].validity.badInput;
 const lower=open?b:1/(1/b+1/l);
 const i=v/(a+lower),out=i*lower,p1=i*i*a,p2=out*out/b;
 const ok=v>=0&&a>0&&b>0&&(open||l>0)&&[out,i,p1,p2,a+lower].every(Number.isFinite)&&lower>0;
 const fmt=x=>x!==0&&x<0.001?x.toExponential(3):x.toFixed(3);
 $('warning').textContent=ok?'':words[7];
 $('vout').value=ok?fmt(out)+' V':'—';
 $('current').textContent=ok?fmt(i)+' mA':'—';
 $('power').textContent=ok?fmt(p1)+' / '+fmt(p2)+' mW':'—';
}
$('reset').onclick=()=>{fields.forEach(el=>el.value=el.defaultValue);update()};
document.addEventListener('input',update);
language.onchange=update;
update();
