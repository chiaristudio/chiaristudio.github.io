(() => {
    const root = document.documentElement;
    let dark = false;
    try {
        dark = localStorage.getItem('rayx-theme') === 'dark';
    } catch {}

    function apply() {
        root.classList.toggle('rayx-dark', dark);
    }

    apply();

    window.rayxToggleTheme = () => {
        dark = !dark;
        try {
            localStorage.setItem('rayx-theme', dark ? 'dark' : 'light');
        } catch {}
        apply();
        window.dispatchEvent(new Event('rayx-theme'));
    };

    const neutral = (r,g,b) =>
        Math.max(r,g,b)-Math.min(r,g,b)<=7;

    function swap(value) {
        if (/url\(/i.test(value)) return value;

        return value.replace(
            /#[\da-f]{8}\b|#[\da-f]{6}\b|#[\da-f]{4}\b|#[\da-f]{3}\b|rgba?\([^)]*\)|\b(?:white|black)\b/gi,
            token => {
                if (/^(white|black)$/i.test(token))
                    return token.toLowerCase()==='white'?'black':'white';

                if (token[0]==='#') {
                    let v=token.slice(1);
                    if(v.length<5) v=[...v].map(c=>c+c).join('');
                    const c=[0,2,4].map(i=>parseInt(v.slice(i,i+2),16));
                    return neutral(...c)
                        ? '#'+c.map(x=>(255-x).toString(16).padStart(2,'0')).join('')+v.slice(6)
                        : token;
                }

                const m=token.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(\s*,\s*[^)]+)?\)$/i);
                if(!m) return token;
                const c=m.slice(1,4).map(Number);
                return neutral(...c)
                    ? (m[4]?'rgba':'rgb')+'('+c.map(x=>255-x).join(',')+(m[4]||'')+')'
                    : token;
            }
        );
    }

    function scan(rules) {
        let css='';
        for(const r of rules) {
            if(r.selectorText && r.style) {
                const ds=[];
                for(const p of Array.from(r.style)) {
                    if(!/^(--|color$|background|border|outline|box-shadow|text-shadow|fill$|stroke$|caret-color$)/.test(p)) continue;
                    const v=r.style.getPropertyValue(p), w=swap(v);
                    if(v!==w) ds.push(p+':'+w+(r.style.getPropertyPriority(p)?' !important':'')+';');
                }
                if(ds.length && !/\([^)]*,/.test(r.selectorText)) {
                    const selectors=r.selectorText.split(',').map(x=>{
                        x=x.trim();
                        return /^(html\b|:root)/.test(x)
                            ? x.replace(/^(html\b|:root)/,'$1.rayx-dark')
                            : ':where(html.rayx-dark) '+x;
                    }).join(',');
                    css+=selectors+'{'+ds.join('')+'}\n';
                }
            } else if(r.cssRules && (r.type===4||r.type===12)) {
                const inside=scan(r.cssRules);
                if(inside) css+=(r.type===4?'@media ':'@supports ')+r.conditionText+'{'+inside+'}\n';
            }
        }
        return css;
    }

    function setup() {
        let css='';
        for(const s of document.styleSheets) {
            try { css+=scan(s.cssRules); } catch {}
        }
        const el=document.createElement('style');
        el.textContent=css+'\n:root.rayx-dark{--bg:#111111;--text:#f5f5f3;--muted:#a9a9a7;--line:#393937;color-scheme:dark}';
        document.head.append(el);
    }

    if(document.readyState==='loading')
        document.addEventListener('DOMContentLoaded',setup,{once:true});
    else setup();
})();
// RAYX contrast and layout correction
(() => {
    const style=document.createElement('style');
    style.textContent=`
        html.rayx-dark,
        html.rayx-dark body,
        html.rayx-dark #home {
            background-color:#111111!important;
            color:#f5f5f3!important;
            --bg:#111111;
            --text:#f5f5f3;
            --muted:#b0b0b0;
            --line:#393939;
        }

        html.rayx-dark :is(
            header,nav,footer,.site-header,
            .hero-content,.hero-name,.hero-role,
            .rayx-scroll-cue
        ) {
            color:#f5f5f3!important;
            mix-blend-mode:normal!important;
        }

        html.rayx-dark :is(
            h1,h2,h3,h4,h5,h6,p,a,button,
            span,li,small,label,figcaption,strong,em
        ) {
            color:#f5f5f3!important;
            -webkit-text-fill-color:currentColor!important;
            mix-blend-mode:normal!important;
        }

        html.rayx-dark .site-header * {
            color:#f5f5f3!important;
            mix-blend-mode:normal!important;
        }
    `;
    document.head.append(style);

    function moveScrollCue(){
        const home=document.querySelector('#home.rayx-preview');
        if(!home)return;

        const cue=[...home.querySelectorAll('a,button,div,p,span')]
            .find(el=>el.textContent.replace(/\s+/g,' ')
            .trim().toUpperCase()==='SCROLL TO EXPLORE');

        if(cue){
            cue.classList.add('rayx-scroll-cue');
            home.appendChild(cue);
        }
    }

    if(document.readyState==='loading')
        document.addEventListener('DOMContentLoaded',moveScrollCue);
    else moveScrollCue();
})();