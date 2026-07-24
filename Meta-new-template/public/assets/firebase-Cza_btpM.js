const dl=()=>{};var Ai={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vo=function(n){const t=[];let e=0;for(let s=0;s<n.length;s++){let i=n.charCodeAt(s);i<128?t[e++]=i:i<2048?(t[e++]=i>>6|192,t[e++]=i&63|128):(i&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++s)&1023),t[e++]=i>>18|240,t[e++]=i>>12&63|128,t[e++]=i>>6&63|128,t[e++]=i&63|128):(t[e++]=i>>12|224,t[e++]=i>>6&63|128,t[e++]=i&63|128)}return t},pl=function(n){const t=[];let e=0,s=0;for(;e<n.length;){const i=n[e++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){const o=n[e++];t[s++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){const o=n[e++],l=n[e++],h=n[e++],f=((i&7)<<18|(o&63)<<12|(l&63)<<6|h&63)-65536;t[s++]=String.fromCharCode(55296+(f>>10)),t[s++]=String.fromCharCode(56320+(f&1023))}else{const o=n[e++],l=n[e++];t[s++]=String.fromCharCode((i&15)<<12|(o&63)<<6|l&63)}}return t.join("")},Ao={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,t){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const e=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<n.length;i+=3){const o=n[i],l=i+1<n.length,h=l?n[i+1]:0,f=i+2<n.length,p=f?n[i+2]:0,A=o>>2,w=(o&3)<<4|h>>4;let V=(h&15)<<2|p>>6,b=p&63;f||(b=64,l||(V=64)),s.push(e[A],e[w],e[V],e[b])}return s.join("")},encodeString(n,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(n):this.encodeByteArray(vo(n),t)},decodeString(n,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(n):pl(this.decodeStringToByteArray(n,t))},decodeStringToByteArray(n,t){this.init_();const e=t?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<n.length;){const o=e[n.charAt(i++)],h=i<n.length?e[n.charAt(i)]:0;++i;const p=i<n.length?e[n.charAt(i)]:64;++i;const w=i<n.length?e[n.charAt(i)]:64;if(++i,o==null||h==null||p==null||w==null)throw new ml;const V=o<<2|h>>4;if(s.push(V),p!==64){const b=h<<4&240|p>>2;if(s.push(b),w!==64){const O=p<<6&192|w;s.push(O)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class ml extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const gl=function(n){const t=vo(n);return Ao.encodeByteArray(t,!0)},Io=function(n){return gl(n).replace(/\./g,"")},_l=function(n){try{return Ao.decodeString(n,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yl(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const El=()=>yl().__FIREBASE_DEFAULTS__,Tl=()=>{if(typeof process>"u"||typeof Ai>"u")return;const n=Ai.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},vl=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const t=n&&_l(n[1]);return t&&JSON.parse(t)},Al=()=>{try{return dl()||El()||Tl()||vl()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Il(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wl(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Rl(){var t;const n=(t=Al())==null?void 0:t.forceEnvironment;if(n==="node")return!0;if(n==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Sl(){return!Rl()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Pl(){try{return typeof indexedDB=="object"}catch{return!1}}function Vl(){return new Promise((n,t)=>{try{let e=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),e||self.indexedDB.deleteDatabase(s),n(!0)},i.onupgradeneeded=()=>{e=!1},i.onerror=()=>{var o;t(((o=i.error)==null?void 0:o.message)||"")}}catch(e){t(e)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cl="FirebaseError";class Te extends Error{constructor(t,e,s){super(e),this.code=t,this.customData=s,this.name=Cl,Object.setPrototypeOf(this,Te.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,wo.prototype.create)}}class wo{constructor(t,e,s){this.service=t,this.serviceName=e,this.errors=s}create(t,...e){const s=e[0]||{},i=`${this.service}/${t}`,o=this.errors[t],l=o?bl(o,s):"Error",h=`${this.serviceName}: ${l} (${i}).`;return new Te(i,h,s)}}function bl(n,t){return n.replace(Dl,(e,s)=>{const i=t[s];return i!=null?String(i):`<${s}?>`})}const Dl=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ke(n){return n&&n._delegate?n._delegate:n}class On{constructor(t,e,s){this.name=t,this.instanceFactory=e,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var U;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(U||(U={}));const Nl={debug:U.DEBUG,verbose:U.VERBOSE,info:U.INFO,warn:U.WARN,error:U.ERROR,silent:U.SILENT},Ol=U.INFO,Ml={[U.DEBUG]:"log",[U.VERBOSE]:"log",[U.INFO]:"info",[U.WARN]:"warn",[U.ERROR]:"error"},kl=(n,t,...e)=>{if(t<n.logLevel)return;const s=new Date().toISOString(),i=Ml[t];if(i)console[i](`[${s}]  ${n.name}:`,...e);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)};class Ro{constructor(t){this.name=t,this._logLevel=Ol,this._logHandler=kl,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in U))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?Nl[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,U.DEBUG,...t),this._logHandler(this,U.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,U.VERBOSE,...t),this._logHandler(this,U.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,U.INFO,...t),this._logHandler(this,U.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,U.WARN,...t),this._logHandler(this,U.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,U.ERROR,...t),this._logHandler(this,U.ERROR,...t)}}const xl=(n,t)=>t.some(e=>n instanceof e);let Ii,wi;function Ll(){return Ii||(Ii=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Fl(){return wi||(wi=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const So=new WeakMap,br=new WeakMap,Po=new WeakMap,Ar=new WeakMap,zr=new WeakMap;function Ul(n){const t=new Promise((e,s)=>{const i=()=>{n.removeEventListener("success",o),n.removeEventListener("error",l)},o=()=>{e(jt(n.result)),i()},l=()=>{s(n.error),i()};n.addEventListener("success",o),n.addEventListener("error",l)});return t.then(e=>{e instanceof IDBCursor&&So.set(e,n)}).catch(()=>{}),zr.set(t,n),t}function Bl(n){if(br.has(n))return;const t=new Promise((e,s)=>{const i=()=>{n.removeEventListener("complete",o),n.removeEventListener("error",l),n.removeEventListener("abort",l)},o=()=>{e(),i()},l=()=>{s(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",o),n.addEventListener("error",l),n.addEventListener("abort",l)});br.set(n,t)}let Dr={get(n,t,e){if(n instanceof IDBTransaction){if(t==="done")return br.get(n);if(t==="objectStoreNames")return n.objectStoreNames||Po.get(n);if(t==="store")return e.objectStoreNames[1]?void 0:e.objectStore(e.objectStoreNames[0])}return jt(n[t])},set(n,t,e){return n[t]=e,!0},has(n,t){return n instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in n}};function jl(n){Dr=n(Dr)}function $l(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...e){const s=n.call(Ir(this),t,...e);return Po.set(s,t.sort?t.sort():[t]),jt(s)}:Fl().includes(n)?function(...t){return n.apply(Ir(this),t),jt(So.get(this))}:function(...t){return jt(n.apply(Ir(this),t))}}function ql(n){return typeof n=="function"?$l(n):(n instanceof IDBTransaction&&Bl(n),xl(n,Ll())?new Proxy(n,Dr):n)}function jt(n){if(n instanceof IDBRequest)return Ul(n);if(Ar.has(n))return Ar.get(n);const t=ql(n);return t!==n&&(Ar.set(n,t),zr.set(t,n)),t}const Ir=n=>zr.get(n);function Gl(n,t,{blocked:e,upgrade:s,blocking:i,terminated:o}={}){const l=indexedDB.open(n,t),h=jt(l);return s&&l.addEventListener("upgradeneeded",f=>{s(jt(l.result),f.oldVersion,f.newVersion,jt(l.transaction),f)}),e&&l.addEventListener("blocked",f=>e(f.oldVersion,f.newVersion,f)),h.then(f=>{o&&f.addEventListener("close",()=>o()),i&&f.addEventListener("versionchange",p=>i(p.oldVersion,p.newVersion,p))}).catch(()=>{}),h}const Hl=["get","getKey","getAll","getAllKeys","count"],zl=["put","add","delete","clear"],wr=new Map;function Ri(n,t){if(!(n instanceof IDBDatabase&&!(t in n)&&typeof t=="string"))return;if(wr.get(t))return wr.get(t);const e=t.replace(/FromIndex$/,""),s=t!==e,i=zl.includes(e);if(!(e in(s?IDBIndex:IDBObjectStore).prototype)||!(i||Hl.includes(e)))return;const o=async function(l,...h){const f=this.transaction(l,i?"readwrite":"readonly");let p=f.store;return s&&(p=p.index(h.shift())),(await Promise.all([p[e](...h),i&&f.done]))[0]};return wr.set(t,o),o}jl(n=>({...n,get:(t,e,s)=>Ri(t,e)||n.get(t,e,s),has:(t,e)=>!!Ri(t,e)||n.has(t,e)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kl{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(e=>{if(Wl(e)){const s=e.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(e=>e).join(" ")}}function Wl(n){const t=n.getComponent();return(t==null?void 0:t.type)==="VERSION"}const Nr="@firebase/app",Si="0.14.5";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mt=new Ro("@firebase/app"),Ql="@firebase/app-compat",Xl="@firebase/analytics-compat",Jl="@firebase/analytics",Yl="@firebase/app-check-compat",Zl="@firebase/app-check",tu="@firebase/auth",eu="@firebase/auth-compat",nu="@firebase/database",ru="@firebase/data-connect",su="@firebase/database-compat",iu="@firebase/functions",ou="@firebase/functions-compat",au="@firebase/installations",lu="@firebase/installations-compat",uu="@firebase/messaging",cu="@firebase/messaging-compat",hu="@firebase/performance",fu="@firebase/performance-compat",du="@firebase/remote-config",pu="@firebase/remote-config-compat",mu="@firebase/storage",gu="@firebase/storage-compat",_u="@firebase/firestore",yu="@firebase/ai",Eu="@firebase/firestore-compat",Tu="firebase",vu="12.5.0",Au={[Nr]:"fire-core",[Ql]:"fire-core-compat",[Jl]:"fire-analytics",[Xl]:"fire-analytics-compat",[Zl]:"fire-app-check",[Yl]:"fire-app-check-compat",[tu]:"fire-auth",[eu]:"fire-auth-compat",[nu]:"fire-rtdb",[ru]:"fire-data-connect",[su]:"fire-rtdb-compat",[iu]:"fire-fn",[ou]:"fire-fn-compat",[au]:"fire-iid",[lu]:"fire-iid-compat",[uu]:"fire-fcm",[cu]:"fire-fcm-compat",[hu]:"fire-perf",[fu]:"fire-perf-compat",[du]:"fire-rc",[pu]:"fire-rc-compat",[mu]:"fire-gcs",[gu]:"fire-gcs-compat",[_u]:"fire-fst",[Eu]:"fire-fst-compat",[yu]:"fire-vertex","fire-js":"fire-js",[Tu]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Iu=new Map,wu=new Map,Pi=new Map;function Vi(n,t){try{n.container.addComponent(t)}catch(e){Mt.debug(`Component ${t.name} failed to register with FirebaseApp ${n.name}`,e)}}function Mn(n){const t=n.name;if(Pi.has(t))return Mt.debug(`There were multiple attempts to register component ${t}.`),!1;Pi.set(t,n);for(const e of Iu.values())Vi(e,n);for(const e of wu.values())Vi(e,n);return!0}function Ru(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Su={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Kr=new wo("app","Firebase",Su);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pu=vu;function je(n,t,e){let s=Au[n]??n;e&&(s+=`-${e}`);const i=s.match(/\s|\//),o=t.match(/\s|\//);if(i||o){const l=[`Unable to register library "${s}" with version "${t}":`];i&&l.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&o&&l.push("and"),o&&l.push(`version name "${t}" contains illegal characters (whitespace or "/")`),Mt.warn(l.join(" "));return}Mn(new On(`${s}-version`,()=>({library:s,version:t}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vu="firebase-heartbeat-database",Cu=1,We="firebase-heartbeat-store";let Rr=null;function Vo(){return Rr||(Rr=Gl(Vu,Cu,{upgrade:(n,t)=>{switch(t){case 0:try{n.createObjectStore(We)}catch(e){console.warn(e)}}}}).catch(n=>{throw Kr.create("idb-open",{originalErrorMessage:n.message})})),Rr}async function bu(n){try{const e=(await Vo()).transaction(We),s=await e.objectStore(We).get(Co(n));return await e.done,s}catch(t){if(t instanceof Te)Mt.warn(t.message);else{const e=Kr.create("idb-get",{originalErrorMessage:t==null?void 0:t.message});Mt.warn(e.message)}}}async function Ci(n,t){try{const s=(await Vo()).transaction(We,"readwrite");await s.objectStore(We).put(t,Co(n)),await s.done}catch(e){if(e instanceof Te)Mt.warn(e.message);else{const s=Kr.create("idb-set",{originalErrorMessage:e==null?void 0:e.message});Mt.warn(s.message)}}}function Co(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Du=1024,Nu=30;class Ou{constructor(t){this.container=t,this._heartbeatsCache=null;const e=this.container.getProvider("app").getImmediate();this._storage=new ku(e),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var t,e;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),o=bi();if(((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===o||this._heartbeatsCache.heartbeats.some(l=>l.date===o))return;if(this._heartbeatsCache.heartbeats.push({date:o,agent:i}),this._heartbeatsCache.heartbeats.length>Nu){const l=xu(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(l,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){Mt.warn(s)}}async getHeartbeatsHeader(){var t;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const e=bi(),{heartbeatsToSend:s,unsentEntries:i}=Mu(this._heartbeatsCache.heartbeats),o=Io(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=e,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),o}catch(e){return Mt.warn(e),""}}}function bi(){return new Date().toISOString().substring(0,10)}function Mu(n,t=Du){const e=[];let s=n.slice();for(const i of n){const o=e.find(l=>l.agent===i.agent);if(o){if(o.dates.push(i.date),Di(e)>t){o.dates.pop();break}}else if(e.push({agent:i.agent,dates:[i.date]}),Di(e)>t){e.pop();break}s=s.slice(1)}return{heartbeatsToSend:e,unsentEntries:s}}class ku{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Pl()?Vl().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const e=await bu(this.app);return e!=null&&e.heartbeats?e:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){if(await this._canUseIndexedDBPromise){const s=await this.read();return Ci(this.app,{lastSentHeartbeatDate:t.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){if(await this._canUseIndexedDBPromise){const s=await this.read();return Ci(this.app,{lastSentHeartbeatDate:t.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...t.heartbeats]})}else return}}function Di(n){return Io(JSON.stringify({version:2,heartbeats:n})).length}function xu(n){if(n.length===0)return-1;let t=0,e=n[0].date;for(let s=1;s<n.length;s++)n[s].date<e&&(e=n[s].date,t=s);return t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lu(n){Mn(new On("platform-logger",t=>new Kl(t),"PRIVATE")),Mn(new On("heartbeat",t=>new Ou(t),"PRIVATE")),je(Nr,Si,n),je(Nr,Si,"esm2020"),je("fire-js","")}Lu("");var Ni=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Wr;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function t(y,d){function g(){}g.prototype=d.prototype,y.F=d.prototype,y.prototype=new g,y.prototype.constructor=y,y.D=function(E,_,v){for(var m=Array(arguments.length-2),gt=2;gt<arguments.length;gt++)m[gt-2]=arguments[gt];return d.prototype[_].apply(E,m)}}function e(){this.blockSize=-1}function s(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}t(s,e),s.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(y,d,g){g||(g=0);const E=Array(16);if(typeof d=="string")for(var _=0;_<16;++_)E[_]=d.charCodeAt(g++)|d.charCodeAt(g++)<<8|d.charCodeAt(g++)<<16|d.charCodeAt(g++)<<24;else for(_=0;_<16;++_)E[_]=d[g++]|d[g++]<<8|d[g++]<<16|d[g++]<<24;d=y.g[0],g=y.g[1],_=y.g[2];let v=y.g[3],m;m=d+(v^g&(_^v))+E[0]+3614090360&4294967295,d=g+(m<<7&4294967295|m>>>25),m=v+(_^d&(g^_))+E[1]+3905402710&4294967295,v=d+(m<<12&4294967295|m>>>20),m=_+(g^v&(d^g))+E[2]+606105819&4294967295,_=v+(m<<17&4294967295|m>>>15),m=g+(d^_&(v^d))+E[3]+3250441966&4294967295,g=_+(m<<22&4294967295|m>>>10),m=d+(v^g&(_^v))+E[4]+4118548399&4294967295,d=g+(m<<7&4294967295|m>>>25),m=v+(_^d&(g^_))+E[5]+1200080426&4294967295,v=d+(m<<12&4294967295|m>>>20),m=_+(g^v&(d^g))+E[6]+2821735955&4294967295,_=v+(m<<17&4294967295|m>>>15),m=g+(d^_&(v^d))+E[7]+4249261313&4294967295,g=_+(m<<22&4294967295|m>>>10),m=d+(v^g&(_^v))+E[8]+1770035416&4294967295,d=g+(m<<7&4294967295|m>>>25),m=v+(_^d&(g^_))+E[9]+2336552879&4294967295,v=d+(m<<12&4294967295|m>>>20),m=_+(g^v&(d^g))+E[10]+4294925233&4294967295,_=v+(m<<17&4294967295|m>>>15),m=g+(d^_&(v^d))+E[11]+2304563134&4294967295,g=_+(m<<22&4294967295|m>>>10),m=d+(v^g&(_^v))+E[12]+1804603682&4294967295,d=g+(m<<7&4294967295|m>>>25),m=v+(_^d&(g^_))+E[13]+4254626195&4294967295,v=d+(m<<12&4294967295|m>>>20),m=_+(g^v&(d^g))+E[14]+2792965006&4294967295,_=v+(m<<17&4294967295|m>>>15),m=g+(d^_&(v^d))+E[15]+1236535329&4294967295,g=_+(m<<22&4294967295|m>>>10),m=d+(_^v&(g^_))+E[1]+4129170786&4294967295,d=g+(m<<5&4294967295|m>>>27),m=v+(g^_&(d^g))+E[6]+3225465664&4294967295,v=d+(m<<9&4294967295|m>>>23),m=_+(d^g&(v^d))+E[11]+643717713&4294967295,_=v+(m<<14&4294967295|m>>>18),m=g+(v^d&(_^v))+E[0]+3921069994&4294967295,g=_+(m<<20&4294967295|m>>>12),m=d+(_^v&(g^_))+E[5]+3593408605&4294967295,d=g+(m<<5&4294967295|m>>>27),m=v+(g^_&(d^g))+E[10]+38016083&4294967295,v=d+(m<<9&4294967295|m>>>23),m=_+(d^g&(v^d))+E[15]+3634488961&4294967295,_=v+(m<<14&4294967295|m>>>18),m=g+(v^d&(_^v))+E[4]+3889429448&4294967295,g=_+(m<<20&4294967295|m>>>12),m=d+(_^v&(g^_))+E[9]+568446438&4294967295,d=g+(m<<5&4294967295|m>>>27),m=v+(g^_&(d^g))+E[14]+3275163606&4294967295,v=d+(m<<9&4294967295|m>>>23),m=_+(d^g&(v^d))+E[3]+4107603335&4294967295,_=v+(m<<14&4294967295|m>>>18),m=g+(v^d&(_^v))+E[8]+1163531501&4294967295,g=_+(m<<20&4294967295|m>>>12),m=d+(_^v&(g^_))+E[13]+2850285829&4294967295,d=g+(m<<5&4294967295|m>>>27),m=v+(g^_&(d^g))+E[2]+4243563512&4294967295,v=d+(m<<9&4294967295|m>>>23),m=_+(d^g&(v^d))+E[7]+1735328473&4294967295,_=v+(m<<14&4294967295|m>>>18),m=g+(v^d&(_^v))+E[12]+2368359562&4294967295,g=_+(m<<20&4294967295|m>>>12),m=d+(g^_^v)+E[5]+4294588738&4294967295,d=g+(m<<4&4294967295|m>>>28),m=v+(d^g^_)+E[8]+2272392833&4294967295,v=d+(m<<11&4294967295|m>>>21),m=_+(v^d^g)+E[11]+1839030562&4294967295,_=v+(m<<16&4294967295|m>>>16),m=g+(_^v^d)+E[14]+4259657740&4294967295,g=_+(m<<23&4294967295|m>>>9),m=d+(g^_^v)+E[1]+2763975236&4294967295,d=g+(m<<4&4294967295|m>>>28),m=v+(d^g^_)+E[4]+1272893353&4294967295,v=d+(m<<11&4294967295|m>>>21),m=_+(v^d^g)+E[7]+4139469664&4294967295,_=v+(m<<16&4294967295|m>>>16),m=g+(_^v^d)+E[10]+3200236656&4294967295,g=_+(m<<23&4294967295|m>>>9),m=d+(g^_^v)+E[13]+681279174&4294967295,d=g+(m<<4&4294967295|m>>>28),m=v+(d^g^_)+E[0]+3936430074&4294967295,v=d+(m<<11&4294967295|m>>>21),m=_+(v^d^g)+E[3]+3572445317&4294967295,_=v+(m<<16&4294967295|m>>>16),m=g+(_^v^d)+E[6]+76029189&4294967295,g=_+(m<<23&4294967295|m>>>9),m=d+(g^_^v)+E[9]+3654602809&4294967295,d=g+(m<<4&4294967295|m>>>28),m=v+(d^g^_)+E[12]+3873151461&4294967295,v=d+(m<<11&4294967295|m>>>21),m=_+(v^d^g)+E[15]+530742520&4294967295,_=v+(m<<16&4294967295|m>>>16),m=g+(_^v^d)+E[2]+3299628645&4294967295,g=_+(m<<23&4294967295|m>>>9),m=d+(_^(g|~v))+E[0]+4096336452&4294967295,d=g+(m<<6&4294967295|m>>>26),m=v+(g^(d|~_))+E[7]+1126891415&4294967295,v=d+(m<<10&4294967295|m>>>22),m=_+(d^(v|~g))+E[14]+2878612391&4294967295,_=v+(m<<15&4294967295|m>>>17),m=g+(v^(_|~d))+E[5]+4237533241&4294967295,g=_+(m<<21&4294967295|m>>>11),m=d+(_^(g|~v))+E[12]+1700485571&4294967295,d=g+(m<<6&4294967295|m>>>26),m=v+(g^(d|~_))+E[3]+2399980690&4294967295,v=d+(m<<10&4294967295|m>>>22),m=_+(d^(v|~g))+E[10]+4293915773&4294967295,_=v+(m<<15&4294967295|m>>>17),m=g+(v^(_|~d))+E[1]+2240044497&4294967295,g=_+(m<<21&4294967295|m>>>11),m=d+(_^(g|~v))+E[8]+1873313359&4294967295,d=g+(m<<6&4294967295|m>>>26),m=v+(g^(d|~_))+E[15]+4264355552&4294967295,v=d+(m<<10&4294967295|m>>>22),m=_+(d^(v|~g))+E[6]+2734768916&4294967295,_=v+(m<<15&4294967295|m>>>17),m=g+(v^(_|~d))+E[13]+1309151649&4294967295,g=_+(m<<21&4294967295|m>>>11),m=d+(_^(g|~v))+E[4]+4149444226&4294967295,d=g+(m<<6&4294967295|m>>>26),m=v+(g^(d|~_))+E[11]+3174756917&4294967295,v=d+(m<<10&4294967295|m>>>22),m=_+(d^(v|~g))+E[2]+718787259&4294967295,_=v+(m<<15&4294967295|m>>>17),m=g+(v^(_|~d))+E[9]+3951481745&4294967295,y.g[0]=y.g[0]+d&4294967295,y.g[1]=y.g[1]+(_+(m<<21&4294967295|m>>>11))&4294967295,y.g[2]=y.g[2]+_&4294967295,y.g[3]=y.g[3]+v&4294967295}s.prototype.v=function(y,d){d===void 0&&(d=y.length);const g=d-this.blockSize,E=this.C;let _=this.h,v=0;for(;v<d;){if(_==0)for(;v<=g;)i(this,y,v),v+=this.blockSize;if(typeof y=="string"){for(;v<d;)if(E[_++]=y.charCodeAt(v++),_==this.blockSize){i(this,E),_=0;break}}else for(;v<d;)if(E[_++]=y[v++],_==this.blockSize){i(this,E),_=0;break}}this.h=_,this.o+=d},s.prototype.A=function(){var y=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);y[0]=128;for(var d=1;d<y.length-8;++d)y[d]=0;d=this.o*8;for(var g=y.length-8;g<y.length;++g)y[g]=d&255,d/=256;for(this.v(y),y=Array(16),d=0,g=0;g<4;++g)for(let E=0;E<32;E+=8)y[d++]=this.g[g]>>>E&255;return y};function o(y,d){var g=h;return Object.prototype.hasOwnProperty.call(g,y)?g[y]:g[y]=d(y)}function l(y,d){this.h=d;const g=[];let E=!0;for(let _=y.length-1;_>=0;_--){const v=y[_]|0;E&&v==d||(g[_]=v,E=!1)}this.g=g}var h={};function f(y){return-128<=y&&y<128?o(y,function(d){return new l([d|0],d<0?-1:0)}):new l([y|0],y<0?-1:0)}function p(y){if(isNaN(y)||!isFinite(y))return w;if(y<0)return N(p(-y));const d=[];let g=1;for(let E=0;y>=g;E++)d[E]=y/g|0,g*=4294967296;return new l(d,0)}function A(y,d){if(y.length==0)throw Error("number format error: empty string");if(d=d||10,d<2||36<d)throw Error("radix out of range: "+d);if(y.charAt(0)=="-")return N(A(y.substring(1),d));if(y.indexOf("-")>=0)throw Error('number format error: interior "-" character');const g=p(Math.pow(d,8));let E=w;for(let v=0;v<y.length;v+=8){var _=Math.min(8,y.length-v);const m=parseInt(y.substring(v,v+_),d);_<8?(_=p(Math.pow(d,_)),E=E.j(_).add(p(m))):(E=E.j(g),E=E.add(p(m)))}return E}var w=f(0),V=f(1),b=f(16777216);n=l.prototype,n.m=function(){if(L(this))return-N(this).m();let y=0,d=1;for(let g=0;g<this.g.length;g++){const E=this.i(g);y+=(E>=0?E:4294967296+E)*d,d*=4294967296}return y},n.toString=function(y){if(y=y||10,y<2||36<y)throw Error("radix out of range: "+y);if(O(this))return"0";if(L(this))return"-"+N(this).toString(y);const d=p(Math.pow(y,6));var g=this;let E="";for(;;){const _=mt(g,d).g;g=X(g,_.j(d));let v=((g.g.length>0?g.g[0]:g.h)>>>0).toString(y);if(g=_,O(g))return v+E;for(;v.length<6;)v="0"+v;E=v+E}},n.i=function(y){return y<0?0:y<this.g.length?this.g[y]:this.h};function O(y){if(y.h!=0)return!1;for(let d=0;d<y.g.length;d++)if(y.g[d]!=0)return!1;return!0}function L(y){return y.h==-1}n.l=function(y){return y=X(this,y),L(y)?-1:O(y)?0:1};function N(y){const d=y.g.length,g=[];for(let E=0;E<d;E++)g[E]=~y.g[E];return new l(g,~y.h).add(V)}n.abs=function(){return L(this)?N(this):this},n.add=function(y){const d=Math.max(this.g.length,y.g.length),g=[];let E=0;for(let _=0;_<=d;_++){let v=E+(this.i(_)&65535)+(y.i(_)&65535),m=(v>>>16)+(this.i(_)>>>16)+(y.i(_)>>>16);E=m>>>16,v&=65535,m&=65535,g[_]=m<<16|v}return new l(g,g[g.length-1]&-2147483648?-1:0)};function X(y,d){return y.add(N(d))}n.j=function(y){if(O(this)||O(y))return w;if(L(this))return L(y)?N(this).j(N(y)):N(N(this).j(y));if(L(y))return N(this.j(N(y)));if(this.l(b)<0&&y.l(b)<0)return p(this.m()*y.m());const d=this.g.length+y.g.length,g=[];for(var E=0;E<2*d;E++)g[E]=0;for(E=0;E<this.g.length;E++)for(let _=0;_<y.g.length;_++){const v=this.i(E)>>>16,m=this.i(E)&65535,gt=y.i(_)>>>16,Kt=y.i(_)&65535;g[2*E+2*_]+=m*Kt,K(g,2*E+2*_),g[2*E+2*_+1]+=v*Kt,K(g,2*E+2*_+1),g[2*E+2*_+1]+=m*gt,K(g,2*E+2*_+1),g[2*E+2*_+2]+=v*gt,K(g,2*E+2*_+2)}for(y=0;y<d;y++)g[y]=g[2*y+1]<<16|g[2*y];for(y=d;y<2*d;y++)g[y]=0;return new l(g,0)};function K(y,d){for(;(y[d]&65535)!=y[d];)y[d+1]+=y[d]>>>16,y[d]&=65535,d++}function Z(y,d){this.g=y,this.h=d}function mt(y,d){if(O(d))throw Error("division by zero");if(O(y))return new Z(w,w);if(L(y))return d=mt(N(y),d),new Z(N(d.g),N(d.h));if(L(d))return d=mt(y,N(d)),new Z(N(d.g),d.h);if(y.g.length>30){if(L(y)||L(d))throw Error("slowDivide_ only works with positive integers.");for(var g=V,E=d;E.l(y)<=0;)g=vt(g),E=vt(E);var _=lt(g,1),v=lt(E,1);for(E=lt(E,2),g=lt(g,2);!O(E);){var m=v.add(E);m.l(y)<=0&&(_=_.add(g),v=m),E=lt(E,1),g=lt(g,1)}return d=X(y,_.j(d)),new Z(_,d)}for(_=w;y.l(d)>=0;){for(g=Math.max(1,Math.floor(y.m()/d.m())),E=Math.ceil(Math.log(g)/Math.LN2),E=E<=48?1:Math.pow(2,E-48),v=p(g),m=v.j(d);L(m)||m.l(y)>0;)g-=E,v=p(g),m=v.j(d);O(v)&&(v=V),_=_.add(v),y=X(y,m)}return new Z(_,y)}n.B=function(y){return mt(this,y).h},n.and=function(y){const d=Math.max(this.g.length,y.g.length),g=[];for(let E=0;E<d;E++)g[E]=this.i(E)&y.i(E);return new l(g,this.h&y.h)},n.or=function(y){const d=Math.max(this.g.length,y.g.length),g=[];for(let E=0;E<d;E++)g[E]=this.i(E)|y.i(E);return new l(g,this.h|y.h)},n.xor=function(y){const d=Math.max(this.g.length,y.g.length),g=[];for(let E=0;E<d;E++)g[E]=this.i(E)^y.i(E);return new l(g,this.h^y.h)};function vt(y){const d=y.g.length+1,g=[];for(let E=0;E<d;E++)g[E]=y.i(E)<<1|y.i(E-1)>>>31;return new l(g,y.h)}function lt(y,d){const g=d>>5;d%=32;const E=y.g.length-g,_=[];for(let v=0;v<E;v++)_[v]=d>0?y.i(v+g)>>>d|y.i(v+g+1)<<32-d:y.i(v+g);return new l(_,y.h)}s.prototype.digest=s.prototype.A,s.prototype.reset=s.prototype.u,s.prototype.update=s.prototype.v,l.prototype.add=l.prototype.add,l.prototype.multiply=l.prototype.j,l.prototype.modulo=l.prototype.B,l.prototype.compare=l.prototype.l,l.prototype.toNumber=l.prototype.m,l.prototype.toString=l.prototype.toString,l.prototype.getBits=l.prototype.i,l.fromNumber=p,l.fromString=A,Wr=l}).apply(typeof Ni<"u"?Ni:typeof self<"u"?self:typeof window<"u"?window:{});var An=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var bo,Be,Do,Vn,Or,No,Oo,Mo;(function(){var n,t=Object.defineProperty;function e(r){r=[typeof globalThis=="object"&&globalThis,r,typeof window=="object"&&window,typeof self=="object"&&self,typeof An=="object"&&An];for(var a=0;a<r.length;++a){var u=r[a];if(u&&u.Math==Math)return u}throw Error("Cannot find global object")}var s=e(this);function i(r,a){if(a)t:{var u=s;r=r.split(".");for(var c=0;c<r.length-1;c++){var T=r[c];if(!(T in u))break t;u=u[T]}r=r[r.length-1],c=u[r],a=a(c),a!=c&&a!=null&&t(u,r,{configurable:!0,writable:!0,value:a})}}i("Symbol.dispose",function(r){return r||Symbol("Symbol.dispose")}),i("Array.prototype.values",function(r){return r||function(){return this[Symbol.iterator]()}}),i("Object.entries",function(r){return r||function(a){var u=[],c;for(c in a)Object.prototype.hasOwnProperty.call(a,c)&&u.push([c,a[c]]);return u}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var o=o||{},l=this||self;function h(r){var a=typeof r;return a=="object"&&r!=null||a=="function"}function f(r,a,u){return r.call.apply(r.bind,arguments)}function p(r,a,u){return p=f,p.apply(null,arguments)}function A(r,a){var u=Array.prototype.slice.call(arguments,1);return function(){var c=u.slice();return c.push.apply(c,arguments),r.apply(this,c)}}function w(r,a){function u(){}u.prototype=a.prototype,r.Z=a.prototype,r.prototype=new u,r.prototype.constructor=r,r.Ob=function(c,T,I){for(var P=Array(arguments.length-2),k=2;k<arguments.length;k++)P[k-2]=arguments[k];return a.prototype[T].apply(c,P)}}var V=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?r=>r&&AsyncContext.Snapshot.wrap(r):r=>r;function b(r){const a=r.length;if(a>0){const u=Array(a);for(let c=0;c<a;c++)u[c]=r[c];return u}return[]}function O(r,a){for(let c=1;c<arguments.length;c++){const T=arguments[c];var u=typeof T;if(u=u!="object"?u:T?Array.isArray(T)?"array":u:"null",u=="array"||u=="object"&&typeof T.length=="number"){u=r.length||0;const I=T.length||0;r.length=u+I;for(let P=0;P<I;P++)r[u+P]=T[P]}else r.push(T)}}class L{constructor(a,u){this.i=a,this.j=u,this.h=0,this.g=null}get(){let a;return this.h>0?(this.h--,a=this.g,this.g=a.next,a.next=null):a=this.i(),a}}function N(r){l.setTimeout(()=>{throw r},0)}function X(){var r=y;let a=null;return r.g&&(a=r.g,r.g=r.g.next,r.g||(r.h=null),a.next=null),a}class K{constructor(){this.h=this.g=null}add(a,u){const c=Z.get();c.set(a,u),this.h?this.h.next=c:this.g=c,this.h=c}}var Z=new L(()=>new mt,r=>r.reset());class mt{constructor(){this.next=this.g=this.h=null}set(a,u){this.h=a,this.g=u,this.next=null}reset(){this.next=this.g=this.h=null}}let vt,lt=!1,y=new K,d=()=>{const r=Promise.resolve(void 0);vt=()=>{r.then(g)}};function g(){for(var r;r=X();){try{r.h.call(r.g)}catch(u){N(u)}var a=Z;a.j(r),a.h<100&&(a.h++,r.next=a.g,a.g=r)}lt=!1}function E(){this.u=this.u,this.C=this.C}E.prototype.u=!1,E.prototype.dispose=function(){this.u||(this.u=!0,this.N())},E.prototype[Symbol.dispose]=function(){this.dispose()},E.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function _(r,a){this.type=r,this.g=this.target=a,this.defaultPrevented=!1}_.prototype.h=function(){this.defaultPrevented=!0};var v=(function(){if(!l.addEventListener||!Object.defineProperty)return!1;var r=!1,a=Object.defineProperty({},"passive",{get:function(){r=!0}});try{const u=()=>{};l.addEventListener("test",u,a),l.removeEventListener("test",u,a)}catch{}return r})();function m(r){return/^[\s\xa0]*$/.test(r)}function gt(r,a){_.call(this,r?r.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,r&&this.init(r,a)}w(gt,_),gt.prototype.init=function(r,a){const u=this.type=r.type,c=r.changedTouches&&r.changedTouches.length?r.changedTouches[0]:null;this.target=r.target||r.srcElement,this.g=a,a=r.relatedTarget,a||(u=="mouseover"?a=r.fromElement:u=="mouseout"&&(a=r.toElement)),this.relatedTarget=a,c?(this.clientX=c.clientX!==void 0?c.clientX:c.pageX,this.clientY=c.clientY!==void 0?c.clientY:c.pageY,this.screenX=c.screenX||0,this.screenY=c.screenY||0):(this.clientX=r.clientX!==void 0?r.clientX:r.pageX,this.clientY=r.clientY!==void 0?r.clientY:r.pageY,this.screenX=r.screenX||0,this.screenY=r.screenY||0),this.button=r.button,this.key=r.key||"",this.ctrlKey=r.ctrlKey,this.altKey=r.altKey,this.shiftKey=r.shiftKey,this.metaKey=r.metaKey,this.pointerId=r.pointerId||0,this.pointerType=r.pointerType,this.state=r.state,this.i=r,r.defaultPrevented&&gt.Z.h.call(this)},gt.prototype.h=function(){gt.Z.h.call(this);const r=this.i;r.preventDefault?r.preventDefault():r.returnValue=!1};var Kt="closure_listenable_"+(Math.random()*1e6|0),ka=0;function xa(r,a,u,c,T){this.listener=r,this.proxy=null,this.src=a,this.type=u,this.capture=!!c,this.ha=T,this.key=++ka,this.da=this.fa=!1}function an(r){r.da=!0,r.listener=null,r.proxy=null,r.src=null,r.ha=null}function ln(r,a,u){for(const c in r)a.call(u,r[c],c,r)}function La(r,a){for(const u in r)a.call(void 0,r[u],u,r)}function vs(r){const a={};for(const u in r)a[u]=r[u];return a}const As="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Is(r,a){let u,c;for(let T=1;T<arguments.length;T++){c=arguments[T];for(u in c)r[u]=c[u];for(let I=0;I<As.length;I++)u=As[I],Object.prototype.hasOwnProperty.call(c,u)&&(r[u]=c[u])}}function un(r){this.src=r,this.g={},this.h=0}un.prototype.add=function(r,a,u,c,T){const I=r.toString();r=this.g[I],r||(r=this.g[I]=[],this.h++);const P=Zn(r,a,c,T);return P>-1?(a=r[P],u||(a.fa=!1)):(a=new xa(a,this.src,I,!!c,T),a.fa=u,r.push(a)),a};function Yn(r,a){const u=a.type;if(u in r.g){var c=r.g[u],T=Array.prototype.indexOf.call(c,a,void 0),I;(I=T>=0)&&Array.prototype.splice.call(c,T,1),I&&(an(a),r.g[u].length==0&&(delete r.g[u],r.h--))}}function Zn(r,a,u,c){for(let T=0;T<r.length;++T){const I=r[T];if(!I.da&&I.listener==a&&I.capture==!!u&&I.ha==c)return T}return-1}var tr="closure_lm_"+(Math.random()*1e6|0),er={};function ws(r,a,u,c,T){if(Array.isArray(a)){for(let I=0;I<a.length;I++)ws(r,a[I],u,c,T);return null}return u=Ps(u),r&&r[Kt]?r.J(a,u,h(c)?!!c.capture:!1,T):Fa(r,a,u,!1,c,T)}function Fa(r,a,u,c,T,I){if(!a)throw Error("Invalid event type");const P=h(T)?!!T.capture:!!T;let k=rr(r);if(k||(r[tr]=k=new un(r)),u=k.add(a,u,c,P,I),u.proxy)return u;if(c=Ua(),u.proxy=c,c.src=r,c.listener=u,r.addEventListener)v||(T=P),T===void 0&&(T=!1),r.addEventListener(a.toString(),c,T);else if(r.attachEvent)r.attachEvent(Ss(a.toString()),c);else if(r.addListener&&r.removeListener)r.addListener(c);else throw Error("addEventListener and attachEvent are unavailable.");return u}function Ua(){function r(u){return a.call(r.src,r.listener,u)}const a=Ba;return r}function Rs(r,a,u,c,T){if(Array.isArray(a))for(var I=0;I<a.length;I++)Rs(r,a[I],u,c,T);else c=h(c)?!!c.capture:!!c,u=Ps(u),r&&r[Kt]?(r=r.i,I=String(a).toString(),I in r.g&&(a=r.g[I],u=Zn(a,u,c,T),u>-1&&(an(a[u]),Array.prototype.splice.call(a,u,1),a.length==0&&(delete r.g[I],r.h--)))):r&&(r=rr(r))&&(a=r.g[a.toString()],r=-1,a&&(r=Zn(a,u,c,T)),(u=r>-1?a[r]:null)&&nr(u))}function nr(r){if(typeof r!="number"&&r&&!r.da){var a=r.src;if(a&&a[Kt])Yn(a.i,r);else{var u=r.type,c=r.proxy;a.removeEventListener?a.removeEventListener(u,c,r.capture):a.detachEvent?a.detachEvent(Ss(u),c):a.addListener&&a.removeListener&&a.removeListener(c),(u=rr(a))?(Yn(u,r),u.h==0&&(u.src=null,a[tr]=null)):an(r)}}}function Ss(r){return r in er?er[r]:er[r]="on"+r}function Ba(r,a){if(r.da)r=!0;else{a=new gt(a,this);const u=r.listener,c=r.ha||r.src;r.fa&&nr(r),r=u.call(c,a)}return r}function rr(r){return r=r[tr],r instanceof un?r:null}var sr="__closure_events_fn_"+(Math.random()*1e9>>>0);function Ps(r){return typeof r=="function"?r:(r[sr]||(r[sr]=function(a){return r.handleEvent(a)}),r[sr])}function ut(){E.call(this),this.i=new un(this),this.M=this,this.G=null}w(ut,E),ut.prototype[Kt]=!0,ut.prototype.removeEventListener=function(r,a,u,c){Rs(this,r,a,u,c)};function dt(r,a){var u,c=r.G;if(c)for(u=[];c;c=c.G)u.push(c);if(r=r.M,c=a.type||a,typeof a=="string")a=new _(a,r);else if(a instanceof _)a.target=a.target||r;else{var T=a;a=new _(c,r),Is(a,T)}T=!0;let I,P;if(u)for(P=u.length-1;P>=0;P--)I=a.g=u[P],T=cn(I,c,!0,a)&&T;if(I=a.g=r,T=cn(I,c,!0,a)&&T,T=cn(I,c,!1,a)&&T,u)for(P=0;P<u.length;P++)I=a.g=u[P],T=cn(I,c,!1,a)&&T}ut.prototype.N=function(){if(ut.Z.N.call(this),this.i){var r=this.i;for(const a in r.g){const u=r.g[a];for(let c=0;c<u.length;c++)an(u[c]);delete r.g[a],r.h--}}this.G=null},ut.prototype.J=function(r,a,u,c){return this.i.add(String(r),a,!1,u,c)},ut.prototype.K=function(r,a,u,c){return this.i.add(String(r),a,!0,u,c)};function cn(r,a,u,c){if(a=r.i.g[String(a)],!a)return!0;a=a.concat();let T=!0;for(let I=0;I<a.length;++I){const P=a[I];if(P&&!P.da&&P.capture==u){const k=P.listener,tt=P.ha||P.src;P.fa&&Yn(r.i,P),T=k.call(tt,c)!==!1&&T}}return T&&!c.defaultPrevented}function ja(r,a){if(typeof r!="function")if(r&&typeof r.handleEvent=="function")r=p(r.handleEvent,r);else throw Error("Invalid listener argument");return Number(a)>2147483647?-1:l.setTimeout(r,a||0)}function Vs(r){r.g=ja(()=>{r.g=null,r.i&&(r.i=!1,Vs(r))},r.l);const a=r.h;r.h=null,r.m.apply(null,a)}class $a extends E{constructor(a,u){super(),this.m=a,this.l=u,this.h=null,this.i=!1,this.g=null}j(a){this.h=arguments,this.g?this.i=!0:Vs(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ie(r){E.call(this),this.h=r,this.g={}}w(Ie,E);var Cs=[];function bs(r){ln(r.g,function(a,u){this.g.hasOwnProperty(u)&&nr(a)},r),r.g={}}Ie.prototype.N=function(){Ie.Z.N.call(this),bs(this)},Ie.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var ir=l.JSON.stringify,qa=l.JSON.parse,Ga=class{stringify(r){return l.JSON.stringify(r,void 0)}parse(r){return l.JSON.parse(r,void 0)}};function Ds(){}function Ns(){}var we={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function or(){_.call(this,"d")}w(or,_);function ar(){_.call(this,"c")}w(ar,_);var Wt={},Os=null;function hn(){return Os=Os||new ut}Wt.Ia="serverreachability";function Ms(r){_.call(this,Wt.Ia,r)}w(Ms,_);function Re(r){const a=hn();dt(a,new Ms(a))}Wt.STAT_EVENT="statevent";function ks(r,a){_.call(this,Wt.STAT_EVENT,r),this.stat=a}w(ks,_);function pt(r){const a=hn();dt(a,new ks(a,r))}Wt.Ja="timingevent";function xs(r,a){_.call(this,Wt.Ja,r),this.size=a}w(xs,_);function Se(r,a){if(typeof r!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){r()},a)}function Pe(){this.g=!0}Pe.prototype.ua=function(){this.g=!1};function Ha(r,a,u,c,T,I){r.info(function(){if(r.g)if(I){var P="",k=I.split("&");for(let j=0;j<k.length;j++){var tt=k[j].split("=");if(tt.length>1){const et=tt[0];tt=tt[1];const Pt=et.split("_");P=Pt.length>=2&&Pt[1]=="type"?P+(et+"="+tt+"&"):P+(et+"=redacted&")}}}else P=null;else P=I;return"XMLHTTP REQ ("+c+") [attempt "+T+"]: "+a+`
`+u+`
`+P})}function za(r,a,u,c,T,I,P){r.info(function(){return"XMLHTTP RESP ("+c+") [ attempt "+T+"]: "+a+`
`+u+`
`+I+" "+P})}function le(r,a,u,c){r.info(function(){return"XMLHTTP TEXT ("+a+"): "+Wa(r,u)+(c?" "+c:"")})}function Ka(r,a){r.info(function(){return"TIMEOUT: "+a})}Pe.prototype.info=function(){};function Wa(r,a){if(!r.g)return a;if(!a)return null;try{const I=JSON.parse(a);if(I){for(r=0;r<I.length;r++)if(Array.isArray(I[r])){var u=I[r];if(!(u.length<2)){var c=u[1];if(Array.isArray(c)&&!(c.length<1)){var T=c[0];if(T!="noop"&&T!="stop"&&T!="close")for(let P=1;P<c.length;P++)c[P]=""}}}}return ir(I)}catch{return a}}var fn={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Ls={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Fs;function lr(){}w(lr,Ds),lr.prototype.g=function(){return new XMLHttpRequest},Fs=new lr;function Ve(r){return encodeURIComponent(String(r))}function Qa(r){var a=1;r=r.split(":");const u=[];for(;a>0&&r.length;)u.push(r.shift()),a--;return r.length&&u.push(r.join(":")),u}function kt(r,a,u,c){this.j=r,this.i=a,this.l=u,this.S=c||1,this.V=new Ie(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Us}function Us(){this.i=null,this.g="",this.h=!1}var Bs={},ur={};function cr(r,a,u){r.M=1,r.A=pn(St(a)),r.u=u,r.R=!0,js(r,null)}function js(r,a){r.F=Date.now(),dn(r),r.B=St(r.A);var u=r.B,c=r.S;Array.isArray(c)||(c=[String(c)]),ti(u.i,"t",c),r.C=0,u=r.j.L,r.h=new Us,r.g=yi(r.j,u?a:null,!r.u),r.P>0&&(r.O=new $a(p(r.Y,r,r.g),r.P)),a=r.V,u=r.g,c=r.ba;var T="readystatechange";Array.isArray(T)||(T&&(Cs[0]=T.toString()),T=Cs);for(let I=0;I<T.length;I++){const P=ws(u,T[I],c||a.handleEvent,!1,a.h||a);if(!P)break;a.g[P.key]=P}a=r.J?vs(r.J):{},r.u?(r.v||(r.v="POST"),a["Content-Type"]="application/x-www-form-urlencoded",r.g.ea(r.B,r.v,r.u,a)):(r.v="GET",r.g.ea(r.B,r.v,null,a)),Re(),Ha(r.i,r.v,r.B,r.l,r.S,r.u)}kt.prototype.ba=function(r){r=r.target;const a=this.O;a&&Ft(r)==3?a.j():this.Y(r)},kt.prototype.Y=function(r){try{if(r==this.g)t:{const k=Ft(this.g),tt=this.g.ya(),j=this.g.ca();if(!(k<3)&&(k!=3||this.g&&(this.h.h||this.g.la()||ai(this.g)))){this.K||k!=4||tt==7||(tt==8||j<=0?Re(3):Re(2)),hr(this);var a=this.g.ca();this.X=a;var u=Xa(this);if(this.o=a==200,za(this.i,this.v,this.B,this.l,this.S,k,a),this.o){if(this.U&&!this.L){e:{if(this.g){var c,T=this.g;if((c=T.g?T.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!m(c)){var I=c;break e}}I=null}if(r=I)le(this.i,this.l,r,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,fr(this,r);else{this.o=!1,this.m=3,pt(12),Qt(this),Ce(this);break t}}if(this.R){r=!0;let et;for(;!this.K&&this.C<u.length;)if(et=Ja(this,u),et==ur){k==4&&(this.m=4,pt(14),r=!1),le(this.i,this.l,null,"[Incomplete Response]");break}else if(et==Bs){this.m=4,pt(15),le(this.i,this.l,u,"[Invalid Chunk]"),r=!1;break}else le(this.i,this.l,et,null),fr(this,et);if($s(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),k!=4||u.length!=0||this.h.h||(this.m=1,pt(16),r=!1),this.o=this.o&&r,!r)le(this.i,this.l,u,"[Invalid Chunked Response]"),Qt(this),Ce(this);else if(u.length>0&&!this.W){this.W=!0;var P=this.j;P.g==this&&P.aa&&!P.P&&(P.j.info("Great, no buffering proxy detected. Bytes received: "+u.length),Tr(P),P.P=!0,pt(11))}}else le(this.i,this.l,u,null),fr(this,u);k==4&&Qt(this),this.o&&!this.K&&(k==4?pi(this.j,this):(this.o=!1,dn(this)))}else hl(this.g),a==400&&u.indexOf("Unknown SID")>0?(this.m=3,pt(12)):(this.m=0,pt(13)),Qt(this),Ce(this)}}}catch{}finally{}};function Xa(r){if(!$s(r))return r.g.la();const a=ai(r.g);if(a==="")return"";let u="";const c=a.length,T=Ft(r.g)==4;if(!r.h.i){if(typeof TextDecoder>"u")return Qt(r),Ce(r),"";r.h.i=new l.TextDecoder}for(let I=0;I<c;I++)r.h.h=!0,u+=r.h.i.decode(a[I],{stream:!(T&&I==c-1)});return a.length=0,r.h.g+=u,r.C=0,r.h.g}function $s(r){return r.g?r.v=="GET"&&r.M!=2&&r.j.Aa:!1}function Ja(r,a){var u=r.C,c=a.indexOf(`
`,u);return c==-1?ur:(u=Number(a.substring(u,c)),isNaN(u)?Bs:(c+=1,c+u>a.length?ur:(a=a.slice(c,c+u),r.C=c+u,a)))}kt.prototype.cancel=function(){this.K=!0,Qt(this)};function dn(r){r.T=Date.now()+r.H,qs(r,r.H)}function qs(r,a){if(r.D!=null)throw Error("WatchDog timer not null");r.D=Se(p(r.aa,r),a)}function hr(r){r.D&&(l.clearTimeout(r.D),r.D=null)}kt.prototype.aa=function(){this.D=null;const r=Date.now();r-this.T>=0?(Ka(this.i,this.B),this.M!=2&&(Re(),pt(17)),Qt(this),this.m=2,Ce(this)):qs(this,this.T-r)};function Ce(r){r.j.I==0||r.K||pi(r.j,r)}function Qt(r){hr(r);var a=r.O;a&&typeof a.dispose=="function"&&a.dispose(),r.O=null,bs(r.V),r.g&&(a=r.g,r.g=null,a.abort(),a.dispose())}function fr(r,a){try{var u=r.j;if(u.I!=0&&(u.g==r||dr(u.h,r))){if(!r.L&&dr(u.h,r)&&u.I==3){try{var c=u.Ba.g.parse(a)}catch{c=null}if(Array.isArray(c)&&c.length==3){var T=c;if(T[0]==0){t:if(!u.v){if(u.g)if(u.g.F+3e3<r.F)En(u),_n(u);else break t;Er(u),pt(18)}}else u.xa=T[1],0<u.xa-u.K&&T[2]<37500&&u.F&&u.A==0&&!u.C&&(u.C=Se(p(u.Va,u),6e3));zs(u.h)<=1&&u.ta&&(u.ta=void 0)}else Jt(u,11)}else if((r.L||u.g==r)&&En(u),!m(a))for(T=u.Ba.g.parse(a),a=0;a<T.length;a++){let j=T[a];const et=j[0];if(!(et<=u.K))if(u.K=et,j=j[1],u.I==2)if(j[0]=="c"){u.M=j[1],u.ba=j[2];const Pt=j[3];Pt!=null&&(u.ka=Pt,u.j.info("VER="+u.ka));const Yt=j[4];Yt!=null&&(u.za=Yt,u.j.info("SVER="+u.za));const Ut=j[5];Ut!=null&&typeof Ut=="number"&&Ut>0&&(c=1.5*Ut,u.O=c,u.j.info("backChannelRequestTimeoutMs_="+c)),c=u;const Bt=r.g;if(Bt){const vn=Bt.g?Bt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(vn){var I=c.h;I.g||vn.indexOf("spdy")==-1&&vn.indexOf("quic")==-1&&vn.indexOf("h2")==-1||(I.j=I.l,I.g=new Set,I.h&&(pr(I,I.h),I.h=null))}if(c.G){const vr=Bt.g?Bt.g.getResponseHeader("X-HTTP-Session-Id"):null;vr&&(c.wa=vr,q(c.J,c.G,vr))}}u.I=3,u.l&&u.l.ra(),u.aa&&(u.T=Date.now()-r.F,u.j.info("Handshake RTT: "+u.T+"ms")),c=u;var P=r;if(c.na=_i(c,c.L?c.ba:null,c.W),P.L){Ks(c.h,P);var k=P,tt=c.O;tt&&(k.H=tt),k.D&&(hr(k),dn(k)),c.g=P}else fi(c);u.i.length>0&&yn(u)}else j[0]!="stop"&&j[0]!="close"||Jt(u,7);else u.I==3&&(j[0]=="stop"||j[0]=="close"?j[0]=="stop"?Jt(u,7):yr(u):j[0]!="noop"&&u.l&&u.l.qa(j),u.A=0)}}Re(4)}catch{}}var Ya=class{constructor(r,a){this.g=r,this.map=a}};function Gs(r){this.l=r||10,l.PerformanceNavigationTiming?(r=l.performance.getEntriesByType("navigation"),r=r.length>0&&(r[0].nextHopProtocol=="hq"||r[0].nextHopProtocol=="h2")):r=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=r?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Hs(r){return r.h?!0:r.g?r.g.size>=r.j:!1}function zs(r){return r.h?1:r.g?r.g.size:0}function dr(r,a){return r.h?r.h==a:r.g?r.g.has(a):!1}function pr(r,a){r.g?r.g.add(a):r.h=a}function Ks(r,a){r.h&&r.h==a?r.h=null:r.g&&r.g.has(a)&&r.g.delete(a)}Gs.prototype.cancel=function(){if(this.i=Ws(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const r of this.g.values())r.cancel();this.g.clear()}};function Ws(r){if(r.h!=null)return r.i.concat(r.h.G);if(r.g!=null&&r.g.size!==0){let a=r.i;for(const u of r.g.values())a=a.concat(u.G);return a}return b(r.i)}var Qs=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Za(r,a){if(r){r=r.split("&");for(let u=0;u<r.length;u++){const c=r[u].indexOf("=");let T,I=null;c>=0?(T=r[u].substring(0,c),I=r[u].substring(c+1)):T=r[u],a(T,I?decodeURIComponent(I.replace(/\+/g," ")):"")}}}function xt(r){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let a;r instanceof xt?(this.l=r.l,be(this,r.j),this.o=r.o,this.g=r.g,De(this,r.u),this.h=r.h,mr(this,ei(r.i)),this.m=r.m):r&&(a=String(r).match(Qs))?(this.l=!1,be(this,a[1]||"",!0),this.o=Ne(a[2]||""),this.g=Ne(a[3]||"",!0),De(this,a[4]),this.h=Ne(a[5]||"",!0),mr(this,a[6]||"",!0),this.m=Ne(a[7]||"")):(this.l=!1,this.i=new Me(null,this.l))}xt.prototype.toString=function(){const r=[];var a=this.j;a&&r.push(Oe(a,Xs,!0),":");var u=this.g;return(u||a=="file")&&(r.push("//"),(a=this.o)&&r.push(Oe(a,Xs,!0),"@"),r.push(Ve(u).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u=this.u,u!=null&&r.push(":",String(u))),(u=this.h)&&(this.g&&u.charAt(0)!="/"&&r.push("/"),r.push(Oe(u,u.charAt(0)=="/"?nl:el,!0))),(u=this.i.toString())&&r.push("?",u),(u=this.m)&&r.push("#",Oe(u,sl)),r.join("")},xt.prototype.resolve=function(r){const a=St(this);let u=!!r.j;u?be(a,r.j):u=!!r.o,u?a.o=r.o:u=!!r.g,u?a.g=r.g:u=r.u!=null;var c=r.h;if(u)De(a,r.u);else if(u=!!r.h){if(c.charAt(0)!="/")if(this.g&&!this.h)c="/"+c;else{var T=a.h.lastIndexOf("/");T!=-1&&(c=a.h.slice(0,T+1)+c)}if(T=c,T==".."||T==".")c="";else if(T.indexOf("./")!=-1||T.indexOf("/.")!=-1){c=T.lastIndexOf("/",0)==0,T=T.split("/");const I=[];for(let P=0;P<T.length;){const k=T[P++];k=="."?c&&P==T.length&&I.push(""):k==".."?((I.length>1||I.length==1&&I[0]!="")&&I.pop(),c&&P==T.length&&I.push("")):(I.push(k),c=!0)}c=I.join("/")}else c=T}return u?a.h=c:u=r.i.toString()!=="",u?mr(a,ei(r.i)):u=!!r.m,u&&(a.m=r.m),a};function St(r){return new xt(r)}function be(r,a,u){r.j=u?Ne(a,!0):a,r.j&&(r.j=r.j.replace(/:$/,""))}function De(r,a){if(a){if(a=Number(a),isNaN(a)||a<0)throw Error("Bad port number "+a);r.u=a}else r.u=null}function mr(r,a,u){a instanceof Me?(r.i=a,il(r.i,r.l)):(u||(a=Oe(a,rl)),r.i=new Me(a,r.l))}function q(r,a,u){r.i.set(a,u)}function pn(r){return q(r,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),r}function Ne(r,a){return r?a?decodeURI(r.replace(/%25/g,"%2525")):decodeURIComponent(r):""}function Oe(r,a,u){return typeof r=="string"?(r=encodeURI(r).replace(a,tl),u&&(r=r.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),r):null}function tl(r){return r=r.charCodeAt(0),"%"+(r>>4&15).toString(16)+(r&15).toString(16)}var Xs=/[#\/\?@]/g,el=/[#\?:]/g,nl=/[#\?]/g,rl=/[#\?@]/g,sl=/#/g;function Me(r,a){this.h=this.g=null,this.i=r||null,this.j=!!a}function Xt(r){r.g||(r.g=new Map,r.h=0,r.i&&Za(r.i,function(a,u){r.add(decodeURIComponent(a.replace(/\+/g," ")),u)}))}n=Me.prototype,n.add=function(r,a){Xt(this),this.i=null,r=ue(this,r);let u=this.g.get(r);return u||this.g.set(r,u=[]),u.push(a),this.h+=1,this};function Js(r,a){Xt(r),a=ue(r,a),r.g.has(a)&&(r.i=null,r.h-=r.g.get(a).length,r.g.delete(a))}function Ys(r,a){return Xt(r),a=ue(r,a),r.g.has(a)}n.forEach=function(r,a){Xt(this),this.g.forEach(function(u,c){u.forEach(function(T){r.call(a,T,c,this)},this)},this)};function Zs(r,a){Xt(r);let u=[];if(typeof a=="string")Ys(r,a)&&(u=u.concat(r.g.get(ue(r,a))));else for(r=Array.from(r.g.values()),a=0;a<r.length;a++)u=u.concat(r[a]);return u}n.set=function(r,a){return Xt(this),this.i=null,r=ue(this,r),Ys(this,r)&&(this.h-=this.g.get(r).length),this.g.set(r,[a]),this.h+=1,this},n.get=function(r,a){return r?(r=Zs(this,r),r.length>0?String(r[0]):a):a};function ti(r,a,u){Js(r,a),u.length>0&&(r.i=null,r.g.set(ue(r,a),b(u)),r.h+=u.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const r=[],a=Array.from(this.g.keys());for(let c=0;c<a.length;c++){var u=a[c];const T=Ve(u);u=Zs(this,u);for(let I=0;I<u.length;I++){let P=T;u[I]!==""&&(P+="="+Ve(u[I])),r.push(P)}}return this.i=r.join("&")};function ei(r){const a=new Me;return a.i=r.i,r.g&&(a.g=new Map(r.g),a.h=r.h),a}function ue(r,a){return a=String(a),r.j&&(a=a.toLowerCase()),a}function il(r,a){a&&!r.j&&(Xt(r),r.i=null,r.g.forEach(function(u,c){const T=c.toLowerCase();c!=T&&(Js(this,c),ti(this,T,u))},r)),r.j=a}function ol(r,a){const u=new Pe;if(l.Image){const c=new Image;c.onload=A(Lt,u,"TestLoadImage: loaded",!0,a,c),c.onerror=A(Lt,u,"TestLoadImage: error",!1,a,c),c.onabort=A(Lt,u,"TestLoadImage: abort",!1,a,c),c.ontimeout=A(Lt,u,"TestLoadImage: timeout",!1,a,c),l.setTimeout(function(){c.ontimeout&&c.ontimeout()},1e4),c.src=r}else a(!1)}function al(r,a){const u=new Pe,c=new AbortController,T=setTimeout(()=>{c.abort(),Lt(u,"TestPingServer: timeout",!1,a)},1e4);fetch(r,{signal:c.signal}).then(I=>{clearTimeout(T),I.ok?Lt(u,"TestPingServer: ok",!0,a):Lt(u,"TestPingServer: server error",!1,a)}).catch(()=>{clearTimeout(T),Lt(u,"TestPingServer: error",!1,a)})}function Lt(r,a,u,c,T){try{T&&(T.onload=null,T.onerror=null,T.onabort=null,T.ontimeout=null),c(u)}catch{}}function ll(){this.g=new Ga}function gr(r){this.i=r.Sb||null,this.h=r.ab||!1}w(gr,Ds),gr.prototype.g=function(){return new mn(this.i,this.h)};function mn(r,a){ut.call(this),this.H=r,this.o=a,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}w(mn,ut),n=mn.prototype,n.open=function(r,a){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=r,this.D=a,this.readyState=1,xe(this)},n.send=function(r){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const a={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};r&&(a.body=r),(this.H||l).fetch(new Request(this.D,a)).then(this.Pa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,ke(this)),this.readyState=0},n.Pa=function(r){if(this.g&&(this.l=r,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=r.headers,this.readyState=2,xe(this)),this.g&&(this.readyState=3,xe(this),this.g)))if(this.responseType==="arraybuffer")r.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream<"u"&&"body"in r){if(this.j=r.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;ni(this)}else r.text().then(this.Oa.bind(this),this.ga.bind(this))};function ni(r){r.j.read().then(r.Ma.bind(r)).catch(r.ga.bind(r))}n.Ma=function(r){if(this.g){if(this.o&&r.value)this.response.push(r.value);else if(!this.o){var a=r.value?r.value:new Uint8Array(0);(a=this.B.decode(a,{stream:!r.done}))&&(this.response=this.responseText+=a)}r.done?ke(this):xe(this),this.readyState==3&&ni(this)}},n.Oa=function(r){this.g&&(this.response=this.responseText=r,ke(this))},n.Na=function(r){this.g&&(this.response=r,ke(this))},n.ga=function(){this.g&&ke(this)};function ke(r){r.readyState=4,r.l=null,r.j=null,r.B=null,xe(r)}n.setRequestHeader=function(r,a){this.A.append(r,a)},n.getResponseHeader=function(r){return this.h&&this.h.get(r.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const r=[],a=this.h.entries();for(var u=a.next();!u.done;)u=u.value,r.push(u[0]+": "+u[1]),u=a.next();return r.join(`\r
`)};function xe(r){r.onreadystatechange&&r.onreadystatechange.call(r)}Object.defineProperty(mn.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(r){this.m=r?"include":"same-origin"}});function ri(r){let a="";return ln(r,function(u,c){a+=c,a+=":",a+=u,a+=`\r
`}),a}function _r(r,a,u){t:{for(c in u){var c=!1;break t}c=!0}c||(u=ri(u),typeof r=="string"?u!=null&&Ve(u):q(r,a,u))}function W(r){ut.call(this),this.headers=new Map,this.L=r||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}w(W,ut);var ul=/^https?$/i,cl=["POST","PUT"];n=W.prototype,n.Fa=function(r){this.H=r},n.ea=function(r,a,u,c){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+r);a=a?a.toUpperCase():"GET",this.D=r,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Fs.g(),this.g.onreadystatechange=V(p(this.Ca,this));try{this.B=!0,this.g.open(a,String(r),!0),this.B=!1}catch(I){si(this,I);return}if(r=u||"",u=new Map(this.headers),c)if(Object.getPrototypeOf(c)===Object.prototype)for(var T in c)u.set(T,c[T]);else if(typeof c.keys=="function"&&typeof c.get=="function")for(const I of c.keys())u.set(I,c.get(I));else throw Error("Unknown input type for opt_headers: "+String(c));c=Array.from(u.keys()).find(I=>I.toLowerCase()=="content-type"),T=l.FormData&&r instanceof l.FormData,!(Array.prototype.indexOf.call(cl,a,void 0)>=0)||c||T||u.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[I,P]of u)this.g.setRequestHeader(I,P);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(r),this.v=!1}catch(I){si(this,I)}};function si(r,a){r.h=!1,r.g&&(r.j=!0,r.g.abort(),r.j=!1),r.l=a,r.o=5,ii(r),gn(r)}function ii(r){r.A||(r.A=!0,dt(r,"complete"),dt(r,"error"))}n.abort=function(r){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=r||7,dt(this,"complete"),dt(this,"abort"),gn(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),gn(this,!0)),W.Z.N.call(this)},n.Ca=function(){this.u||(this.B||this.v||this.j?oi(this):this.Xa())},n.Xa=function(){oi(this)};function oi(r){if(r.h&&typeof o<"u"){if(r.v&&Ft(r)==4)setTimeout(r.Ca.bind(r),0);else if(dt(r,"readystatechange"),Ft(r)==4){r.h=!1;try{const I=r.ca();t:switch(I){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var a=!0;break t;default:a=!1}var u;if(!(u=a)){var c;if(c=I===0){let P=String(r.D).match(Qs)[1]||null;!P&&l.self&&l.self.location&&(P=l.self.location.protocol.slice(0,-1)),c=!ul.test(P?P.toLowerCase():"")}u=c}if(u)dt(r,"complete"),dt(r,"success");else{r.o=6;try{var T=Ft(r)>2?r.g.statusText:""}catch{T=""}r.l=T+" ["+r.ca()+"]",ii(r)}}finally{gn(r)}}}}function gn(r,a){if(r.g){r.m&&(clearTimeout(r.m),r.m=null);const u=r.g;r.g=null,a||dt(r,"ready");try{u.onreadystatechange=null}catch{}}}n.isActive=function(){return!!this.g};function Ft(r){return r.g?r.g.readyState:0}n.ca=function(){try{return Ft(this)>2?this.g.status:-1}catch{return-1}},n.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.La=function(r){if(this.g){var a=this.g.responseText;return r&&a.indexOf(r)==0&&(a=a.substring(r.length)),qa(a)}};function ai(r){try{if(!r.g)return null;if("response"in r.g)return r.g.response;switch(r.F){case"":case"text":return r.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in r.g)return r.g.mozResponseArrayBuffer}return null}catch{return null}}function hl(r){const a={};r=(r.g&&Ft(r)>=2&&r.g.getAllResponseHeaders()||"").split(`\r
`);for(let c=0;c<r.length;c++){if(m(r[c]))continue;var u=Qa(r[c]);const T=u[0];if(u=u[1],typeof u!="string")continue;u=u.trim();const I=a[T]||[];a[T]=I,I.push(u)}La(a,function(c){return c.join(", ")})}n.ya=function(){return this.o},n.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Le(r,a,u){return u&&u.internalChannelParams&&u.internalChannelParams[r]||a}function li(r){this.za=0,this.i=[],this.j=new Pe,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Le("failFast",!1,r),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Le("baseRetryDelayMs",5e3,r),this.Za=Le("retryDelaySeedMs",1e4,r),this.Ta=Le("forwardChannelMaxRetries",2,r),this.va=Le("forwardChannelRequestTimeoutMs",2e4,r),this.ma=r&&r.xmlHttpFactory||void 0,this.Ua=r&&r.Rb||void 0,this.Aa=r&&r.useFetchStreams||!1,this.O=void 0,this.L=r&&r.supportsCrossDomainXhr||!1,this.M="",this.h=new Gs(r&&r.concurrentRequestLimit),this.Ba=new ll,this.S=r&&r.fastHandshake||!1,this.R=r&&r.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=r&&r.Pb||!1,r&&r.ua&&this.j.ua(),r&&r.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&r&&r.detectBufferingProxy||!1,this.ia=void 0,r&&r.longPollingTimeout&&r.longPollingTimeout>0&&(this.ia=r.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}n=li.prototype,n.ka=8,n.I=1,n.connect=function(r,a,u,c){pt(0),this.W=r,this.H=a||{},u&&c!==void 0&&(this.H.OSID=u,this.H.OAID=c),this.F=this.X,this.J=_i(this,null,this.W),yn(this)};function yr(r){if(ui(r),r.I==3){var a=r.V++,u=St(r.J);if(q(u,"SID",r.M),q(u,"RID",a),q(u,"TYPE","terminate"),Fe(r,u),a=new kt(r,r.j,a),a.M=2,a.A=pn(St(u)),u=!1,l.navigator&&l.navigator.sendBeacon)try{u=l.navigator.sendBeacon(a.A.toString(),"")}catch{}!u&&l.Image&&(new Image().src=a.A,u=!0),u||(a.g=yi(a.j,null),a.g.ea(a.A)),a.F=Date.now(),dn(a)}gi(r)}function _n(r){r.g&&(Tr(r),r.g.cancel(),r.g=null)}function ui(r){_n(r),r.v&&(l.clearTimeout(r.v),r.v=null),En(r),r.h.cancel(),r.m&&(typeof r.m=="number"&&l.clearTimeout(r.m),r.m=null)}function yn(r){if(!Hs(r.h)&&!r.m){r.m=!0;var a=r.Ea;vt||d(),lt||(vt(),lt=!0),y.add(a,r),r.D=0}}function fl(r,a){return zs(r.h)>=r.h.j-(r.m?1:0)?!1:r.m?(r.i=a.G.concat(r.i),!0):r.I==1||r.I==2||r.D>=(r.Sa?0:r.Ta)?!1:(r.m=Se(p(r.Ea,r,a),mi(r,r.D)),r.D++,!0)}n.Ea=function(r){if(this.m)if(this.m=null,this.I==1){if(!r){this.V=Math.floor(Math.random()*1e5),r=this.V++;const T=new kt(this,this.j,r);let I=this.o;if(this.U&&(I?(I=vs(I),Is(I,this.U)):I=this.U),this.u!==null||this.R||(T.J=I,I=null),this.S)t:{for(var a=0,u=0;u<this.i.length;u++){e:{var c=this.i[u];if("__data__"in c.map&&(c=c.map.__data__,typeof c=="string")){c=c.length;break e}c=void 0}if(c===void 0)break;if(a+=c,a>4096){a=u;break t}if(a===4096||u===this.i.length-1){a=u+1;break t}}a=1e3}else a=1e3;a=hi(this,T,a),u=St(this.J),q(u,"RID",r),q(u,"CVER",22),this.G&&q(u,"X-HTTP-Session-Id",this.G),Fe(this,u),I&&(this.R?a="headers="+Ve(ri(I))+"&"+a:this.u&&_r(u,this.u,I)),pr(this.h,T),this.Ra&&q(u,"TYPE","init"),this.S?(q(u,"$req",a),q(u,"SID","null"),T.U=!0,cr(T,u,null)):cr(T,u,a),this.I=2}}else this.I==3&&(r?ci(this,r):this.i.length==0||Hs(this.h)||ci(this))};function ci(r,a){var u;a?u=a.l:u=r.V++;const c=St(r.J);q(c,"SID",r.M),q(c,"RID",u),q(c,"AID",r.K),Fe(r,c),r.u&&r.o&&_r(c,r.u,r.o),u=new kt(r,r.j,u,r.D+1),r.u===null&&(u.J=r.o),a&&(r.i=a.G.concat(r.i)),a=hi(r,u,1e3),u.H=Math.round(r.va*.5)+Math.round(r.va*.5*Math.random()),pr(r.h,u),cr(u,c,a)}function Fe(r,a){r.H&&ln(r.H,function(u,c){q(a,c,u)}),r.l&&ln({},function(u,c){q(a,c,u)})}function hi(r,a,u){u=Math.min(r.i.length,u);const c=r.l?p(r.l.Ka,r.l,r):null;t:{var T=r.i;let k=-1;for(;;){const tt=["count="+u];k==-1?u>0?(k=T[0].g,tt.push("ofs="+k)):k=0:tt.push("ofs="+k);let j=!0;for(let et=0;et<u;et++){var I=T[et].g;const Pt=T[et].map;if(I-=k,I<0)k=Math.max(0,T[et].g-100),j=!1;else try{I="req"+I+"_"||"";try{var P=Pt instanceof Map?Pt:Object.entries(Pt);for(const[Yt,Ut]of P){let Bt=Ut;h(Ut)&&(Bt=ir(Ut)),tt.push(I+Yt+"="+encodeURIComponent(Bt))}}catch(Yt){throw tt.push(I+"type="+encodeURIComponent("_badmap")),Yt}}catch{c&&c(Pt)}}if(j){P=tt.join("&");break t}}P=void 0}return r=r.i.splice(0,u),a.G=r,P}function fi(r){if(!r.g&&!r.v){r.Y=1;var a=r.Da;vt||d(),lt||(vt(),lt=!0),y.add(a,r),r.A=0}}function Er(r){return r.g||r.v||r.A>=3?!1:(r.Y++,r.v=Se(p(r.Da,r),mi(r,r.A)),r.A++,!0)}n.Da=function(){if(this.v=null,di(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var r=4*this.T;this.j.info("BP detection timer enabled: "+r),this.B=Se(p(this.Wa,this),r)}},n.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,pt(10),_n(this),di(this))};function Tr(r){r.B!=null&&(l.clearTimeout(r.B),r.B=null)}function di(r){r.g=new kt(r,r.j,"rpc",r.Y),r.u===null&&(r.g.J=r.o),r.g.P=0;var a=St(r.na);q(a,"RID","rpc"),q(a,"SID",r.M),q(a,"AID",r.K),q(a,"CI",r.F?"0":"1"),!r.F&&r.ia&&q(a,"TO",r.ia),q(a,"TYPE","xmlhttp"),Fe(r,a),r.u&&r.o&&_r(a,r.u,r.o),r.O&&(r.g.H=r.O);var u=r.g;r=r.ba,u.M=1,u.A=pn(St(a)),u.u=null,u.R=!0,js(u,r)}n.Va=function(){this.C!=null&&(this.C=null,_n(this),Er(this),pt(19))};function En(r){r.C!=null&&(l.clearTimeout(r.C),r.C=null)}function pi(r,a){var u=null;if(r.g==a){En(r),Tr(r),r.g=null;var c=2}else if(dr(r.h,a))u=a.G,Ks(r.h,a),c=1;else return;if(r.I!=0){if(a.o)if(c==1){u=a.u?a.u.length:0,a=Date.now()-a.F;var T=r.D;c=hn(),dt(c,new xs(c,u)),yn(r)}else fi(r);else if(T=a.m,T==3||T==0&&a.X>0||!(c==1&&fl(r,a)||c==2&&Er(r)))switch(u&&u.length>0&&(a=r.h,a.i=a.i.concat(u)),T){case 1:Jt(r,5);break;case 4:Jt(r,10);break;case 3:Jt(r,6);break;default:Jt(r,2)}}}function mi(r,a){let u=r.Qa+Math.floor(Math.random()*r.Za);return r.isActive()||(u*=2),u*a}function Jt(r,a){if(r.j.info("Error code "+a),a==2){var u=p(r.bb,r),c=r.Ua;const T=!c;c=new xt(c||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||be(c,"https"),pn(c),T?ol(c.toString(),u):al(c.toString(),u)}else pt(2);r.I=0,r.l&&r.l.pa(a),gi(r),ui(r)}n.bb=function(r){r?(this.j.info("Successfully pinged google.com"),pt(2)):(this.j.info("Failed to ping google.com"),pt(1))};function gi(r){if(r.I=0,r.ja=[],r.l){const a=Ws(r.h);(a.length!=0||r.i.length!=0)&&(O(r.ja,a),O(r.ja,r.i),r.h.i.length=0,b(r.i),r.i.length=0),r.l.oa()}}function _i(r,a,u){var c=u instanceof xt?St(u):new xt(u);if(c.g!="")a&&(c.g=a+"."+c.g),De(c,c.u);else{var T=l.location;c=T.protocol,a=a?a+"."+T.hostname:T.hostname,T=+T.port;const I=new xt(null);c&&be(I,c),a&&(I.g=a),T&&De(I,T),u&&(I.h=u),c=I}return u=r.G,a=r.wa,u&&a&&q(c,u,a),q(c,"VER",r.ka),Fe(r,c),c}function yi(r,a,u){if(a&&!r.L)throw Error("Can't create secondary domain capable XhrIo object.");return a=r.Aa&&!r.ma?new W(new gr({ab:u})):new W(r.ma),a.Fa(r.L),a}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Ei(){}n=Ei.prototype,n.ra=function(){},n.qa=function(){},n.pa=function(){},n.oa=function(){},n.isActive=function(){return!0},n.Ka=function(){};function Tn(){}Tn.prototype.g=function(r,a){return new Tt(r,a)};function Tt(r,a){ut.call(this),this.g=new li(a),this.l=r,this.h=a&&a.messageUrlParams||null,r=a&&a.messageHeaders||null,a&&a.clientProtocolHeaderRequired&&(r?r["X-Client-Protocol"]="webchannel":r={"X-Client-Protocol":"webchannel"}),this.g.o=r,r=a&&a.initMessageHeaders||null,a&&a.messageContentType&&(r?r["X-WebChannel-Content-Type"]=a.messageContentType:r={"X-WebChannel-Content-Type":a.messageContentType}),a&&a.sa&&(r?r["X-WebChannel-Client-Profile"]=a.sa:r={"X-WebChannel-Client-Profile":a.sa}),this.g.U=r,(r=a&&a.Qb)&&!m(r)&&(this.g.u=r),this.A=a&&a.supportsCrossDomainXhr||!1,this.v=a&&a.sendRawJson||!1,(a=a&&a.httpSessionIdParam)&&!m(a)&&(this.g.G=a,r=this.h,r!==null&&a in r&&(r=this.h,a in r&&delete r[a])),this.j=new ce(this)}w(Tt,ut),Tt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Tt.prototype.close=function(){yr(this.g)},Tt.prototype.o=function(r){var a=this.g;if(typeof r=="string"){var u={};u.__data__=r,r=u}else this.v&&(u={},u.__data__=ir(r),r=u);a.i.push(new Ya(a.Ya++,r)),a.I==3&&yn(a)},Tt.prototype.N=function(){this.g.l=null,delete this.j,yr(this.g),delete this.g,Tt.Z.N.call(this)};function Ti(r){or.call(this),r.__headers__&&(this.headers=r.__headers__,this.statusCode=r.__status__,delete r.__headers__,delete r.__status__);var a=r.__sm__;if(a){t:{for(const u in a){r=u;break t}r=void 0}(this.i=r)&&(r=this.i,a=a!==null&&r in a?a[r]:void 0),this.data=a}else this.data=r}w(Ti,or);function vi(){ar.call(this),this.status=1}w(vi,ar);function ce(r){this.g=r}w(ce,Ei),ce.prototype.ra=function(){dt(this.g,"a")},ce.prototype.qa=function(r){dt(this.g,new Ti(r))},ce.prototype.pa=function(r){dt(this.g,new vi)},ce.prototype.oa=function(){dt(this.g,"b")},Tn.prototype.createWebChannel=Tn.prototype.g,Tt.prototype.send=Tt.prototype.o,Tt.prototype.open=Tt.prototype.m,Tt.prototype.close=Tt.prototype.close,Mo=function(){return new Tn},Oo=function(){return hn()},No=Wt,Or={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},fn.NO_ERROR=0,fn.TIMEOUT=8,fn.HTTP_ERROR=6,Vn=fn,Ls.COMPLETE="complete",Do=Ls,Ns.EventType=we,we.OPEN="a",we.CLOSE="b",we.ERROR="c",we.MESSAGE="d",ut.prototype.listen=ut.prototype.J,Be=Ns,W.prototype.listenOnce=W.prototype.K,W.prototype.getLastError=W.prototype.Ha,W.prototype.getLastErrorCode=W.prototype.ya,W.prototype.getStatus=W.prototype.ca,W.prototype.getResponseJson=W.prototype.La,W.prototype.getResponseText=W.prototype.la,W.prototype.send=W.prototype.ea,W.prototype.setWithCredentials=W.prototype.Fa,bo=W}).apply(typeof An<"u"?An:typeof self<"u"?self:typeof window<"u"?window:{});const Oi="@firebase/firestore",Mi="4.9.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _t{constructor(t){this.uid=t}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(t){return t.uid===this.uid}}_t.UNAUTHENTICATED=new _t(null),_t.GOOGLE_CREDENTIALS=new _t("google-credentials-uid"),_t.FIRST_PARTY=new _t("first-party-uid"),_t.MOCK_USER=new _t("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ve="12.3.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ne=new Ro("@firebase/firestore");function he(){return ne.logLevel}function C(n,...t){if(ne.logLevel<=U.DEBUG){const e=t.map(Xr);ne.debug(`Firestore (${ve}): ${n}`,...e)}}function re(n,...t){if(ne.logLevel<=U.ERROR){const e=t.map(Xr);ne.error(`Firestore (${ve}): ${n}`,...e)}}function Qr(n,...t){if(ne.logLevel<=U.WARN){const e=t.map(Xr);ne.warn(`Firestore (${ve}): ${n}`,...e)}}function Xr(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(e){return JSON.stringify(e)})(n)}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function x(n,t,e){let s="Unexpected state";typeof t=="string"?s=t:e=t,ko(n,s,e)}function ko(n,t,e){let s=`FIRESTORE (${ve}) INTERNAL ASSERTION FAILED: ${t} (ID: ${n.toString(16)})`;if(e!==void 0)try{s+=" CONTEXT: "+JSON.stringify(e)}catch{s+=" CONTEXT: "+e}throw re(s),new Error(s)}function Q(n,t,e,s){let i="Unexpected state";typeof e=="string"?i=e:s=e,n||ko(t,i,s)}function $(n,t){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const S={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class D extends Te{constructor(t,e){super(t,e),this.code=t,this.message=e,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class te{constructor(){this.promise=new Promise(((t,e)=>{this.resolve=t,this.reject=e}))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fu{constructor(t,e){this.user=e,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${t}`)}}class Uu{getToken(){return Promise.resolve(null)}invalidateToken(){}start(t,e){t.enqueueRetryable((()=>e(_t.UNAUTHENTICATED)))}shutdown(){}}class Bu{constructor(t){this.t=t,this.currentUser=_t.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(t,e){Q(this.o===void 0,42304);let s=this.i;const i=f=>this.i!==s?(s=this.i,e(f)):Promise.resolve();let o=new te;this.o=()=>{this.i++,this.currentUser=this.u(),o.resolve(),o=new te,t.enqueueRetryable((()=>i(this.currentUser)))};const l=()=>{const f=o;t.enqueueRetryable((async()=>{await f.promise,await i(this.currentUser)}))},h=f=>{C("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=f,this.o&&(this.auth.addAuthTokenListener(this.o),l())};this.t.onInit((f=>h(f))),setTimeout((()=>{if(!this.auth){const f=this.t.getImmediate({optional:!0});f?h(f):(C("FirebaseAuthCredentialsProvider","Auth not yet detected"),o.resolve(),o=new te)}}),0),l()}getToken(){const t=this.i,e=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(e).then((s=>this.i!==t?(C("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(Q(typeof s.accessToken=="string",31837,{l:s}),new Fu(s.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const t=this.auth&&this.auth.getUid();return Q(t===null||typeof t=="string",2055,{h:t}),new _t(t)}}class ju{constructor(t,e,s){this.P=t,this.T=e,this.I=s,this.type="FirstParty",this.user=_t.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const t=this.R();return t&&this.A.set("Authorization",t),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class $u{constructor(t,e,s){this.P=t,this.T=e,this.I=s}getToken(){return Promise.resolve(new ju(this.P,this.T,this.I))}start(t,e){t.enqueueRetryable((()=>e(_t.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class ki{constructor(t){this.value=t,this.type="AppCheck",this.headers=new Map,t&&t.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class qu{constructor(t,e){this.V=e,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Ru(t)&&t.settings.appCheckToken&&(this.p=t.settings.appCheckToken)}start(t,e){Q(this.o===void 0,3512);const s=o=>{o.error!=null&&C("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${o.error.message}`);const l=o.token!==this.m;return this.m=o.token,C("FirebaseAppCheckTokenProvider",`Received ${l?"new":"existing"} token.`),l?e(o.token):Promise.resolve()};this.o=o=>{t.enqueueRetryable((()=>s(o)))};const i=o=>{C("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=o,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((o=>i(o))),setTimeout((()=>{if(!this.appCheck){const o=this.V.getImmediate({optional:!0});o?i(o):C("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new ki(this.p));const t=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(t).then((e=>e?(Q(typeof e.token=="string",44558,{tokenResult:e}),this.m=e.token,new ki(e.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gu(n){const t=typeof self<"u"&&(self.crypto||self.msCrypto),e=new Uint8Array(n);if(t&&typeof t.getRandomValues=="function")t.getRandomValues(e);else for(let s=0;s<n;s++)e[s]=Math.floor(256*Math.random());return e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jr{static newId(){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",e=62*Math.floor(4.129032258064516);let s="";for(;s.length<20;){const i=Gu(40);for(let o=0;o<i.length;++o)s.length<20&&i[o]<e&&(s+=t.charAt(i[o]%62))}return s}}function B(n,t){return n<t?-1:n>t?1:0}function Mr(n,t){const e=Math.min(n.length,t.length);for(let s=0;s<e;s++){const i=n.charAt(s),o=t.charAt(s);if(i!==o)return Sr(i)===Sr(o)?B(i,o):Sr(i)?1:-1}return B(n.length,t.length)}const Hu=55296,zu=57343;function Sr(n){const t=n.charCodeAt(0);return t>=Hu&&t<=zu}function me(n,t,e){return n.length===t.length&&n.every(((s,i)=>e(s,t[i])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xi="__name__";class Vt{constructor(t,e,s){e===void 0?e=0:e>t.length&&x(637,{offset:e,range:t.length}),s===void 0?s=t.length-e:s>t.length-e&&x(1746,{length:s,range:t.length-e}),this.segments=t,this.offset=e,this.len=s}get length(){return this.len}isEqual(t){return Vt.comparator(this,t)===0}child(t){const e=this.segments.slice(this.offset,this.limit());return t instanceof Vt?t.forEach((s=>{e.push(s)})):e.push(t),this.construct(e)}limit(){return this.offset+this.length}popFirst(t){return t=t===void 0?1:t,this.construct(this.segments,this.offset+t,this.length-t)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(t){return this.segments[this.offset+t]}isEmpty(){return this.length===0}isPrefixOf(t){if(t.length<this.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}isImmediateParentOf(t){if(this.length+1!==t.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}forEach(t){for(let e=this.offset,s=this.limit();e<s;e++)t(this.segments[e])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(t,e){const s=Math.min(t.length,e.length);for(let i=0;i<s;i++){const o=Vt.compareSegments(t.get(i),e.get(i));if(o!==0)return o}return B(t.length,e.length)}static compareSegments(t,e){const s=Vt.isNumericId(t),i=Vt.isNumericId(e);return s&&!i?-1:!s&&i?1:s&&i?Vt.extractNumericId(t).compare(Vt.extractNumericId(e)):Mr(t,e)}static isNumericId(t){return t.startsWith("__id")&&t.endsWith("__")}static extractNumericId(t){return Wr.fromString(t.substring(4,t.length-2))}}class z extends Vt{construct(t,e,s){return new z(t,e,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...t){const e=[];for(const s of t){if(s.indexOf("//")>=0)throw new D(S.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);e.push(...s.split("/").filter((i=>i.length>0)))}return new z(e)}static emptyPath(){return new z([])}}const Ku=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class ot extends Vt{construct(t,e,s){return new ot(t,e,s)}static isValidIdentifier(t){return Ku.test(t)}canonicalString(){return this.toArray().map((t=>(t=t.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),ot.isValidIdentifier(t)||(t="`"+t+"`"),t))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===xi}static keyField(){return new ot([xi])}static fromServerFormat(t){const e=[];let s="",i=0;const o=()=>{if(s.length===0)throw new D(S.INVALID_ARGUMENT,`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);e.push(s),s=""};let l=!1;for(;i<t.length;){const h=t[i];if(h==="\\"){if(i+1===t.length)throw new D(S.INVALID_ARGUMENT,"Path has trailing escape character: "+t);const f=t[i+1];if(f!=="\\"&&f!=="."&&f!=="`")throw new D(S.INVALID_ARGUMENT,"Path has invalid escape sequence: "+t);s+=f,i+=2}else h==="`"?(l=!l,i++):h!=="."||l?(s+=h,i++):(o(),i++)}if(o(),l)throw new D(S.INVALID_ARGUMENT,"Unterminated ` in path: "+t);return new ot(e)}static emptyPath(){return new ot([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M{constructor(t){this.path=t}static fromPath(t){return new M(z.fromString(t))}static fromName(t){return new M(z.fromString(t).popFirst(5))}static empty(){return new M(z.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(t){return this.path.length>=2&&this.path.get(this.path.length-2)===t}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(t){return t!==null&&z.comparator(this.path,t.path)===0}toString(){return this.path.toString()}static comparator(t,e){return z.comparator(t.path,e.path)}static isDocumentKey(t){return t.length%2==0}static fromSegments(t){return new M(new z(t.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xo(n,t,e){if(!e)throw new D(S.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${t}.`)}function Wu(n,t,e,s){if(t===!0&&s===!0)throw new D(S.INVALID_ARGUMENT,`${n} and ${e} cannot be used together.`)}function Li(n){if(!M.isDocumentKey(n))throw new D(S.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Fi(n){if(M.isDocumentKey(n))throw new D(S.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Lo(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Yr(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const t=(function(s){return s.constructor?s.constructor.name:null})(n);return t?`a custom ${t} object`:"an object"}}return typeof n=="function"?"a function":x(12329,{type:typeof n})}function Qu(n,t){if("_delegate"in n&&(n=n._delegate),!(n instanceof t)){if(t.name===n.constructor.name)throw new D(S.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const e=Yr(n);throw new D(S.INVALID_ARGUMENT,`Expected type '${t.name}', but it was: ${e}`)}}return n}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Y(n,t){const e={typeString:n};return t&&(e.value=t),e}function tn(n,t){if(!Lo(n))throw new D(S.INVALID_ARGUMENT,"JSON must be an object");let e;for(const s in t)if(t[s]){const i=t[s].typeString,o="value"in t[s]?{value:t[s].value}:void 0;if(!(s in n)){e=`JSON missing required field: '${s}'`;break}const l=n[s];if(i&&typeof l!==i){e=`JSON field '${s}' must be a ${i}.`;break}if(o!==void 0&&l!==o.value){e=`Expected '${s}' field to equal '${o.value}'`;break}}if(e)throw new D(S.INVALID_ARGUMENT,e);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ui=-62135596800,Bi=1e6;class H{static now(){return H.fromMillis(Date.now())}static fromDate(t){return H.fromMillis(t.getTime())}static fromMillis(t){const e=Math.floor(t/1e3),s=Math.floor((t-1e3*e)*Bi);return new H(e,s)}constructor(t,e){if(this.seconds=t,this.nanoseconds=e,e<0)throw new D(S.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(e>=1e9)throw new D(S.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(t<Ui)throw new D(S.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t);if(t>=253402300800)throw new D(S.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Bi}_compareTo(t){return this.seconds===t.seconds?B(this.nanoseconds,t.nanoseconds):B(this.seconds,t.seconds)}isEqual(t){return t.seconds===this.seconds&&t.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:H._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(t){if(tn(t,H._jsonSchema))return new H(t.seconds,t.nanoseconds)}valueOf(){const t=this.seconds-Ui;return String(t).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}H._jsonSchemaVersion="firestore/timestamp/1.0",H._jsonSchema={type:Y("string",H._jsonSchemaVersion),seconds:Y("number"),nanoseconds:Y("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class G{static fromTimestamp(t){return new G(t)}static min(){return new G(new H(0,0))}static max(){return new G(new H(253402300799,999999999))}constructor(t){this.timestamp=t}compareTo(t){return this.timestamp._compareTo(t.timestamp)}isEqual(t){return this.timestamp.isEqual(t.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qe=-1;function Xu(n,t){const e=n.toTimestamp().seconds,s=n.toTimestamp().nanoseconds+1,i=G.fromTimestamp(s===1e9?new H(e+1,0):new H(e,s));return new qt(i,M.empty(),t)}function Ju(n){return new qt(n.readTime,n.key,Qe)}class qt{constructor(t,e,s){this.readTime=t,this.documentKey=e,this.largestBatchId=s}static min(){return new qt(G.min(),M.empty(),Qe)}static max(){return new qt(G.max(),M.empty(),Qe)}}function Yu(n,t){let e=n.readTime.compareTo(t.readTime);return e!==0?e:(e=M.comparator(n.documentKey,t.documentKey),e!==0?e:B(n.largestBatchId,t.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zu="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class tc{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(t){this.onCommittedListeners.push(t)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((t=>t()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Zr(n){if(n.code!==S.FAILED_PRECONDITION||n.message!==Zu)throw n;C("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class R{constructor(t){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,t((e=>{this.isDone=!0,this.result=e,this.nextCallback&&this.nextCallback(e)}),(e=>{this.isDone=!0,this.error=e,this.catchCallback&&this.catchCallback(e)}))}catch(t){return this.next(void 0,t)}next(t,e){return this.callbackAttached&&x(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(e,this.error):this.wrapSuccess(t,this.result):new R(((s,i)=>{this.nextCallback=o=>{this.wrapSuccess(t,o).next(s,i)},this.catchCallback=o=>{this.wrapFailure(e,o).next(s,i)}}))}toPromise(){return new Promise(((t,e)=>{this.next(t,e)}))}wrapUserFunction(t){try{const e=t();return e instanceof R?e:R.resolve(e)}catch(e){return R.reject(e)}}wrapSuccess(t,e){return t?this.wrapUserFunction((()=>t(e))):R.resolve(e)}wrapFailure(t,e){return t?this.wrapUserFunction((()=>t(e))):R.reject(e)}static resolve(t){return new R(((e,s)=>{e(t)}))}static reject(t){return new R(((e,s)=>{s(t)}))}static waitFor(t){return new R(((e,s)=>{let i=0,o=0,l=!1;t.forEach((h=>{++i,h.next((()=>{++o,l&&o===i&&e()}),(f=>s(f)))})),l=!0,o===i&&e()}))}static or(t){let e=R.resolve(!1);for(const s of t)e=e.next((i=>i?R.resolve(i):s()));return e}static forEach(t,e){const s=[];return t.forEach(((i,o)=>{s.push(e.call(this,i,o))})),this.waitFor(s)}static mapArray(t,e){return new R(((s,i)=>{const o=t.length,l=new Array(o);let h=0;for(let f=0;f<o;f++){const p=f;e(t[p]).next((A=>{l[p]=A,++h,h===o&&s(l)}),(A=>i(A)))}}))}static doWhile(t,e){return new R(((s,i)=>{const o=()=>{t()===!0?e().next((()=>{o()}),i):s()};o()}))}}function ec(n){const t=n.match(/Android ([\d.]+)/i),e=t?t[1].split(".").slice(0,2).join("."):"-1";return Number(e)}function en(n){return n.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ts{constructor(t,e){this.previousValue=t,e&&(e.sequenceNumberHandler=s=>this.ae(s),this.ue=s=>e.writeSequenceNumber(s))}ae(t){return this.previousValue=Math.max(t,this.previousValue),this.previousValue}next(){const t=++this.previousValue;return this.ue&&this.ue(t),t}}ts.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const es=-1;function ns(n){return n==null}function kn(n){return n===0&&1/n==-1/0}function nc(n){return typeof n=="number"&&Number.isInteger(n)&&!kn(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fo="";function rc(n){let t="";for(let e=0;e<n.length;e++)t.length>0&&(t=ji(t)),t=sc(n.get(e),t);return ji(t)}function sc(n,t){let e=t;const s=n.length;for(let i=0;i<s;i++){const o=n.charAt(i);switch(o){case"\0":e+="";break;case Fo:e+="";break;default:e+=o}}return e}function ji(n){return n+Fo+""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $i(n){let t=0;for(const e in n)Object.prototype.hasOwnProperty.call(n,e)&&t++;return t}function Ae(n,t){for(const e in n)Object.prototype.hasOwnProperty.call(n,e)&&t(e,n[e])}function Uo(n){for(const t in n)if(Object.prototype.hasOwnProperty.call(n,t))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Et{constructor(t,e){this.comparator=t,this.root=e||st.EMPTY}insert(t,e){return new Et(this.comparator,this.root.insert(t,e,this.comparator).copy(null,null,st.BLACK,null,null))}remove(t){return new Et(this.comparator,this.root.remove(t,this.comparator).copy(null,null,st.BLACK,null,null))}get(t){let e=this.root;for(;!e.isEmpty();){const s=this.comparator(t,e.key);if(s===0)return e.value;s<0?e=e.left:s>0&&(e=e.right)}return null}indexOf(t){let e=0,s=this.root;for(;!s.isEmpty();){const i=this.comparator(t,s.key);if(i===0)return e+s.left.size;i<0?s=s.left:(e+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(t){return this.root.inorderTraversal(t)}forEach(t){this.inorderTraversal(((e,s)=>(t(e,s),!1)))}toString(){const t=[];return this.inorderTraversal(((e,s)=>(t.push(`${e}:${s}`),!1))),`{${t.join(", ")}}`}reverseTraversal(t){return this.root.reverseTraversal(t)}getIterator(){return new In(this.root,null,this.comparator,!1)}getIteratorFrom(t){return new In(this.root,t,this.comparator,!1)}getReverseIterator(){return new In(this.root,null,this.comparator,!0)}getReverseIteratorFrom(t){return new In(this.root,t,this.comparator,!0)}}class In{constructor(t,e,s,i){this.isReverse=i,this.nodeStack=[];let o=1;for(;!t.isEmpty();)if(o=e?s(t.key,e):1,e&&i&&(o*=-1),o<0)t=this.isReverse?t.left:t.right;else{if(o===0){this.nodeStack.push(t);break}this.nodeStack.push(t),t=this.isReverse?t.right:t.left}}getNext(){let t=this.nodeStack.pop();const e={key:t.key,value:t.value};if(this.isReverse)for(t=t.left;!t.isEmpty();)this.nodeStack.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack.push(t),t=t.left;return e}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const t=this.nodeStack[this.nodeStack.length-1];return{key:t.key,value:t.value}}}class st{constructor(t,e,s,i,o){this.key=t,this.value=e,this.color=s??st.RED,this.left=i??st.EMPTY,this.right=o??st.EMPTY,this.size=this.left.size+1+this.right.size}copy(t,e,s,i,o){return new st(t??this.key,e??this.value,s??this.color,i??this.left,o??this.right)}isEmpty(){return!1}inorderTraversal(t){return this.left.inorderTraversal(t)||t(this.key,this.value)||this.right.inorderTraversal(t)}reverseTraversal(t){return this.right.reverseTraversal(t)||t(this.key,this.value)||this.left.reverseTraversal(t)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(t,e,s){let i=this;const o=s(t,i.key);return i=o<0?i.copy(null,null,null,i.left.insert(t,e,s),null):o===0?i.copy(null,e,null,null,null):i.copy(null,null,null,null,i.right.insert(t,e,s)),i.fixUp()}removeMin(){if(this.left.isEmpty())return st.EMPTY;let t=this;return t.left.isRed()||t.left.left.isRed()||(t=t.moveRedLeft()),t=t.copy(null,null,null,t.left.removeMin(),null),t.fixUp()}remove(t,e){let s,i=this;if(e(t,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(t,e),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),e(t,i.key)===0){if(i.right.isEmpty())return st.EMPTY;s=i.right.min(),i=i.copy(s.key,s.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(t,e))}return i.fixUp()}isRed(){return this.color}fixUp(){let t=this;return t.right.isRed()&&!t.left.isRed()&&(t=t.rotateLeft()),t.left.isRed()&&t.left.left.isRed()&&(t=t.rotateRight()),t.left.isRed()&&t.right.isRed()&&(t=t.colorFlip()),t}moveRedLeft(){let t=this.colorFlip();return t.right.left.isRed()&&(t=t.copy(null,null,null,null,t.right.rotateRight()),t=t.rotateLeft(),t=t.colorFlip()),t}moveRedRight(){let t=this.colorFlip();return t.left.left.isRed()&&(t=t.rotateRight(),t=t.colorFlip()),t}rotateLeft(){const t=this.copy(null,null,st.RED,null,this.right.left);return this.right.copy(null,null,this.color,t,null)}rotateRight(){const t=this.copy(null,null,st.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,t)}colorFlip(){const t=this.left.copy(null,null,!this.left.color,null,null),e=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,t,e)}checkMaxDepth(){const t=this.check();return Math.pow(2,t)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw x(43730,{key:this.key,value:this.value});if(this.right.isRed())throw x(14113,{key:this.key,value:this.value});const t=this.left.check();if(t!==this.right.check())throw x(27949);return t+(this.isRed()?0:1)}}st.EMPTY=null,st.RED=!0,st.BLACK=!1;st.EMPTY=new class{constructor(){this.size=0}get key(){throw x(57766)}get value(){throw x(16141)}get color(){throw x(16727)}get left(){throw x(29726)}get right(){throw x(36894)}copy(t,e,s,i,o){return this}insert(t,e,s){return new st(t,e)}remove(t,e){return this}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class at{constructor(t){this.comparator=t,this.data=new Et(this.comparator)}has(t){return this.data.get(t)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(t){return this.data.indexOf(t)}forEach(t){this.data.inorderTraversal(((e,s)=>(t(e),!1)))}forEachInRange(t,e){const s=this.data.getIteratorFrom(t[0]);for(;s.hasNext();){const i=s.getNext();if(this.comparator(i.key,t[1])>=0)return;e(i.key)}}forEachWhile(t,e){let s;for(s=e!==void 0?this.data.getIteratorFrom(e):this.data.getIterator();s.hasNext();)if(!t(s.getNext().key))return}firstAfterOrEqual(t){const e=this.data.getIteratorFrom(t);return e.hasNext()?e.getNext().key:null}getIterator(){return new qi(this.data.getIterator())}getIteratorFrom(t){return new qi(this.data.getIteratorFrom(t))}add(t){return this.copy(this.data.remove(t).insert(t,!0))}delete(t){return this.has(t)?this.copy(this.data.remove(t)):this}isEmpty(){return this.data.isEmpty()}unionWith(t){let e=this;return e.size<t.size&&(e=t,t=this),t.forEach((s=>{e=e.add(s)})),e}isEqual(t){if(!(t instanceof at)||this.size!==t.size)return!1;const e=this.data.getIterator(),s=t.data.getIterator();for(;e.hasNext();){const i=e.getNext().key,o=s.getNext().key;if(this.comparator(i,o)!==0)return!1}return!0}toArray(){const t=[];return this.forEach((e=>{t.push(e)})),t}toString(){const t=[];return this.forEach((e=>t.push(e))),"SortedSet("+t.toString()+")"}copy(t){const e=new at(this.comparator);return e.data=t,e}}class qi{constructor(t){this.iter=t}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rt{constructor(t){this.fields=t,t.sort(ot.comparator)}static empty(){return new Rt([])}unionWith(t){let e=new at(ot.comparator);for(const s of this.fields)e=e.add(s);for(const s of t)e=e.add(s);return new Rt(e.toArray())}covers(t){for(const e of this.fields)if(e.isPrefixOf(t))return!0;return!1}isEqual(t){return me(this.fields,t.fields,((e,s)=>e.isEqual(s)))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ic extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ct{constructor(t){this.binaryString=t}static fromBase64String(t){const e=(function(i){try{return atob(i)}catch(o){throw typeof DOMException<"u"&&o instanceof DOMException?new ic("Invalid base64 string: "+o):o}})(t);return new Ct(e)}static fromUint8Array(t){const e=(function(i){let o="";for(let l=0;l<i.length;++l)o+=String.fromCharCode(i[l]);return o})(t);return new Ct(e)}[Symbol.iterator](){let t=0;return{next:()=>t<this.binaryString.length?{value:this.binaryString.charCodeAt(t++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(e){return btoa(e)})(this.binaryString)}toUint8Array(){return(function(e){const s=new Uint8Array(e.length);for(let i=0;i<e.length;i++)s[i]=e.charCodeAt(i);return s})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(t){return B(this.binaryString,t.binaryString)}isEqual(t){return this.binaryString===t.binaryString}}Ct.EMPTY_BYTE_STRING=new Ct("");const oc=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function se(n){if(Q(!!n,39018),typeof n=="string"){let t=0;const e=oc.exec(n);if(Q(!!e,46558,{timestamp:n}),e[1]){let i=e[1];i=(i+"000000000").substr(0,9),t=Number(i)}const s=new Date(n);return{seconds:Math.floor(s.getTime()/1e3),nanos:t}}return{seconds:it(n.seconds),nanos:it(n.nanos)}}function it(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function ge(n){return typeof n=="string"?Ct.fromBase64String(n):Ct.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bo="server_timestamp",jo="__type__",$o="__previous_value__",qo="__local_write_time__";function rs(n){var e,s;return((s=(((e=n==null?void 0:n.mapValue)==null?void 0:e.fields)||{})[jo])==null?void 0:s.stringValue)===Bo}function ss(n){const t=n.mapValue.fields[$o];return rs(t)?ss(t):t}function xn(n){const t=se(n.mapValue.fields[qo].timestampValue);return new H(t.seconds,t.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ac{constructor(t,e,s,i,o,l,h,f,p,A){this.databaseId=t,this.appId=e,this.persistenceKey=s,this.host=i,this.ssl=o,this.forceLongPolling=l,this.autoDetectLongPolling=h,this.longPollingOptions=f,this.useFetchStreams=p,this.isUsingEmulator=A}}const kr="(default)";class Ln{constructor(t,e){this.projectId=t,this.database=e||kr}static empty(){return new Ln("","")}get isDefaultDatabase(){return this.database===kr}isEqual(t){return t instanceof Ln&&t.projectId===this.projectId&&t.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Go="__type__",lc="__max__",wn={mapValue:{}},Ho="__vector__",xr="value";function ie(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?rs(n)?4:cc(n)?9007199254740991:uc(n)?10:11:x(28295,{value:n})}function bt(n,t){if(n===t)return!0;const e=ie(n);if(e!==ie(t))return!1;switch(e){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===t.booleanValue;case 4:return xn(n).isEqual(xn(t));case 3:return(function(i,o){if(typeof i.timestampValue=="string"&&typeof o.timestampValue=="string"&&i.timestampValue.length===o.timestampValue.length)return i.timestampValue===o.timestampValue;const l=se(i.timestampValue),h=se(o.timestampValue);return l.seconds===h.seconds&&l.nanos===h.nanos})(n,t);case 5:return n.stringValue===t.stringValue;case 6:return(function(i,o){return ge(i.bytesValue).isEqual(ge(o.bytesValue))})(n,t);case 7:return n.referenceValue===t.referenceValue;case 8:return(function(i,o){return it(i.geoPointValue.latitude)===it(o.geoPointValue.latitude)&&it(i.geoPointValue.longitude)===it(o.geoPointValue.longitude)})(n,t);case 2:return(function(i,o){if("integerValue"in i&&"integerValue"in o)return it(i.integerValue)===it(o.integerValue);if("doubleValue"in i&&"doubleValue"in o){const l=it(i.doubleValue),h=it(o.doubleValue);return l===h?kn(l)===kn(h):isNaN(l)&&isNaN(h)}return!1})(n,t);case 9:return me(n.arrayValue.values||[],t.arrayValue.values||[],bt);case 10:case 11:return(function(i,o){const l=i.mapValue.fields||{},h=o.mapValue.fields||{};if($i(l)!==$i(h))return!1;for(const f in l)if(l.hasOwnProperty(f)&&(h[f]===void 0||!bt(l[f],h[f])))return!1;return!0})(n,t);default:return x(52216,{left:n})}}function Xe(n,t){return(n.values||[]).find((e=>bt(e,t)))!==void 0}function _e(n,t){if(n===t)return 0;const e=ie(n),s=ie(t);if(e!==s)return B(e,s);switch(e){case 0:case 9007199254740991:return 0;case 1:return B(n.booleanValue,t.booleanValue);case 2:return(function(o,l){const h=it(o.integerValue||o.doubleValue),f=it(l.integerValue||l.doubleValue);return h<f?-1:h>f?1:h===f?0:isNaN(h)?isNaN(f)?0:-1:1})(n,t);case 3:return Gi(n.timestampValue,t.timestampValue);case 4:return Gi(xn(n),xn(t));case 5:return Mr(n.stringValue,t.stringValue);case 6:return(function(o,l){const h=ge(o),f=ge(l);return h.compareTo(f)})(n.bytesValue,t.bytesValue);case 7:return(function(o,l){const h=o.split("/"),f=l.split("/");for(let p=0;p<h.length&&p<f.length;p++){const A=B(h[p],f[p]);if(A!==0)return A}return B(h.length,f.length)})(n.referenceValue,t.referenceValue);case 8:return(function(o,l){const h=B(it(o.latitude),it(l.latitude));return h!==0?h:B(it(o.longitude),it(l.longitude))})(n.geoPointValue,t.geoPointValue);case 9:return Hi(n.arrayValue,t.arrayValue);case 10:return(function(o,l){var V,b,O,L;const h=o.fields||{},f=l.fields||{},p=(V=h[xr])==null?void 0:V.arrayValue,A=(b=f[xr])==null?void 0:b.arrayValue,w=B(((O=p==null?void 0:p.values)==null?void 0:O.length)||0,((L=A==null?void 0:A.values)==null?void 0:L.length)||0);return w!==0?w:Hi(p,A)})(n.mapValue,t.mapValue);case 11:return(function(o,l){if(o===wn.mapValue&&l===wn.mapValue)return 0;if(o===wn.mapValue)return 1;if(l===wn.mapValue)return-1;const h=o.fields||{},f=Object.keys(h),p=l.fields||{},A=Object.keys(p);f.sort(),A.sort();for(let w=0;w<f.length&&w<A.length;++w){const V=Mr(f[w],A[w]);if(V!==0)return V;const b=_e(h[f[w]],p[A[w]]);if(b!==0)return b}return B(f.length,A.length)})(n.mapValue,t.mapValue);default:throw x(23264,{he:e})}}function Gi(n,t){if(typeof n=="string"&&typeof t=="string"&&n.length===t.length)return B(n,t);const e=se(n),s=se(t),i=B(e.seconds,s.seconds);return i!==0?i:B(e.nanos,s.nanos)}function Hi(n,t){const e=n.values||[],s=t.values||[];for(let i=0;i<e.length&&i<s.length;++i){const o=_e(e[i],s[i]);if(o)return o}return B(e.length,s.length)}function ye(n){return Lr(n)}function Lr(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(e){const s=se(e);return`time(${s.seconds},${s.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(e){return ge(e).toBase64()})(n.bytesValue):"referenceValue"in n?(function(e){return M.fromName(e).toString()})(n.referenceValue):"geoPointValue"in n?(function(e){return`geo(${e.latitude},${e.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(e){let s="[",i=!0;for(const o of e.values||[])i?i=!1:s+=",",s+=Lr(o);return s+"]"})(n.arrayValue):"mapValue"in n?(function(e){const s=Object.keys(e.fields||{}).sort();let i="{",o=!0;for(const l of s)o?o=!1:i+=",",i+=`${l}:${Lr(e.fields[l])}`;return i+"}"})(n.mapValue):x(61005,{value:n})}function Cn(n){switch(ie(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const t=ss(n);return t?16+Cn(t):16;case 5:return 2*n.stringValue.length;case 6:return ge(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(s){return(s.values||[]).reduce(((i,o)=>i+Cn(o)),0)})(n.arrayValue);case 10:case 11:return(function(s){let i=0;return Ae(s.fields,((o,l)=>{i+=o.length+Cn(l)})),i})(n.mapValue);default:throw x(13486,{value:n})}}function Fr(n){return!!n&&"integerValue"in n}function is(n){return!!n&&"arrayValue"in n}function bn(n){return!!n&&"mapValue"in n}function uc(n){var e,s;return((s=(((e=n==null?void 0:n.mapValue)==null?void 0:e.fields)||{})[Go])==null?void 0:s.stringValue)===Ho}function $e(n){if(n.geoPointValue)return{geoPointValue:{...n.geoPointValue}};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:{...n.timestampValue}};if(n.mapValue){const t={mapValue:{fields:{}}};return Ae(n.mapValue.fields,((e,s)=>t.mapValue.fields[e]=$e(s))),t}if(n.arrayValue){const t={arrayValue:{values:[]}};for(let e=0;e<(n.arrayValue.values||[]).length;++e)t.arrayValue.values[e]=$e(n.arrayValue.values[e]);return t}return{...n}}function cc(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===lc}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class It{constructor(t){this.value=t}static empty(){return new It({mapValue:{}})}field(t){if(t.isEmpty())return this.value;{let e=this.value;for(let s=0;s<t.length-1;++s)if(e=(e.mapValue.fields||{})[t.get(s)],!bn(e))return null;return e=(e.mapValue.fields||{})[t.lastSegment()],e||null}}set(t,e){this.getFieldsMap(t.popLast())[t.lastSegment()]=$e(e)}setAll(t){let e=ot.emptyPath(),s={},i=[];t.forEach(((l,h)=>{if(!e.isImmediateParentOf(h)){const f=this.getFieldsMap(e);this.applyChanges(f,s,i),s={},i=[],e=h.popLast()}l?s[h.lastSegment()]=$e(l):i.push(h.lastSegment())}));const o=this.getFieldsMap(e);this.applyChanges(o,s,i)}delete(t){const e=this.field(t.popLast());bn(e)&&e.mapValue.fields&&delete e.mapValue.fields[t.lastSegment()]}isEqual(t){return bt(this.value,t.value)}getFieldsMap(t){let e=this.value;e.mapValue.fields||(e.mapValue={fields:{}});for(let s=0;s<t.length;++s){let i=e.mapValue.fields[t.get(s)];bn(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},e.mapValue.fields[t.get(s)]=i),e=i}return e.mapValue.fields}applyChanges(t,e,s){Ae(e,((i,o)=>t[i]=o));for(const i of s)delete t[i]}clone(){return new It($e(this.value))}}function zo(n){const t=[];return Ae(n.fields,((e,s)=>{const i=new ot([e]);if(bn(s)){const o=zo(s.mapValue).fields;if(o.length===0)t.push(i);else for(const l of o)t.push(i.child(l))}else t.push(i)})),new Rt(t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class At{constructor(t,e,s,i,o,l,h){this.key=t,this.documentType=e,this.version=s,this.readTime=i,this.createTime=o,this.data=l,this.documentState=h}static newInvalidDocument(t){return new At(t,0,G.min(),G.min(),G.min(),It.empty(),0)}static newFoundDocument(t,e,s,i){return new At(t,1,e,G.min(),s,i,0)}static newNoDocument(t,e){return new At(t,2,e,G.min(),G.min(),It.empty(),0)}static newUnknownDocument(t,e){return new At(t,3,e,G.min(),G.min(),It.empty(),2)}convertToFoundDocument(t,e){return!this.createTime.isEqual(G.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=t),this.version=t,this.documentType=1,this.data=e,this.documentState=0,this}convertToNoDocument(t){return this.version=t,this.documentType=2,this.data=It.empty(),this.documentState=0,this}convertToUnknownDocument(t){return this.version=t,this.documentType=3,this.data=It.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=G.min(),this}setReadTime(t){return this.readTime=t,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(t){return t instanceof At&&this.key.isEqual(t.key)&&this.version.isEqual(t.version)&&this.documentType===t.documentType&&this.documentState===t.documentState&&this.data.isEqual(t.data)}mutableCopy(){return new At(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fn{constructor(t,e){this.position=t,this.inclusive=e}}function zi(n,t,e){let s=0;for(let i=0;i<n.position.length;i++){const o=t[i],l=n.position[i];if(o.field.isKeyField()?s=M.comparator(M.fromName(l.referenceValue),e.key):s=_e(l,e.data.field(o.field)),o.dir==="desc"&&(s*=-1),s!==0)break}return s}function Ki(n,t){if(n===null)return t===null;if(t===null||n.inclusive!==t.inclusive||n.position.length!==t.position.length)return!1;for(let e=0;e<n.position.length;e++)if(!bt(n.position[e],t.position[e]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Un{constructor(t,e="asc"){this.field=t,this.dir=e}}function hc(n,t){return n.dir===t.dir&&n.field.isEqual(t.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ko{}class rt extends Ko{constructor(t,e,s){super(),this.field=t,this.op=e,this.value=s}static create(t,e,s){return t.isKeyField()?e==="in"||e==="not-in"?this.createKeyFieldInFilter(t,e,s):new dc(t,e,s):e==="array-contains"?new gc(t,s):e==="in"?new _c(t,s):e==="not-in"?new yc(t,s):e==="array-contains-any"?new Ec(t,s):new rt(t,e,s)}static createKeyFieldInFilter(t,e,s){return e==="in"?new pc(t,s):new mc(t,s)}matches(t){const e=t.data.field(this.field);return this.op==="!="?e!==null&&e.nullValue===void 0&&this.matchesComparison(_e(e,this.value)):e!==null&&ie(this.value)===ie(e)&&this.matchesComparison(_e(e,this.value))}matchesComparison(t){switch(this.op){case"<":return t<0;case"<=":return t<=0;case"==":return t===0;case"!=":return t!==0;case">":return t>0;case">=":return t>=0;default:return x(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Gt extends Ko{constructor(t,e){super(),this.filters=t,this.op=e,this.Pe=null}static create(t,e){return new Gt(t,e)}matches(t){return Wo(this)?this.filters.find((e=>!e.matches(t)))===void 0:this.filters.find((e=>e.matches(t)))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce(((t,e)=>t.concat(e.getFlattenedFilters())),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function Wo(n){return n.op==="and"}function Qo(n){return fc(n)&&Wo(n)}function fc(n){for(const t of n.filters)if(t instanceof Gt)return!1;return!0}function Ur(n){if(n instanceof rt)return n.field.canonicalString()+n.op.toString()+ye(n.value);if(Qo(n))return n.filters.map((t=>Ur(t))).join(",");{const t=n.filters.map((e=>Ur(e))).join(",");return`${n.op}(${t})`}}function Xo(n,t){return n instanceof rt?(function(s,i){return i instanceof rt&&s.op===i.op&&s.field.isEqual(i.field)&&bt(s.value,i.value)})(n,t):n instanceof Gt?(function(s,i){return i instanceof Gt&&s.op===i.op&&s.filters.length===i.filters.length?s.filters.reduce(((o,l,h)=>o&&Xo(l,i.filters[h])),!0):!1})(n,t):void x(19439)}function Jo(n){return n instanceof rt?(function(e){return`${e.field.canonicalString()} ${e.op} ${ye(e.value)}`})(n):n instanceof Gt?(function(e){return e.op.toString()+" {"+e.getFilters().map(Jo).join(" ,")+"}"})(n):"Filter"}class dc extends rt{constructor(t,e,s){super(t,e,s),this.key=M.fromName(s.referenceValue)}matches(t){const e=M.comparator(t.key,this.key);return this.matchesComparison(e)}}class pc extends rt{constructor(t,e){super(t,"in",e),this.keys=Yo("in",e)}matches(t){return this.keys.some((e=>e.isEqual(t.key)))}}class mc extends rt{constructor(t,e){super(t,"not-in",e),this.keys=Yo("not-in",e)}matches(t){return!this.keys.some((e=>e.isEqual(t.key)))}}function Yo(n,t){var e;return(((e=t.arrayValue)==null?void 0:e.values)||[]).map((s=>M.fromName(s.referenceValue)))}class gc extends rt{constructor(t,e){super(t,"array-contains",e)}matches(t){const e=t.data.field(this.field);return is(e)&&Xe(e.arrayValue,this.value)}}class _c extends rt{constructor(t,e){super(t,"in",e)}matches(t){const e=t.data.field(this.field);return e!==null&&Xe(this.value.arrayValue,e)}}class yc extends rt{constructor(t,e){super(t,"not-in",e)}matches(t){if(Xe(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const e=t.data.field(this.field);return e!==null&&e.nullValue===void 0&&!Xe(this.value.arrayValue,e)}}class Ec extends rt{constructor(t,e){super(t,"array-contains-any",e)}matches(t){const e=t.data.field(this.field);return!(!is(e)||!e.arrayValue.values)&&e.arrayValue.values.some((s=>Xe(this.value.arrayValue,s)))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tc{constructor(t,e=null,s=[],i=[],o=null,l=null,h=null){this.path=t,this.collectionGroup=e,this.orderBy=s,this.filters=i,this.limit=o,this.startAt=l,this.endAt=h,this.Te=null}}function Wi(n,t=null,e=[],s=[],i=null,o=null,l=null){return new Tc(n,t,e,s,i,o,l)}function os(n){const t=$(n);if(t.Te===null){let e=t.path.canonicalString();t.collectionGroup!==null&&(e+="|cg:"+t.collectionGroup),e+="|f:",e+=t.filters.map((s=>Ur(s))).join(","),e+="|ob:",e+=t.orderBy.map((s=>(function(o){return o.field.canonicalString()+o.dir})(s))).join(","),ns(t.limit)||(e+="|l:",e+=t.limit),t.startAt&&(e+="|lb:",e+=t.startAt.inclusive?"b:":"a:",e+=t.startAt.position.map((s=>ye(s))).join(",")),t.endAt&&(e+="|ub:",e+=t.endAt.inclusive?"a:":"b:",e+=t.endAt.position.map((s=>ye(s))).join(",")),t.Te=e}return t.Te}function as(n,t){if(n.limit!==t.limit||n.orderBy.length!==t.orderBy.length)return!1;for(let e=0;e<n.orderBy.length;e++)if(!hc(n.orderBy[e],t.orderBy[e]))return!1;if(n.filters.length!==t.filters.length)return!1;for(let e=0;e<n.filters.length;e++)if(!Xo(n.filters[e],t.filters[e]))return!1;return n.collectionGroup===t.collectionGroup&&!!n.path.isEqual(t.path)&&!!Ki(n.startAt,t.startAt)&&Ki(n.endAt,t.endAt)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hn{constructor(t,e=null,s=[],i=[],o=null,l="F",h=null,f=null){this.path=t,this.collectionGroup=e,this.explicitOrderBy=s,this.filters=i,this.limit=o,this.limitType=l,this.startAt=h,this.endAt=f,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}}function vc(n,t,e,s,i,o,l,h){return new Hn(n,t,e,s,i,o,l,h)}function Ac(n){return new Hn(n)}function Qi(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Ic(n){return n.collectionGroup!==null}function qe(n){const t=$(n);if(t.Ie===null){t.Ie=[];const e=new Set;for(const o of t.explicitOrderBy)t.Ie.push(o),e.add(o.field.canonicalString());const s=t.explicitOrderBy.length>0?t.explicitOrderBy[t.explicitOrderBy.length-1].dir:"asc";(function(l){let h=new at(ot.comparator);return l.filters.forEach((f=>{f.getFlattenedFilters().forEach((p=>{p.isInequality()&&(h=h.add(p.field))}))})),h})(t).forEach((o=>{e.has(o.canonicalString())||o.isKeyField()||t.Ie.push(new Un(o,s))})),e.has(ot.keyField().canonicalString())||t.Ie.push(new Un(ot.keyField(),s))}return t.Ie}function ee(n){const t=$(n);return t.Ee||(t.Ee=wc(t,qe(n))),t.Ee}function wc(n,t){if(n.limitType==="F")return Wi(n.path,n.collectionGroup,t,n.filters,n.limit,n.startAt,n.endAt);{t=t.map((i=>{const o=i.dir==="desc"?"asc":"desc";return new Un(i.field,o)}));const e=n.endAt?new Fn(n.endAt.position,n.endAt.inclusive):null,s=n.startAt?new Fn(n.startAt.position,n.startAt.inclusive):null;return Wi(n.path,n.collectionGroup,t,n.filters,n.limit,e,s)}}function Br(n,t,e){return new Hn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),t,e,n.startAt,n.endAt)}function Zo(n,t){return as(ee(n),ee(t))&&n.limitType===t.limitType}function ta(n){return`${os(ee(n))}|lt:${n.limitType}`}function Ue(n){return`Query(target=${(function(e){let s=e.path.canonicalString();return e.collectionGroup!==null&&(s+=" collectionGroup="+e.collectionGroup),e.filters.length>0&&(s+=`, filters: [${e.filters.map((i=>Jo(i))).join(", ")}]`),ns(e.limit)||(s+=", limit: "+e.limit),e.orderBy.length>0&&(s+=`, orderBy: [${e.orderBy.map((i=>(function(l){return`${l.field.canonicalString()} (${l.dir})`})(i))).join(", ")}]`),e.startAt&&(s+=", startAt: ",s+=e.startAt.inclusive?"b:":"a:",s+=e.startAt.position.map((i=>ye(i))).join(",")),e.endAt&&(s+=", endAt: ",s+=e.endAt.inclusive?"a:":"b:",s+=e.endAt.position.map((i=>ye(i))).join(",")),`Target(${s})`})(ee(n))}; limitType=${n.limitType})`}function ls(n,t){return t.isFoundDocument()&&(function(s,i){const o=i.key.path;return s.collectionGroup!==null?i.key.hasCollectionId(s.collectionGroup)&&s.path.isPrefixOf(o):M.isDocumentKey(s.path)?s.path.isEqual(o):s.path.isImmediateParentOf(o)})(n,t)&&(function(s,i){for(const o of qe(s))if(!o.field.isKeyField()&&i.data.field(o.field)===null)return!1;return!0})(n,t)&&(function(s,i){for(const o of s.filters)if(!o.matches(i))return!1;return!0})(n,t)&&(function(s,i){return!(s.startAt&&!(function(l,h,f){const p=zi(l,h,f);return l.inclusive?p<=0:p<0})(s.startAt,qe(s),i)||s.endAt&&!(function(l,h,f){const p=zi(l,h,f);return l.inclusive?p>=0:p>0})(s.endAt,qe(s),i))})(n,t)}function Rc(n){return(t,e)=>{let s=!1;for(const i of qe(n)){const o=Sc(i,t,e);if(o!==0)return o;s=s||i.field.isKeyField()}return 0}}function Sc(n,t,e){const s=n.field.isKeyField()?M.comparator(t.key,e.key):(function(o,l,h){const f=l.data.field(o),p=h.data.field(o);return f!==null&&p!==null?_e(f,p):x(42886)})(n.field,t,e);switch(n.dir){case"asc":return s;case"desc":return-1*s;default:return x(19790,{direction:n.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oe{constructor(t,e){this.mapKeyFn=t,this.equalsFn=e,this.inner={},this.innerSize=0}get(t){const e=this.mapKeyFn(t),s=this.inner[e];if(s!==void 0){for(const[i,o]of s)if(this.equalsFn(i,t))return o}}has(t){return this.get(t)!==void 0}set(t,e){const s=this.mapKeyFn(t),i=this.inner[s];if(i===void 0)return this.inner[s]=[[t,e]],void this.innerSize++;for(let o=0;o<i.length;o++)if(this.equalsFn(i[o][0],t))return void(i[o]=[t,e]);i.push([t,e]),this.innerSize++}delete(t){const e=this.mapKeyFn(t),s=this.inner[e];if(s===void 0)return!1;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],t))return s.length===1?delete this.inner[e]:s.splice(i,1),this.innerSize--,!0;return!1}forEach(t){Ae(this.inner,((e,s)=>{for(const[i,o]of s)t(i,o)}))}isEmpty(){return Uo(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pc=new Et(M.comparator);function Bn(){return Pc}const ea=new Et(M.comparator);function Rn(...n){let t=ea;for(const e of n)t=t.insert(e.key,e);return t}function na(n){let t=ea;return n.forEach(((e,s)=>t=t.insert(e,s.overlayedDocument))),t}function Zt(){return Ge()}function ra(){return Ge()}function Ge(){return new oe((n=>n.toString()),((n,t)=>n.isEqual(t)))}const Vc=new Et(M.comparator),Cc=new at(M.comparator);function ht(...n){let t=Cc;for(const e of n)t=t.add(e);return t}const bc=new at(B);function Dc(){return bc}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function us(n,t){if(n.useProto3Json){if(isNaN(t))return{doubleValue:"NaN"};if(t===1/0)return{doubleValue:"Infinity"};if(t===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:kn(t)?"-0":t}}function sa(n){return{integerValue:""+n}}function Nc(n,t){return nc(t)?sa(t):us(n,t)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zn{constructor(){this._=void 0}}function Oc(n,t,e){return n instanceof Je?(function(i,o){const l={fields:{[jo]:{stringValue:Bo},[qo]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return o&&rs(o)&&(o=ss(o)),o&&(l.fields[$o]=o),{mapValue:l}})(e,t):n instanceof Ye?oa(n,t):n instanceof Ze?aa(n,t):(function(i,o){const l=ia(i,o),h=Xi(l)+Xi(i.Ae);return Fr(l)&&Fr(i.Ae)?sa(h):us(i.serializer,h)})(n,t)}function Mc(n,t,e){return n instanceof Ye?oa(n,t):n instanceof Ze?aa(n,t):e}function ia(n,t){return n instanceof jn?(function(s){return Fr(s)||(function(o){return!!o&&"doubleValue"in o})(s)})(t)?t:{integerValue:0}:null}class Je extends zn{}class Ye extends zn{constructor(t){super(),this.elements=t}}function oa(n,t){const e=la(t);for(const s of n.elements)e.some((i=>bt(i,s)))||e.push(s);return{arrayValue:{values:e}}}class Ze extends zn{constructor(t){super(),this.elements=t}}function aa(n,t){let e=la(t);for(const s of n.elements)e=e.filter((i=>!bt(i,s)));return{arrayValue:{values:e}}}class jn extends zn{constructor(t,e){super(),this.serializer=t,this.Ae=e}}function Xi(n){return it(n.integerValue||n.doubleValue)}function la(n){return is(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kc{constructor(t,e){this.field=t,this.transform=e}}function xc(n,t){return n.field.isEqual(t.field)&&(function(s,i){return s instanceof Ye&&i instanceof Ye||s instanceof Ze&&i instanceof Ze?me(s.elements,i.elements,bt):s instanceof jn&&i instanceof jn?bt(s.Ae,i.Ae):s instanceof Je&&i instanceof Je})(n.transform,t.transform)}class Lc{constructor(t,e){this.version=t,this.transformResults=e}}class Dt{constructor(t,e){this.updateTime=t,this.exists=e}static none(){return new Dt}static exists(t){return new Dt(void 0,t)}static updateTime(t){return new Dt(t)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(t){return this.exists===t.exists&&(this.updateTime?!!t.updateTime&&this.updateTime.isEqual(t.updateTime):!t.updateTime)}}function Dn(n,t){return n.updateTime!==void 0?t.isFoundDocument()&&t.version.isEqual(n.updateTime):n.exists===void 0||n.exists===t.isFoundDocument()}class Kn{}function ua(n,t){if(!n.hasLocalMutations||t&&t.fields.length===0)return null;if(t===null)return n.isNoDocument()?new ha(n.key,Dt.none()):new nn(n.key,n.data,Dt.none());{const e=n.data,s=It.empty();let i=new at(ot.comparator);for(let o of t.fields)if(!i.has(o)){let l=e.field(o);l===null&&o.length>1&&(o=o.popLast(),l=e.field(o)),l===null?s.delete(o):s.set(o,l),i=i.add(o)}return new ae(n.key,s,new Rt(i.toArray()),Dt.none())}}function Fc(n,t,e){n instanceof nn?(function(i,o,l){const h=i.value.clone(),f=Yi(i.fieldTransforms,o,l.transformResults);h.setAll(f),o.convertToFoundDocument(l.version,h).setHasCommittedMutations()})(n,t,e):n instanceof ae?(function(i,o,l){if(!Dn(i.precondition,o))return void o.convertToUnknownDocument(l.version);const h=Yi(i.fieldTransforms,o,l.transformResults),f=o.data;f.setAll(ca(i)),f.setAll(h),o.convertToFoundDocument(l.version,f).setHasCommittedMutations()})(n,t,e):(function(i,o,l){o.convertToNoDocument(l.version).setHasCommittedMutations()})(0,t,e)}function He(n,t,e,s){return n instanceof nn?(function(o,l,h,f){if(!Dn(o.precondition,l))return h;const p=o.value.clone(),A=Zi(o.fieldTransforms,f,l);return p.setAll(A),l.convertToFoundDocument(l.version,p).setHasLocalMutations(),null})(n,t,e,s):n instanceof ae?(function(o,l,h,f){if(!Dn(o.precondition,l))return h;const p=Zi(o.fieldTransforms,f,l),A=l.data;return A.setAll(ca(o)),A.setAll(p),l.convertToFoundDocument(l.version,A).setHasLocalMutations(),h===null?null:h.unionWith(o.fieldMask.fields).unionWith(o.fieldTransforms.map((w=>w.field)))})(n,t,e,s):(function(o,l,h){return Dn(o.precondition,l)?(l.convertToNoDocument(l.version).setHasLocalMutations(),null):h})(n,t,e)}function Uc(n,t){let e=null;for(const s of n.fieldTransforms){const i=t.data.field(s.field),o=ia(s.transform,i||null);o!=null&&(e===null&&(e=It.empty()),e.set(s.field,o))}return e||null}function Ji(n,t){return n.type===t.type&&!!n.key.isEqual(t.key)&&!!n.precondition.isEqual(t.precondition)&&!!(function(s,i){return s===void 0&&i===void 0||!(!s||!i)&&me(s,i,((o,l)=>xc(o,l)))})(n.fieldTransforms,t.fieldTransforms)&&(n.type===0?n.value.isEqual(t.value):n.type!==1||n.data.isEqual(t.data)&&n.fieldMask.isEqual(t.fieldMask))}class nn extends Kn{constructor(t,e,s,i=[]){super(),this.key=t,this.value=e,this.precondition=s,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class ae extends Kn{constructor(t,e,s,i,o=[]){super(),this.key=t,this.data=e,this.fieldMask=s,this.precondition=i,this.fieldTransforms=o,this.type=1}getFieldMask(){return this.fieldMask}}function ca(n){const t=new Map;return n.fieldMask.fields.forEach((e=>{if(!e.isEmpty()){const s=n.data.field(e);t.set(e,s)}})),t}function Yi(n,t,e){const s=new Map;Q(n.length===e.length,32656,{Re:e.length,Ve:n.length});for(let i=0;i<e.length;i++){const o=n[i],l=o.transform,h=t.data.field(o.field);s.set(o.field,Mc(l,h,e[i]))}return s}function Zi(n,t,e){const s=new Map;for(const i of n){const o=i.transform,l=e.data.field(i.field);s.set(i.field,Oc(o,l,t))}return s}class ha extends Kn{constructor(t,e){super(),this.key=t,this.precondition=e,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Bc extends Kn{constructor(t,e){super(),this.key=t,this.precondition=e,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jc{constructor(t,e,s,i){this.batchId=t,this.localWriteTime=e,this.baseMutations=s,this.mutations=i}applyToRemoteDocument(t,e){const s=e.mutationResults;for(let i=0;i<this.mutations.length;i++){const o=this.mutations[i];o.key.isEqual(t.key)&&Fc(o,t,s[i])}}applyToLocalView(t,e){for(const s of this.baseMutations)s.key.isEqual(t.key)&&(e=He(s,t,e,this.localWriteTime));for(const s of this.mutations)s.key.isEqual(t.key)&&(e=He(s,t,e,this.localWriteTime));return e}applyToLocalDocumentSet(t,e){const s=ra();return this.mutations.forEach((i=>{const o=t.get(i.key),l=o.overlayedDocument;let h=this.applyToLocalView(l,o.mutatedFields);h=e.has(i.key)?null:h;const f=ua(l,h);f!==null&&s.set(i.key,f),l.isValidDocument()||l.convertToNoDocument(G.min())})),s}keys(){return this.mutations.reduce(((t,e)=>t.add(e.key)),ht())}isEqual(t){return this.batchId===t.batchId&&me(this.mutations,t.mutations,((e,s)=>Ji(e,s)))&&me(this.baseMutations,t.baseMutations,((e,s)=>Ji(e,s)))}}class cs{constructor(t,e,s,i){this.batch=t,this.commitVersion=e,this.mutationResults=s,this.docVersions=i}static from(t,e,s){Q(t.mutations.length===s.length,58842,{me:t.mutations.length,fe:s.length});let i=(function(){return Vc})();const o=t.mutations;for(let l=0;l<o.length;l++)i=i.insert(o[l].key,s[l].version);return new cs(t,e,s,i)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $c{constructor(t,e){this.largestBatchId=t,this.mutation=e}getKey(){return this.mutation.key}isEqual(t){return t!==null&&this.mutation===t.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var J,F;function qc(n){switch(n){case S.OK:return x(64938);case S.CANCELLED:case S.UNKNOWN:case S.DEADLINE_EXCEEDED:case S.RESOURCE_EXHAUSTED:case S.INTERNAL:case S.UNAVAILABLE:case S.UNAUTHENTICATED:return!1;case S.INVALID_ARGUMENT:case S.NOT_FOUND:case S.ALREADY_EXISTS:case S.PERMISSION_DENIED:case S.FAILED_PRECONDITION:case S.ABORTED:case S.OUT_OF_RANGE:case S.UNIMPLEMENTED:case S.DATA_LOSS:return!0;default:return x(15467,{code:n})}}function Gc(n){if(n===void 0)return re("GRPC error has no .code"),S.UNKNOWN;switch(n){case J.OK:return S.OK;case J.CANCELLED:return S.CANCELLED;case J.UNKNOWN:return S.UNKNOWN;case J.DEADLINE_EXCEEDED:return S.DEADLINE_EXCEEDED;case J.RESOURCE_EXHAUSTED:return S.RESOURCE_EXHAUSTED;case J.INTERNAL:return S.INTERNAL;case J.UNAVAILABLE:return S.UNAVAILABLE;case J.UNAUTHENTICATED:return S.UNAUTHENTICATED;case J.INVALID_ARGUMENT:return S.INVALID_ARGUMENT;case J.NOT_FOUND:return S.NOT_FOUND;case J.ALREADY_EXISTS:return S.ALREADY_EXISTS;case J.PERMISSION_DENIED:return S.PERMISSION_DENIED;case J.FAILED_PRECONDITION:return S.FAILED_PRECONDITION;case J.ABORTED:return S.ABORTED;case J.OUT_OF_RANGE:return S.OUT_OF_RANGE;case J.UNIMPLEMENTED:return S.UNIMPLEMENTED;case J.DATA_LOSS:return S.DATA_LOSS;default:return x(39323,{code:n})}}(F=J||(J={}))[F.OK=0]="OK",F[F.CANCELLED=1]="CANCELLED",F[F.UNKNOWN=2]="UNKNOWN",F[F.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",F[F.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",F[F.NOT_FOUND=5]="NOT_FOUND",F[F.ALREADY_EXISTS=6]="ALREADY_EXISTS",F[F.PERMISSION_DENIED=7]="PERMISSION_DENIED",F[F.UNAUTHENTICATED=16]="UNAUTHENTICATED",F[F.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",F[F.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",F[F.ABORTED=10]="ABORTED",F[F.OUT_OF_RANGE=11]="OUT_OF_RANGE",F[F.UNIMPLEMENTED=12]="UNIMPLEMENTED",F[F.INTERNAL=13]="INTERNAL",F[F.UNAVAILABLE=14]="UNAVAILABLE",F[F.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */new Wr([4294967295,4294967295],0);class Hc{constructor(t,e){this.databaseId=t,this.useProto3Json=e}}function jr(n,t){return n.useProto3Json?`${new Date(1e3*t.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+t.nanoseconds).slice(-9)}Z`:{seconds:""+t.seconds,nanos:t.nanoseconds}}function zc(n,t){return n.useProto3Json?t.toBase64():t.toUint8Array()}function Kc(n,t){return jr(n,t.toTimestamp())}function de(n){return Q(!!n,49232),G.fromTimestamp((function(e){const s=se(e);return new H(s.seconds,s.nanos)})(n))}function fa(n,t){return $r(n,t).canonicalString()}function $r(n,t){const e=(function(i){return new z(["projects",i.projectId,"databases",i.database])})(n).child("documents");return t===void 0?e:e.child(t)}function Wc(n){const t=z.fromString(n);return Q(nh(t),10190,{key:t.toString()}),t}function qr(n,t){return fa(n.databaseId,t.path)}function Qc(n){const t=Wc(n);return t.length===4?z.emptyPath():Jc(t)}function Xc(n){return new z(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Jc(n){return Q(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function to(n,t,e){return{name:qr(n,t),fields:e.value.mapValue.fields}}function Yc(n,t){let e;if(t instanceof nn)e={update:to(n,t.key,t.value)};else if(t instanceof ha)e={delete:qr(n,t.key)};else if(t instanceof ae)e={update:to(n,t.key,t.data),updateMask:eh(t.fieldMask)};else{if(!(t instanceof Bc))return x(16599,{Vt:t.type});e={verify:qr(n,t.key)}}return t.fieldTransforms.length>0&&(e.updateTransforms=t.fieldTransforms.map((s=>(function(o,l){const h=l.transform;if(h instanceof Je)return{fieldPath:l.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(h instanceof Ye)return{fieldPath:l.field.canonicalString(),appendMissingElements:{values:h.elements}};if(h instanceof Ze)return{fieldPath:l.field.canonicalString(),removeAllFromArray:{values:h.elements}};if(h instanceof jn)return{fieldPath:l.field.canonicalString(),increment:h.Ae};throw x(20930,{transform:l.transform})})(0,s)))),t.precondition.isNone||(e.currentDocument=(function(i,o){return o.updateTime!==void 0?{updateTime:Kc(i,o.updateTime)}:o.exists!==void 0?{exists:o.exists}:x(27497)})(n,t.precondition)),e}function Zc(n,t){return n&&n.length>0?(Q(t!==void 0,14353),n.map((e=>(function(i,o){let l=i.updateTime?de(i.updateTime):de(o);return l.isEqual(G.min())&&(l=de(o)),new Lc(l,i.transformResults||[])})(e,t)))):[]}function th(n){let t=Qc(n.parent);const e=n.structuredQuery,s=e.from?e.from.length:0;let i=null;if(s>0){Q(s===1,65062);const A=e.from[0];A.allDescendants?i=A.collectionId:t=t.child(A.collectionId)}let o=[];e.where&&(o=(function(w){const V=da(w);return V instanceof Gt&&Qo(V)?V.getFilters():[V]})(e.where));let l=[];e.orderBy&&(l=(function(w){return w.map((V=>(function(O){return new Un(fe(O.field),(function(N){switch(N){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(O.direction))})(V)))})(e.orderBy));let h=null;e.limit&&(h=(function(w){let V;return V=typeof w=="object"?w.value:w,ns(V)?null:V})(e.limit));let f=null;e.startAt&&(f=(function(w){const V=!!w.before,b=w.values||[];return new Fn(b,V)})(e.startAt));let p=null;return e.endAt&&(p=(function(w){const V=!w.before,b=w.values||[];return new Fn(b,V)})(e.endAt)),vc(t,i,l,o,h,"F",f,p)}function da(n){return n.unaryFilter!==void 0?(function(e){switch(e.unaryFilter.op){case"IS_NAN":const s=fe(e.unaryFilter.field);return rt.create(s,"==",{doubleValue:NaN});case"IS_NULL":const i=fe(e.unaryFilter.field);return rt.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const o=fe(e.unaryFilter.field);return rt.create(o,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const l=fe(e.unaryFilter.field);return rt.create(l,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return x(61313);default:return x(60726)}})(n):n.fieldFilter!==void 0?(function(e){return rt.create(fe(e.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return x(58110);default:return x(50506)}})(e.fieldFilter.op),e.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(e){return Gt.create(e.compositeFilter.filters.map((s=>da(s))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return x(1026)}})(e.compositeFilter.op))})(n):x(30097,{filter:n})}function fe(n){return ot.fromServerFormat(n.fieldPath)}function eh(n){const t=[];return n.fields.forEach((e=>t.push(e.canonicalString()))),{fieldPaths:t}}function nh(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rh{constructor(t){this.yt=t}}function sh(n){const t=th({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Br(t,t.limit,"L"):t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ih{constructor(){this.Cn=new oh}addToCollectionParentIndex(t,e){return this.Cn.add(e),R.resolve()}getCollectionParents(t,e){return R.resolve(this.Cn.getEntries(e))}addFieldIndex(t,e){return R.resolve()}deleteFieldIndex(t,e){return R.resolve()}deleteAllFieldIndexes(t){return R.resolve()}createTargetIndexes(t,e){return R.resolve()}getDocumentsMatchingTarget(t,e){return R.resolve(null)}getIndexType(t,e){return R.resolve(0)}getFieldIndexes(t,e){return R.resolve([])}getNextCollectionGroupToUpdate(t){return R.resolve(null)}getMinOffset(t,e){return R.resolve(qt.min())}getMinOffsetFromCollectionGroup(t,e){return R.resolve(qt.min())}updateCollectionGroup(t,e,s){return R.resolve()}updateIndexEntries(t,e){return R.resolve()}}class oh{constructor(){this.index={}}add(t){const e=t.lastSegment(),s=t.popLast(),i=this.index[e]||new at(z.comparator),o=!i.has(s);return this.index[e]=i.add(s),o}has(t){const e=t.lastSegment(),s=t.popLast(),i=this.index[e];return i&&i.has(s)}getEntries(t){return(this.index[t]||new at(z.comparator)).toArray()}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const eo={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},pa=41943040;class yt{static withCacheSize(t){return new yt(t,yt.DEFAULT_COLLECTION_PERCENTILE,yt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(t,e,s){this.cacheSizeCollectionThreshold=t,this.percentileToCollect=e,this.maximumSequenceNumbersToCollect=s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */yt.DEFAULT_COLLECTION_PERCENTILE=10,yt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,yt.DEFAULT=new yt(pa,yt.DEFAULT_COLLECTION_PERCENTILE,yt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),yt.DISABLED=new yt(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ee{constructor(t){this.ar=t}next(){return this.ar+=2,this.ar}static ur(){return new Ee(0)}static cr(){return new Ee(-1)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const no="LruGarbageCollector",ah=1048576;function ro([n,t],[e,s]){const i=B(n,e);return i===0?B(t,s):i}class lh{constructor(t){this.Ir=t,this.buffer=new at(ro),this.Er=0}dr(){return++this.Er}Ar(t){const e=[t,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(e);else{const s=this.buffer.last();ro(e,s)<0&&(this.buffer=this.buffer.delete(s).add(e))}}get maxValue(){return this.buffer.last()[0]}}class uh{constructor(t,e,s){this.garbageCollector=t,this.asyncQueue=e,this.localStore=s,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(t){C(no,`Garbage collection scheduled in ${t}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",t,(async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(e){en(e)?C(no,"Ignoring IndexedDB error during garbage collection: ",e):await Zr(e)}await this.Vr(3e5)}))}}class ch{constructor(t,e){this.mr=t,this.params=e}calculateTargetCount(t,e){return this.mr.gr(t).next((s=>Math.floor(e/100*s)))}nthSequenceNumber(t,e){if(e===0)return R.resolve(ts.ce);const s=new lh(e);return this.mr.forEachTarget(t,(i=>s.Ar(i.sequenceNumber))).next((()=>this.mr.pr(t,(i=>s.Ar(i))))).next((()=>s.maxValue))}removeTargets(t,e,s){return this.mr.removeTargets(t,e,s)}removeOrphanedDocuments(t,e){return this.mr.removeOrphanedDocuments(t,e)}collect(t,e){return this.params.cacheSizeCollectionThreshold===-1?(C("LruGarbageCollector","Garbage collection skipped; disabled"),R.resolve(eo)):this.getCacheSize(t).next((s=>s<this.params.cacheSizeCollectionThreshold?(C("LruGarbageCollector",`Garbage collection skipped; Cache size ${s} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),eo):this.yr(t,e)))}getCacheSize(t){return this.mr.getCacheSize(t)}yr(t,e){let s,i,o,l,h,f,p;const A=Date.now();return this.calculateTargetCount(t,this.params.percentileToCollect).next((w=>(w>this.params.maximumSequenceNumbersToCollect?(C("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${w}`),i=this.params.maximumSequenceNumbersToCollect):i=w,l=Date.now(),this.nthSequenceNumber(t,i)))).next((w=>(s=w,h=Date.now(),this.removeTargets(t,s,e)))).next((w=>(o=w,f=Date.now(),this.removeOrphanedDocuments(t,s)))).next((w=>(p=Date.now(),he()<=U.DEBUG&&C("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${l-A}ms
	Determined least recently used ${i} in `+(h-l)+`ms
	Removed ${o} targets in `+(f-h)+`ms
	Removed ${w} documents in `+(p-f)+`ms
Total Duration: ${p-A}ms`),R.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:o,documentsRemoved:w}))))}}function hh(n,t){return new ch(n,t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fh{constructor(){this.changes=new oe((t=>t.toString()),((t,e)=>t.isEqual(e))),this.changesApplied=!1}addEntry(t){this.assertNotApplied(),this.changes.set(t.key,t)}removeEntry(t,e){this.assertNotApplied(),this.changes.set(t,At.newInvalidDocument(t).setReadTime(e))}getEntry(t,e){this.assertNotApplied();const s=this.changes.get(e);return s!==void 0?R.resolve(s):this.getFromCache(t,e)}getEntries(t,e){return this.getAllFromCache(t,e)}apply(t){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(t)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dh{constructor(t,e){this.overlayedDocument=t,this.mutatedFields=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ph{constructor(t,e,s,i){this.remoteDocumentCache=t,this.mutationQueue=e,this.documentOverlayCache=s,this.indexManager=i}getDocument(t,e){let s=null;return this.documentOverlayCache.getOverlay(t,e).next((i=>(s=i,this.remoteDocumentCache.getEntry(t,e)))).next((i=>(s!==null&&He(s.mutation,i,Rt.empty(),H.now()),i)))}getDocuments(t,e){return this.remoteDocumentCache.getEntries(t,e).next((s=>this.getLocalViewOfDocuments(t,s,ht()).next((()=>s))))}getLocalViewOfDocuments(t,e,s=ht()){const i=Zt();return this.populateOverlays(t,i,e).next((()=>this.computeViews(t,e,i,s).next((o=>{let l=Rn();return o.forEach(((h,f)=>{l=l.insert(h,f.overlayedDocument)})),l}))))}getOverlayedDocuments(t,e){const s=Zt();return this.populateOverlays(t,s,e).next((()=>this.computeViews(t,e,s,ht())))}populateOverlays(t,e,s){const i=[];return s.forEach((o=>{e.has(o)||i.push(o)})),this.documentOverlayCache.getOverlays(t,i).next((o=>{o.forEach(((l,h)=>{e.set(l,h)}))}))}computeViews(t,e,s,i){let o=Bn();const l=Ge(),h=(function(){return Ge()})();return e.forEach(((f,p)=>{const A=s.get(p.key);i.has(p.key)&&(A===void 0||A.mutation instanceof ae)?o=o.insert(p.key,p):A!==void 0?(l.set(p.key,A.mutation.getFieldMask()),He(A.mutation,p,A.mutation.getFieldMask(),H.now())):l.set(p.key,Rt.empty())})),this.recalculateAndSaveOverlays(t,o).next((f=>(f.forEach(((p,A)=>l.set(p,A))),e.forEach(((p,A)=>h.set(p,new dh(A,l.get(p)??null)))),h)))}recalculateAndSaveOverlays(t,e){const s=Ge();let i=new Et(((l,h)=>l-h)),o=ht();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(t,e).next((l=>{for(const h of l)h.keys().forEach((f=>{const p=e.get(f);if(p===null)return;let A=s.get(f)||Rt.empty();A=h.applyToLocalView(p,A),s.set(f,A);const w=(i.get(h.batchId)||ht()).add(f);i=i.insert(h.batchId,w)}))})).next((()=>{const l=[],h=i.getReverseIterator();for(;h.hasNext();){const f=h.getNext(),p=f.key,A=f.value,w=ra();A.forEach((V=>{if(!o.has(V)){const b=ua(e.get(V),s.get(V));b!==null&&w.set(V,b),o=o.add(V)}})),l.push(this.documentOverlayCache.saveOverlays(t,p,w))}return R.waitFor(l)})).next((()=>s))}recalculateAndSaveOverlaysForDocumentKeys(t,e){return this.remoteDocumentCache.getEntries(t,e).next((s=>this.recalculateAndSaveOverlays(t,s)))}getDocumentsMatchingQuery(t,e,s,i){return(function(l){return M.isDocumentKey(l.path)&&l.collectionGroup===null&&l.filters.length===0})(e)?this.getDocumentsMatchingDocumentQuery(t,e.path):Ic(e)?this.getDocumentsMatchingCollectionGroupQuery(t,e,s,i):this.getDocumentsMatchingCollectionQuery(t,e,s,i)}getNextDocuments(t,e,s,i){return this.remoteDocumentCache.getAllFromCollectionGroup(t,e,s,i).next((o=>{const l=i-o.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(t,e,s.largestBatchId,i-o.size):R.resolve(Zt());let h=Qe,f=o;return l.next((p=>R.forEach(p,((A,w)=>(h<w.largestBatchId&&(h=w.largestBatchId),o.get(A)?R.resolve():this.remoteDocumentCache.getEntry(t,A).next((V=>{f=f.insert(A,V)}))))).next((()=>this.populateOverlays(t,p,o))).next((()=>this.computeViews(t,f,p,ht()))).next((A=>({batchId:h,changes:na(A)})))))}))}getDocumentsMatchingDocumentQuery(t,e){return this.getDocument(t,new M(e)).next((s=>{let i=Rn();return s.isFoundDocument()&&(i=i.insert(s.key,s)),i}))}getDocumentsMatchingCollectionGroupQuery(t,e,s,i){const o=e.collectionGroup;let l=Rn();return this.indexManager.getCollectionParents(t,o).next((h=>R.forEach(h,(f=>{const p=(function(w,V){return new Hn(V,null,w.explicitOrderBy.slice(),w.filters.slice(),w.limit,w.limitType,w.startAt,w.endAt)})(e,f.child(o));return this.getDocumentsMatchingCollectionQuery(t,p,s,i).next((A=>{A.forEach(((w,V)=>{l=l.insert(w,V)}))}))})).next((()=>l))))}getDocumentsMatchingCollectionQuery(t,e,s,i){let o;return this.documentOverlayCache.getOverlaysForCollection(t,e.path,s.largestBatchId).next((l=>(o=l,this.remoteDocumentCache.getDocumentsMatchingQuery(t,e,s,o,i)))).next((l=>{o.forEach(((f,p)=>{const A=p.getKey();l.get(A)===null&&(l=l.insert(A,At.newInvalidDocument(A)))}));let h=Rn();return l.forEach(((f,p)=>{const A=o.get(f);A!==void 0&&He(A.mutation,p,Rt.empty(),H.now()),ls(e,p)&&(h=h.insert(f,p))})),h}))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mh{constructor(t){this.serializer=t,this.Lr=new Map,this.kr=new Map}getBundleMetadata(t,e){return R.resolve(this.Lr.get(e))}saveBundleMetadata(t,e){return this.Lr.set(e.id,(function(i){return{id:i.id,version:i.version,createTime:de(i.createTime)}})(e)),R.resolve()}getNamedQuery(t,e){return R.resolve(this.kr.get(e))}saveNamedQuery(t,e){return this.kr.set(e.name,(function(i){return{name:i.name,query:sh(i.bundledQuery),readTime:de(i.readTime)}})(e)),R.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gh{constructor(){this.overlays=new Et(M.comparator),this.qr=new Map}getOverlay(t,e){return R.resolve(this.overlays.get(e))}getOverlays(t,e){const s=Zt();return R.forEach(e,(i=>this.getOverlay(t,i).next((o=>{o!==null&&s.set(i,o)})))).next((()=>s))}saveOverlays(t,e,s){return s.forEach(((i,o)=>{this.St(t,e,o)})),R.resolve()}removeOverlaysForBatchId(t,e,s){const i=this.qr.get(s);return i!==void 0&&(i.forEach((o=>this.overlays=this.overlays.remove(o))),this.qr.delete(s)),R.resolve()}getOverlaysForCollection(t,e,s){const i=Zt(),o=e.length+1,l=new M(e.child("")),h=this.overlays.getIteratorFrom(l);for(;h.hasNext();){const f=h.getNext().value,p=f.getKey();if(!e.isPrefixOf(p.path))break;p.path.length===o&&f.largestBatchId>s&&i.set(f.getKey(),f)}return R.resolve(i)}getOverlaysForCollectionGroup(t,e,s,i){let o=new Et(((p,A)=>p-A));const l=this.overlays.getIterator();for(;l.hasNext();){const p=l.getNext().value;if(p.getKey().getCollectionGroup()===e&&p.largestBatchId>s){let A=o.get(p.largestBatchId);A===null&&(A=Zt(),o=o.insert(p.largestBatchId,A)),A.set(p.getKey(),p)}}const h=Zt(),f=o.getIterator();for(;f.hasNext()&&(f.getNext().value.forEach(((p,A)=>h.set(p,A))),!(h.size()>=i)););return R.resolve(h)}St(t,e,s){const i=this.overlays.get(s.key);if(i!==null){const l=this.qr.get(i.largestBatchId).delete(s.key);this.qr.set(i.largestBatchId,l)}this.overlays=this.overlays.insert(s.key,new $c(e,s));let o=this.qr.get(e);o===void 0&&(o=ht(),this.qr.set(e,o)),this.qr.set(e,o.add(s.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _h{constructor(){this.sessionToken=Ct.EMPTY_BYTE_STRING}getSessionToken(t){return R.resolve(this.sessionToken)}setSessionToken(t,e){return this.sessionToken=e,R.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hs{constructor(){this.Qr=new at(nt.$r),this.Ur=new at(nt.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(t,e){const s=new nt(t,e);this.Qr=this.Qr.add(s),this.Ur=this.Ur.add(s)}Wr(t,e){t.forEach((s=>this.addReference(s,e)))}removeReference(t,e){this.Gr(new nt(t,e))}zr(t,e){t.forEach((s=>this.removeReference(s,e)))}jr(t){const e=new M(new z([])),s=new nt(e,t),i=new nt(e,t+1),o=[];return this.Ur.forEachInRange([s,i],(l=>{this.Gr(l),o.push(l.key)})),o}Jr(){this.Qr.forEach((t=>this.Gr(t)))}Gr(t){this.Qr=this.Qr.delete(t),this.Ur=this.Ur.delete(t)}Hr(t){const e=new M(new z([])),s=new nt(e,t),i=new nt(e,t+1);let o=ht();return this.Ur.forEachInRange([s,i],(l=>{o=o.add(l.key)})),o}containsKey(t){const e=new nt(t,0),s=this.Qr.firstAfterOrEqual(e);return s!==null&&t.isEqual(s.key)}}class nt{constructor(t,e){this.key=t,this.Yr=e}static $r(t,e){return M.comparator(t.key,e.key)||B(t.Yr,e.Yr)}static Kr(t,e){return B(t.Yr,e.Yr)||M.comparator(t.key,e.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yh{constructor(t,e){this.indexManager=t,this.referenceDelegate=e,this.mutationQueue=[],this.tr=1,this.Zr=new at(nt.$r)}checkEmpty(t){return R.resolve(this.mutationQueue.length===0)}addMutationBatch(t,e,s,i){const o=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const l=new jc(o,e,s,i);this.mutationQueue.push(l);for(const h of i)this.Zr=this.Zr.add(new nt(h.key,o)),this.indexManager.addToCollectionParentIndex(t,h.key.path.popLast());return R.resolve(l)}lookupMutationBatch(t,e){return R.resolve(this.Xr(e))}getNextMutationBatchAfterBatchId(t,e){const s=e+1,i=this.ei(s),o=i<0?0:i;return R.resolve(this.mutationQueue.length>o?this.mutationQueue[o]:null)}getHighestUnacknowledgedBatchId(){return R.resolve(this.mutationQueue.length===0?es:this.tr-1)}getAllMutationBatches(t){return R.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(t,e){const s=new nt(e,0),i=new nt(e,Number.POSITIVE_INFINITY),o=[];return this.Zr.forEachInRange([s,i],(l=>{const h=this.Xr(l.Yr);o.push(h)})),R.resolve(o)}getAllMutationBatchesAffectingDocumentKeys(t,e){let s=new at(B);return e.forEach((i=>{const o=new nt(i,0),l=new nt(i,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([o,l],(h=>{s=s.add(h.Yr)}))})),R.resolve(this.ti(s))}getAllMutationBatchesAffectingQuery(t,e){const s=e.path,i=s.length+1;let o=s;M.isDocumentKey(o)||(o=o.child(""));const l=new nt(new M(o),0);let h=new at(B);return this.Zr.forEachWhile((f=>{const p=f.key.path;return!!s.isPrefixOf(p)&&(p.length===i&&(h=h.add(f.Yr)),!0)}),l),R.resolve(this.ti(h))}ti(t){const e=[];return t.forEach((s=>{const i=this.Xr(s);i!==null&&e.push(i)})),e}removeMutationBatch(t,e){Q(this.ni(e.batchId,"removed")===0,55003),this.mutationQueue.shift();let s=this.Zr;return R.forEach(e.mutations,(i=>{const o=new nt(i.key,e.batchId);return s=s.delete(o),this.referenceDelegate.markPotentiallyOrphaned(t,i.key)})).next((()=>{this.Zr=s}))}ir(t){}containsKey(t,e){const s=new nt(e,0),i=this.Zr.firstAfterOrEqual(s);return R.resolve(e.isEqual(i&&i.key))}performConsistencyCheck(t){return this.mutationQueue.length,R.resolve()}ni(t,e){return this.ei(t)}ei(t){return this.mutationQueue.length===0?0:t-this.mutationQueue[0].batchId}Xr(t){const e=this.ei(t);return e<0||e>=this.mutationQueue.length?null:this.mutationQueue[e]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Eh{constructor(t){this.ri=t,this.docs=(function(){return new Et(M.comparator)})(),this.size=0}setIndexManager(t){this.indexManager=t}addEntry(t,e){const s=e.key,i=this.docs.get(s),o=i?i.size:0,l=this.ri(e);return this.docs=this.docs.insert(s,{document:e.mutableCopy(),size:l}),this.size+=l-o,this.indexManager.addToCollectionParentIndex(t,s.path.popLast())}removeEntry(t){const e=this.docs.get(t);e&&(this.docs=this.docs.remove(t),this.size-=e.size)}getEntry(t,e){const s=this.docs.get(e);return R.resolve(s?s.document.mutableCopy():At.newInvalidDocument(e))}getEntries(t,e){let s=Bn();return e.forEach((i=>{const o=this.docs.get(i);s=s.insert(i,o?o.document.mutableCopy():At.newInvalidDocument(i))})),R.resolve(s)}getDocumentsMatchingQuery(t,e,s,i){let o=Bn();const l=e.path,h=new M(l.child("__id-9223372036854775808__")),f=this.docs.getIteratorFrom(h);for(;f.hasNext();){const{key:p,value:{document:A}}=f.getNext();if(!l.isPrefixOf(p.path))break;p.path.length>l.length+1||Yu(Ju(A),s)<=0||(i.has(A.key)||ls(e,A))&&(o=o.insert(A.key,A.mutableCopy()))}return R.resolve(o)}getAllFromCollectionGroup(t,e,s,i){x(9500)}ii(t,e){return R.forEach(this.docs,(s=>e(s)))}newChangeBuffer(t){return new Th(this)}getSize(t){return R.resolve(this.size)}}class Th extends fh{constructor(t){super(),this.Nr=t}applyChanges(t){const e=[];return this.changes.forEach(((s,i)=>{i.isValidDocument()?e.push(this.Nr.addEntry(t,i)):this.Nr.removeEntry(s)})),R.waitFor(e)}getFromCache(t,e){return this.Nr.getEntry(t,e)}getAllFromCache(t,e){return this.Nr.getEntries(t,e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vh{constructor(t){this.persistence=t,this.si=new oe((e=>os(e)),as),this.lastRemoteSnapshotVersion=G.min(),this.highestTargetId=0,this.oi=0,this._i=new hs,this.targetCount=0,this.ai=Ee.ur()}forEachTarget(t,e){return this.si.forEach(((s,i)=>e(i))),R.resolve()}getLastRemoteSnapshotVersion(t){return R.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(t){return R.resolve(this.oi)}allocateTargetId(t){return this.highestTargetId=this.ai.next(),R.resolve(this.highestTargetId)}setTargetsMetadata(t,e,s){return s&&(this.lastRemoteSnapshotVersion=s),e>this.oi&&(this.oi=e),R.resolve()}Pr(t){this.si.set(t.target,t);const e=t.targetId;e>this.highestTargetId&&(this.ai=new Ee(e),this.highestTargetId=e),t.sequenceNumber>this.oi&&(this.oi=t.sequenceNumber)}addTargetData(t,e){return this.Pr(e),this.targetCount+=1,R.resolve()}updateTargetData(t,e){return this.Pr(e),R.resolve()}removeTargetData(t,e){return this.si.delete(e.target),this._i.jr(e.targetId),this.targetCount-=1,R.resolve()}removeTargets(t,e,s){let i=0;const o=[];return this.si.forEach(((l,h)=>{h.sequenceNumber<=e&&s.get(h.targetId)===null&&(this.si.delete(l),o.push(this.removeMatchingKeysForTargetId(t,h.targetId)),i++)})),R.waitFor(o).next((()=>i))}getTargetCount(t){return R.resolve(this.targetCount)}getTargetData(t,e){const s=this.si.get(e)||null;return R.resolve(s)}addMatchingKeys(t,e,s){return this._i.Wr(e,s),R.resolve()}removeMatchingKeys(t,e,s){this._i.zr(e,s);const i=this.persistence.referenceDelegate,o=[];return i&&e.forEach((l=>{o.push(i.markPotentiallyOrphaned(t,l))})),R.waitFor(o)}removeMatchingKeysForTargetId(t,e){return this._i.jr(e),R.resolve()}getMatchingKeysForTargetId(t,e){const s=this._i.Hr(e);return R.resolve(s)}containsKey(t,e){return R.resolve(this._i.containsKey(e))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ma{constructor(t,e){this.ui={},this.overlays={},this.ci=new ts(0),this.li=!1,this.li=!0,this.hi=new _h,this.referenceDelegate=t(this),this.Pi=new vh(this),this.indexManager=new ih,this.remoteDocumentCache=(function(i){return new Eh(i)})((s=>this.referenceDelegate.Ti(s))),this.serializer=new rh(e),this.Ii=new mh(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(t){return this.indexManager}getDocumentOverlayCache(t){let e=this.overlays[t.toKey()];return e||(e=new gh,this.overlays[t.toKey()]=e),e}getMutationQueue(t,e){let s=this.ui[t.toKey()];return s||(s=new yh(e,this.referenceDelegate),this.ui[t.toKey()]=s),s}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(t,e,s){C("MemoryPersistence","Starting transaction:",t);const i=new Ah(this.ci.next());return this.referenceDelegate.Ei(),s(i).next((o=>this.referenceDelegate.di(i).next((()=>o)))).toPromise().then((o=>(i.raiseOnCommittedEvent(),o)))}Ai(t,e){return R.or(Object.values(this.ui).map((s=>()=>s.containsKey(t,e))))}}class Ah extends tc{constructor(t){super(),this.currentSequenceNumber=t}}class fs{constructor(t){this.persistence=t,this.Ri=new hs,this.Vi=null}static mi(t){return new fs(t)}get fi(){if(this.Vi)return this.Vi;throw x(60996)}addReference(t,e,s){return this.Ri.addReference(s,e),this.fi.delete(s.toString()),R.resolve()}removeReference(t,e,s){return this.Ri.removeReference(s,e),this.fi.add(s.toString()),R.resolve()}markPotentiallyOrphaned(t,e){return this.fi.add(e.toString()),R.resolve()}removeTarget(t,e){this.Ri.jr(e.targetId).forEach((i=>this.fi.add(i.toString())));const s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(t,e.targetId).next((i=>{i.forEach((o=>this.fi.add(o.toString())))})).next((()=>s.removeTargetData(t,e)))}Ei(){this.Vi=new Set}di(t){const e=this.persistence.getRemoteDocumentCache().newChangeBuffer();return R.forEach(this.fi,(s=>{const i=M.fromPath(s);return this.gi(t,i).next((o=>{o||e.removeEntry(i,G.min())}))})).next((()=>(this.Vi=null,e.apply(t))))}updateLimboDocument(t,e){return this.gi(t,e).next((s=>{s?this.fi.delete(e.toString()):this.fi.add(e.toString())}))}Ti(t){return 0}gi(t,e){return R.or([()=>R.resolve(this.Ri.containsKey(e)),()=>this.persistence.getTargetCache().containsKey(t,e),()=>this.persistence.Ai(t,e)])}}class $n{constructor(t,e){this.persistence=t,this.pi=new oe((s=>rc(s.path)),((s,i)=>s.isEqual(i))),this.garbageCollector=hh(this,e)}static mi(t,e){return new $n(t,e)}Ei(){}di(t){return R.resolve()}forEachTarget(t,e){return this.persistence.getTargetCache().forEachTarget(t,e)}gr(t){const e=this.wr(t);return this.persistence.getTargetCache().getTargetCount(t).next((s=>e.next((i=>s+i))))}wr(t){let e=0;return this.pr(t,(s=>{e++})).next((()=>e))}pr(t,e){return R.forEach(this.pi,((s,i)=>this.br(t,s,i).next((o=>o?R.resolve():e(i)))))}removeTargets(t,e,s){return this.persistence.getTargetCache().removeTargets(t,e,s)}removeOrphanedDocuments(t,e){let s=0;const i=this.persistence.getRemoteDocumentCache(),o=i.newChangeBuffer();return i.ii(t,(l=>this.br(t,l,e).next((h=>{h||(s++,o.removeEntry(l,G.min()))})))).next((()=>o.apply(t))).next((()=>s))}markPotentiallyOrphaned(t,e){return this.pi.set(e,t.currentSequenceNumber),R.resolve()}removeTarget(t,e){const s=e.withSequenceNumber(t.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(t,s)}addReference(t,e,s){return this.pi.set(s,t.currentSequenceNumber),R.resolve()}removeReference(t,e,s){return this.pi.set(s,t.currentSequenceNumber),R.resolve()}updateLimboDocument(t,e){return this.pi.set(e,t.currentSequenceNumber),R.resolve()}Ti(t){let e=t.key.toString().length;return t.isFoundDocument()&&(e+=Cn(t.data.value)),e}br(t,e,s){return R.or([()=>this.persistence.Ai(t,e),()=>this.persistence.getTargetCache().containsKey(t,e),()=>{const i=this.pi.get(e);return R.resolve(i!==void 0&&i>s)}])}getCacheSize(t){return this.persistence.getRemoteDocumentCache().getSize(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ds{constructor(t,e,s,i){this.targetId=t,this.fromCache=e,this.Es=s,this.ds=i}static As(t,e){let s=ht(),i=ht();for(const o of e.docChanges)switch(o.type){case 0:s=s.add(o.doc.key);break;case 1:i=i.add(o.doc.key)}return new ds(t,e.fromCache,s,i)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ih{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(t){this._documentReadCount+=t}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wh{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=(function(){return Sl()?8:ec(wl())>0?6:4})()}initialize(t,e){this.ps=t,this.indexManager=e,this.Rs=!0}getDocumentsMatchingQuery(t,e,s,i){const o={result:null};return this.ys(t,e).next((l=>{o.result=l})).next((()=>{if(!o.result)return this.ws(t,e,i,s).next((l=>{o.result=l}))})).next((()=>{if(o.result)return;const l=new Ih;return this.Ss(t,e,l).next((h=>{if(o.result=h,this.Vs)return this.bs(t,e,l,h.size)}))})).next((()=>o.result))}bs(t,e,s,i){return s.documentReadCount<this.fs?(he()<=U.DEBUG&&C("QueryEngine","SDK will not create cache indexes for query:",Ue(e),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),R.resolve()):(he()<=U.DEBUG&&C("QueryEngine","Query:",Ue(e),"scans",s.documentReadCount,"local documents and returns",i,"documents as results."),s.documentReadCount>this.gs*i?(he()<=U.DEBUG&&C("QueryEngine","The SDK decides to create cache indexes for query:",Ue(e),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(t,ee(e))):R.resolve())}ys(t,e){if(Qi(e))return R.resolve(null);let s=ee(e);return this.indexManager.getIndexType(t,s).next((i=>i===0?null:(e.limit!==null&&i===1&&(e=Br(e,null,"F"),s=ee(e)),this.indexManager.getDocumentsMatchingTarget(t,s).next((o=>{const l=ht(...o);return this.ps.getDocuments(t,l).next((h=>this.indexManager.getMinOffset(t,s).next((f=>{const p=this.Ds(e,h);return this.Cs(e,p,l,f.readTime)?this.ys(t,Br(e,null,"F")):this.vs(t,p,e,f)}))))})))))}ws(t,e,s,i){return Qi(e)||i.isEqual(G.min())?R.resolve(null):this.ps.getDocuments(t,s).next((o=>{const l=this.Ds(e,o);return this.Cs(e,l,s,i)?R.resolve(null):(he()<=U.DEBUG&&C("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Ue(e)),this.vs(t,l,e,Xu(i,Qe)).next((h=>h)))}))}Ds(t,e){let s=new at(Rc(t));return e.forEach(((i,o)=>{ls(t,o)&&(s=s.add(o))})),s}Cs(t,e,s,i){if(t.limit===null)return!1;if(s.size!==e.size)return!0;const o=t.limitType==="F"?e.last():e.first();return!!o&&(o.hasPendingWrites||o.version.compareTo(i)>0)}Ss(t,e,s){return he()<=U.DEBUG&&C("QueryEngine","Using full collection scan to execute query:",Ue(e)),this.ps.getDocumentsMatchingQuery(t,e,qt.min(),s)}vs(t,e,s,i){return this.ps.getDocumentsMatchingQuery(t,s,i).next((o=>(e.forEach((l=>{o=o.insert(l.key,l)})),o)))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rh="LocalStore";class Sh{constructor(t,e,s,i){this.persistence=t,this.Fs=e,this.serializer=i,this.Ms=new Et(B),this.xs=new oe((o=>os(o)),as),this.Os=new Map,this.Ns=t.getRemoteDocumentCache(),this.Pi=t.getTargetCache(),this.Ii=t.getBundleCache(),this.Bs(s)}Bs(t){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(t),this.indexManager=this.persistence.getIndexManager(t),this.mutationQueue=this.persistence.getMutationQueue(t,this.indexManager),this.localDocuments=new ph(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(t){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(e=>t.collect(e,this.Ms)))}}function Ph(n,t,e,s){return new Sh(n,t,e,s)}async function ga(n,t){const e=$(n);return await e.persistence.runTransaction("Handle user change","readonly",(s=>{let i;return e.mutationQueue.getAllMutationBatches(s).next((o=>(i=o,e.Bs(t),e.mutationQueue.getAllMutationBatches(s)))).next((o=>{const l=[],h=[];let f=ht();for(const p of i){l.push(p.batchId);for(const A of p.mutations)f=f.add(A.key)}for(const p of o){h.push(p.batchId);for(const A of p.mutations)f=f.add(A.key)}return e.localDocuments.getDocuments(s,f).next((p=>({Ls:p,removedBatchIds:l,addedBatchIds:h})))}))}))}function Vh(n,t){const e=$(n);return e.persistence.runTransaction("Acknowledge batch","readwrite-primary",(s=>{const i=t.batch.keys(),o=e.Ns.newChangeBuffer({trackRemovals:!0});return(function(h,f,p,A){const w=p.batch,V=w.keys();let b=R.resolve();return V.forEach((O=>{b=b.next((()=>A.getEntry(f,O))).next((L=>{const N=p.docVersions.get(O);Q(N!==null,48541),L.version.compareTo(N)<0&&(w.applyToRemoteDocument(L,p),L.isValidDocument()&&(L.setReadTime(p.commitVersion),A.addEntry(L)))}))})),b.next((()=>h.mutationQueue.removeMutationBatch(f,w)))})(e,s,t,o).next((()=>o.apply(s))).next((()=>e.mutationQueue.performConsistencyCheck(s))).next((()=>e.documentOverlayCache.removeOverlaysForBatchId(s,i,t.batch.batchId))).next((()=>e.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,(function(h){let f=ht();for(let p=0;p<h.mutationResults.length;++p)h.mutationResults[p].transformResults.length>0&&(f=f.add(h.batch.mutations[p].key));return f})(t)))).next((()=>e.localDocuments.getDocuments(s,i)))}))}function Ch(n){const t=$(n);return t.persistence.runTransaction("Get last remote snapshot version","readonly",(e=>t.Pi.getLastRemoteSnapshotVersion(e)))}function bh(n,t){const e=$(n);return e.persistence.runTransaction("Get next mutation batch","readonly",(s=>(t===void 0&&(t=es),e.mutationQueue.getNextMutationBatchAfterBatchId(s,t))))}class so{constructor(){this.activeTargetIds=Dc()}zs(t){this.activeTargetIds=this.activeTargetIds.add(t)}js(t){this.activeTargetIds=this.activeTargetIds.delete(t)}Gs(){const t={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(t)}}class Dh{constructor(){this.Mo=new so,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(t){}updateMutationState(t,e,s){}addLocalQueryTarget(t,e=!0){return e&&this.Mo.zs(t),this.xo[t]||"not-current"}updateQueryState(t,e,s){this.xo[t]=e}removeLocalQueryTarget(t){this.Mo.js(t)}isLocalQueryTarget(t){return this.Mo.activeTargetIds.has(t)}clearQueryState(t){delete this.xo[t]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(t){return this.Mo.activeTargetIds.has(t)}start(){return this.Mo=new so,Promise.resolve()}handleUserChange(t,e,s){}setOnlineState(t){}shutdown(){}writeSequenceNumber(t){}notifyBundleLoaded(t){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nh{Oo(t){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const io="ConnectivityMonitor";class oo{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(t){this.qo.push(t)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){C(io,"Network connectivity changed: AVAILABLE");for(const t of this.qo)t(0)}ko(){C(io,"Network connectivity changed: UNAVAILABLE");for(const t of this.qo)t(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Sn=null;function Gr(){return Sn===null?Sn=(function(){return 268435456+Math.round(2147483648*Math.random())})():Sn++,"0x"+Sn.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pr="RestConnection",Oh={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class Mh{get $o(){return!1}constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;const e=t.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Uo=e+"://"+t.host,this.Ko=`projects/${s}/databases/${i}`,this.Wo=this.databaseId.database===kr?`project_id=${s}`:`project_id=${s}&database_id=${i}`}Go(t,e,s,i,o){const l=Gr(),h=this.zo(t,e.toUriEncodedString());C(Pr,`Sending RPC '${t}' ${l}:`,h,s);const f={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(f,i,o);const{host:p}=new URL(h),A=Il(p);return this.Jo(t,h,f,s,A).then((w=>(C(Pr,`Received RPC '${t}' ${l}: `,w),w)),(w=>{throw Qr(Pr,`RPC '${t}' ${l} failed with error: `,w,"url: ",h,"request:",s),w}))}Ho(t,e,s,i,o,l){return this.Go(t,e,s,i,o)}jo(t,e,s){t["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ve})(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),e&&e.headers.forEach(((i,o)=>t[o]=i)),s&&s.headers.forEach(((i,o)=>t[o]=i))}zo(t,e){const s=Oh[t];return`${this.Uo}/v1/${e}:${s}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kh{constructor(t){this.Yo=t.Yo,this.Zo=t.Zo}Xo(t){this.e_=t}t_(t){this.n_=t}r_(t){this.i_=t}onMessage(t){this.s_=t}close(){this.Zo()}send(t){this.Yo(t)}o_(){this.e_()}__(){this.n_()}a_(t){this.i_(t)}u_(t){this.s_(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ct="WebChannelConnection";class xh extends Mh{constructor(t){super(t),this.c_=[],this.forceLongPolling=t.forceLongPolling,this.autoDetectLongPolling=t.autoDetectLongPolling,this.useFetchStreams=t.useFetchStreams,this.longPollingOptions=t.longPollingOptions}Jo(t,e,s,i,o){const l=Gr();return new Promise(((h,f)=>{const p=new bo;p.setWithCredentials(!0),p.listenOnce(Do.COMPLETE,(()=>{try{switch(p.getLastErrorCode()){case Vn.NO_ERROR:const w=p.getResponseJson();C(ct,`XHR for RPC '${t}' ${l} received:`,JSON.stringify(w)),h(w);break;case Vn.TIMEOUT:C(ct,`RPC '${t}' ${l} timed out`),f(new D(S.DEADLINE_EXCEEDED,"Request time out"));break;case Vn.HTTP_ERROR:const V=p.getStatus();if(C(ct,`RPC '${t}' ${l} failed with status:`,V,"response text:",p.getResponseText()),V>0){let b=p.getResponseJson();Array.isArray(b)&&(b=b[0]);const O=b==null?void 0:b.error;if(O&&O.status&&O.message){const L=(function(X){const K=X.toLowerCase().replace(/_/g,"-");return Object.values(S).indexOf(K)>=0?K:S.UNKNOWN})(O.status);f(new D(L,O.message))}else f(new D(S.UNKNOWN,"Server responded with status "+p.getStatus()))}else f(new D(S.UNAVAILABLE,"Connection failed."));break;default:x(9055,{l_:t,streamId:l,h_:p.getLastErrorCode(),P_:p.getLastError()})}}finally{C(ct,`RPC '${t}' ${l} completed.`)}}));const A=JSON.stringify(i);C(ct,`RPC '${t}' ${l} sending request:`,i),p.send(e,"POST",A,s,15)}))}T_(t,e,s){const i=Gr(),o=[this.Uo,"/","google.firestore.v1.Firestore","/",t,"/channel"],l=Mo(),h=Oo(),f={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},p=this.longPollingOptions.timeoutSeconds;p!==void 0&&(f.longPollingTimeout=Math.round(1e3*p)),this.useFetchStreams&&(f.useFetchStreams=!0),this.jo(f.initMessageHeaders,e,s),f.encodeInitMessageHeaders=!0;const A=o.join("");C(ct,`Creating RPC '${t}' stream ${i}: ${A}`,f);const w=l.createWebChannel(A,f);this.I_(w);let V=!1,b=!1;const O=new kh({Yo:N=>{b?C(ct,`Not sending because RPC '${t}' stream ${i} is closed:`,N):(V||(C(ct,`Opening RPC '${t}' stream ${i} transport.`),w.open(),V=!0),C(ct,`RPC '${t}' stream ${i} sending:`,N),w.send(N))},Zo:()=>w.close()}),L=(N,X,K)=>{N.listen(X,(Z=>{try{K(Z)}catch(mt){setTimeout((()=>{throw mt}),0)}}))};return L(w,Be.EventType.OPEN,(()=>{b||(C(ct,`RPC '${t}' stream ${i} transport opened.`),O.o_())})),L(w,Be.EventType.CLOSE,(()=>{b||(b=!0,C(ct,`RPC '${t}' stream ${i} transport closed`),O.a_(),this.E_(w))})),L(w,Be.EventType.ERROR,(N=>{b||(b=!0,Qr(ct,`RPC '${t}' stream ${i} transport errored. Name:`,N.name,"Message:",N.message),O.a_(new D(S.UNAVAILABLE,"The operation could not be completed")))})),L(w,Be.EventType.MESSAGE,(N=>{var X;if(!b){const K=N.data[0];Q(!!K,16349);const Z=K,mt=(Z==null?void 0:Z.error)||((X=Z[0])==null?void 0:X.error);if(mt){C(ct,`RPC '${t}' stream ${i} received error:`,mt);const vt=mt.status;let lt=(function(g){const E=J[g];if(E!==void 0)return Gc(E)})(vt),y=mt.message;lt===void 0&&(lt=S.INTERNAL,y="Unknown error status: "+vt+" with message "+mt.message),b=!0,O.a_(new D(lt,y)),w.close()}else C(ct,`RPC '${t}' stream ${i} received:`,K),O.u_(K)}})),L(h,No.STAT_EVENT,(N=>{N.stat===Or.PROXY?C(ct,`RPC '${t}' stream ${i} detected buffering proxy`):N.stat===Or.NOPROXY&&C(ct,`RPC '${t}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{O.__()}),0),O}terminate(){this.c_.forEach((t=>t.close())),this.c_=[]}I_(t){this.c_.push(t)}E_(t){this.c_=this.c_.filter((e=>e===t))}}function Vr(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wn(n){return new Hc(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _a{constructor(t,e,s=1e3,i=1.5,o=6e4){this.Mi=t,this.timerId=e,this.d_=s,this.A_=i,this.R_=o,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(t){this.cancel();const e=Math.floor(this.V_+this.y_()),s=Math.max(0,Date.now()-this.f_),i=Math.max(0,e-s);i>0&&C("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.V_} ms, delay with jitter: ${e} ms, last attempt: ${s} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,i,(()=>(this.f_=Date.now(),t()))),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ao="PersistentStream";class Lh{constructor(t,e,s,i,o,l,h,f){this.Mi=t,this.S_=s,this.b_=i,this.connection=o,this.authCredentialsProvider=l,this.appCheckCredentialsProvider=h,this.listener=f,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new _a(t,e)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,(()=>this.k_())))}q_(t){this.Q_(),this.stream.send(t)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(t,e){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,t!==4?this.M_.reset():e&&e.code===S.RESOURCE_EXHAUSTED?(re(e.toString()),re("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):e&&e.code===S.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=t,await this.listener.r_(e)}K_(){}auth(){this.state=1;const t=this.W_(this.D_),e=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([s,i])=>{this.D_===e&&this.G_(s,i)}),(s=>{t((()=>{const i=new D(S.UNKNOWN,"Fetching auth token failed: "+s.message);return this.z_(i)}))}))}G_(t,e){const s=this.W_(this.D_);this.stream=this.j_(t,e),this.stream.Xo((()=>{s((()=>this.listener.Xo()))})),this.stream.t_((()=>{s((()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,(()=>(this.O_()&&(this.state=3),Promise.resolve()))),this.listener.t_())))})),this.stream.r_((i=>{s((()=>this.z_(i)))})),this.stream.onMessage((i=>{s((()=>++this.F_==1?this.J_(i):this.onNext(i)))}))}N_(){this.state=5,this.M_.p_((async()=>{this.state=0,this.start()}))}z_(t){return C(ao,`close with error: ${t}`),this.stream=null,this.close(4,t)}W_(t){return e=>{this.Mi.enqueueAndForget((()=>this.D_===t?e():(C(ao,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class Fh extends Lh{constructor(t,e,s,i,o,l){super(t,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",e,s,i,l),this.serializer=o}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(t,e){return this.connection.T_("Write",t,e)}J_(t){return Q(!!t.streamToken,31322),this.lastStreamToken=t.streamToken,Q(!t.writeResults||t.writeResults.length===0,55816),this.listener.ta()}onNext(t){Q(!!t.streamToken,12678),this.lastStreamToken=t.streamToken,this.M_.reset();const e=Zc(t.writeResults,t.commitTime),s=de(t.commitTime);return this.listener.na(s,e)}ra(){const t={};t.database=Xc(this.serializer),this.q_(t)}ea(t){const e={streamToken:this.lastStreamToken,writes:t.map((s=>Yc(this.serializer,s)))};this.q_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Uh{}class Bh extends Uh{constructor(t,e,s,i){super(),this.authCredentials=t,this.appCheckCredentials=e,this.connection=s,this.serializer=i,this.ia=!1}sa(){if(this.ia)throw new D(S.FAILED_PRECONDITION,"The client has already been terminated.")}Go(t,e,s,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([o,l])=>this.connection.Go(t,$r(e,s),i,o,l))).catch((o=>{throw o.name==="FirebaseError"?(o.code===S.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new D(S.UNKNOWN,o.toString())}))}Ho(t,e,s,i,o){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([l,h])=>this.connection.Ho(t,$r(e,s),i,l,h,o))).catch((l=>{throw l.name==="FirebaseError"?(l.code===S.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),l):new D(S.UNKNOWN,l.toString())}))}terminate(){this.ia=!0,this.connection.terminate()}}class jh{constructor(t,e){this.asyncQueue=t,this.onlineStateHandler=e,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve()))))}ha(t){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${t.toString()}`),this.ca("Offline")))}set(t){this.Pa(),this.oa=0,t==="Online"&&(this.aa=!1),this.ca(t)}ca(t){t!==this.state&&(this.state=t,this.onlineStateHandler(t))}la(t){const e=`Could not reach Cloud Firestore backend. ${t}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(re(e),this.aa=!1):C("OnlineStateTracker",e)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rn="RemoteStore";class $h{constructor(t,e,s,i,o){this.localStore=t,this.datastore=e,this.asyncQueue=s,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=o,this.Aa.Oo((l=>{s.enqueueAndForget((async()=>{on(this)&&(C(rn,"Restarting streams for network reachability change."),await(async function(f){const p=$(f);p.Ea.add(4),await sn(p),p.Ra.set("Unknown"),p.Ea.delete(4),await Qn(p)})(this))}))})),this.Ra=new jh(s,i)}}async function Qn(n){if(on(n))for(const t of n.da)await t(!0)}async function sn(n){for(const t of n.da)await t(!1)}function on(n){return $(n).Ea.size===0}async function ya(n,t,e){if(!en(t))throw t;n.Ea.add(1),await sn(n),n.Ra.set("Offline"),e||(e=()=>Ch(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{C(rn,"Retrying IndexedDB access"),await e(),n.Ea.delete(1),await Qn(n)}))}function Ea(n,t){return t().catch((e=>ya(n,e,t)))}async function Xn(n){const t=$(n),e=Ht(t);let s=t.Ta.length>0?t.Ta[t.Ta.length-1].batchId:es;for(;qh(t);)try{const i=await bh(t.localStore,s);if(i===null){t.Ta.length===0&&e.L_();break}s=i.batchId,Gh(t,i)}catch(i){await ya(t,i)}Ta(t)&&va(t)}function qh(n){return on(n)&&n.Ta.length<10}function Gh(n,t){n.Ta.push(t);const e=Ht(n);e.O_()&&e.X_&&e.ea(t.mutations)}function Ta(n){return on(n)&&!Ht(n).x_()&&n.Ta.length>0}function va(n){Ht(n).start()}async function Hh(n){Ht(n).ra()}async function zh(n){const t=Ht(n);for(const e of n.Ta)t.ea(e.mutations)}async function Kh(n,t,e){const s=n.Ta.shift(),i=cs.from(s,t,e);await Ea(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await Xn(n)}async function Wh(n,t){t&&Ht(n).X_&&await(async function(s,i){if((function(l){return qc(l)&&l!==S.ABORTED})(i.code)){const o=s.Ta.shift();Ht(s).B_(),await Ea(s,(()=>s.remoteSyncer.rejectFailedWrite(o.batchId,i))),await Xn(s)}})(n,t),Ta(n)&&va(n)}async function lo(n,t){const e=$(n);e.asyncQueue.verifyOperationInProgress(),C(rn,"RemoteStore received new credentials");const s=on(e);e.Ea.add(3),await sn(e),s&&e.Ra.set("Unknown"),await e.remoteSyncer.handleCredentialChange(t),e.Ea.delete(3),await Qn(e)}async function Qh(n,t){const e=$(n);t?(e.Ea.delete(2),await Qn(e)):t||(e.Ea.add(2),await sn(e),e.Ra.set("Unknown"))}function Ht(n){return n.fa||(n.fa=(function(e,s,i){const o=$(e);return o.sa(),new Fh(s,o.connection,o.authCredentials,o.appCheckCredentials,o.serializer,i)})(n.datastore,n.asyncQueue,{Xo:()=>Promise.resolve(),t_:Hh.bind(null,n),r_:Wh.bind(null,n),ta:zh.bind(null,n),na:Kh.bind(null,n)}),n.da.push((async t=>{t?(n.fa.B_(),await Xn(n)):(await n.fa.stop(),n.Ta.length>0&&(C(rn,`Stopping write stream with ${n.Ta.length} pending writes`),n.Ta=[]))}))),n.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ps{constructor(t,e,s,i,o){this.asyncQueue=t,this.timerId=e,this.targetTimeMs=s,this.op=i,this.removalCallback=o,this.deferred=new te,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((l=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(t,e,s,i,o){const l=Date.now()+s,h=new ps(t,e,l,i,o);return h.start(s),h}start(t){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),t)}skipDelay(){return this.handleDelayElapsed()}cancel(t){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new D(S.CANCELLED,"Operation cancelled"+(t?": "+t:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((t=>this.deferred.resolve(t)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Aa(n,t){if(re("AsyncQueue",`${t}: ${n}`),en(n))return new D(S.UNAVAILABLE,`${t}: ${n}`);throw n}class Xh{constructor(){this.queries=uo(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(e,s){const i=$(e),o=i.queries;i.queries=uo(),o.forEach(((l,h)=>{for(const f of h.Sa)f.onError(s)}))})(this,new D(S.ABORTED,"Firestore shutting down"))}}function uo(){return new oe((n=>ta(n)),Zo)}function Jh(n){n.Ca.forEach((t=>{t.next()}))}var co,ho;(ho=co||(co={})).Ma="default",ho.Cache="cache";const Yh="SyncEngine";class Zh{constructor(t,e,s,i,o,l){this.localStore=t,this.remoteStore=e,this.eventManager=s,this.sharedClientState=i,this.currentUser=o,this.maxConcurrentLimboResolutions=l,this.Pu={},this.Tu=new oe((h=>ta(h)),Zo),this.Iu=new Map,this.Eu=new Set,this.du=new Et(M.comparator),this.Au=new Map,this.Ru=new hs,this.Vu={},this.mu=new Map,this.fu=Ee.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function tf(n,t,e){const s=sf(n);try{const i=await(function(l,h){const f=$(l),p=H.now(),A=h.reduce(((b,O)=>b.add(O.key)),ht());let w,V;return f.persistence.runTransaction("Locally write mutations","readwrite",(b=>{let O=Bn(),L=ht();return f.Ns.getEntries(b,A).next((N=>{O=N,O.forEach(((X,K)=>{K.isValidDocument()||(L=L.add(X))}))})).next((()=>f.localDocuments.getOverlayedDocuments(b,O))).next((N=>{w=N;const X=[];for(const K of h){const Z=Uc(K,w.get(K.key).overlayedDocument);Z!=null&&X.push(new ae(K.key,Z,zo(Z.value.mapValue),Dt.exists(!0)))}return f.mutationQueue.addMutationBatch(b,p,X,h)})).next((N=>{V=N;const X=N.applyToLocalDocumentSet(w,L);return f.documentOverlayCache.saveOverlays(b,N.batchId,X)}))})).then((()=>({batchId:V.batchId,changes:na(w)})))})(s.localStore,t);s.sharedClientState.addPendingMutation(i.batchId),(function(l,h,f){let p=l.Vu[l.currentUser.toKey()];p||(p=new Et(B)),p=p.insert(h,f),l.Vu[l.currentUser.toKey()]=p})(s,i.batchId,e),await Jn(s,i.changes),await Xn(s.remoteStore)}catch(i){const o=Aa(i,"Failed to persist write");e.reject(o)}}function fo(n,t,e){const s=$(n);if(s.isPrimaryClient&&e===0||!s.isPrimaryClient&&e===1){const i=[];s.Tu.forEach(((o,l)=>{const h=l.view.va(t);h.snapshot&&i.push(h.snapshot)})),(function(l,h){const f=$(l);f.onlineState=h;let p=!1;f.queries.forEach(((A,w)=>{for(const V of w.Sa)V.va(h)&&(p=!0)})),p&&Jh(f)})(s.eventManager,t),i.length&&s.Pu.H_(i),s.onlineState=t,s.isPrimaryClient&&s.sharedClientState.setOnlineState(t)}}async function ef(n,t){const e=$(n),s=t.batch.batchId;try{const i=await Vh(e.localStore,t);wa(e,s,null),Ia(e,s),e.sharedClientState.updateMutationState(s,"acknowledged"),await Jn(e,i)}catch(i){await Zr(i)}}async function nf(n,t,e){const s=$(n);try{const i=await(function(l,h){const f=$(l);return f.persistence.runTransaction("Reject batch","readwrite-primary",(p=>{let A;return f.mutationQueue.lookupMutationBatch(p,h).next((w=>(Q(w!==null,37113),A=w.keys(),f.mutationQueue.removeMutationBatch(p,w)))).next((()=>f.mutationQueue.performConsistencyCheck(p))).next((()=>f.documentOverlayCache.removeOverlaysForBatchId(p,A,h))).next((()=>f.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(p,A))).next((()=>f.localDocuments.getDocuments(p,A)))}))})(s.localStore,t);wa(s,t,e),Ia(s,t),s.sharedClientState.updateMutationState(t,"rejected",e),await Jn(s,i)}catch(i){await Zr(i)}}function Ia(n,t){(n.mu.get(t)||[]).forEach((e=>{e.resolve()})),n.mu.delete(t)}function wa(n,t,e){const s=$(n);let i=s.Vu[s.currentUser.toKey()];if(i){const o=i.get(t);o&&(e?o.reject(e):o.resolve(),i=i.remove(t)),s.Vu[s.currentUser.toKey()]=i}}async function Jn(n,t,e){const s=$(n),i=[],o=[],l=[];s.Tu.isEmpty()||(s.Tu.forEach(((h,f)=>{l.push(s.pu(f,t,e).then((p=>{var A;if((p||e)&&s.isPrimaryClient){const w=p?!p.fromCache:(A=e==null?void 0:e.targetChanges.get(f.targetId))==null?void 0:A.current;s.sharedClientState.updateQueryState(f.targetId,w?"current":"not-current")}if(p){i.push(p);const w=ds.As(f.targetId,p);o.push(w)}})))})),await Promise.all(l),s.Pu.H_(i),await(async function(f,p){const A=$(f);try{await A.persistence.runTransaction("notifyLocalViewChanges","readwrite",(w=>R.forEach(p,(V=>R.forEach(V.Es,(b=>A.persistence.referenceDelegate.addReference(w,V.targetId,b))).next((()=>R.forEach(V.ds,(b=>A.persistence.referenceDelegate.removeReference(w,V.targetId,b)))))))))}catch(w){if(!en(w))throw w;C(Rh,"Failed to update sequence numbers: "+w)}for(const w of p){const V=w.targetId;if(!w.fromCache){const b=A.Ms.get(V),O=b.snapshotVersion,L=b.withLastLimboFreeSnapshotVersion(O);A.Ms=A.Ms.insert(V,L)}}})(s.localStore,o))}async function rf(n,t){const e=$(n);if(!e.currentUser.isEqual(t)){C(Yh,"User change. New user:",t.toKey());const s=await ga(e.localStore,t);e.currentUser=t,(function(o,l){o.mu.forEach((h=>{h.forEach((f=>{f.reject(new D(S.CANCELLED,l))}))})),o.mu.clear()})(e,"'waitForPendingWrites' promise is rejected due to a user change."),e.sharedClientState.handleUserChange(t,s.removedBatchIds,s.addedBatchIds),await Jn(e,s.Ls)}}function sf(n){const t=$(n);return t.remoteStore.remoteSyncer.applySuccessfulWrite=ef.bind(null,t),t.remoteStore.remoteSyncer.rejectFailedWrite=nf.bind(null,t),t}class qn{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(t){this.serializer=Wn(t.databaseInfo.databaseId),this.sharedClientState=this.Du(t),this.persistence=this.Cu(t),await this.persistence.start(),this.localStore=this.vu(t),this.gcScheduler=this.Fu(t,this.localStore),this.indexBackfillerScheduler=this.Mu(t,this.localStore)}Fu(t,e){return null}Mu(t,e){return null}vu(t){return Ph(this.persistence,new wh,t.initialUser,this.serializer)}Cu(t){return new ma(fs.mi,this.serializer)}Du(t){return new Dh}async terminate(){var t,e;(t=this.gcScheduler)==null||t.stop(),(e=this.indexBackfillerScheduler)==null||e.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}qn.provider={build:()=>new qn};class of extends qn{constructor(t){super(),this.cacheSizeBytes=t}Fu(t,e){Q(this.persistence.referenceDelegate instanceof $n,46915);const s=this.persistence.referenceDelegate.garbageCollector;return new uh(s,t.asyncQueue,e)}Cu(t){const e=this.cacheSizeBytes!==void 0?yt.withCacheSize(this.cacheSizeBytes):yt.DEFAULT;return new ma((s=>$n.mi(s,e)),this.serializer)}}class Hr{async initialize(t,e){this.localStore||(this.localStore=t.localStore,this.sharedClientState=t.sharedClientState,this.datastore=this.createDatastore(e),this.remoteStore=this.createRemoteStore(e),this.eventManager=this.createEventManager(e),this.syncEngine=this.createSyncEngine(e,!t.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>fo(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=rf.bind(null,this.syncEngine),await Qh(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(t){return(function(){return new Xh})()}createDatastore(t){const e=Wn(t.databaseInfo.databaseId),s=(function(o){return new xh(o)})(t.databaseInfo);return(function(o,l,h,f){return new Bh(o,l,h,f)})(t.authCredentials,t.appCheckCredentials,s,e)}createRemoteStore(t){return(function(s,i,o,l,h){return new $h(s,i,o,l,h)})(this.localStore,this.datastore,t.asyncQueue,(e=>fo(this.syncEngine,e,0)),(function(){return oo.v()?new oo:new Nh})())}createSyncEngine(t,e){return(function(i,o,l,h,f,p,A){const w=new Zh(i,o,l,h,f,p);return A&&(w.gu=!0),w})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,t.initialUser,t.maxConcurrentLimboResolutions,e)}async terminate(){var t,e;await(async function(i){const o=$(i);C(rn,"RemoteStore shutting down."),o.Ea.add(5),await sn(o),o.Aa.shutdown(),o.Ra.set("Unknown")})(this.remoteStore),(t=this.datastore)==null||t.terminate(),(e=this.eventManager)==null||e.terminate()}}Hr.provider={build:()=>new Hr};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zt="FirestoreClient";class af{constructor(t,e,s,i,o){this.authCredentials=t,this.appCheckCredentials=e,this.asyncQueue=s,this.databaseInfo=i,this.user=_t.UNAUTHENTICATED,this.clientId=Jr.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=o,this.authCredentials.start(s,(async l=>{C(zt,"Received user=",l.uid),await this.authCredentialListener(l),this.user=l})),this.appCheckCredentials.start(s,(l=>(C(zt,"Received new app check token=",l),this.appCheckCredentialListener(l,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(t){this.authCredentialListener=t}setAppCheckTokenChangeListener(t){this.appCheckCredentialListener=t}terminate(){this.asyncQueue.enterRestrictedMode();const t=new te;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),t.resolve()}catch(e){const s=Aa(e,"Failed to shutdown persistence");t.reject(s)}})),t.promise}}async function Cr(n,t){n.asyncQueue.verifyOperationInProgress(),C(zt,"Initializing OfflineComponentProvider");const e=n.configuration;await t.initialize(e);let s=e.initialUser;n.setCredentialChangeListener((async i=>{s.isEqual(i)||(await ga(t.localStore,i),s=i)})),t.persistence.setDatabaseDeletedListener((()=>n.terminate())),n._offlineComponents=t}async function po(n,t){n.asyncQueue.verifyOperationInProgress();const e=await lf(n);C(zt,"Initializing OnlineComponentProvider"),await t.initialize(e,n.configuration),n.setCredentialChangeListener((s=>lo(t.remoteStore,s))),n.setAppCheckTokenChangeListener(((s,i)=>lo(t.remoteStore,i))),n._onlineComponents=t}async function lf(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){C(zt,"Using user provided OfflineComponentProvider");try{await Cr(n,n._uninitializedComponentsProvider._offline)}catch(t){const e=t;if(!(function(i){return i.name==="FirebaseError"?i.code===S.FAILED_PRECONDITION||i.code===S.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(e))throw e;Qr("Error using user provided cache. Falling back to memory cache: "+e),await Cr(n,new qn)}}else C(zt,"Using default OfflineComponentProvider"),await Cr(n,new of(void 0));return n._offlineComponents}async function uf(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(C(zt,"Using user provided OnlineComponentProvider"),await po(n,n._uninitializedComponentsProvider._online)):(C(zt,"Using default OnlineComponentProvider"),await po(n,new Hr))),n._onlineComponents}function cf(n){return uf(n).then((t=>t.syncEngine))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ra(n){const t={};return n.timeoutSeconds!==void 0&&(t.timeoutSeconds=n.timeoutSeconds),t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mo=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hf="firestore.googleapis.com",go=!0;class _o{constructor(t){if(t.host===void 0){if(t.ssl!==void 0)throw new D(S.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=hf,this.ssl=go}else this.host=t.host,this.ssl=t.ssl??go;if(this.isUsingEmulator=t.emulatorOptions!==void 0,this.credentials=t.credentials,this.ignoreUndefinedProperties=!!t.ignoreUndefinedProperties,this.localCache=t.localCache,t.cacheSizeBytes===void 0)this.cacheSizeBytes=pa;else{if(t.cacheSizeBytes!==-1&&t.cacheSizeBytes<ah)throw new D(S.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=t.cacheSizeBytes}Wu("experimentalForceLongPolling",t.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",t.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!t.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:t.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!t.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Ra(t.experimentalLongPollingOptions??{}),(function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new D(S.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new D(S.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new D(S.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!t.useFetchStreams}isEqual(t){return this.host===t.host&&this.ssl===t.ssl&&this.credentials===t.credentials&&this.cacheSizeBytes===t.cacheSizeBytes&&this.experimentalForceLongPolling===t.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===t.experimentalAutoDetectLongPolling&&(function(s,i){return s.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,t.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===t.ignoreUndefinedProperties&&this.useFetchStreams===t.useFetchStreams}}class ms{constructor(t,e,s,i){this._authCredentials=t,this._appCheckCredentials=e,this._databaseId=s,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new _o({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new D(S.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(t){if(this._settingsFrozen)throw new D(S.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new _o(t),this._emulatorOptions=t.emulatorOptions||{},t.credentials!==void 0&&(this._authCredentials=(function(s){if(!s)return new Uu;switch(s.type){case"firstParty":return new $u(s.sessionIndex||"0",s.iamToken||null,s.authTokenFactory||null);case"provider":return s.client;default:throw new D(S.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(t.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(e){const s=mo.get(e);s&&(C("ComponentProvider","Removing Datastore"),mo.delete(e),s.terminate())})(this),Promise.resolve()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gs{constructor(t,e,s){this.converter=e,this._query=s,this.type="query",this.firestore=t}withConverter(t){return new gs(this.firestore,t,this._query)}}class ft{constructor(t,e,s){this.converter=e,this._key=s,this.type="document",this.firestore=t}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new $t(this.firestore,this.converter,this._key.path.popLast())}withConverter(t){return new ft(this.firestore,t,this._key)}toJSON(){return{type:ft._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(t,e,s){if(tn(e,ft._jsonSchema))return new ft(t,s||null,new M(z.fromString(e.referencePath)))}}ft._jsonSchemaVersion="firestore/documentReference/1.0",ft._jsonSchema={type:Y("string",ft._jsonSchemaVersion),referencePath:Y("string")};class $t extends gs{constructor(t,e,s){super(t,e,Ac(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const t=this._path.popLast();return t.isEmpty()?null:new ft(this.firestore,null,new M(t))}withConverter(t){return new $t(this.firestore,t,this._path)}}function Vf(n,t,...e){if(n=Ke(n),xo("collection","path",t),n instanceof ms){const s=z.fromString(t,...e);return Fi(s),new $t(n,null,s)}{if(!(n instanceof ft||n instanceof $t))throw new D(S.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=n._path.child(z.fromString(t,...e));return Fi(s),new $t(n.firestore,null,s)}}function ff(n,t,...e){if(n=Ke(n),arguments.length===1&&(t=Jr.newId()),xo("doc","path",t),n instanceof ms){const s=z.fromString(t,...e);return Li(s),new ft(n,null,new M(s))}{if(!(n instanceof ft||n instanceof $t))throw new D(S.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=n._path.child(z.fromString(t,...e));return Li(s),new ft(n.firestore,n instanceof $t?n.converter:null,new M(s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yo="AsyncQueue";class Eo{constructor(t=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new _a(this,"async_queue_retry"),this._c=()=>{const s=Vr();s&&C(yo,"Visibility state changed to "+s.visibilityState),this.M_.w_()},this.ac=t;const e=Vr();e&&typeof e.addEventListener=="function"&&e.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(t){this.enqueue(t)}enqueueAndForgetEvenWhileRestricted(t){this.uc(),this.cc(t)}enterRestrictedMode(t){if(!this.ec){this.ec=!0,this.sc=t||!1;const e=Vr();e&&typeof e.removeEventListener=="function"&&e.removeEventListener("visibilitychange",this._c)}}enqueue(t){if(this.uc(),this.ec)return new Promise((()=>{}));const e=new te;return this.cc((()=>this.ec&&this.sc?Promise.resolve():(t().then(e.resolve,e.reject),e.promise))).then((()=>e.promise))}enqueueRetryable(t){this.enqueueAndForget((()=>(this.Xu.push(t),this.lc())))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(t){if(!en(t))throw t;C(yo,"Operation failed with retryable error: "+t)}this.Xu.length>0&&this.M_.p_((()=>this.lc()))}}cc(t){const e=this.ac.then((()=>(this.rc=!0,t().catch((s=>{throw this.nc=s,this.rc=!1,re("INTERNAL UNHANDLED ERROR: ",To(s)),s})).then((s=>(this.rc=!1,s))))));return this.ac=e,e}enqueueAfterDelay(t,e,s){this.uc(),this.oc.indexOf(t)>-1&&(e=0);const i=ps.createAndSchedule(this,t,e,s,(o=>this.hc(o)));return this.tc.push(i),i}uc(){this.nc&&x(47125,{Pc:To(this.nc)})}verifyOperationInProgress(){}async Tc(){let t;do t=this.ac,await t;while(t!==this.ac)}Ic(t){for(const e of this.tc)if(e.timerId===t)return!0;return!1}Ec(t){return this.Tc().then((()=>{this.tc.sort(((e,s)=>e.targetTimeMs-s.targetTimeMs));for(const e of this.tc)if(e.skipDelay(),t!=="all"&&e.timerId===t)break;return this.Tc()}))}dc(t){this.oc.push(t)}hc(t){const e=this.tc.indexOf(t);this.tc.splice(e,1)}}function To(n){let t=n.message||"";return n.stack&&(t=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),t}class Sa extends ms{constructor(t,e,s,i){super(t,e,s,i),this.type="firestore",this._queue=new Eo,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const t=this._firestoreClient.terminate();this._queue=new Eo(t),this._firestoreClient=void 0,await t}}}function df(n){if(n._terminated)throw new D(S.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||pf(n),n._firestoreClient}function pf(n){var s,i,o;const t=n._freezeSettings(),e=(function(h,f,p,A){return new ac(h,f,p,A.host,A.ssl,A.experimentalForceLongPolling,A.experimentalAutoDetectLongPolling,Ra(A.experimentalLongPollingOptions),A.useFetchStreams,A.isUsingEmulator)})(n._databaseId,((s=n._app)==null?void 0:s.options.appId)||"",n._persistenceKey,t);n._componentsProvider||(i=t.localCache)!=null&&i._offlineComponentProvider&&((o=t.localCache)!=null&&o._onlineComponentProvider)&&(n._componentsProvider={_offline:t.localCache._offlineComponentProvider,_online:t.localCache._onlineComponentProvider}),n._firestoreClient=new af(n._authCredentials,n._appCheckCredentials,n._queue,e,n._componentsProvider&&(function(h){const f=h==null?void 0:h._online.build();return{_offline:h==null?void 0:h._offline.build(f),_online:f}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wt{constructor(t){this._byteString=t}static fromBase64String(t){try{return new wt(Ct.fromBase64String(t))}catch(e){throw new D(S.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+e)}}static fromUint8Array(t){return new wt(Ct.fromUint8Array(t))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(t){return this._byteString.isEqual(t._byteString)}toJSON(){return{type:wt._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(t){if(tn(t,wt._jsonSchema))return wt.fromBase64String(t.bytes)}}wt._jsonSchemaVersion="firestore/bytes/1.0",wt._jsonSchema={type:Y("string",wt._jsonSchemaVersion),bytes:Y("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _s{constructor(...t){for(let e=0;e<t.length;++e)if(t[e].length===0)throw new D(S.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new ot(t)}isEqual(t){return this._internalPath.isEqual(t._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ys{constructor(t){this._methodName=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nt{constructor(t,e){if(!isFinite(t)||t<-90||t>90)throw new D(S.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+t);if(!isFinite(e)||e<-180||e>180)throw new D(S.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+e);this._lat=t,this._long=e}get latitude(){return this._lat}get longitude(){return this._long}isEqual(t){return this._lat===t._lat&&this._long===t._long}_compareTo(t){return B(this._lat,t._lat)||B(this._long,t._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Nt._jsonSchemaVersion}}static fromJSON(t){if(tn(t,Nt._jsonSchema))return new Nt(t.latitude,t.longitude)}}Nt._jsonSchemaVersion="firestore/geoPoint/1.0",Nt._jsonSchema={type:Y("string",Nt._jsonSchemaVersion),latitude:Y("number"),longitude:Y("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ot{constructor(t){this._values=(t||[]).map((e=>e))}toArray(){return this._values.map((t=>t))}isEqual(t){return(function(s,i){if(s.length!==i.length)return!1;for(let o=0;o<s.length;++o)if(s[o]!==i[o])return!1;return!0})(this._values,t._values)}toJSON(){return{type:Ot._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(t){if(tn(t,Ot._jsonSchema)){if(Array.isArray(t.vectorValues)&&t.vectorValues.every((e=>typeof e=="number")))return new Ot(t.vectorValues);throw new D(S.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Ot._jsonSchemaVersion="firestore/vectorValue/1.0",Ot._jsonSchema={type:Y("string",Ot._jsonSchemaVersion),vectorValues:Y("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mf=/^__.*__$/;class gf{constructor(t,e,s){this.data=t,this.fieldMask=e,this.fieldTransforms=s}toMutation(t,e){return this.fieldMask!==null?new ae(t,this.data,this.fieldMask,e,this.fieldTransforms):new nn(t,this.data,e,this.fieldTransforms)}}function Pa(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw x(40011,{Ac:n})}}class Es{constructor(t,e,s,i,o,l){this.settings=t,this.databaseId=e,this.serializer=s,this.ignoreUndefinedProperties=i,o===void 0&&this.Rc(),this.fieldTransforms=o||[],this.fieldMask=l||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(t){return new Es({...this.settings,...t},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(t){var i;const e=(i=this.path)==null?void 0:i.child(t),s=this.Vc({path:e,fc:!1});return s.gc(t),s}yc(t){var i;const e=(i=this.path)==null?void 0:i.child(t),s=this.Vc({path:e,fc:!1});return s.Rc(),s}wc(t){return this.Vc({path:void 0,fc:!0})}Sc(t){return Gn(t,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(t){return this.fieldMask.find((e=>t.isPrefixOf(e)))!==void 0||this.fieldTransforms.find((e=>t.isPrefixOf(e.field)))!==void 0}Rc(){if(this.path)for(let t=0;t<this.path.length;t++)this.gc(this.path.get(t))}gc(t){if(t.length===0)throw this.Sc("Document fields must not be empty");if(Pa(this.Ac)&&mf.test(t))throw this.Sc('Document fields cannot begin and end with "__"')}}class _f{constructor(t,e,s){this.databaseId=t,this.ignoreUndefinedProperties=e,this.serializer=s||Wn(t)}Cc(t,e,s,i=!1){return new Es({Ac:t,methodName:e,Dc:s,path:ot.emptyPath(),fc:!1,bc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function yf(n){const t=n._freezeSettings(),e=Wn(n._databaseId);return new _f(n._databaseId,!!t.ignoreUndefinedProperties,e)}function Ef(n,t,e,s,i,o={}){const l=n.Cc(o.merge||o.mergeFields?2:0,t,e,i);Da("Data must be an object, but it was:",l,s);const h=Ca(s,l);let f,p;if(o.merge)f=new Rt(l.fieldMask),p=l.fieldTransforms;else if(o.mergeFields){const A=[];for(const w of o.mergeFields){const V=Tf(t,w,e);if(!l.contains(V))throw new D(S.INVALID_ARGUMENT,`Field '${V}' is specified in your field mask but missing from your input data.`);Af(A,V)||A.push(V)}f=new Rt(A),p=l.fieldTransforms.filter((w=>f.covers(w.field)))}else f=null,p=l.fieldTransforms;return new gf(new It(h),f,p)}class Ts extends ys{_toFieldTransform(t){return new kc(t.path,new Je)}isEqual(t){return t instanceof Ts}}function Va(n,t){if(ba(n=Ke(n)))return Da("Unsupported field value:",t,n),Ca(n,t);if(n instanceof ys)return(function(s,i){if(!Pa(i.Ac))throw i.Sc(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Sc(`${s._methodName}() is not currently supported inside arrays`);const o=s._toFieldTransform(i);o&&i.fieldTransforms.push(o)})(n,t),null;if(n===void 0&&t.ignoreUndefinedProperties)return null;if(t.path&&t.fieldMask.push(t.path),n instanceof Array){if(t.settings.fc&&t.Ac!==4)throw t.Sc("Nested arrays are not supported");return(function(s,i){const o=[];let l=0;for(const h of s){let f=Va(h,i.wc(l));f==null&&(f={nullValue:"NULL_VALUE"}),o.push(f),l++}return{arrayValue:{values:o}}})(n,t)}return(function(s,i){if((s=Ke(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return Nc(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){const o=H.fromDate(s);return{timestampValue:jr(i.serializer,o)}}if(s instanceof H){const o=new H(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:jr(i.serializer,o)}}if(s instanceof Nt)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof wt)return{bytesValue:zc(i.serializer,s._byteString)};if(s instanceof ft){const o=i.databaseId,l=s.firestore._databaseId;if(!l.isEqual(o))throw i.Sc(`Document reference is for database ${l.projectId}/${l.database} but should be for database ${o.projectId}/${o.database}`);return{referenceValue:fa(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof Ot)return(function(l,h){return{mapValue:{fields:{[Go]:{stringValue:Ho},[xr]:{arrayValue:{values:l.toArray().map((p=>{if(typeof p!="number")throw h.Sc("VectorValues must only contain numeric values.");return us(h.serializer,p)}))}}}}}})(s,i);throw i.Sc(`Unsupported field value: ${Yr(s)}`)})(n,t)}function Ca(n,t){const e={};return Uo(n)?t.path&&t.path.length>0&&t.fieldMask.push(t.path):Ae(n,((s,i)=>{const o=Va(i,t.mc(s));o!=null&&(e[s]=o)})),{mapValue:{fields:e}}}function ba(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof H||n instanceof Nt||n instanceof wt||n instanceof ft||n instanceof ys||n instanceof Ot)}function Da(n,t,e){if(!ba(e)||!Lo(e)){const s=Yr(e);throw s==="an object"?t.Sc(n+" a custom object"):t.Sc(n+" "+s)}}function Tf(n,t,e){if((t=Ke(t))instanceof _s)return t._internalPath;if(typeof t=="string")return Na(n,t);throw Gn("Field path arguments must be of type string or ",n,!1,void 0,e)}const vf=new RegExp("[~\\*/\\[\\]]");function Na(n,t,e){if(t.search(vf)>=0)throw Gn(`Invalid field path (${t}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,e);try{return new _s(...t.split("."))._internalPath}catch{throw Gn(`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,e)}}function Gn(n,t,e,s,i){const o=s&&!s.isEmpty(),l=i!==void 0;let h=`Function ${t}() called with invalid data`;e&&(h+=" (via `toFirestore()`)"),h+=". ";let f="";return(o||l)&&(f+=" (found",o&&(f+=` in field ${s}`),l&&(f+=` in document ${i}`),f+=")"),new D(S.INVALID_ARGUMENT,h+n+f)}function Af(n,t){return n.some((e=>e.isEqual(t)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oa{constructor(t,e,s,i,o){this._firestore=t,this._userDataWriter=e,this._key=s,this._document=i,this._converter=o}get id(){return this._key.path.lastSegment()}get ref(){return new ft(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const t=new If(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(t)}return this._userDataWriter.convertValue(this._document.data.value)}}get(t){if(this._document){const e=this._document.data.field(Ma("DocumentSnapshot.get",t));if(e!==null)return this._userDataWriter.convertValue(e)}}}class If extends Oa{data(){return super.data()}}function Ma(n,t){return typeof t=="string"?Na(n,t):t instanceof _s?t._internalPath:t._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wf(n,t,e){let s;return s=n?n.toFirestore(t):t,s}class Pn{constructor(t,e){this.hasPendingWrites=t,this.fromCache=e}isEqual(t){return this.hasPendingWrites===t.hasPendingWrites&&this.fromCache===t.fromCache}}class pe extends Oa{constructor(t,e,s,i,o,l){super(t,e,s,i,l),this._firestore=t,this._firestoreImpl=t,this.metadata=o}exists(){return super.exists()}data(t={}){if(this._document){if(this._converter){const e=new Nn(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(e,t)}return this._userDataWriter.convertValue(this._document.data.value,t.serverTimestamps)}}get(t,e={}){if(this._document){const s=this._document.data.field(Ma("DocumentSnapshot.get",t));if(s!==null)return this._userDataWriter.convertValue(s,e.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new D(S.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const t=this._document,e={};return e.type=pe._jsonSchemaVersion,e.bundle="",e.bundleSource="DocumentSnapshot",e.bundleName=this._key.toString(),!t||!t.isValidDocument()||!t.isFoundDocument()?e:(this._userDataWriter.convertObjectMap(t.data.value.mapValue.fields,"previous"),e.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),e)}}pe._jsonSchemaVersion="firestore/documentSnapshot/1.0",pe._jsonSchema={type:Y("string",pe._jsonSchemaVersion),bundleSource:Y("string","DocumentSnapshot"),bundleName:Y("string"),bundle:Y("string")};class Nn extends pe{data(t={}){return super.data(t)}}class ze{constructor(t,e,s,i){this._firestore=t,this._userDataWriter=e,this._snapshot=i,this.metadata=new Pn(i.hasPendingWrites,i.fromCache),this.query=s}get docs(){const t=[];return this.forEach((e=>t.push(e))),t}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(t,e){this._snapshot.docs.forEach((s=>{t.call(e,new Nn(this._firestore,this._userDataWriter,s.key,s,new Pn(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(t={}){const e=!!t.includeMetadataChanges;if(e&&this._snapshot.excludesMetadataChanges)throw new D(S.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===e||(this._cachedChanges=(function(i,o){if(i._snapshot.oldDocs.isEmpty()){let l=0;return i._snapshot.docChanges.map((h=>{const f=new Nn(i._firestore,i._userDataWriter,h.doc.key,h.doc,new Pn(i._snapshot.mutatedKeys.has(h.doc.key),i._snapshot.fromCache),i.query.converter);return h.doc,{type:"added",doc:f,oldIndex:-1,newIndex:l++}}))}{let l=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((h=>o||h.type!==3)).map((h=>{const f=new Nn(i._firestore,i._userDataWriter,h.doc.key,h.doc,new Pn(i._snapshot.mutatedKeys.has(h.doc.key),i._snapshot.fromCache),i.query.converter);let p=-1,A=-1;return h.type!==0&&(p=l.indexOf(h.doc.key),l=l.delete(h.doc.key)),h.type!==1&&(l=l.add(h.doc),A=l.indexOf(h.doc.key)),{type:Rf(h.type),doc:f,oldIndex:p,newIndex:A}}))}})(this,e),this._cachedChangesIncludeMetadataChanges=e),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new D(S.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const t={};t.type=ze._jsonSchemaVersion,t.bundleSource="QuerySnapshot",t.bundleName=Jr.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const e=[],s=[],i=[];return this.docs.forEach((o=>{o._document!==null&&(e.push(o._document),s.push(this._userDataWriter.convertObjectMap(o._document.data.value.mapValue.fields,"previous")),i.push(o.ref.path))})),t.bundle=(this._firestore,this.query._query,t.bundleName,"NOT SUPPORTED"),t}}function Rf(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return x(61501,{type:n})}}ze._jsonSchemaVersion="firestore/querySnapshot/1.0",ze._jsonSchema={type:Y("string",ze._jsonSchemaVersion),bundleSource:Y("string","QuerySnapshot"),bundleName:Y("string"),bundle:Y("string")};function Cf(n,t){const e=Qu(n.firestore,Sa),s=ff(n),i=wf(n.converter,t);return Sf(e,[Ef(yf(n.firestore),"addDoc",s._key,i,n.converter!==null,{}).toMutation(s._key,Dt.exists(!1))]).then((()=>s))}function Sf(n,t){return(function(s,i){const o=new te;return s.asyncQueue.enqueueAndForget((async()=>tf(await cf(s),i,o))),o.promise})(df(n),t)}function bf(){return new Ts("serverTimestamp")}(function(t,e=!0){(function(i){ve=i})(Pu),Mn(new On("firestore",((s,{instanceIdentifier:i,options:o})=>{const l=s.getProvider("app").getImmediate(),h=new Sa(new Bu(s.getProvider("auth-internal")),new qu(l,s.getProvider("app-check-internal")),(function(p,A){if(!Object.prototype.hasOwnProperty.apply(p.options,["projectId"]))throw new D(S.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ln(p.options.projectId,A)})(l,i),l);return o={useFetchStreams:e,...o},h._setSettings(o),h}),"PUBLIC").setMultipleInstances(!0)),je(Oi,Mi,t),je(Oi,Mi,"esm2020")})();export{Cf as a,Vf as c,bf as s};
