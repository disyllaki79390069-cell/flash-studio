/* Flash Studio · les calculs lourds se font ici, à part : quand c'est fini, le studio ferme cet ouvrier et le téléphone récupère toute sa mémoire */
importScripts('ort.wasm.min.js');
ort.env.wasm.wasmPaths = new URL('./', self.location.href).href; ort.env.wasm.numThreads = 1; ort.env.wasm.proxy = false;
let S = null;
self.onmessage = async e => { const d = e.data; try{ if(d.modele){ S = await ort.InferenceSession.create(d.modele, {executionProviders: ['wasm'], graphOptimizationLevel: 'all'}); self.postMessage({id: d.id, ins: S.inputNames, outs: S.outputNames}); return; }
  const f = {}; for(const k in d.f){ const t = d.f[k]; f[k === '*' ? S.inputNames[0] : k] = new ort.Tensor(t[0], t[1], t[2]); } const r = await S.run(f), o = {}, tr = []; for(const k of S.outputNames){ const a = r[k].data.slice(); o[k] = a; tr.push(a.buffer); } self.postMessage({id: d.id, o, prem: S.outputNames[0]}, tr); }catch(x){ self.postMessage({id: d.id, err: String(x && x.message || x)}); } };
