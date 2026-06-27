var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,n)=>{let r={};for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n||t(r,Symbol.toStringTag,{value:`Module`}),r},c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},l=(n,r,a)=>(a=n==null?{}:e(i(n)),c(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},ee=Object.prototype.hasOwnProperty;function T(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function E(e,t){return T(e.type,t,e.props)}function te(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ne(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var re=/\/+/g;function ie(e,t){return typeof e==`object`&&e&&e.key!=null?ne(``+e.key):t.toString(36)}function ae(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function oe(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,oe(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ie(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(re,`$&/`)+`/`),oe(o,r,i,``,function(e){return e})):o!=null&&(te(o)&&(o=E(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(re,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ie(a,u),c+=oe(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ie(a,u++),c+=oe(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return oe(ae(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function se(e,t,n){if(e==null)return e;var r=[],i=0;return oe(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ce(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var D=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},O={map:se,forEach:function(e,t,n){se(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return se(e,function(){t++}),t},toArray:function(e){return se(e,function(e){return e})||[]},only:function(e){if(!te(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=O,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ee.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return T(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ee.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return T(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=te,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ce}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=w.T,n={};w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,D)}catch(e){D(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}},e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.2.5`})),d=o(((e,t)=>{t.exports=u()})),f=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m)if(n(c)!==null)m=!0,S||(S=!0,te());else{var t=n(l);t!==null&&ie(x,t.startTime-e)}}var S=!1,C=-1,w=5,ee=-1;function T(){return g?!0:!(e.unstable_now()-ee<w)}function E(){if(g=!1,S){var t=e.unstable_now();ee=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&T());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ie(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?te():S=!1}}}var te;if(typeof y==`function`)te=function(){y(E)};else if(typeof MessageChannel<`u`){var ne=new MessageChannel,re=ne.port2;ne.port1.onmessage=E,te=function(){re.postMessage(null)}}else te=function(){_(E,0)};function ie(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,ie(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,te()))),r},e.unstable_shouldYield=T,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),p=o(((e,t)=>{t.exports=f()})),m=o((e=>{var t=d();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`)if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`)if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.5`})),h=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=o((e=>{var t=p(),n=d(),r=h();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function u(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function f(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=f(e),t!==null)return t;e=e.sibling}return null}var m=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),S=Symbol.for(`react.consumer`),C=Symbol.for(`react.context`),w=Symbol.for(`react.forward_ref`),ee=Symbol.for(`react.suspense`),T=Symbol.for(`react.suspense_list`),E=Symbol.for(`react.memo`),te=Symbol.for(`react.lazy`),ne=Symbol.for(`react.activity`),re=Symbol.for(`react.memo_cache_sentinel`),ie=Symbol.iterator;function ae(e){return typeof e!=`object`||!e?null:(e=ie&&e[ie]||e[`@@iterator`],typeof e==`function`?e:null)}var oe=Symbol.for(`react.client.reference`);function se(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===oe?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case ee:return`Suspense`;case T:return`SuspenseList`;case ne:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case C:return e.displayName||`Context`;case S:return(e._context.displayName||`Context`)+`.Consumer`;case w:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case E:return t=e.displayName||null,t===null?se(e.type)||`Memo`:t;case te:t=e._payload,e=e._init;try{return se(e(t))}catch{}}return null}var ce=Array.isArray,D=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,O=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,le={pending:!1,data:null,method:null,action:null},ue=[],de=-1;function fe(e){return{current:e}}function pe(e){0>de||(e.current=ue[de],ue[de]=null,de--)}function k(e,t){de++,ue[de]=e.current,e.current=t}var me=fe(null),he=fe(null),ge=fe(null),_e=fe(null);function ve(e,t){switch(k(ge,t),k(he,e),k(me,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}pe(me),k(me,e)}function ye(){pe(me),pe(he),pe(ge)}function be(e){e.memoizedState!==null&&k(_e,e);var t=me.current,n=Hd(t,e.type);t!==n&&(k(he,e),k(me,n))}function xe(e){he.current===e&&(pe(me),pe(he)),_e.current===e&&(pe(_e),Qf._currentValue=le)}var Se,Ce;function we(e){if(Se===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Se=t&&t[1]||``,Ce=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Se+e+Ce}var Te=!1;function Ee(e,t){if(!e||Te)return``;Te=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,`props`,{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,`name`,{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Te=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?we(n):``}function De(e,t){switch(e.tag){case 26:case 27:case 5:return we(e.type);case 16:return we(`Lazy`);case 13:return e.child!==t&&t!==null?we(`Suspense Fallback`):we(`Suspense`);case 19:return we(`SuspenseList`);case 0:case 15:return Ee(e.type,!1);case 11:return Ee(e.type.render,!1);case 1:return Ee(e.type,!0);case 31:return we(`Activity`);default:return``}}function Oe(e){try{var t=``,n=null;do t+=De(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var ke=Object.prototype.hasOwnProperty,Ae=t.unstable_scheduleCallback,je=t.unstable_cancelCallback,Me=t.unstable_shouldYield,Ne=t.unstable_requestPaint,Pe=t.unstable_now,Fe=t.unstable_getCurrentPriorityLevel,Ie=t.unstable_ImmediatePriority,Le=t.unstable_UserBlockingPriority,Re=t.unstable_NormalPriority,ze=t.unstable_LowPriority,Be=t.unstable_IdlePriority,Ve=t.log,He=t.unstable_setDisableYieldValue,Ue=null,We=null;function Ge(e){if(typeof Ve==`function`&&He(e),We&&typeof We.setStrictMode==`function`)try{We.setStrictMode(Ue,e)}catch{}}var Ke=Math.clz32?Math.clz32:Ye,qe=Math.log,Je=Math.LN2;function Ye(e){return e>>>=0,e===0?32:31-(qe(e)/Je|0)|0}var Xe=256,Ze=262144,Qe=4194304;function $e(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function et(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=$e(n))):i=$e(o):i=$e(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=$e(n))):i=$e(o)):i=$e(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function tt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function nt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function rt(){var e=Qe;return Qe<<=1,!(Qe&62914560)&&(Qe=4194304),e}function it(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function at(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ot(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Ke(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&st(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function st(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Ke(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function ct(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ke(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function lt(e,t){var n=t&-t;return n=n&42?1:ut(n),(n&(e.suspendedLanes|t))===0?n:0}function ut(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function dt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function ft(){var e=O.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function pt(e,t){var n=O.p;try{return O.p=e,t()}finally{O.p=n}}var mt=Math.random().toString(36).slice(2),ht=`__reactFiber$`+mt,gt=`__reactProps$`+mt,_t=`__reactContainer$`+mt,vt=`__reactEvents$`+mt,yt=`__reactListeners$`+mt,bt=`__reactHandles$`+mt,xt=`__reactResources$`+mt,St=`__reactMarker$`+mt;function Ct(e){delete e[ht],delete e[gt],delete e[vt],delete e[yt],delete e[bt]}function wt(e){var t=e[ht];if(t)return t;for(var n=e.parentNode;n;){if(t=n[_t]||n[ht]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[ht])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function Tt(e){if(e=e[ht]||e[_t]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Et(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Dt(e){var t=e[xt];return t||=e[xt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Ot(e){e[St]=!0}var kt=new Set,At={};function jt(e,t){Mt(e,t),Mt(e+`Capture`,t)}function Mt(e,t){for(At[e]=t,e=0;e<t.length;e++)kt.add(t[e])}var Nt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Pt={},Ft={};function It(e){return ke.call(Ft,e)?!0:ke.call(Pt,e)?!1:Nt.test(e)?Ft[e]=!0:(Pt[e]=!0,!1)}function Lt(e,t,n){if(It(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}function Rt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function zt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Bt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Vt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function A(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ht(e){if(!e._valueTracker){var t=Vt(e)?`checked`:`value`;e._valueTracker=A(e,t,``+e[t])}}function Ut(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Vt(e)?e.checked?`true`:`false`:e.value),e=r,e===n?!1:(t.setValue(e),!0)}function Wt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Gt=/[\n"\\]/g;function Kt(e){return e.replace(Gt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function qt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Bt(t)):e.value!==``+Bt(t)&&(e.value=``+Bt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Yt(e,o,Bt(n)):Yt(e,o,Bt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Bt(s):e.removeAttribute(`name`)}function Jt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Ht(e);return}n=n==null?``:``+Bt(n),t=t==null?n:``+Bt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Ht(e)}function Yt(e,t,n){t===`number`&&Wt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Xt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Bt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Zt(e,t,n){if(t!=null&&(t=``+Bt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Bt(n)}function Qt(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(ce(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Bt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Ht(e)}function $t(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var en=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function tn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||en.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function nn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&tn(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&tn(e,o,t[o])}function rn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var an=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),on=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function sn(e){return on.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function cn(){}var ln=null;function un(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var dn=null,fn=null;function pn(e){var t=Tt(e);if(t&&(e=t.stateNode)){var n=e[gt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(qt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Kt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[gt]||null;if(!a)throw Error(i(90));qt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Ut(r)}break a;case`textarea`:Zt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Xt(e,!!n.multiple,t,!1)}}}var mn=!1;function hn(e,t,n){if(mn)return e(t,n);mn=!0;try{return e(t)}finally{if(mn=!1,(dn!==null||fn!==null)&&(bu(),dn&&(t=dn,e=fn,fn=dn=null,pn(t),e)))for(t=0;t<e.length;t++)pn(e[t])}}function gn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[gt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=!(e===`button`||e===`input`||e===`select`||e===`textarea`)),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var _n=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),vn=!1;if(_n)try{var yn={};Object.defineProperty(yn,`passive`,{get:function(){vn=!0}}),window.addEventListener(`test`,yn,yn),window.removeEventListener(`test`,yn,yn)}catch{vn=!1}var bn=null,xn=null,Sn=null;function Cn(){if(Sn)return Sn;var e,t=xn,n=t.length,r,i=`value`in bn?bn.value:bn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Sn=i.slice(e,1<r?1-r:void 0)}function wn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Tn(){return!0}function En(){return!1}function Dn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Tn:En,this.isPropagationStopped=En,this}return m(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Tn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Tn)},persist:function(){},isPersistent:Tn}),t}var On={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},kn=Dn(On),An=m({},On,{view:0,detail:0}),jn=Dn(An),Mn,Nn,Pn,Fn=m({},An,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Pn&&(Pn&&e.type===`mousemove`?(Mn=e.screenX-Pn.screenX,Nn=e.screenY-Pn.screenY):Nn=Mn=0,Pn=e),Mn)},movementY:function(e){return`movementY`in e?e.movementY:Nn}}),j=Dn(Fn),In=Dn(m({},Fn,{dataTransfer:0})),Ln=Dn(m({},An,{relatedTarget:0})),Rn=Dn(m({},On,{animationName:0,elapsedTime:0,pseudoElement:0})),zn=Dn(m({},On,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Bn=Dn(m({},On,{data:0})),Vn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Hn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Un={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Wn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Un[e])?!!t[e]:!1}function Gn(){return Wn}var Kn=Dn(m({},An,{key:function(e){if(e.key){var t=Vn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=wn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Hn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gn,charCode:function(e){return e.type===`keypress`?wn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?wn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),qn=Dn(m({},Fn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Jn=Dn(m({},An,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gn})),Yn=Dn(m({},On,{propertyName:0,elapsedTime:0,pseudoElement:0})),Xn=Dn(m({},Fn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Zn=Dn(m({},On,{newState:0,oldState:0})),Qn=[9,13,27,32],$n=_n&&`CompositionEvent`in window,er=null;_n&&`documentMode`in document&&(er=document.documentMode);var tr=_n&&`TextEvent`in window&&!er,nr=_n&&(!$n||er&&8<er&&11>=er),rr=` `,ir=!1;function ar(e,t){switch(e){case`keyup`:return Qn.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function or(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var sr=!1;function cr(e,t){switch(e){case`compositionend`:return or(t);case`keypress`:return t.which===32?(ir=!0,rr):null;case`textInput`:return e=t.data,e===rr&&ir?null:e;default:return null}}function lr(e,t){if(sr)return e===`compositionend`||!$n&&ar(e,t)?(e=Cn(),Sn=xn=bn=null,sr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return nr&&t.locale!==`ko`?null:t.data;default:return null}}var ur={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function dr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!ur[e.type]:t===`textarea`}function fr(e,t,n,r){dn?fn?fn.push(r):fn=[r]:dn=r,t=Ed(t,`onChange`),0<t.length&&(n=new kn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var pr=null,mr=null;function hr(e){yd(e,0)}function gr(e){if(Ut(Et(e)))return e}function _r(e,t){if(e===`change`)return t}var vr=!1;if(_n){var yr;if(_n){var br=`oninput`in document;if(!br){var xr=document.createElement(`div`);xr.setAttribute(`oninput`,`return;`),br=typeof xr.oninput==`function`}yr=br}else yr=!1;vr=yr&&(!document.documentMode||9<document.documentMode)}function Sr(){pr&&(pr.detachEvent(`onpropertychange`,Cr),mr=pr=null)}function Cr(e){if(e.propertyName===`value`&&gr(mr)){var t=[];fr(t,mr,e,un(e)),hn(hr,t)}}function wr(e,t,n){e===`focusin`?(Sr(),pr=t,mr=n,pr.attachEvent(`onpropertychange`,Cr)):e===`focusout`&&Sr()}function Tr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return gr(mr)}function Er(e,t){if(e===`click`)return gr(t)}function Dr(e,t){if(e===`input`||e===`change`)return gr(t)}function Or(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var kr=typeof Object.is==`function`?Object.is:Or;function Ar(e,t){if(kr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!ke.call(t,i)||!kr(e[i],t[i]))return!1}return!0}function jr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Mr(e,t){var n=jr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=jr(n)}}function Nr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Nr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Pr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Wt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Wt(e.document)}return t}function Fr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Ir=_n&&`documentMode`in document&&11>=document.documentMode,Lr=null,Rr=null,zr=null,Br=!1;function Vr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Br||Lr==null||Lr!==Wt(r)||(r=Lr,`selectionStart`in r&&Fr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),zr&&Ar(zr,r)||(zr=r,r=Ed(Rr,`onSelect`),0<r.length&&(t=new kn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Lr)))}function Hr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Ur={animationend:Hr(`Animation`,`AnimationEnd`),animationiteration:Hr(`Animation`,`AnimationIteration`),animationstart:Hr(`Animation`,`AnimationStart`),transitionrun:Hr(`Transition`,`TransitionRun`),transitionstart:Hr(`Transition`,`TransitionStart`),transitioncancel:Hr(`Transition`,`TransitionCancel`),transitionend:Hr(`Transition`,`TransitionEnd`)},Wr={},Gr={};_n&&(Gr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Ur.animationend.animation,delete Ur.animationiteration.animation,delete Ur.animationstart.animation),`TransitionEvent`in window||delete Ur.transitionend.transition);function Kr(e){if(Wr[e])return Wr[e];if(!Ur[e])return e;var t=Ur[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Gr)return Wr[e]=t[n];return e}var qr=Kr(`animationend`),Jr=Kr(`animationiteration`),Yr=Kr(`animationstart`),Xr=Kr(`transitionrun`),Zr=Kr(`transitionstart`),Qr=Kr(`transitioncancel`),$r=Kr(`transitionend`),ei=new Map,ti=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ti.push(`scrollEnd`);function ni(e,t){ei.set(e,t),jt(t,[e])}var ri=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ii=[],ai=0,oi=0;function si(){for(var e=ai,t=oi=ai=0;t<e;){var n=ii[t];ii[t++]=null;var r=ii[t];ii[t++]=null;var i=ii[t];ii[t++]=null;var a=ii[t];if(ii[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&M(n,i,a)}}function ci(e,t,n,r){ii[ai++]=e,ii[ai++]=t,ii[ai++]=n,ii[ai++]=r,oi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function li(e,t,n,r){return ci(e,t,n,r),N(e)}function ui(e,t){return ci(e,null,null,t),N(e)}function M(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Ke(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function N(e){if(50<du)throw du=0,fu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var di={};function fi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pi(e,t,n,r){return new fi(e,t,n,r)}function mi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function hi(e,t){var n=e.alternate;return n===null?(n=pi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function gi(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function _i(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)mi(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,me.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case ne:return e=pi(31,n,t,a),e.elementType=ne,e.lanes=o,e;case y:return vi(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=pi(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case ee:return e=pi(13,n,t,a),e.elementType=ee,e.lanes=o,e;case T:return e=pi(19,n,t,a),e.elementType=T,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case C:s=10;break a;case S:s=9;break a;case w:s=11;break a;case E:s=14;break a;case te:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=pi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function vi(e,t,n,r){return e=pi(7,e,r,t),e.lanes=n,e}function yi(e,t,n){return e=pi(6,e,null,t),e.lanes=n,e}function bi(e){var t=pi(18,null,null,0);return t.stateNode=e,t}function xi(e,t,n){return t=pi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Si=new WeakMap;function Ci(e,t){if(typeof e==`object`&&e){var n=Si.get(e);return n===void 0?(t={value:e,source:t,stack:Oe(t)},Si.set(e,t),t):n}return{value:e,source:t,stack:Oe(t)}}var wi=[],Ti=0,Ei=null,Di=0,Oi=[],ki=0,Ai=null,P=1,ji=``;function Mi(e,t){wi[Ti++]=Di,wi[Ti++]=Ei,Ei=e,Di=t}function Ni(e,t,n){Oi[ki++]=P,Oi[ki++]=ji,Oi[ki++]=Ai,Ai=e;var r=P;e=ji;var i=32-Ke(r)-1;r&=~(1<<i),n+=1;var a=32-Ke(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,P=1<<32-Ke(t)+i|n<<i|r,ji=a+e}else P=1<<a|n<<i|r,ji=e}function Pi(e){e.return!==null&&(Mi(e,1),Ni(e,1,0))}function Fi(e){for(;e===Ei;)Ei=wi[--Ti],wi[Ti]=null,Di=wi[--Ti],wi[Ti]=null;for(;e===Ai;)Ai=Oi[--ki],Oi[ki]=null,ji=Oi[--ki],Oi[ki]=null,P=Oi[--ki],Oi[ki]=null}function Ii(e,t){Oi[ki++]=P,Oi[ki++]=ji,Oi[ki++]=Ai,P=t.id,ji=t.overflow,Ai=e}var Li=null,F=null,I=!1,Ri=null,zi=!1,Bi=Error(i(519));function Vi(e){throw qi(Ci(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Bi}function Hi(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[ht]=e,t[gt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),Jt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),Qt(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=cn),t=!0):t=!1,t||Vi(e,!0)}function Ui(e){for(Li=e.return;Li;)switch(Li.tag){case 5:case 31:case 13:zi=!1;return;case 27:case 3:zi=!0;return;default:Li=Li.return}}function Wi(e){if(e!==Li)return!1;if(!I)return Ui(e),I=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!==`form`&&n!==`button`)||Ud(e.type,e.memoizedProps)),n=!n),n&&F&&Vi(e),Ui(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));F=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));F=uf(e)}else t===27?(t=F,Zd(e.type)?(e=lf,lf=null,F=e):F=t):F=Li?cf(e.stateNode.nextSibling):null;return!0}function Gi(){F=Li=null,I=!1}function Ki(){var e=Ri;return e!==null&&(Zl===null?Zl=e:Zl.push.apply(Zl,e),Ri=null),e}function qi(e){Ri===null?Ri=[e]:Ri.push(e)}var Ji=fe(null),Yi=null,Xi=null;function Zi(e,t,n){k(Ji,t._currentValue),t._currentValue=n}function Qi(e){e._currentValue=Ji.current,pe(Ji)}function $i(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ea(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),$i(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),$i(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ta(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;kr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===_e.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&ea(t,e,n,r),t.flags|=262144}function na(e){for(e=e.firstContext;e!==null;){if(!kr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ra(e){Yi=e,Xi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ia(e){return oa(Yi,e)}function aa(e,t){return Yi===null&&ra(e),oa(e,t)}function oa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Xi===null){if(e===null)throw Error(i(308));Xi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Xi=Xi.next=t;return n}var sa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ca=t.unstable_scheduleCallback,la=t.unstable_NormalPriority,ua={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function da(){return{controller:new sa,data:new Map,refCount:0}}function fa(e){e.refCount--,e.refCount===0&&ca(la,function(){e.controller.abort()})}var pa=null,ma=0,ha=0,ga=null;function _a(e,t){if(pa===null){var n=pa=[];ma=0,ha=dd(),ga={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ma++,t.then(va,va),t}function va(){if(--ma===0&&pa!==null){ga!==null&&(ga.status=`fulfilled`);var e=pa;pa=null,ha=0,ga=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ya(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ba=D.S;D.S=function(e,t){eu=Pe(),typeof t==`object`&&t&&typeof t.then==`function`&&_a(e,t),ba!==null&&ba(e,t)};var xa=fe(null);function Sa(){var e=xa.current;return e===null?q.pooledCache:e}function Ca(e,t){t===null?k(xa,xa.current):k(xa,t.pool)}function wa(){var e=Sa();return e===null?null:{parent:ua._currentValue,pool:e}}var Ta=Error(i(460)),Ea=Error(i(474)),Da=Error(i(542)),Oa={then:function(){}};function ka(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Aa(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(cn,cn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Pa(e),e;default:if(typeof t.status==`string`)t.then(cn,cn);else{if(e=q,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Pa(e),e}throw Ma=t,Ta}}function ja(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Ma=e,Ta):e}}var Ma=null;function Na(){if(Ma===null)throw Error(i(459));var e=Ma;return Ma=null,e}function Pa(e){if(e===Ta||e===Da)throw Error(i(483))}var Fa=null,Ia=0;function La(e){var t=Ia;return Ia+=1,Fa===null&&(Fa=[]),Aa(Fa,e,t)}function Ra(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function za(e,t){throw t.$$typeof===g?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Ba(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=hi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=yi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===te&&ja(i)===t.type)?(t=a(t,n.props),Ra(t,n),t.return=e,t):(t=_i(n.type,n.key,n.props,null,e.mode,r),Ra(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=xi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=vi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=yi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=_i(t.type,t.key,t.props,null,e.mode,n),Ra(n,t),n.return=e,n;case v:return t=xi(t,e.mode,n),t.return=e,t;case te:return t=ja(t),f(e,t,n)}if(ce(t)||ae(t))return t=vi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,La(t),n);if(t.$$typeof===C)return f(e,aa(e,t),n);za(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case te:return n=ja(n),p(e,t,n,r)}if(ce(n)||ae(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,La(n),r);if(n.$$typeof===C)return p(e,t,aa(e,n),r);za(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case te:return r=ja(r),m(e,t,n,r,i)}if(ce(r)||ae(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,La(r),i);if(r.$$typeof===C)return m(e,t,n,aa(t,r),i);za(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),I&&Mi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return I&&Mi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),I&&Mi(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),I&&Mi(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return I&&Mi(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),I&&Mi(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case _:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===te&&ja(l)===r.type){n(e,r.sibling),c=a(r,o.props),Ra(c,o),c.return=e,e=c;break a}n(e,r);break}else t(e,r);r=r.sibling}o.type===y?(c=vi(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=_i(o.type,o.key,o.props,null,e.mode,c),Ra(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l)if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}else{n(e,r);break}else t(e,r);r=r.sibling}c=xi(o,e.mode,c),c.return=e,e=c}return s(e);case te:return o=ja(o),b(e,r,o,c)}if(ce(o))return h(e,r,o,c);if(ae(o)){if(l=ae(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,La(o),c);if(o.$$typeof===C)return b(e,r,aa(e,o),c);za(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=yi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Ia=0;var i=b(e,t,n,r);return Fa=null,i}catch(t){if(t===Ta||t===Da)throw t;var a=pi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Va=Ba(!0),Ha=Ba(!1),Ua=!1;function Wa(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ga(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ka(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function qa(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=N(e),M(e,null,n),t}return ci(e,r,t,n),N(e)}function L(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ct(e,n)}}function Ja(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var R=!1;function Ya(){if(R){var e=ga;if(e!==null)throw e}}function z(e,t,n,r){R=!1;var i=e.updateQueue;Ua=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===ha&&(R=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var h=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(h=g.payload,typeof h==`function`){d=h.call(_,d,f);break a}d=h;break a;case 3:h.flags=h.flags&-65537|128;case 0:if(h=g.payload,f=typeof h==`function`?h.call(_,d,f):h,f==null)break a;d=m({},d,f);break a;case 2:Ua=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Gl|=o,e.lanes=o,e.memoizedState=d}}function Xa(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Za(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Xa(n[e],t)}var Qa=fe(null),$a=fe(0);function eo(e,t){e=Ul,k($a,e),k(Qa,t),Ul=e|t.baseLanes}function to(){k($a,Ul),k(Qa,Qa.current)}function no(){Ul=$a.current,pe(Qa),pe($a)}var ro=fe(null),io=null;function ao(e){var t=e.alternate;k(uo,uo.current&1),k(ro,e),io===null&&(t===null||Qa.current!==null||t.memoizedState!==null)&&(io=e)}function oo(e){k(uo,uo.current),k(ro,e),io===null&&(io=e)}function so(e){e.tag===22?(k(uo,uo.current),k(ro,e),io===null&&(io=e)):co(e)}function co(){k(uo,uo.current),k(ro,ro.current)}function lo(e){pe(ro),io===e&&(io=null),pe(uo)}var uo=fe(0);function fo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var po=0,B=null,V=null,mo=null,ho=!1,go=!1,_o=!1,vo=0,yo=0,bo=null,xo=0;function H(){throw Error(i(321))}function So(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!kr(e[n],t[n]))return!1;return!0}function Co(e,t,n,r,i,a){return po=a,B=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,D.H=e===null||e.memoizedState===null?zs:Bs,_o=!1,a=n(r,i),_o=!1,go&&(a=To(t,n,r,i)),wo(e),a}function wo(e){D.H=Rs;var t=V!==null&&V.next!==null;if(po=0,mo=V=B=null,ho=!1,yo=0,bo=null,t)throw Error(i(300));e===null||rc||(e=e.dependencies,e!==null&&na(e)&&(rc=!0))}function To(e,t,n,r){B=e;var a=0;do{if(go&&(bo=null),yo=0,go=!1,25<=a)throw Error(i(301));if(a+=1,mo=V=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}D.H=Vs,o=t(n,r)}while(go);return o}function Eo(){var e=D.H,t=e.useState()[0];return t=typeof t.then==`function`?Mo(t):t,e=e.useState()[0],(V===null?null:V.memoizedState)!==e&&(B.flags|=1024),t}function Do(){var e=vo!==0;return vo=0,e}function Oo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ko(e){if(ho){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}ho=!1}po=0,mo=V=B=null,go=!1,yo=vo=0,bo=null}function Ao(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mo===null?B.memoizedState=mo=e:mo=mo.next=e,mo}function U(){if(V===null){var e=B.alternate;e=e===null?null:e.memoizedState}else e=V.next;var t=mo===null?B.memoizedState:mo.next;if(t!==null)mo=t,V=e;else{if(e===null)throw B.alternate===null?Error(i(467)):Error(i(310));V=e,e={memoizedState:V.memoizedState,baseState:V.baseState,baseQueue:V.baseQueue,queue:V.queue,next:null},mo===null?B.memoizedState=mo=e:mo=mo.next=e}return mo}function jo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Mo(e){var t=yo;return yo+=1,bo===null&&(bo=[]),e=Aa(bo,e,t),t=B,(mo===null?t.memoizedState:mo.next)===null&&(t=t.alternate,D.H=t===null||t.memoizedState===null?zs:Bs),e}function No(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return Mo(e);if(e.$$typeof===C)return ia(e)}throw Error(i(438,String(e)))}function Po(e){var t=null,n=B.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=B.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=jo(),B.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=re;return t.index++,n}function Fo(e,t){return typeof t==`function`?t(e):t}function Io(e){return Lo(U(),V,e)}function Lo(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(po&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ha&&(d=!0);else if((po&p)===p){u=u.next,p===ha&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,B.lanes|=p,Gl|=p;f=u.action,_o&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,B.lanes|=f,Gl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!kr(o,e.memoizedState)&&(rc=!0,d&&(n=ga,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Ro(e){var t=U(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);kr(o,t.memoizedState)||(rc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function zo(e,t,n){var r=B,a=U(),o=I;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!kr((V||a).memoizedState,n);if(s&&(a.memoizedState=n,rc=!0),a=a.queue,us(Ho.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||mo!==null&&mo.memoizedState.tag&1){if(r.flags|=2048,as(9,{destroy:void 0},Vo.bind(null,r,a,n,t),null),q===null)throw Error(i(349));o||po&127||Bo(r,t,n)}return n}function Bo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=B.updateQueue,t===null?(t=jo(),B.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Vo(e,t,n,r){t.value=n,t.getSnapshot=r,Uo(t)&&Wo(e)}function Ho(e,t,n){return n(function(){Uo(t)&&Wo(e)})}function Uo(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!kr(e,n)}catch{return!0}}function Wo(e){var t=ui(e,2);t!==null&&hu(t,e,2)}function Go(e){var t=Ao();if(typeof e==`function`){var n=e;if(e=n(),_o){Ge(!0);try{n()}finally{Ge(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fo,lastRenderedState:e},t}function Ko(e,t,n,r){return e.baseState=n,Lo(e,V,typeof r==`function`?r:Fo)}function qo(e,t,n,r,a){if(Fs(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};D.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Jo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Jo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=D.T,o={};D.T=o;try{var s=n(i,r),c=D.S;c!==null&&c(o,s),Yo(e,t,s)}catch(n){Zo(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),D.T=a}}else try{a=n(i,r),Yo(e,t,a)}catch(n){Zo(e,t,n)}}function Yo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Xo(e,t,n)},function(n){return Zo(e,t,n)}):Xo(e,t,n)}function Xo(e,t,n){t.status=`fulfilled`,t.value=n,Qo(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Jo(e,n)))}function Zo(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Qo(t),t=t.next;while(t!==r)}e.action=null}function Qo(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function $o(e,t){return t}function es(e,t){if(I){var n=q.formState;if(n!==null){a:{var r=B;if(I){if(F){b:{for(var i=F,a=zi;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){F=cf(i.nextSibling),r=i.data===`F!`;break a}}Vi(r)}r=!1}r&&(t=n[0])}}return n=Ao(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$o,lastRenderedState:t},n.queue=r,n=Ms.bind(null,B,r),r.dispatch=n,r=Go(!1),a=Ps.bind(null,B,!1,r.queue),r=Ao(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=qo.bind(null,B,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function ts(e){return ns(U(),V,e)}function ns(e,t,n){if(t=Lo(e,t,$o)[0],e=Io(Fo)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=Mo(t)}catch(e){throw e===Ta?Da:e}else r=t;t=U();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(B.flags|=2048,as(9,{destroy:void 0},rs.bind(null,i,n),null)),[r,a,e]}function rs(e,t){e.action=t}function is(e){var t=U(),n=V;if(n!==null)return ns(t,n,e);U(),t=t.memoizedState,n=U();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function as(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=B.updateQueue,t===null&&(t=jo(),B.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function os(){return U().memoizedState}function ss(e,t,n,r){var i=Ao();B.flags|=e,i.memoizedState=as(1|t,{destroy:void 0},n,r===void 0?null:r)}function cs(e,t,n,r){var i=U();r=r===void 0?null:r;var a=i.memoizedState.inst;V!==null&&r!==null&&So(r,V.memoizedState.deps)?i.memoizedState=as(t,a,n,r):(B.flags|=e,i.memoizedState=as(1|t,a,n,r))}function ls(e,t){ss(8390656,8,e,t)}function us(e,t){cs(2048,8,e,t)}function ds(e){B.flags|=4;var t=B.updateQueue;if(t===null)t=jo(),B.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function fs(e){var t=U().memoizedState;return ds({ref:t,nextImpl:e}),function(){if(K&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function ps(e,t){return cs(4,2,e,t)}function ms(e,t){return cs(4,4,e,t)}function hs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function gs(e,t,n){n=n==null?null:n.concat([e]),cs(4,4,hs.bind(null,t,e),n)}function _s(){}function vs(e,t){var n=U();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&So(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function ys(e,t){var n=U();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&So(t,r[1]))return r[0];if(r=e(),_o){Ge(!0);try{e()}finally{Ge(!1)}}return n.memoizedState=[r,t],r}function bs(e,t,n){return n===void 0||po&1073741824&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=mu(),B.lanes|=e,Gl|=e,n)}function xs(e,t,n,r){return kr(n,t)?n:Qa.current===null?!(po&42)||po&1073741824&&!(Y&261930)?(rc=!0,e.memoizedState=n):(e=mu(),B.lanes|=e,Gl|=e,t):(e=bs(e,n,r),kr(e,t)||(rc=!0),e)}function Ss(e,t,n,r,i){var a=O.p;O.p=a!==0&&8>a?a:8;var o=D.T,s={};D.T=s,Ps(e,!1,t,n);try{var c=i(),l=D.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Ns(e,t,ya(c,r),pu(e)):Ns(e,t,r,pu(e))}catch(n){Ns(e,t,{then:function(){},status:`rejected`,reason:n},pu())}finally{O.p=a,o!==null&&s.types!==null&&(o.types=s.types),D.T=o}}function Cs(){}function ws(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=Ts(e).queue;Ss(e,a,t,le,n===null?Cs:function(){return Es(e),n(r)})}function Ts(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:le,baseState:le,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fo,lastRenderedState:le},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fo,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Es(e){var t=Ts(e);t.next===null&&(t=e.alternate.memoizedState),Ns(e,t.next.queue,{},pu())}function Ds(){return ia(Qf)}function Os(){return U().memoizedState}function ks(){return U().memoizedState}function As(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=pu();e=Ka(n);var r=qa(t,e,n);r!==null&&(hu(r,t,n),L(r,t,n)),t={cache:da()},e.payload=t;return}t=t.return}}function js(e,t,n){var r=pu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Fs(e)?Is(t,n):(n=li(e,t,n,r),n!==null&&(hu(n,e,r),Ls(n,t,r)))}function Ms(e,t,n){Ns(e,t,n,pu())}function Ns(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Fs(e))Is(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,kr(s,o))return ci(e,t,i,0),q===null&&si(),!1}catch{}if(n=li(e,t,i,r),n!==null)return hu(n,e,r),Ls(n,t,r),!0}return!1}function Ps(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Fs(e)){if(t)throw Error(i(479))}else t=li(e,n,r,2),t!==null&&hu(t,e,2)}function Fs(e){var t=e.alternate;return e===B||t!==null&&t===B}function Is(e,t){go=ho=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ls(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ct(e,n)}}var Rs={readContext:ia,use:No,useCallback:H,useContext:H,useEffect:H,useImperativeHandle:H,useLayoutEffect:H,useInsertionEffect:H,useMemo:H,useReducer:H,useRef:H,useState:H,useDebugValue:H,useDeferredValue:H,useTransition:H,useSyncExternalStore:H,useId:H,useHostTransitionStatus:H,useFormState:H,useActionState:H,useOptimistic:H,useMemoCache:H,useCacheRefresh:H};Rs.useEffectEvent=H;var zs={readContext:ia,use:No,useCallback:function(e,t){return Ao().memoizedState=[e,t===void 0?null:t],e},useContext:ia,useEffect:ls,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),ss(4194308,4,hs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ss(4194308,4,e,t)},useInsertionEffect:function(e,t){ss(4,2,e,t)},useMemo:function(e,t){var n=Ao();t=t===void 0?null:t;var r=e();if(_o){Ge(!0);try{e()}finally{Ge(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Ao();if(n!==void 0){var i=n(t);if(_o){Ge(!0);try{n(t)}finally{Ge(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=js.bind(null,B,e),[r.memoizedState,e]},useRef:function(e){var t=Ao();return e={current:e},t.memoizedState=e},useState:function(e){e=Go(e);var t=e.queue,n=Ms.bind(null,B,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:_s,useDeferredValue:function(e,t){return bs(Ao(),e,t)},useTransition:function(){var e=Go(!1);return e=Ss.bind(null,B,e.queue,!0,!1),Ao().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=B,a=Ao();if(I){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),q===null)throw Error(i(349));Y&127||Bo(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,ls(Ho.bind(null,r,o,e),[e]),r.flags|=2048,as(9,{destroy:void 0},Vo.bind(null,r,o,n,t),null),n},useId:function(){var e=Ao(),t=q.identifierPrefix;if(I){var n=ji,r=P;n=(r&~(1<<32-Ke(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=vo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=xo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Ds,useFormState:es,useActionState:es,useOptimistic:function(e){var t=Ao();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ps.bind(null,B,!0,n),n.dispatch=t,[e,t]},useMemoCache:Po,useCacheRefresh:function(){return Ao().memoizedState=As.bind(null,B)},useEffectEvent:function(e){var t=Ao(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Bs={readContext:ia,use:No,useCallback:vs,useContext:ia,useEffect:us,useImperativeHandle:gs,useInsertionEffect:ps,useLayoutEffect:ms,useMemo:ys,useReducer:Io,useRef:os,useState:function(){return Io(Fo)},useDebugValue:_s,useDeferredValue:function(e,t){return xs(U(),V.memoizedState,e,t)},useTransition:function(){var e=Io(Fo)[0],t=U().memoizedState;return[typeof e==`boolean`?e:Mo(e),t]},useSyncExternalStore:zo,useId:Os,useHostTransitionStatus:Ds,useFormState:ts,useActionState:ts,useOptimistic:function(e,t){return Ko(U(),V,e,t)},useMemoCache:Po,useCacheRefresh:ks};Bs.useEffectEvent=fs;var Vs={readContext:ia,use:No,useCallback:vs,useContext:ia,useEffect:us,useImperativeHandle:gs,useInsertionEffect:ps,useLayoutEffect:ms,useMemo:ys,useReducer:Ro,useRef:os,useState:function(){return Ro(Fo)},useDebugValue:_s,useDeferredValue:function(e,t){var n=U();return V===null?bs(n,e,t):xs(n,V.memoizedState,e,t)},useTransition:function(){var e=Ro(Fo)[0],t=U().memoizedState;return[typeof e==`boolean`?e:Mo(e),t]},useSyncExternalStore:zo,useId:Os,useHostTransitionStatus:Ds,useFormState:is,useActionState:is,useOptimistic:function(e,t){var n=U();return V===null?(n.baseState=e,[e,n.queue.dispatch]):Ko(n,V,e,t)},useMemoCache:Po,useCacheRefresh:ks};Vs.useEffectEvent=fs;function Hs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:m({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Us={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ka(r);i.payload=t,n!=null&&(i.callback=n),t=qa(e,i,r),t!==null&&(hu(t,e,r),L(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ka(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=qa(e,i,r),t!==null&&(hu(t,e,r),L(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pu(),r=Ka(n);r.tag=2,t!=null&&(r.callback=t),t=qa(e,r,n),t!==null&&(hu(t,e,n),L(t,e,n))}};function Ws(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Ar(n,r)||!Ar(i,a):!0}function Gs(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Us.enqueueReplaceState(t,t.state,null)}function Ks(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=m({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function qs(e){ri(e)}function Js(e){console.error(e)}function Ys(e){ri(e)}function Xs(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Zs(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Qs(e,t,n){return n=Ka(n),n.tag=3,n.payload={element:null},n.callback=function(){Xs(e,t)},n}function $s(e){return e=Ka(e),e.tag=3,e}function ec(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Zs(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Zs(t,n,r),typeof i!=`function`&&(ru===null?ru=new Set([this]):ru.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function tc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ta(t,n,a,!0),n=ro.current,n!==null){switch(n.tag){case 31:case 13:return io===null?Du():n.alternate===null&&Wl===0&&(Wl=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Oa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,a)),!1;case 22:return n.flags|=65536,r===Oa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,a)),!1}throw Error(i(435,n.tag))}return Gu(e,r,a),Du(),!1}if(I)return t=ro.current,t===null?(r!==Bi&&(t=Error(i(423),{cause:r}),qi(Ci(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Ci(r,n),a=Qs(e.stateNode,r,a),Ja(e,a),Wl!==4&&(Wl=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Bi&&(e=Error(i(422),{cause:r}),qi(Ci(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Ci(o,n),Xl===null?Xl=[o]:Xl.push(o),Wl!==4&&(Wl=2),t===null)return!0;r=Ci(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Qs(n.stateNode,r,e),Ja(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(ru===null||!ru.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=$s(a),ec(a,e,n,r),Ja(n,a),!1}n=n.return}while(n!==null);return!1}var nc=Error(i(461)),rc=!1;function ic(e,t,n,r){t.child=e===null?Ha(t,null,n,r):Va(t,e.child,n,r)}function ac(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ra(t),r=Co(e,t,n,o,a,i),s=Do(),e!==null&&!rc?(Oo(e,t,i),kc(e,t,i)):(I&&s&&Pi(t),t.flags|=1,ic(e,t,r,i),t.child)}function oc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!mi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,sc(e,t,a,r,i)):(e=_i(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Ac(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Ar:n,n(o,r)&&e.ref===t.ref)return kc(e,t,i)}return t.flags|=1,e=hi(a,r),e.ref=t.ref,e.return=t,t.child=e}function sc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Ar(a,r)&&e.ref===t.ref)if(rc=!1,t.pendingProps=r=a,Ac(e,i))e.flags&131072&&(rc=!0);else return t.lanes=e.lanes,kc(e,t,i)}return hc(e,t,n,r,i)}function cc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return uc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ca(t,a===null?null:a.cachePool),a===null?to():eo(t,a),so(t);else return r=t.lanes=536870912,uc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ca(t,null),to(),co(t)):(Ca(t,a.cachePool),eo(t,a),co(t),t.memoizedState=null);return ic(e,t,i,n),t.child}function lc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function uc(e,t,n,r,i){var a=Sa();return a=a===null?null:{parent:ua._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ca(t,null),to(),so(t),e!==null&&ta(e,t,r,!0),t.childLanes=i,null}function dc(e,t){return t=wc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function fc(e,t,n){return Va(t,e.child,null,n),e=dc(t,t.pendingProps),e.flags|=2,lo(t),t.memoizedState=null,e}function pc(e,t,n){var r=t.pendingProps,a=(t.flags&128)!=0;if(t.flags&=-129,e===null){if(I){if(r.mode===`hidden`)return e=dc(t,r),t.lanes=536870912,lc(null,e);if(oo(t),(e=F)?(e=rf(e,zi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ai===null?null:{id:P,overflow:ji},retryLane:536870912,hydrationErrors:null},n=bi(e),n.return=t,t.child=n,Li=t,F=null)):e=null,e===null)throw Vi(t);return t.lanes=536870912,null}return dc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(oo(t),a)if(t.flags&256)t.flags&=-257,t=fc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558));else if(rc||ta(e,t,n,!1),a=(n&e.childLanes)!==0,rc||a){if(r=q,r!==null&&(s=lt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ui(e,s),hu(r,e,s),nc;Du(),t=fc(e,t,n)}else e=o.treeContext,F=cf(s.nextSibling),Li=t,I=!0,Ri=null,zi=!1,e!==null&&Ii(t,e),t=dc(t,r),t.flags|=4096;return t}return e=hi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function mc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function hc(e,t,n,r,i){return ra(t),n=Co(e,t,n,r,void 0,i),r=Do(),e!==null&&!rc?(Oo(e,t,i),kc(e,t,i)):(I&&r&&Pi(t),t.flags|=1,ic(e,t,n,i),t.child)}function gc(e,t,n,r,i,a){return ra(t),t.updateQueue=null,n=To(t,r,n,i),wo(e),r=Do(),e!==null&&!rc?(Oo(e,t,a),kc(e,t,a)):(I&&r&&Pi(t),t.flags|=1,ic(e,t,n,a),t.child)}function _c(e,t,n,r,i){if(ra(t),t.stateNode===null){var a=di,o=n.contextType;typeof o==`object`&&o&&(a=ia(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Us,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Wa(t),o=n.contextType,a.context=typeof o==`object`&&o?ia(o):di,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Hs(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Us.enqueueReplaceState(a,a.state,null),z(t,r,a,i),Ya(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Ks(n,s);a.props=c;var l=a.context,u=n.contextType;o=di,typeof u==`object`&&u&&(o=ia(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Gs(t,a,r,o),Ua=!1;var f=t.memoizedState;a.state=f,z(t,r,a,i),Ya(),l=t.memoizedState,s||f!==l||Ua?(typeof d==`function`&&(Hs(t,n,d,r),l=t.memoizedState),(c=Ua||Ws(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Ga(e,t),o=t.memoizedProps,u=Ks(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=di,typeof l==`object`&&l&&(c=ia(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Gs(t,a,r,c),Ua=!1,f=t.memoizedState,a.state=f,z(t,r,a,i),Ya();var p=t.memoizedState;o!==d||f!==p||Ua||e!==null&&e.dependencies!==null&&na(e.dependencies)?(typeof s==`function`&&(Hs(t,n,s,r),p=t.memoizedState),(u=Ua||Ws(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&na(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,mc(e,t),r=(t.flags&128)!=0,a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Va(t,e.child,null,i),t.child=Va(t,null,n,i)):ic(e,t,n,i),t.memoizedState=a.state,e=t.child):e=kc(e,t,i),e}function vc(e,t,n,r){return Gi(),t.flags|=256,ic(e,t,n,r),t.child}var yc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function bc(e){return{baseLanes:e,cachePool:wa()}}function xc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Jl),e}function Sc(e,t,n){var r=t.pendingProps,a=!1,o=(t.flags&128)!=0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(uo.current&2)!=0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!=0,t.flags&=-33,e===null){if(I){if(a?ao(t):co(t),(e=F)?(e=rf(e,zi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ai===null?null:{id:P,overflow:ji},retryLane:536870912,hydrationErrors:null},n=bi(e),n.return=t,t.child=n,Li=t,F=null)):e=null,e===null)throw Vi(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(co(t),a=t.mode,c=wc({mode:`hidden`,children:c},a),r=vi(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=bc(n),r.childLanes=xc(e,s,n),t.memoizedState=yc,lc(null,r)):(ao(t),Cc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(ao(t),t.flags&=-257,t=Tc(e,t,n)):t.memoizedState===null?(co(t),c=r.fallback,a=t.mode,r=wc({mode:`visible`,children:r.children},a),c=vi(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Va(t,e.child,null,n),r=t.child,r.memoizedState=bc(n),r.childLanes=xc(e,s,n),t.memoizedState=yc,t=lc(null,r)):(co(t),t.child=e.child,t.flags|=128,t=null);else if(ao(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,qi({value:r,source:null,stack:null}),t=Tc(e,t,n)}else if(rc||ta(e,t,n,!1),s=(n&e.childLanes)!==0,rc||s){if(s=q,s!==null&&(r=lt(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,ui(e,r),hu(s,e,r),nc;af(c)||Du(),t=Tc(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,F=cf(c.nextSibling),Li=t,I=!0,Ri=null,zi=!1,e!==null&&Ii(t,e),t=Cc(t,r.children),t.flags|=4096);return t}return a?(co(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=hi(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=vi(c,a,n,null),c.flags|=2):c=hi(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,lc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=bc(n):(a=c.cachePool,a===null?a=wa():(l=ua._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=xc(e,s,n),t.memoizedState=yc,lc(e.child,r)):(ao(t),n=e.child,e=n.sibling,n=hi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function Cc(e,t){return t=wc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function wc(e,t){return e=pi(22,e,null,t),e.lanes=0,e}function Tc(e,t,n){return Va(t,e.child,null,n),e=Cc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ec(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),$i(e.return,t,n)}function Dc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Oc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=uo.current,s=(o&2)!=0;if(s?(o=o&1|2,t.flags|=128):o&=1,k(uo,o),ic(e,t,r,n),r=I?Di:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ec(e,n,t);else if(e.tag===19)Ec(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&fo(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Dc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&fo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Dc(t,!0,n,null,a,r);break;case`together`:Dc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function kc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ta(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=hi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=hi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Ac(e,t){return(e.lanes&t)===0?(e=e.dependencies,!!(e!==null&&na(e))):!0}function jc(e,t,n){switch(t.tag){case 3:ve(t,t.stateNode.containerInfo),Zi(t,ua,e.memoizedState.cache),Gi();break;case 27:case 5:be(t);break;case 4:ve(t,t.stateNode.containerInfo);break;case 10:Zi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,oo(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(ao(t),e=kc(e,t,n),e===null?null:e.sibling):Sc(e,t,n):(ao(t),t.flags|=128,null);ao(t);break;case 19:var i=(e.flags&128)!=0;if(r=(n&t.childLanes)!==0,r||=(ta(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Oc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),k(uo,uo.current),r)break;return null;case 22:return t.lanes=0,cc(e,t,n,t.pendingProps);case 24:Zi(t,ua,e.memoizedState.cache)}return kc(e,t,n)}function Mc(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)rc=!0;else{if(!Ac(e,n)&&!(t.flags&128))return rc=!1,jc(e,t,n);rc=!!(e.flags&131072)}else rc=!1,I&&t.flags&1048576&&Ni(t,Di,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=ja(t.elementType),t.type=e,typeof e==`function`)mi(e)?(r=Ks(e,r),t.tag=1,t=_c(null,t,e,r,n)):(t.tag=0,t=hc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===w){t.tag=11,t=ac(null,t,e,r,n);break a}else if(a===E){t.tag=14,t=oc(null,t,e,r,n);break a}}throw t=se(e)||e,Error(i(306,t,``))}}return t;case 0:return hc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Ks(r,t.pendingProps),_c(e,t,r,a,n);case 3:a:{if(ve(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Ga(e,t),z(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Zi(t,ua,r),r!==o.cache&&ea(t,[ua],n,!0),Ya(),r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=vc(e,t,r,n);break a}else if(r!==a){a=Ci(Error(i(424)),t),qi(a),t=vc(e,t,r,n);break a}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(F=cf(e.firstChild),Li=t,I=!0,Ri=null,zi=!0,n=Ha(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Gi(),r===a){t=kc(e,t,n);break a}ic(e,t,r,n)}t=t.child}return t;case 26:return mc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:I||(n=t.type,e=t.pendingProps,r=Bd(ge.current).createElement(n),r[ht]=t,r[gt]=e,Pd(r,n,e),Ot(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return be(t),e===null&&I&&(r=t.stateNode=ff(t.type,t.pendingProps,ge.current),Li=t,zi=!0,a=F,Zd(t.type)?(lf=a,F=cf(r.firstChild)):F=a),ic(e,t,t.pendingProps.children,n),mc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&I&&((a=r=F)&&(r=tf(r,t.type,t.pendingProps,zi),r===null?a=!1:(t.stateNode=r,Li=t,F=cf(r.firstChild),zi=!1,a=!0)),a||Vi(t)),be(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Co(e,t,Eo,null,null,n),Qf._currentValue=a),mc(e,t),ic(e,t,r,n),t.child;case 6:return e===null&&I&&((e=n=F)&&(n=nf(n,t.pendingProps,zi),n===null?e=!1:(t.stateNode=n,Li=t,F=null,e=!0)),e||Vi(t)),null;case 13:return Sc(e,t,n);case 4:return ve(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Va(t,null,r,n):ic(e,t,r,n),t.child;case 11:return ac(e,t,t.type,t.pendingProps,n);case 7:return ic(e,t,t.pendingProps,n),t.child;case 8:return ic(e,t,t.pendingProps.children,n),t.child;case 12:return ic(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Zi(t,t.type,r.value),ic(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,ra(t),a=ia(a),r=r(a),t.flags|=1,ic(e,t,r,n),t.child;case 14:return oc(e,t,t.type,t.pendingProps,n);case 15:return sc(e,t,t.type,t.pendingProps,n);case 19:return Oc(e,t,n);case 31:return pc(e,t,n);case 22:return cc(e,t,n,t.pendingProps);case 24:return ra(t),r=ia(ua),e===null?(a=Sa(),a===null&&(a=q,o=da(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Wa(t),Zi(t,ua,a)):((e.lanes&n)!==0&&(Ga(e,t),z(t,null,null,n),Ya()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Zi(t,ua,r),r!==a.cache&&ea(t,[ua],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Zi(t,ua,r))),ic(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Nc(e){e.flags|=4}function Pc(e,t,n,r,i){if((t=(e.mode&32)!=0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw Ma=Oa,Ea}else e.flags&=-16777217}function Fc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t))if(wu())e.flags|=8192;else throw Ma=Oa,Ea}function Ic(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:rt(),e.lanes|=t,Yl|=t)}function Lc(e,t){if(!I)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function W(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Rc(e,t,n){var r=t.pendingProps;switch(Fi(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return W(t),null;case 1:return W(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Qi(ua),ye(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Wi(t)?Nc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ki())),W(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Nc(t),o===null?(W(t),Pc(t,a,null,r,n)):(W(t),Fc(t,o))):o?o===e.memoizedState?(W(t),t.flags&=-16777217):(Nc(t),W(t),Fc(t,o)):(e=e.memoizedProps,e!==r&&Nc(t),W(t),Pc(t,a,e,r,n)),null;case 27:if(xe(t),n=ge.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Nc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return W(t),null}e=me.current,Wi(t)?Hi(t,e):(e=ff(a,r,n),t.stateNode=e,Nc(t))}return W(t),null;case 5:if(xe(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Nc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return W(t),null}if(o=me.current,Wi(t))Hi(t,o);else{var s=Bd(ge.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[ht]=t,o[gt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Nc(t)}}return W(t),Pc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Nc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=ge.current,Wi(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=Li,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[ht]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Vi(t,!0)}else e=Bd(e).createTextNode(r),e[ht]=t,t.stateNode=e}return W(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Wi(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[ht]=t}else Gi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),e=!1}else n=Ki(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(lo(t),t):(lo(t),null);if(t.flags&128)throw Error(i(558))}return W(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Wi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[ht]=t}else Gi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),a=!1}else a=Ki(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(lo(t),t):(lo(t),null)}return lo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Ic(t,t.updateQueue),W(t),null);case 4:return ye(),e===null&&Sd(t.stateNode.containerInfo),W(t),null;case 10:return Qi(t.type),W(t),null;case 19:if(pe(uo),r=t.memoizedState,r===null)return W(t),null;if(a=(t.flags&128)!=0,o=r.rendering,o===null)if(a)Lc(r,!1);else{if(Wl!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=fo(e),o!==null){for(t.flags|=128,Lc(r,!1),e=o.updateQueue,t.updateQueue=e,Ic(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)gi(n,e),n=n.sibling;return k(uo,uo.current&1|2),I&&Mi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Pe()>tu&&(t.flags|=128,a=!0,Lc(r,!1),t.lanes=4194304)}else{if(!a)if(e=fo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Ic(t,e),Lc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!I)return W(t),null}else 2*Pe()-r.renderingStartTime>tu&&n!==536870912&&(t.flags|=128,a=!0,Lc(r,!1),t.lanes=4194304);r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(W(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Pe(),e.sibling=null,n=uo.current,k(uo,a?n&1|2:n&1),I&&Mi(t,r.treeForkCount),e);case 22:case 23:return lo(t),no(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(W(t),t.subtreeFlags&6&&(t.flags|=8192)):W(t),n=t.updateQueue,n!==null&&Ic(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&pe(xa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Qi(ua),W(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function zc(e,t){switch(Fi(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Qi(ua),ye(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return xe(t),null;case 31:if(t.memoizedState!==null){if(lo(t),t.alternate===null)throw Error(i(340));Gi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(lo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Gi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return pe(uo),null;case 4:return ye(),null;case 10:return Qi(t.type),null;case 22:case 23:return lo(t),no(),e!==null&&pe(xa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Qi(ua),null;case 25:return null;default:return null}}function Bc(e,t){switch(Fi(t),t.tag){case 3:Qi(ua),ye();break;case 26:case 27:case 5:xe(t);break;case 4:ye();break;case 31:t.memoizedState!==null&&lo(t);break;case 13:lo(t);break;case 19:pe(uo);break;case 10:Qi(t.type);break;case 22:case 23:lo(t),no(),e!==null&&pe(xa);break;case 24:Qi(ua)}}function Vc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Hc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Uc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Za(t,n)}catch(t){Z(e,e.return,t)}}}function Wc(e,t,n){n.props=Ks(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Gc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Kc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}function qc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Jc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[gt]=t}catch(t){Z(e,e.return,t)}}function Yc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Xc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Yc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Zc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=cn));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Zc(e,t,n),e=e.sibling;e!==null;)Zc(e,t,n),e=e.sibling}function Qc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(Qc(e,t,n),e=e.sibling;e!==null;)Qc(e,t,n),e=e.sibling}function $c(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[ht]=e,t[gt]=n}catch(t){Z(e,e.return,t)}}var el=!1,tl=!1,nl=!1,rl=typeof WeakSet==`function`?WeakSet:Set,il=null;function al(e,t){if(e=e.containerInfo,Rd=sp,e=Pr(e),Fr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,il=t;il!==null;)if(t=il,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,il=e;else for(;il!==null;){switch(t=il,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Ks(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,il=e;break}il=t.return}}function ol(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:bl(e,n),r&4&&Vc(5,n);break;case 1:if(bl(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Ks(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}r&64&&Uc(n),r&512&&Gc(n,n.return);break;case 3:if(bl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Za(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&$c(n);case 26:case 5:bl(e,n),t===null&&r&4&&qc(n),r&512&&Gc(n,n.return);break;case 12:bl(e,n);break;case 31:bl(e,n),r&4&&dl(e,n);break;case 13:bl(e,n),r&4&&fl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||el,!r){t=t!==null&&t.memoizedState!==null||tl,i=el;var a=tl;el=r,(tl=t)&&!a?Sl(e,n,(n.subtreeFlags&8772)!=0):bl(e,n),el=i,tl=a}break;case 30:break;default:bl(e,n)}}function sl(e){var t=e.alternate;t!==null&&(e.alternate=null,sl(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ct(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var G=null,cl=!1;function ll(e,t,n){for(n=n.child;n!==null;)ul(e,t,n),n=n.sibling}function ul(e,t,n){if(We&&typeof We.onCommitFiberUnmount==`function`)try{We.onCommitFiberUnmount(Ue,n)}catch{}switch(n.tag){case 26:tl||Kc(n,t),ll(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:tl||Kc(n,t);var r=G,i=cl;Zd(n.type)&&(G=n.stateNode,cl=!1),ll(e,t,n),pf(n.stateNode),G=r,cl=i;break;case 5:tl||Kc(n,t);case 6:if(r=G,i=cl,G=null,ll(e,t,n),G=r,cl=i,G!==null)if(cl)try{(G.nodeType===9?G.body:G.nodeName===`HTML`?G.ownerDocument.body:G).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{G.removeChild(n.stateNode)}catch(e){Z(n,t,e)}break;case 18:G!==null&&(cl?(e=G,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(G,n.stateNode));break;case 4:r=G,i=cl,G=n.stateNode.containerInfo,cl=!0,ll(e,t,n),G=r,cl=i;break;case 0:case 11:case 14:case 15:Hc(2,n,t),tl||Hc(4,n,t),ll(e,t,n);break;case 1:tl||(Kc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Wc(n,t,r)),ll(e,t,n);break;case 21:ll(e,t,n);break;case 22:tl=(r=tl)||n.memoizedState!==null,ll(e,t,n),tl=r;break;default:ll(e,t,n)}}function dl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function pl(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new rl),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new rl),t;default:throw Error(i(435,e.tag))}}function ml(e,t){var n=pl(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function hl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){G=c.stateNode,cl=!1;break a}break;case 5:G=c.stateNode,cl=!1;break a;case 3:case 4:G=c.stateNode.containerInfo,cl=!0;break a}c=c.return}if(G===null)throw Error(i(160));ul(o,s,a),G=null,cl=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)_l(t,e),t=t.sibling}var gl=null;function _l(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:hl(t,e),vl(e),r&4&&(Hc(3,e,e.return),Vc(3,e),Hc(5,e,e.return));break;case 1:hl(t,e),vl(e),r&512&&(tl||n===null||Kc(n,n.return)),r&64&&el&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=gl;if(hl(t,e),vl(e),r&512&&(tl||n===null||Kc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null)if(r===null)if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[St]||o[ht]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[ht]=e,Ot(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[ht]=e,Ot(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode);else e.stateNode=If(a,r,e.memoizedProps);else o===r?r===null&&e.stateNode!==null&&Jc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:hl(t,e),vl(e),r&512&&(tl||n===null||Kc(n,n.return)),n!==null&&r&4&&Jc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(hl(t,e),vl(e),r&512&&(tl||n===null||Kc(n,n.return)),e.flags&32){a=e.stateNode;try{$t(a,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Jc(e,a,n===null?a:n.memoizedProps)),r&1024&&(nl=!0);break;case 6:if(hl(t,e),vl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,a=gl,gl=gf(t.containerInfo),hl(t,e),gl=a,vl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}nl&&(nl=!1,yl(e));break;case 4:r=gl,gl=gf(e.stateNode.containerInfo),hl(t,e),vl(e),gl=r;break;case 12:hl(t,e),vl(e);break;case 31:hl(t,e),vl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 13:hl(t,e),vl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&($l=Pe()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=el,d=tl;if(el=u||a,tl=d||l,hl(t,e),tl=d,el=u,vl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||el||tl||xl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,ml(e,n))));break;case 19:hl(t,e),vl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,ml(e,r)));break;case 30:break;case 21:break;default:hl(t,e),vl(e)}}function vl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Yc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;Qc(e,Xc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&($t(o,``),n.flags&=-33),Qc(e,Xc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;Zc(e,Xc(e),s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function yl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;yl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function bl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)ol(e,t.alternate,t),t=t.sibling}function xl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Hc(4,t,t.return),xl(t);break;case 1:Kc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Wc(t,t.return,n),xl(t);break;case 27:pf(t.stateNode);case 26:case 5:Kc(t,t.return),xl(t);break;case 22:t.memoizedState===null&&xl(t);break;case 30:xl(t);break;default:xl(t)}e=e.sibling}}function Sl(e,t,n){for(n&&=(t.subtreeFlags&8772)!=0,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Sl(i,a,n),Vc(4,a);break;case 1:if(Sl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)Xa(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&Uc(a),Gc(a,a.return);break;case 27:$c(a);case 26:case 5:Sl(i,a,n),n&&r===null&&o&4&&qc(a),Gc(a,a.return);break;case 12:Sl(i,a,n);break;case 31:Sl(i,a,n),n&&o&4&&dl(i,a);break;case 13:Sl(i,a,n),n&&o&4&&fl(i,a);break;case 22:a.memoizedState===null&&Sl(i,a,n),Gc(a,a.return);break;case 30:break;default:Sl(i,a,n)}t=t.sibling}}function Cl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&fa(n))}function wl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&fa(e))}function Tl(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)El(e,t,n,r),t=t.sibling}function El(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Tl(e,t,n,r),i&2048&&Vc(9,t);break;case 1:Tl(e,t,n,r);break;case 3:Tl(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&fa(e)));break;case 12:if(i&2048){Tl(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Tl(e,t,n,r);break;case 31:Tl(e,t,n,r);break;case 13:Tl(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?Tl(e,t,n,r):(a._visibility|=2,Dl(e,t,n,r,(t.subtreeFlags&10256)!=0||!1)):a._visibility&2?Tl(e,t,n,r):Ol(e,t),i&2048&&Cl(o,t);break;case 24:Tl(e,t,n,r),i&2048&&wl(t.alternate,t);break;default:Tl(e,t,n,r)}}function Dl(e,t,n,r,i){for(i&&=(t.subtreeFlags&10256)!=0||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Dl(a,o,s,c,i),Vc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Dl(a,o,s,c,i)):u._visibility&2?Dl(a,o,s,c,i):Ol(a,o),i&&l&2048&&Cl(o.alternate,o);break;case 24:Dl(a,o,s,c,i),i&&l&2048&&wl(o.alternate,o);break;default:Dl(a,o,s,c,i)}t=t.sibling}}function Ol(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Ol(n,r),i&2048&&Cl(r.alternate,r);break;case 24:Ol(n,r),i&2048&&wl(r.alternate,r);break;default:Ol(n,r)}t=t.sibling}}var kl=8192;function Al(e,t,n){if(e.subtreeFlags&kl)for(e=e.child;e!==null;)jl(e,t,n),e=e.sibling}function jl(e,t,n){switch(e.tag){case 26:Al(e,t,n),e.flags&kl&&e.memoizedState!==null&&Gf(n,gl,e.memoizedState,e.memoizedProps);break;case 5:Al(e,t,n);break;case 3:case 4:var r=gl;gl=gf(e.stateNode.containerInfo),Al(e,t,n),gl=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=kl,kl=16777216,Al(e,t,n),kl=r):Al(e,t,n));break;default:Al(e,t,n)}}function Ml(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Nl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];il=r,Il(r,e)}Ml(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Pl(e),e=e.sibling}function Pl(e){switch(e.tag){case 0:case 11:case 15:Nl(e),e.flags&2048&&Hc(9,e,e.return);break;case 3:Nl(e);break;case 12:Nl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Fl(e)):Nl(e);break;default:Nl(e)}}function Fl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];il=r,Il(r,e)}Ml(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Hc(8,t,t.return),Fl(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Fl(t));break;default:Fl(t)}e=e.sibling}}function Il(e,t){for(;il!==null;){var n=il;switch(n.tag){case 0:case 11:case 15:Hc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:fa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,il=r;else a:for(n=e;il!==null;){r=il;var i=r.sibling,a=r.return;if(sl(r),r===n){il=null;break a}if(i!==null){i.return=a,il=i;break a}il=a}}}var Ll={getCacheForType:function(e){var t=ia(ua),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ia(ua).controller.signal}},Rl=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,zl=null,Bl=!1,Vl=!1,Hl=!1,Ul=0,Wl=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=null,Zl=null,Ql=!1,$l=0,eu=0,tu=1/0,nu=null,ru=null,iu=0,au=null,ou=null,su=0,cu=0,lu=null,uu=null,du=0,fu=null;function pu(){return K&2&&Y!==0?Y&-Y:D.T===null?ft():dd()}function mu(){if(Jl===0)if(!(Y&536870912)||I){var e=Ze;Ze<<=1,!(Ze&3932160)&&(Ze=262144),Jl=e}else Jl=536870912;return e=ro.current,e!==null&&(e.flags|=32),Jl}function hu(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(Su(e,0),yu(e,Y,Jl,!1)),at(e,n),(!(K&2)||e!==q)&&(e===q&&(!(K&2)&&(Kl|=n),Wl===4&&yu(e,Y,Jl,!1)),rd(e))}function gu(e,t,n){if(K&6)throw Error(i(327));var r=!n&&(t&127)==0&&(t&e.expiredLanes)===0||tt(e,t),a=r?Au(e,t):Ou(e,t,!0),o=r;do{if(a===0){Vl&&!r&&yu(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!vu(n)){a=Ou(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Xl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,s).flags|=256),s=Ou(c,s,!1),s!==2){if(Hl&&!l){c.errorRecoveryDisabledLanes|=o,Kl|=o,a=4;break a}o=Zl,Zl=a,o!==null&&(Zl===null?Zl=o:Zl.push.apply(Zl,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Su(e,0),yu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:yu(r,t,Jl,!Bl);break a;case 2:Zl=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=$l+300-Pe(),10<a)){if(yu(r,t,Jl,!Bl),et(r,0,!0)!==0)break a;su=t,r.timeoutHandle=Kd(_u.bind(null,r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Bl,o,`Throttled`,-0,0),a);break a}_u(r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Bl,o,null,-0,0)}}break}while(1);rd(e)}function _u(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:cn},jl(t,a,d);var m=(a&62914560)===a?$l-Pe():(a&4194048)===a?eu-Pe():0;if(m=qf(d,m),m!==null){su=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),yu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function vu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!kr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yu(e,t,n,r){t&=~ql,t&=~Kl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Ke(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&st(e,n,t)}function bu(){return K&6?!0:(id(0,!1),!1)}function xu(){if(J!==null){if(X===0)var e=J.return;else e=J,Xi=Yi=null,ko(e),Fa=null,Ia=0,e=J;for(;e!==null;)Bc(e.alternate,e),e=e.return;J=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),su=0,xu(),q=e,J=n=hi(e.current,null),Y=t,X=0,zl=null,Bl=!1,Vl=tt(e,t),Hl=!1,Yl=Jl=ql=Kl=Gl=Wl=0,Zl=Xl=null,Ql=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-Ke(r),a=1<<i;t|=e[i],r&=~a}return Ul=t,si(),n}function Cu(e,t){B=null,D.H=Rs,t===Ta||t===Da?(t=Na(),X=3):t===Ea?(t=Na(),X=4):X=t===nc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,zl=t,J===null&&(Wl=1,Xs(e,Ci(t,e.current)))}function wu(){var e=ro.current;return e===null?!0:(Y&4194048)===Y?io===null:(Y&62914560)===Y||Y&536870912?e===io:!1}function Tu(){var e=D.H;return D.H=Rs,e===null?Rs:e}function Eu(){var e=D.A;return D.A=Ll,e}function Du(){Wl=4,Bl||(Y&4194048)!==Y&&ro.current!==null||(Vl=!0),!(Gl&134217727)&&!(Kl&134217727)||q===null||yu(q,Y,Jl,!1)}function Ou(e,t,n){var r=K;K|=2;var i=Tu(),a=Eu();(q!==e||Y!==t)&&(nu=null,Su(e,t)),t=!1;var o=Wl;a:do try{if(X!==0&&J!==null){var s=J,c=zl;switch(X){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:ro.current===null&&(t=!0);var l=X;if(X=0,zl=null,Pu(e,s,c,l),n&&Vl){o=0;break a}break;default:l=X,X=0,zl=null,Pu(e,s,c,l)}}ku(),o=Wl;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,Xi=Yi=null,K=r,D.H=i,D.A=a,J===null&&(q=null,Y=0,si()),o}function ku(){for(;J!==null;)Mu(J)}function Au(e,t){var n=K;K|=2;var r=Tu(),a=Eu();q!==e||Y!==t?(nu=null,tu=Pe()+500,Su(e,t)):Vl=tt(e,t);a:do try{if(X!==0&&J!==null){t=J;var o=zl;b:switch(X){case 1:X=0,zl=null,Pu(e,t,o,1);break;case 2:case 9:if(ka(o)){X=0,zl=null,Nu(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),rd(e)},o.then(t,t);break a;case 3:X=7;break a;case 4:X=5;break a;case 7:ka(o)?(X=0,zl=null,Nu(t)):(X=0,zl=null,Pu(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?Wf(s):c.stateNode.complete){X=0,zl=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,Fu(u))}break b}}X=0,zl=null,Pu(e,t,o,5);break;case 6:X=0,zl=null,Pu(e,t,o,6);break;case 8:xu(),Wl=6;break a;default:throw Error(i(462))}}ju();break}catch(t){Cu(e,t)}while(1);return Xi=Yi=null,D.H=r,D.A=a,K=n,J===null?(q=null,Y=0,si(),Wl):0}function ju(){for(;J!==null&&!Me();)Mu(J)}function Mu(e){var t=Mc(e.alternate,e,Ul);e.memoizedProps=e.pendingProps,t===null?Fu(e):J=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=gc(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=gc(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:ko(t);default:Bc(n,t),t=J=gi(t,Ul),t=Mc(n,t,Ul)}e.memoizedProps=e.pendingProps,t===null?Fu(e):J=t}function Pu(e,t,n,r){Xi=Yi=null,ko(t),Fa=null,Ia=0;var i=t.return;try{if(tc(e,i,t,n,Y)){Wl=1,Xs(e,Ci(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;Wl=1,Xs(e,Ci(n,e.current)),J=null;return}t.flags&32768?(I||r===1?e=!0:Vl||Y&536870912?e=!1:(Bl=e=!0,(r===2||r===9||r===3||r===6)&&(r=ro.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Bl);return}e=t.return;var n=Rc(t.alternate,t,Ul);if(n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);Wl===0&&(Wl=5)}function Iu(e,t){do{var n=zc(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=n}while(e!==null);Wl=6,J=null}function Lu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Hu();while(iu!==0);if(K&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=oi,ot(e,n,o,s,c,l),e===q&&(J=q=null,Y=0),ou=t,au=e,su=n,cu=o,lu=a,uu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(Re,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(t.flags&13878)!=0,t.subtreeFlags&13878||r){r=D.T,D.T=null,a=O.p,O.p=2,s=K,K|=4;try{al(e,t,n)}finally{K=s,O.p=a,D.T=r}}iu=1,Ru(),zu(),Bu()}}function Ru(){if(iu===1){iu=0;var e=au,t=ou,n=(t.flags&13878)!=0;if(t.subtreeFlags&13878||n){n=D.T,D.T=null;var r=O.p;O.p=2;var i=K;K|=4;try{_l(t,e);var a=zd,o=Pr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Nr(s.ownerDocument.documentElement,s)){if(c!==null&&Fr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Mr(s,h),v=Mr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{K=i,O.p=r,D.T=n}}e.current=t,iu=2}}function zu(){if(iu===2){iu=0;var e=au,t=ou,n=(t.flags&8772)!=0;if(t.subtreeFlags&8772||n){n=D.T,D.T=null;var r=O.p;O.p=2;var i=K;K|=4;try{ol(e,t.alternate,t)}finally{K=i,O.p=r,D.T=n}}iu=3}}function Bu(){if(iu===4||iu===3){iu=0,Ne();var e=au,t=ou,n=su,r=uu;t.subtreeFlags&10256||t.flags&10256?iu=5:(iu=0,ou=au=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ru=null),dt(n),t=t.stateNode,We&&typeof We.onCommitFiberRoot==`function`)try{We.onCommitFiberRoot(Ue,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=D.T,i=O.p,O.p=2,D.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{D.T=t,O.p=i}}su&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===fu?du++:(du=0,fu=e):du=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,fa(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(iu!==5)return!1;var e=au,t=cu;cu=0;var n=dt(su),r=D.T,a=O.p;try{O.p=32>n?32:n,D.T=null,n=lu,lu=null;var o=au,s=su;if(iu=0,ou=au=null,su=0,K&6)throw Error(i(331));var c=K;if(K|=4,Pl(o.current),El(o,o.current,s,n),K=c,id(0,!1),We&&typeof We.onPostCommitFiberRoot==`function`)try{We.onPostCommitFiberRoot(Ue,o)}catch{}return!0}finally{O.p=a,D.T=r,Vu(e,t)}}function Wu(e,t,n){t=Ci(n,t),t=Qs(e.stateNode,t,2),e=qa(e,t,2),e!==null&&(at(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ru===null||!ru.has(r))){e=Ci(n,e),n=$s(2),r=qa(t,n,2),r!==null&&(ec(n,r,t,e),at(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Rl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Hl=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(Wl===4||Wl===3&&(Y&62914560)===Y&&300>Pe()-$l?!(K&2)&&Su(e,0):ql|=n,Yl===Y&&(Yl=0)),rd(e)}function qu(e,t){t===0&&(t=rt()),e=ui(e,t),e!==null&&(at(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return Ae(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t)if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Ke(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=Y,a=et(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||tt(r,a)||(n=!0,ld(r,a));r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=Pe(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}iu!==0&&iu!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Ke(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=nt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=et(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&je(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||tt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&je(r),dt(n)){case 2:case 8:n=Le;break;case 32:n=Re;break;case 268435456:n=Be;break;default:n=Re}return r=cd.bind(null,e),n=Ae(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&je(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(iu!==0&&iu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=Y;return r=et(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gu(e,r,t),sd(e,Pe()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;gu(e,t,!0)}function ud(){Yd(function(){K&6?Ae(Ie,ad):od()})}function dd(){if(nd===0){var e=ha;e===0&&(e=Xe,Xe<<=1,!(Xe&261888)&&(Xe=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:sn(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[gt]||null).action),o=r.submitter;o&&(t=(t=o[gt]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new kn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);ws(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),ws(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<ti.length;hd++){var gd=ti[hd];ni(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}ni(qr,`onAnimationEnd`),ni(Jr,`onAnimationIteration`),ni(Yr,`onAnimationStart`),ni(`dblclick`,`onDoubleClick`),ni(`focusin`,`onFocus`),ni(`focusout`,`onBlur`),ni(Xr,`onTransitionRun`),ni(Zr,`onTransitionStart`),ni(Qr,`onTransitionCancel`),ni($r,`onTransitionEnd`),Mt(`onMouseEnter`,[`mouseout`,`mouseover`]),Mt(`onMouseLeave`,[`mouseout`,`mouseover`]),Mt(`onPointerEnter`,[`pointerout`,`pointerover`]),Mt(`onPointerLeave`,[`pointerout`,`pointerover`]),jt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),jt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),jt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),jt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),jt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),jt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=(t&4)!=0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ri(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ri(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[vt];n===void 0&&(n=t[vt]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,kt.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!vn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=wt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}hn(function(){var r=a,i=un(n),s=[];a:{var c=ei.get(e);if(c!==void 0){var l=kn,u=e;switch(e){case`keypress`:if(wn(n)===0)break a;case`keydown`:case`keyup`:l=Kn;break;case`focusin`:u=`focus`,l=Ln;break;case`focusout`:u=`blur`,l=Ln;break;case`beforeblur`:case`afterblur`:l=Ln;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=j;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=In;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Jn;break;case qr:case Jr:case Yr:l=Rn;break;case $r:l=Yn;break;case`scroll`:case`scrollend`:l=jn;break;case`wheel`:l=Xn;break;case`copy`:case`cut`:case`paste`:l=zn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=qn;break;case`toggle`:case`beforetoggle`:l=Zn}var d=(t&4)!=0,f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=gn(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==ln&&(u=n.relatedTarget||n.fromElement)&&(wt(u)||u[_t]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?wt(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=j,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=qn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:Et(l),h=u==null?c:Et(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,wt(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(s,c,l,d,!1),u!==null&&f!==null&&Od(s,f,u,d,!0)}}a:{if(c=r?Et(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=_r;else if(dr(c))if(vr)v=Dr;else{v=Tr;var y=wr}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&rn(r.elementType)&&(v=_r):v=Er;if(v&&=v(e,r)){fr(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&Yt(c,`number`,c.value)}switch(y=r?Et(r):window,e){case`focusin`:(dr(y)||y.contentEditable===`true`)&&(Lr=y,Rr=r,zr=null);break;case`focusout`:zr=Rr=Lr=null;break;case`mousedown`:Br=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Br=!1,Vr(s,n,i);break;case`selectionchange`:if(Ir)break;case`keydown`:case`keyup`:Vr(s,n,i)}var b;if($n)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else sr?ar(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(nr&&n.locale!==`ko`&&(sr||x!==`onCompositionStart`?x===`onCompositionEnd`&&sr&&(b=Cn()):(bn=i,xn=`value`in bn?bn.value:bn.textContent,sr=!0)),y=Ed(r,x),0<y.length&&(x=new Bn(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=or(n),b!==null&&(x.data=b)))),(b=tr?cr(e,n):lr(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new Bn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),md(s,e,r,n,i)}yd(s,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=gn(e,n),i!=null&&r.unshift(Td(e,i,a)),i=gn(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=gn(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=gn(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||$t(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&$t(e,``+r);break;case`className`:Rt(e,`class`,r);break;case`tabIndex`:Rt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Rt(e,n,r);break;case`style`:nn(e,r,o);break;case`data`:if(t!==`object`){Rt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=sn(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}else typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null)));if(r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=sn(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=cn);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=sn(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Lt(e,`popover`,r);break;case`xlinkActuate`:zt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:zt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:zt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:zt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:zt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:zt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:zt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:zt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:zt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Lt(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=an.get(n)||n,Lt(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:nn(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?$t(e,r):(typeof r==`number`||typeof r==`bigint`)&&$t(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=cn);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!At.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[gt]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):Lt(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}Jt(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Xt(e,!!r,n,!0):Xt(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}Qt(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(rn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}qt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Xt(e,!!n,n?[]:``,!1):Xt(e,!!n,t,!0)):Xt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}Zt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(rn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e===Wd?!1:(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[St]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body);n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8)if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++;n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),Ct(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r)if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e;else if(!e[St])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ct(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=O.d;O.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=bu();return e||t}function yf(e){var t=Tt(e);t!==null&&t.tag===5&&t.type===`form`?Es(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=Kt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),Ot(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+Kt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Kt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Kt(n.imageSizes)+`"]`)):i+=`[href="`+Kt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=m({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),Ot(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Kt(r)+`"][href="`+Kt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=m({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),Ot(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=Dt(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=m({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);Ot(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=Dt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=m({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),Ot(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=Dt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=m({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),Ot(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=ge.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=Dt(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=Dt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=Dt(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+Kt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return m({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),Ot(t),e.head.appendChild(t))}function Pf(e){return`[src="`+Kt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Kt(n.href)+`"]`);if(r)return t.instance=r,Ot(r),r;var a=m({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Ot(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,Ot(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),Ot(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,Ot(a),a):(r=n,(a=mf.get(o))&&(r=m({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Ot(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[St]||a[ht]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Ot(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),Ot(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:C,Provider:null,Consumer:null,_currentValue:le,_currentValue2:le,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=it(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=it(0),this.hiddenUpdates=it(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=pi(3,null,null,t),e.current=a,a.stateNode=e,t=da(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Wa(a),e}function tp(e){return e?(e=di,e):di}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Ka(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=qa(e,r,t),n!==null&&(hu(n,e,t),L(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=ui(e,67108864);t!==null&&hu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=pu();t=ut(t);var n=ui(e,t);n!==null&&hu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=2,up(e,t,n,r)}finally{O.p=a,D.T=i}}function lp(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=8,up(e,t,n,r)}finally{O.p=a,D.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=Tt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=$e(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Ke(o);s.entanglements[1]|=c,o&=~c}rd(a),!(K&6)&&(tu=Pe()+500,id(0,!1))}}break;case 31:case 13:s=ui(a,2),s!==null&&hu(s,a,2),bu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=un(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=wt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Fe()){case Ie:return 2;case Le:return 8;case Re:case ze:return 32;case Be:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Tt(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=wt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,pt(e.priority,function(){op(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,pt(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);ln=r,n.target.dispatchEvent(r),ln=null}else return t=Tt(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=Tt(n);a!==null&&(e.splice(t,3),t-=3,ws(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[gt]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[gt]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,pu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),bu(),t[_t]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=ft();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.5`)throw Error(i(527,Lp,`19.2.5`));O.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=u(t),e=e===null?null:f(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.5`,rendererPackageName:`react-dom`,currentDispatcherRef:D,reconcilerVersion:`19.2.5`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{Ue=zp.inject(Rp),We=zp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=qs,s=Js,c=Ys;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,o,s,c,Pp),e[_t]=t.current,Sd(e),new Fp(t)}})),_=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()})),v=`modulepreload`,y=function(e){return`/`+e},b={},x=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}r=o(t.map(t=>{if(t=y(t,n),t in b)return;b[t]=!0;let r=t.endsWith(`.css`),i=r?`[rel="stylesheet"]`:``;if(n)for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}else if(document.querySelector(`link[href="${t}"]${i}`))return;let o=document.createElement(`link`);if(o.rel=r?`stylesheet`:v,r||(o.as=`script`),o.crossOrigin=``,o.href=t,a&&o.setAttribute(`nonce`,a),document.head.appendChild(o),r)return new Promise((e,n)=>{o.addEventListener(`load`,e),o.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},S=l(d(),1),C=`popstate`;function w(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function ee(e={}){function t(e,t){let n=t.state?.masked,{pathname:r,search:i,hash:a}=n||e.location;return re(``,{pathname:r,search:i,hash:a},t.state&&t.state.usr||null,t.state&&t.state.key||`default`,n?{pathname:e.location.pathname,search:e.location.search,hash:e.location.hash}:void 0)}function n(e,t){return typeof t==`string`?t:ie(t)}return oe(t,n,null,e)}function T(e,t){if(e===!1||e==null)throw Error(t)}function E(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function te(){return Math.random().toString(36).substring(2,10)}function ne(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.unstable_mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function re(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?ae(t):t,state:n,key:t&&t.key||r||te(),unstable_mask:i}}function ie({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function ae(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function oe(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=w(e)?e:re(h.location,e,t);n&&n(r,e),l=u()+1;let d=ne(r,l),f=h.createHref(r.unstable_mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=w(e)?e:re(h.location,e,t);n&&n(r,e),l=u();let i=ne(r,l),d=h.createHref(r.unstable_mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return se(e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(C,d),c=e,()=>{i.removeEventListener(C,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function se(e,t=!1){let n=`http://localhost`;typeof window<`u`&&(n=window.location.origin===`null`?window.location.href:window.location.origin),T(n,`No window.location.(origin|href) available to create URL`);let r=typeof e==`string`?e:ie(e);return r=r.replace(/ $/,`%20`),!t&&r.startsWith(`//`)&&(r=n+r),new URL(r,n)}function ce(e,t,n=`/`){return D(e,t,n,!1)}function D(e,t,n,r){let i=we((typeof t==`string`?ae(t):t).pathname||`/`,n);if(i==null)return null;let a=le(e);de(a);let o=null;for(let e=0;o==null&&e<a.length;++e){let t=Ce(i);o=be(a[e],t,r)}return o}function O(e,t){let{route:n,pathname:r,params:i}=e;return{id:n.id,pathname:r,params:i,data:t[n.id],loaderData:t[n.id],handle:n.handle}}function le(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;T(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=Ne([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(T(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),le(e.children,t,u,l,o)),!(e.path==null&&!e.index)&&t.push({path:l,score:ve(l,e.index),routesMeta:u})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of ue(e.path))a(e,t,!0,n)}),t}function ue(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=ue(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function de(e){e.sort((e,t)=>e.score===t.score?ye(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var fe=/^:[\w-]+$/,pe=3,k=2,me=1,he=10,ge=-2,_e=e=>e===`*`;function ve(e,t){let n=e.split(`/`),r=n.length;return n.some(_e)&&(r+=ge),t&&(r+=k),n.filter(e=>!_e(e)).reduce((e,t)=>e+(fe.test(t)?pe:t===``?me:he),r)}function ye(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function be(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u=xe({path:s.relativePath,caseSensitive:s.caseSensitive,end:c},l),d=s.route;if(!u&&c&&n&&!r[r.length-1].route.index&&(u=xe({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!u)return null;Object.assign(i,u.params),o.push({params:i,pathname:Ne([a,u.pathname]),pathnameBase:Fe(Ne([a,u.pathnameBase])),route:d}),u.pathnameBase!==`/`&&(a=Ne([a,u.pathnameBase]))}return o}function xe(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=Se(e.path,e.caseSensitive,e.end),i=t.match(n);if(!i)return null;let a=i[0],o=a.replace(/(.)\/+$/,`$1`),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=a.slice(0,a.length-e.length).replace(/(.)\/+$/,`$1`)}let i=s[r];return n&&!i?e[t]=void 0:e[t]=(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function Se(e,t=!1,n=!0){E(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function Ce(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return E(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function we(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}var Te=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function Ee(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?ae(e):e,a;return n?(n=Me(n),a=n.startsWith(`/`)?De(n.substring(1),`/`):De(n,t)):a=t,{pathname:a,search:Ie(r),hash:Le(i)}}function De(e,t){let n=Pe(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Oe(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function ke(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Ae(e){let t=ke(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function je(e,t,n,r=!1){let i;typeof e==`string`?i=ae(e):(i={...e},T(!i.pathname||!i.pathname.includes(`?`),Oe(`?`,`pathname`,`search`,i)),T(!i.pathname||!i.pathname.includes(`#`),Oe(`#`,`pathname`,`hash`,i)),T(!i.search||!i.search.includes(`#`),Oe(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Ee(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var Me=e=>e.replace(/\/\/+/g,`/`),Ne=e=>Me(e.join(`/`)),Pe=e=>e.replace(/\/+$/,``),Fe=e=>Pe(e).replace(/^\/*/,`/`),Ie=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Le=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,Re=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function ze(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function Be(e){return Ne(e.map(e=>e.route.path).filter(Boolean))||`/`}var Ve=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function He(e,t){let n=e;if(typeof n!=`string`||!Te.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Ve)try{let e=new URL(window.location.href),r=n.startsWith(`//`)?new URL(e.protocol+n):new URL(n),a=we(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{E(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var Ue=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(Ue);var We=[`GET`,...Ue];new Set(We);var Ge=S.createContext(null);Ge.displayName=`DataRouter`;var Ke=S.createContext(null);Ke.displayName=`DataRouterState`;var qe=S.createContext(!1);function Je(){return S.useContext(qe)}var Ye=S.createContext({isTransitioning:!1});Ye.displayName=`ViewTransition`;var Xe=S.createContext(new Map);Xe.displayName=`Fetchers`;var Ze=S.createContext(null);Ze.displayName=`Await`;var Qe=S.createContext(null);Qe.displayName=`Navigation`;var $e=S.createContext(null);$e.displayName=`Location`;var et=S.createContext({outlet:null,matches:[],isDataRoute:!1});et.displayName=`Route`;var tt=S.createContext(null);tt.displayName=`RouteError`;var nt=`REACT_ROUTER_ERROR`,rt=`REDIRECT`,it=`ROUTE_ERROR_RESPONSE`;function at(e){if(e.startsWith(`${nt}:${rt}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function ot(e){if(e.startsWith(`${nt}:${it}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new Re(t.status,t.statusText,t.data)}catch{}}function st(e,{relative:t}={}){T(ct(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=S.useContext(Qe),{hash:i,pathname:a,search:o}=_t(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:Ne([n,a])),r.createHref({pathname:s,search:o,hash:i})}function ct(){return S.useContext($e)!=null}function lt(){return T(ct(),`useLocation() may be used only in the context of a <Router> component.`),S.useContext($e).location}var ut=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function dt(e){S.useContext(Qe).static||S.useLayoutEffect(e)}function ft(){let{isDataRoute:e}=S.useContext(et);return e?It():pt()}function pt(){T(ct(),`useNavigate() may be used only in the context of a <Router> component.`);let e=S.useContext(Ge),{basename:t,navigator:n}=S.useContext(Qe),{matches:r}=S.useContext(et),{pathname:i}=lt(),a=JSON.stringify(Ae(r)),o=S.useRef(!1);return dt(()=>{o.current=!0}),S.useCallback((r,s={})=>{if(E(o.current,ut),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=je(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:Ne([t,c.pathname])),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}var mt=S.createContext(null);function ht(e){let t=S.useContext(et).outlet;return S.useMemo(()=>t&&S.createElement(mt.Provider,{value:e},t),[t,e])}function gt(){let{matches:e}=S.useContext(et);return e[e.length-1]?.params??{}}function _t(e,{relative:t}={}){let{matches:n}=S.useContext(et),{pathname:r}=lt(),i=JSON.stringify(Ae(n));return S.useMemo(()=>je(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function vt(e,t){return yt(e,t)}function yt(e,t,n){T(ct(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=S.useContext(Qe),{matches:i}=S.useContext(et),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Rt(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=lt(),d;if(t){let e=typeof t==`string`?ae(t):t;T(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=ce(e,{pathname:p});E(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),E(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=Et(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:Ne([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:Ne([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?S.createElement($e.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,unstable_mask:void 0,...d},navigationType:`POP`}},h):h}function bt(){let e=Ft(),t=ze(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=S.createElement(S.Fragment,null,S.createElement(`p`,null,`💿 Hey developer 👋`),S.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,S.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,S.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),S.createElement(S.Fragment,null,S.createElement(`h2`,null,`Unexpected Application Error!`),S.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?S.createElement(`pre`,{style:i},n):null,o)}var xt=S.createElement(bt,null),St=class extends S.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=ot(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:S.createElement(et.Provider,{value:this.props.routeContext},S.createElement(tt.Provider,{value:e,children:this.props.component}));return this.context?S.createElement(wt,{error:e},t):t}};St.contextType=qe;var Ct=new WeakMap;function wt({children:e,error:t}){let{basename:n}=S.useContext(Qe);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=at(t.digest);if(e){let r=Ct.get(t);if(r)throw r;let i=He(e.location,n);if(Ve&&!Ct.get(t))if(i.isExternal||e.reloadDocument)window.location.href=i.absoluteURL||i.to;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(i.to,{replace:e.replace}));throw Ct.set(t,n),n}return S.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${i.absoluteURL||i.to}`})}}return e}function Tt({routeContext:e,match:t,children:n}){let r=S.useContext(Ge);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),S.createElement(et.Provider,{value:e},n)}function Et(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);T(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},unstable_pattern:Be(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||xt,o&&(s<0&&c===0?(Rt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?S.createElement(n.route.Component,null):n.route.element?n.route.element:e,S.createElement(Tt,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?S.createElement(St,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function Dt(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Ot(e){let t=S.useContext(Ge);return T(t,Dt(e)),t}function kt(e){let t=S.useContext(Ke);return T(t,Dt(e)),t}function At(e){let t=S.useContext(et);return T(t,Dt(e)),t}function jt(e){let t=At(e),n=t.matches[t.matches.length-1];return T(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Mt(){return jt(`useRouteId`)}function Nt(){return kt(`useNavigation`).navigation}function Pt(){let{matches:e,loaderData:t}=kt(`useMatches`);return S.useMemo(()=>e.map(e=>O(e,t)),[e,t])}function Ft(){let e=S.useContext(tt),t=kt(`useRouteError`),n=jt(`useRouteError`);return e===void 0?t.errors?.[n]:e}function It(){let{router:e}=Ot(`useNavigate`),t=jt(`useNavigate`),n=S.useRef(!1);return dt(()=>{n.current=!0}),S.useCallback(async(r,i={})=>{E(n.current,ut),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Lt={};function Rt(e,t,n){!t&&!Lt[e]&&(Lt[e]=!0,E(!1,n))}S.memo(zt);function zt({routes:e,future:t,state:n,isStatic:r,onError:i}){return yt(e,void 0,{state:n,isStatic:r,onError:i,future:t})}function Bt({to:e,replace:t,state:n,relative:r}){T(ct(),`<Navigate> may be used only in the context of a <Router> component.`);let{static:i}=S.useContext(Qe);E(!i,`<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`);let{matches:a}=S.useContext(et),{pathname:o}=lt(),s=ft(),c=je(e,Ae(a),o,r===`path`),l=JSON.stringify(c);return S.useEffect(()=>{s(JSON.parse(l),{replace:t,state:n,relative:r})},[s,l,r,t,n]),null}function Vt(e){return ht(e.context)}function A(e){T(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function Ht({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,unstable_useTransitions:o}){T(!ct(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=S.useMemo(()=>({basename:s,navigator:i,static:a,unstable_useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=ae(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,unstable_mask:m}=n,h=S.useMemo(()=>{let e=we(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,unstable_mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return E(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:S.createElement(Qe.Provider,{value:c},S.createElement($e.Provider,{children:t,value:h}))}function Ut({children:e,location:t}){return vt(Wt(e),t)}S.Component;function Wt(e,t=[]){let n=[];return S.Children.forEach(e,(e,r)=>{if(!S.isValidElement(e))return;let i=[...t,r];if(e.type===S.Fragment){n.push.apply(n,Wt(e.props.children,i));return}T(e.type===A,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),T(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=Wt(e.props.children,i)),n.push(a)}),n}var Gt=`get`,Kt=`application/x-www-form-urlencoded`;function qt(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function Jt(e){return qt(e)&&e.tagName.toLowerCase()===`button`}function Yt(e){return qt(e)&&e.tagName.toLowerCase()===`form`}function Xt(e){return qt(e)&&e.tagName.toLowerCase()===`input`}function Zt(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Qt(e,t){return e.button===0&&(!t||t===`_self`)&&!Zt(e)}function $t(e=``){return new URLSearchParams(typeof e==`string`||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,n)=>{let r=e[n];return t.concat(Array.isArray(r)?r.map(e=>[n,e]):[[n,r]])},[]))}function en(e,t){let n=$t(e);return t&&t.forEach((e,r)=>{n.has(r)||t.getAll(r).forEach(e=>{n.append(r,e)})}),n}var tn=null;function nn(){if(tn===null)try{new FormData(document.createElement(`form`),0),tn=!1}catch{tn=!0}return tn}var rn=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function an(e){return e!=null&&!rn.has(e)?(E(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Kt}"`),null):e}function on(e,t){let n,r,i,a,o;if(Yt(e)){let o=e.getAttribute(`action`);r=o?we(o,t):null,n=e.getAttribute(`method`)||Gt,i=an(e.getAttribute(`enctype`))||Kt,a=new FormData(e)}else if(Jt(e)||Xt(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?we(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||Gt,i=an(e.getAttribute(`formenctype`))||an(o.getAttribute(`enctype`))||Kt,a=new FormData(o,e),!nn()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(qt(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=Gt,r=null,i=Kt,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var sn={"&":`\\u0026`,">":`\\u003e`,"<":`\\u003c`,"\u2028":`\\u2028`,"\u2029":`\\u2029`},cn=/[&><\u2028\u2029]/g;function ln(e){return e.replace(cn,e=>sn[e])}function un(e,t){if(e===!1||e==null)throw Error(t)}function dn(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return n?i.pathname.endsWith(`/`)?i.pathname=`${i.pathname}_.${r}`:i.pathname=`${i.pathname}.${r}`:i.pathname===`/`?i.pathname=`_root.${r}`:t&&we(i.pathname,t)===`/`?i.pathname=`${Pe(t)}/_root.${r}`:i.pathname=`${Pe(i.pathname)}.${r}`,i}async function fn(e,t){if(e.id in t)return t[e.id];try{let n=await x(()=>import(e.module),[]);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function pn(e){return e!=null&&typeof e.page==`string`}function mn(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function hn(e,t,n){return bn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await fn(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(mn).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function gn(e,t,n,r,i,a){let o=(e,t)=>n[t]?e.route.id!==n[t].route.id:!0,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function _n(e,t,{includeHydrateFallback:n}={}){return vn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function vn(e){return[...new Set(e)]}function yn(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function bn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!pn(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(yn(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function xn(){let e=S.useContext(Ge);return un(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function Sn(){let e=S.useContext(Ke);return un(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var Cn=S.createContext(void 0);Cn.displayName=`FrameworkContext`;function wn(){let e=S.useContext(Cn);return un(e,`You must render this element inside a <HydratedRouter> element`),e}function Tn(e,t){let n=S.useContext(Cn),[r,i]=S.useState(!1),[a,o]=S.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=S.useRef(null);S.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),S.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:En(s,p),onBlur:En(c,m),onMouseEnter:En(l,p),onMouseLeave:En(u,m),onTouchStart:En(d,p)}]:[a,f,{}]:[!1,f,{}]}function En(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function Dn({page:e,...t}){let n=Je(),{router:r}=xn(),i=S.useMemo(()=>ce(r.routes,e,r.basename),[r.routes,e,r.basename]);return i?n?S.createElement(kn,{page:e,matches:i,...t}):S.createElement(An,{page:e,matches:i,...t}):null}function On(e){let{manifest:t,routeModules:n}=wn(),[r,i]=S.useState([]);return S.useEffect(()=>{let r=!1;return hn(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function kn({page:e,matches:t,...n}){let r=lt(),{future:i}=wn(),{basename:a}=xn(),o=S.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=dn(e,a,i.unstable_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.unstable_trailingSlashAwareDataRequests,e,r,t]);return S.createElement(S.Fragment,null,o.map(e=>S.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function An({page:e,matches:t,...n}){let r=lt(),{future:i,manifest:a,routeModules:o}=wn(),{basename:s}=xn(),{loaderData:c,matches:l}=Sn(),u=S.useMemo(()=>gn(e,t,l,a,r,`data`),[e,t,l,a,r]),d=S.useMemo(()=>gn(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=S.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];!t||!t.hasLoader||(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=dn(e,s,i.unstable_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.unstable_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=S.useMemo(()=>_n(d,a),[d,a]),m=On(d);return S.createElement(S.Fragment,null,f.map(e=>S.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>S.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>S.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function jn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}S.Component;var Mn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{Mn&&(window.__reactRouterVersion=`7.14.2`)}catch{}function Nn({basename:e,children:t,unstable_useTransitions:n,window:r}){let i=S.useRef();i.current??=ee({window:r,v5Compat:!0});let a=i.current,[o,s]=S.useState({action:a.action,location:a.location}),c=S.useCallback(e=>{n===!1?s(e):S.startTransition(()=>s(e))},[n]);return S.useLayoutEffect(()=>a.listen(c),[a,c]),S.createElement(Ht,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,unstable_useTransitions:n})}function Pn({basename:e,children:t,history:n,unstable_useTransitions:r}){let[i,a]=S.useState({action:n.action,location:n.location}),o=S.useCallback(e=>{r===!1?a(e):S.startTransition(()=>a(e))},[r]);return S.useLayoutEffect(()=>n.listen(o),[n,o]),S.createElement(Ht,{basename:e,children:t,location:i.location,navigationType:i.action,navigator:n,unstable_useTransitions:r})}Pn.displayName=`unstable_HistoryRouter`;var Fn=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,j=S.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,unstable_mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,unstable_defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,unstable_useTransitions:_}=S.useContext(Qe),v=typeof l==`string`&&Fn.test(l),y=He(l,h);l=y.to;let b=st(l,{relative:r}),x=lt(),C=null;if(o){let e=je(o,[],x.unstable_mask?x.unstable_mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:Ne([h,e.pathname])),C=g.createHref(e)}let[w,ee,T]=Tn(n,p),E=Hn(l,{replace:a,unstable_mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,unstable_defaultShouldRevalidate:f,unstable_useTransitions:_});function te(t){e&&e(t),t.defaultPrevented||E(t)}let ne=!(y.isExternal||i),re=S.createElement(`a`,{...p,...T,href:(ne?C:void 0)||y.absoluteURL||b,onClick:ne?te:e,ref:jn(m,ee),target:c,"data-discover":!v&&t===`render`?`true`:void 0});return w&&!v?S.createElement(S.Fragment,null,re,S.createElement(Dn,{page:b})):re});j.displayName=`Link`;var In=S.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=_t(a,{relative:c.relative}),d=lt(),f=S.useContext(Ke),{navigator:p,basename:m}=S.useContext(Qe),h=f!=null&&$n(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,_=d.pathname,v=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(_=_.toLowerCase(),v=v?v.toLowerCase():null,g=g.toLowerCase()),v&&m&&(v=we(v,m)||v);let y=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,b=_===g||!r&&_.startsWith(g)&&_.charAt(y)===`/`,x=v!=null&&(v===g||!r&&v.startsWith(g)&&v.charAt(g.length)===`/`),C={isActive:b,isPending:x,isTransitioning:h},w=b?e:void 0,ee;ee=typeof n==`function`?n(C):[n,b?`active`:null,x?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let T=typeof i==`function`?i(C):i;return S.createElement(j,{...c,"aria-current":w,className:ee,ref:l,style:T,to:a,viewTransition:o},typeof s==`function`?s(C):s)});In.displayName=`NavLink`;var Ln=S.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=Gt,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,unstable_defaultShouldRevalidate:f,...p},m)=>{let{unstable_useTransitions:h}=S.useContext(Qe),g=Kn(),_=qn(s,{relative:l}),v=o.toLowerCase()===`get`?`get`:`post`,y=typeof s==`string`&&Fn.test(s);return S.createElement(`form`,{ref:m,method:v,action:_,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,unstable_defaultShouldRevalidate:f});h&&n!==!1?S.startTransition(()=>p()):p()},...p,"data-discover":!y&&e===`render`?`true`:void 0})});Ln.displayName=`Form`;function Rn({getKey:e,storageKey:t,...n}){let r=S.useContext(Cn),{basename:i}=S.useContext(Qe),a=lt(),o=Pt();Zn({getKey:e,storageKey:t});let s=S.useMemo(()=>{if(!r||!e)return null;let t=Xn(a,o,i,e);return t===a.key?null:t},[]);if(!r||r.isSpaMode)return null;let c=((e,t)=>{if(!window.history.state||!window.history.state.key){let e=Math.random().toString(32).slice(2);window.history.replaceState({key:e},``)}try{let n=JSON.parse(sessionStorage.getItem(e)||`{}`)[t||window.history.state.key];typeof n==`number`&&window.scrollTo(0,n)}catch(t){console.error(t),sessionStorage.removeItem(e)}}).toString();return S.createElement(`script`,{...n,suppressHydrationWarning:!0,dangerouslySetInnerHTML:{__html:`(${c})(${ln(JSON.stringify(t||Jn))}, ${ln(JSON.stringify(s))})`}})}Rn.displayName=`ScrollRestoration`;function zn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Bn(e){let t=S.useContext(Ge);return T(t,zn(e)),t}function Vn(e){let t=S.useContext(Ke);return T(t,zn(e)),t}function Hn(e,{target:t,replace:n,unstable_mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,unstable_defaultShouldRevalidate:c,unstable_useTransitions:l}={}){let u=ft(),d=lt(),f=_t(e,{relative:o});return S.useCallback(p=>{if(Qt(p,t)){p.preventDefault();let t=n===void 0?ie(d)===ie(f):n,m=()=>u(e,{replace:t,unstable_mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,unstable_defaultShouldRevalidate:c});l?S.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}function Un(e){E(typeof URLSearchParams<`u`,"You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let t=S.useRef($t(e)),n=S.useRef(!1),r=lt(),i=S.useMemo(()=>en(r.search,n.current?null:t.current),[r.search]),a=ft();return[i,S.useCallback((e,t)=>{let r=$t(typeof e==`function`?e(new URLSearchParams(i)):e);n.current=!0,a(`?`+r,t)},[a,i])]}var Wn=0,Gn=()=>`__${String(++Wn)}__`;function Kn(){let{router:e}=Bn(`useSubmit`),{basename:t}=S.useContext(Qe),n=Mt(),r=e.fetch,i=e.navigate;return S.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=on(e,t);a.navigate===!1?await r(a.fetcherKey||Gn(),n,a.action||o,{unstable_defaultShouldRevalidate:a.unstable_defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync}):await i(a.action||o,{unstable_defaultShouldRevalidate:a.unstable_defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function qn(e,{relative:t}={}){let{basename:n}=S.useContext(Qe),r=S.useContext(et);T(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={..._t(e||`.`,{relative:t})},o=lt();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}return(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:Ne([n,a.pathname])),ie(a)}var Jn=`react-router-scroll-positions`,Yn={};function Xn(e,t,n,r){let i=null;return r&&(i=r(n===`/`?e:{...e,pathname:we(e.pathname,n)||e.pathname},t)),i??=e.key,i}function Zn({getKey:e,storageKey:t}={}){let{router:n}=Bn(`useScrollRestoration`),{restoreScrollPosition:r,preventScrollReset:i}=Vn(`useScrollRestoration`),{basename:a}=S.useContext(Qe),o=lt(),s=Pt(),c=Nt();S.useEffect(()=>(window.history.scrollRestoration=`manual`,()=>{window.history.scrollRestoration=`auto`}),[]),Qn(S.useCallback(()=>{if(c.state===`idle`){let t=Xn(o,s,a,e);Yn[t]=window.scrollY}try{sessionStorage.setItem(t||Jn,JSON.stringify(Yn))}catch(e){E(!1,`Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${e}).`)}window.history.scrollRestoration=`auto`},[c.state,e,a,o,s,t])),typeof document<`u`&&(S.useLayoutEffect(()=>{try{let e=sessionStorage.getItem(t||Jn);e&&(Yn=JSON.parse(e))}catch{}},[t]),S.useLayoutEffect(()=>{let t=n?.enableScrollRestoration(Yn,()=>window.scrollY,e?(t,n)=>Xn(t,n,a,e):void 0);return()=>t&&t()},[n,a,e]),S.useLayoutEffect(()=>{if(r!==!1){if(typeof r==`number`){window.scrollTo(0,r);return}try{if(o.hash){let e=document.getElementById(decodeURIComponent(o.hash.slice(1)));if(e){e.scrollIntoView();return}}}catch{E(!1,`"${o.hash.slice(1)}" is not a decodable element ID. The view will not scroll to it.`)}i!==!0&&window.scrollTo(0,0)}},[o,r,i]))}function Qn(e,t){let{capture:n}=t||{};S.useEffect(()=>{let t=n==null?void 0:{capture:n};return window.addEventListener(`pagehide`,e,t),()=>{window.removeEventListener(`pagehide`,e,t)}},[e,n])}function $n(e,{relative:t}={}){let n=S.useContext(Ye);T(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Bn(`useViewTransitionState`),i=_t(e,{relative:t});if(!n.isTransitioning)return!1;let a=we(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=we(n.nextLocation.pathname,r)||n.nextLocation.pathname;return xe(i.pathname,o)!=null||xe(i.pathname,a)!=null}function er(e,t){return function(){return e.apply(t,arguments)}}var{toString:tr}=Object.prototype,{getPrototypeOf:nr}=Object,{iterator:rr,toStringTag:ir}=Symbol,ar=(e=>t=>{let n=tr.call(t);return e[n]||(e[n]=n.slice(8,-1).toLowerCase())})(Object.create(null)),or=e=>(e=e.toLowerCase(),t=>ar(t)===e),sr=e=>t=>typeof t===e,{isArray:cr}=Array,lr=sr(`undefined`);function ur(e){return e!==null&&!lr(e)&&e.constructor!==null&&!lr(e.constructor)&&mr(e.constructor.isBuffer)&&e.constructor.isBuffer(e)}var dr=or(`ArrayBuffer`);function fr(e){let t;return t=typeof ArrayBuffer<`u`&&ArrayBuffer.isView?ArrayBuffer.isView(e):e&&e.buffer&&dr(e.buffer),t}var pr=sr(`string`),mr=sr(`function`),hr=sr(`number`),gr=e=>typeof e==`object`&&!!e,_r=e=>e===!0||e===!1,vr=e=>{if(ar(e)!==`object`)return!1;let t=nr(e);return(t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(ir in e)&&!(rr in e)},yr=e=>{if(!gr(e)||ur(e))return!1;try{return Object.keys(e).length===0&&Object.getPrototypeOf(e)===Object.prototype}catch{return!1}},br=or(`Date`),xr=or(`File`),Sr=e=>!!(e&&e.uri!==void 0),Cr=e=>e&&e.getParts!==void 0,wr=or(`Blob`),Tr=or(`FileList`),Er=e=>gr(e)&&mr(e.pipe);function Dr(){return typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}}var Or=Dr(),kr=Or.FormData===void 0?void 0:Or.FormData,Ar=e=>{if(!e)return!1;if(kr&&e instanceof kr)return!0;let t=nr(e);if(!t||t===Object.prototype||!mr(e.append))return!1;let n=ar(e);return n===`formdata`||n===`object`&&mr(e.toString)&&e.toString()===`[object FormData]`},jr=or(`URLSearchParams`),[Mr,Nr,Pr,Fr]=[`ReadableStream`,`Request`,`Response`,`Headers`].map(or),Ir=e=>e.trim?e.trim():e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,``);function Lr(e,t,{allOwnKeys:n=!1}={}){if(e==null)return;let r,i;if(typeof e!=`object`&&(e=[e]),cr(e))for(r=0,i=e.length;r<i;r++)t.call(null,e[r],r,e);else{if(ur(e))return;let i=n?Object.getOwnPropertyNames(e):Object.keys(e),a=i.length,o;for(r=0;r<a;r++)o=i[r],t.call(null,e[o],o,e)}}function Rr(e,t){if(ur(e))return null;t=t.toLowerCase();let n=Object.keys(e),r=n.length,i;for(;r-- >0;)if(i=n[r],t===i.toLowerCase())return i;return null}var zr=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:global,Br=e=>!lr(e)&&e!==zr;function Vr(){let{caseless:e,skipUndefined:t}=Br(this)&&this||{},n={},r=(r,i)=>{if(i===`__proto__`||i===`constructor`||i===`prototype`)return;let a=e&&Rr(n,i)||i;vr(n[a])&&vr(r)?n[a]=Vr(n[a],r):vr(r)?n[a]=Vr({},r):cr(r)?n[a]=r.slice():(!t||!lr(r))&&(n[a]=r)};for(let e=0,t=arguments.length;e<t;e++)arguments[e]&&Lr(arguments[e],r);return n}var Hr=(e,t,n,{allOwnKeys:r}={})=>(Lr(t,(t,r)=>{n&&mr(t)?Object.defineProperty(e,r,{value:er(t,n),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(e,r,{value:t,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:r}),e),Ur=e=>(e.charCodeAt(0)===65279&&(e=e.slice(1)),e),Wr=(e,t,n,r)=>{e.prototype=Object.create(t.prototype,r),Object.defineProperty(e.prototype,`constructor`,{value:e,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(e,`super`,{value:t.prototype}),n&&Object.assign(e.prototype,n)},Gr=(e,t,n,r)=>{let i,a,o,s={};if(t||={},e==null)return t;do{for(i=Object.getOwnPropertyNames(e),a=i.length;a-- >0;)o=i[a],(!r||r(o,e,t))&&!s[o]&&(t[o]=e[o],s[o]=!0);e=n!==!1&&nr(e)}while(e&&(!n||n(e,t))&&e!==Object.prototype);return t},Kr=(e,t,n)=>{e=String(e),(n===void 0||n>e.length)&&(n=e.length),n-=t.length;let r=e.indexOf(t,n);return r!==-1&&r===n},qr=e=>{if(!e)return null;if(cr(e))return e;let t=e.length;if(!hr(t))return null;let n=Array(t);for(;t-- >0;)n[t]=e[t];return n},Jr=(e=>t=>e&&t instanceof e)(typeof Uint8Array<`u`&&nr(Uint8Array)),Yr=(e,t)=>{let n=(e&&e[rr]).call(e),r;for(;(r=n.next())&&!r.done;){let n=r.value;t.call(e,n[0],n[1])}},Xr=(e,t)=>{let n,r=[];for(;(n=e.exec(t))!==null;)r.push(n);return r},Zr=or(`HTMLFormElement`),Qr=e=>e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(e,t,n){return t.toUpperCase()+n}),$r=(({hasOwnProperty:e})=>(t,n)=>e.call(t,n))(Object.prototype),ei=or(`RegExp`),ti=(e,t)=>{let n=Object.getOwnPropertyDescriptors(e),r={};Lr(n,(n,i)=>{let a;(a=t(n,i,e))!==!1&&(r[i]=a||n)}),Object.defineProperties(e,r)},ni=e=>{ti(e,(t,n)=>{if(mr(e)&&[`arguments`,`caller`,`callee`].indexOf(n)!==-1)return!1;let r=e[n];if(mr(r)){if(t.enumerable=!1,`writable`in t){t.writable=!1;return}t.set||=()=>{throw Error(`Can not rewrite read-only method '`+n+`'`)}}})},ri=(e,t)=>{let n={},r=e=>{e.forEach(e=>{n[e]=!0})};return cr(e)?r(e):r(String(e).split(t)),n},ii=()=>{},ai=(e,t)=>e!=null&&Number.isFinite(e=+e)?e:t;function oi(e){return!!(e&&mr(e.append)&&e[ir]===`FormData`&&e[rr])}var si=e=>{let t=Array(10),n=(e,r)=>{if(gr(e)){if(t.indexOf(e)>=0)return;if(ur(e))return e;if(!(`toJSON`in e)){t[r]=e;let i=cr(e)?[]:{};return Lr(e,(e,t)=>{let a=n(e,r+1);!lr(a)&&(i[t]=a)}),t[r]=void 0,i}}return e};return n(e,0)},ci=or(`AsyncFunction`),li=e=>e&&(gr(e)||mr(e))&&mr(e.then)&&mr(e.catch),ui=((e,t)=>e?setImmediate:t?((e,t)=>(zr.addEventListener(`message`,({source:n,data:r})=>{n===zr&&r===e&&t.length&&t.shift()()},!1),n=>{t.push(n),zr.postMessage(e,`*`)}))(`axios@${Math.random()}`,[]):e=>setTimeout(e))(typeof setImmediate==`function`,mr(zr.postMessage)),M={isArray:cr,isArrayBuffer:dr,isBuffer:ur,isFormData:Ar,isArrayBufferView:fr,isString:pr,isNumber:hr,isBoolean:_r,isObject:gr,isPlainObject:vr,isEmptyObject:yr,isReadableStream:Mr,isRequest:Nr,isResponse:Pr,isHeaders:Fr,isUndefined:lr,isDate:br,isFile:xr,isReactNativeBlob:Sr,isReactNative:Cr,isBlob:wr,isRegExp:ei,isFunction:mr,isStream:Er,isURLSearchParams:jr,isTypedArray:Jr,isFileList:Tr,forEach:Lr,merge:Vr,extend:Hr,trim:Ir,stripBOM:Ur,inherits:Wr,toFlatObject:Gr,kindOf:ar,kindOfTest:or,endsWith:Kr,toArray:qr,forEachEntry:Yr,matchAll:Xr,isHTMLForm:Zr,hasOwnProperty:$r,hasOwnProp:$r,reduceDescriptors:ti,freezeMethods:ni,toObjectSet:ri,toCamelCase:Qr,noop:ii,toFiniteNumber:ai,findKey:Rr,global:zr,isContextDefined:Br,isSpecCompliantForm:oi,toJSONObject:si,isAsyncFn:ci,isThenable:li,setImmediate:ui,asap:typeof queueMicrotask<`u`?queueMicrotask.bind(zr):typeof process<`u`&&process.nextTick||ui,isIterable:e=>e!=null&&mr(e[rr])},N=class e extends Error{static from(t,n,r,i,a,o){let s=new e(t.message,n||t.code,r,i,a);return s.cause=t,s.name=t.name,t.status!=null&&s.status==null&&(s.status=t.status),o&&Object.assign(s,o),s}constructor(e,t,n,r,i){super(e),Object.defineProperty(this,`message`,{value:e,enumerable:!0,writable:!0,configurable:!0}),this.name=`AxiosError`,this.isAxiosError=!0,t&&(this.code=t),n&&(this.config=n),r&&(this.request=r),i&&(this.response=i,this.status=i.status)}toJSON(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:M.toJSONObject(this.config),code:this.code,status:this.status}}};N.ERR_BAD_OPTION_VALUE=`ERR_BAD_OPTION_VALUE`,N.ERR_BAD_OPTION=`ERR_BAD_OPTION`,N.ECONNABORTED=`ECONNABORTED`,N.ETIMEDOUT=`ETIMEDOUT`,N.ERR_NETWORK=`ERR_NETWORK`,N.ERR_FR_TOO_MANY_REDIRECTS=`ERR_FR_TOO_MANY_REDIRECTS`,N.ERR_DEPRECATED=`ERR_DEPRECATED`,N.ERR_BAD_RESPONSE=`ERR_BAD_RESPONSE`,N.ERR_BAD_REQUEST=`ERR_BAD_REQUEST`,N.ERR_CANCELED=`ERR_CANCELED`,N.ERR_NOT_SUPPORT=`ERR_NOT_SUPPORT`,N.ERR_INVALID_URL=`ERR_INVALID_URL`,N.ERR_FORM_DATA_DEPTH_EXCEEDED=`ERR_FORM_DATA_DEPTH_EXCEEDED`;function di(e){return M.isPlainObject(e)||M.isArray(e)}function fi(e){return M.endsWith(e,`[]`)?e.slice(0,-2):e}function pi(e,t,n){return e?e.concat(t).map(function(e,t){return e=fi(e),!n&&t?`[`+e+`]`:e}).join(n?`.`:``):t}function mi(e){return M.isArray(e)&&!e.some(di)}var hi=M.toFlatObject(M,{},null,function(e){return/^is[A-Z]/.test(e)});function gi(e,t,n){if(!M.isObject(e))throw TypeError(`target must be an object`);t||=new FormData,n=M.toFlatObject(n,{metaTokens:!0,dots:!1,indexes:!1},!1,function(e,t){return!M.isUndefined(t[e])});let r=n.metaTokens,i=n.visitor||d,a=n.dots,o=n.indexes,s=n.Blob||typeof Blob<`u`&&Blob,c=n.maxDepth===void 0?100:n.maxDepth,l=s&&M.isSpecCompliantForm(t);if(!M.isFunction(i))throw TypeError(`visitor must be a function`);function u(e){if(e===null)return``;if(M.isDate(e))return e.toISOString();if(M.isBoolean(e))return e.toString();if(!l&&M.isBlob(e))throw new N(`Blob is not supported. Use a Buffer instead.`);return M.isArrayBuffer(e)||M.isTypedArray(e)?l&&typeof Blob==`function`?new Blob([e]):Buffer.from(e):e}function d(e,n,i){let s=e;if(M.isReactNative(t)&&M.isReactNativeBlob(e))return t.append(pi(i,n,a),u(e)),!1;if(e&&!i&&typeof e==`object`){if(M.endsWith(n,`{}`))n=r?n:n.slice(0,-2),e=JSON.stringify(e);else if(M.isArray(e)&&mi(e)||(M.isFileList(e)||M.endsWith(n,`[]`))&&(s=M.toArray(e)))return n=fi(n),s.forEach(function(e,r){!(M.isUndefined(e)||e===null)&&t.append(o===!0?pi([n],r,a):o===null?n:n+`[]`,u(e))}),!1}return di(e)?!0:(t.append(pi(i,n,a),u(e)),!1)}let f=[],p=Object.assign(hi,{defaultVisitor:d,convertValue:u,isVisitable:di});function m(e,n,r=0){if(!M.isUndefined(e)){if(r>c)throw new N(`Object is too deeply nested (`+r+` levels). Max depth: `+c,N.ERR_FORM_DATA_DEPTH_EXCEEDED);if(f.indexOf(e)!==-1)throw Error(`Circular reference detected in `+n.join(`.`));f.push(e),M.forEach(e,function(e,a){(!(M.isUndefined(e)||e===null)&&i.call(t,e,M.isString(a)?a.trim():a,n,p))===!0&&m(e,n?n.concat(a):[a],r+1)}),f.pop()}}if(!M.isObject(e))throw TypeError(`data must be an object`);return m(e),t}function _i(e){let t={"!":`%21`,"'":`%27`,"(":`%28`,")":`%29`,"~":`%7E`,"%20":`+`};return encodeURIComponent(e).replace(/[!'()~]|%20/g,function(e){return t[e]})}function vi(e,t){this._pairs=[],e&&gi(e,this,t)}var yi=vi.prototype;yi.append=function(e,t){this._pairs.push([e,t])},yi.toString=function(e){let t=e?function(t){return e.call(this,t,_i)}:_i;return this._pairs.map(function(e){return t(e[0])+`=`+t(e[1])},``).join(`&`)};function bi(e){return encodeURIComponent(e).replace(/%3A/gi,`:`).replace(/%24/g,`$`).replace(/%2C/gi,`,`).replace(/%20/g,`+`)}function xi(e,t,n){if(!t)return e;let r=n&&n.encode||bi,i=M.isFunction(n)?{serialize:n}:n,a=i&&i.serialize,o;if(o=a?a(t,i):M.isURLSearchParams(t)?t.toString():new vi(t,i).toString(r),o){let t=e.indexOf(`#`);t!==-1&&(e=e.slice(0,t)),e+=(e.indexOf(`?`)===-1?`?`:`&`)+o}return e}var Si=class{constructor(){this.handlers=[]}use(e,t,n){return this.handlers.push({fulfilled:e,rejected:t,synchronous:n?n.synchronous:!1,runWhen:n?n.runWhen:null}),this.handlers.length-1}eject(e){this.handlers[e]&&(this.handlers[e]=null)}clear(){this.handlers&&=[]}forEach(e){M.forEach(this.handlers,function(t){t!==null&&e(t)})}},Ci={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0},wi={isBrowser:!0,classes:{URLSearchParams:typeof URLSearchParams<`u`?URLSearchParams:vi,FormData:typeof FormData<`u`?FormData:null,Blob:typeof Blob<`u`?Blob:null},protocols:[`http`,`https`,`file`,`blob`,`url`,`data`]},Ti=s({hasBrowserEnv:()=>Ei,hasStandardBrowserEnv:()=>Oi,hasStandardBrowserWebWorkerEnv:()=>ki,navigator:()=>Di,origin:()=>Ai}),Ei=typeof window<`u`&&typeof document<`u`,Di=typeof navigator==`object`&&navigator||void 0,Oi=Ei&&(!Di||[`ReactNative`,`NativeScript`,`NS`].indexOf(Di.product)<0),ki=typeof WorkerGlobalScope<`u`&&self instanceof WorkerGlobalScope&&typeof self.importScripts==`function`,Ai=Ei&&window.location.href||`http://localhost`,P={...Ti,...wi};function ji(e,t){return gi(e,new P.classes.URLSearchParams,{visitor:function(e,t,n,r){return P.isNode&&M.isBuffer(e)?(this.append(t,e.toString(`base64`)),!1):r.defaultVisitor.apply(this,arguments)},...t})}function Mi(e){return M.matchAll(/\w+|\[(\w*)]/g,e).map(e=>e[0]===`[]`?``:e[1]||e[0])}function Ni(e){let t={},n=Object.keys(e),r,i=n.length,a;for(r=0;r<i;r++)a=n[r],t[a]=e[a];return t}function Pi(e){function t(e,n,r,i){let a=e[i++];if(a===`__proto__`)return!0;let o=Number.isFinite(+a),s=i>=e.length;return a=!a&&M.isArray(r)?r.length:a,s?(M.hasOwnProp(r,a)?r[a]=M.isArray(r[a])?r[a].concat(n):[r[a],n]:r[a]=n,!o):((!r[a]||!M.isObject(r[a]))&&(r[a]=[]),t(e,n,r[a],i)&&M.isArray(r[a])&&(r[a]=Ni(r[a])),!o)}if(M.isFormData(e)&&M.isFunction(e.entries)){let n={};return M.forEachEntry(e,(e,r)=>{t(Mi(e),r,n,0)}),n}return null}var Fi=(e,t)=>e!=null&&M.hasOwnProp(e,t)?e[t]:void 0;function Ii(e,t,n){if(M.isString(e))try{return(t||JSON.parse)(e),M.trim(e)}catch(e){if(e.name!==`SyntaxError`)throw e}return(n||JSON.stringify)(e)}var Li={transitional:Ci,adapter:[`xhr`,`http`,`fetch`],transformRequest:[function(e,t){let n=t.getContentType()||``,r=n.indexOf(`application/json`)>-1,i=M.isObject(e);if(i&&M.isHTMLForm(e)&&(e=new FormData(e)),M.isFormData(e))return r?JSON.stringify(Pi(e)):e;if(M.isArrayBuffer(e)||M.isBuffer(e)||M.isStream(e)||M.isFile(e)||M.isBlob(e)||M.isReadableStream(e))return e;if(M.isArrayBufferView(e))return e.buffer;if(M.isURLSearchParams(e))return t.setContentType(`application/x-www-form-urlencoded;charset=utf-8`,!1),e.toString();let a;if(i){let t=Fi(this,`formSerializer`);if(n.indexOf(`application/x-www-form-urlencoded`)>-1)return ji(e,t).toString();if((a=M.isFileList(e))||n.indexOf(`multipart/form-data`)>-1){let n=Fi(this,`env`),r=n&&n.FormData;return gi(a?{"files[]":e}:e,r&&new r,t)}}return i||r?(t.setContentType(`application/json`,!1),Ii(e)):e}],transformResponse:[function(e){let t=Fi(this,`transitional`)||Li.transitional,n=t&&t.forcedJSONParsing,r=Fi(this,`responseType`),i=r===`json`;if(M.isResponse(e)||M.isReadableStream(e))return e;if(e&&M.isString(e)&&(n&&!r||i)){let n=!(t&&t.silentJSONParsing)&&i;try{return JSON.parse(e,Fi(this,`parseReviver`))}catch(e){if(n)throw e.name===`SyntaxError`?N.from(e,N.ERR_BAD_RESPONSE,this,null,Fi(this,`response`)):e}}return e}],timeout:0,xsrfCookieName:`XSRF-TOKEN`,xsrfHeaderName:`X-XSRF-TOKEN`,maxContentLength:-1,maxBodyLength:-1,env:{FormData:P.classes.FormData,Blob:P.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:`application/json, text/plain, */*`,"Content-Type":void 0}}};M.forEach([`delete`,`get`,`head`,`post`,`put`,`patch`],e=>{Li.headers[e]={}});var F=M.toObjectSet([`age`,`authorization`,`content-length`,`content-type`,`etag`,`expires`,`from`,`host`,`if-modified-since`,`if-unmodified-since`,`last-modified`,`location`,`max-forwards`,`proxy-authorization`,`referer`,`retry-after`,`user-agent`]),I=e=>{let t={},n,r,i;return e&&e.split(`
`).forEach(function(e){i=e.indexOf(`:`),n=e.substring(0,i).trim().toLowerCase(),r=e.substring(i+1).trim(),!(!n||t[n]&&F[n])&&(n===`set-cookie`?t[n]?t[n].push(r):t[n]=[r]:t[n]=t[n]?t[n]+`, `+r:r)}),t},Ri=Symbol(`internals`),zi=/[^\x09\x20-\x7E\x80-\xFF]/g;function Bi(e){let t=0,n=e.length;for(;t<n;){let n=e.charCodeAt(t);if(n!==9&&n!==32)break;t+=1}for(;n>t;){let t=e.charCodeAt(n-1);if(t!==9&&t!==32)break;--n}return t===0&&n===e.length?e:e.slice(t,n)}function Vi(e){return e&&String(e).trim().toLowerCase()}function Hi(e){return Bi(e.replace(zi,``))}function Ui(e){return e===!1||e==null?e:M.isArray(e)?e.map(Ui):Hi(String(e))}function Wi(e){let t=Object.create(null),n=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g,r;for(;r=n.exec(e);)t[r[1]]=r[2];return t}var Gi=e=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());function Ki(e,t,n,r,i){if(M.isFunction(r))return r.call(this,t,n);if(i&&(t=n),M.isString(t)){if(M.isString(r))return t.indexOf(r)!==-1;if(M.isRegExp(r))return r.test(t)}}function qi(e){return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,t,n)=>t.toUpperCase()+n)}function Ji(e,t){let n=M.toCamelCase(` `+t);[`get`,`set`,`has`].forEach(r=>{Object.defineProperty(e,r+n,{value:function(e,n,i){return this[r].call(this,t,e,n,i)},configurable:!0})})}var Yi=class{constructor(e){e&&this.set(e)}set(e,t,n){let r=this;function i(e,t,n){let i=Vi(t);if(!i)throw Error(`header name must be a non-empty string`);let a=M.findKey(r,i);(!a||r[a]===void 0||n===!0||n===void 0&&r[a]!==!1)&&(r[a||t]=Ui(e))}let a=(e,t)=>M.forEach(e,(e,n)=>i(e,n,t));if(M.isPlainObject(e)||e instanceof this.constructor)a(e,t);else if(M.isString(e)&&(e=e.trim())&&!Gi(e))a(I(e),t);else if(M.isObject(e)&&M.isIterable(e)){let n={},r,i;for(let t of e){if(!M.isArray(t))throw TypeError(`Object iterator must return a key-value pair`);n[i=t[0]]=(r=n[i])?M.isArray(r)?[...r,t[1]]:[r,t[1]]:t[1]}a(n,t)}else e!=null&&i(t,e,n);return this}get(e,t){if(e=Vi(e),e){let n=M.findKey(this,e);if(n){let e=this[n];if(!t)return e;if(t===!0)return Wi(e);if(M.isFunction(t))return t.call(this,e,n);if(M.isRegExp(t))return t.exec(e);throw TypeError(`parser must be boolean|regexp|function`)}}}has(e,t){if(e=Vi(e),e){let n=M.findKey(this,e);return!!(n&&this[n]!==void 0&&(!t||Ki(this,this[n],n,t)))}return!1}delete(e,t){let n=this,r=!1;function i(e){if(e=Vi(e),e){let i=M.findKey(n,e);i&&(!t||Ki(n,n[i],i,t))&&(delete n[i],r=!0)}}return M.isArray(e)?e.forEach(i):i(e),r}clear(e){let t=Object.keys(this),n=t.length,r=!1;for(;n--;){let i=t[n];(!e||Ki(this,this[i],i,e,!0))&&(delete this[i],r=!0)}return r}normalize(e){let t=this,n={};return M.forEach(this,(r,i)=>{let a=M.findKey(n,i);if(a){t[a]=Ui(r),delete t[i];return}let o=e?qi(i):String(i).trim();o!==i&&delete t[i],t[o]=Ui(r),n[o]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){let t=Object.create(null);return M.forEach(this,(n,r)=>{n!=null&&n!==!1&&(t[r]=e&&M.isArray(n)?n.join(`, `):n)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,t])=>e+`: `+t).join(`
`)}getSetCookie(){return this.get(`set-cookie`)||[]}get[Symbol.toStringTag](){return`AxiosHeaders`}static from(e){return e instanceof this?e:new this(e)}static concat(e,...t){let n=new this(e);return t.forEach(e=>n.set(e)),n}static accessor(e){let t=(this[Ri]=this[Ri]={accessors:{}}).accessors,n=this.prototype;function r(e){let r=Vi(e);t[r]||(Ji(n,e),t[r]=!0)}return M.isArray(e)?e.forEach(r):r(e),this}};Yi.accessor([`Content-Type`,`Content-Length`,`Accept`,`Accept-Encoding`,`User-Agent`,`Authorization`]),M.reduceDescriptors(Yi.prototype,({value:e},t)=>{let n=t[0].toUpperCase()+t.slice(1);return{get:()=>e,set(e){this[n]=e}}}),M.freezeMethods(Yi);function Xi(e,t){let n=this||Li,r=t||n,i=Yi.from(r.headers),a=r.data;return M.forEach(e,function(e){a=e.call(n,a,i.normalize(),t?t.status:void 0)}),i.normalize(),a}function Zi(e){return!!(e&&e.__CANCEL__)}var Qi=class extends N{constructor(e,t,n){super(e??`canceled`,N.ERR_CANCELED,t,n),this.name=`CanceledError`,this.__CANCEL__=!0}};function $i(e,t,n){let r=n.config.validateStatus;!n.status||!r||r(n.status)?e(n):t(new N(`Request failed with status code `+n.status,[N.ERR_BAD_REQUEST,N.ERR_BAD_RESPONSE][Math.floor(n.status/100)-4],n.config,n.request,n))}function ea(e){let t=/^([-+\w]{1,25})(:?\/\/|:)/.exec(e);return t&&t[1]||``}function ta(e,t){e||=10;let n=Array(e),r=Array(e),i=0,a=0,o;return t=t===void 0?1e3:t,function(s){let c=Date.now(),l=r[a];o||=c,n[i]=s,r[i]=c;let u=a,d=0;for(;u!==i;)d+=n[u++],u%=e;if(i=(i+1)%e,i===a&&(a=(a+1)%e),c-o<t)return;let f=l&&c-l;return f?Math.round(d*1e3/f):void 0}}function na(e,t){let n=0,r=1e3/t,i,a,o=(t,r=Date.now())=>{n=r,i=null,a&&=(clearTimeout(a),null),e(...t)};return[(...e)=>{let t=Date.now(),s=t-n;s>=r?o(e,t):(i=e,a||=setTimeout(()=>{a=null,o(i)},r-s))},()=>i&&o(i)]}var ra=(e,t,n=3)=>{let r=0,i=ta(50,250);return na(n=>{let a=n.loaded,o=n.lengthComputable?n.total:void 0,s=o==null?a:Math.min(a,o),c=Math.max(0,s-r),l=i(c);r=Math.max(r,s),e({loaded:s,total:o,progress:o?s/o:void 0,bytes:c,rate:l||void 0,estimated:l&&o?(o-s)/l:void 0,event:n,lengthComputable:o!=null,[t?`download`:`upload`]:!0})},n)},ia=(e,t)=>{let n=e!=null;return[r=>t[0]({lengthComputable:n,total:e,loaded:r}),t[1]]},aa=e=>(...t)=>M.asap(()=>e(...t)),oa=P.hasStandardBrowserEnv?((e,t)=>n=>(n=new URL(n,P.origin),e.protocol===n.protocol&&e.host===n.host&&(t||e.port===n.port)))(new URL(P.origin),P.navigator&&/(msie|trident)/i.test(P.navigator.userAgent)):()=>!0,sa=P.hasStandardBrowserEnv?{write(e,t,n,r,i,a,o){if(typeof document>`u`)return;let s=[`${e}=${encodeURIComponent(t)}`];M.isNumber(n)&&s.push(`expires=${new Date(n).toUTCString()}`),M.isString(r)&&s.push(`path=${r}`),M.isString(i)&&s.push(`domain=${i}`),a===!0&&s.push(`secure`),M.isString(o)&&s.push(`SameSite=${o}`),document.cookie=s.join(`; `)},read(e){if(typeof document>`u`)return null;let t=document.cookie.match(RegExp(`(?:^|; )`+e+`=([^;]*)`));return t?decodeURIComponent(t[1]):null},remove(e){this.write(e,``,Date.now()-864e5,`/`)}}:{write(){},read(){return null},remove(){}};function ca(e){return typeof e==`string`?/^([a-z][a-z\d+\-.]*:)?\/\//i.test(e):!1}function la(e,t){return t?e.replace(/\/?\/$/,``)+`/`+t.replace(/^\/+/,``):e}function ua(e,t,n){let r=!ca(t);return e&&(r||n===!1)?la(e,t):t}var da=e=>e instanceof Yi?{...e}:e;function fa(e,t){t||={};let n=Object.create(null);Object.defineProperty(n,`hasOwnProperty`,{value:Object.prototype.hasOwnProperty,enumerable:!1,writable:!0,configurable:!0});function r(e,t,n,r){return M.isPlainObject(e)&&M.isPlainObject(t)?M.merge.call({caseless:r},e,t):M.isPlainObject(t)?M.merge({},t):M.isArray(t)?t.slice():t}function i(e,t,n,i){if(!M.isUndefined(t))return r(e,t,n,i);if(!M.isUndefined(e))return r(void 0,e,n,i)}function a(e,t){if(!M.isUndefined(t))return r(void 0,t)}function o(e,t){if(!M.isUndefined(t))return r(void 0,t);if(!M.isUndefined(e))return r(void 0,e)}function s(n,i,a){if(M.hasOwnProp(t,a))return r(n,i);if(M.hasOwnProp(e,a))return r(void 0,n)}let c={url:a,method:a,data:a,baseURL:o,transformRequest:o,transformResponse:o,paramsSerializer:o,timeout:o,timeoutMessage:o,withCredentials:o,withXSRFToken:o,adapter:o,responseType:o,xsrfCookieName:o,xsrfHeaderName:o,onUploadProgress:o,onDownloadProgress:o,decompress:o,maxContentLength:o,maxBodyLength:o,beforeRedirect:o,transport:o,httpAgent:o,httpsAgent:o,cancelToken:o,socketPath:o,allowedSocketPaths:o,responseEncoding:o,validateStatus:s,headers:(e,t,n)=>i(da(e),da(t),n,!0)};return M.forEach(Object.keys({...e,...t}),function(r){if(r===`__proto__`||r===`constructor`||r===`prototype`)return;let a=M.hasOwnProp(c,r)?c[r]:i,o=a(M.hasOwnProp(e,r)?e[r]:void 0,M.hasOwnProp(t,r)?t[r]:void 0,r);M.isUndefined(o)&&a!==s||(n[r]=o)}),n}var pa=e=>{let t=fa({},e),n=e=>M.hasOwnProp(t,e)?t[e]:void 0,r=n(`data`),i=n(`withXSRFToken`),a=n(`xsrfHeaderName`),o=n(`xsrfCookieName`),s=n(`headers`),c=n(`auth`),l=n(`baseURL`),u=n(`allowAbsoluteUrls`),d=n(`url`);if(t.headers=s=Yi.from(s),t.url=xi(ua(l,d,u),e.params,e.paramsSerializer),c&&s.set(`Authorization`,`Basic `+btoa((c.username||``)+`:`+(c.password?unescape(encodeURIComponent(c.password)):``))),M.isFormData(r)){if(P.hasStandardBrowserEnv||P.hasStandardBrowserWebWorkerEnv)s.setContentType(void 0);else if(M.isFunction(r.getHeaders)){let e=r.getHeaders(),t=[`content-type`,`content-length`];Object.entries(e).forEach(([e,n])=>{t.includes(e.toLowerCase())&&s.set(e,n)})}}if(P.hasStandardBrowserEnv&&(M.isFunction(i)&&(i=i(t)),i===!0||i==null&&oa(t.url))){let e=a&&o&&sa.read(o);e&&s.set(a,e)}return t},ma=typeof XMLHttpRequest<`u`&&function(e){return new Promise(function(t,n){let r=pa(e),i=r.data,a=Yi.from(r.headers).normalize(),{responseType:o,onUploadProgress:s,onDownloadProgress:c}=r,l,u,d,f,p;function m(){f&&f(),p&&p(),r.cancelToken&&r.cancelToken.unsubscribe(l),r.signal&&r.signal.removeEventListener(`abort`,l)}let h=new XMLHttpRequest;h.open(r.method.toUpperCase(),r.url,!0),h.timeout=r.timeout;function g(){if(!h)return;let r=Yi.from(`getAllResponseHeaders`in h&&h.getAllResponseHeaders());$i(function(e){t(e),m()},function(e){n(e),m()},{data:!o||o===`text`||o===`json`?h.responseText:h.response,status:h.status,statusText:h.statusText,headers:r,config:e,request:h}),h=null}`onloadend`in h?h.onloadend=g:h.onreadystatechange=function(){!h||h.readyState!==4||h.status===0&&!(h.responseURL&&h.responseURL.indexOf(`file:`)===0)||setTimeout(g)},h.onabort=function(){h&&=(n(new N(`Request aborted`,N.ECONNABORTED,e,h)),null)},h.onerror=function(t){let r=new N(t&&t.message?t.message:`Network Error`,N.ERR_NETWORK,e,h);r.event=t||null,n(r),h=null},h.ontimeout=function(){let t=r.timeout?`timeout of `+r.timeout+`ms exceeded`:`timeout exceeded`,i=r.transitional||Ci;r.timeoutErrorMessage&&(t=r.timeoutErrorMessage),n(new N(t,i.clarifyTimeoutError?N.ETIMEDOUT:N.ECONNABORTED,e,h)),h=null},i===void 0&&a.setContentType(null),`setRequestHeader`in h&&M.forEach(a.toJSON(),function(e,t){h.setRequestHeader(t,e)}),M.isUndefined(r.withCredentials)||(h.withCredentials=!!r.withCredentials),o&&o!==`json`&&(h.responseType=r.responseType),c&&([d,p]=ra(c,!0),h.addEventListener(`progress`,d)),s&&h.upload&&([u,f]=ra(s),h.upload.addEventListener(`progress`,u),h.upload.addEventListener(`loadend`,f)),(r.cancelToken||r.signal)&&(l=t=>{h&&=(n(!t||t.type?new Qi(null,e,h):t),h.abort(),null)},r.cancelToken&&r.cancelToken.subscribe(l),r.signal&&(r.signal.aborted?l():r.signal.addEventListener(`abort`,l)));let _=ea(r.url);if(_&&P.protocols.indexOf(_)===-1){n(new N(`Unsupported protocol `+_+`:`,N.ERR_BAD_REQUEST,e));return}h.send(i||null)})},ha=(e,t)=>{let{length:n}=e=e?e.filter(Boolean):[];if(t||n){let n=new AbortController,r,i=function(e){if(!r){r=!0,o();let t=e instanceof Error?e:this.reason;n.abort(t instanceof N?t:new Qi(t instanceof Error?t.message:t))}},a=t&&setTimeout(()=>{a=null,i(new N(`timeout of ${t}ms exceeded`,N.ETIMEDOUT))},t),o=()=>{e&&=(a&&clearTimeout(a),a=null,e.forEach(e=>{e.unsubscribe?e.unsubscribe(i):e.removeEventListener(`abort`,i)}),null)};e.forEach(e=>e.addEventListener(`abort`,i));let{signal:s}=n;return s.unsubscribe=()=>M.asap(o),s}},ga=function*(e,t){let n=e.byteLength;if(!t||n<t){yield e;return}let r=0,i;for(;r<n;)i=r+t,yield e.slice(r,i),r=i},_a=async function*(e,t){for await(let n of va(e))yield*ga(n,t)},va=async function*(e){if(e[Symbol.asyncIterator]){yield*e;return}let t=e.getReader();try{for(;;){let{done:e,value:n}=await t.read();if(e)break;yield n}}finally{await t.cancel()}},ya=(e,t,n,r)=>{let i=_a(e,t),a=0,o,s=e=>{o||(o=!0,r&&r(e))};return new ReadableStream({async pull(e){try{let{done:t,value:r}=await i.next();if(t){s(),e.close();return}let o=r.byteLength;n&&n(a+=o),e.enqueue(new Uint8Array(r))}catch(e){throw s(e),e}},cancel(e){return s(e),i.return()}},{highWaterMark:2})},ba=64*1024,{isFunction:xa}=M,Sa=(({Request:e,Response:t})=>({Request:e,Response:t}))(M.global),{ReadableStream:Ca,TextEncoder:wa}=M.global,Ta=(e,...t)=>{try{return!!e(...t)}catch{return!1}},Ea=e=>{e=M.merge.call({skipUndefined:!0},Sa,e);let{fetch:t,Request:n,Response:r}=e,i=t?xa(t):typeof fetch==`function`,a=xa(n),o=xa(r);if(!i)return!1;let s=i&&xa(Ca),c=i&&(typeof wa==`function`?(e=>t=>e.encode(t))(new wa):async e=>new Uint8Array(await new n(e).arrayBuffer())),l=a&&s&&Ta(()=>{let e=!1,t=new n(P.origin,{body:new Ca,method:`POST`,get duplex(){return e=!0,`half`}}),r=t.headers.has(`Content-Type`);return t.body!=null&&t.body.cancel(),e&&!r}),u=o&&s&&Ta(()=>M.isReadableStream(new r(``).body)),d={stream:u&&(e=>e.body)};i&&[`text`,`arrayBuffer`,`blob`,`formData`,`stream`].forEach(e=>{!d[e]&&(d[e]=(t,n)=>{let r=t&&t[e];if(r)return r.call(t);throw new N(`Response type '${e}' is not supported`,N.ERR_NOT_SUPPORT,n)})});let f=async e=>{if(e==null)return 0;if(M.isBlob(e))return e.size;if(M.isSpecCompliantForm(e))return(await new n(P.origin,{method:`POST`,body:e}).arrayBuffer()).byteLength;if(M.isArrayBufferView(e)||M.isArrayBuffer(e))return e.byteLength;if(M.isURLSearchParams(e)&&(e+=``),M.isString(e))return(await c(e)).byteLength},p=async(e,t)=>M.toFiniteNumber(e.getContentLength())??f(t);return async e=>{let{url:i,method:o,data:s,signal:c,cancelToken:f,timeout:m,onDownloadProgress:h,onUploadProgress:g,responseType:_,headers:v,withCredentials:y=`same-origin`,fetchOptions:b}=pa(e),x=t||fetch;_=_?(_+``).toLowerCase():`text`;let S=ha([c,f&&f.toAbortSignal()],m),C=null,w=S&&S.unsubscribe&&(()=>{S.unsubscribe()}),ee;try{if(g&&l&&o!==`get`&&o!==`head`&&(ee=await p(v,s))!==0){let e=new n(i,{method:`POST`,body:s,duplex:`half`}),t;if(M.isFormData(s)&&(t=e.headers.get(`content-type`))&&v.setContentType(t),e.body){let[t,n]=ia(ee,ra(aa(g)));s=ya(e.body,ba,t,n)}}M.isString(y)||(y=y?`include`:`omit`);let t=a&&`credentials`in n.prototype;if(M.isFormData(s)){let e=v.getContentType();e&&/^multipart\/form-data/i.test(e)&&!/boundary=/i.test(e)&&v.delete(`content-type`)}let c={...b,signal:S,method:o.toUpperCase(),headers:v.normalize().toJSON(),body:s,duplex:`half`,credentials:t?y:void 0};C=a&&new n(i,c);let f=await(a?x(C,b):x(i,c)),m=u&&(_===`stream`||_===`response`);if(u&&(h||m&&w)){let e={};[`status`,`statusText`,`headers`].forEach(t=>{e[t]=f[t]});let t=M.toFiniteNumber(f.headers.get(`content-length`)),[n,i]=h&&ia(t,ra(aa(h),!0))||[];f=new r(ya(f.body,ba,n,()=>{i&&i(),w&&w()}),e)}_||=`text`;let T=await d[M.findKey(d,_)||`text`](f,e);return!m&&w&&w(),await new Promise((t,n)=>{$i(t,n,{data:T,headers:Yi.from(f.headers),status:f.status,statusText:f.statusText,config:e,request:C})})}catch(t){throw w&&w(),t&&t.name===`TypeError`&&/Load failed|fetch/i.test(t.message)?Object.assign(new N(`Network Error`,N.ERR_NETWORK,e,C,t&&t.response),{cause:t.cause||t}):N.from(t,t&&t.code,e,C,t&&t.response)}}},Da=new Map,Oa=e=>{let t=e&&e.env||{},{fetch:n,Request:r,Response:i}=t,a=[r,i,n],o=a.length,s,c,l=Da;for(;o--;)s=a[o],c=l.get(s),c===void 0&&l.set(s,c=o?new Map:Ea(t)),l=c;return c};Oa();var ka={http:null,xhr:ma,fetch:{get:Oa}};M.forEach(ka,(e,t)=>{if(e){try{Object.defineProperty(e,`name`,{value:t})}catch{}Object.defineProperty(e,`adapterName`,{value:t})}});var Aa=e=>`- ${e}`,ja=e=>M.isFunction(e)||e===null||e===!1;function Ma(e,t){e=M.isArray(e)?e:[e];let{length:n}=e,r,i,a={};for(let o=0;o<n;o++){r=e[o];let n;if(i=r,!ja(r)&&(i=ka[(n=String(r)).toLowerCase()],i===void 0))throw new N(`Unknown adapter '${n}'`);if(i&&(M.isFunction(i)||(i=i.get(t))))break;a[n||`#`+o]=i}if(!i){let e=Object.entries(a).map(([e,t])=>`adapter ${e} `+(t===!1?`is not supported by the environment`:`is not available in the build`));throw new N(`There is no suitable adapter to dispatch the request `+(n?e.length>1?`since :
`+e.map(Aa).join(`
`):` `+Aa(e[0]):`as no adapter specified`),`ERR_NOT_SUPPORT`)}return i}var Na={getAdapter:Ma,adapters:ka};function Pa(e){if(e.cancelToken&&e.cancelToken.throwIfRequested(),e.signal&&e.signal.aborted)throw new Qi(null,e)}function Fa(e){return Pa(e),e.headers=Yi.from(e.headers),e.data=Xi.call(e,e.transformRequest),[`post`,`put`,`patch`].indexOf(e.method)!==-1&&e.headers.setContentType(`application/x-www-form-urlencoded`,!1),Na.getAdapter(e.adapter||Li.adapter,e)(e).then(function(t){return Pa(e),t.data=Xi.call(e,e.transformResponse,t),t.headers=Yi.from(t.headers),t},function(t){return Zi(t)||(Pa(e),t&&t.response&&(t.response.data=Xi.call(e,e.transformResponse,t.response),t.response.headers=Yi.from(t.response.headers))),Promise.reject(t)})}var Ia=`1.15.2`,La={};[`object`,`boolean`,`number`,`function`,`string`,`symbol`].forEach((e,t)=>{La[e]=function(n){return typeof n===e||`a`+(t<1?`n `:` `)+e}});var Ra={};La.transitional=function(e,t,n){function r(e,t){return`[Axios v`+Ia+`] Transitional option '`+e+`'`+t+(n?`. `+n:``)}return(n,i,a)=>{if(e===!1)throw new N(r(i,` has been removed`+(t?` in `+t:``)),N.ERR_DEPRECATED);return t&&!Ra[i]&&(Ra[i]=!0,console.warn(r(i,` has been deprecated since v`+t+` and will be removed in the near future`))),e?e(n,i,a):!0}},La.spelling=function(e){return(t,n)=>(console.warn(`${n} is likely a misspelling of ${e}`),!0)};function za(e,t,n){if(typeof e!=`object`)throw new N(`options must be an object`,N.ERR_BAD_OPTION_VALUE);let r=Object.keys(e),i=r.length;for(;i-- >0;){let a=r[i],o=Object.prototype.hasOwnProperty.call(t,a)?t[a]:void 0;if(o){let t=e[a],n=t===void 0||o(t,a,e);if(n!==!0)throw new N(`option `+a+` must be `+n,N.ERR_BAD_OPTION_VALUE);continue}if(n!==!0)throw new N(`Unknown option `+a,N.ERR_BAD_OPTION)}}var Ba={assertOptions:za,validators:La},Va=Ba.validators,Ha=class{constructor(e){this.defaults=e||{},this.interceptors={request:new Si,response:new Si}}async request(e,t){try{return await this._request(e,t)}catch(e){if(e instanceof Error){let t={};Error.captureStackTrace?Error.captureStackTrace(t):t=Error();let n=(()=>{if(!t.stack)return``;let e=t.stack.indexOf(`
`);return e===-1?``:t.stack.slice(e+1)})();try{if(!e.stack)e.stack=n;else if(n){let t=n.indexOf(`
`),r=t===-1?-1:n.indexOf(`
`,t+1),i=r===-1?``:n.slice(r+1);String(e.stack).endsWith(i)||(e.stack+=`
`+n)}}catch{}}throw e}}_request(e,t){typeof e==`string`?(t||={},t.url=e):t=e||{},t=fa(this.defaults,t);let{transitional:n,paramsSerializer:r,headers:i}=t;n!==void 0&&Ba.assertOptions(n,{silentJSONParsing:Va.transitional(Va.boolean),forcedJSONParsing:Va.transitional(Va.boolean),clarifyTimeoutError:Va.transitional(Va.boolean),legacyInterceptorReqResOrdering:Va.transitional(Va.boolean)},!1),r!=null&&(M.isFunction(r)?t.paramsSerializer={serialize:r}:Ba.assertOptions(r,{encode:Va.function,serialize:Va.function},!0)),t.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls===void 0?t.allowAbsoluteUrls=!0:t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls),Ba.assertOptions(t,{baseUrl:Va.spelling(`baseURL`),withXsrfToken:Va.spelling(`withXSRFToken`)},!0),t.method=(t.method||this.defaults.method||`get`).toLowerCase();let a=i&&M.merge(i.common,i[t.method]);i&&M.forEach([`delete`,`get`,`head`,`post`,`put`,`patch`,`common`],e=>{delete i[e]}),t.headers=Yi.concat(a,i);let o=[],s=!0;this.interceptors.request.forEach(function(e){if(typeof e.runWhen==`function`&&e.runWhen(t)===!1)return;s&&=e.synchronous;let n=t.transitional||Ci;n&&n.legacyInterceptorReqResOrdering?o.unshift(e.fulfilled,e.rejected):o.push(e.fulfilled,e.rejected)});let c=[];this.interceptors.response.forEach(function(e){c.push(e.fulfilled,e.rejected)});let l,u=0,d;if(!s){let e=[Fa.bind(this),void 0];for(e.unshift(...o),e.push(...c),d=e.length,l=Promise.resolve(t);u<d;)l=l.then(e[u++],e[u++]);return l}d=o.length;let f=t;for(;u<d;){let e=o[u++],t=o[u++];try{f=e(f)}catch(e){t.call(this,e);break}}try{l=Fa.call(this,f)}catch(e){return Promise.reject(e)}for(u=0,d=c.length;u<d;)l=l.then(c[u++],c[u++]);return l}getUri(e){return e=fa(this.defaults,e),xi(ua(e.baseURL,e.url,e.allowAbsoluteUrls),e.params,e.paramsSerializer)}};M.forEach([`delete`,`get`,`head`,`options`],function(e){Ha.prototype[e]=function(t,n){return this.request(fa(n||{},{method:e,url:t,data:(n||{}).data}))}}),M.forEach([`post`,`put`,`patch`],function(e){function t(t){return function(n,r,i){return this.request(fa(i||{},{method:e,headers:t?{"Content-Type":`multipart/form-data`}:{},url:n,data:r}))}}Ha.prototype[e]=t(),Ha.prototype[e+`Form`]=t(!0)});var Ua=class e{constructor(e){if(typeof e!=`function`)throw TypeError(`executor must be a function.`);let t;this.promise=new Promise(function(e){t=e});let n=this;this.promise.then(e=>{if(!n._listeners)return;let t=n._listeners.length;for(;t-- >0;)n._listeners[t](e);n._listeners=null}),this.promise.then=e=>{let t,r=new Promise(e=>{n.subscribe(e),t=e}).then(e);return r.cancel=function(){n.unsubscribe(t)},r},e(function(e,r,i){n.reason||(n.reason=new Qi(e,r,i),t(n.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){if(this.reason){e(this.reason);return}this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;let t=this._listeners.indexOf(e);t!==-1&&this._listeners.splice(t,1)}toAbortSignal(){let e=new AbortController,t=t=>{e.abort(t)};return this.subscribe(t),e.signal.unsubscribe=()=>this.unsubscribe(t),e.signal}static source(){let t;return{token:new e(function(e){t=e}),cancel:t}}};function Wa(e){return function(t){return e.apply(null,t)}}function Ga(e){return M.isObject(e)&&e.isAxiosError===!0}var Ka={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(Ka).forEach(([e,t])=>{Ka[t]=e});function qa(e){let t=new Ha(e),n=er(Ha.prototype.request,t);return M.extend(n,Ha.prototype,t,{allOwnKeys:!0}),M.extend(n,t,null,{allOwnKeys:!0}),n.create=function(t){return qa(fa(e,t))},n}var L=qa(Li);L.Axios=Ha,L.CanceledError=Qi,L.CancelToken=Ua,L.isCancel=Zi,L.VERSION=Ia,L.toFormData=gi,L.AxiosError=N,L.Cancel=L.CanceledError,L.all=function(e){return Promise.all(e)},L.spread=Wa,L.isAxiosError=Ga,L.mergeConfig=fa,L.AxiosHeaders=Yi,L.formToJSON=e=>Pi(M.isHTMLForm(e)?new FormData(e):e),L.getAdapter=Na.getAdapter,L.HttpStatusCode=Ka,L.default=L;var Ja=_(),R=L.create({baseURL:`http://localhost:5000/api`});R.interceptors.request.use(e=>{let t=localStorage.getItem(`token`);return t&&(e.headers.Authorization=`Bearer ${t}`),e},e=>Promise.reject(e)),R.interceptors.response.use(e=>e,e=>{let t=e.response?.status,n=e.config?.url||``,r=n.includes(`/auth/login`)||n.includes(`/auth/register`);return t===401&&!r&&(localStorage.removeItem(`token`),localStorage.removeItem(`user`),window.location.href=`/login`),Promise.reject(e)});var Ya=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),z=o(((e,t)=>{t.exports=Ya()}))(),Xa=(0,S.createContext)(null),Za=({children:e})=>{let[t,n]=(0,S.useState)(null),[r,i]=(0,S.useState)(null),[a,o]=(0,S.useState)(!0);(0,S.useEffect)(()=>{let e=localStorage.getItem(`token`),t=localStorage.getItem(`user`);e&&t&&(i(e),n(JSON.parse(t))),o(!1)},[]);let s=(e,t)=>{i(e),n(t),localStorage.setItem(`token`,e),localStorage.setItem(`user`,JSON.stringify(t))},c=async()=>{try{await R.post(`/auth/logout`)}catch{}i(null),n(null),localStorage.removeItem(`token`),localStorage.removeItem(`user`)},l=!!r,u=t?.role===`Admin`,d=t?.role===`Member`;return(0,z.jsx)(Xa.Provider,{value:{user:t,token:r,loading:a,login:s,logout:c,isLoggedIn:l,isAdmin:u,isMember:d},children:e})},Qa=()=>{let e=(0,S.useContext)(Xa);if(!e)throw Error(`useAuth must be used inside <AuthProvider>`);return e},$a=(0,S.createContext)(null),eo=({children:e})=>{let[t,n]=(0,S.useState)(()=>localStorage.getItem(`theme`)||`library`);(0,S.useEffect)(()=>{localStorage.setItem(`theme`,t),document.documentElement.setAttribute(`data-theme`,t),document.body.classList.toggle(`space-theme`,t===`space`),document.body.classList.toggle(`library-theme`,t===`library`)},[t]);let r=(0,S.useMemo)(()=>({theme:t,isSpace:t===`space`,toggleTheme:()=>n(e=>e===`space`?`library`:`space`),setTheme:n}),[t]);return(0,z.jsx)($a.Provider,{value:r,children:e})},to=()=>{let e=(0,S.useContext)($a);if(!e)throw Error(`useTheme must be used inside ThemeProvider`);return e},no={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},ro=S.createContext&&S.createContext(no),io=[`attr`,`size`,`title`];function ao(e,t){if(e==null)return{};var n,r,i=oo(e,t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(i[n]=e[n])}return i}function oo(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function so(){return so=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},so.apply(null,arguments)}function co(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function lo(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?co(Object(n),!0).forEach(function(t){uo(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):co(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function uo(e,t,n){return(t=fo(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function fo(e){var t=po(e,`string`);return typeof t==`symbol`?t:t+``}function po(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function B(e){return e&&e.map((e,t)=>S.createElement(e.tag,lo({key:t},e.attr),B(e.child)))}function V(e){return t=>S.createElement(mo,so({attr:lo({},e.attr)},t),B(e.child))}function mo(e){var t=t=>{var{attr:n,size:r,title:i}=e,a=ao(e,io),o=r||t.size||`1em`,s;return t.className&&(s=t.className),e.className&&(s=(s?s+` `:``)+e.className),S.createElement(`svg`,so({stroke:`currentColor`,fill:`currentColor`,strokeWidth:`0`},t.attr,n,a,{className:s,style:lo(lo({color:e.color||t.color},t.style),e.style),height:o,width:o,xmlns:`http://www.w3.org/2000/svg`}),i&&S.createElement(`title`,null,i),e.children)};return ro===void 0?t(no):S.createElement(ro.Consumer,null,e=>t(e))}function ho(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`line`,attr:{x1:`18`,y1:`6`,x2:`6`,y2:`18`},child:[]},{tag:`line`,attr:{x1:`6`,y1:`6`,x2:`18`,y2:`18`},child:[]}]})(e)}function go(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2`},child:[]},{tag:`circle`,attr:{cx:`9`,cy:`7`,r:`4`},child:[]},{tag:`path`,attr:{d:`M23 21v-2a4 4 0 0 0-3-3.87`},child:[]},{tag:`path`,attr:{d:`M16 3.13a4 4 0 0 1 0 7.75`},child:[]}]})(e)}function _o(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2`},child:[]},{tag:`circle`,attr:{cx:`12`,cy:`7`,r:`4`},child:[]}]})(e)}function vo(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z`},child:[]},{tag:`line`,attr:{x1:`7`,y1:`7`,x2:`7.01`,y2:`7`},child:[]}]})(e)}function yo(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`circle`,attr:{cx:`12`,cy:`12`,r:`5`},child:[]},{tag:`line`,attr:{x1:`12`,y1:`1`,x2:`12`,y2:`3`},child:[]},{tag:`line`,attr:{x1:`12`,y1:`21`,x2:`12`,y2:`23`},child:[]},{tag:`line`,attr:{x1:`4.22`,y1:`4.22`,x2:`5.64`,y2:`5.64`},child:[]},{tag:`line`,attr:{x1:`18.36`,y1:`18.36`,x2:`19.78`,y2:`19.78`},child:[]},{tag:`line`,attr:{x1:`1`,y1:`12`,x2:`3`,y2:`12`},child:[]},{tag:`line`,attr:{x1:`21`,y1:`12`,x2:`23`,y2:`12`},child:[]},{tag:`line`,attr:{x1:`4.22`,y1:`19.78`,x2:`5.64`,y2:`18.36`},child:[]},{tag:`line`,attr:{x1:`18.36`,y1:`5.64`,x2:`19.78`,y2:`4.22`},child:[]}]})(e)}function bo(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`polygon`,attr:{points:`12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2`},child:[]}]})(e)}function xo(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`circle`,attr:{cx:`11`,cy:`11`,r:`8`},child:[]},{tag:`line`,attr:{x1:`21`,y1:`21`,x2:`16.65`,y2:`16.65`},child:[]}]})(e)}function H(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z`},child:[]}]})(e)}function So(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`},child:[]},{tag:`polyline`,attr:{points:`16 17 21 12 16 7`},child:[]},{tag:`line`,attr:{x1:`21`,y1:`12`,x2:`9`,y2:`12`},child:[]}]})(e)}function Co(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`},child:[]},{tag:`polyline`,attr:{points:`9 22 9 12 15 12 15 22`},child:[]}]})(e)}function wo(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`rect`,attr:{x:`3`,y:`3`,width:`7`,height:`7`},child:[]},{tag:`rect`,attr:{x:`14`,y:`3`,width:`7`,height:`7`},child:[]},{tag:`rect`,attr:{x:`14`,y:`14`,width:`7`,height:`7`},child:[]},{tag:`rect`,attr:{x:`3`,y:`14`,width:`7`,height:`7`},child:[]}]})(e)}function To(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z`},child:[]},{tag:`polyline`,attr:{points:`14 2 14 8 20 8`},child:[]},{tag:`line`,attr:{x1:`16`,y1:`13`,x2:`8`,y2:`13`},child:[]},{tag:`line`,attr:{x1:`16`,y1:`17`,x2:`8`,y2:`17`},child:[]},{tag:`polyline`,attr:{points:`10 9 9 9 8 9`},child:[]}]})(e)}function Eo(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`line`,attr:{x1:`12`,y1:`1`,x2:`12`,y2:`23`},child:[]},{tag:`path`,attr:{d:`M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6`},child:[]}]})(e)}function Do(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`circle`,attr:{cx:`12`,cy:`12`,r:`10`},child:[]},{tag:`polyline`,attr:{points:`12 6 12 12 16 14`},child:[]}]})(e)}function Oo(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`polyline`,attr:{points:`6 9 12 15 18 9`},child:[]}]})(e)}function ko(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M22 11.08V12a10 10 0 1 1-5.93-9.14`},child:[]},{tag:`polyline`,attr:{points:`22 4 12 14.01 9 11.01`},child:[]}]})(e)}function Ao(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z`},child:[]}]})(e)}function U(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M4 19.5A2.5 2.5 0 0 1 6.5 17H20`},child:[]},{tag:`path`,attr:{d:`M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z`},child:[]}]})(e)}function jo(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z`},child:[]},{tag:`path`,attr:{d:`M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z`},child:[]}]})(e)}function Mo(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`line`,attr:{x1:`5`,y1:`12`,x2:`19`,y2:`12`},child:[]},{tag:`polyline`,attr:{points:`12 5 19 12 12 19`},child:[]}]})(e)}function No(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`path`,attr:{d:`M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z`},child:[]},{tag:`line`,attr:{x1:`12`,y1:`9`,x2:`12`,y2:`13`},child:[]},{tag:`line`,attr:{x1:`12`,y1:`17`,x2:`12.01`,y2:`17`},child:[]}]})(e)}function Po(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`circle`,attr:{cx:`12`,cy:`12`,r:`10`},child:[]},{tag:`line`,attr:{x1:`12`,y1:`8`,x2:`12`,y2:`12`},child:[]},{tag:`line`,attr:{x1:`12`,y1:`16`,x2:`12.01`,y2:`16`},child:[]}]})(e)}function Fo(e){return V({tag:`svg`,attr:{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`},child:[{tag:`polyline`,attr:{points:`22 12 18 12 15 21 9 3 6 12 2 12`},child:[]}]})(e)}var Io=()=>{let{isSpace:e,toggleTheme:t}=to();return(0,z.jsxs)(z.Fragment,{children:[!e&&(0,z.jsxs)(`div`,{className:`library-backdrop`,"aria-hidden":`true`,children:[(0,z.jsx)(`div`,{className:`library-air-book library-air-book-one`}),(0,z.jsx)(`div`,{className:`library-air-book library-air-book-two`}),(0,z.jsx)(`div`,{className:`library-air-book library-air-book-three`}),(0,z.jsx)(`div`,{className:`library-air-book library-air-book-four`})]}),e&&(0,z.jsxs)(`div`,{className:`space-backdrop`,"aria-hidden":`true`,children:[(0,z.jsx)(`div`,{className:`space-stars stars-layer-one`}),(0,z.jsx)(`div`,{className:`space-stars stars-layer-two`}),(0,z.jsx)(`div`,{className:`space-stars stars-layer-three`}),(0,z.jsx)(`div`,{className:`space-drift-planet drift-planet-one`}),(0,z.jsx)(`div`,{className:`space-drift-planet drift-planet-two`}),(0,z.jsx)(`div`,{className:`space-drift-planet drift-planet-three`}),(0,z.jsx)(`div`,{className:`space-asteroid asteroid-one`}),(0,z.jsx)(`div`,{className:`space-asteroid asteroid-two`}),(0,z.jsx)(`div`,{className:`space-asteroid asteroid-three`}),(0,z.jsx)(`div`,{className:`space-asteroid asteroid-four`})]}),(0,z.jsxs)(`button`,{type:`button`,onClick:t,className:`theme-toggle`,title:e?`Switch to library theme`:`Switch to space theme`,children:[(0,z.jsx)(`span`,{className:`theme-toggle-icon`,children:e?(0,z.jsx)(yo,{size:18}):(0,z.jsx)(H,{size:18})}),(0,z.jsx)(`span`,{children:e?`Library`:`Space`})]})]})},Lo=({message:e=`Loading...`})=>(0,z.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,minHeight:`100vh`,backgroundColor:`#FAFAF8`,gap:`16px`},children:[(0,z.jsx)(`div`,{style:{width:`44px`,height:`44px`,border:`3px solid #E8E6E1`,borderTop:`3px solid #1a1a1a`,borderRadius:`50%`,animation:`spin 0.8s linear infinite`}}),(0,z.jsx)(`p`,{style:{fontFamily:`"Playfair Display", Georgia, serif`,fontSize:`14px`,color:`#888`,letterSpacing:`0.5px`},children:e}),(0,z.jsx)(`style`,{children:`
        @keyframes spin {
          0%   { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `})]}),Ro=({children:e})=>{let{isLoggedIn:t,loading:n}=Qa();return n?(0,z.jsx)(Lo,{}):t?e:(0,z.jsx)(Bt,{to:`/login`,replace:!0})},zo=({children:e})=>{let{isLoggedIn:t,isAdmin:n,loading:r}=Qa();return r?(0,z.jsx)(Lo,{}):t?n?e:(0,z.jsx)(Bt,{to:`/member/dashboard`,replace:!0}):(0,z.jsx)(Bt,{to:`/login`,replace:!0})},Bo=l(h(),1),Vo=({rating:e=0,interactive:t=!1,onChange:n=null,size:r=18,showValue:i=!1,count:a=null})=>{let[o,s]=(0,S.useState)(0),c=t&&o?o:e,l=e=>{let t=c;return t>=e?`full`:t>=e-.5?`half`:`empty`};return(0,z.jsxs)(`div`,{style:{display:`inline-flex`,alignItems:`center`,gap:`4px`},children:[(0,z.jsx)(`div`,{style:{display:`flex`,gap:`2px`},children:[1,2,3,4,5].map(e=>(0,z.jsx)(`span`,{onClick:t&&n?()=>n(e):void 0,onMouseEnter:t?()=>s(e):void 0,onMouseLeave:t?()=>s(0):void 0,style:{fontSize:`${r}px`,cursor:t?`pointer`:`default`,transition:`transform 0.1s ease`,display:`inline-block`,transform:t&&o===e?`scale(1.2)`:`scale(1)`,userSelect:`none`},children:l(e)===`full`?`★`:l(e)===`half`?`⯨`:`☆`},e))}),i&&(0,z.jsx)(`span`,{style:{fontSize:`${r*.75}px`,fontWeight:`600`,color:`var(--color-text-secondary)`,marginLeft:`2px`},children:Number(e).toFixed(1)}),a!==null&&(0,z.jsxs)(`span`,{style:{fontSize:`${r*.7}px`,color:`var(--color-text-muted)`},children:[`(`,a,`)`]})]})},Ho=({book:e,onClick:t})=>{let[n,r]=(0,S.useState)(!1);return(0,z.jsxs)(`div`,{onClick:t,onMouseEnter:()=>r(!0),onMouseLeave:()=>r(!1),style:{background:`var(--color-bg-card)`,border:`1px solid ${n?`var(--color-border-hover)`:`var(--color-border)`}`,borderRadius:`var(--radius-lg)`,overflow:`hidden`,cursor:`pointer`,transition:`var(--transition-normal)`,transform:n?`translateY(-4px)`:`translateY(0)`,boxShadow:n?`var(--shadow-hover)`:`var(--shadow-sm)`},children:[(0,z.jsxs)(`div`,{style:{height:`160px`,background:`linear-gradient(135deg, var(--color-bg-subtle) 0%, var(--color-border) 100%)`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`52px`,borderBottom:`1px solid var(--color-border)`,position:`relative`,overflow:`hidden`},children:[`📖`,e.IsBorrowable===!1&&(0,z.jsx)(`span`,{style:{position:`absolute`,top:`10px`,right:`10px`,padding:`3px 8px`,background:`var(--color-warning-bg)`,color:`var(--color-warning)`,borderRadius:`var(--radius-pill)`,fontSize:`11px`,fontWeight:`600`},children:`Reference Only`})]}),(0,z.jsxs)(`div`,{style:{padding:`16px`},children:[(0,z.jsx)(`span`,{style:{display:`inline-block`,padding:`2px 8px`,background:`var(--color-bg-subtle)`,color:`var(--color-text-muted)`,borderRadius:`var(--radius-pill)`,fontSize:`11px`,fontWeight:`500`,marginBottom:`8px`,letterSpacing:`0.3px`},children:e.CategoryName||`Uncategorized`}),(0,z.jsx)(`h4`,{style:{fontSize:`15px`,fontWeight:`600`,marginBottom:`4px`,lineHeight:`1.3`,color:`var(--color-text-primary)`,display:`-webkit-box`,WebkitLineClamp:2,WebkitBoxOrient:`vertical`,overflow:`hidden`},children:e.Title}),(0,z.jsx)(`p`,{style:{fontSize:`13px`,color:`var(--color-text-muted)`,marginBottom:`12px`},children:e.Author}),(0,z.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`},children:[e.AverageRating?(0,z.jsx)(Vo,{rating:parseFloat(e.AverageRating),size:13,showValue:!0}):(0,z.jsx)(`span`,{style:{fontSize:`12px`,color:`var(--color-text-muted)`},children:`No reviews`}),(0,z.jsxs)(`span`,{style:{display:`flex`,alignItems:`center`,gap:`4px`,fontSize:`12px`,color:e.AvailableCopies>0?`var(--color-success)`:`var(--color-warning)`},children:[(0,z.jsx)(`span`,{style:{width:`7px`,height:`7px`,borderRadius:`50%`,background:e.AvailableCopies>0?`var(--color-success)`:`var(--color-warning)`,display:`inline-block`}}),e.AvailableCopies>0?`${e.AvailableCopies} left`:`Unavailable`]})]})]})]})},Uo=()=>{let{user:e,isLoggedIn:t,isAdmin:n,logout:r}=Qa(),i=ft(),[a,o]=(0,S.useState)(!1),s=`${e?.firstName?.[0]||``}${e?.lastName?.[0]||``}`||`U`,c=n?`/admin/dashboard`:`/member/dashboard`;return(0,z.jsx)(`nav`,{className:`home-navbar`,children:(0,z.jsxs)(`div`,{className:`home-navbar-inner`,children:[(0,z.jsxs)(j,{to:`/`,className:`home-brand`,children:[(0,z.jsx)(`div`,{className:`home-brand-icon`,children:(0,z.jsx)(jo,{size:20})}),(0,z.jsx)(`span`,{children:`The Iconic Library`})]}),(0,z.jsx)(`div`,{className:`home-navbar-actions`,children:t?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(j,{to:c,children:(0,z.jsxs)(`button`,{className:`btn-ghost home-nav-btn`,children:[(0,z.jsx)(wo,{size:15}),`Dashboard`]})}),!n&&(0,z.jsx)(j,{to:`/member/borrowed`,children:(0,z.jsxs)(`button`,{className:`btn-ghost home-nav-btn`,children:[(0,z.jsx)(jo,{size:15}),`My Library`]})}),(0,z.jsxs)(`div`,{className:`home-user-menu`,children:[(0,z.jsxs)(`button`,{type:`button`,onClick:()=>o(!a),className:`home-user-button ${a?`open`:``}`,children:[(0,z.jsx)(`span`,{children:s}),e?.firstName||`Account`,(0,z.jsx)(Oo,{size:14})]}),a&&(0,z.jsxs)(`div`,{className:`home-user-dropdown animate-slideDown`,children:[(0,z.jsxs)(`div`,{className:`home-user-head`,children:[(0,z.jsxs)(`strong`,{children:[e?.firstName,` `,e?.lastName]}),(0,z.jsx)(`small`,{children:e?.role})]}),(0,z.jsxs)(j,{to:c,onClick:()=>o(!1),className:`home-user-link`,children:[(0,z.jsx)(wo,{size:15}),`Dashboard`]}),!n&&(0,z.jsxs)(j,{to:`/member/profile`,onClick:()=>o(!1),className:`home-user-link`,children:[(0,z.jsx)(_o,{size:15}),`Profile`]}),(0,z.jsxs)(`button`,{type:`button`,onClick:async()=>{await r(),o(!1),i(`/`,{replace:!0})},className:`home-user-link danger`,children:[(0,z.jsx)(So,{size:15}),`Sign Out`]})]})]})]}):(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(j,{to:`/login`,children:(0,z.jsx)(`button`,{className:`btn-ghost home-nav-btn`,children:`Sign In`})}),(0,z.jsx)(j,{to:`/register`,children:(0,z.jsx)(`button`,{className:`btn-primary home-join-btn`,children:`Join Free`})})]})})]})})},Wo=({label:e,active:t,onClick:n})=>{let[r,i]=(0,S.useState)(!1);return(0,z.jsxs)(`button`,{type:`button`,onClick:n,onMouseEnter:()=>i(!0),onMouseLeave:()=>i(!1),className:`category-option ${t?`active`:``} ${r?`hovered`:``}`,children:[(0,z.jsx)(`span`,{children:e}),t&&(0,z.jsx)(`span`,{className:`selected-label`,children:`Selected`})]})},Go=({book:e,rank:t,onClick:n})=>(0,z.jsxs)(`button`,{type:`button`,className:`top-rated-card`,onClick:n,children:[(0,z.jsxs)(`div`,{className:`top-rated-rank`,children:[`#`,t]}),(0,z.jsx)(`div`,{className:`top-rated-cover`,children:(0,z.jsx)(jo,{size:24})}),(0,z.jsxs)(`div`,{className:`top-rated-info`,children:[(0,z.jsxs)(`span`,{className:`top-rated-label`,children:[(0,z.jsx)(bo,{size:12}),`Top rated`]}),(0,z.jsx)(`h3`,{children:e.Title}),(0,z.jsx)(Vo,{rating:parseFloat(e.AverageRating||0),size:14,showValue:!0,count:e.TotalReviews})]})]}),Ko=(e,t)=>{let n=new Map(t.map(e=>[Number(e.BookID),e]));return e.map(e=>{let t=n.get(Number(e.BookID));return t?{...e,AverageRating:t.AverageRating,TotalReviews:t.TotalReviews,HighestRating:t.HighestRating,LowestRating:t.LowestRating}:e})},qo=()=>{let[e,t]=(0,S.useState)([]),[n,r]=(0,S.useState)([]),[i,a]=(0,S.useState)([]),[o,s]=(0,S.useState)(!0),[c,l]=(0,S.useState)(!1),[u,d]=(0,S.useState)({}),f=(0,S.useRef)(null),p=(0,S.useRef)(null),[m,h]=Un(),g=ft(),[_,v]=(0,S.useState)({title:m.get(`title`)||``,author:m.get(`author`)||``,category:m.get(`category`)||``});(0,S.useEffect)(()=>{let e=e=>{let t=f.current&&f.current.contains(e.target),n=p.current&&p.current.contains(e.target);!t&&!n&&l(!1)};return document.addEventListener(`mousedown`,e),()=>document.removeEventListener(`mousedown`,e)},[]),(0,S.useEffect)(()=>{if(!c||!f.current)return;let e=()=>{let e=f.current.getBoundingClientRect();d({top:`${e.bottom+window.scrollY+10}px`,left:`${e.left+window.scrollX}px`,width:`${Math.max(e.width,240)}px`})};return e(),window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}},[c]),(0,S.useEffect)(()=>{v({title:m.get(`title`)||``,author:m.get(`author`)||``,category:m.get(`category`)||``})},[m]),(0,S.useEffect)(()=>{(async()=>{s(!0);try{let[e,n]=await Promise.all([R.get(`/books`,{params:_}),R.get(`/books/top-rated`,{params:{n:1e3}})]);t(Ko(e.data,n.data))}catch{t([])}s(!1)})()},[_]),(0,S.useEffect)(()=>{(async()=>{try{let[e,t]=await Promise.all([R.get(`/books/categories/all`),R.get(`/books/top-rated`,{params:{n:3}})]);a(e.data),r(t.data)}catch{a([]),r([])}})()},[]);let y=e=>{let t={};e.title.trim()&&(t.title=e.title.trim()),e.author.trim()&&(t.author=e.author.trim()),e.category.trim()&&(t.category=e.category.trim()),h(t)},b=e=>{e.preventDefault(),y(_)},x=()=>{v({title:``,author:``,category:``}),h({}),l(!1)},C=e=>{v({..._,category:e}),l(!1)},w=_.title||_.author||_.category;return(0,z.jsxs)(`div`,{className:`home-page`,children:[(0,z.jsx)(`style`,{children:Jo}),(0,z.jsx)(Uo,{}),(0,z.jsxs)(`section`,{className:`home-hero`,children:[(0,z.jsxs)(`div`,{className:`home-library-scene`,"aria-hidden":`true`,children:[(0,z.jsx)(`div`,{className:`library-cloud cloud-one`}),(0,z.jsx)(`div`,{className:`library-cloud cloud-two`}),(0,z.jsx)(`div`,{className:`library-cloud cloud-three`}),(0,z.jsx)(`div`,{className:`hero-floating-book hero-book-one`}),(0,z.jsx)(`div`,{className:`hero-floating-book hero-book-two`}),(0,z.jsx)(`div`,{className:`hero-floating-book hero-book-three`}),(0,z.jsx)(`div`,{className:`hero-floating-book hero-book-four`}),(0,z.jsxs)(`div`,{className:`reading-tree`,children:[(0,z.jsx)(`div`,{className:`tree-canopy canopy-one`}),(0,z.jsx)(`div`,{className:`tree-canopy canopy-two`}),(0,z.jsx)(`div`,{className:`tree-canopy canopy-three`}),(0,z.jsx)(`div`,{className:`tree-trunk`}),(0,z.jsx)(`div`,{className:`tree-branch branch-one`}),(0,z.jsx)(`div`,{className:`tree-branch branch-two`})]}),(0,z.jsxs)(`div`,{className:`reading-child`,children:[(0,z.jsx)(`div`,{className:`child-head`}),(0,z.jsx)(`div`,{className:`child-hair`}),(0,z.jsx)(`div`,{className:`child-body`}),(0,z.jsx)(`div`,{className:`child-book`})]})]}),(0,z.jsxs)(`div`,{className:`home-space-system`,"aria-hidden":`true`,children:[(0,z.jsx)(`div`,{className:`home-space-sun`}),(0,z.jsx)(`div`,{className:`home-space-orbit home-orbit-mercury`,children:(0,z.jsx)(`span`,{className:`home-space-planet home-mercury`})}),(0,z.jsx)(`div`,{className:`home-space-orbit home-orbit-venus`,children:(0,z.jsx)(`span`,{className:`home-space-planet home-venus`})}),(0,z.jsx)(`div`,{className:`home-space-orbit home-orbit-earth`,children:(0,z.jsx)(`span`,{className:`home-space-planet home-earth`})}),(0,z.jsx)(`div`,{className:`home-space-orbit home-orbit-mars`,children:(0,z.jsx)(`span`,{className:`home-space-planet home-mars`})}),(0,z.jsx)(`div`,{className:`home-space-orbit home-orbit-jupiter`,children:(0,z.jsx)(`span`,{className:`home-space-planet home-jupiter`})}),(0,z.jsx)(`div`,{className:`home-space-orbit home-orbit-saturn`,children:(0,z.jsx)(`span`,{className:`home-space-planet home-saturn`,children:(0,z.jsx)(`i`,{})})})]}),(0,z.jsxs)(`div`,{className:`solar-system`,"aria-hidden":`true`,children:[(0,z.jsxs)(`div`,{className:`orbit orbit-one`,children:[(0,z.jsx)(`span`,{className:`planet planet-one`}),(0,z.jsx)(`span`,{className:`planet planet-five`})]}),(0,z.jsx)(`div`,{className:`orbit orbit-two`,children:(0,z.jsx)(`span`,{className:`planet planet-two`})}),(0,z.jsx)(`div`,{className:`orbit orbit-three`,children:(0,z.jsx)(`span`,{className:`planet planet-three`})}),(0,z.jsxs)(`div`,{className:`orbit orbit-four`,children:[(0,z.jsx)(`span`,{className:`planet planet-four`}),(0,z.jsx)(`span`,{className:`planet planet-six`})]})]}),(0,z.jsx)(`div`,{className:`hero-shelf-lines`}),(0,z.jsxs)(`div`,{className:`container hero-content`,children:[(0,z.jsx)(`p`,{className:`hero-kicker`,children:`Curated shelves, quiet corners, endless stories`}),(0,z.jsx)(`h1`,{className:`hero-title`,children:`Discover Your Next Great Read`}),(0,z.jsx)(`p`,{className:`hero-subtitle`,children:`Explore timeless books, thoughtful categories, and the stories waiting for your next visit.`}),(0,z.jsxs)(`form`,{onSubmit:b,className:`home-search`,children:[(0,z.jsx)(`input`,{placeholder:`Search title`,value:_.title,onChange:e=>v({..._,title:e.target.value}),className:`home-search-input`}),(0,z.jsx)(`input`,{placeholder:`Search author`,value:_.author,onChange:e=>v({..._,author:e.target.value}),className:`home-search-input`}),(0,z.jsxs)(`div`,{ref:f,className:`category-wrap`,children:[(0,z.jsxs)(`button`,{type:`button`,onClick:()=>l(!c),className:`category-trigger ${c?`open`:``} ${_.category?`selected`:``}`,children:[(0,z.jsx)(`span`,{children:_.category||`Category`}),(0,z.jsx)(Oo,{size:17})]}),c&&(0,Bo.createPortal)((0,z.jsxs)(`div`,{ref:p,className:`category-menu animate-slideDown`,style:u,children:[(0,z.jsx)(Wo,{label:`All Categories`,active:!_.category,onClick:()=>C(``)}),i.map(e=>(0,z.jsx)(Wo,{label:e.CategoryName,active:_.category===e.CategoryName,onClick:()=>C(e.CategoryName)},e.CategoryID))]}),document.body)]}),(0,z.jsxs)(`button`,{type:`submit`,className:`btn-primary search-btn`,children:[(0,z.jsx)(xo,{size:16}),`Search`]})]}),w&&(0,z.jsxs)(`button`,{type:`button`,onClick:x,className:`clear-btn`,children:[(0,z.jsx)(ho,{size:15}),`Clear filters`]})]})]}),(0,z.jsxs)(`main`,{className:`container home-main`,children:[n.length>0&&(0,z.jsxs)(`section`,{className:`top-rated-section`,children:[(0,z.jsx)(`div`,{className:`collection-header`,children:(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`p`,{className:`section-kicker`,children:`Reader Favorites`}),(0,z.jsx)(`h2`,{children:`Top Rated Books`}),(0,z.jsx)(`p`,{children:`The highest-loved books in the collection.`})]})}),(0,z.jsx)(`div`,{className:`top-rated-grid`,children:n.map((e,t)=>(0,z.jsx)(Go,{book:e,rank:t+1,onClick:()=>g(`/books/${e.BookID}`)},e.BookID))})]}),(0,z.jsx)(`div`,{className:`collection-header`,children:(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`p`,{className:`section-kicker`,children:`Library Collection`}),(0,z.jsx)(`h2`,{children:`Browse Collection`}),(0,z.jsx)(`p`,{children:o?`Loading books...`:`${e.length} book${e.length===1?``:`s`} found`})]})}),o?(0,z.jsx)(`div`,{className:`card empty-state`,children:(0,z.jsx)(`p`,{children:`Loading books...`})}):e.length===0?(0,z.jsxs)(`div`,{className:`card empty-state`,children:[(0,z.jsx)(`h3`,{children:`No books found`}),(0,z.jsx)(`p`,{children:`Try a different title, author, or category.`})]}):(0,z.jsx)(`div`,{className:`books-grid`,children:e.map(e=>(0,z.jsx)(Ho,{book:e,onClick:()=>g(`/books/${e.BookID}`)},e.BookID))})]}),(0,z.jsx)(`footer`,{className:`home-footer`,children:(0,z.jsxs)(`div`,{className:`container footer-inner`,children:[(0,z.jsxs)(`div`,{children:[(0,z.jsxs)(`div`,{className:`footer-brand`,children:[(0,z.jsx)(`div`,{className:`footer-icon`,children:(0,z.jsx)(jo,{size:18})}),(0,z.jsx)(`span`,{children:`The Iconic Library`})]}),(0,z.jsx)(`p`,{children:`A refined digital library experience designed for discovery, borrowing, reservations, reviews, and thoughtful reading journeys.`})]}),(0,z.jsxs)(`div`,{className:`footer-credit`,children:[(0,z.jsx)(`p`,{children:`Designed and developed by`}),(0,z.jsx)(`strong`,{children:`The Iconic Library Team`}),(0,z.jsx)(`span`,{children:`Crafted with care by Shaheer, Laiba and Mina.`})]})]})})]})},Jo=`
.home-page {
  min-height: 100vh;
  background: var(--color-bg);
  overflow-x: hidden;
}

.home-navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 74px;
  background: rgba(250, 250, 248, 0.88);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(232, 230, 224, 0.86);
  z-index: 1000;
}

.home-navbar-inner {
  height: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 28px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.home-brand {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 12px;
}

.home-brand-icon,
.footer-icon {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: linear-gradient(135deg, #1A1A1A 0%, #4A4238 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  box-shadow: 0 12px 28px rgba(0,0,0,0.18);
}

.home-brand span {
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 700;
  color: var(--color-text-primary);
  white-space: nowrap;
  text-shadow: 0 8px 28px rgba(26,26,26,0.14);
}

.home-navbar-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.home-nav-btn {
  font-size: 14px;
}

.home-nav-btn svg {
  flex-shrink: 0;
}

.home-join-btn {
  padding: 9px 20px;
  font-size: 14px;
  box-shadow: 0 8px 22px rgba(0,0,0,0.13);
}

.home-user-menu {
  position: relative;
}

.home-user-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 42px;
  padding: 6px 13px 6px 6px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: rgba(255,255,255,0.72);
  color: var(--color-text-primary);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition-fast);
}

.home-user-button:hover,
.home-user-button.open {
  background: #fff;
  box-shadow: 0 12px 28px rgba(0,0,0,0.08);
}

.home-user-button span {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #1A1A1A;
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
}

.home-user-dropdown {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 220px;
  overflow: hidden;
  background: rgba(255,255,255,0.98);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: 0 24px 70px rgba(0,0,0,0.16);
  z-index: 5000;
  padding: 7px;
}

.home-user-head {
  padding: 11px 11px 13px;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 6px;
}

.home-user-head strong {
  display: block;
  font-size: 14px;
  color: var(--color-text-primary);
}

.home-user-head small {
  display: block;
  margin-top: 2px;
  font-size: 12px;
  color: var(--color-text-muted);
}

.home-user-link {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 10px 11px;
  border: none;
  border-radius: 12px;
  background: transparent;
  color: var(--color-text-secondary);
  font-family: var(--font-body);
  font-size: 14px;
  cursor: pointer;
  text-align: left;
  transition: var(--transition-fast);
}

.home-user-link:hover {
  background: var(--color-bg-subtle);
  color: var(--color-text-primary);
}

.home-user-link.danger {
  color: var(--color-danger);
}

.home-user-link.danger:hover {
  background: var(--color-danger-bg);
}

.home-hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: 152px;
  padding-bottom: 82px;
  text-align: center;
  background:
    radial-gradient(circle at 20% 10%, rgba(255,255,255,0.85), transparent 28%),
    radial-gradient(circle at 78% 22%, rgba(186,169,139,0.28), transparent 30%),
    linear-gradient(160deg, rgba(250,250,248,1) 0%, rgba(239,234,224,1) 100%);
  border-bottom: 1px solid var(--color-border);
  overflow: hidden;
  z-index: 5;
}


.home-hero::before {
  content: "";
  position: absolute;
  inset: -8% 0 0;
  background:
    radial-gradient(ellipse at 12% 22%, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.09) 26%, rgba(255,255,255,0.025) 52%, transparent 78%),
    radial-gradient(ellipse at 42% 32%, rgba(255,255,255,0.17) 0%, rgba(255,255,255,0.075) 28%, rgba(244,205,121,0.025) 54%, transparent 80%),
    radial-gradient(ellipse at 82% 24%, rgba(244,205,121,0.08) 0%, rgba(255,255,255,0.07) 30%, rgba(255,255,255,0.02) 56%, transparent 82%),
    radial-gradient(ellipse at 24% 76%, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.045) 34%, transparent 76%),
    radial-gradient(ellipse at 76% 76%, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 34%, transparent 76%),
    linear-gradient(115deg, transparent 12%, rgba(255,255,255,0.22) 38%, transparent 66%),
    linear-gradient(240deg, transparent 18%, rgba(130,105,72,0.045) 48%, transparent 78%);
  background-size:
    150% 132%,
    138% 126%,
    146% 130%,
    140% 124%,
    142% 126%,
    100% 100%,
    100% 100%;
  background-position:
    -18% 2%,
    36% 8%,
    116% 4%,
    8% 82%,
    96% 78%,
    center,
    center;
  filter: blur(12px) saturate(1.02);
  transform: translateZ(0);
  animation: interstellarMistFlow 14s ease-in-out infinite alternate;
  -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.96) 72%, transparent 100%);
  mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.96) 72%, transparent 100%);
  pointer-events: none;
  z-index: 1;
}

.home-hero::after {
  content: "";
  position: absolute;
  display: none;
  width: max(120vw, 120vh);
  aspect-ratio: 1;
  left: 50%;
  top: 50%;
  background:
    radial-gradient(circle at 50% 50%, rgba(255,255,255,0.58) 0%, rgba(255,255,255,0.3) 16%, rgba(255,255,255,0.1) 34%, transparent 62%),
    radial-gradient(circle at 50% 50%, rgba(244,205,121,0.24) 0%, rgba(255,255,255,0.12) 24%, transparent 58%),
    radial-gradient(circle at 50% 50%, rgba(157,196,255,0.2) 0%, rgba(255,255,255,0.1) 28%, transparent 64%);
  filter: blur(16px);
  opacity: 0.52;
  transform: translate(-50%, -50%) scale(0.12);
  transform-origin: center;
  animation: solarMistPulse 16s ease-in-out infinite;
  -webkit-mask-image: radial-gradient(circle at 50% 50%, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.8) 45%, transparent 78%);
  mask-image: radial-gradient(circle at 50% 50%, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.8) 45%, transparent 78%);
  pointer-events: none;
  z-index: 1;
}

body.space-theme .home-hero::after {
  display: block;
}

body.space-theme .home-library-scene {
  display: none;
}

.solar-system {
  position: absolute;
  inset: 0;
  display: none;
  pointer-events: none;
  overflow: hidden;
  z-index: 2;
}

.home-library-scene {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 2;
}


.library-cloud {
  position: absolute;
  width: 170px;
  height: 54px;
  border-radius: 999px;
  background: rgba(214, 235, 250, 0.64);
  box-shadow:
    44px -14px 0 rgba(224, 242, 252, 0.78),
    86px 2px 0 rgba(207, 230, 247, 0.54),
    0 14px 34px rgba(120, 160, 190, 0.08);
  filter: blur(0.2px);
  animation: cloudSail 30s linear infinite;
}

.cloud-one {
  top: 18%;
  left: 74%;
  --cloud-scale: 0.94;
}

.cloud-two {
  top: 28%;
  left: 92%;
  --cloud-scale: 0.68;
  animation-duration: 38s;
  animation-delay: -14s;
}

.cloud-three {
  top: 12%;
  left: 108%;
  --cloud-scale: 0.78;
  animation-duration: 44s;
  animation-delay: -24s;
}

.hero-floating-book {
  position: absolute;
  width: 42px;
  height: 30px;
  border-radius: 5px 9px 9px 5px;
  background:
    linear-gradient(90deg, rgba(255,255,255,0.48) 0 2px, transparent 2px 50%, rgba(255,255,255,0.4) 50% 52%, transparent 52%),
    linear-gradient(135deg, #C96D5E, #F3C978);
  box-shadow: 0 14px 30px rgba(92, 72, 48, 0.12);
  opacity: 0.78;
  animation: bookGlide 22s ease-in-out infinite;
}

.hero-book-one { left: -7%; top: 26%; animation-delay: -3s; }
.hero-book-two { left: -10%; top: 40%; width: 34px; height: 25px; background-color: #8DBB8B; animation-duration: 28s; animation-delay: -12s; }
.hero-book-three { left: -8%; top: 62%; width: 38px; height: 27px; background: linear-gradient(135deg, #7FA6D8, #E9D08C); animation-duration: 31s; animation-delay: -20s; }
.hero-book-four { left: -12%; top: 18%; width: 30px; height: 22px; background: linear-gradient(135deg, #B98BC7, #F0B77B); animation-duration: 34s; animation-delay: -25s; }

.reading-tree {
  position: absolute;
  right: -130px;
  bottom: -8px;
  width: 380px;
  height: 520px;
}

.tree-trunk {
  position: absolute;
  right: 122px;
  bottom: 0;
  width: 74px;
  height: 330px;
  border-radius: 48px 58px 18px 18px;
  background:
    linear-gradient(90deg, rgba(255,255,255,0.18), transparent 26%),
    linear-gradient(155deg, #A8774F, #5F3D2D);
  box-shadow: inset -16px 0 24px rgba(61, 38, 24, 0.16);
}

.tree-branch {
  position: absolute;
  height: 30px;
  border-radius: 999px;
  background: linear-gradient(135deg, #7A5136, #4E3225);
  transform-origin: right center;
}

.branch-one {
  width: 166px;
  right: 152px;
  bottom: 284px;
  transform: rotate(-24deg);
}

.branch-two {
  width: 132px;
  right: 102px;
  bottom: 238px;
  transform: rotate(24deg);
}

.tree-canopy {
  position: absolute;
  border-radius: 50%;
  background:
    radial-gradient(circle at 32% 26%, rgba(235,255,218,0.74), transparent 28%),
    linear-gradient(135deg, #B7D989, #6FA869);
  box-shadow:
    0 24px 70px rgba(93, 132, 77, 0.16),
    inset -20px -20px 36px rgba(54, 107, 72, 0.12);
}

.canopy-one {
  width: 260px;
  height: 230px;
  right: 68px;
  top: 20px;
}

.canopy-two {
  width: 220px;
  height: 210px;
  right: 188px;
  top: 104px;
  background:
    radial-gradient(circle at 30% 26%, rgba(242,255,225,0.68), transparent 26%),
    linear-gradient(135deg, #C6E6A0, #7AB072);
}

.canopy-three {
  width: 210px;
  height: 190px;
  right: -14px;
  top: 112px;
  background:
    radial-gradient(circle at 38% 24%, rgba(241,255,224,0.68), transparent 28%),
    linear-gradient(135deg, #AED67C, #5F9E65);
}

.reading-child {
  position: absolute;
  right: 146px;
  bottom: 38px;
  width: 90px;
  height: 122px;
}

.child-head {
  position: absolute;
  left: 28px;
  top: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #D9A879;
  box-shadow: inset -6px -4px 0 rgba(138, 83, 55, 0.12);
}

.child-hair {
  position: absolute;
  left: 24px;
  top: -2px;
  width: 42px;
  height: 22px;
  border-radius: 22px 22px 12px 12px;
  background: #4B3429;
}

.child-body {
  position: absolute;
  left: 20px;
  top: 34px;
  width: 52px;
  height: 58px;
  border-radius: 22px 22px 18px 18px;
  background: linear-gradient(135deg, #8FB7D8, #587AA8);
}

.child-book {
  position: absolute;
  left: 10px;
  top: 62px;
  width: 72px;
  height: 42px;
  border-radius: 7px 7px 12px 12px;
  background:
    linear-gradient(90deg, #FFF9EB 0 48%, #E9D9B9 48% 52%, #FFF6E3 52%),
    linear-gradient(#fff, #f4ead5);
  box-shadow: 0 12px 22px rgba(72, 55, 36, 0.12);
  transform: rotate(-4deg);
}

.home-space-system {
  display: none;
}


.orbit {
  position: absolute;
  border: 1.5px solid rgba(26,26,26,0.09);
  border-radius: 50%;
  box-shadow: inset 0 0 40px rgba(255,255,255,0.28);
  animation: orbitSpin linear infinite;
}

.orbit-one {
  width: 380px;
  height: 380px;
  left: 5%;
  top: 74px;
  animation-duration: 22s;
}

.orbit-two {
  width: 500px;
  height: 500px;
  right: 5%;
  top: 34px;
  animation-duration: 34s;
  animation-direction: reverse;
}

.orbit-three {
  width: 290px;
  height: 290px;
  left: 47%;
  bottom: -122px;
  animation-duration: 28s;
}

.orbit-four {
  width: 230px;
  height: 230px;
  left: 18%;
  bottom: -86px;
  animation-duration: 18s;
  animation-direction: reverse;
}

.planet {
  position: absolute;
  display: block;
  border-radius: 999px;
  box-shadow:
    0 18px 42px rgba(0,0,0,0.18),
    inset 0 1px 0 rgba(255,255,255,0.72);
}

.planet-one {
  width: 22px;
  height: 22px;
  top: 30px;
  left: 76px;
  background: linear-gradient(135deg, #1A1A1A, #8B7A62);
  opacity: 0.34;
}

.planet-two {
  width: 34px;
  height: 34px;
  right: 42px;
  top: 134px;
  background: linear-gradient(135deg, #B8A889, #F8F6F0);
  opacity: 0.58;
}

.planet-three {
  width: 18px;
  height: 18px;
  left: 34px;
  bottom: 60px;
  background: linear-gradient(135deg, #3A3530, #A79A83);
  opacity: 0.38;
}

.planet-four {
  width: 26px;
  height: 26px;
  right: 22px;
  bottom: 40px;
  background: linear-gradient(135deg, #D5CAB5, #6B5C49);
  opacity: 0.46;
}

.planet-five {
  width: 12px;
  height: 12px;
  right: 70px;
  bottom: 42px;
  background: linear-gradient(135deg, #E8E1D2, #1A1A1A);
  opacity: 0.42;
}

.planet-six {
  width: 15px;
  height: 15px;
  left: 48px;
  top: 40px;
  background: linear-gradient(135deg, #FFFFFF, #9A8B73);
  opacity: 0.55;
}

.hero-shelf-lines {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 18px;
  height: 90px;
  background:
    linear-gradient(to bottom, transparent, rgba(26,26,26,0.035)),
    repeating-linear-gradient(
      to bottom,
      transparent 0,
      transparent 28px,
      rgba(26,26,26,0.06) 29px,
      transparent 30px
    );
  opacity: 0.75;
  z-index: 1;
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 6;
}

.hero-kicker,
.section-kicker {
  margin-bottom: 14px;
  font-size: 12px;
  font-weight: 700;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 1.8px;
}

.hero-title {
  max-width: 760px;
  margin: 0 auto 16px;
  font-size: clamp(2.4rem, 5vw, 4.6rem);
  line-height: 1.03;
  color: var(--color-text-primary);
  text-shadow:
    0 2px 0 rgba(255,255,255,0.9),
    0 20px 55px rgba(26,26,26,0.18);
}

.hero-subtitle {
  max-width: 620px;
  margin: 0 auto 40px;
  color: var(--color-text-secondary);
  font-size: 16px;
}

.home-search {
  position: relative;
  z-index: 20;
  max-width: 880px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.2fr 1.2fr 1fr auto;
  gap: 8px;
  align-items: center;
  background: rgba(255,255,255,0.84);
  border: 1px solid rgba(232,230,224,0.95);
  border-radius: 24px;
  padding: 10px;
  box-shadow:
    0 28px 80px rgba(0,0,0,0.13),
    0 6px 18px rgba(0,0,0,0.06),
    inset 0 1px 0 rgba(255,255,255,0.9);
  backdrop-filter: blur(18px);
}

.home-search-input,
.category-trigger {
  height: 50px;
  width: 100%;
  border: 1.5px solid transparent;
  outline: none;
  background: var(--color-bg);
  color: var(--color-text-primary);
  border-radius: 16px;
  padding: 0 16px;
  font-family: var(--font-body);
  font-size: 14px;
  transition: var(--transition-fast);
}

.home-search-input:focus,
.category-trigger.open {
  background: #fff;
  border-color: var(--color-border-hover);
  box-shadow: 0 0 0 4px rgba(26,26,26,0.055);
}

.category-wrap {
  position: relative;
  z-index: 60;
}

.category-trigger {
  cursor: pointer;
  color: var(--color-text-muted);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.category-trigger.selected {
  color: var(--color-text-primary);
}

.category-trigger span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.category-trigger.open svg {
  transform: rotate(180deg);
}

.category-trigger svg {
  flex-shrink: 0;
  transition: var(--transition-fast);
}

.category-menu {
  position: absolute;
  min-width: 240px;
  max-height: 286px;
  overflow-y: auto;
  background: rgba(255,255,255,0.98);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: 0 24px 70px rgba(0,0,0,0.16);
  padding: 8px;
  z-index: 10001;
  text-align: left;
}

.category-option {
  width: 100%;
  border: none;
  border-radius: 12px;
  padding: 11px 12px;
  background: transparent;
  color: var(--color-text-secondary);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  text-align: left;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: var(--transition-fast);
}

.category-option.hovered {
  background: var(--color-bg-subtle);
}

.category-option.active {
  background: var(--color-accent);
  color: #fff;
  font-weight: 700;
}

.selected-label {
  font-size: 11px;
  opacity: 0.8;
}

.search-btn {
  height: 50px;
  border-radius: 16px;
  padding: 0 24px;
  justify-content: center;
  box-shadow: 0 10px 26px rgba(0,0,0,0.15);
}

.clear-btn {
  margin-top: 18px;
  border: none;
  background: rgba(255,255,255,0.42);
  color: var(--color-text-muted);
  font-family: var(--font-body);
  font-size: 14px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: var(--radius-pill);
}

.clear-btn:hover {
  color: var(--color-text-primary);
  background: rgba(255,255,255,0.72);
}

.home-main {
  position: relative;
  z-index: 1;
  padding-top: 46px;
  padding-bottom: 70px;
}

.top-rated-section {
  margin-bottom: 38px;
}

.collection-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 24px;
}

.collection-header h2 {
  font-size: 1.9rem;
  margin-bottom: 4px;
  text-shadow: 0 12px 32px rgba(26,26,26,0.1);
}

.collection-header p {
  font-size: 14px;
}

.top-rated-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.top-rated-card {
  position: relative;
  min-height: 132px;
  overflow: hidden;
  text-align: left;
  cursor: pointer;
  display: grid;
  grid-template-columns: 58px 1fr;
  gap: 14px;
  align-items: center;
  padding: 16px;
  background:
    radial-gradient(circle at 85% 10%, rgba(184,168,137,0.22), transparent 34%),
    rgba(255,255,255,0.82);
  border: 1px solid rgba(232,230,224,0.95);
  border-radius: 18px;
  box-shadow: 0 14px 34px rgba(0,0,0,0.075);
  transition: var(--transition-normal);
  font-family: var(--font-body);
}

.top-rated-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 18px 44px rgba(0,0,0,0.11);
}

.top-rated-rank {
  position: absolute;
  top: 10px;
  right: 13px;
  font-family: var(--font-display);
  font-size: 22px;
  color: rgba(26,26,26,0.1);
  font-weight: 700;
}

.top-rated-cover {
  width: 58px;
  height: 82px;
  border-radius: 13px;
  background: linear-gradient(145deg, #1A1A1A, #6B5C49);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 14px 26px rgba(0,0,0,0.14);
}

.top-rated-info {
  min-width: 0;
}

.top-rated-label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 7px;
  color: var(--color-warning);
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.9px;
}

.top-rated-info h3 {
  margin-bottom: 7px;
  font-size: 1rem;
  color: var(--color-text-primary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 22px;
}

.empty-state {
  text-align: center;
  padding: 60px;
}

.empty-state h3 {
  margin-bottom: 8px;
}

.home-footer {
  position: relative;
  background:
    linear-gradient(180deg, rgba(255,255,255,0.35), rgba(26,26,26,0.035)),
    var(--color-bg-subtle);
  border-top: 1px solid var(--color-border);
  padding: 42px 0;
  overflow: hidden;
}

.home-footer::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: linear-gradient(90deg, rgba(26,26,26,0.045) 1px, transparent 1px);
  background-size: 96px 100%;
  opacity: 0.42;
}

.footer-inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 28px;
  align-items: center;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  font-family: var(--font-display);
  font-size: 19px;
  font-weight: 700;
}

.footer-icon {
  width: 34px;
  height: 34px;
  border-radius: 10px;
}

.footer-inner p {
  max-width: 620px;
  font-size: 14px;
}

.footer-credit {
  text-align: right;
  padding: 18px 20px;
  background: rgba(255,255,255,0.55);
  border: 1px solid rgba(232,230,224,0.95);
  border-radius: 20px;
  box-shadow: 0 16px 42px rgba(0,0,0,0.07);
}

.footer-credit p {
  margin-bottom: 4px;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--color-text-muted);
}

.footer-credit strong {
  display: block;
  font-family: var(--font-display);
  font-size: 19px;
  color: var(--color-text-primary);
  line-height: 1.35;
  margin-bottom: 6px;
}

.footer-credit span {
  display: block;
  font-size: 13px;
  color: var(--color-text-secondary);
}

@keyframes heroLight {
  0% {
    transform: translate3d(-3%, -2%, 0) rotate(0deg);
  }
  100% {
    transform: translate3d(3%, 2%, 0) rotate(3deg);
  }
}

@keyframes interstellarMistFlow {
  0% {
    background-position:
      -12% 0%,
      44% 8%,
      108% 4%,
      52% 72%,
      96% 78%,
      center,
      center;
    opacity: 0.32;
  }
  50% {
    background-position:
      8% 6%,
      34% 18%,
      84% 12%,
      62% 62%,
      82% 68%,
      center,
      center;
    opacity: 0.42;
  }
  100% {
    background-position:
      22% 2%,
      18% 26%,
      68% 8%,
      76% 58%,
      66% 72%,
      center,
      center;
    opacity: 0.34;
  }
}

@keyframes solarMistPulse {
  0% {
    transform: translate(-50%, -50%) scale(0.12);
    opacity: 0.18;
  }
  32% {
    transform: translate(-50%, -50%) scale(0.92);
    opacity: 0.54;
  }
  58% {
    transform: translate(-50%, -50%) scale(0.32);
    opacity: 0.36;
  }
  78% {
    transform: translate(-50%, -50%) scale(1.1);
    opacity: 0.42;
  }
  100% {
    transform: translate(-50%, -50%) scale(0.12);
    opacity: 0.18;
  }
}

@keyframes orbitSpin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes cloudSail {
  from { transform: translateX(0) scale(var(--cloud-scale, 1)); }
  to { transform: translateX(-145vw) scale(var(--cloud-scale, 1)); }
}

@keyframes bookGlide {
  0% { transform: translate3d(0, 0, 0) rotate(-8deg); opacity: 0; }
  14% { opacity: 0.82; }
  44% { transform: translate3d(46vw, -24px, 0) rotate(5deg); opacity: 0.78; }
  72% { transform: translate3d(86vw, 22px, 0) rotate(-4deg); opacity: 0.66; }
  100% { transform: translate3d(124vw, 6px, 0) rotate(12deg); opacity: 0; }
}



@keyframes canopyBreathe {
  from { transform: translate3d(0, 0, 0) scale(1); }
  to { transform: translate3d(-4px, -2px, 0) scale(1.018); }
}

@keyframes leafFlutter {
  from { transform: rotate(var(--leaf-rotate, -18deg)) translate3d(0, 0, 0); }
  to { transform: rotate(calc(var(--leaf-rotate, -18deg) + 8deg)) translate3d(2px, -2px, 0); }
}

@keyframes lowerBookDrift {
  0% { transform: translate3d(0, 0, 0) rotate(-11deg); opacity: 0; }
  10% { opacity: 0.26; }
  36% { transform: translate3d(42vw, -32px, 0) rotate(8deg); opacity: 0.34; }
  64% { transform: translate3d(78vw, 28px, 0) rotate(-5deg); opacity: 0.28; }
  90% { opacity: 0.2; }
  100% { transform: translate3d(128vw, -18px, 0) rotate(13deg); opacity: 0; }
}


@media (max-width: 900px) {
  .home-search,
  .top-rated-grid {
    grid-template-columns: 1fr;
  }

  .hero-book-stack {
    right: -80px;
    opacity: 0.34;
    transform: scale(0.78) rotate(-4deg);
  }

  .academic-ruler,
  .academic-compass {
    opacity: 0.2;
  }

  .search-btn {
    width: 100%;
  }

  .footer-inner {
    grid-template-columns: 1fr;
  }

  .footer-credit {
    text-align: left;
  }
}

@media (max-width: 700px) {
  .home-navbar {
    height: 94px;
  }

  .home-navbar-inner {
    justify-content: center;
    align-items: flex-end;
    padding-bottom: 10px;
  }

  .home-brand {
    top: 10px;
  }

  .home-brand span {
    font-size: 18px;
  }

  .home-navbar-actions {
    gap: 6px;
    max-width: 100%;
    overflow-x: auto;
  }

  .home-nav-btn,
  .home-join-btn,
  .home-user-button {
    padding: 7px 12px;
    font-size: 13px;
    white-space: nowrap;
  }

  .home-user-button span {
    width: 26px;
    height: 26px;
  }

  .home-hero {
    padding-top: 150px;
  }

  .hero-title {
    font-size: 2.35rem;
  }

  .academic-object {
    opacity: 0.18;
  }

  .orbit {
    opacity: 0.5;
  }

  .orbit-one {
    left: -150px;
  }

  .orbit-two {
    right: -250px;
  }

  .orbit-three,
  .orbit-four {
    display: none;
  }
}
`,Yo=()=>{let e=ft(),{user:t,isLoggedIn:n,isAdmin:r,logout:i}=Qa(),[a,o]=(0,S.useState)(!1),s=`${t?.firstName?.[0]||``}${t?.lastName?.[0]||``}`||`U`,c=r?`/admin/dashboard`:`/member/dashboard`;return(0,z.jsxs)(`nav`,{className:`public-nav`,children:[(0,z.jsx)(`style`,{children:Zo}),(0,z.jsxs)(`div`,{className:`public-nav-inner`,children:[(0,z.jsxs)(j,{to:`/`,className:`public-brand`,children:[(0,z.jsx)(`div`,{className:`public-brand-icon`,children:(0,z.jsx)(jo,{size:20})}),(0,z.jsx)(`span`,{children:`The Iconic Library`})]}),(0,z.jsxs)(`div`,{className:`public-nav-links`,children:[(0,z.jsx)(Xo,{onClick:()=>e(`/`),children:`Browse Books`}),(0,z.jsx)(Xo,{onClick:()=>e(`/?category=Fiction`),children:`Fiction`}),(0,z.jsx)(Xo,{onClick:()=>e(`/?category=Science`),children:`Science`}),(0,z.jsx)(Xo,{onClick:()=>e(`/?category=History`),children:`History`})]}),(0,z.jsx)(`div`,{className:`public-actions`,children:n?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(j,{to:c,children:(0,z.jsxs)(`button`,{className:`btn-ghost public-action-btn`,children:[(0,z.jsx)(wo,{size:15}),`Dashboard`]})}),!r&&(0,z.jsx)(j,{to:`/member/borrowed`,children:(0,z.jsxs)(`button`,{className:`btn-ghost public-action-btn`,children:[(0,z.jsx)(jo,{size:15}),`My Library`]})}),(0,z.jsxs)(`div`,{className:`public-user-menu`,children:[(0,z.jsxs)(`button`,{type:`button`,onClick:()=>o(!a),className:`public-user-button ${a?`open`:``}`,children:[(0,z.jsx)(`span`,{children:s}),t?.firstName||`Account`,(0,z.jsx)(Oo,{size:14})]}),a&&(0,z.jsxs)(`div`,{className:`public-user-dropdown animate-slideDown`,children:[(0,z.jsxs)(`div`,{className:`public-user-head`,children:[(0,z.jsxs)(`strong`,{children:[t?.firstName,` `,t?.lastName]}),(0,z.jsx)(`small`,{children:t?.role})]}),(0,z.jsxs)(j,{to:c,onClick:()=>o(!1),className:`public-user-link`,children:[(0,z.jsx)(wo,{size:15}),`Dashboard`]}),!r&&(0,z.jsxs)(j,{to:`/member/profile`,onClick:()=>o(!1),className:`public-user-link`,children:[(0,z.jsx)(_o,{size:15}),`Profile`]}),(0,z.jsxs)(`button`,{type:`button`,onClick:async()=>{await i(),o(!1),e(`/`,{replace:!0})},className:`public-user-link danger`,children:[(0,z.jsx)(So,{size:15}),`Sign Out`]})]})]})]}):(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(j,{to:`/login`,children:(0,z.jsx)(`button`,{className:`btn-ghost public-action-btn`,children:`Sign In`})}),(0,z.jsx)(j,{to:`/register`,children:(0,z.jsx)(`button`,{className:`btn-primary public-join-btn`,children:`Join Free`})})]})})]})]})},Xo=({onClick:e,children:t})=>{let[n,r]=(0,S.useState)(!1);return(0,z.jsx)(`button`,{type:`button`,onClick:e,onMouseEnter:()=>r(!0),onMouseLeave:()=>r(!1),className:`public-nav-link ${n?`hovered`:``}`,children:t})},Zo=`
.public-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: var(--navbar-height);
  background: rgba(250,250,248,0.9);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(232,230,224,0.88);
  display: flex;
  align-items: center;
}

.public-nav-inner {
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 22px;
}

.public-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  white-space: nowrap;
}

.public-brand-icon {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: linear-gradient(135deg, #1A1A1A, #4A4238);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 12px 28px rgba(0,0,0,0.18);
}

.public-brand span {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  color: var(--color-text-primary);
}

.public-nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.public-nav-link {
  padding: 8px 14px;
  border-radius: var(--radius-pill);
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text-secondary);
  background: transparent;
  border: none;
  cursor: pointer;
  font-family: var(--font-body);
  transition: var(--transition-fast);
  white-space: nowrap;
}

.public-nav-link.hovered {
  color: var(--color-text-primary);
  background: rgba(255,255,255,0.72);
  box-shadow: 0 8px 24px rgba(0,0,0,0.06);
}

.public-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.public-action-btn {
  font-size: 14px;
}

.public-action-btn svg {
  flex-shrink: 0;
}

.public-join-btn {
  padding: 9px 20px;
  font-size: 14px;
  box-shadow: 0 8px 22px rgba(0,0,0,0.13);
}

.public-user-menu {
  position: relative;
}

.public-user-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 42px;
  padding: 6px 13px 6px 6px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: rgba(255,255,255,0.72);
  color: var(--color-text-primary);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition-fast);
}

.public-user-button:hover,
.public-user-button.open {
  background: #fff;
  box-shadow: 0 12px 28px rgba(0,0,0,0.08);
}

.public-user-button span {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #1A1A1A;
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
}

.public-user-dropdown {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 220px;
  overflow: hidden;
  background: rgba(255,255,255,0.98);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: 0 24px 70px rgba(0,0,0,0.16);
  z-index: 5000;
  padding: 7px;
}

.public-user-head {
  padding: 11px 11px 13px;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 6px;
}

.public-user-head strong {
  display: block;
  font-size: 14px;
  color: var(--color-text-primary);
}

.public-user-head small {
  display: block;
  margin-top: 2px;
  font-size: 12px;
  color: var(--color-text-muted);
}

.public-user-link {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 10px 11px;
  border: none;
  border-radius: 12px;
  background: transparent;
  color: var(--color-text-secondary);
  font-family: var(--font-body);
  font-size: 14px;
  cursor: pointer;
  text-align: left;
  transition: var(--transition-fast);
}

.public-user-link:hover {
  background: var(--color-bg-subtle);
  color: var(--color-text-primary);
}

.public-user-link.danger {
  color: var(--color-danger);
}

.public-user-link.danger:hover {
  background: var(--color-danger-bg);
}

@media (max-width: 900px) {
  .public-nav-inner {
    gap: 12px;
  }

  .public-brand span {
    display: none;
  }

  .public-nav-links {
    overflow-x: auto;
  }
}

@media (max-width: 700px) {
  .public-nav {
    height: 104px;
  }

  .public-nav-inner {
    flex-wrap: wrap;
    align-content: center;
  }

  .public-nav-links {
    order: 3;
    width: 100%;
  }
}
`,Qo=()=>{let{id:e}=gt(),{isLoggedIn:t,isMember:n,isAdmin:r}=Qa(),i=ft(),[a,o]=(0,S.useState)(null),[s,c]=(0,S.useState)(null),[l,u]=(0,S.useState)([]),[d,f]=(0,S.useState)(null),[p,m]=(0,S.useState)(!0),[h,g]=(0,S.useState)(null),[_,v]=(0,S.useState)(!1),[y,b]=(0,S.useState)({rating:0,reviewText:``}),[x,C]=(0,S.useState)(null),[w,ee]=(0,S.useState)(!1);(0,S.useEffect)(()=>{(async()=>{m(!0);try{let[t,n,r]=await Promise.all([R.get(`/books/${e}`),R.get(`/books/${e}/availability`),R.get(`/books/${e}/reviews`)]);o(t.data),c(n.data),u(r.data);try{f((await R.get(`/books/${e}/rating`)).data)}catch{f(null)}}catch{i(`/`)}m(!1)})()},[e]);let T=async n=>{if(!t){i(`/login`);return}v(!0),g(null);try{n===`borrow`?(await R.post(`/member/borrow`,{bookID:parseInt(e)}),g({type:`success`,text:`Book borrowed successfully! Check My Books.`})):n===`reserve`&&(await R.post(`/member/reserve`,{bookID:parseInt(e)}),g({type:`success`,text:`Book reserved successfully!`})),c((await R.get(`/books/${e}/availability`)).data)}catch(e){g({type:`error`,text:e.response?.data?.error||`Action failed.`})}v(!1)},E=async t=>{t.preventDefault(),C(null);try{await R.post(`/member/reviews`,{bookID:parseInt(e),rating:y.rating,reviewText:y.reviewText}),C({type:`success`,text:`Review submitted!`}),ee(!1),u((await R.get(`/books/${e}/reviews`)).data)}catch(e){C({type:`error`,text:e.response?.data?.error||`Could not submit review.`})}};if(p)return(0,z.jsxs)(`div`,{style:{minHeight:`100vh`},children:[(0,z.jsx)(Yo,{}),(0,z.jsx)(`div`,{style:{paddingTop:`120px`,textAlign:`center`,color:`var(--color-text-muted)`},children:`Loading...`})]});if(!a)return null;let te=s?.AvailabilityStatus===`Available`,ne=s?.AvailabilityStatus===`Fully Borrowed`;return(0,z.jsxs)(`div`,{style:{minHeight:`100vh`,background:`var(--color-bg)`},children:[(0,z.jsx)(Yo,{}),(0,z.jsxs)(`div`,{className:`container`,style:{paddingTop:`calc(var(--navbar-height) + 48px)`,paddingBottom:`60px`},children:[(0,z.jsxs)(`div`,{className:`animate-fadeInUp`,style:{display:`grid`,gridTemplateColumns:`220px 1fr`,gap:`48px`,background:`var(--color-bg-card)`,borderRadius:`var(--radius-xl)`,padding:`40px`,border:`1px solid var(--color-border)`,boxShadow:`var(--shadow-md)`,marginBottom:`24px`},children:[(0,z.jsx)(`div`,{style:{background:`linear-gradient(135deg, var(--color-bg-subtle), var(--color-border))`,borderRadius:`var(--radius-lg)`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`80px`,minHeight:`280px`},children:`📖`}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`span`,{className:`badge badge-neutral`,style:{marginBottom:`12px`},children:a.CategoryName}),(0,z.jsx)(`h1`,{style:{fontSize:`clamp(1.4rem, 3vw, 2rem)`,marginBottom:`8px`},children:a.Title}),(0,z.jsxs)(`p`,{style:{fontSize:`16px`,marginBottom:`4px`},children:[`by `,(0,z.jsx)(`strong`,{children:a.Author})]}),(0,z.jsxs)(`p`,{style:{fontSize:`13px`,color:`var(--color-text-muted)`,marginBottom:`20px`},children:[`ISBN: `,a.ISBN]}),d&&(0,z.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`,marginBottom:`20px`},children:(0,z.jsx)(Vo,{rating:parseFloat(d.AverageRating),showValue:!0,size:20,count:d.TotalReviews})}),(0,z.jsxs)(`div`,{style:{display:`inline-flex`,alignItems:`center`,gap:`8px`,padding:`8px 16px`,borderRadius:`var(--radius-pill)`,background:te?`var(--color-success-bg)`:`var(--color-warning-bg)`,marginBottom:`24px`},children:[(0,z.jsx)(`span`,{style:{fontSize:`14px`,fontWeight:`600`,color:te?`var(--color-success)`:`var(--color-warning)`},children:s?.AvailabilityStatus}),(0,z.jsxs)(`span`,{style:{fontSize:`13px`,color:`var(--color-text-muted)`},children:[`· `,s?.AvailableCopies,`/`,s?.TotalCopies,` copies`]}),s?.PeopleWaiting>0&&(0,z.jsxs)(`span`,{style:{fontSize:`13px`,color:`var(--color-warning)`},children:[`· `,s.PeopleWaiting,` waiting`]})]}),h&&(0,z.jsxs)(`div`,{style:{padding:`12px 16px`,borderRadius:`var(--radius-md)`,marginBottom:`16px`,background:h.type===`success`?`var(--color-success-bg)`:`var(--color-danger-bg)`,color:h.type===`success`?`var(--color-success)`:`var(--color-danger)`,fontSize:`14px`},children:[h.type===`success`?`✓`:`✗`,` `,h.text]}),t&&(n||r)?(0,z.jsxs)(`div`,{style:{display:`flex`,gap:`12px`,flexWrap:`wrap`},children:[te&&(0,z.jsx)(`button`,{onClick:()=>T(`borrow`),disabled:_,className:`btn-primary`,children:_?`Processing...`:`📖 Borrow Book`}),ne&&(0,z.jsx)(`button`,{onClick:()=>T(`reserve`),disabled:_,className:`btn-outline`,children:_?`Processing...`:`🔖 Reserve`}),(0,z.jsx)(`button`,{onClick:()=>ee(!w),className:`btn-ghost`,children:`⭐ Write Review`})]}):t?null:(0,z.jsx)(`button`,{onClick:()=>i(`/login`),className:`btn-primary`,children:`Sign in to Borrow`})]})]}),w&&t&&(0,z.jsxs)(`div`,{className:`card animate-fadeInUp`,style:{marginBottom:`24px`},children:[(0,z.jsx)(`h3`,{style:{marginBottom:`16px`},children:`Write a Review`}),x&&(0,z.jsx)(`div`,{style:{padding:`10px 14px`,borderRadius:`var(--radius-md)`,marginBottom:`14px`,background:x.type===`success`?`var(--color-success-bg)`:`var(--color-danger-bg)`,color:x.type===`success`?`var(--color-success)`:`var(--color-danger)`,fontSize:`14px`},children:x.text}),(0,z.jsxs)(`form`,{onSubmit:E,children:[(0,z.jsxs)(`div`,{style:{marginBottom:`16px`},children:[(0,z.jsx)(`label`,{style:{display:`block`,fontSize:`13px`,fontWeight:`600`,marginBottom:`8px`,color:`var(--color-text-secondary)`},children:`Your Rating`}),(0,z.jsx)(Vo,{rating:y.rating,interactive:!0,onChange:e=>b({...y,rating:e}),size:28})]}),(0,z.jsxs)(`div`,{style:{marginBottom:`16px`},children:[(0,z.jsx)(`label`,{style:{display:`block`,fontSize:`13px`,fontWeight:`600`,marginBottom:`8px`,color:`var(--color-text-secondary)`},children:`Review (optional)`}),(0,z.jsx)(`textarea`,{value:y.reviewText,onChange:e=>b({...y,reviewText:e.target.value}),placeholder:`Share your thoughts about this book...`,rows:4,style:{width:`100%`,padding:`12px 16px`,background:`var(--color-bg)`,border:`1.5px solid var(--color-border)`,borderRadius:`var(--radius-md)`,fontFamily:`var(--font-body)`,fontSize:`14px`,color:`var(--color-text-primary)`,outline:`none`,resize:`vertical`}})]}),(0,z.jsx)(`button`,{type:`submit`,className:`btn-primary`,disabled:!y.rating,children:`Submit Review`})]})]}),(0,z.jsxs)(`div`,{className:`card animate-fadeInUp`,children:[(0,z.jsxs)(`h3`,{style:{marginBottom:`20px`},children:[`Reviews `,l.length>0&&(0,z.jsxs)(`span`,{style:{fontSize:`14px`,color:`var(--color-text-muted)`,fontFamily:`var(--font-body)`,fontWeight:400},children:[`(`,l.length,`)`]})]}),l.length===0?(0,z.jsx)(`p`,{style:{color:`var(--color-text-muted)`,fontSize:`14px`},children:`No reviews yet. Be the first to review this book!`}):(0,z.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`},children:l.map(e=>(0,z.jsxs)(`div`,{style:{padding:`16px`,background:`var(--color-bg-subtle)`,borderRadius:`var(--radius-md)`,border:`1px solid var(--color-border)`},children:[(0,z.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,marginBottom:`8px`},children:[(0,z.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[(0,z.jsx)(`div`,{style:{width:`32px`,height:`32px`,background:`var(--color-accent)`,borderRadius:`50%`,display:`flex`,alignItems:`center`,justifyContent:`center`,color:`#fff`,fontSize:`12px`,fontWeight:`600`},children:e.ReviewerName?.[0]}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`div`,{style:{fontWeight:`600`,fontSize:`14px`},children:e.ReviewerName}),(0,z.jsx)(`div`,{style:{fontSize:`12px`,color:`var(--color-text-muted)`},children:new Date(e.ReviewDate).toLocaleDateString()})]})]}),(0,z.jsx)(Vo,{rating:e.Rating,size:14})]}),e.ReviewText&&(0,z.jsx)(`p`,{style:{fontSize:`14px`,color:`var(--color-text-secondary)`,lineHeight:`1.6`},children:e.ReviewText})]},e.ReviewID))})]})]})]})},$o=()=>{let{login:e}=Qa(),t=ft(),[n,r]=(0,S.useState)({email:``,password:``}),[i,a]=(0,S.useState)(``),[o,s]=(0,S.useState)(!1),c=e=>{r({...n,[e.target.name]:e.target.value}),a(``)};return(0,z.jsxs)(`div`,{className:`login-page`,children:[(0,z.jsx)(`style`,{children:es}),(0,z.jsx)(`div`,{className:`login-orbit orbit-a`}),(0,z.jsx)(`div`,{className:`login-orbit orbit-b`}),(0,z.jsx)(`div`,{className:`login-glow glow-a`}),(0,z.jsx)(`div`,{className:`login-glow glow-b`}),(0,z.jsxs)(`div`,{className:`login-card animate-fadeInUp`,children:[(0,z.jsxs)(`div`,{className:`login-header`,children:[(0,z.jsx)(`div`,{className:`login-icon`,children:(0,z.jsx)(jo,{size:28})}),(0,z.jsx)(`h2`,{children:`Welcome back`}),(0,z.jsx)(`p`,{children:`Sign in to The Iconic Library`})]}),i&&(0,z.jsxs)(`div`,{className:`login-error`,role:`alert`,children:[(0,z.jsx)(Po,{size:18}),(0,z.jsx)(`span`,{children:i})]}),(0,z.jsxs)(`form`,{onSubmit:async r=>{if(r.preventDefault(),!n.email.trim()||!n.password.trim()){a(`Please enter both email and password.`);return}s(!0),a(``);try{let{token:r,user:i}=(await R.post(`/auth/login`,{email:n.email.trim(),password:n.password})).data;e(r,i),i.role===`Admin`?t(`/admin/dashboard`,{replace:!0}):t(`/member/dashboard`,{replace:!0})}catch(e){a(e.response?.data?.error||`Invalid email or password. Please try again.`)}finally{s(!1)}},children:[(0,z.jsxs)(`div`,{className:`login-field`,children:[(0,z.jsx)(`label`,{children:`Email address`}),(0,z.jsx)(`input`,{type:`email`,name:`email`,value:n.email,onChange:c,placeholder:`you@example.com`,required:!0})]}),(0,z.jsxs)(`div`,{className:`login-field`,children:[(0,z.jsx)(`label`,{children:`Password`}),(0,z.jsx)(`input`,{type:`password`,name:`password`,value:n.password,onChange:c,placeholder:`Your password`,required:!0})]}),(0,z.jsx)(`button`,{type:`submit`,disabled:o,className:`login-submit`,children:o?(0,z.jsxs)(`span`,{className:`login-loading`,children:[(0,z.jsx)(`span`,{}),`Signing in...`]}):`Sign In ->`})]}),(0,z.jsxs)(`div`,{className:`login-divider`,children:[(0,z.jsx)(`span`,{}),(0,z.jsx)(`p`,{children:`or`}),(0,z.jsx)(`span`,{})]}),(0,z.jsxs)(`p`,{className:`login-link`,children:[`Don't have an account?`,` `,(0,z.jsx)(j,{to:`/register`,children:`Create one`})]}),(0,z.jsx)(`p`,{className:`login-back`,children:(0,z.jsx)(j,{to:`/`,children:`← Back to library`})})]})]})},es=`
.login-page {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 22% 16%, rgba(255,255,255,0.9), transparent 28%),
    radial-gradient(circle at 78% 24%, rgba(184,168,137,0.24), transparent 32%),
    linear-gradient(145deg, #FAFAF8 0%, #EFEAE0 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 42px 24px;
}

.login-glow {
  position: absolute;
  border-radius: 999px;
  filter: blur(8px);
  pointer-events: none;
}

.glow-a {
  width: 340px;
  height: 340px;
  top: -110px;
  right: -90px;
  background: radial-gradient(circle, rgba(26,26,26,0.08), transparent 68%);
}

.glow-b {
  width: 280px;
  height: 280px;
  bottom: -80px;
  left: -70px;
  background: radial-gradient(circle, rgba(184,168,137,0.18), transparent 68%);
}

.login-orbit {
  position: absolute;
  border: 1.5px solid rgba(26,26,26,0.07);
  border-radius: 50%;
  pointer-events: none;
  animation: loginOrbit 24s linear infinite;
}

.orbit-a {
  width: 420px;
  height: 420px;
  right: -140px;
  top: -150px;
}

.orbit-b {
  width: 320px;
  height: 320px;
  left: -120px;
  bottom: -120px;
  animation-direction: reverse;
  animation-duration: 30s;
}

.login-card {
  width: 100%;
  max-width: 520px;
  position: relative;
  z-index: 2;
  background: rgba(255,255,255,0.84);
  backdrop-filter: blur(18px);
  border: 1px solid rgba(232,230,224,0.95);
  border-radius: 34px;
  padding: 44px 54px;
  box-shadow:
    0 30px 90px rgba(0,0,0,0.12),
    inset 0 1px 0 rgba(255,255,255,0.9);
}

.login-header {
  text-align: center;
  margin-bottom: 34px;
}

.login-icon {
  width: 70px;
  height: 70px;
  margin: 0 auto 20px;
  border-radius: 20px;
  background: linear-gradient(135deg, #1A1A1A, #4A4238);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 18px 42px rgba(0,0,0,0.18);
}

.login-header h2 {
  margin-bottom: 8px;
  font-size: 2rem;
  text-shadow: 0 16px 36px rgba(26,26,26,0.14);
}

.login-header p {
  font-size: 16px;
  color: var(--color-text-muted);
}

.login-error {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 13px 15px;
  margin-bottom: 22px;
  border-radius: 15px;
  background: var(--color-danger-bg);
  border: 1px solid #FCA5A5;
  color: var(--color-danger);
  font-size: 14px;
  font-weight: 600;
}

.login-field {
  margin-bottom: 18px;
}

.login-field label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text-secondary);
}

.login-field input {
  width: 100%;
  height: 58px;
  border: 1.5px solid var(--color-border);
  border-radius: 16px;
  background: var(--color-bg);
  padding: 0 18px;
  outline: none;
  font-family: var(--font-body);
  font-size: 15px;
  color: var(--color-text-primary);
  transition: var(--transition-fast);
}

.login-field input:focus {
  background: #fff;
  border-color: var(--color-border-hover);
  box-shadow: 0 0 0 4px rgba(26,26,26,0.055);
}

.login-submit {
  width: 100%;
  height: 62px;
  margin-top: 16px;
  border: none;
  border-radius: 16px;
  background: linear-gradient(135deg, #1A1A1A, #3A3530);
  color: #fff;
  font-family: var(--font-body);
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 18px 38px rgba(0,0,0,0.18);
  transition: var(--transition-fast);
}

.login-submit:hover {
  transform: translateY(-1px);
  box-shadow: 0 24px 48px rgba(0,0,0,0.2);
}

.login-submit:disabled {
  cursor: not-allowed;
  opacity: 0.75;
  transform: none;
}

.login-loading {
  display: inline-flex;
  align-items: center;
  gap: 9px;
}

.login-loading span {
  width: 15px;
  height: 15px;
  border: 2px solid rgba(255,255,255,0.35);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spinLogin 0.75s linear infinite;
}

.login-divider {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 28px 0 24px;
}

.login-divider span {
  flex: 1;
  height: 1px;
  background: var(--color-border);
}

.login-divider p {
  font-size: 13px;
  color: var(--color-text-muted);
}

.login-link,
.login-back {
  text-align: center;
  font-size: 15px;
}

.login-link a {
  color: var(--color-text-primary);
  font-weight: 700;
}

.login-back {
  margin-top: 14px;
}

.login-back a {
  color: var(--color-text-muted);
  font-size: 14px;
}

@keyframes loginOrbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes spinLogin {
  to { transform: rotate(360deg); }
}

@media (max-width: 560px) {
  .login-card {
    padding: 34px 24px;
    border-radius: 26px;
  }
}
`,ts=()=>{let e=ft(),[t,n]=(0,S.useState)({firstName:``,middleName:``,lastName:``,email:``,phone:``,password:``,confirm:``}),[r,i]=(0,S.useState)(``),[a,o]=(0,S.useState)(``),[s,c]=(0,S.useState)(!1),l=e=>{n({...t,[e.target.name]:e.target.value}),i(``)};return(0,z.jsxs)(`div`,{className:`register-page`,children:[(0,z.jsx)(`style`,{children:ns}),(0,z.jsx)(`div`,{className:`register-orbit orbit-a`}),(0,z.jsx)(`div`,{className:`register-orbit orbit-b`}),(0,z.jsx)(`div`,{className:`register-glow glow-a`}),(0,z.jsx)(`div`,{className:`register-glow glow-b`}),(0,z.jsxs)(`div`,{className:`register-card animate-fadeInUp`,children:[(0,z.jsxs)(`div`,{className:`register-header`,children:[(0,z.jsx)(`div`,{className:`register-icon`,children:(0,z.jsx)(jo,{size:28})}),(0,z.jsx)(`h2`,{children:`Create account`}),(0,z.jsx)(`p`,{children:`Join The Iconic Library today`})]}),a&&(0,z.jsxs)(`div`,{className:`register-alert success`,children:[(0,z.jsx)(ko,{size:18}),(0,z.jsx)(`span`,{children:a})]}),r&&(0,z.jsxs)(`div`,{className:`register-alert error`,children:[(0,z.jsx)(Po,{size:18}),(0,z.jsx)(`span`,{children:r})]}),(0,z.jsxs)(`form`,{onSubmit:async n=>{if(n.preventDefault(),i(``),t.password!==t.confirm){i(`Passwords do not match.`);return}c(!0);try{let{confirm:n,...r}=t;await R.post(`/auth/register`,r),o(`Account created. Redirecting to login...`),setTimeout(()=>e(`/login`),1600)}catch(e){i(e.response?.data?.error||`Registration failed. Please try again.`)}c(!1)},children:[(0,z.jsxs)(`div`,{className:`register-grid`,children:[(0,z.jsxs)(`div`,{className:`register-field`,children:[(0,z.jsx)(`label`,{children:`First Name *`}),(0,z.jsx)(`input`,{type:`text`,name:`firstName`,value:t.firstName,onChange:l,placeholder:`John`,required:!0})]}),(0,z.jsxs)(`div`,{className:`register-field`,children:[(0,z.jsx)(`label`,{children:`Last Name *`}),(0,z.jsx)(`input`,{type:`text`,name:`lastName`,value:t.lastName,onChange:l,placeholder:`Doe`,required:!0})]})]}),(0,z.jsxs)(`div`,{className:`register-field`,children:[(0,z.jsxs)(`label`,{children:[`Middle Name `,(0,z.jsx)(`span`,{children:`(optional)`})]}),(0,z.jsx)(`input`,{type:`text`,name:`middleName`,value:t.middleName,onChange:l,placeholder:`Middle name`})]}),(0,z.jsxs)(`div`,{className:`register-field`,children:[(0,z.jsx)(`label`,{children:`Email Address *`}),(0,z.jsx)(`input`,{type:`email`,name:`email`,value:t.email,onChange:l,placeholder:`you@example.com`,required:!0})]}),(0,z.jsxs)(`div`,{className:`register-field`,children:[(0,z.jsx)(`label`,{children:`Phone Number *`}),(0,z.jsx)(`input`,{type:`tel`,name:`phone`,value:t.phone,onChange:l,placeholder:`+92 300 0000000`,required:!0})]}),(0,z.jsxs)(`div`,{className:`register-field`,children:[(0,z.jsx)(`label`,{children:`Password *`}),(0,z.jsx)(`input`,{type:`password`,name:`password`,value:t.password,onChange:l,placeholder:`Min 8 chars, uppercase, lowercase, number`,required:!0}),(0,z.jsx)(`small`,{children:`Must include uppercase, lowercase, and a number.`})]}),(0,z.jsxs)(`div`,{className:`register-field`,children:[(0,z.jsx)(`label`,{children:`Confirm Password *`}),(0,z.jsx)(`input`,{type:`password`,name:`confirm`,value:t.confirm,onChange:l,placeholder:`Repeat your password`,required:!0})]}),(0,z.jsx)(`button`,{type:`submit`,disabled:s,className:`register-submit`,children:s?`Creating account...`:`Create Account`})]}),(0,z.jsxs)(`p`,{className:`register-link`,children:[`Already have an account? `,(0,z.jsx)(j,{to:`/login`,children:`Sign in`})]}),(0,z.jsx)(`p`,{className:`register-back`,children:(0,z.jsx)(j,{to:`/`,children:`← Back to library`})})]})]})},ns=`
.register-page {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 22% 16%, rgba(255,255,255,0.9), transparent 28%),
    radial-gradient(circle at 78% 24%, rgba(184,168,137,0.24), transparent 32%),
    linear-gradient(145deg, #FAFAF8 0%, #EFEAE0 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 42px 24px;
}

.register-glow {
  position: absolute;
  border-radius: 999px;
  filter: blur(8px);
  pointer-events: none;
}

.glow-a {
  width: 340px;
  height: 340px;
  top: -110px;
  right: -90px;
  background: radial-gradient(circle, rgba(26,26,26,0.08), transparent 68%);
}

.glow-b {
  width: 280px;
  height: 280px;
  bottom: -80px;
  left: -70px;
  background: radial-gradient(circle, rgba(184,168,137,0.18), transparent 68%);
}

.register-orbit {
  position: absolute;
  border: 1.5px solid rgba(26,26,26,0.07);
  border-radius: 50%;
  pointer-events: none;
  animation: registerOrbit 26s linear infinite;
}

.orbit-a {
  width: 420px;
  height: 420px;
  right: -140px;
  top: -150px;
}

.orbit-b {
  width: 320px;
  height: 320px;
  left: -120px;
  bottom: -120px;
  animation-direction: reverse;
  animation-duration: 32s;
}

.register-card {
  width: 100%;
  max-width: 520px;
  position: relative;
  z-index: 2;
  background: rgba(255,255,255,0.84);
  backdrop-filter: blur(18px);
  border: 1px solid rgba(232,230,224,0.95);
  border-radius: 34px;
  padding: 42px 46px;
  box-shadow:
    0 30px 90px rgba(0,0,0,0.12),
    inset 0 1px 0 rgba(255,255,255,0.9);
}

.register-header {
  text-align: center;
  margin-bottom: 30px;
}

.register-icon {
  width: 70px;
  height: 70px;
  margin: 0 auto 20px;
  border-radius: 20px;
  background: linear-gradient(135deg, #1A1A1A, #4A4238);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 18px 42px rgba(0,0,0,0.18);
}

.register-header h2 {
  margin-bottom: 8px;
  font-size: 2rem;
  text-shadow: 0 16px 36px rgba(26,26,26,0.14);
}

.register-header p {
  font-size: 16px;
  color: var(--color-text-muted);
}

.register-alert {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 13px 15px;
  margin-bottom: 20px;
  border-radius: 15px;
  font-size: 14px;
  font-weight: 700;
}

.register-alert.success {
  background: rgba(184,168,137,0.18);
  color: #6B5C49;
  border: 1px solid rgba(184,168,137,0.28);
}

.register-alert.error {
  background: var(--color-danger-bg);
  border: 1px solid #FCA5A5;
  color: var(--color-danger);
}

.register-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.register-field {
  margin-bottom: 14px;
}

.register-field label {
  display: block;
  margin-bottom: 7px;
  font-size: 13px;
  font-weight: 800;
  color: var(--color-text-secondary);
}

.register-field label span {
  color: var(--color-text-muted);
  font-weight: 500;
}

.register-field input {
  width: 100%;
  height: 52px;
  border: 1.5px solid var(--color-border);
  border-radius: 16px;
  background: var(--color-bg);
  padding: 0 16px;
  outline: none;
  font-family: var(--font-body);
  font-size: 14px;
  color: var(--color-text-primary);
  transition: var(--transition-fast);
}

.register-field input:focus {
  background: #fff;
  border-color: var(--color-border-hover);
  box-shadow: 0 0 0 4px rgba(26,26,26,0.055);
}

.register-field small {
  display: block;
  margin-top: 6px;
  font-size: 11px;
  color: var(--color-text-muted);
}

.register-submit {
  width: 100%;
  height: 58px;
  margin-top: 8px;
  border: none;
  border-radius: 16px;
  background: linear-gradient(135deg, #1A1A1A, #3A3530);
  color: #fff;
  font-family: var(--font-body);
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 18px 38px rgba(0,0,0,0.18);
  transition: var(--transition-fast);
}

.register-submit:hover {
  transform: translateY(-1px);
  box-shadow: 0 24px 48px rgba(0,0,0,0.2);
}

.register-submit:disabled {
  cursor: not-allowed;
  opacity: 0.75;
  transform: none;
}

.register-link,
.register-back {
  text-align: center;
  font-size: 15px;
}

.register-link {
  margin-top: 22px;
}

.register-link a {
  color: var(--color-text-primary);
  font-weight: 800;
}

.register-back {
  margin-top: 12px;
}

.register-back a {
  color: var(--color-text-muted);
  font-size: 14px;
}

@keyframes registerOrbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@media (max-width: 560px) {
  .register-card {
    padding: 34px 24px;
    border-radius: 26px;
  }

  .register-grid {
    grid-template-columns: 1fr;
    gap: 0;
  }
}
`,rs=[{to:`/member/dashboard`,label:`Dashboard`,icon:wo},{to:`/member/borrowed`,label:`My Books`,icon:U},{to:`/member/history`,label:`History`,icon:Do},{to:`/member/reservations`,label:`Reservations`,icon:Ao},{to:`/member/reviews`,label:`Reviews`,icon:bo},{to:`/member/fines`,label:`Fines`,icon:Eo}],is=()=>{let{user:e,logout:t}=Qa(),n=ft(),r=lt(),[i,a]=(0,S.useState)(!1),o=(0,S.useRef)(null);(0,S.useEffect)(()=>{let e=e=>{o.current&&!o.current.contains(e.target)&&a(!1)};return document.addEventListener(`mousedown`,e),()=>document.removeEventListener(`mousedown`,e)},[]);let s=async()=>{await t(),n(`/`,{replace:!0})},c=`${e?.firstName?.[0]||``}${e?.lastName?.[0]||``}`||`M`;return(0,z.jsx)(`nav`,{className:`member-nav`,children:(0,z.jsxs)(`div`,{className:`member-nav-inner`,children:[(0,z.jsxs)(j,{to:`/member/dashboard`,className:`member-brand`,children:[(0,z.jsx)(`div`,{className:`member-brand-icon`,children:(0,z.jsx)(jo,{size:20})}),(0,z.jsx)(`span`,{children:`The Iconic Library`})]}),(0,z.jsx)(`div`,{className:`member-nav-links`,children:rs.map(e=>{let t=e.icon,n=r.pathname===e.to;return(0,z.jsxs)(j,{to:e.to,className:`member-nav-pill ${n?`active`:``}`,children:[(0,z.jsx)(t,{size:16}),e.label]},e.to)})}),(0,z.jsxs)(`div`,{ref:o,className:`member-user-wrap`,children:[(0,z.jsxs)(`button`,{type:`button`,onClick:()=>a(!i),className:`member-user-button ${i?`open`:``}`,children:[(0,z.jsx)(`div`,{className:`member-avatar`,children:c}),(0,z.jsx)(`span`,{children:e?.firstName||`Member`}),(0,z.jsx)(Oo,{size:15})]}),i&&(0,z.jsxs)(`div`,{className:`member-dropdown animate-slideDown`,children:[(0,z.jsxs)(`div`,{className:`member-dropdown-head`,children:[(0,z.jsxs)(`strong`,{children:[e?.firstName,` `,e?.lastName]}),(0,z.jsx)(`span`,{children:e?.email})]}),(0,z.jsxs)(`div`,{className:`member-dropdown-body`,children:[(0,z.jsxs)(j,{to:`/member/profile`,className:`member-menu-link`,onClick:()=>a(!1),children:[(0,z.jsx)(_o,{size:16}),`My Profile`]}),(0,z.jsxs)(j,{to:`/`,className:`member-menu-link`,onClick:()=>a(!1),children:[(0,z.jsx)(Co,{size:16}),`Browse Library`]}),(0,z.jsx)(`div`,{className:`member-dropdown-line`}),(0,z.jsxs)(`button`,{type:`button`,onClick:s,className:`member-menu-button danger`,children:[(0,z.jsx)(So,{size:16}),`Sign Out`]})]})]})]})]})})},as=()=>(0,z.jsxs)(`div`,{className:`member-shell`,children:[(0,z.jsx)(`style`,{children:os}),(0,z.jsxs)(`div`,{className:`member-bg`,"aria-hidden":`true`,children:[(0,z.jsxs)(`div`,{className:`member-orbit orbit-large`,children:[(0,z.jsx)(`span`,{className:`member-planet planet-a`}),(0,z.jsx)(`span`,{className:`member-planet planet-b`})]}),(0,z.jsx)(`div`,{className:`member-orbit orbit-medium`,children:(0,z.jsx)(`span`,{className:`member-planet planet-c`})}),(0,z.jsx)(`div`,{className:`member-orbit orbit-small`,children:(0,z.jsx)(`span`,{className:`member-planet planet-d`})})]}),(0,z.jsx)(is,{}),(0,z.jsx)(`main`,{className:`member-main`,children:(0,z.jsx)(Vt,{})})]}),os=`
.member-shell {
  min-height: 100vh;
  position: relative;
  background:
    radial-gradient(circle at 12% 8%, rgba(255,255,255,0.9), transparent 26%),
    radial-gradient(circle at 85% 18%, rgba(184,168,137,0.22), transparent 28%),
    linear-gradient(145deg, #FAFAF8 0%, #EFEAE0 100%);
  overflow-x: hidden;
}

.member-main {
  position: relative;
  z-index: 2;
  padding-top: var(--navbar-height);
}

.member-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
}

.member-orbit {
  position: absolute;
  border: 1.5px solid rgba(26,26,26,0.075);
  border-radius: 50%;
  box-shadow: inset 0 0 42px rgba(255,255,255,0.26);
  animation: memberOrbit linear infinite;
}

.orbit-large {
  width: 520px;
  height: 520px;
  right: -120px;
  top: 90px;
  animation-duration: 34s;
}

.orbit-medium {
  width: 390px;
  height: 390px;
  left: -120px;
  top: 180px;
  animation-duration: 28s;
  animation-direction: reverse;
}

.orbit-small {
  width: 260px;
  height: 260px;
  right: 22%;
  bottom: -90px;
  animation-duration: 22s;
}

.member-planet {
  position: absolute;
  display: block;
  border-radius: 999px;
  box-shadow: 0 18px 42px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.8);
}

.planet-a {
  width: 28px;
  height: 28px;
  right: 58px;
  top: 148px;
  background: linear-gradient(135deg, #B8A889, #F8F6F0);
  opacity: 0.52;
}

.planet-b {
  width: 14px;
  height: 14px;
  left: 82px;
  bottom: 86px;
  background: linear-gradient(135deg, #1A1A1A, #776A58);
  opacity: 0.3;
}

.planet-c {
  width: 22px;
  height: 22px;
  left: 54px;
  top: 84px;
  background: linear-gradient(135deg, #3A3530, #A79A83);
  opacity: 0.36;
}

.planet-d {
  width: 18px;
  height: 18px;
  right: 34px;
  bottom: 42px;
  background: linear-gradient(135deg, #FFFFFF, #9A8B73);
  opacity: 0.5;
}

@keyframes memberOrbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.member-page {
  max-width: 1240px;
  margin: 0 auto;
  padding: 42px 28px 70px;
}

.member-card {
  background: rgba(255,255,255,0.82);
  border: 1px solid rgba(232,230,224,0.95);
  border-radius: 22px;
  box-shadow:
    0 18px 48px rgba(0,0,0,0.08),
    inset 0 1px 0 rgba(255,255,255,0.9);
  backdrop-filter: blur(16px);
}

.member-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--navbar-height);
  z-index: 1000;
  background: rgba(250,250,248,0.88);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(232,230,224,0.88);
}

.member-nav-inner {
  max-width: 1240px;
  height: 100%;
  margin: 0 auto;
  padding: 0 28px;
  display: flex;
  align-items: center;
  gap: 18px;
}

.member-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-right: 14px;
  white-space: nowrap;
}

.member-brand-icon {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: linear-gradient(135deg, #1A1A1A, #4A4238);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 12px 28px rgba(0,0,0,0.18);
}

.member-brand span {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  color: var(--color-text-primary);
}

.member-nav-links {
  flex: 1;
  display: flex;
  justify-content: center;
  gap: 6px;
}

.member-nav-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 15px;
  border-radius: var(--radius-pill);
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-secondary);
  border: 1.5px solid transparent;
  transition: var(--transition-fast);
}

.member-nav-pill:hover,
.member-nav-pill.active {
  color: var(--color-text-primary);
  background: rgba(255,255,255,0.72);
  border-color: var(--color-border);
  box-shadow: 0 8px 24px rgba(0,0,0,0.06);
}

.member-user-wrap {
  position: relative;
}

.member-user-button {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 7px 13px 7px 7px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: rgba(255,255,255,0.72);
  cursor: pointer;
  font-family: var(--font-body);
  color: var(--color-text-primary);
  transition: var(--transition-fast);
}

.member-user-button:hover,
.member-user-button.open {
  background: #fff;
  box-shadow: 0 12px 28px rgba(0,0,0,0.08);
}

.member-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #1A1A1A;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
}

.member-dropdown {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 230px;
  overflow: hidden;
  background: rgba(255,255,255,0.98);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: 0 24px 70px rgba(0,0,0,0.16);
  z-index: 100;
}

.member-dropdown-head {
  padding: 15px 16px;
  border-bottom: 1px solid var(--color-border);
}

.member-dropdown-head strong {
  display: block;
  font-size: 14px;
  color: var(--color-text-primary);
}

.member-dropdown-head span {
  display: block;
  margin-top: 2px;
  font-size: 12px;
  color: var(--color-text-muted);
}

.member-dropdown-body {
  padding: 7px;
}

.member-menu-link,
.member-menu-button {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 10px 11px;
  border: none;
  border-radius: 12px;
  background: transparent;
  color: var(--color-text-secondary);
  font-family: var(--font-body);
  font-size: 14px;
  cursor: pointer;
  text-align: left;
  transition: var(--transition-fast);
}

.member-menu-link:hover,
.member-menu-button:hover {
  background: var(--color-bg-subtle);
  color: var(--color-text-primary);
}

.member-menu-button.danger {
  color: var(--color-danger);
}

.member-menu-button.danger:hover {
  background: var(--color-danger-bg);
}

.member-dropdown-line {
  height: 1px;
  background: var(--color-border);
  margin: 6px 0;
}

@media (max-width: 980px) {
  .member-nav-inner {
    gap: 10px;
  }

  .member-brand span {
    display: none;
  }

  .member-nav-links {
    overflow-x: auto;
    justify-content: flex-start;
    padding-bottom: 4px;
  }

  .member-nav-pill {
    white-space: nowrap;
  }
}

@media (max-width: 720px) {
  .member-nav {
    height: 106px;
  }

  .member-nav-inner {
    flex-wrap: wrap;
    align-content: center;
  }

  .member-nav-links {
    order: 3;
    width: 100%;
  }

  .member-main {
    padding-top: 106px;
  }

  .member-page {
    padding: 28px 18px 56px;
  }
}
`,ss=()=>{let{user:e}=Qa(),[t,n]=(0,S.useState)([]),[r,i]=(0,S.useState)([]),[a,o]=(0,S.useState)([]),[s,c]=(0,S.useState)(!0);(0,S.useEffect)(()=>{(async()=>{try{let[e,t,r]=await Promise.all([R.get(`/member/borrowed`),R.get(`/member/reservations`),R.get(`/member/fines`)]);n(e.data),i(t.data.filter(e=>e.Status===`Active`)),o(r.data.filter(e=>e.PaidStatus===`Unpaid`))}catch(e){console.error(e)}c(!1)})()},[]);let l=[{label:`Currently Borrowed`,value:t.length,icon:jo,to:`/member/borrowed`},{label:`Active Reservations`,value:r.length,icon:Ao,to:`/member/reservations`},{label:`Unpaid Fines`,value:a.length,icon:Eo,to:`/member/fines`}],u=[{to:`/`,icon:xo,label:`Browse Books`},{to:`/member/history`,icon:Do,label:`View History`},{to:`/member/reviews`,icon:bo,label:`My Reviews`},{to:`/member/profile`,icon:_o,label:`Edit Profile`}];return(0,z.jsxs)(`div`,{className:`member-page member-dashboard`,children:[(0,z.jsx)(`style`,{children:cs}),(0,z.jsxs)(`section`,{className:`dashboard-hero member-card`,children:[(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`p`,{className:`dashboard-kicker`,children:`Member Dashboard`}),(0,z.jsxs)(`h1`,{children:[`Welcome back, `,e?.firstName||`Reader`,`.`]}),(0,z.jsx)(`p`,{children:`Track your borrowed books, reservations, reviews, and fines from one calm workspace.`})]}),(0,z.jsxs)(j,{to:`/`,className:`dashboard-hero-action`,children:[`Explore Library`,(0,z.jsx)(Mo,{size:17})]})]}),(0,z.jsx)(`section`,{className:`stats-grid`,children:l.map(e=>{let t=e.icon;return(0,z.jsxs)(j,{to:e.to,className:`stat-card member-card`,children:[(0,z.jsx)(`div`,{className:`stat-icon`,children:(0,z.jsx)(t,{size:24})}),(0,z.jsx)(`div`,{className:`stat-value`,children:s?`-`:e.value}),(0,z.jsx)(`div`,{className:`stat-label`,children:e.label})]},e.label)})}),(0,z.jsxs)(`section`,{className:`borrowed-panel member-card`,children:[(0,z.jsxs)(`div`,{className:`panel-header`,children:[(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`p`,{className:`dashboard-kicker`,children:`Current Shelf`}),(0,z.jsx)(`h2`,{children:`Currently Borrowed`})]}),(0,z.jsxs)(j,{to:`/member/borrowed`,children:[`View all`,(0,z.jsx)(Mo,{size:15})]})]}),s?(0,z.jsx)(`p`,{className:`muted`,children:`Loading borrowed books...`}):t.length===0?(0,z.jsxs)(`div`,{className:`empty-borrowed`,children:[(0,z.jsx)(`div`,{children:(0,z.jsx)(jo,{size:26})}),(0,z.jsx)(`h3`,{children:`No books currently borrowed`}),(0,z.jsx)(`p`,{children:`Browse the library and bring your next read onto your shelf.`}),(0,z.jsx)(j,{to:`/`,className:`btn-primary small-action`,children:`Browse Books`})]}):(0,z.jsx)(`div`,{className:`table-wrapper polished-table`,children:(0,z.jsxs)(`table`,{className:`table`,children:[(0,z.jsx)(`thead`,{children:(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`th`,{children:`Title`}),(0,z.jsx)(`th`,{children:`Author`}),(0,z.jsx)(`th`,{children:`Due Date`}),(0,z.jsx)(`th`,{children:`Status`})]})}),(0,z.jsx)(`tbody`,{children:t.slice(0,3).map(e=>{let t=new Date(e.DueDate)<new Date;return(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`td`,{children:e.Title}),(0,z.jsx)(`td`,{children:e.Author}),(0,z.jsx)(`td`,{children:new Date(e.DueDate).toLocaleDateString()}),(0,z.jsx)(`td`,{children:(0,z.jsx)(`span`,{className:`member-warm-badge`,children:t?`Overdue`:`On Time`})})]},e.TransactionID)})})]})})]}),(0,z.jsx)(`section`,{className:`quick-grid`,children:u.map(e=>{let t=e.icon;return(0,z.jsxs)(j,{to:e.to,className:`quick-card member-card`,children:[(0,z.jsx)(`div`,{className:`quick-icon`,children:(0,z.jsx)(t,{size:22})}),(0,z.jsx)(`span`,{children:e.label}),(0,z.jsx)(Mo,{size:16})]},e.to)})})]})},cs=`
.member-dashboard {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.dashboard-hero {
  padding: 34px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  overflow: hidden;
  position: relative;
}

.dashboard-hero::after {
  content: "";
  position: absolute;
  width: 340px;
  height: 340px;
  right: -120px;
  top: -150px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(184,168,137,0.22), transparent 68%);
  pointer-events: none;
}

.dashboard-kicker {
  margin-bottom: 10px;
  font-size: 12px;
  font-weight: 800;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 1.8px;
}

.dashboard-hero h1 {
  max-width: 760px;
  margin-bottom: 10px;
  font-size: clamp(2.4rem, 5vw, 4.5rem);
  text-shadow:
    0 2px 0 rgba(255,255,255,0.9),
    0 20px 55px rgba(26,26,26,0.16);
}

.dashboard-hero p {
  max-width: 680px;
  font-size: 16px;
}

.dashboard-hero-action {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  padding: 12px 18px;
  border-radius: var(--radius-pill);
  background: #1A1A1A;
  color: #fff;
  font-weight: 700;
  box-shadow: 0 16px 34px rgba(0,0,0,0.17);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.stat-card {
  padding: 24px;
  min-height: 164px;
  text-align: left;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: var(--transition-normal);
}

.stat-card:hover,
.quick-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 24px 62px rgba(0,0,0,0.12);
}

.stat-icon,
.quick-icon {
  width: 48px;
  height: 48px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    linear-gradient(135deg, rgba(26,26,26,0.08), rgba(184,168,137,0.22));
  color: #3A3530;
  border: 1px solid rgba(184,168,137,0.28);
}

.stat-value {
  margin-top: 18px;
  font-family: var(--font-display);
  font-size: 2.4rem;
  font-weight: 700;
  color: var(--color-text-primary);
}

.stat-label {
  color: var(--color-text-secondary);
  font-size: 14px;
  font-weight: 700;
}

.borrowed-panel {
  padding: 28px;
}

.panel-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 22px;
}

.panel-header h2 {
  font-size: 1.8rem;
}

.panel-header a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--color-text-muted);
  font-weight: 700;
  font-size: 14px;
}

.panel-header a:hover {
  color: var(--color-text-primary);
}

.muted {
  color: var(--color-text-muted);
}

.empty-borrowed {
  text-align: center;
  padding: 34px 20px 28px;
}

.empty-borrowed > div {
  width: 58px;
  height: 58px;
  margin: 0 auto 16px;
  border-radius: 18px;
  background: linear-gradient(135deg, #1A1A1A, #6B5C49);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 18px 34px rgba(0,0,0,0.14);
}

.empty-borrowed h3 {
  margin-bottom: 8px;
}

.empty-borrowed p {
  margin-bottom: 18px;
}

.small-action {
  padding: 9px 18px;
}

.polished-table {
  border-radius: 18px;
  background: rgba(255,255,255,0.7);
}

.member-warm-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  font-size: 12px;
  font-weight: 700;
  background: rgba(184,168,137,0.18);
  color: #6B5C49;
  border: 1px solid rgba(184,168,137,0.28);
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.quick-card {
  min-height: 118px;
  padding: 20px;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 14px;
  color: var(--color-text-primary);
  transition: var(--transition-normal);
}

.quick-card span {
  font-weight: 700;
  color: var(--color-text-secondary);
}

@media (max-width: 980px) {
  .dashboard-hero {
    align-items: flex-start;
    flex-direction: column;
  }

  .stats-grid,
  .quick-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .stats-grid,
  .quick-grid {
    grid-template-columns: 1fr;
  }

  .dashboard-hero,
  .borrowed-panel {
    padding: 22px;
  }
}
`,ls=()=>{let{user:e}=Qa(),[t,n]=(0,S.useState)(null),[r,i]=(0,S.useState)({firstName:``,middleName:``,lastName:``,phone:``,email:``,password:``,confirm:``}),[a,o]=(0,S.useState)(null),[s,c]=(0,S.useState)(!0),[l,u]=(0,S.useState)(!1);return(0,S.useEffect)(()=>{R.get(`/member/profile`).then(e=>{let t=e.data;n(t),i({firstName:t.FirstName||``,middleName:t.MiddleName||``,lastName:t.LastName||``,phone:t.Phone||``,email:t.Email||``,password:``,confirm:``}),c(!1)})},[]),s?(0,z.jsx)(`div`,{className:`page-content`,style:{color:`var(--color-text-muted)`},children:`Loading profile...`}):(0,z.jsxs)(`div`,{className:`page-content animate-fadeInUp`,children:[(0,z.jsx)(`h1`,{style:{marginBottom:`8px`},children:`My Profile`}),(0,z.jsx)(`p`,{style:{marginBottom:`32px`},children:`Manage your account details`}),(0,z.jsx)(`div`,{style:{maxWidth:`560px`},children:(0,z.jsxs)(`div`,{className:`card`,children:[(0,z.jsxs)(`div`,{style:{textAlign:`center`,marginBottom:`28px`},children:[(0,z.jsxs)(`div`,{style:{width:`72px`,height:`72px`,background:`var(--color-accent)`,borderRadius:`50%`,display:`flex`,alignItems:`center`,justifyContent:`center`,color:`#fff`,fontSize:`24px`,fontWeight:`700`,margin:`0 auto 12px`},children:[t?.FirstName?.[0],t?.LastName?.[0]]}),(0,z.jsx)(`div`,{style:{fontWeight:`600`},children:t?.FullName}),(0,z.jsx)(`span`,{className:`badge badge-info`,style:{marginTop:`6px`},children:t?.UserType})]}),a&&(0,z.jsxs)(`div`,{style:{padding:`12px 16px`,borderRadius:`var(--radius-md)`,marginBottom:`20px`,background:a.type===`success`?`var(--color-success-bg)`:`var(--color-danger-bg)`,color:a.type===`success`?`var(--color-success)`:`var(--color-danger)`,fontSize:`14px`},children:[a.type===`success`?`✓`:`✗`,` `,a.text]}),(0,z.jsxs)(`form`,{onSubmit:async e=>{if(e.preventDefault(),r.password&&r.password!==r.confirm){o({type:`error`,text:`Passwords do not match.`});return}u(!0),o(null);try{let e={firstName:r.firstName,middleName:r.middleName||null,lastName:r.lastName,phone:r.phone,email:r.email};r.password&&(e.password=r.password),await R.patch(`/member/profile`,e),o({type:`success`,text:`Profile updated successfully!`}),i(e=>({...e,password:``,confirm:``}))}catch(e){o({type:`error`,text:e.response?.data?.error||`Update failed.`})}u(!1)},children:[(0,z.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`12px`,marginBottom:`12px`},children:[(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`label`,{style:us,children:`First Name`}),(0,z.jsx)(`input`,{className:`input-field`,style:{borderRadius:`var(--radius-md)`},value:r.firstName,onChange:e=>i({...r,firstName:e.target.value})})]}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`label`,{style:us,children:`Last Name`}),(0,z.jsx)(`input`,{className:`input-field`,style:{borderRadius:`var(--radius-md)`},value:r.lastName,onChange:e=>i({...r,lastName:e.target.value})})]})]}),(0,z.jsx)(ds,{label:`Middle Name (optional)`,value:r.middleName,onChange:e=>i({...r,middleName:e})}),(0,z.jsx)(ds,{label:`Email`,type:`email`,value:r.email,onChange:e=>i({...r,email:e})}),(0,z.jsx)(ds,{label:`Phone`,value:r.phone,onChange:e=>i({...r,phone:e})}),(0,z.jsxs)(`div`,{style:{borderTop:`1px solid var(--color-border)`,margin:`20px 0`,paddingTop:`20px`},children:[(0,z.jsx)(`p`,{style:{fontSize:`13px`,fontWeight:`600`,marginBottom:`12px`,color:`var(--color-text-secondary)`},children:`Change Password (leave blank to keep current)`}),(0,z.jsx)(ds,{label:`New Password`,type:`password`,value:r.password,onChange:e=>i({...r,password:e}),placeholder:`New password`}),(0,z.jsx)(ds,{label:`Confirm Password`,type:`password`,value:r.confirm,onChange:e=>i({...r,confirm:e}),placeholder:`Confirm new password`})]}),(0,z.jsx)(`button`,{type:`submit`,className:`btn-primary`,style:{width:`100%`,justifyContent:`center`},disabled:l,children:l?`Saving...`:`Save Changes`})]})]})})]})},us={display:`block`,fontSize:`13px`,fontWeight:`600`,color:`var(--color-text-secondary)`,marginBottom:`6px`},ds=({label:e,value:t,onChange:n,type:r=`text`,placeholder:i})=>(0,z.jsxs)(`div`,{style:{marginBottom:`12px`},children:[(0,z.jsx)(`label`,{style:us,children:e}),(0,z.jsx)(`input`,{type:r,className:`input-field`,style:{borderRadius:`var(--radius-md)`},value:t,onChange:e=>n(e.target.value),placeholder:i||e})]}),fs=()=>{let[e,t]=(0,S.useState)([]),[n,r]=(0,S.useState)(!0),[i,a]=(0,S.useState)(null),[o,s]=(0,S.useState)(null),c=async()=>{r(!0);try{t((await R.get(`/member/borrowed`)).data)}catch(e){console.error(e)}r(!1)};(0,S.useEffect)(()=>{c()},[]);let l=async e=>{s(e),a(null);try{await R.post(`/member/return`,{bookID:e}),a({type:`success`,text:`Book returned successfully!`}),c()}catch(e){a({type:`error`,text:e.response?.data?.error||`Return failed.`})}s(null)},u=async e=>{if(window.confirm(`Are you sure you want to report this book as lost? A fine will be applied.`)){s(e),a(null);try{await R.post(`/member/report-lost`,{bookID:e}),a({type:`success`,text:`Book reported as lost. A fine has been applied.`}),c()}catch(e){a({type:`error`,text:e.response?.data?.error||`Report failed.`})}s(null)}};return(0,z.jsxs)(`div`,{className:`member-page animate-fadeInUp`,children:[(0,z.jsx)(`style`,{children:ps}),(0,z.jsx)(`h1`,{style:{marginBottom:`8px`},children:`Borrowed Books`}),(0,z.jsx)(`p`,{style:{marginBottom:`28px`},children:`Books you currently have checked out`}),i&&(0,z.jsx)(`div`,{className:`member-alert ${i.type}`,children:i.text}),n?(0,z.jsx)(`p`,{style:{color:`var(--color-text-muted)`},children:`Loading borrowed books...`}):e.length===0?(0,z.jsxs)(`div`,{className:`member-card borrowed-empty`,children:[(0,z.jsx)(`div`,{className:`borrowed-empty-icon`,children:(0,z.jsx)(jo,{size:28})}),(0,z.jsx)(`h3`,{children:`No books borrowed`}),(0,z.jsx)(`p`,{children:`Browse the library to find your next read.`})]}):(0,z.jsx)(`div`,{className:`table-wrapper borrowed-table`,children:(0,z.jsxs)(`table`,{className:`table`,children:[(0,z.jsx)(`thead`,{children:(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`th`,{children:`Title`}),(0,z.jsx)(`th`,{children:`Author`}),(0,z.jsx)(`th`,{children:`Issue Date`}),(0,z.jsx)(`th`,{children:`Due Date`}),(0,z.jsx)(`th`,{children:`Status`}),(0,z.jsx)(`th`,{children:`Actions`})]})}),(0,z.jsx)(`tbody`,{children:e.map(e=>{let t=new Date(e.DueDate)<new Date(new Date().toDateString());return(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`td`,{style:{fontWeight:600,color:`var(--color-text-primary)`},children:e.Title}),(0,z.jsx)(`td`,{children:e.Author}),(0,z.jsx)(`td`,{children:new Date(e.IssueDate).toLocaleDateString()}),(0,z.jsx)(`td`,{children:new Date(e.DueDate).toLocaleDateString()}),(0,z.jsx)(`td`,{children:(0,z.jsx)(`span`,{className:`member-warm-badge`,children:t?`Overdue`:`On Time`})}),(0,z.jsx)(`td`,{children:(0,z.jsxs)(`div`,{style:{display:`flex`,gap:`8px`,flexWrap:`wrap`},children:[(0,z.jsx)(`button`,{onClick:()=>l(e.BookID),disabled:o===e.BookID,className:`btn-outline`,style:{padding:`6px 14px`,fontSize:`13px`},children:o===e.BookID?`...`:`Return`}),(0,z.jsx)(`button`,{onClick:()=>u(e.BookID),disabled:o===e.BookID,className:`btn-danger`,style:{padding:`6px 14px`,fontSize:`13px`},children:`Report Lost`})]})})]},e.TransactionID)})})]})})]})},ps=`
.borrowed-empty {
  min-height: 330px;
  padding: 60px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.borrowed-empty-icon {
  width: 62px;
  height: 62px;
  margin-bottom: 18px;
  border-radius: 19px;
  background: linear-gradient(135deg, #1A1A1A, #6B5C49);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 18px 34px rgba(0,0,0,0.14);
}

.borrowed-empty h3 {
  margin-bottom: 8px;
}

.borrowed-empty p {
  color: var(--color-text-secondary);
}

.borrowed-table {
  border-radius: 18px;
  background: rgba(255,255,255,0.72);
}

.member-alert {
  padding: 12px 16px;
  border-radius: var(--radius-md);
  margin-bottom: 20px;
  font-size: 14px;
  font-weight: 700;
}

.member-alert.success {
  background: rgba(184,168,137,0.18);
  color: #6B5C49;
  border: 1px solid rgba(184,168,137,0.28);
}

.member-alert.error {
  background: var(--color-danger-bg);
  color: var(--color-danger);
  border: 1px solid #FCA5A5;
}

.member-warm-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  font-size: 12px;
  font-weight: 700;
  background: rgba(184,168,137,0.18);
  color: #6B5C49;
  border: 1px solid rgba(184,168,137,0.28);
}
`,ms=()=>{let[e,t]=(0,S.useState)([]),[n,r]=(0,S.useState)(!0);return(0,S.useEffect)(()=>{R.get(`/member/history`).then(e=>t(e.data)).catch(e=>console.error(e)).finally(()=>r(!1))},[]),(0,z.jsxs)(`div`,{className:`member-page animate-fadeInUp`,children:[(0,z.jsx)(`style`,{children:hs}),(0,z.jsx)(`h1`,{style:{marginBottom:`8px`},children:`Borrowing History`}),(0,z.jsx)(`p`,{style:{marginBottom:`28px`},children:`Your complete borrowing record`}),n?(0,z.jsx)(`p`,{style:{color:`var(--color-text-muted)`},children:`Loading history...`}):e.length===0?(0,z.jsxs)(`div`,{className:`member-card member-empty`,children:[(0,z.jsx)(`div`,{className:`member-empty-icon`,children:(0,z.jsx)(Do,{size:28})}),(0,z.jsx)(`h3`,{children:`No history yet`}),(0,z.jsx)(`p`,{children:`Your borrowing history will appear here.`})]}):(0,z.jsx)(`div`,{className:`table-wrapper member-table`,children:(0,z.jsxs)(`table`,{className:`table`,children:[(0,z.jsx)(`thead`,{children:(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`th`,{children:`Title`}),(0,z.jsx)(`th`,{children:`Author`}),(0,z.jsx)(`th`,{children:`Issued`}),(0,z.jsx)(`th`,{children:`Due`}),(0,z.jsx)(`th`,{children:`Returned`}),(0,z.jsx)(`th`,{children:`Status`}),(0,z.jsx)(`th`,{children:`Fine`})]})}),(0,z.jsx)(`tbody`,{children:e.map(e=>(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`td`,{style:{fontWeight:600,color:`var(--color-text-primary)`},children:e.Title}),(0,z.jsx)(`td`,{children:e.Author}),(0,z.jsx)(`td`,{children:new Date(e.IssueDate).toLocaleDateString()}),(0,z.jsx)(`td`,{children:new Date(e.DueDate).toLocaleDateString()}),(0,z.jsx)(`td`,{children:e.ReturnDate?new Date(e.ReturnDate).toLocaleDateString():`-`}),(0,z.jsx)(`td`,{children:(0,z.jsx)(`span`,{className:`member-warm-badge`,children:e.Status})}),(0,z.jsx)(`td`,{children:e.FineAmount?`Rs. ${e.FineAmount} (${e.PaidStatus})`:`-`})]},e.TransactionID))})]})})]})},hs=`
.member-empty {
  min-height: 330px;
  padding: 60px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.member-empty-icon {
  width: 62px;
  height: 62px;
  margin-bottom: 18px;
  border-radius: 19px;
  background: linear-gradient(135deg, #1A1A1A, #6B5C49);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 18px 34px rgba(0,0,0,0.14);
}

.member-empty h3 {
  margin-bottom: 8px;
}

.member-empty p {
  color: var(--color-text-secondary);
}

.member-table {
  border-radius: 18px;
  background: rgba(255,255,255,0.72);
}

.member-warm-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  font-size: 12px;
  font-weight: 700;
  background: rgba(184,168,137,0.18);
  color: #6B5C49;
  border: 1px solid rgba(184,168,137,0.28);
}
`,gs=()=>{let[e,t]=(0,S.useState)([]),[n,r]=(0,S.useState)(!0),[i,a]=(0,S.useState)(null),[o,s]=(0,S.useState)(null),c=async()=>{try{t((await R.get(`/member/reservations`)).data)}catch(e){console.error(e)}r(!1)};(0,S.useEffect)(()=>{c()},[]);let l=async e=>{if(window.confirm(`Cancel this reservation?`)){s(e),a(null);try{await R.delete(`/member/reservations/${e}`),a({type:`success`,text:`Reservation cancelled.`}),c()}catch(e){a({type:`error`,text:e.response?.data?.error||`Could not cancel.`})}s(null)}};return(0,z.jsxs)(`div`,{className:`member-page animate-fadeInUp`,children:[(0,z.jsx)(`style`,{children:_s}),(0,z.jsx)(`h1`,{style:{marginBottom:`8px`},children:`My Reservations`}),(0,z.jsx)(`p`,{style:{marginBottom:`28px`},children:`Books you have reserved`}),i&&(0,z.jsx)(`div`,{className:`member-alert ${i.type}`,children:i.text}),n?(0,z.jsx)(`p`,{style:{color:`var(--color-text-muted)`},children:`Loading reservations...`}):e.length===0?(0,z.jsxs)(`div`,{className:`member-card member-empty`,children:[(0,z.jsx)(`div`,{className:`member-empty-icon`,children:(0,z.jsx)(Ao,{size:28})}),(0,z.jsx)(`h3`,{children:`No reservations`}),(0,z.jsx)(`p`,{children:`When a book is unavailable, reserve it to secure your spot.`})]}):(0,z.jsx)(`div`,{className:`table-wrapper member-table`,children:(0,z.jsxs)(`table`,{className:`table`,children:[(0,z.jsx)(`thead`,{children:(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`th`,{children:`Reservation ID`}),(0,z.jsx)(`th`,{children:`Book ID`}),(0,z.jsx)(`th`,{children:`Reserved On`}),(0,z.jsx)(`th`,{children:`Status`}),(0,z.jsx)(`th`,{children:`Action`})]})}),(0,z.jsx)(`tbody`,{children:e.map(e=>(0,z.jsxs)(`tr`,{children:[(0,z.jsxs)(`td`,{children:[`#`,e.ReservationID]}),(0,z.jsxs)(`td`,{style:{fontWeight:600,color:`var(--color-text-primary)`},children:[`Book #`,e.BookID]}),(0,z.jsx)(`td`,{children:new Date(e.ReservationDate).toLocaleDateString()}),(0,z.jsx)(`td`,{children:(0,z.jsx)(`span`,{className:`member-warm-badge`,children:e.Status})}),(0,z.jsx)(`td`,{children:e.Status===`Active`&&(0,z.jsx)(`button`,{onClick:()=>l(e.ReservationID),disabled:o===e.ReservationID,className:`btn-danger`,style:{padding:`6px 14px`,fontSize:`13px`},children:o===e.ReservationID?`Cancelling...`:`Cancel`})})]},e.ReservationID))})]})})]})},_s=`
.member-empty {
  min-height: 330px;
  padding: 60px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.member-empty-icon {
  width: 62px;
  height: 62px;
  margin-bottom: 18px;
  border-radius: 19px;
  background: linear-gradient(135deg, #1A1A1A, #6B5C49);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 18px 34px rgba(0,0,0,0.14);
}

.member-empty h3 {
  margin-bottom: 8px;
}

.member-empty p {
  color: var(--color-text-secondary);
}

.member-table {
  border-radius: 18px;
  background: rgba(255,255,255,0.72);
}

.member-alert {
  padding: 12px 16px;
  border-radius: var(--radius-md);
  margin-bottom: 20px;
  font-size: 14px;
  font-weight: 700;
}

.member-alert.success {
  background: rgba(184,168,137,0.18);
  color: #6B5C49;
  border: 1px solid rgba(184,168,137,0.28);
}

.member-alert.error {
  background: var(--color-danger-bg);
  color: var(--color-danger);
  border: 1px solid #FCA5A5;
}

.member-warm-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  font-size: 12px;
  font-weight: 700;
  background: rgba(184,168,137,0.18);
  color: #6B5C49;
  border: 1px solid rgba(184,168,137,0.28);
}
`,vs=()=>{let[e,t]=(0,S.useState)([]),[n,r]=(0,S.useState)(!0),[i,a]=(0,S.useState)(null);return(0,S.useEffect)(()=>{R.get(`/member/reviews`).then(e=>t(e.data)).catch(e=>{console.error(e),a(`Failed to load reviews.`)}).finally(()=>r(!1))},[]),(0,z.jsxs)(`div`,{className:`member-page animate-fadeInUp`,children:[(0,z.jsx)(`style`,{children:ys}),(0,z.jsx)(`h1`,{style:{marginBottom:`8px`},children:`My Reviews`}),(0,z.jsx)(`p`,{style:{marginBottom:`28px`},children:`Reviews you have written`}),i&&(0,z.jsx)(`div`,{className:`member-alert error`,children:i}),n?(0,z.jsx)(`p`,{style:{color:`var(--color-text-muted)`},children:`Loading reviews...`}):e.length===0?(0,z.jsxs)(`div`,{className:`member-card member-empty`,children:[(0,z.jsx)(`div`,{className:`member-empty-icon`,children:(0,z.jsx)(bo,{size:28})}),(0,z.jsx)(`h3`,{children:`No reviews yet`}),(0,z.jsx)(`p`,{children:`After returning a book, you can write a review from the book page.`})]}):(0,z.jsx)(`div`,{className:`review-list`,children:e.map(e=>(0,z.jsxs)(`div`,{className:`member-card review-card`,children:[(0,z.jsxs)(`div`,{className:`review-head`,children:[(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`h3`,{children:e.Title}),(0,z.jsx)(`p`,{children:new Date(e.ReviewDate).toLocaleDateString()})]}),(0,z.jsx)(Vo,{rating:e.Rating,size:16})]}),e.ReviewText&&(0,z.jsx)(`p`,{className:`review-text`,children:e.ReviewText})]},e.ReviewID))})]})},ys=`
.member-empty {
  min-height: 330px;
  padding: 60px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.member-empty-icon {
  width: 62px;
  height: 62px;
  margin-bottom: 18px;
  border-radius: 19px;
  background: linear-gradient(135deg, #1A1A1A, #6B5C49);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 18px 34px rgba(0,0,0,0.14);
}

.member-empty h3 {
  margin-bottom: 8px;
}

.member-empty p {
  color: var(--color-text-secondary);
}

.member-alert {
  padding: 12px 16px;
  border-radius: var(--radius-md);
  margin-bottom: 20px;
  font-size: 14px;
  font-weight: 700;
}

.member-alert.error {
  background: var(--color-danger-bg);
  color: var(--color-danger);
  border: 1px solid #FCA5A5;
}

.review-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.review-card {
  padding: 24px;
}

.review-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 12px;
}

.review-head h3 {
  margin-bottom: 4px;
}

.review-head p {
  font-size: 12px;
  color: var(--color-text-muted);
}

.review-text {
  color: var(--color-text-secondary);
  line-height: 1.7;
}
`,bs=()=>{let[e,t]=(0,S.useState)([]),[n,r]=(0,S.useState)(!0),[i,a]=(0,S.useState)(null);(0,S.useEffect)(()=>{R.get(`/member/fines`).then(e=>t(e.data)).catch(e=>{console.error(e),a(`Failed to load fines.`)}).finally(()=>r(!1))},[]);let o=e.filter(e=>e.PaidStatus===`Unpaid`).reduce((e,t)=>e+parseFloat(t.FineAmount||0),0);return(0,z.jsxs)(`div`,{className:`member-page animate-fadeInUp`,children:[(0,z.jsx)(`style`,{children:xs}),(0,z.jsx)(`h1`,{style:{marginBottom:`8px`},children:`My Fines`}),(0,z.jsx)(`p`,{style:{marginBottom:`28px`},children:`Outstanding and paid fines`}),i&&(0,z.jsx)(`div`,{className:`member-alert error`,children:i}),o>0&&(0,z.jsxs)(`div`,{className:`member-card fine-summary`,children:[(0,z.jsx)(`p`,{children:`Total Unpaid`}),(0,z.jsxs)(`h2`,{children:[`Rs. `,o.toFixed(2)]})]}),n?(0,z.jsx)(`p`,{style:{color:`var(--color-text-muted)`},children:`Loading fines...`}):e.length===0?(0,z.jsxs)(`div`,{className:`member-card member-empty`,children:[(0,z.jsx)(`div`,{className:`member-empty-icon`,children:(0,z.jsx)(Eo,{size:28})}),(0,z.jsx)(`h3`,{children:`No fines`}),(0,z.jsx)(`p`,{children:`You have no outstanding fines.`})]}):(0,z.jsx)(`div`,{className:`table-wrapper member-table`,children:(0,z.jsxs)(`table`,{className:`table`,children:[(0,z.jsx)(`thead`,{children:(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`th`,{children:`Type`}),(0,z.jsx)(`th`,{children:`Book`}),(0,z.jsx)(`th`,{children:`Amount`}),(0,z.jsx)(`th`,{children:`Status`})]})}),(0,z.jsx)(`tbody`,{children:e.map((e,t)=>(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`td`,{children:(0,z.jsx)(`span`,{className:`member-warm-badge`,children:e.FineType})}),(0,z.jsx)(`td`,{style:{fontWeight:600,color:`var(--color-text-primary)`},children:e.BookTitle}),(0,z.jsxs)(`td`,{children:[`Rs. `,parseFloat(e.FineAmount||0).toFixed(2)]}),(0,z.jsx)(`td`,{children:(0,z.jsx)(`span`,{className:`member-warm-badge`,children:e.PaidStatus})})]},e.FineID??t))})]})})]})},xs=`
.fine-summary {
  padding: 22px;
  margin-bottom: 24px;
}

.fine-summary p {
  font-size: 13px;
  color: var(--color-text-muted);
  margin-bottom: 4px;
}

.fine-summary h2 {
  font-size: 2rem;
}

.member-empty {
  min-height: 330px;
  padding: 60px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.member-empty-icon {
  width: 62px;
  height: 62px;
  margin-bottom: 18px;
  border-radius: 19px;
  background: linear-gradient(135deg, #1A1A1A, #6B5C49);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 18px 34px rgba(0,0,0,0.14);
}

.member-table {
  border-radius: 18px;
  background: rgba(255,255,255,0.72);
}

.member-alert {
  padding: 12px 16px;
  border-radius: var(--radius-md);
  margin-bottom: 20px;
  font-size: 14px;
  font-weight: 700;
}

.member-alert.error {
  background: var(--color-danger-bg);
  color: var(--color-danger);
  border: 1px solid #FCA5A5;
}

.member-warm-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  font-size: 12px;
  font-weight: 700;
  background: rgba(184,168,137,0.18);
  color: #6B5C49;
  border: 1px solid rgba(184,168,137,0.28);
}
`,Ss=({label:e,icon:t,isOpen:n,onToggle:r,active:i,items:a,onClose:o})=>(0,z.jsxs)(`div`,{className:`admin-dropdown-wrap`,children:[(0,z.jsxs)(`button`,{type:`button`,onClick:r,className:`admin-dropdown-trigger ${i?`active`:``} ${n?`open`:``}`,children:[(0,z.jsx)(t,{size:16}),e,(0,z.jsx)(Oo,{size:14})]}),n&&(0,z.jsx)(`div`,{className:`admin-dropdown-menu animate-slideDown`,children:a.map(e=>{let t=e.icon;return(0,z.jsxs)(j,{to:e.to,onClick:o,className:`admin-dropdown-link`,children:[(0,z.jsx)(t,{size:16}),e.label]},e.to)})})]}),Cs=({to:e,icon:t,children:n,active:r})=>(0,z.jsxs)(j,{to:e,className:`admin-nav-pill ${r?`active`:``}`,children:[(0,z.jsx)(t,{size:16}),n]}),ws=({isOpen:e,onToggle:t})=>{let[n,r]=(0,S.useState)(``),[i,a]=(0,S.useState)(null),[o,s]=(0,S.useState)(!1),[c,l]=(0,S.useState)(`borrow`),u={borrow:{label:`Borrow Book`,endpoint:`/member/borrow`},return:{label:`Return Book`,endpoint:`/member/return`},reserve:{label:`Reserve Book`,endpoint:`/member/reserve`}};return(0,z.jsxs)(`div`,{className:`admin-library-wrap`,children:[(0,z.jsxs)(`button`,{type:`button`,onClick:t,className:`admin-library-button`,children:[(0,z.jsx)(jo,{size:16}),`My Library`,(0,z.jsx)(Oo,{size:14})]}),e&&(0,z.jsxs)(`div`,{className:`admin-library-dropdown animate-slideDown`,children:[(0,z.jsx)(`h4`,{children:`My Library Activity`}),(0,z.jsx)(`p`,{children:`Borrow, return, or reserve books as your own admin account.`}),(0,z.jsx)(`div`,{className:`admin-library-tabs`,children:[`borrow`,`return`,`reserve`].map(e=>(0,z.jsx)(`button`,{type:`button`,onClick:()=>{l(e),a(null)},className:c===e?`active`:``,children:e},e))}),(0,z.jsxs)(`div`,{style:{marginBottom:`12px`},children:[(0,z.jsx)(`label`,{style:{display:`block`,marginBottom:`6px`,fontSize:`12px`,fontWeight:800,color:`var(--color-text-secondary)`},children:`Book ID`}),(0,z.jsx)(`input`,{type:`number`,placeholder:`Enter book ID...`,value:n,onChange:e=>{r(e.target.value),a(null)},className:`input-field`,style:{borderRadius:`var(--radius-md)`}})]}),(0,z.jsx)(`button`,{type:`button`,onClick:async()=>{if(n){s(!0),a(null);try{a({success:!0,message:(await R.post(u[c].endpoint,{bookID:parseInt(n,10)})).data.message})}catch(e){a({success:!1,message:e.response?.data?.error||`Something went wrong`})}s(!1)}},disabled:o||!n,className:`btn-primary`,style:{width:`100%`,justifyContent:`center`},children:o?`Processing...`:u[c].label}),i&&(0,z.jsx)(`div`,{className:`admin-library-result ${i.success?`success`:`error`}`,children:i.message})]})]})},Ts=({user:e,isOpen:t,onToggle:n,onClose:r,onLogout:i})=>{let a=`${e?.firstName?.[0]||``}${e?.lastName?.[0]||``}`||`A`;return(0,z.jsxs)(`div`,{className:`admin-user-wrap`,children:[(0,z.jsxs)(`button`,{type:`button`,onClick:n,className:`admin-user-button ${t?`open`:``}`,children:[(0,z.jsx)(`div`,{className:`admin-avatar`,children:a}),(0,z.jsx)(`span`,{children:e?.firstName||`Admin`}),(0,z.jsx)(Oo,{size:14})]}),t&&(0,z.jsxs)(`div`,{className:`admin-user-dropdown animate-slideDown`,children:[(0,z.jsxs)(`div`,{className:`admin-user-head`,children:[(0,z.jsx)(`small`,{children:`Signed in as Admin`}),(0,z.jsxs)(`strong`,{children:[e?.firstName,` `,e?.lastName]})]}),(0,z.jsxs)(`div`,{className:`admin-user-body`,children:[(0,z.jsxs)(j,{to:`/`,onClick:r,className:`admin-menu-link`,children:[(0,z.jsx)(Co,{size:16}),`View Public Site`]}),(0,z.jsx)(`div`,{className:`admin-dropdown-line`}),(0,z.jsxs)(`button`,{type:`button`,onClick:i,className:`admin-menu-button danger`,children:[(0,z.jsx)(So,{size:16}),`Sign Out`]})]})]})]})},Es=()=>{let{user:e,logout:t}=Qa(),n=ft(),r=lt(),[i,a]=(0,S.useState)(null),o=(0,S.useRef)(null);(0,S.useEffect)(()=>{let e=e=>{o.current&&!o.current.contains(e.target)&&a(null)};return document.addEventListener(`mousedown`,e),()=>document.removeEventListener(`mousedown`,e)},[]);let s=async()=>{await t(),n(`/`,{replace:!0})},c=e=>a(t=>t===e?null:e),l=e=>r.pathname.startsWith(e);return(0,z.jsx)(`nav`,{ref:o,className:`admin-nav`,children:(0,z.jsxs)(`div`,{className:`admin-nav-inner`,children:[(0,z.jsxs)(j,{to:`/admin/dashboard`,className:`admin-brand`,children:[(0,z.jsx)(`div`,{className:`admin-brand-icon`,children:(0,z.jsx)(jo,{size:20})}),(0,z.jsx)(`span`,{children:`The Iconic Library`})]}),(0,z.jsxs)(`div`,{className:`admin-nav-links`,children:[(0,z.jsx)(Cs,{to:`/admin/dashboard`,icon:wo,active:r.pathname===`/admin/dashboard`,children:`Dashboard`}),(0,z.jsx)(Ss,{label:`Books`,icon:U,isOpen:i===`books`,onToggle:()=>c(`books`),active:l(`/admin/books`)||l(`/admin/categories`),items:[{label:`Manage Books`,to:`/admin/books`,icon:jo},{label:`Manage Categories`,to:`/admin/categories`,icon:vo}],onClose:()=>a(null)}),(0,z.jsx)(Ss,{label:`Users`,icon:go,isOpen:i===`users`,onToggle:()=>c(`users`),active:l(`/admin/users`)||l(`/admin/overdue`),items:[{label:`Manage Users`,to:`/admin/users`,icon:go},{label:`Overdue Users`,to:`/admin/overdue`,icon:No}],onClose:()=>a(null)}),(0,z.jsx)(Cs,{to:`/admin/policies`,icon:To,active:l(`/admin/policies`),children:`Policies`}),(0,z.jsx)(Cs,{to:`/admin/monitoring`,icon:Fo,active:l(`/admin/monitoring`),children:`Monitoring`})]}),(0,z.jsx)(ws,{isOpen:i===`mylib`,onToggle:()=>c(`mylib`)}),(0,z.jsx)(Ts,{user:e,isOpen:i===`profile`,onToggle:()=>c(`profile`),onClose:()=>a(null),onLogout:s})]})})},Ds=()=>(0,z.jsxs)(`div`,{className:`admin-shell`,children:[(0,z.jsx)(`style`,{children:Os}),(0,z.jsxs)(`div`,{className:`admin-bg`,"aria-hidden":`true`,children:[(0,z.jsxs)(`div`,{className:`admin-orbit admin-orbit-large`,children:[(0,z.jsx)(`span`,{className:`admin-planet admin-planet-a`}),(0,z.jsx)(`span`,{className:`admin-planet admin-planet-b`})]}),(0,z.jsx)(`div`,{className:`admin-orbit admin-orbit-medium`,children:(0,z.jsx)(`span`,{className:`admin-planet admin-planet-c`})}),(0,z.jsx)(`div`,{className:`admin-orbit admin-orbit-small`,children:(0,z.jsx)(`span`,{className:`admin-planet admin-planet-d`})})]}),(0,z.jsx)(Es,{}),(0,z.jsx)(`main`,{className:`admin-main`,children:(0,z.jsx)(Vt,{})})]}),Os=`
.admin-shell {
  min-height: 100vh;
  position: relative;
  background:
    radial-gradient(circle at 10% 8%, rgba(255,255,255,0.92), transparent 26%),
    radial-gradient(circle at 88% 16%, rgba(184,168,137,0.24), transparent 30%),
    linear-gradient(145deg, #FAFAF8 0%, #EFEAE0 100%);
  overflow-x: hidden;
}

.admin-main {
  position: relative;
  z-index: 2;
  padding-top: var(--navbar-height);
}

.admin-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
}

.admin-orbit {
  position: absolute;
  border: 1.5px solid rgba(26,26,26,0.075);
  border-radius: 50%;
  box-shadow: inset 0 0 44px rgba(255,255,255,0.28);
  animation: adminOrbit linear infinite;
}

.admin-orbit-large {
  width: 560px;
  height: 560px;
  right: -150px;
  top: 82px;
  animation-duration: 36s;
}

.admin-orbit-medium {
  width: 410px;
  height: 410px;
  left: -140px;
  top: 210px;
  animation-duration: 29s;
  animation-direction: reverse;
}

.admin-orbit-small {
  width: 290px;
  height: 290px;
  right: 24%;
  bottom: -105px;
  animation-duration: 23s;
}

.admin-planet {
  position: absolute;
  display: block;
  border-radius: 999px;
  box-shadow: 0 18px 42px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.8);
}

.admin-planet-a {
  width: 30px;
  height: 30px;
  right: 62px;
  top: 154px;
  background: linear-gradient(135deg, #B8A889, #F8F6F0);
  opacity: 0.52;
}

.admin-planet-b {
  width: 14px;
  height: 14px;
  left: 90px;
  bottom: 92px;
  background: linear-gradient(135deg, #1A1A1A, #776A58);
  opacity: 0.32;
}

.admin-planet-c {
  width: 22px;
  height: 22px;
  left: 58px;
  top: 88px;
  background: linear-gradient(135deg, #3A3530, #A79A83);
  opacity: 0.38;
}

.admin-planet-d {
  width: 18px;
  height: 18px;
  right: 38px;
  bottom: 44px;
  background: linear-gradient(135deg, #FFFFFF, #9A8B73);
  opacity: 0.52;
}

@keyframes adminOrbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.admin-page,
.admin-shell .page-content {
  max-width: 1240px;
  margin: 0 auto;
  padding: 42px 28px 70px;
}

.admin-card,
.admin-shell .card {
  background: rgba(255,255,255,0.82);
  border: 1px solid rgba(232,230,224,0.95);
  border-radius: 22px;
  box-shadow:
    0 18px 48px rgba(0,0,0,0.08),
    inset 0 1px 0 rgba(255,255,255,0.9);
  backdrop-filter: blur(16px);
}

.admin-shell .card:hover {
  box-shadow:
    0 24px 62px rgba(0,0,0,0.11),
    inset 0 1px 0 rgba(255,255,255,0.9);
}

.admin-shell .table-wrapper {
  border-radius: 18px;
  background: rgba(255,255,255,0.72);
}

.admin-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--navbar-height);
  z-index: 1000;
  background: rgba(250,250,248,0.88);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(232,230,224,0.88);
}

.admin-nav-inner {
  max-width: 1320px;
  height: 100%;
  margin: 0 auto;
  padding: 0 28px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.admin-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-right: 12px;
  white-space: nowrap;
}

.admin-brand-icon {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: linear-gradient(135deg, #1A1A1A, #4A4238);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 12px 28px rgba(0,0,0,0.18);
}

.admin-brand span {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  color: var(--color-text-primary);
}

.admin-nav-links {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.admin-nav-pill,
.admin-dropdown-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  border-radius: var(--radius-pill);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text-secondary);
  border: 1.5px solid transparent;
  background: transparent;
  cursor: pointer;
  transition: var(--transition-fast);
  white-space: nowrap;
}

.admin-nav-pill:hover,
.admin-nav-pill.active,
.admin-dropdown-trigger:hover,
.admin-dropdown-trigger.active,
.admin-dropdown-trigger.open {
  color: var(--color-text-primary);
  background: rgba(255,255,255,0.72);
  border-color: var(--color-border);
  box-shadow: 0 8px 24px rgba(0,0,0,0.06);
}

.admin-dropdown-wrap,
.admin-user-wrap,
.admin-library-wrap {
  position: relative;
}

.admin-dropdown-menu,
.admin-user-dropdown,
.admin-library-dropdown {
  position: absolute;
  top: calc(100% + 10px);
  background: rgba(255,255,255,0.98);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: 0 24px 70px rgba(0,0,0,0.16);
  z-index: 100;
}

.admin-dropdown-menu {
  left: 0;
  min-width: 230px;
  padding: 7px;
}

.admin-dropdown-link,
.admin-menu-link,
.admin-menu-button {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 10px 11px;
  border: none;
  border-radius: 12px;
  background: transparent;
  color: var(--color-text-secondary);
  font-family: var(--font-body);
  font-size: 14px;
  cursor: pointer;
  text-align: left;
  transition: var(--transition-fast);
}

.admin-dropdown-link:hover,
.admin-menu-link:hover,
.admin-menu-button:hover {
  background: var(--color-bg-subtle);
  color: var(--color-text-primary);
}

.admin-library-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 42px;
  padding: 0 16px;
  border: none;
  border-radius: var(--radius-pill);
  background: linear-gradient(135deg, #1A1A1A, #4A4238);
  color: #fff;
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 14px 32px rgba(0,0,0,0.15);
}

.admin-library-dropdown {
  right: 0;
  width: 320px;
  padding: 20px;
}

.admin-library-dropdown h4 {
  margin-bottom: 4px;
  font-family: var(--font-display);
  font-size: 1.25rem;
}

.admin-library-dropdown p {
  margin-bottom: 16px;
  font-size: 12px;
  color: var(--color-text-muted);
}

.admin-library-tabs {
  display: flex;
  gap: 4px;
  background: var(--color-bg-subtle);
  border-radius: var(--radius-pill);
  padding: 4px;
  margin-bottom: 16px;
}

.admin-library-tabs button {
  flex: 1;
  border: none;
  border-radius: var(--radius-pill);
  padding: 7px 0;
  background: transparent;
  color: var(--color-text-muted);
  font-family: var(--font-body);
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
  text-transform: capitalize;
}

.admin-library-tabs button.active {
  background: #fff;
  color: var(--color-text-primary);
  box-shadow: var(--shadow-sm);
}

.admin-library-result {
  margin-top: 12px;
  padding: 10px 14px;
  border-radius: var(--radius-md);
  font-size: 13px;
  font-weight: 700;
}

.admin-library-result.success {
  background: var(--color-success-bg);
  color: var(--color-success);
}

.admin-library-result.error {
  background: var(--color-danger-bg);
  color: var(--color-danger);
}

.admin-user-button {
  display: flex;
  align-items: center;
  gap: 9px;
  height: 42px;
  padding: 6px 13px 6px 6px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: rgba(255,255,255,0.72);
  color: var(--color-text-primary);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition-fast);
}

.admin-user-button:hover,
.admin-user-button.open {
  background: #fff;
  box-shadow: 0 12px 28px rgba(0,0,0,0.08);
}

.admin-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #1A1A1A;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
}

.admin-user-dropdown {
  right: 0;
  width: 230px;
  overflow: hidden;
}

.admin-user-head {
  padding: 15px 16px;
  border-bottom: 1px solid var(--color-border);
}

.admin-user-head small {
  display: block;
  color: var(--color-text-muted);
  font-size: 12px;
}

.admin-user-head strong {
  display: block;
  margin-top: 2px;
  font-size: 14px;
  color: var(--color-text-primary);
}

.admin-user-body {
  padding: 7px;
}

.admin-menu-button.danger {
  color: var(--color-danger);
}

.admin-menu-button.danger:hover {
  background: var(--color-danger-bg);
}

.admin-dropdown-line {
  height: 1px;
  background: var(--color-border);
  margin: 6px 0;
}

@media (max-width: 1120px) {
  .admin-brand span {
    display: none;
  }

  .admin-nav-links {
    overflow-x: auto;
    padding-bottom: 4px;
  }
}

@media (max-width: 760px) {
  .admin-nav {
    height: 112px;
  }

  .admin-nav-inner {
    flex-wrap: wrap;
    align-content: center;
  }

  .admin-nav-links {
    order: 3;
    width: 100%;
  }

  .admin-main {
    padding-top: 112px;
  }

  .admin-page,
  .admin-shell .page-content {
    padding: 28px 18px 56px;
  }
}
`,ks=()=>{let{user:e}=Qa(),[t,n]=(0,S.useState)([]),[r,i]=(0,S.useState)([]),[a,o]=(0,S.useState)([]),[s,c]=(0,S.useState)(!0);(0,S.useEffect)(()=>{(async()=>{try{let[e,t,r]=await Promise.all([R.get(`/admin/users/overdue`),R.get(`/admin/reservations`),R.get(`/admin/fines`)]);n(e.data),i(t.data),o(r.data)}catch(e){console.error(e)}c(!1)})()},[]);let l=a.filter(e=>e.PaidStatus===`Unpaid`).reduce((e,t)=>e+parseFloat(t.FineAmount||0),0),u=[{to:`/admin/books`,icon:jo,label:`Manage Books`},{to:`/admin/categories`,icon:vo,label:`Categories`},{to:`/admin/policies`,icon:To,label:`Policies`},{to:`/admin/users`,icon:go,label:`Manage Users`},{to:`/admin/overdue`,icon:No,label:`Overdue Users`},{to:`/admin/reservations`,icon:Ao,label:`Reservations`},{to:`/admin/fines`,icon:Eo,label:`Fines`},{to:`/`,icon:Co,label:`Public Site`}];return(0,z.jsxs)(`div`,{className:`admin-page admin-dashboard`,children:[(0,z.jsx)(`style`,{children:As}),(0,z.jsxs)(`section`,{className:`admin-hero admin-card`,children:[(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`p`,{className:`admin-kicker`,children:`Admin Command Center`}),(0,z.jsxs)(`h1`,{children:[`Welcome back, `,e?.firstName||`Admin`,`.`]}),(0,z.jsx)(`p`,{children:`Manage books, members, policies, reservations, overdue activity, and fines from one polished control surface.`})]}),(0,z.jsxs)(`div`,{className:`admin-hero-summary`,children:[(0,z.jsxs)(`span`,{children:[s?`-`:t.length,` overdue`]}),(0,z.jsxs)(`span`,{children:[s?`-`:r.length,` reservations`]}),(0,z.jsxs)(`span`,{children:[`Rs. `,s?`-`:l.toFixed(0),` unpaid`]})]})]}),(0,z.jsx)(`section`,{className:`admin-quick-grid`,children:u.map(e=>{let t=e.icon;return(0,z.jsxs)(j,{to:e.to,className:`admin-quick-card admin-card`,children:[(0,z.jsx)(`div`,{className:`admin-quick-icon`,children:(0,z.jsx)(t,{size:22})}),(0,z.jsx)(`span`,{children:e.label}),(0,z.jsx)(Mo,{size:17})]},e.to+e.label)})}),(0,z.jsxs)(`section`,{className:`admin-overdue-panel admin-card`,children:[(0,z.jsxs)(`div`,{className:`admin-panel-header`,children:[(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`p`,{className:`admin-kicker`,children:`Monitoring Preview`}),(0,z.jsx)(`h2`,{children:`Overdue Users`})]}),(0,z.jsxs)(j,{to:`/admin/overdue`,children:[`View all`,(0,z.jsx)(Mo,{size:15})]})]}),s?(0,z.jsx)(`p`,{className:`admin-muted`,children:`Loading overdue users...`}):t.length===0?(0,z.jsxs)(`div`,{className:`admin-empty-state`,children:[(0,z.jsx)(`div`,{children:(0,z.jsx)(No,{size:25})}),(0,z.jsx)(`h3`,{children:`No overdue books`}),(0,z.jsx)(`p`,{children:`All borrowed books are currently on track.`})]}):(0,z.jsx)(`div`,{className:`table-wrapper admin-polished-table`,children:(0,z.jsxs)(`table`,{className:`table`,children:[(0,z.jsx)(`thead`,{children:(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`th`,{children:`Name`}),(0,z.jsx)(`th`,{children:`Book`}),(0,z.jsx)(`th`,{children:`Due Date`}),(0,z.jsx)(`th`,{children:`Days Overdue`})]})}),(0,z.jsx)(`tbody`,{children:t.slice(0,5).map((e,t)=>(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`td`,{style:{fontWeight:600,color:`var(--color-text-primary)`},children:e.FullName}),(0,z.jsx)(`td`,{children:e.OverdueBook}),(0,z.jsx)(`td`,{children:new Date(e.DueDate).toLocaleDateString()}),(0,z.jsx)(`td`,{children:(0,z.jsxs)(`span`,{className:`admin-warm-badge`,children:[e.DaysOverdue,` days`]})})]},t))})]})})]})]})},As=`
.admin-dashboard {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.admin-hero {
  position: relative;
  overflow: hidden;
  padding: 34px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
}

.admin-hero::after {
  content: "";
  position: absolute;
  width: 360px;
  height: 360px;
  right: -125px;
  top: -155px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(184,168,137,0.24), transparent 68%);
  pointer-events: none;
}

.admin-kicker {
  margin-bottom: 10px;
  font-size: 12px;
  font-weight: 800;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 1.8px;
}

.admin-hero h1 {
  max-width: 820px;
  margin-bottom: 10px;
  font-size: clamp(2.4rem, 5vw, 4.5rem);
  text-shadow:
    0 2px 0 rgba(255,255,255,0.9),
    0 20px 55px rgba(26,26,26,0.16);
}

.admin-hero p {
  max-width: 760px;
  font-size: 16px;
}

.admin-hero-summary {
  position: relative;
  z-index: 1;
  min-width: 240px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px;
  border-radius: 20px;
  background: rgba(255,255,255,0.58);
  border: 1px solid rgba(232,230,224,0.95);
  box-shadow: 0 16px 42px rgba(0,0,0,0.07);
}

.admin-hero-summary span {
  font-size: 13px;
  font-weight: 800;
  color: var(--color-text-secondary);
}

.admin-quick-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.admin-quick-card {
  min-height: 124px;
  padding: 20px;
  display: grid;
  grid-template-columns: 1fr auto;
  align-content: space-between;
  gap: 12px;
  color: var(--color-text-primary);
  transition: var(--transition-normal);
}

.admin-quick-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 24px 62px rgba(0,0,0,0.12);
}

.admin-quick-icon {
  grid-column: 1 / -1;
  width: 48px;
  height: 48px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    linear-gradient(135deg, rgba(26,26,26,0.08), rgba(184,168,137,0.22));
  color: #3A3530;
  border: 1px solid rgba(184,168,137,0.28);
}

.admin-quick-card span {
  font-weight: 800;
  color: var(--color-text-secondary);
}

.admin-overdue-panel {
  padding: 28px;
}

.admin-panel-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 22px;
}

.admin-panel-header h2 {
  font-size: 1.8rem;
}

.admin-panel-header a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--color-text-muted);
  font-weight: 800;
  font-size: 14px;
}

.admin-panel-header a:hover {
  color: var(--color-text-primary);
}

.admin-muted {
  color: var(--color-text-muted);
}

.admin-empty-state {
  text-align: center;
  padding: 34px 20px 28px;
}

.admin-empty-state > div {
  width: 58px;
  height: 58px;
  margin: 0 auto 16px;
  border-radius: 18px;
  background: linear-gradient(135deg, #1A1A1A, #6B5C49);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 18px 34px rgba(0,0,0,0.14);
}

.admin-empty-state h3 {
  margin-bottom: 8px;
}

.admin-polished-table {
  border-radius: 18px;
  background: rgba(255,255,255,0.7);
}

.admin-warm-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  font-size: 12px;
  font-weight: 700;
  background: rgba(184,168,137,0.18);
  color: #6B5C49;
  border: 1px solid rgba(184,168,137,0.28);
}

@media (max-width: 1120px) {
  .admin-quick-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .admin-hero {
    align-items: flex-start;
    flex-direction: column;
  }
}

@media (max-width: 760px) {
  .admin-quick-grid {
    grid-template-columns: 1fr;
  }

  .admin-hero,
  .admin-overdue-panel {
    padding: 22px;
  }

  .admin-hero-summary {
    width: 100%;
  }
}
`,js={title:``,ISBN:``,author:``,categoryID:``,totalCopies:``},Ms={title:``,author:``,categoryID:``,totalCopies:``},Ns=()=>{let[e,t]=(0,S.useState)([]),[n,r]=(0,S.useState)([]),[i,a]=(0,S.useState)(!0),[o,s]=(0,S.useState)(null),[c,l]=(0,S.useState)(js),[u,d]=(0,S.useState)(!1),[f,p]=(0,S.useState)(!1),[m,h]=(0,S.useState)(null),[g,_]=(0,S.useState)(Ms),[v,y]=(0,S.useState)(!1),b=async()=>{a(!0);try{let[e,n]=await Promise.all([R.get(`/books`),R.get(`/books/categories/all`)]);t(e.data),r(n.data)}catch(e){console.error(e),s({type:`error`,text:`Failed to load books.`})}a(!1)};(0,S.useEffect)(()=>{b()},[]);let x=async e=>{e.preventDefault(),p(!0),s(null);try{await R.post(`/admin/books`,{title:c.title,ISBN:c.ISBN,author:c.author,categoryID:parseInt(c.categoryID,10),totalCopies:parseInt(c.totalCopies,10)}),s({type:`success`,text:`Book added successfully!`}),l(js),d(!1),b()}catch(e){s({type:`error`,text:e.response?.data?.error||`Failed to add book.`})}p(!1)},C=e=>{if(e.CategoryID)return String(e.CategoryID);let t=n.find(t=>t.CategoryName===e.CategoryName);return t?String(t.CategoryID):``},w=e=>{s(null),d(!1),h(e),_({title:e.Title||``,author:e.Author||``,categoryID:C(e),totalCopies:String(e.TotalCopies??``)})},ee=()=>{h(null),_(Ms)};return(0,z.jsxs)(`div`,{className:`page-content animate-fadeInUp`,children:[(0,z.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,marginBottom:`28px`},children:[(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`h1`,{style:{marginBottom:`4px`},children:`Manage Books`}),(0,z.jsx)(`p`,{children:`Add and manage library books`})]}),(0,z.jsx)(`button`,{onClick:()=>{d(!u),ee()},className:`btn-primary`,children:u?`Cancel`:`+ Add Book`})]}),o&&(0,z.jsx)(`div`,{style:{padding:`12px 16px`,borderRadius:`var(--radius-md)`,marginBottom:`20px`,background:o.type===`success`?`var(--color-success-bg)`:`var(--color-danger-bg)`,color:o.type===`success`?`var(--color-success)`:`var(--color-danger)`,fontSize:`14px`},children:o.text}),u&&(0,z.jsxs)(`div`,{className:`card animate-fadeInUp`,style:{marginBottom:`24px`},children:[(0,z.jsx)(`h3`,{style:{marginBottom:`20px`},children:`Add New Book`}),(0,z.jsxs)(`form`,{onSubmit:x,children:[(0,z.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`12px`,marginBottom:`12px`},children:[(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`label`,{style:Ps,children:`Title *`}),(0,z.jsx)(`input`,{required:!0,className:`input-field`,style:{borderRadius:`var(--radius-md)`},value:c.title,onChange:e=>l({...c,title:e.target.value}),placeholder:`Book title`})]}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`label`,{style:Ps,children:`ISBN *`}),(0,z.jsx)(`input`,{required:!0,className:`input-field`,style:{borderRadius:`var(--radius-md)`},value:c.ISBN,onChange:e=>l({...c,ISBN:e.target.value}),placeholder:`10 or 13 digit ISBN`})]}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`label`,{style:Ps,children:`Author *`}),(0,z.jsx)(`input`,{required:!0,className:`input-field`,style:{borderRadius:`var(--radius-md)`},value:c.author,onChange:e=>l({...c,author:e.target.value}),placeholder:`Author name`})]}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`label`,{style:Ps,children:`Category *`}),(0,z.jsxs)(`select`,{required:!0,className:`select-field`,style:{borderRadius:`var(--radius-md)`},value:c.categoryID,onChange:e=>l({...c,categoryID:e.target.value}),children:[(0,z.jsx)(`option`,{value:``,children:`Select category`}),n.map(e=>(0,z.jsx)(`option`,{value:e.CategoryID,children:e.CategoryName},e.CategoryID))]})]}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`label`,{style:Ps,children:`Total Copies *`}),(0,z.jsx)(`input`,{required:!0,type:`number`,min:`1`,className:`input-field`,style:{borderRadius:`var(--radius-md)`},value:c.totalCopies,onChange:e=>l({...c,totalCopies:e.target.value}),placeholder:`Number of copies`})]})]}),(0,z.jsx)(`button`,{type:`submit`,className:`btn-primary`,disabled:f,children:f?`Adding...`:`Add Book`})]})]}),m&&(0,z.jsxs)(`div`,{className:`card animate-fadeInUp`,style:{marginBottom:`24px`},children:[(0,z.jsx)(`h3`,{style:{marginBottom:`20px`},children:`Update Book`}),(0,z.jsxs)(`form`,{onSubmit:async e=>{if(e.preventDefault(),!m)return;let t=parseInt(g.totalCopies,10),n=Number(m.TotalCopies);y(!0),s(null);try{await R.patch(`/admin/books/${m.BookID}`,{title:g.title,author:g.author,categoryID:g.categoryID?parseInt(g.categoryID,10):null}),!Number.isNaN(t)&&t!==n&&await R.patch(`/admin/books/${m.BookID}/copies`,{totalCopies:t}),s({type:`success`,text:`Book updated successfully!`}),ee(),b()}catch(e){s({type:`error`,text:e.response?.data?.error||`Update failed.`})}y(!1)},children:[(0,z.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`12px`,marginBottom:`12px`},children:[(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`label`,{style:Ps,children:`Title *`}),(0,z.jsx)(`input`,{required:!0,className:`input-field`,style:{borderRadius:`var(--radius-md)`},value:g.title,onChange:e=>_({...g,title:e.target.value}),placeholder:`Book title`})]}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`label`,{style:Ps,children:`Author *`}),(0,z.jsx)(`input`,{required:!0,className:`input-field`,style:{borderRadius:`var(--radius-md)`},value:g.author,onChange:e=>_({...g,author:e.target.value}),placeholder:`Author name`})]}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`label`,{style:Ps,children:`Category *`}),(0,z.jsxs)(`select`,{required:!0,className:`select-field`,style:{borderRadius:`var(--radius-md)`},value:g.categoryID,onChange:e=>_({...g,categoryID:e.target.value}),children:[(0,z.jsx)(`option`,{value:``,children:`Select category`}),n.map(e=>(0,z.jsx)(`option`,{value:e.CategoryID,children:e.CategoryName},e.CategoryID))]})]}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`label`,{style:Ps,children:`Total Copies *`}),(0,z.jsx)(`input`,{required:!0,type:`number`,min:`1`,className:`input-field`,style:{borderRadius:`var(--radius-md)`},value:g.totalCopies,onChange:e=>_({...g,totalCopies:e.target.value}),placeholder:`Number of copies`})]})]}),(0,z.jsxs)(`div`,{style:{display:`flex`,gap:`10px`,alignItems:`center`},children:[(0,z.jsx)(`button`,{type:`submit`,className:`btn-primary`,disabled:v,children:v?`Updating...`:`Save Changes`}),(0,z.jsx)(`button`,{type:`button`,onClick:ee,className:`btn-outline`,disabled:v,children:`Cancel`})]})]})]}),i?(0,z.jsx)(`p`,{style:{color:`var(--color-text-muted)`},children:`Loading books...`}):e.length===0?(0,z.jsx)(`div`,{className:`card`,style:{textAlign:`center`,padding:`40px`},children:(0,z.jsx)(`p`,{children:`No books found. Add your first book above.`})}):(0,z.jsx)(`div`,{className:`table-wrapper`,children:(0,z.jsxs)(`table`,{className:`table`,children:[(0,z.jsx)(`thead`,{children:(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`th`,{children:`Title`}),(0,z.jsx)(`th`,{children:`Author`}),(0,z.jsx)(`th`,{children:`Category`}),(0,z.jsx)(`th`,{children:`Borrowable`}),(0,z.jsx)(`th`,{children:`Total`}),(0,z.jsx)(`th`,{children:`Available`}),(0,z.jsx)(`th`,{children:`Action`})]})}),(0,z.jsx)(`tbody`,{children:e.map(e=>(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`td`,{style:{fontWeight:`500`,color:`var(--color-text-primary)`},children:e.Title}),(0,z.jsx)(`td`,{children:e.Author}),(0,z.jsx)(`td`,{children:(0,z.jsx)(`span`,{className:`badge badge-neutral`,children:e.CategoryName})}),(0,z.jsx)(`td`,{children:(0,z.jsx)(`span`,{className:`badge ${e.IsBorrowable===1||e.IsBorrowable===!0?`badge-success`:`badge-warning`}`,children:e.IsBorrowable===1||e.IsBorrowable===!0?`Yes`:`No`})}),(0,z.jsx)(`td`,{children:e.TotalCopies}),(0,z.jsx)(`td`,{children:(0,z.jsx)(`span`,{className:`badge ${e.AvailableCopies>0?`badge-success`:`badge-danger`}`,children:e.AvailableCopies})}),(0,z.jsx)(`td`,{children:(0,z.jsx)(`button`,{onClick:()=>w(e),className:`btn-outline`,style:{padding:`6px 12px`,fontSize:`13px`,whiteSpace:`nowrap`},children:`Update`})})]},e.BookID))})]})})]})},Ps={display:`block`,fontSize:`13px`,fontWeight:`600`,color:`var(--color-text-secondary)`,marginBottom:`6px`},Fs=()=>{let[e,t]=(0,S.useState)([]),[n,r]=(0,S.useState)(!0),[i,a]=(0,S.useState)(null),[o,s]=(0,S.useState)({categoryName:``,isBorrowable:!0}),[c,l]=(0,S.useState)(!1),[u,d]=(0,S.useState)(!1),f=async()=>{try{t((await R.get(`/books/categories/all`)).data)}catch(e){console.error(e)}r(!1)};return(0,S.useEffect)(()=>{f()},[]),(0,z.jsxs)(`div`,{className:`page-content animate-fadeInUp`,children:[(0,z.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,marginBottom:`28px`},children:[(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`h1`,{style:{marginBottom:`4px`},children:`Manage Categories`}),(0,z.jsx)(`p`,{children:`Add and manage book categories`})]}),(0,z.jsx)(`button`,{onClick:()=>l(!c),className:`btn-primary`,children:c?`Cancel`:`+ Add Category`})]}),i&&(0,z.jsxs)(`div`,{style:{padding:`12px 16px`,borderRadius:`var(--radius-md)`,marginBottom:`20px`,background:i.type===`success`?`var(--color-success-bg)`:`var(--color-danger-bg)`,color:i.type===`success`?`var(--color-success)`:`var(--color-danger)`,fontSize:`14px`},children:[i.type===`success`?`✓`:`✗`,` `,i.text]}),c&&(0,z.jsxs)(`div`,{className:`card animate-fadeInUp`,style:{marginBottom:`24px`,maxWidth:`440px`},children:[(0,z.jsx)(`h3`,{style:{marginBottom:`16px`},children:`Add New Category`}),(0,z.jsxs)(`form`,{onSubmit:async e=>{e.preventDefault(),d(!0),a(null);try{await R.post(`/admin/categories`,{categoryName:o.categoryName,isBorrowable:o.isBorrowable}),a({type:`success`,text:`Category added!`}),s({categoryName:``,isBorrowable:!0}),l(!1),f()}catch(e){a({type:`error`,text:e.response?.data?.error||`Failed.`})}d(!1)},children:[(0,z.jsxs)(`div`,{style:{marginBottom:`12px`},children:[(0,z.jsx)(`label`,{style:Is,children:`Category Name *`}),(0,z.jsx)(`input`,{required:!0,className:`input-field`,style:{borderRadius:`var(--radius-md)`},value:o.categoryName,onChange:e=>s({...o,categoryName:e.target.value}),placeholder:`e.g. Biography`})]}),(0,z.jsx)(`div`,{style:{marginBottom:`20px`},children:(0,z.jsxs)(`label`,{style:{display:`flex`,alignItems:`center`,gap:`10px`,cursor:`pointer`,fontSize:`14px`,fontWeight:`500`},children:[(0,z.jsx)(`input`,{type:`checkbox`,checked:o.isBorrowable,onChange:e=>s({...o,isBorrowable:e.target.checked})}),`Borrowable (members can borrow books in this category)`]})}),(0,z.jsx)(`button`,{type:`submit`,className:`btn-primary`,disabled:u,children:u?`Adding...`:`Add Category`})]})]}),n?(0,z.jsx)(`p`,{style:{color:`var(--color-text-muted)`},children:`Loading...`}):(0,z.jsx)(`div`,{className:`table-wrapper`,children:(0,z.jsxs)(`table`,{className:`table`,children:[(0,z.jsx)(`thead`,{children:(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`th`,{children:`Category`}),(0,z.jsx)(`th`,{children:`Borrowable`}),(0,z.jsx)(`th`,{children:`Total Books`})]})}),(0,z.jsx)(`tbody`,{children:e.map(e=>(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`td`,{style:{fontWeight:`500`,color:`var(--color-text-primary)`},children:e.CategoryName}),(0,z.jsx)(`td`,{children:(0,z.jsx)(`span`,{className:`badge ${e.IsBorrowable===`Yes`?`badge-success`:`badge-warning`}`,children:e.IsBorrowable})}),(0,z.jsx)(`td`,{children:e.TotalBooks})]},e.CategoryID))})]})})]})},Is={display:`block`,fontSize:`13px`,fontWeight:`600`,color:`var(--color-text-secondary)`,marginBottom:`6px`},Ls=()=>{let[e,t]=(0,S.useState)(null),[n,r]=(0,S.useState)(!1),[i,a]=(0,S.useState)({maxBooksAllowed:``,maxBorrowDays:``,finePerDay:``});return(0,z.jsxs)(`div`,{className:`page-content animate-fadeInUp`,children:[(0,z.jsx)(`h1`,{style:{marginBottom:`8px`},children:`Manage Policies`}),(0,z.jsx)(`p`,{style:{marginBottom:`28px`},children:`Define borrowing policies for the library`}),e&&(0,z.jsxs)(`div`,{style:{padding:`12px 16px`,borderRadius:`var(--radius-md)`,marginBottom:`20px`,background:e.type===`success`?`var(--color-success-bg)`:`var(--color-danger-bg)`,color:e.type===`success`?`var(--color-success)`:`var(--color-danger)`,fontSize:`14px`},children:[e.type===`success`?`✓`:`✗`,` `,e.text]}),(0,z.jsxs)(`div`,{className:`card`,style:{maxWidth:`480px`},children:[(0,z.jsx)(`h3`,{style:{marginBottom:`20px`},children:`Define New Policy`}),(0,z.jsxs)(`form`,{onSubmit:async e=>{e.preventDefault(),r(!0),t(null);try{await R.post(`/admin/policies`,{maxBooksAllowed:parseInt(i.maxBooksAllowed),maxBorrowDays:parseInt(i.maxBorrowDays),finePerDay:parseFloat(i.finePerDay)}),t({type:`success`,text:`Borrowing policy defined successfully!`}),a({maxBooksAllowed:``,maxBorrowDays:``,finePerDay:``})}catch(e){t({type:`error`,text:e.response?.data?.error||`Failed.`})}r(!1)},children:[(0,z.jsxs)(`div`,{style:{marginBottom:`12px`},children:[(0,z.jsx)(`label`,{style:Rs,children:`Max Books Allowed *`}),(0,z.jsx)(`input`,{required:!0,type:`number`,min:`1`,className:`input-field`,style:{borderRadius:`var(--radius-md)`},value:i.maxBooksAllowed,onChange:e=>a({...i,maxBooksAllowed:e.target.value}),placeholder:`e.g. 5`})]}),(0,z.jsxs)(`div`,{style:{marginBottom:`12px`},children:[(0,z.jsx)(`label`,{style:Rs,children:`Max Borrow Days *`}),(0,z.jsx)(`input`,{required:!0,type:`number`,min:`1`,className:`input-field`,style:{borderRadius:`var(--radius-md)`},value:i.maxBorrowDays,onChange:e=>a({...i,maxBorrowDays:e.target.value}),placeholder:`e.g. 14`})]}),(0,z.jsxs)(`div`,{style:{marginBottom:`20px`},children:[(0,z.jsx)(`label`,{style:Rs,children:`Fine Per Day (Rs.) *`}),(0,z.jsx)(`input`,{required:!0,type:`number`,min:`0.01`,step:`0.01`,className:`input-field`,style:{borderRadius:`var(--radius-md)`},value:i.finePerDay,onChange:e=>a({...i,finePerDay:e.target.value}),placeholder:`e.g. 20.00`})]}),(0,z.jsx)(`button`,{type:`submit`,className:`btn-primary`,disabled:n,children:n?`Saving...`:`Define Policy`})]})]})]})},Rs={display:`block`,fontSize:`13px`,fontWeight:`600`,color:`var(--color-text-secondary)`,marginBottom:`6px`},zs=()=>{let[e,t]=(0,S.useState)(null),[n,r]=(0,S.useState)(!1),[i,a]=(0,S.useState)({userID:``,status:`Suspended`}),[o,s]=(0,S.useState)(null),[c,l]=(0,S.useState)({firstName:``,middleName:``,lastName:``,email:``,phone:``,password:``,userTypeID:`2`});return(0,z.jsxs)(`div`,{className:`page-content animate-fadeInUp`,children:[(0,z.jsx)(`h1`,{style:{marginBottom:`8px`},children:`Manage Users`}),(0,z.jsx)(`p`,{style:{marginBottom:`32px`},children:`Add users and manage account status`}),(0,z.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`24px`,alignItems:`start`},children:[(0,z.jsxs)(`div`,{className:`card`,children:[(0,z.jsx)(`h3`,{style:{marginBottom:`20px`},children:`Add New User`}),e&&(0,z.jsxs)(`div`,{style:{padding:`12px`,borderRadius:`var(--radius-md)`,marginBottom:`16px`,background:e.type===`success`?`var(--color-success-bg)`:`var(--color-danger-bg)`,color:e.type===`success`?`var(--color-success)`:`var(--color-danger)`,fontSize:`14px`},children:[e.type===`success`?`✓`:`✗`,` `,e.text]}),(0,z.jsxs)(`form`,{onSubmit:async e=>{e.preventDefault(),r(!0),t(null);try{await R.post(`/admin/users`,{...c,userTypeID:parseInt(c.userTypeID)}),t({type:`success`,text:`User added successfully!`}),l({firstName:``,middleName:``,lastName:``,email:``,phone:``,password:``,userTypeID:`2`})}catch(e){t({type:`error`,text:e.response?.data?.error||`Failed to add user.`})}r(!1)},children:[[{key:`firstName`,label:`First Name *`,required:!0},{key:`middleName`,label:`Middle Name`},{key:`lastName`,label:`Last Name *`,required:!0},{key:`email`,label:`Email *`,type:`email`,required:!0},{key:`phone`,label:`Phone *`,required:!0},{key:`password`,label:`Password *`,type:`password`,required:!0}].map(e=>(0,z.jsxs)(`div`,{style:{marginBottom:`12px`},children:[(0,z.jsx)(`label`,{style:Bs,children:e.label}),(0,z.jsx)(`input`,{type:e.type||`text`,required:e.required,className:`input-field`,style:{borderRadius:`var(--radius-md)`},value:c[e.key],onChange:t=>l({...c,[e.key]:t.target.value})})]},e.key)),(0,z.jsxs)(`div`,{style:{marginBottom:`20px`},children:[(0,z.jsx)(`label`,{style:Bs,children:`Role`}),(0,z.jsxs)(`select`,{className:`select-field`,style:{borderRadius:`var(--radius-md)`},value:c.userTypeID,onChange:e=>l({...c,userTypeID:e.target.value}),children:[(0,z.jsx)(`option`,{value:`2`,children:`Member`}),(0,z.jsx)(`option`,{value:`1`,children:`Admin`})]})]}),(0,z.jsx)(`button`,{type:`submit`,className:`btn-primary`,disabled:n,children:n?`Adding...`:`Add User`})]})]}),(0,z.jsxs)(`div`,{className:`card`,children:[(0,z.jsx)(`h3`,{style:{marginBottom:`20px`},children:`Change User Status`}),(0,z.jsx)(`p`,{style:{fontSize:`14px`,color:`var(--color-text-muted)`,marginBottom:`20px`},children:`Suspend or reactivate a user account by entering their User ID.`}),o&&(0,z.jsxs)(`div`,{style:{padding:`12px`,borderRadius:`var(--radius-md)`,marginBottom:`16px`,background:o.type===`success`?`var(--color-success-bg)`:`var(--color-danger-bg)`,color:o.type===`success`?`var(--color-success)`:`var(--color-danger)`,fontSize:`14px`},children:[o.type===`success`?`✓`:`✗`,` `,o.text]}),(0,z.jsxs)(`form`,{onSubmit:async e=>{e.preventDefault(),s(null);try{await R.patch(`/admin/users/${i.userID}/status`,{status:i.status}),s({type:`success`,text:`User ${i.status===`Suspended`?`suspended`:`activated`} successfully!`})}catch(e){s({type:`error`,text:e.response?.data?.error||`Failed.`})}},children:[(0,z.jsxs)(`div`,{style:{marginBottom:`12px`},children:[(0,z.jsx)(`label`,{style:Bs,children:`User ID *`}),(0,z.jsx)(`input`,{required:!0,type:`number`,min:`1`,className:`input-field`,style:{borderRadius:`var(--radius-md)`},value:i.userID,onChange:e=>a({...i,userID:e.target.value}),placeholder:`Enter user ID`})]}),(0,z.jsxs)(`div`,{style:{marginBottom:`20px`},children:[(0,z.jsx)(`label`,{style:Bs,children:`New Status`}),(0,z.jsxs)(`select`,{className:`select-field`,style:{borderRadius:`var(--radius-md)`},value:i.status,onChange:e=>a({...i,status:e.target.value}),children:[(0,z.jsx)(`option`,{value:`Suspended`,children:`Suspend`}),(0,z.jsx)(`option`,{value:`Active`,children:`Activate`})]})]}),(0,z.jsx)(`button`,{type:`submit`,className:i.status===`Suspended`?`btn-danger`:`btn-primary`,children:i.status===`Suspended`?`Suspend User`:`Activate User`})]})]})]})]})},Bs={display:`block`,fontSize:`13px`,fontWeight:`600`,color:`var(--color-text-secondary)`,marginBottom:`6px`},Vs=()=>{let[e,t]=(0,S.useState)([]),[n,r]=(0,S.useState)(!0);return(0,S.useEffect)(()=>{R.get(`/admin/users/overdue`).then(e=>{t(e.data),r(!1)})},[]),(0,z.jsxs)(`div`,{className:`page-content animate-fadeInUp`,children:[(0,z.jsx)(`h1`,{style:{marginBottom:`8px`},children:`Overdue Users`}),(0,z.jsx)(`p`,{style:{marginBottom:`28px`},children:`Members with books past their due date`}),n?(0,z.jsx)(`p`,{style:{color:`var(--color-text-muted)`},children:`Loading...`}):e.length===0?(0,z.jsxs)(`div`,{className:`card`,style:{textAlign:`center`,padding:`60px`},children:[(0,z.jsx)(`div`,{style:{fontSize:`48px`,marginBottom:`16px`},children:`✅`}),(0,z.jsx)(`h3`,{children:`No overdue books!`}),(0,z.jsx)(`p`,{children:`All books have been returned on time.`})]}):(0,z.jsx)(`div`,{className:`table-wrapper`,children:(0,z.jsxs)(`table`,{className:`table`,children:[(0,z.jsx)(`thead`,{children:(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`th`,{children:`Name`}),(0,z.jsx)(`th`,{children:`Email`}),(0,z.jsx)(`th`,{children:`Phone`}),(0,z.jsx)(`th`,{children:`Overdue Book`}),(0,z.jsx)(`th`,{children:`Due Date`}),(0,z.jsx)(`th`,{children:`Days Overdue`})]})}),(0,z.jsx)(`tbody`,{children:e.map((e,t)=>(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`td`,{style:{fontWeight:`500`,color:`var(--color-text-primary)`},children:e.FullName}),(0,z.jsx)(`td`,{children:e.Email}),(0,z.jsx)(`td`,{children:e.Phone}),(0,z.jsx)(`td`,{children:e.OverdueBook}),(0,z.jsx)(`td`,{children:new Date(e.DueDate).toLocaleDateString()}),(0,z.jsx)(`td`,{children:(0,z.jsxs)(`span`,{className:`badge badge-danger`,children:[e.DaysOverdue,` days`]})})]},t))})]})})]})},Hs=()=>{let[e,t]=(0,S.useState)([]),[n,r]=(0,S.useState)(!0);return(0,S.useEffect)(()=>{R.get(`/admin/reservations`).then(e=>t(e.data)).catch(e=>console.error(e)).finally(()=>r(!1))},[]),(0,z.jsxs)(`div`,{className:`admin-page animate-fadeInUp`,children:[(0,z.jsx)(`h1`,{style:{marginBottom:`8px`},children:`Active Reservations`}),(0,z.jsx)(`p`,{style:{marginBottom:`28px`},children:`All currently active book reservations`}),n?(0,z.jsx)(`p`,{style:{color:`var(--color-text-muted)`},children:`Loading reservations...`}):e.length===0?(0,z.jsxs)(`div`,{className:`admin-card`,style:{padding:`44px`,textAlign:`center`},children:[(0,z.jsx)(`h3`,{children:`No active reservations`}),(0,z.jsx)(`p`,{children:`There are no active reservations right now.`})]}):(0,z.jsx)(`div`,{className:`table-wrapper`,children:(0,z.jsxs)(`table`,{className:`table`,children:[(0,z.jsx)(`thead`,{children:(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`th`,{children:`Reservation ID`}),(0,z.jsx)(`th`,{children:`User ID`}),(0,z.jsx)(`th`,{children:`Book ID`}),(0,z.jsx)(`th`,{children:`Reserved On`}),(0,z.jsx)(`th`,{children:`Status`})]})}),(0,z.jsx)(`tbody`,{children:e.map(e=>(0,z.jsxs)(`tr`,{children:[(0,z.jsxs)(`td`,{children:[`#`,e.ReservationID]}),(0,z.jsx)(`td`,{children:e.UserID}),(0,z.jsx)(`td`,{children:e.BookID}),(0,z.jsx)(`td`,{children:new Date(e.ReservationDate).toLocaleDateString()}),(0,z.jsx)(`td`,{children:(0,z.jsx)(`span`,{className:`admin-warm-badge`,children:e.Status})})]},e.ReservationID))})]})})]})},Us=()=>{let[e,t]=(0,S.useState)([]),[n,r]=(0,S.useState)(!0);(0,S.useEffect)(()=>{R.get(`/admin/fines`).then(e=>t(e.data)).catch(e=>console.error(e)).finally(()=>r(!1))},[]);let i=e.filter(e=>e.PaidStatus===`Unpaid`).reduce((e,t)=>e+parseFloat(t.FineAmount||0),0);return(0,z.jsxs)(`div`,{className:`admin-page animate-fadeInUp`,children:[(0,z.jsx)(`h1`,{style:{marginBottom:`8px`},children:`Library Fines`}),(0,z.jsx)(`p`,{style:{marginBottom:`28px`},children:`Review paid and unpaid member fines`}),(0,z.jsxs)(`div`,{className:`admin-card`,style:{padding:`22px`,marginBottom:`24px`},children:[(0,z.jsx)(`p`,{style:{fontSize:`13px`,color:`var(--color-text-muted)`,marginBottom:`4px`},children:`Total Unpaid`}),(0,z.jsxs)(`h2`,{style:{fontSize:`2rem`},children:[`Rs. `,i.toFixed(2)]})]}),n?(0,z.jsx)(`p`,{style:{color:`var(--color-text-muted)`},children:`Loading fines...`}):e.length===0?(0,z.jsxs)(`div`,{className:`admin-card`,style:{padding:`44px`,textAlign:`center`},children:[(0,z.jsx)(`h3`,{children:`No fines found`}),(0,z.jsx)(`p`,{children:`There are no fines recorded right now.`})]}):(0,z.jsx)(`div`,{className:`table-wrapper`,children:(0,z.jsxs)(`table`,{className:`table`,children:[(0,z.jsx)(`thead`,{children:(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`th`,{children:`Fine ID`}),(0,z.jsx)(`th`,{children:`Member`}),(0,z.jsx)(`th`,{children:`Book`}),(0,z.jsx)(`th`,{children:`Type`}),(0,z.jsx)(`th`,{children:`Amount`}),(0,z.jsx)(`th`,{children:`Status`})]})}),(0,z.jsx)(`tbody`,{children:e.map((e,t)=>(0,z.jsxs)(`tr`,{children:[(0,z.jsxs)(`td`,{children:[`#`,e.FineID]}),(0,z.jsx)(`td`,{children:e.MemberName}),(0,z.jsx)(`td`,{children:e.BookTitle}),(0,z.jsx)(`td`,{children:e.FineType}),(0,z.jsxs)(`td`,{children:[`Rs. `,parseFloat(e.FineAmount||0).toFixed(2)]}),(0,z.jsx)(`td`,{children:(0,z.jsx)(`span`,{className:`admin-warm-badge`,children:e.PaidStatus})})]},e.FineID??t))})]})})]})},Ws=()=>{let[e,t]=(0,S.useState)([]),[n,r]=(0,S.useState)([]),[i,a]=(0,S.useState)([]),[o,s]=(0,S.useState)(!0);(0,S.useEffect)(()=>{(async()=>{try{let[e,n,i]=await Promise.all([R.get(`/admin/users/overdue`),R.get(`/admin/reservations`),R.get(`/admin/fines`)]);t(e.data),r(n.data),a(i.data)}catch(e){console.error(e)}s(!1)})()},[]);let c=i.filter(e=>e.PaidStatus===`Unpaid`),l=c.reduce((e,t)=>e+parseFloat(t.FineAmount||0),0),u=[{title:`Overdue Users`,value:e.length,description:`Members currently past due date`,icon:No,to:`/admin/overdue`},{title:`Active Reservations`,value:n.length,description:`Open reservation requests`,icon:Ao,to:`/admin/reservations`},{title:`Unpaid Fines`,value:c.length,description:`Rs. ${l.toFixed(0)} pending`,icon:Eo,to:`/admin/fines`}];return(0,z.jsxs)(`div`,{className:`admin-page admin-monitoring animate-fadeInUp`,children:[(0,z.jsx)(`style`,{children:Gs}),(0,z.jsxs)(`section`,{className:`admin-monitoring-hero admin-card`,children:[(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`p`,{className:`admin-monitoring-kicker`,children:`Operational Monitoring`}),(0,z.jsx)(`h1`,{children:`Library Monitoring`}),(0,z.jsx)(`p`,{children:`Watch the moving parts of the library: overdue activity, reservations, and outstanding fines.`})]}),(0,z.jsx)(`div`,{className:`monitoring-pulse`,children:(0,z.jsx)(Fo,{size:24})})]}),(0,z.jsx)(`section`,{className:`monitoring-grid`,children:u.map(e=>{let t=e.icon;return(0,z.jsxs)(j,{to:e.to,className:`monitoring-card admin-card`,children:[(0,z.jsx)(`div`,{className:`monitoring-icon`,children:(0,z.jsx)(t,{size:23})}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`h3`,{children:o?`-`:e.value}),(0,z.jsx)(`strong`,{children:e.title}),(0,z.jsx)(`p`,{children:e.description})]}),(0,z.jsx)(Mo,{size:17})]},e.title)})}),(0,z.jsxs)(`section`,{className:`monitoring-preview admin-card`,children:[(0,z.jsxs)(`div`,{className:`monitoring-section-head`,children:[(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`p`,{className:`admin-monitoring-kicker`,children:`Needs Attention`}),(0,z.jsx)(`h2`,{children:`Overdue Preview`})]}),(0,z.jsxs)(j,{to:`/admin/overdue`,children:[`View full list`,(0,z.jsx)(Mo,{size:15})]})]}),o?(0,z.jsx)(`p`,{className:`monitoring-muted`,children:`Loading monitoring data...`}):e.length===0?(0,z.jsxs)(`div`,{className:`monitoring-empty`,children:[(0,z.jsx)(`h3`,{children:`No overdue books`}),(0,z.jsx)(`p`,{children:`Everything looks calm right now.`})]}):(0,z.jsx)(`div`,{className:`table-wrapper`,children:(0,z.jsxs)(`table`,{className:`table`,children:[(0,z.jsx)(`thead`,{children:(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`th`,{children:`Name`}),(0,z.jsx)(`th`,{children:`Book`}),(0,z.jsx)(`th`,{children:`Due Date`}),(0,z.jsx)(`th`,{children:`Days Overdue`})]})}),(0,z.jsx)(`tbody`,{children:e.slice(0,4).map((e,t)=>(0,z.jsxs)(`tr`,{children:[(0,z.jsx)(`td`,{style:{fontWeight:600,color:`var(--color-text-primary)`},children:e.FullName}),(0,z.jsx)(`td`,{children:e.OverdueBook}),(0,z.jsx)(`td`,{children:new Date(e.DueDate).toLocaleDateString()}),(0,z.jsx)(`td`,{children:(0,z.jsxs)(`span`,{className:`admin-warm-badge`,children:[e.DaysOverdue,` days`]})})]},t))})]})})]})]})},Gs=`
.admin-monitoring {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.admin-monitoring-hero {
  position: relative;
  overflow: hidden;
  padding: 34px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
}

.admin-monitoring-hero::after {
  content: "";
  position: absolute;
  width: 340px;
  height: 340px;
  right: -120px;
  top: -150px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(184,168,137,0.24), transparent 68%);
  pointer-events: none;
}

.admin-monitoring-kicker {
  margin-bottom: 10px;
  font-size: 12px;
  font-weight: 800;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 1.8px;
}

.admin-monitoring-hero h1 {
  margin-bottom: 10px;
  font-size: clamp(2.4rem, 5vw, 4.3rem);
  text-shadow:
    0 2px 0 rgba(255,255,255,0.9),
    0 20px 55px rgba(26,26,26,0.16);
}

.admin-monitoring-hero p {
  max-width: 720px;
  font-size: 16px;
}

.monitoring-pulse {
  position: relative;
  z-index: 1;
  width: 62px;
  height: 62px;
  border-radius: 20px;
  background: linear-gradient(135deg, #1A1A1A, #6B5C49);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 18px 36px rgba(0,0,0,0.16);
}

.monitoring-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.monitoring-card {
  min-height: 150px;
  padding: 22px;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 16px;
  transition: var(--transition-normal);
}

.monitoring-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 24px 62px rgba(0,0,0,0.12);
}

.monitoring-icon {
  width: 52px;
  height: 52px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    linear-gradient(135deg, rgba(26,26,26,0.08), rgba(184,168,137,0.22));
  color: #3A3530;
  border: 1px solid rgba(184,168,137,0.28);
}

.monitoring-card h3 {
  font-size: 2rem;
  margin-bottom: 2px;
}

.monitoring-card strong {
  display: block;
  color: var(--color-text-primary);
  font-size: 15px;
}

.monitoring-card p {
  font-size: 13px;
  color: var(--color-text-muted);
}

.monitoring-preview {
  padding: 28px;
}

.monitoring-section-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 22px;
}

.monitoring-section-head h2 {
  font-size: 1.8rem;
}

.monitoring-section-head a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--color-text-muted);
  font-weight: 800;
  font-size: 14px;
}

.monitoring-muted,
.monitoring-empty p {
  color: var(--color-text-muted);
}

.monitoring-empty {
  text-align: center;
  padding: 38px 20px;
}

.admin-warm-badge {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  font-size: 12px;
  font-weight: 700;
  background: rgba(184,168,137,0.18);
  color: #6B5C49;
  border: 1px solid rgba(184,168,137,0.28);
}

@media (max-width: 900px) {
  .monitoring-grid {
    grid-template-columns: 1fr;
  }

  .admin-monitoring-hero {
    align-items: flex-start;
    flex-direction: column;
  }
}
`,Ks=()=>{let{isLoggedIn:e,isAdmin:t}=Qa();return e?t?(0,z.jsx)(Bt,{to:`/admin/dashboard`,replace:!0}):(0,z.jsx)(Bt,{to:`/member/dashboard`,replace:!0}):(0,z.jsx)(Bt,{to:`/login`,replace:!0})},qs=()=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(Io,{}),(0,z.jsxs)(Ut,{children:[(0,z.jsx)(A,{path:`/`,element:(0,z.jsx)(qo,{})}),(0,z.jsx)(A,{path:`/books/:id`,element:(0,z.jsx)(Qo,{})}),(0,z.jsx)(A,{path:`/login`,element:(0,z.jsx)($o,{})}),(0,z.jsx)(A,{path:`/register`,element:(0,z.jsx)(ts,{})}),(0,z.jsx)(A,{path:`/dashboard`,element:(0,z.jsx)(Ks,{})}),(0,z.jsxs)(A,{path:`/member`,element:(0,z.jsx)(Ro,{children:(0,z.jsx)(as,{})}),children:[(0,z.jsx)(A,{index:!0,element:(0,z.jsx)(Bt,{to:`dashboard`,replace:!0})}),(0,z.jsx)(A,{path:`dashboard`,element:(0,z.jsx)(ss,{})}),(0,z.jsx)(A,{path:`profile`,element:(0,z.jsx)(ls,{})}),(0,z.jsx)(A,{path:`borrowed`,element:(0,z.jsx)(fs,{})}),(0,z.jsx)(A,{path:`history`,element:(0,z.jsx)(ms,{})}),(0,z.jsx)(A,{path:`reservations`,element:(0,z.jsx)(gs,{})}),(0,z.jsx)(A,{path:`reviews`,element:(0,z.jsx)(vs,{})}),(0,z.jsx)(A,{path:`fines`,element:(0,z.jsx)(bs,{})})]}),(0,z.jsxs)(A,{path:`/admin`,element:(0,z.jsx)(zo,{children:(0,z.jsx)(Ds,{})}),children:[(0,z.jsx)(A,{index:!0,element:(0,z.jsx)(Bt,{to:`dashboard`,replace:!0})}),(0,z.jsx)(A,{path:`dashboard`,element:(0,z.jsx)(ks,{})}),(0,z.jsx)(A,{path:`books`,element:(0,z.jsx)(Ns,{})}),(0,z.jsx)(A,{path:`categories`,element:(0,z.jsx)(Fs,{})}),(0,z.jsx)(A,{path:`policies`,element:(0,z.jsx)(Ls,{})}),(0,z.jsx)(A,{path:`users`,element:(0,z.jsx)(zs,{})}),(0,z.jsx)(A,{path:`overdue`,element:(0,z.jsx)(Vs,{})}),(0,z.jsx)(A,{path:`reservations`,element:(0,z.jsx)(Hs,{})}),(0,z.jsx)(A,{path:`fines`,element:(0,z.jsx)(Us,{})}),(0,z.jsx)(A,{path:`monitoring`,element:(0,z.jsx)(Ws,{})})]}),(0,z.jsx)(A,{path:`*`,element:(0,z.jsx)(Bt,{to:`/`,replace:!0})})]})]});function Js(){return(0,z.jsx)(Nn,{children:(0,z.jsx)(eo,{children:(0,z.jsx)(Za,{children:(0,z.jsx)(qs,{})})})})}(0,Ja.createRoot)(document.getElementById(`root`)).render((0,z.jsx)(S.StrictMode,{children:(0,z.jsx)(Js,{})}));