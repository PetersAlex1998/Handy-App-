import fs from 'fs';import {MeshoptDecoder as M} from '../nm/package/examples/jsm/libs/meshopt_decoder.module.js';await M.ready;
const A='_authorod_svitylo-3d-anatomy-data/package/releases/1.2.0/',m=JSON.parse(fs.readFileSync(A+'manifest.json'));
const name=new Map();m.structures.forEach(s=>(s.meshes||[]).forEach(i=>name.set(i,[s.system,s.source?s.source.object:s.id])));
const P=[],N=[],I=[],ID=[];let base=0,shown=0;
for(const c of m.chunks){if(!['muscular','skeletal','joints'].includes(c.system)||/fasciae/.test(c.id))continue;
 const b=fs.readFileSync(A+c.files.standard.path),n=b.readUInt32LE(12),j=JSON.parse(b.subarray(20,20+n)),bin=b.subarray(20+n+8);
 const V=j.bufferViews.map(v=>{const x=v.extensions.EXT_meshopt_compression,o=new Uint8Array(x.count*x.byteStride);M.decodeGltfBuffer(o,x.count,x.byteStride,bin.subarray(x.byteOffset||0,(x.byteOffset||0)+x.byteLength),x.mode,x.filter);return o});
 const pr=j.meshes[0].primitives[0];if(!shown++)console.log(JSON.stringify(j.meshes),JSON.stringify(j.nodes));
 const acc=k=>{const a=j.accessors[k],v=V[a.bufferView],nc={SCALAR:1,VEC2:2,VEC3:3}[a.type],st=(j.bufferViews[a.bufferView].byteStride||j.bufferViews[a.bufferView].extensions.EXT_meshopt_compression.byteStride),T={5126:['getFloat32',4,1],5122:['getInt16',2,32767],5123:['getUint16',2,65535],5125:['getUint32',4,1],5120:['getInt8',1,127]}[a.componentType],d=new DataView(v.buffer),o=new Float64Array(a.count*nc);for(let i=0;i<a.count;i++)for(let q=0;q<nc;q++)o[i*nc+q]=d[T[0]]((a.byteOffset||0)+i*st+q*T[1],true)/(a.normalized?T[2]:1);return o};
 const nd=j.nodes.find(x=>x.mesh===0),s=nd.scale||[1,1,1],t=nd.translation||[0,0,0];
 const at=pr.attributes,p=acc(at.POSITION),nn=acc(at.NORMAL),idk=Object.keys(at).find(k=>!/POS|NORM/.test(k)),id=acc(at[idk]),ix=acc(pr.indices),cnt=p.length/3,nc=id.length/cnt;
 for(let i=0;i<cnt;i++){for(let q=0;q<3;q++){P.push(p[i*3+q]*s[q]+t[q]);N.push(nn[i*3+q])}ID.push(id[i*nc]+(nc>1?id[i*nc+1]*65536:0))}
 for(const x of ix)I.push(x+base);base+=cnt;console.log(c.id,c.meshStart,c.meshCount,'id',Math.min(...id.slice(0,60000).filter((_,i)=>i%nc===0)),Math.max(...id.slice(0,60000).filter((_,i)=>i%nc===0)))}
fs.writeFileSync('work/p.f32',Buffer.from(new Float32Array(P).buffer));fs.writeFileSync('work/n.f32',Buffer.from(new Float32Array(N).buffer));fs.writeFileSync('work/i.u32',Buffer.from(new Uint32Array(I).buffer));fs.writeFileSync('work/id.u32',Buffer.from(new Uint32Array(ID).buffer));
fs.writeFileSync('work/names.json',JSON.stringify([...name].filter(([,x])=>['muscular','skeletal','joints'].includes(x[0]))));console.log(base,I.length/3)
