// Render at a coarse resolution so ordered dithering stays visible on high-DPI screens.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d', {alpha:false});
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const matrix = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
let buffer, frame, elapsed = 0, previous;
function render() {
  const {width:w,height:h} = canvas;
  const pixels = buffer.data;
  const t = elapsed * 0.00009;
  for (let x=0; x<w; x++) {
    const u=x/w;
    const fold=Math.sin(6*u+t)+0.34*Math.sin(14*u-t*0.7);
    const crest=0.32+0.15*fold+0.12*u;
    const rear=0.51+0.12*Math.sin(7*u-t*.67+2);
    const rays=.68+.32*Math.sin(50*u+4*fold+t)**2;
    for(let y=0;y<h;y++) {
      const v=y/h;
      const d=v-crest, e=v-rear;
      const band=Math.exp(-Math.abs(d)*(d>0?38:9))*rays;
      const veil=Math.exp(-Math.abs(e)*(e>0?29:10));
      const tip=Math.exp(-Math.abs(d)*80)*rays;
      const shade=1-.48*Math.exp(-((u-.5)**2*18+(v-.5)**2*65));
      const threshold=(matrix[(y%4)*4+x%4]/16-.47)*5;
      const i=4*(y*w+x);
      pixels[i]=8+shade*(29*band+84*veil+36*tip)+threshold;
      pixels[i+1]=15+shade*(129*band+39*veil+40*tip)+threshold;
      pixels[i+2]=29+shade*(108*band+117*veil+42*tip)+threshold;
      pixels[i+3]=255;
    }
  }
  ctx.putImageData(buffer,0,0);
}
function tick(now) {
  if(previous===undefined || now-previous>=80){
    elapsed+=previous===undefined?0:Math.min(now-previous,160);
    previous=now;
    render();
  }
  frame=requestAnimationFrame(tick);
}
function sync(){
  cancelAnimationFrame(frame);
  previous=undefined;
  const cell=Math.max(3,canvas.clientWidth/420,canvas.clientHeight/300);
  canvas.width=Math.max(1,Math.round(canvas.clientWidth/cell));
  canvas.height=Math.max(1,Math.round(canvas.clientHeight/cell));
  buffer=ctx.createImageData(canvas.width,canvas.height);
  render();
  if(!motion.matches && !document.hidden) frame=requestAnimationFrame(tick);
}
if(ctx){
  new ResizeObserver(sync).observe(canvas);
  motion.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  sync();
}
