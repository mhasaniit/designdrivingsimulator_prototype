const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const box={module:{exports:{}}};vm.runInNewContext(fs.readFileSync(__dirname+'/index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1],box);const {makeState,simulate,CFG}=box.module.exports;
function run(i,control,max=45){const s=makeState(i);for(let n=0;n<max*60&&!s.finished;n++)simulate(s,control(s),1/60);return s;}
let n=0;function check(name,fn){fn();console.log('PASS '+name);n++;}
check('Actual brake input and lane keeping completes truck scene',()=>assert.equal(run(0,s=>({brake:s.speed>11})).result?.success,true));
check('Coasting alone cannot pass braking goal',()=>{const s=run(0,()=>({}),100);assert.notEqual(s.result?.success,true)});
check('Occupied lane only fails at physical contact',()=>{const s=makeState(0);s.x=.05;simulate(s,{},1/60);assert(!s.finished);s.x=-.3;simulate(s,{},1/60);assert.equal(s.result.reason,'contact');assert(s.result.impact)});
check('Closing on truck produces impact metadata',()=>{const s=run(0,()=>({accel:true}));assert.equal(s.result.reason,'contact');assert.equal(s.result.impact.type,'truck')});
check('A real pass and controlled return complete scene two',()=>{const s=run(1,s=>{const passed=s.cars[0].z < -28;return {left:!passed&&s.x>-.5,right:passed&&s.x<.5,accel:s.speed<20};});assert.equal(s.result?.success,true)});
check('Returning beyond road edge cannot complete pass',()=>{const s=makeState(1);s.passed=true;s.cars[0].z=-40;s.x=1.2;for(let n=0;n<60&&!s.finished;n++)simulate(s,{},1/60);assert.equal(s.result?.reason,'edge')});
check('Slowing and taking opened exit succeeds',()=>assert.equal(run(2,s=>({brake:s.speed>12,accel:s.speed<11,right:s.distance>108})).result?.success,true));
check('Premature exit attempt hits road boundary',()=>assert.equal(run(2,()=>({right:true})).result.reason,'edge'));
check('Fast exit does not pass',()=>{const s=makeState(2);s.distance=110;s.speed=23;s.cars=[];for(let j=0;j<120&&!s.finished;j++)simulate(s,{right:true},1/60);assert.equal(s.result?.reason,'exitSpeed');assert.equal(s.result.success,false)});
check('Missed exit is recorded',()=>{const s=makeState(2);s.cars=[];s.distance=246;simulate(s,{},1/60);assert.equal(s.result.reason,'missedExit')});
check('Stopping and restarting supported',()=>{const s=makeState(1);for(let i=0;i<300;i++)simulate(s,{brake:true},1/60);assert.equal(s.speed,0);for(let i=0;i<90;i++)simulate(s,{accel:true},1/60);assert(s.speed>0)});
check('Conflicting steering cancels; brake overrides throttle',()=>{const s=makeState(1),x=s.x,v=s.speed;simulate(s,{left:true,right:true,brake:true,accel:true},1/60);assert.equal(s.x,x);assert(s.speed<v)});
check('Invalid or oversized time step cannot teleport the car',()=>{const s=makeState(1);for(const dt of [NaN,Infinity,-1,0])simulate(s,{accel:true},dt);assert.equal(s.distance,0);simulate(s,{accel:true},100);assert(s.distance<2)});
check('Frame-rate consistency',()=>{const a=makeState(1),b=makeState(1);for(let i=0;i<300;i++)simulate(a,{},1/60);for(let i=0;i<600;i++)simulate(b,{},1/120);assert(Math.abs(a.distance-b.distance)<.1)});
check('Speed cap and stopped result stable',()=>{const s=makeState(1);s.cars=[];for(let i=0;i<600;i++)simulate(s,{accel:true},1/60);assert(s.speed<=CFG.maxSpeed);s.finished=true;const x=s.distance;simulate(s,{accel:true},1);assert.equal(s.distance,x)});
check('Traffic does not block intended passing gap at start',()=>{for(let i=0;i<3;i++){const s=makeState(i),extra=s.cars.filter(c=>c.ambient);assert.equal(extra.length,7);assert(extra.every(c=>c.z>=280));if(i===1)assert(s.cars.filter(c=>c.x<0).every(c=>c.z>=280));}});
check('Ambient traffic can cause genuine contact',()=>{const s=makeState(1);s.cars=[{x:.5,z:1,speed:10,type:'car',ambient:true}];simulate(s,{},1/60);assert.equal(s.result.reason,'contact')});
console.log(n+' version 3 model checks passed');