let ctx,eng,eg,master,muted=false;
export const A={
init(){if(ctx)return;ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=muted?0:.5;master.connect(ctx.destination);
eng=ctx.createOscillator();eng.type='sawtooth';eg=ctx.createGain();eg.gain.value=0;const f=ctx.createBiquadFilter();f.frequency.value=800;eng.connect(f);f.connect(eg);eg.connect(master);eng.start()},
resume(){if(ctx&&ctx.state!=='running')ctx.resume()},
engine(sp,on){if(!ctx)return;eng.frequency.setTargetAtTime(45+Math.abs(sp)*3.4,ctx.currentTime,.05);eg.gain.setTargetAtTime(on?.1:0,ctx.currentTime,.1)},
beep(f,d=.15,type='square',v=.2,to=0){if(!ctx)return;const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d)},
noise(d=.2,v=.15,fq=3000){if(!ctx)return;const n=ctx.sampleRate*d|0,b=ctx.createBuffer(1,n,ctx.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter();f.type='highpass';f.frequency.value=fq;g.gain.value=v;s.buffer=b;s.connect(f);f.connect(g);g.connect(master);s.start()},
mute(){muted=!muted;if(master)master.gain.value=muted?0:.5;return muted},
count(go){this.beep(go?880:440,go?.5:.2,'square',.25)},boost(){this.beep(300,.5,'sawtooth',.2,1200);this.noise(.4,.2,1500)},item(){this.beep(660,.1,'triangle',.25);setTimeout(()=>this.beep(990,.15,'triangle',.25),90)},spark(){this.noise(.08,.08,6000)},hit(){this.beep(200,.4,'sawtooth',.3,40);this.noise(.3,.25,500)}};
