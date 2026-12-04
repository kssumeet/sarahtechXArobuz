/**
 * Tiny WebGL art engine: domain-warped noise ("liquid silk") rendered in the brand
 * palette. mode 0 = full-colour flowing mesh, mode 1 = contour-line drawing on paper.
 * Used live (ArtCanvas) and to bake static artwork images once (bakeArt).
 */
export type Palette = [string, string, string, string];

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FRAG = `
precision highp float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform vec3 c0;uniform vec3 c1;uniform vec3 c2;uniform vec3 c3;uniform float seed;uniform float mode;uniform float zoom;uniform float sc;
vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return -1.+2.*fract(sin(p+seed*1.37)*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
return mix(mix(dot(h2(i),f),dot(h2(i+vec2(1.,0.)),f-vec2(1.,0.)),u.x),mix(dot(h2(i+vec2(0.,1.)),f-vec2(0.,1.)),dot(h2(i+vec2(1.,1.)),f-vec2(1.,1.)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 R=mat2(.8,-.6,.6,.8);for(int i=0;i<5;i++){v+=a*n2(p);p=R*p*2.03;a*=.5;}return v;}
void main(){
  vec2 p=(gl_FragCoord.xy-.5*r)/min(r.x,r.y)*zoom;
  vec2 mm=(m-.5)*vec2(1.,-1.);
  p+=mm*.35;
  p.y+=sc*2.4;p.x+=sin(sc*3.)*.25;
  float T=t*.045;
  vec2 q=vec2(fbm(p*1.1+vec2(0.,T)+seed),fbm(p*1.1+vec2(5.2,1.3)-T));
  vec2 w=vec2(fbm(p*1.3+2.2*q+vec2(1.7,9.2)+T*1.4),fbm(p*1.3+2.2*q+vec2(8.3,2.8)-T*1.1));
  float d=length(p-mm*.6);
  w+=.18*vec2(sin(d*6.-t*.6),cos(d*6.-t*.6))*exp(-d*2.2);
  float f=fbm(p*1.5+2.4*w);
  vec3 col=mix(c0,c1,smoothstep(-.35,.45,f+q.x*.8));
  col=mix(col,c2,smoothstep(.05,.75,length(w)*.9+q.y*.3));
  col=mix(col,c3,smoothstep(.3,.85,w.y+f*.9));
  float band=pow(.5+.5*sin((f+w.x*1.3)*16.),8.);
  col=mix(col,vec3(1.),band*.22);
  col*=.9+.18*smoothstep(-.3,.6,f);
  if(mode>.5){
    float v=(f+q.y*.6)*11.;
    float iso=abs(fract(v)-.5);
    float px=1.3/min(r.x,r.y)*11.*zoom*2.2;
    float line=1.-smoothstep(px*.6,px*1.4,iso);
    vec3 paper=vec3(1.,.976,.965);
    col=mix(paper,col,line);
  }
  float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+t*.7)*43758.5453);
  col+=(g-.5)*.045;
  gl_FragColor=vec4(col,1.);
}`;

const hex = (h: string) => {
  const n = parseInt(h.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255] as const;
};

export type ArtOpts = { palette: Palette; seed: number; mode?: 0 | 1; zoom?: number; scroll?: number };

const made = new WeakMap<HTMLCanvasElement, ReturnType<typeof build>>();
export function createArt(canvas: HTMLCanvasElement) {
  if (!made.has(canvas)) made.set(canvas, build(canvas));
  return made.get(canvas)!;
}

function build(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { antialias: false, preserveDrawingBuffer: true, premultipliedAlpha: false });
  if (!gl) return null;
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const U = { sc: u("sc"), r: u("r"), t: u("t"), m: u("m"), seed: u("seed"), mode: u("mode"), zoom: u("zoom"), c: [u("c0"), u("c1"), u("c2"), u("c3")] };

  return {
    draw(o: ArtOpts, time: number, mouse: [number, number] = [0.5, 0.5]) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(U.r, canvas.width, canvas.height);
      gl.uniform1f(U.t, time);
      gl.uniform2f(U.m, mouse[0], mouse[1]);
      gl.uniform1f(U.seed, o.seed);
      gl.uniform1f(U.mode, o.mode ?? 0);
      gl.uniform1f(U.zoom, o.zoom ?? 1);
      gl.uniform1f(U.sc, o.scroll ?? 0);
      o.palette.forEach((c, i) => gl.uniform3f(U.c[i], ...hex(c)));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

/* ---------- baking: one shared offscreen context turns artwork into images ---------- */
let baker: { canvas: HTMLCanvasElement; art: ReturnType<typeof createArt> } | null = null;
const cache = new Map<string, string>();

export function bakeArt(o: ArtOpts, w: number, h: number): string | null {
  const key = `${o.palette.join()}|${o.seed}|${o.mode ?? 0}|${o.zoom ?? 1}|${w}x${h}`;
  const hit = cache.get(key);
  if (hit) return hit;
  if (!baker) {
    const canvas = document.createElement("canvas");
    baker = { canvas, art: createArt(canvas) };
  }
  if (!baker.art) return null;
  baker.canvas.width = w;
  baker.canvas.height = h;
  baker.art.draw(o, 20 + o.seed * 7);
  const url = baker.canvas.toDataURL("image/jpeg", 0.9);
  cache.set(key, url);
  return url;
}

export const palettes: Record<string, Palette> = {
  sunset: ["#ff5a36", "#ff2e7e", "#7b2cff", "#ffd23f"],
  candy: ["#ff8ac0", "#7b2cff", "#ffd23f", "#ff5a36"],
  grape: ["#7b2cff", "#ff2e7e", "#2f6bff", "#ffd23f"],
  citrus: ["#ffd23f", "#ff5a36", "#ff2e7e", "#fff1c2"],
  plum: ["#1d0b36", "#7b2cff", "#ff2e7e", "#ff8a5c"],
  coral: ["#ff2e7e", "#ff5a36", "#ffd23f", "#7b2cff"],
};
