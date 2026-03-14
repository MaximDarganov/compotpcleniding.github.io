(function(){
  const file = document.getElementById('file');
  const pickA = document.getElementById('pickA');
  const pickB = document.getElementById('pickB');
  const tolA = document.getElementById('tolA');
  const tolB = document.getElementById('tolB');
  const feather = document.getElementById('feather');
  const autocrop = document.getElementById('autocrop');
  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');
  const btnProcess = document.getElementById('process');
  const btnPNG = document.getElementById('exportPNG');
  const btnWEBP = document.getElementById('exportWEBP');

  let img = new Image();
  let rawW = 0, rawH = 0;

  file.addEventListener('change', ()=>{
    const f = file.files[0]; if (!f) return;
    const url = URL.createObjectURL(f);
    img = new Image();
    img.onload = ()=>{
      rawW = img.width; rawH = img.height;
      const scale = Math.min(canvas.width/rawW, canvas.height/rawH, 1);
      const w = Math.round(rawW * scale);
      const h = Math.round(rawH * scale);
      const x = Math.round((canvas.width - w)/2);
      const y = Math.round((canvas.height - h)/2);
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(img, x, y, w, h);
    };
    img.crossOrigin = 'anonymous';
    img.src = url;
  });

  function hexToRgb(hex){
    const res = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return res ? {r:parseInt(res[1],16), g:parseInt(res[2],16), b:parseInt(res[3],16)} : {r:0,g:0,b:0};
  }
  function dist(a,b){
    const dr=a.r-b.r, dg=a.g-b.g, db=a.b-b.b; return Math.sqrt(dr*dr+dg*dg+db*db);
  }

  function process(){
    const imgData = ctx.getImageData(0,0,canvas.width,canvas.height);
    const data = imgData.data;
    const A = hexToRgb(pickA.value);
    const B = hexToRgb(pickB.value);
    const tA = Number(tolA.value);
    const tB = Number(tolB.value);
    const soft = Number(feather.value);

    for (let i=0;i<data.length;i+=4){
      const r=data[i], g=data[i+1], b=data[i+2];
      const dA = dist({r,g,b}, A);
      const dB = dist({r,g,b}, B);
      const minD = Math.min(dA, dB);
      let alpha = data[i+3];
      if (minD < Math.max(tA*(1 - dA/(tA+1)), tB*(1 - dB/(tB+1)))){
        // within tolerance – make transparent with feather falloff
        const k = Math.max(0, Math.min(1, (soft>0? (minD/Math.max(tA,tB)) : 0)));
        alpha = Math.round(255 * k*0.2);
      }
      data[i+3] = alpha;
    }
    ctx.putImageData(imgData, 0, 0);

    if (autocrop.checked){
      autoCropTransparent();
    }
  }

  function autoCropTransparent(){
    const imgData = ctx.getImageData(0,0,canvas.width,canvas.height);
    const { data, width, height } = imgData;
    let top=height, left=width, right=0, bottom=0;
    for (let y=0;y<height;y++){
      for (let x=0;x<width;x++){
        const i=(y*width + x)*4;
        if (data[i+3] > 6){
          if (x<left) left=x; if (x>right) right=x; if (y<top) top=y; if (y>bottom) bottom=y;
        }
      }
    }
    if (right<=left || bottom<=top) return;
    const w = right-left+2, h=bottom-top+2;
    const cut = ctx.getImageData(left, top, w, h);
    canvas.width = w; canvas.height = h;
    ctx.putImageData(cut, 0, 0);
  }

  btnProcess.addEventListener('click', process);
  btnPNG.addEventListener('click', ()=>{
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'logo-full.png';
    a.click();
  });
  btnWEBP.addEventListener('click', ()=>{
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/webp', 0.96);
    a.download = 'logo-full.webp';
    a.click();
  });
})();


