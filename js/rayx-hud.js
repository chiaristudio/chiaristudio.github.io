export function makeRayxHUD(stage,pivot,camera,THREE) {
    const desktop=matchMedia('(hover: hover) and (pointer: fine)');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');

    const labels=[
        'CGI / 3D',
        'MOTION DESIGN',
        'INTERACTIVE VISUALS',
        'ART DIRECTION & ADV',
        'VISUAL & PRODUCT DESIGN',
        'WEB DESIGN / CREATIVE CODING / AI'
    ];

    let layer,canvas,ctx;
    let items=[],points=[];
    let w=0,h=0,last=-Infinity,lastText=-Infinity;

    function enable(){
        if(!desktop.matches||layer)return;

        layer=document.createElement('div');
        layer.className='rayx-hud';

        canvas=document.createElement('canvas');
        canvas.className='rayx-hud-lines';
        canvas.setAttribute('aria-hidden','true');
        layer.append(canvas);
        ctx=canvas.getContext('2d');

        for(let i=0;i<labels.length;i++){
            const box=document.createElement('div');
            box.className='rayx-hud-label'+(i%2?' is-dashed':'');

            const name=document.createElement('span');
            name.className='rayx-hud-name';
            name.textContent=labels[i];

            const data=document.createElement('span');
            data.className='rayx-hud-data';
            data.setAttribute('aria-hidden','true');

            box.append(name,data);
            layer.append(box);
            items.push({box,data});
        }

        stage.append(layer);
        pivot.updateMatrixWorld(true);

        const candidates=[];

        pivot.traverse(o=>{
            if(o.isMesh){
                const b=new THREE.Box3().setFromObject(o);
                if(!b.isEmpty())
                    candidates.push(pivot.worldToLocal(
                        b.getCenter(new THREE.Vector3())
                    ));
            }
        });

        if(!candidates.length)
            candidates.push(new THREE.Vector3());

        const all=new THREE.Box3().setFromPoints(candidates);
        const center=all.getCenter(new THREE.Vector3());
        const half=all.getSize(new THREE.Vector3()).multiplyScalar(.5);
        const unused=[...candidates];

        points=labels.map((_,i)=>{
            const side=i<3?-1:1;
            const row=i%3;

            const goal=center.clone().add(
                new THREE.Vector3(half.x*side,half.y*(1-row),0)
            );

            const pool=unused.length?unused:candidates;
            let best=0;

            for(let j=1;j<pool.length;j++)
                if(pool[j].distanceToSquared(goal)<pool[best].distanceToSquared(goal))
                    best=j;

            const p=pool[best].clone();

            if(pool===unused)unused.splice(best,1);
            return p;
        });

        w=0;
        h=0;
        last=-Infinity;
        lastText=-Infinity;
    }

    function disable(){
        if(layer){
            layer.remove();
            layer=null;
            items=[];
            points=[];
        }
    }

    desktop.addEventListener('change',()=>{
        desktop.matches?enable():disable();
    });

    enable();

    const v=new THREE.Vector3();

    function draw(t){
        if(!layer||!ctx||t-last<1000/30)return;
        last=t;

        const W=stage.clientWidth,H=stage.clientHeight;
        if(!W||!H)return;

        const compact=W<780;
const gap=8;
const pad=compact?10:Math.min(W*.105,155);
const bw=compact
    ?Math.max(58,Math.min(190,(W-2*pad-2*gap)/3))
    :Math.min(208,Math.max(136,W*.14));

function pos(i){
    if(compact){
        return {
            left:(W-3*bw-2*gap)/2+(i%3)*(bw+gap),
            y:H*(i<3?.17:.87)
        };
    }

    return {
        left:i<3?pad:W-pad-bw,
        y:H*[.20,.43,.66][i%3]
    };
}

        if(w!==W||h!==H){
            w=W;
            h=H;

            const d=Math.min(devicePixelRatio||1,1.5);
            canvas.width=Math.round(w*d);
            canvas.height=Math.round(h*d);
            ctx.setTransform(d,0,0,d,0,0);

            items.forEach(({box},i)=>{
                box.style.width=bw+'px';
                box.style.left=pos(i).left+'px';
                box.style.top=pos(i).y+'px';
            });
        }

        ctx.clearRect(0,0,w,h);

        const dark=document.documentElement.classList.contains('rayx-dark');
        const ink=dark?'#f5f5f3':'#111111';
        const active=reduced.matches?-1:Math.floor(t/1900)%items.length;
        const refresh=t-lastText>110;

        if(refresh)lastText=t;

        items.forEach(({box,data},i)=>{
            v.copy(points[i])
                .applyMatrix4(pivot.matrixWorld)
                .project(camera);

            const x=Math.max(16,Math.min(w-16,(v.x+1)*w*.5));
            const y=Math.max(16,Math.min(h-16,(1-v.y)*h*.5));

            const isLeft=i<3;
            const bx=compact?pos(i).left+bw/2:(isLeft?pad+bw:w-pad-bw);
            const by=pos(i).y;
            const elbow=bx+(x-bx)*.58;

            const pulse=i===active
                ? .8+.2*Math.sin(t*.005)
                : .62;

            ctx.strokeStyle=ink;
            ctx.fillStyle=ink;
            ctx.globalAlpha=pulse;
            ctx.lineWidth=.85;
            ctx.setLineDash(i%2?[3,4]:[]);

            ctx.beginPath();
            ctx.moveTo(bx,by);
            if(compact){
    const bend=by+(y-by)*.55;
    ctx.lineTo(bx,bend);
    ctx.lineTo(x,bend);
}else{
    ctx.lineTo(elbow,by);
    ctx.lineTo(elbow,y);
}
            ctx.lineTo(x,y);
            ctx.stroke();

            ctx.setLineDash([]);

            const s=i===active
                ? 15+2*Math.sin(t*.005)
                : 12;

            const d=6;

            ctx.beginPath();

            for(const dx of [-1,1]){
                for(const dy of [-1,1]){
                    ctx.moveTo(x+dx*(s-d),y+dy*s);
                    ctx.lineTo(x+dx*s,y+dy*s);
                    ctx.lineTo(x+dx*s,y+dy*(s-d));
                }
            }

            ctx.stroke();
            ctx.fillRect(x-1,y-1,2,2);

            box.classList.toggle('is-active',i===active);

            if(refresh)
                data.textContent=
                    'X '+String(Math.round(x)).padStart(4,'0')+
                    '  Y '+String(Math.round(y)).padStart(4,'0');
        });

        ctx.globalAlpha=1;
    }

    return {draw};
}