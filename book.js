/*!
@openpageflip/core 0.7.0

MIT License

Copyright (c) 2026 Ben Honda and OpenPageFlip contributors
Copyright (c) 2020 Oleg Litovski (StPageFlip and react-pageflip, from which the page-fold geometry is derived)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/

var OpenPageFlip=(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:`Module`});let t={now:()=>performance.now(),requestFrame:e=>requestAnimationFrame(e),cancelFrame:e=>cancelAnimationFrame(e)};function n(e,t){let n=e.now(),r=null,i=!1,a=()=>{i||(i=!0,r!==null&&e.cancelFrame(r),r=null,t.onFrame(1),t.onEnd())},o=s=>{if(r=null,i)return;let c=t.duration<=0?1:Math.min(1,Math.max(0,(s-n)/t.duration));if(c>=1){a();return}t.onFrame(t.easing(c)),r=e.requestFrame(o)};return t.duration<=0?a():r=e.requestFrame(o),{finish:a,cancel:()=>{i=!0,r!==null&&e.cancelFrame(r),r=null}}}let r={auto:`auto`,single:`single`,spread:`spread`},i={top:`top`,bottom:`bottom`},a={soft:`soft`,hard:`hard`},o={forward:`forward`,back:`back`},s={left:`left`,right:`right`,top:`top`,bottom:`bottom`},c={portrait:`portrait`,landscape:`landscape`},l={read:`read`,foldCorner:`fold_corner`,userFold:`user_fold`,flipping:`flipping`},u={fixed:`fixed`,stretch:`stretch`},d={edges:`edges`,anywhere:`anywhere`,off:`off`},f={size:u.fixed,minWidth:100,maxWidth:2e3,layout:r.auto,binding:s.left,cover:!1,startPage:0,flipDuration:1e3,easing:e=>e,shadows:!0,shadowOpacity:.35,autoSize:!0,click:d.edges,drag:!0,swipe:!0,swipeDistance:30,hover:!0,ignoreDragOn:`a, button, input, textarea, select, [data-opf-no-flip]`};function p(e,t){return Object.values(e).some(e=>e===t)}function m(e){let{pages:t,...n}=e,i={...f,...n},a=e=>{let t=i[e];if(!(Number.isFinite(t)&&t>0))throw TypeError(`@openpageflip/core: "${e}" must be a positive number, got ${String(t)}`)};if(a(`width`),a(`height`),a(`flipDuration`),a(`minWidth`),a(`maxWidth`),i.maxWidth<i.minWidth)throw TypeError(`@openpageflip/core: "maxWidth" (${i.maxWidth}) is below "minWidth" (${i.minWidth})`);if(!p(u,i.size))throw TypeError(`@openpageflip/core: unknown "size" ${String(i.size)}`);if(!p(r,i.layout))throw TypeError(`@openpageflip/core: unknown "layout" ${String(i.layout)}`);if(!p(s,i.binding))throw TypeError(`@openpageflip/core: unknown "binding" ${String(i.binding)}`);if(!p(d,i.click))throw TypeError(`@openpageflip/core: unknown "click" ${String(i.click)}`);if(!(i.shadowOpacity>=0&&i.shadowOpacity<=1))throw TypeError(`@openpageflip/core: "shadowOpacity" must be within 0..1, got ${i.shadowOpacity}`);if(!Number.isInteger(i.startPage)||i.startPage<0)throw TypeError(`@openpageflip/core: "startPage" must be a non-negative integer, got ${i.startPage}`);if(i.ignoreDragOn!==!1)try{document.createElement(`div`).matches(i.ignoreDragOn)}catch{throw TypeError(`@openpageflip/core: "ignoreDragOn" is not a valid selector: ${i.ignoreDragOn}`)}return i}function h(e,t){return{x:e.x-t.left,y:e.y-t.top}}function g(e,t,n){return{x:n===o.forward?e.x-t.left-t.width/2:t.width/2-e.x+t.left,y:e.y-t.top}}function _(e,t,n){return{x:n===o.forward?e.x+t.left+t.width/2:t.width/2-e.x+t.left,y:e.y+t.top}}function v(e,t){return Math.sqrt((t.x-e.x)**2+(t.y-e.y)**2)}function y(e,[t,n]){let r=n.x-t.x,i=n.y-t.y,a=((e.x-t.x)*r+(e.y-t.y)*i)/(r*r+i*i);return{x:2*(t.x+a*r)-e.x,y:2*(t.y+a*i)-e.y}}function b(e,t){let n=e[0].y-e[1].y,r=t[0].y-t[1].y,i=e[1].x-e[0].x,a=t[1].x-t[0].x;return Math.acos((n*r+i*a)/(Math.sqrt(n*n+i*i)*Math.sqrt(r*r+a*a)))}function x(e,t){return t.x>=e.left&&t.x<=e.left+e.width&&t.y>=e.top&&t.y<=e.top+e.height}function S(e,t,n){let r=Math.cos(n),i=Math.sin(n);return{x:e.x*r+e.y*i+t.x,y:e.y*r-e.x*i+t.y}}function C(e,t){let n=[],r=e.at(-1);if(r===void 0)return n;for(let i of e){if(r.x>=t!=i.x>=t){let e=(t-r.x)/(i.x-r.x);n.push({x:t,y:r.y+(i.y-r.y)*e})}i.x>=t&&n.push(i),r=i}return n.some(e=>e.x>t)?n:[]}function w(e,t,n){if(v(e,n)<=t)return n;let r=e.x,i=e.y,a=n.x,o=n.y,s=Math.sqrt(t**2*(r-a)**2/((r-a)**2+(i-o)**2))+r;n.x<0&&(s*=-1);let c=(s-r)*(i-o)/(r-a)+i;return r-a+i===0&&(c=t),{x:s,y:c}}let T=Symbol(`collinear`);function E(e,t){let n=e[0].y-e[1].y,r=t[0].y-t[1].y,i=e[1].x-e[0].x,a=t[1].x-t[0].x,o=e[0].x*e[1].y-e[1].x*e[0].y,s=t[0].x*t[1].y-t[1].x*t[0].y,c=-((o*a-s*i)/(n*a-r*i)),l=-((n*s-r*o)/(n*a-r*i));if(Number.isFinite(c)&&Number.isFinite(l))return{x:c,y:l};let u=n*s-r*o,d=i*s-a*o;return Math.abs(u-d)<.1?T:null}function D(e,t,n){let r=E(t,n);return r===null||r===T||x(e,r)?r:null}function O(e){let{direction:t,corner:n,pageWidth:r,pageHeight:a}=e,s=k(e);if(s===null)return null;let{position:c,angle:l,rect:u}=s,d=N(e,c,u);if(d===null)return null;let{top:f,side:p,bottom:m}=d,h=[u.topLeft];f&&h.push(f);let g=!1;p===null?g=!0:h.push(p),m&&h.push(m),(g||n===i.bottom)&&h.push(u.bottomLeft);let _=[];f&&_.push(f),n===i.top?_.push({x:r,y:0}):(f!==null&&_.push({x:r,y:0}),_.push({x:r,y:a})),p===null?n===i.top&&_.push({x:r,y:a}):(f===null||v(p,f)>=10)&&_.push(p),m&&_.push(m),f&&_.push(f);let y=n===i.top?f:p??f,x=y!==p&&p!==null?p:m,S=null;if(y!==null&&x!==null){let e=b([y,x],[{x:0,y:0},{x:r,y:0}]);S={start:y,angle:t===o.forward?e:Math.PI-e}}return{angle:t===o.forward?-l:l,position:c,progress:Math.abs((c.x-r)/(2*r)*100),rect:u,intersections:d,flippingClip:h,bottomClip:_,activeCorner:t===o.forward?u.topLeft:u.topRight,bottomPagePosition:t===o.back?{x:r,y:0}:{x:0,y:0},shadow:S}}function k(e){let{corner:t,pageWidth:n,pageHeight:r}=e,a=e.point,o=A(e,a);if(o===null)return null;let s=t===i.top?{x:0,y:0}:{x:0,y:r},c=t===i.top?{x:0,y:r}:{x:0,y:0},l=w(s,n,a);if(l!==a&&(a=l,o=A(e,a),o===null))return null;let u=t===i.top?o.rect.bottomRight:o.rect.topRight,d=t===i.top?o.rect.topLeft:o.rect.bottomLeft;return u.x<=0&&(a=w(c,Math.sqrt(n**2+r**2),d),o=A(e,a),o===null)||Math.abs(a.x-n)<1&&Math.abs(a.y)<1?null:{position:a,...o}}function A(e,t){let n=j(e,t);return n===null?null:{angle:n,rect:M(e,t,n)}}function j(e,t){let{corner:n,pageWidth:r,pageHeight:a}=e,o=r-t.x+1,s=n===i.bottom?a-t.y:t.y,c=2*Math.acos(o/Math.sqrt(s*s+o*o));s<0&&(c=-c);let l=Math.PI-c;return!Number.isFinite(c)||l>=0&&l<.003?null:n===i.bottom?-c:c}function M(e,t,n){let{corner:r,pageWidth:a,pageHeight:o}=e,s=r===i.top?0:-o;return{topLeft:S({x:0,y:s},t,n),topRight:S({x:a,y:s},t,n),bottomLeft:S({x:0,y:s+o},t,n),bottomRight:S({x:a,y:s+o},t,n)}}function N(e,t,n){let{corner:r,pageWidth:a,pageHeight:o}=e,s={left:-1,top:-1,width:a+2,height:o+2},c=[{x:0,y:0},{x:a,y:0}],l=[{x:a,y:0},{x:a,y:o}],u=[{x:0,y:o},{x:a,y:o}],d=r===i.top?D(s,[t,n.topRight],c):D(s,[n.topLeft,n.topRight],c),f=r===i.top?D(s,[t,n.bottomLeft],l):D(s,[t,n.topLeft],l),p=D(s,[n.bottomLeft,n.bottomRight],u);return d===T||f===T||p===T?null:{top:d,side:f,bottom:p}}function P(e,t,n){let r=new Set,i=[],a=0;n&&e>0&&(r.add(0),i.push([0]),a=1);for(let t=a;t<e;t+=2)t<e-1?i.push([t,t+1]):(i.push([t]),r.add(t));let o=Array.from({length:e},(e,t)=>[t]);return{spreads:t===c.portrait?o:i,hardByPosition:r}}function F(e,t){let n=e.findIndex(e=>e[0]===t||e[1]===t);return n===-1?null:n}function I(e,t,n,r){let i=e[n];return i===void 0?{left:null,right:null}:i.length===2?{left:i[0],right:i[1]}:t===c.landscape&&i[0]===r-1?{left:i[0],right:null}:{left:null,right:i[0]}}function L(e,t,n,r){let i=r===o.forward,a=e[i?n+1:n-1];if(a===void 0)return null;let s=a[0];if(t===c.portrait){let t=e[n]?.[0];return t===void 0?null:i?{flipping:t,bottom:s,to:s}:{flipping:s,bottom:t,to:s}}return a.length===1?{flipping:s,bottom:null,to:s}:i?{flipping:a[0],bottom:a[1],to:s}:{flipping:a[1],bottom:a[0],to:s}}let R={in:1,down:.5};function z(e){return e.reversed?o.forward:e.direction}var B=class{pages;spreads=[];spreadIndex=0;currentPage=0;orientation;rect;container;left=null;right=null;state=l.read;session=null;tween=null;settleTween=null;pressStart=null;dragged=!1;dragBase=null;reported=null;options;clock;hooks;constructor(e,t,n,r,i){this.options=e,this.clock=t,this.hooks=n,this.pages=r,this.orientation=i.orientation,this.rect=i.rect,this.container=i.container,this.rebuildSpreads()}get page(){return this.currentPage}get pageCount(){return this.pages.length}get currentState(){return this.state}get currentOrientation(){return this.orientation}get bookRect(){return this.rect}setPages(e){this.drop(),this.pages=e,this.rebuildSpreads(),this.showPage(Math.min(this.currentPage,Math.max(0,e.length-1)))}setLayout(e){let t=e.rect.pageWidth!==this.rect.pageWidth||e.rect.height!==this.rect.height;this.rect=e.rect,this.container=e.container;let n=e.orientation!==this.orientation;return t&&!n&&this.drop(),n&&(this.drop(),this.orientation=e.orientation,this.rebuildSpreads()),this.showPage(this.currentPage),n}drop(){this.endSession(),this.setState(l.read)}rebuildSpreads(){let{spreads:e,hardByPosition:t}=P(this.pages.length,this.orientation,this.options.cover);this.spreads=e;for(let[e,n]of this.pages.entries())t.has(e)&&(n.density=a.hard,n.drawingDensity=a.hard)}showPage(e){let t=F(this.spreads,e);if(t===null)throw RangeError(`@openpageflip/core: page ${e} is out of range (0..${this.pages.length-1})`);this.spreadIndex=t,this.showSpread()}showNext(){this.spreadIndex<this.spreads.length-1&&(this.spreadIndex++,this.showSpread())}showPrev(){this.spreadIndex>0&&(this.spreadIndex--,this.showSpread())}showSpread(){let{left:e,right:t}=I(this.spreads,this.orientation,this.spreadIndex,this.pages.length);this.left=e,this.right=t;let n=this.spreads[this.spreadIndex],r=n===void 0?this.currentPage:n[0],i=r!==this.currentPage;this.currentPage=r,this.render(),i&&this.hooks.onPage(r)}flipNext(e){return this.flipFrom(this.outerEdge(o.forward,e))}flipPrev(e){return this.flipFrom(this.outerEdge(o.back,e))}outerEdge(e,t){return{x:e===o.forward?this.rect.left+this.rect.pageWidth*2-10:this.rect.left+10,y:t===i.top?1:this.rect.height-2}}flipTo(e,t){this.tween?.finish();let n=F(this.spreads,e);if(n===null||n===this.spreadIndex)return Promise.resolve(!1);let r=Math.abs(n-this.spreadIndex),i=r>1?Math.min(5,r):0,a=n>this.spreadIndex?o.forward:o.back;return this.spreadIndex=a===o.forward?n-1:n+1,this.syncCurrentPage(),this.flipFrom(this.outerEdge(a,t),i)}syncCurrentPage(){let e=this.spreads[this.spreadIndex];e!==void 0&&(this.currentPage=e[0])}flipFrom(e,t=0){this.session!==null&&this.tween?.finish();let n=this.session,r=this.start(e);if(r===null)return Promise.resolve(!1);r.clump=t,this.setState(l.flipping);let a=r.pageHeight/10,o=this.home(r),s=(n!==null&&n.direction===r.direction&&n.corner===r.corner?n.fold:null)?.position??{x:o.x-Math.sign(o.x)*a,y:r.corner===i.bottom?o.y-a:a};return this.applyFold(s),this.animateTo(s,this.away(r),!0,!0)}release(){let e=this.session;if(e===null||e.fold===null)return Promise.resolve(!1);let t=e.fold.position,n=e.reversed?t.x>=0:t.x<=0;return this.animateTo(t,n?this.away(e):this.home(e),n,!0)}animateTo(e,t,r,i){this.tween?.finish();let a=typeof t==`function`?t:()=>t,s=a(),c=Math.max(Math.abs(s.x-e.x),Math.abs(s.y-e.y)),u=Math.max(.25,Math.min(1,c/1e3))*this.options.flipDuration;return new Promise(t=>{this.settleTween=t,this.tween=n(this.clock,{duration:u,easing:this.options.easing,onFrame:t=>{let{x:n,y:r}=a();this.applyFold({x:e.x+(n-e.x)*t,y:e.y+(r-e.y)*t})},onEnd:()=>{this.tween=null,this.settleTween=null;let e=this.session;if(e===null){t(!1);return}r&&(e.landed=!0,e.direction===o.back?this.showPrev():this.showNext()),i&&(this.endSession(),this.setState(l.read),this.render()),t(r)}})})}hover(e){if(this.state!==l.read&&this.state!==l.foldCorner)return;let t=this.session;if(t!==null){let n=h(e,this.rect);if(this.isHandle(e)&&this.directionAt(n)===t.direction){if(this.state!==l.foldCorner)return;t.lean=this.leanAt(e,t),this.tween===null&&this.applyFold(this.cuePoint(t));return}this.state===l.foldCorner&&(this.setState(l.read),this.stopTween(),this.release());return}if(!this.isPressable(e))return;let n=this.start(e);if(n===null)return;this.setState(l.foldCorner),n.lean=this.leanAt(e,n);let r=this.startPoint(n);this.applyFold(r),this.animateTo(r,()=>this.cuePoint(n),!1,!1)}leanAt(e,t){let{y:n}=g(e,this.rect,z(t));return 1-2*Math.min(1,Math.max(0,n/t.pageHeight))}home(e){return{x:e.reversed?-e.pageWidth:e.pageWidth,y:e.corner===i.bottom?e.pageHeight:0}}away(e){let t=this.home(e);return{x:-t.x,y:t.y}}startPoint(e){let t=this.home(e),{in:n,down:r}=R;return{x:t.x-Math.sign(t.x)*n,y:e.corner===i.bottom?t.y-r:r}}cuePoint(e){let{pageWidth:t,pageHeight:n,reversed:r}=e,a=r?30:t-30,o=15*e.lean*(r?1:-1),s=e.corner===i.bottom,{x:c,y:l}=y({x:t,y:s?n:0},[{x:a+o,y:0},{x:a-o,y:n}]);return{x:c,y:l+(s?-R.down:R.down)}}hoverEnd(){this.state===l.foldCorner&&(this.setState(l.read),this.stopTween(),this.release())}pointerDown(e){return this.state===l.flipping&&this.tween?.finish(),this.pressStart=e,this.dragged=!1,this.dragBase=null,this.isPressable(e)}pointerDrag(e){if(this.pressStart===null||!this.dragged&&v(this.pressStart,e)<=5||(this.dragged=!0,!this.options.drag||!this.isHandle(this.pressStart)))return;if(this.dragBase===null){let e=this.session,t=e?.fold??null,n=this.start(this.pressStart);if(n===null)return;let r=this.startPoint(n);this.dragBase=e===null||t===null||e.direction!==n.direction?r:e.corner===n.corner?t.position:{x:t.position.x,y:r.y},this.setState(l.userFold)}let t=this.session;if(t===null)return;let n=g(this.pressStart,this.rect,z(t)),r=g(e,this.rect,z(t)),i=t.reversed?2:1;this.applyFold({x:this.dragBase.x+i*(r.x-n.x),y:this.dragBase.y+i*(r.y-n.y)})}pointerUp(e){if(this.pressStart!==null){if(this.pressStart=null,this.dragBase=null,this.dragged){this.release();return}this.click(e)}}pointerCancel(){this.pressStart!==null&&(this.pressStart=null,this.dragBase=null,this.dragged&&this.release())}swipe(e,t){this.pressStart=null;let n=this.session;return n!==null&&n.fold!==null?n.direction===e?this.animateTo(n.fold.position,this.away(n),!0,!0):this.release():e===o.forward?this.flipNext(t):this.flipPrev(t)}click(e){this.options.click===d.off||!this.isHandle(e)||this.flipFrom(e)}start(e){this.endSession();let t=h(e,this.rect),n=this.directionAt(t),r=this.cornerAt(t);if(!(n===o.forward?this.currentPage<this.pages.length-1:this.currentPage>=1))return null;let i=L(this.spreads,this.orientation,this.spreadIndex,n);if(i===null)return null;if(this.orientation===c.landscape){let e=this.pages[i.flipping],t=this.pages[n===o.back?i.flipping+1:i.flipping-1];e!==void 0&&t!==void 0&&e.density!==t.density&&(e.drawingDensity=a.hard,t.drawingDensity=a.hard)}return this.session={direction:n,corner:r,flipping:i.flipping,bottom:i.bottom,from:this.left??this.right??this.currentPage,to:i.to,pageWidth:this.rect.pageWidth,pageHeight:this.rect.height,reversed:this.orientation===c.portrait&&n===o.back,lean:0,fold:null,progress:0,hardAngle:0,shadow:null,landed:!1,clump:0,sheets:[]},this.session}stopTween(){this.tween?.cancel(),this.tween=null,this.settleTween?.(!1),this.settleTween=null}endSession(){this.stopTween(),this.session=null;for(let e of this.pages)e.drawingDensity=e.density}applyFold(e){let t=this.session;if(t===null)return;let n=O({direction:z(t),corner:t.corner,pageWidth:t.pageWidth,pageHeight:t.pageHeight,point:e});if(n===null)return;let{progress:r}=n;t.fold=n,t.progress=r;let i=this.orientation===c.portrait?r/2:r;t.hardAngle=this.hardAngleAt(t,r);let a=t.reversed?100-r:r;t.shadow=this.options.shadows&&n.shadow!==null?{pos:n.shadow.start,angle:n.shadow.angle,width:t.pageWidth*3/4*(a/100),opacity:(100-a)*(100*this.options.shadowOpacity)/100/100,direction:z(t),progress:i*2}:null,t.sheets=this.clumpSheets(t,n),this.render()}hardAngleAt(e,t){let n=this.orientation===c.portrait?t/2:t;return(z(e)===o.forward?90:-90)*((200-n*2)/100)}clumpSheets(e,t){if(e.clump===0)return[];let{pageWidth:n,pageHeight:r,corner:a}=e,o=Math.sin(Math.PI*Math.min(1,t.progress/80)),s={x:n,y:a===i.bottom?r:0},{top:c,side:l,bottom:u}=t.intersections,d=a===i.bottom?u:c,f=a===i.bottom?c??l:u??l,p=[];for(let i=1;i<=e.clump;i++){let c=o*(3.5*i+1.25*i*i),l=d===null||f===null?null:{to:y(s,[{x:Math.max(1,d.x-c),y:d.y},f]),from:y(s,[d,f])},u=l===null?null:O({direction:z(e),corner:a,pageWidth:n,pageHeight:r,point:{x:t.position.x+l.to.x-l.from.x,y:t.position.y+l.to.y-l.from.y}});p.push({flap:u?.flippingClip??[],hardAngle:this.hardAngleAt(e,Math.max(0,t.progress-1.2*i*o))})}return p}directionAt(e){return this.orientation===c.portrait?e.x-this.rect.pageWidth<=this.rect.width/5?o.back:o.forward:e.x<this.rect.width/2?o.back:o.forward}cornerAt(e){return e.y>=this.rect.height/2?i.bottom:i.top}get reach(){let{pageWidth:e,height:t}=this.rect;return Math.sqrt(e**2+t**2)/5}get visibleLeft(){return this.orientation===c.portrait?this.rect.pageWidth:0}isOnPage(e){let{width:t,height:n}=this.rect;return e.x>this.visibleLeft&&e.x<t&&e.y>0&&e.y<n}isOnEdge(e){return e.x<this.visibleLeft+this.reach||e.x>this.rect.width-this.reach}isHandle(e){let t=h(e,this.rect);return this.isOnPage(t)&&(this.options.click===d.anywhere||this.isOnEdge(t))}isPressable(e){return this.isHandle(e)&&(this.options.drag||this.options.click!==d.off)}setState(e){this.state!==e&&(this.state=e,this.hooks.onState(e))}frame(){let e=this.session,t=e!==null&&e.fold!==null?e:null;return{rect:this.rect,container:this.container,orientation:this.orientation,left:this.left,right:t?.reversed?t.flipping:this.right,flip:t!==null&&t.fold!==null?{direction:z(t),corner:t.corner,flipping:t.flipping,bottom:t.bottom,fold:t.fold,progress:t.progress,hardAngle:t.hardAngle,shadow:t.shadow,sheets:t.sheets}:null}}redraw(){this.render()}render(){this.hooks.onFrame(this.frame()),this.reportProgress()}reportProgress(){let e=this.session,t=e!==null&&e.fold!==null?{from:e.from,to:e.to,direction:e.direction,progress:e.landed?1:e.reversed?1-e.progress/100:e.progress/100}:null,n=this.reported,r=t!==null&&n!==null&&t.from===n.from&&t.to===n.to&&t.direction===n.direction;r&&t.progress===n.progress||(n!==null&&!r&&n.progress!==0&&n.progress!==1&&(this.reported={...n,progress:0},this.hooks.onProgress(this.reported)),t!==null&&(this.reported=t,this.hooks.onProgress(t)))}destroy(){this.endSession(),this.reportProgress()}};function V(){let e=new Map,t=(t,n)=>{e.get(t)?.delete(n)};return{on(n,r,i){let a=e.get(n);a===void 0&&(a=new Set,e.set(n,a));let o=()=>t(n,r);return i?.signal?.aborted?o:(a.add(r),i?.signal?.addEventListener(`abort`,o,{once:!0}),o)},off:t,emit(t,n){let r=e.get(t);if(r!==void 0)for(let e of[...r])e(n)},clear(){e.clear()}}}function H(e){return e===s.top||e===s.bottom}function U(e,t){let n=H(e),r=e===s.right||e===s.bottom,i=e=>n?{x:e.y,y:e.x}:e,a=e=>n?{width:e.height,height:e.width}:e,o=a(t),c=(e,t)=>r?{x:t-e.x,y:e.y}:e;return{vertical:n,toBook:e=>c(i(e),o.width),toScreen:e=>i(c(e,o.width)),size:a,local:(e,t)=>i(c(e,t)),angle:e=>n===r?e:-e,side:e=>{let t=e===`right`!==r;return n?t?`bottom`:`top`:t?`right`:`left`}}}function W(e,t,n){let r=null,a=t=>{let r=e.getBoundingClientRect(),i=r.width/e.offsetWidth||1,a=r.height/e.offsetHeight||1,o={width:e.clientWidth,height:e.clientHeight};return U(n.binding,o).toBook({x:(t.clientX-r.left)/i-e.clientLeft,y:(t.clientY-r.top)/a-e.clientTop})},s=i=>{if(r!==null||i.pointerType===`mouse`&&i.button!==0||n.ignoreDragOn!==!1&&i.target instanceof Element&&i.target.closest(n.ignoreDragOn)!==null)return;let o=a(i);r={id:i.pointerId,start:o,startedAt:i.timeStamp};try{e.setPointerCapture(i.pointerId)}catch{}t.pointerDown(o)&&i.preventDefault()},c=e=>{if(r!==null){e.pointerId===r.id&&t.pointerDrag(a(e));return}e.pointerType===`mouse`&&n.hover&&t.hover(a(e))},l=e=>{if(r===null||e.pointerId!==r.id)return;let{start:s,startedAt:c}=r;r=null;let l=a(e),u=l.x-s.x,d=l.y-s.y,f=e.timeStamp-c<250;if(n.swipe&&e.pointerType!==`mouse`&&f&&Math.abs(u)>n.swipeDistance&&Math.abs(d)<n.swipeDistance*2){let e=t.bookRect,n=s.y-e.top<e.height/2?i.top:i.bottom;t.swipe(u>0?o.back:o.forward,n);return}t.pointerUp(l)},u=e=>{r!==null&&e.pointerId===r.id&&(r=null,t.pointerCancel())},d=e=>{r===null&&e.pointerType===`mouse`&&t.hoverEnd()};return e.addEventListener(`pointerdown`,s),e.addEventListener(`pointermove`,c,{passive:!0}),e.addEventListener(`pointerup`,l),e.addEventListener(`pointercancel`,u),e.addEventListener(`pointerleave`,d),()=>{e.removeEventListener(`pointerdown`,s),e.removeEventListener(`pointermove`,c),e.removeEventListener(`pointerup`,l),e.removeEventListener(`pointercancel`,u),e.removeEventListener(`pointerleave`,d)}}function G(e,t,n){let i={width:e,height:t},a=U(n.binding,i),o=a.size(i),s=e=>a.size({width:e,height:e*n.height/n.width}),l=s(n.width),d={x:o.width/2,y:o.height/2},f=l.width/l.height,p=e=>n.layout===r.single||n.layout===r.auto&&e?c.portrait:c.landscape,m=n.size===u.stretch?s(n.minWidth):l,h=p(o.width<m.width*2),g=l.width,_=l.height;if(n.size===u.stretch){g=h===c.portrait?o.width:o.width/2;let e=s(n.maxWidth).width;g>e&&(g=e),_=g/f,_>o.height&&(_=o.height,g=_*f)}return{orientation:h,container:i,rect:{left:h===c.portrait?d.x-g/2-g:d.x-g,top:d.y-_/2,width:g*2,height:_,pageWidth:g}}}function K(e,t){return e.map((e,n)=>{let r=t.has(n)||e.dataset.density===a.hard?a.hard:a.soft;return{element:e,density:r,drawingDensity:r}})}let q={flat:10,bottom:30,hardShadow:40,flipping:50,hardInnerShadow:50,shadow:100},J={book:`opf-book`,page:`opf-page`,side:e=>`opf-page--${e}`,bound:e=>`opf-book--${e}`,flat:`opf-page--flat`,turning:`opf-page--turning`,soft:`opf-page--soft`,hard:`opf-page--hard`,shadow:`opf-shadow`,sheet:`opf-sheet`},Y=[`display`,`position`,`zIndex`,`left`,`top`,`width`,`height`,`transformOrigin`,`transform`,`clipPath`,`backfaceVisibility`];function X(e,t){for(let n of Y)e.style[n]=t[n]??``}function Z(e){return e.length===0?`inset(100%)`:`polygon(${e.map(e=>`${e.x}px ${e.y}px`).join(`, `)})`}var Q=class{shadows;blanks=[];pages=[];saved=new Map;clone=null;hidden=new Set;container;options;axes;constructor(e,t){this.container=e,this.options=t,this.axes=U(t.binding,{width:0,height:0}),e.classList.add(J.book,J.bound(t.binding));let n=t=>{let n=document.createElement(`div`);return n.className=`${J.shadow} ${J.shadow}--${t}`,n.style.display=`none`,e.append(n),n};this.shadows={outer:n(`outer`),inner:n(`inner`),hardOuter:n(`hard-outer`),hardInner:n(`hard-inner`)},this.applyContainerSizing()}setPages(e){for(let t of this.pages)e.some(e=>e.element===t.element)||this.restore(t.element);this.pages=e,this.hidden.clear();for(let t of e)this.saved.has(t.element)||(this.saved.set(t.element,{cssText:t.element.style.cssText,className:t.element.className}),t.element.classList.add(J.page),t.element.parentElement!==this.container&&this.container.append(t.element))}applyContainerSizing(e=c.landscape){let{autoSize:t,size:n,width:i,height:a,minWidth:o,maxWidth:s,layout:l,binding:d}=this.options;if(!t)return;let f=n===u.fixed?i:o,p=n===u.fixed?i:s,m=e===c.portrait?1:2,h=this.container.style;if(h.width=`100%`,H(d))h.minWidth=`${f}px`,h.maxWidth=`${p}px`,h.aspectRatio=`${i} / ${a*m}`;else{let e=l===r.spread?2:1,t=l===r.single?1:2;h.minWidth=`${f*e}px`,h.maxWidth=`${p*t}px`,h.aspectRatio=`${i*m} / ${a}`}}render(e){let{rect:t,flip:n}=e;this.axes=U(this.options.binding,e.container);let r=new Set;for(let t of[e.left,e.right,n?.flipping,n?.bottom])t!=null&&r.add(t);for(let[e,t]of this.pages.entries())r.has(e)?this.hidden.delete(e):this.hidden.has(e)||(X(t.element,{display:`none`}),t.element.classList.remove(J.turning),this.hidden.add(e));let i=n!==null&&this.pages[n.flipping]?.drawingDensity===a.hard;if(e.orientation!==c.portrait&&e.left!==null&&(n!==null&&n.direction===o.back&&i?this.drawHard(e.left,`left`,180+n.hardAngle,`flipping`,t):this.drawFlat(e.left,`left`,t)),e.right!==null&&(n!==null&&n.direction===o.forward&&i?this.drawHard(e.right,`right`,180+n.hardAngle,`flipping`,t):this.drawFlat(e.right,`right`,t)),this.drawSheets(n,i,e),n===null){this.dropClone(),this.hideShadows();return}let s=n.flipping===e.right,l=!i&&s;if(l||this.dropClone(),n.bottom!==null){let e=n.direction===o.back?`left`:`right`;i?this.drawHard(n.bottom,e,0,`bottom`,t):this.drawSoft(n.bottom,e,n.fold.bottomClip,n.fold.bottomPagePosition,0,n.direction,`bottom`,t)}let u=t=>e.orientation===c.portrait?C(t,0):t,d=n.direction===o.forward&&e.orientation!==c.portrait?`left`:`right`;if(i?s||this.drawHard(n.flipping,d,n.hardAngle,`flipping`,t):this.drawSoft(n.flipping,d,u(n.fold.flippingClip),n.fold.activeCorner,n.fold.angle,n.direction,`flipping`,t,l),n.shadow===null)this.hideShadows();else if(i&&e.orientation===c.portrait)this.hideSoftShadows(),this.drawHardCastShadow(n.shadow,t);else if(i){this.hideSoftShadows();let r=n.direction===o.forward?e.left:e.right;this.drawHardShadows(n.shadow,t,{landing:r!==null,lifting:n.bottom!==null})}else{this.hideHardShadows();let{topLeft:e,topRight:r,bottomRight:i,bottomLeft:a}=n.fold.rect;this.drawSoftShadows(n.shadow,u([e,r,i,a]),t)}}element(e,t,n=!1){let r=this.pages[e];if(r===void 0)return null;let i=n?this.cloneOf(r.element):r.element;return i.classList.add(J.page),i.classList.toggle(J.hard,r.density===a.hard),i.classList.toggle(J.soft,r.density===a.soft),i.classList.toggle(J.side(this.axes.side(`left`)),t===`left`),i.classList.toggle(J.side(this.axes.side(`right`)),t===`right`),i}cloneOf(e){if(this.clone?.source===e)return this.clone.element;this.dropClone();let t=e.cloneNode(!0);if(!(t instanceof HTMLElement))throw TypeError(`@openpageflip/core: a page clone is not an element`);t.removeAttribute(`id`);for(let e of t.querySelectorAll(`[id]`))e.removeAttribute(`id`);return t.setAttribute(`aria-hidden`,`true`),t.inert=!0,t.dataset.opfClone=``,e.after(t),this.clone={source:e,element:t},t}dropClone(){this.clone?.element.remove(),this.clone=null}pageSize(e){let t=this.axes.size({width:e.pageWidth,height:e.height});return{width:`${t.width}px`,height:`${t.height}px`}}placement(e,t,n){let r=this.axes.local(t,n),i=this.axes.toScreen({x:e.x+t.x,y:e.y+t.y});return{origin:r,translate:{x:i.x-r.x,y:i.y-r.y}}}spin(e){let t=this.axes.angle(e);return this.axes.vertical?`rotateX(${t}deg)`:`rotateY(${t}deg)`}toward(e){return`to ${this.axes.side(e)}`}drawFlat(e,t,n){let r=this.element(e,t);if(r===null)return;r.classList.add(J.flat),r.classList.remove(J.turning);let i=this.placement({x:t===`right`?n.left+n.pageWidth:n.left,y:n.top},{x:0,y:0},n.pageWidth).translate;X(r,{position:`absolute`,display:`block`,...this.pageSize(n),left:`${i.x}px`,top:`${i.y}px`,zIndex:String(q.flat)})}drawSoft(e,t,n,r,i,a,s,c,l=!1){let u=this.element(e,t,l);if(u===null)return;u.classList.remove(J.flat),u.classList.toggle(J.turning,s===`flipping`);let d=this.placement(_(r,c,a),{x:0,y:0},c.pageWidth),f=Z(n.map(e=>{let t=a===o.back?{x:-e.x+r.x,y:e.y-r.y}:{x:e.x-r.x,y:e.y-r.y};return this.axes.local(S(t,{x:0,y:0},i),c.pageWidth)}));X(u,{position:`absolute`,display:`block`,zIndex:String(q[s]),left:`0`,top:`0`,...this.pageSize(c),transformOrigin:`${d.origin.x}px ${d.origin.y}px`,clipPath:f,transform:`translate3d(${d.translate.x}px, ${d.translate.y}px, 0) rotate(${this.axes.angle(i)}rad)`})}hingedAt(e,t){let n=t.left+t.width/2;return this.placement({x:e===`left`?t.left:n,y:t.top},e===`left`?{x:t.pageWidth,y:0}:{x:0,y:0},t.pageWidth)}drawHard(e,t,n,r,i){let a=this.element(e,t);if(a===null)return;a.classList.remove(J.flat),a.classList.toggle(J.turning,r===`flipping`);let o=this.hingedAt(t,i);X(a,{position:`absolute`,display:`block`,zIndex:String(q[r]),left:`0`,top:`0`,...this.pageSize(i),backfaceVisibility:`hidden`,clipPath:`none`,transformOrigin:`${o.origin.x}px ${o.origin.y}px`,transform:`translate3d(${o.translate.x}px, ${o.translate.y}px, 0) ${this.spin(n)}`})}blank(e){let t=this.blanks[e],n=t??document.createElement(`div`);t===void 0&&(n.className=J.sheet,n.append(document.createElement(`div`)),this.container.append(n),this.blanks.push(n));let r=n.firstElementChild;if(!(r instanceof HTMLDivElement))throw TypeError(`@openpageflip/core: a sheet has lost its paper`);return{edge:n,paper:r}}drawSheets(e,t,n){let r=e?.sheets??[],i=e===null||r.length===0?``:this.innerPaper(e,n),a=n.orientation===c.portrait,s=`width: ${n.container.width}px; height: ${n.container.height}px;`;for(let[c,l]of r.entries()){if(e===null)break;let{edge:r,paper:u}=this.blank(c);r.style.cssText=`display: block; ${s} z-index: ${(t?q.flipping:q.bottom)-1-c}; filter: drop-shadow(0 0 0.75px rgba(0, 0, 0, 0.55));${t?` perspective: inherit;`:``}`;let d=`position: absolute; left: 0; top: 0; background-color: var(--opf-sheet-color, ${i}); filter: brightness(${1-.015*(c+1)});`;if(t){let t=e.direction===o.forward?`right`:`left`,r=this.hingedAt(t,n.rect),i=this.pageSize(n.rect);u.style.cssText=`${d} width: ${i.width}; height: ${i.height}; transform-origin: ${r.origin.x}px ${r.origin.y}px; transform: translate3d(${r.translate.x}px, ${r.translate.y}px, 0) ${this.spin(180+l.hardAngle)};`;continue}let f=(a?C(l.flap,0):l.flap).map(t=>this.axes.toScreen(_(t,n.rect,e.direction)));u.style.cssText=`${d} ${s} clip-path: ${Z(f)};`}for(let e of this.blanks.slice(r.length))e.style.cssText=`display: none`}innerPaper(e,t){let n=e.direction===o.forward?t.right:t.left,r=[e.bottom,n,e.flipping].flatMap(e=>{let t=e===null?void 0:this.pages[e];return t===void 0?[]:[t]}).find(e=>e.density===a.soft),i=r===void 0?``:getComputedStyle(r.element).backgroundColor;return i===``||i===`transparent`||i===`rgba(0, 0, 0, 0)`?`#fff`:i}drawSoftShadows(e,t,n){let r=e.direction===o.forward,i=_(e.pos,n,e.direction),a=e.angle+3*Math.PI/2,s=(t,o,s,c)=>{let l=this.axes.size({width:t,height:n.height*2}),u={x:o,y:100},d=Z(s.map(n=>{let i=r?{x:n.x-e.pos.x,y:n.y-e.pos.y}:{x:-n.x+e.pos.x,y:n.y-e.pos.y};return this.axes.local(S(i,u,a),t)})),f=this.placement({x:i.x-u.x,y:i.y-u.y},u,t);return`display: block; z-index: ${q.shadow}; width: ${l.width}px; height: ${l.height}px; background: linear-gradient(${c}); transform-origin: ${f.origin.x}px ${f.origin.y}px; transform: translate3d(${f.translate.x}px, ${f.translate.y}px, 0) rotate(${this.axes.angle(a)}rad); clip-path: ${d};`};this.shadows.outer.style.cssText=s(e.width,r?0:e.width,[{x:0,y:0},{x:n.pageWidth,y:0},{x:n.pageWidth,y:n.height},{x:0,y:n.height}],`${this.toward(r?`right`:`left`)}, rgba(0, 0, 0, ${e.opacity}), rgba(0, 0, 0, 0)`);let c=e.width*3/4;this.shadows.inner.style.cssText=s(c,r?c:0,t,`${this.toward(r?`left`:`right`)}, rgba(0, 0, 0, ${e.opacity}) 5%, rgba(0, 0, 0, 0.05) 15%, rgba(0, 0, 0, ${e.opacity}) 35%, rgba(0, 0, 0, 0) 100%`)}drawHardShadows(e,t,n){let r=e.progress>100?200-e.progress:e.progress,i=Math.min(t.pageWidth,(100-r)*(2.5*t.pageWidth)/100+20),a=t.left+t.width/2,s=e.direction===o.forward&&e.progress>100||e.direction===o.back&&e.progress<=100,c=e.progress>100,l=c?n.lifting:n.landing,u=c?n.landing:n.lifting,d=this.axes.size({width:i,height:t.height}),f=this.placement({x:a,y:t.top},{x:0,y:0},i),p=`display: block; width: ${d.width}px; height: ${d.height}px; left: ${f.translate.x}px; top: ${f.translate.y}px; transform-origin: ${f.origin.x}px ${f.origin.y}px;`;this.shadows.hardInner.style.cssText=l?`${p} z-index: ${q.hardInnerShadow}; background: linear-gradient(${this.toward(`right`)}, rgba(0, 0, 0, ${e.opacity*r/100}) 5%, rgba(0, 0, 0, 0) 100%); transform: translate3d(0, 0, 0)${s?``:` ${this.spin(180)}`};`:`display: none`,this.shadows.hardOuter.style.cssText=u?`${p} z-index: ${q.hardShadow}; background: linear-gradient(${this.toward(`left`)}, rgba(0, 0, 0, ${e.opacity}) 5%, rgba(0, 0, 0, 0) 100%); transform: translate3d(0, 0, 0)${s?` ${this.spin(180)}`:``};`:`display: none`}drawHardCastShadow(e,t){this.shadows.hardInner.style.cssText=`display: none`;let n=Math.min(100,e.progress)/100*(Math.PI/2),r=t.pageWidth*Math.cos(n)+t.pageWidth/3*Math.sin(n),i=t.left+t.width/2,a=this.axes.size({width:r,height:t.height}),o=this.placement({x:i,y:t.top},{x:0,y:0},r).translate;this.shadows.hardOuter.style.cssText=`display: block; z-index: ${q.hardShadow}; width: ${a.width}px; height: ${a.height}px; left: ${o.x}px; top: ${o.y}px; background: linear-gradient(${this.toward(`right`)}, rgba(0, 0, 0, ${e.opacity}), rgba(0, 0, 0, 0));`}hideSoftShadows(){this.shadows.outer.style.cssText=`display: none`,this.shadows.inner.style.cssText=`display: none`}hideHardShadows(){this.shadows.hardOuter.style.cssText=`display: none`,this.shadows.hardInner.style.cssText=`display: none`}hideShadows(){this.hideSoftShadows(),this.hideHardShadows()}restore(e){let t=this.saved.get(e);t!==void 0&&(e.style.cssText=t.cssText,e.className=t.className,this.saved.delete(e))}destroy(){this.dropClone(),this.hidden.clear();for(let e of this.pages)this.restore(e.element);this.pages=[];for(let e of Object.values(this.shadows))e.remove();for(let e of this.blanks)e.remove();this.blanks.length=0,this.container.classList.remove(J.book,J.bound(this.options.binding));let e=this.container.style;e.width=``,e.minWidth=``,e.maxWidth=``,e.aspectRatio=``}};function $(e,n){let{clock:r=t,...a}=n,o=m(a),s=Array.from(a.pages??e.children).filter(e=>e instanceof HTMLElement);if(s.length===0)throw TypeError(`@openpageflip/core: createBook needs at least one page element`);if(o.startPage>=s.length)throw TypeError(`@openpageflip/core: "startPage" ${o.startPage} is out of range for ${s.length} pages`);let c=V(),l=new Q(e,o),u=matchMedia(`(prefers-reduced-motion: reduce)`),d=()=>{let t=e.clientWidth,{orientation:n}=G(t,e.clientHeight,o);return l.applyContainerSizing(n),G(t,e.clientHeight,o)},f=e=>{let{hardByPosition:t}=P(e.length,`landscape`,o.cover);return K(e,t)},p=f(s);l.setPages(p);let h=new B({...o,get flipDuration(){return u.matches?0:o.flipDuration}},r,{onFrame:e=>l.render(e),onPage:e=>c.emit(`flip`,{page:e}),onState:e=>c.emit(`changeState`,{state:e}),onProgress:e=>c.emit(`flipProgress`,e)},p,d()),g=()=>{let e=d();h.setLayout(e)&&c.emit(`changeOrientation`,{orientation:e.orientation})},_={width:e.clientWidth,height:e.clientHeight},v=null,y=new ResizeObserver(()=>{v===null&&(v=r.requestFrame(()=>{v=null;let t={width:e.clientWidth,height:e.clientHeight};(t.width!==_.width||t.height!==_.height)&&(_=t,g())}))});y.observe(e);let b=W(e,h,o);return h.showPage(o.startPage),queueMicrotask(()=>c.emit(`init`,{page:h.page,orientation:h.currentOrientation})),{get page(){return h.page},get pageCount(){return h.pageCount},get orientation(){return h.currentOrientation},get state(){return h.currentState},get rect(){return h.bookRect},on:c.on,off:c.off,flipNext:(e=i.top)=>h.flipNext(e),flipPrev:(e=i.top)=>h.flipPrev(e),flipTo:(e,t=i.top)=>h.flipTo(e,t),turnTo:e=>h.showPage(e),turnNext:()=>h.showNext(),turnPrev:()=>h.showPrev(),setPages(e){let t=Array.from(e);if(t.length===0)throw TypeError(`@openpageflip/core: setPages needs at least one page element`);p=f(t),l.setPages(p),h.setPages(p),c.emit(`update`,{page:h.page,orientation:h.currentOrientation})},update:g,redraw:()=>h.redraw(),destroy(){y.disconnect(),v!==null&&r.cancelFrame(v),b(),h.destroy(),l.destroy(),c.clear()}}}return e.Binding=s,e.ClickMode=d,e.FlipCorner=i,e.FlipDirection=o,e.FlipState=l,e.Layout=r,e.Orientation=c,e.PageDensity=a,e.SizeMode=u,e.computeFold=O,e.computeLayout=G,e.createBook=$,e})({});

// The finger, and a mouse at the edge. The library folds the page under them. Left alone it would take hold of every
// press, so that no link could be opened, and it would take the way of the turn from the place where the finger
// starts. So a press is kept from it until it has moved sideways. Then the library is sent a press at the outer edge
// of the page that is to turn, and every move, set off by the same distance.
function handOver({ book, stage, width, allowed, start, decided }) {
  const SLIP = 12;      // px a finger moves before it counts
  const FAR = 1 / 4;    // of a page: from here on the page turns
  const FLICK = 30;     // px that are enough
  const QUICK = 250;    // within these ms

  const ours = new WeakSet(); // the events that are sent to the library
  let hold = null;            // the finger or mouse button that is down
  let moved = false;          // the click that follows is the end of a drag

  // The library reads from the time whether the finger was quick.
  function send(type, { id, y }, x, timeStamp = 0) {
    const event = new PointerEvent(type, { pointerId: id, pointerType: "touch", isPrimary: true, clientX: x, clientY: y });
    Object.defineProperty(event, "timeStamp", { value: timeStamp });
    ours.add(event);
    stage.dispatchEvent(event);
  }

  // How far the finger has gone the way of the turn.
  const gone = ({ x, way }, e) => (x - e.clientX) * way;

  // A finger that goes back past its start leaves the page flat.
  function fold(held, e) {
    send("pointermove", { id: held.id, y: e.clientY }, held.edge - Math.max(0, gone(held, e)) * held.way);
  }

  // Put the page back. The library would end a turn whose corner has crossed the fold, so it goes to its start first.
  function letGo() {
    if (!hold?.way) return; // it has not moved yet
    const held = hold;
    hold = null;
    if (!held.folds) return;
    send("pointermove", held, held.edge);
    send("pointercancel", held, held.edge);
  }

  // Nothing is prevented here, so the browser scrolls without waiting for this.
  function on(type, heard) {
    addEventListener(type, (e) => { if (!ours.has(e)) heard(e); }, { capture: true, passive: true });
  }

  on("pointerdown", (e) => {
    moved = false;
    letGo(); // a second finger
    hold = null;
    if (!book.contains(e.target)) return; // also beside the pages, where the thumbs rest on a wide phone
    e.stopPropagation();
    if (e.isPrimary && allowed(e)) hold = { id: e.pointerId, x: e.clientX, y: e.clientY, since: e.timeStamp };
  });

  on("pointermove", (e) => {
    if (e.pointerId !== hold?.id) return;
    if (e.pointerType === "mouse" && !e.buttons) { // its release was never told of, as when a menu opens
      letGo();
      hold = null;
      return;
    }
    if (!hold.way) {
      const dx = e.clientX - hold.x, dy = e.clientY - hold.y;
      if (Math.hypot(dx, dy) < SLIP) return;
      if (Math.abs(dx) <= Math.abs(dy)) { hold = null; return; } // the browser scrolls
      moved = true;
      const way = dx < 0 ? 1 : -1, folds = start(way);
      Object.assign(hold, { way, folds });
      if (folds) {
        const { left, right, top } = stage.getBoundingClientRect();
        hold.edge = way > 0 ? right - 2 : left + 2;
        hold.y = Math.max(hold.y, top + 1); // the library takes hold of nothing at the very top
        send("pointerdown", hold, hold.edge);
      }
    }
    if (!hold.folds) return;
    e.stopPropagation();
    fold(hold, e);
  });

  on("pointerup", (e) => {
    if (e.pointerId !== hold?.id) return;
    const held = hold;
    hold = null;
    if (!held.way) return; // a tap
    const far = gone(held, e), goes = far > FAR * width() || far > FLICK && e.timeStamp - held.since < QUICK;
    if (held.folds) fold(held, e);
    decided(held.way, goes);
    // At the height of the press, because the library takes a slanted drag for no swipe.
    if (held.folds) send("pointerup", held, held.edge - far * held.way, goes ? 1 : QUICK + 1);
  });

  on("pointercancel", (e) => { // the browser scrolls or zooms instead
    if (e.pointerId !== hold?.id) return;
    letGo();
    hold = null;
  });

  return { letGo, dragged: () => moved };
}

// The turning pages. Without this file all spreads stand one below the other.
//
// The library (OpenPageFlip) holds the book: each page lies in a leaf of its stage. The sections are left
// empty and hidden; they keep the addresses and the names. A stop is what is open at one time: sideways the
// two pages of a spread, upright one page. `at` is the open stop, and `aim` the one that the book turns to; at
// rest they are the same.
(() => {
  const EDGE = 0.12; // the outer part of a page that turns it when clicked
  const TURN = 700;  // ms
  const calmly = (u) => u * u * (3 - 2 * u);

  const root = document.documentElement;
  const book = document.querySelector(".book");
  const spreads = [...book.querySelectorAll(".spread")];
  const pages = [...book.querySelectorAll(".page")];
  const sections = new Map(pages.map((p) => [p, p.parentElement]));
  const buttons = [[document.getElementById("prev"), -1], [document.getElementById("next"), 1]];
  const hint = document.querySelector(".hint");
  const live = document.querySelector("[aria-live]");
  const link = document.getElementById("switch");
  const elsewhere = link.getAttribute("href");
  const sideways = matchMedia("(orientation: landscape)");
  const narrow = matchMedia("(max-width: 599px)");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  const stage = document.createElement("div");
  stage.className = "stage";
  stage.setAttribute("role", "region");
  const leaves = new Map(); // page -> the leaf it lies in
  let flip = null;          // the library's book
  let size = "";            // the size of the stage that it was made for

  let stops = [];
  let at = 0, aim = 0;
  let here = "";   // the id of the place the reader is at
  let found = "";  // the same when the open pages were laid out: another one since is the reader's own choice
  const where = new Map(); // the entry or section that each page was last seen open at
  let stayed = null; // {entry, top}: what was brought into view again when the phone was turned
  let held = null; // what had the focus when its page closed or its button went out of use
  let last = null; // what had the focus last, if it was on a page
  let goal = null; // where a followed link leads: the focus goes there
  let chosen = null; // the entry of the 54 that was opened last
  let landed = { on: null, since: 0 }; // the place that the address led to last, and when
  let told = false; // the hint has been dismissed
  try { told = !!sessionStorage.getItem("hint"); } catch { /* storage is off */ }

  const sectionOf = (page) => sections.get(page);
  const pagesOf = (section) => pages.filter((p) => sectionOf(p) === section);
  const leafOf = (page) => leaves.get(page);
  const blank = (page) => page.hasAttribute("data-blank");
  const displayed = (page) => page.getClientRects().length > 0; // a closed page is not

  function stopOf(page) {
    const found = stops.findIndex((s) => s.includes(page));
    return found >= 0 ? found : Math.max(0, stops.findIndex((s) => sectionOf(s[0]) === sectionOf(page)));
  }

  // The book

  const sizeNow = () => `${stage.clientWidth} x ${stage.clientHeight}`;

  // Make the book, or make it again when its size or the way the phone is held has changed, open at this page.
  // A page stays in the leaf it lies in: one that is moved loses how far it was scrolled. No sheet may be turning.
  function build(page) {
    flip?.destroy();
    let next = null;
    for (const p of [...pages].reverse()) {
      let leaf = leafOf(p);
      if (blank(p) && !sideways.matches) { // upright it is left out
        sectionOf(p).append(p);
        leaf?.remove();
        leaves.delete(p);
        continue;
      }
      if (!leaf) {
        leaf = document.createElement("div");
        leaf.className = "leaf";
        leaf.dataset.s = sectionOf(p).id;
        leaf.append(p);
        stage.insertBefore(leaf, next);
        leaves.set(p, leaf);
      }
      next = leaf;
    }
    stops = sideways.matches ? spreads.map(pagesOf) : pages.filter(leafOf).map((p) => [p]);
    at = aim = stopOf(page);
    size = sizeNow();
    const width = Math.max(1, sideways.matches ? stage.clientWidth / 2 : stage.clientWidth);
    flip = OpenPageFlip.createBook(stage, {
      width,
      height: Math.max(1, stage.clientHeight),
      autoSize: false,
      layout: sideways.matches ? "spread" : "single",
      startPage: leafAt(at),
      click: "off",
      hover: false,
      ignoreDragOn: false, // hand.js says which presses it is sent
      shadowOpacity: 0.15,
      flipDuration: TURN / Math.min(1, 2 * width / 1000), // it shortens a turn whose way is under 1000 px
      easing: calmly,
    });
    flip.on("changeState", ({ state }) => {
      if (state === "user_fold") queueMicrotask(bandOnce); // it tells this before it shows the leaf under the page
      if (state !== "read") return;
      flip.redraw(); // it tells this before it has laid the pages flat
      if (at !== aim) {
        at = aim;
        arrived();
        return;
      }
      delete book.dataset.turning; // the page has fallen back
      soon();
    });
    bandOnce();
  }

  // The browser plays the band on a link's target anew each time the target is displayed. It plays once for each
  // change of address: here it goes on from where it would be if its page had never been closed.
  function bandOnce() {
    const on = document.querySelector(":target");
    if (on !== landed.on) landed = { on, since: document.timeline.currentTime };
    for (const a of on?.getAnimations() ?? []) if (a.animationName === "landed") a.startTime = landed.since;
  }

  // The number of the first leaf of a stop, as the library counts them.
  const leafAt = (stop) => stop * stops[stop].length;

  // First of all, because without the library the page must stay as it is without this file.
  const asked = find(location.hash);
  try {
    book.append(stage);
    root.classList.add("js");
    hintOrNot();
    build(document.getElementById(history.state?.page ?? "") || asked.page);
    for (const s of spreads) s.hidden = true;
  } catch (error) {
    console.error(error);
    for (const p of pages) sectionOf(p).append(p);
    stage.remove();
    hint.hidden = true;
    root.classList.remove("js", "hinted");
    return;
  }
  // The browser has the target of the first address only after this file has run, and tells of the band with the next
  // frame. For a page displayed anew that is a frame too late, so there bandOnce is called at once.
  document.addEventListener("animationstart", bandOnce);

  // At rest

  function settled() {
    delete book.dataset.turning;
    const open = stops[at], section = sectionOf(open[0]);
    for (const p of pages) if (!open.includes(p)) for (const d of p.querySelectorAll(".notes[open]")) d.open = false;
    stage.setAttribute("aria-label", section.getAttribute("aria-label"));
    book.dataset.at = section.id;
    if (sideways.matches) delete book.dataset.page; else book.dataset.page = open[0].id;
    offer();
    locate();
    found = here;
    giveFocus();
  }

  function offer() {
    for (const [button, way] of buttons) {
      const off = !stops[aim + way];
      if (off && document.activeElement === button) { held = button; button.blur(); }
      button.disabled = off;
    }
  }

  // The focus. A page that closes, or a button that goes out of use, would drop it, and the
  // keys would no longer scroll. So it is kept in mind and given to the open page.

  function holdFocus() {
    if (document.activeElement?.closest(".page")) held = document.activeElement;
  }

  addEventListener("focusin", (e) => { last = e.target.closest(".page") ? e.target : null; });
  // A press on empty ground takes the focus away, and the reader means it. A change of address does so too.
  let pressed = false;
  addEventListener("mousedown", () => { pressed = true; }, true);
  // A link that is dragged, or a button let go outside the window, brings no mouseup.
  for (const over of ["mouseup", "dragend", "pointercancel", "keydown"]) addEventListener(over, () => { pressed = false; }, true);
  addEventListener("blur", () => { pressed = false; }); // the window's own, not that of an element
  addEventListener("focusout", (e) => { if (pressed && !e.relatedTarget) last = null; });

  const usable = (e) => (e.closest(".page") ? displayed(e.closest(".page")) : !e.disabled);

  function giveFocus() {
    const was = held, to = goal, now = document.activeElement;
    held = goal = null;
    if (!was || (now && now !== document.body && now !== was)) return; // the reader has gone elsewhere
    let next = (to?.matches("details") ? to.querySelector("summary") : to) || (usable(was) ? was : null);
    if (!next) {
      const open = stops[at], side = was.closest(".page")?.classList[1];
      const texts = open.map((p) => p.querySelector(".text")).filter(Boolean);
      next = texts.find((t) => side && t.parentElement.classList.contains(side)) || texts[0]
        || open.find((p) => !blank(p)) || open[0];
    }
    if (next === now) return;
    if (next.tabIndex < 0) next.tabIndex = -1;
    next.focus({ preventScroll: true });
  }

  // Another stop lies open now.
  function arrived() {
    holdFocus();
    stayed = null;
    settled();
    // Upright a spread has two pages with one name: say which.
    const section = sectionOf(stops[at][0]), both = pagesOf(section).filter((p) => !blank(p));
    const which = sideways.matches || both.length < 2 ? "" : ` (${both.indexOf(stops[at][0]) + 1}/${both.length})`;
    live.textContent = section.getAttribute("aria-label") + which;
  }

  // A turn

  const turning = () => flip.state !== "read";

  // A sheet that turns is at its end at once, and one that a finger holds is back. The library ends a turn when it
  // is sent where it is going.
  function land() {
    hand.letGo();
    if (turning()) flip.flipTo(leafAt(aim));
  }

  // Open a stop at once.
  function show(to) {
    land(); // turnTo does not stop a turn
    holdFocus();
    at = aim = to;
    flip.turnTo(leafAt(at));
    bandOnce();
    arrived();
  }

  // Open a stop. Upright the library would lift a page that the reader never opened if the way is longer than one page.
  function go(to, push) {
    land();
    if (push) tell(to);
    const way = Math.sign(to - at), next = to === at + way;
    if (calm.matches || !next && !sideways.matches) { show(to); return; }
    holdFocus();
    aim = to;
    offer();
    book.dataset.turning = way > 0 ? "next" : "prev";
    if (!next) flip.flipTo(leafAt(to));
    else if (way > 0) flip.flipNext();
    else flip.flipPrev();
    bandOnce();
  }

  function press(way) {
    if (stops[aim + way]) go(aim + way, true);
  }

  // The finger, and the mouse at the edge: hand.js. While it holds the page nothing is told, because it may fall back.
  const hand = handOver({
    book,
    stage,
    width: () => stage.clientWidth / stops[at].length,
    // Sideways a swipe on the page beside the open notes still turns.
    // A mouse also selects text, so it can only pull the page at its edge, beside the text.
    allowed: (e) => !zoomed() && !e.target.closest(".notes[open]") && (e.pointerType !== "mouse"
      || !e.button && edgeAt(e.clientX) !== 0 && !e.target.closest("a, summary, p, h1, h2, h3, li")),
    start(way) {
      land();
      if (calm.matches || !stops[at + way]) return false;
      book.dataset.turning = way > 0 ? "next" : "prev";
      return true;
    },
    decided(way, goes) {
      if (!goes || !stops[at + way]) return;
      if (!turning()) { go(at + way, true); return; } // without motion there is no fold
      tell(at + way);
      holdFocus();
      aim = at + way;
      offer();
    },
  });

  // The address names a stop as soon as the sheet that leads to it is on its way, so that the browser's Back during
  // a turn takes back this turn and not the one before it.
  function tell(to) {
    const page = stops[to].find((p) => !blank(p));
    if (history.state?.link !== undefined) history.replaceState({ page: history.state.page }, ""); // turned away: see keep()
    history.pushState({ page: page.id }, "", `#${sectionOf(page).id}`);
  }

  // The page that the address and its state name.
  const named = () => document.getElementById(history.state?.page ?? "") || find(location.hash).page;

  // The address

  function find(hash) {
    let id = "";
    try { id = decodeURIComponent(hash.slice(1)); } catch { /* not an address of ours */ }
    const element = id ? document.getElementById(id) : null;
    const page = element?.closest(".page"), section = page ? sectionOf(page) : element?.closest(".spread");
    if (!section) return { page: pages.find((p) => !blank(p)) };
    return { page: page || pagesOf(section).find((p) => !blank(p)), element: page && page !== element ? element : null };
  }

  // What is seen of a page of text: the running head lies over its top.
  function frameOf(box) {
    const { top, bottom } = box.getBoundingClientRect(), head = box.querySelector("h2");
    const over = head && getComputedStyle(head).position === "sticky" ? head.offsetHeight : 0;
    return { top: top + over, bottom };
  }

  // Tab brings what it reaches into view. But if a key such as End was still scrolling the page
  // (Chromium takes some 150 ms), the rest of that scroll carries it out again. So the page is watched
  // until it has been still for 8 frames and 130 ms (such a scroll pauses for a frame or two; its first
  // scrollend comes too early), looked at once, and then left alone: whatever scrolls it later is meant.
  let tabbed = false, watch = 0;
  const leave = () => { cancelAnimationFrame(watch); };
  addEventListener("keydown", (e) => { tabbed = e.key === "Tab"; leave(); }, true);
  for (const other of ["pointerdown", "wheel"]) addEventListener(other, leave, { passive: true, capture: true });
  addEventListener("focusin", (e) => {
    const sought = e.target, box = tabbed && sought.parentElement?.closest(".text, .body");
    tabbed = false;
    leave();
    if (!box) return;
    let was = box.scrollTop, still = 0, since = performance.now();
    const look = (now) => {
      if (box.scrollTop === was) still += 1;
      else [was, still, since] = [box.scrollTop, 0, now];
      if (still < 8 || now - since < 130) watch = requestAnimationFrame(look);
      else intoView(sought, box);
    };
    watch = requestAnimationFrame(look);
  });

  function intoView(sought, box) {
    const { top, bottom } = sought.getBoundingClientRect(), frame = frameOf(box);
    if (bottom - top > frame.bottom - frame.top) return; // higher than the page: any part of it will do
    if (top < frame.top) box.scrollTop += Math.floor(top - frame.top);
    else if (bottom > frame.bottom) box.scrollTop += Math.ceil(bottom - frame.bottom);
  }

  function unfold(element) {
    for (let d = element.closest("details"); d; d = d.parentElement.closest("details")) d.open = true;
  }

  // A closed page has no size and cannot be scrolled, and one that turns lies askew: do this with its leaf laid out
  // flat, but not seen.
  function laidOut(page, work) {
    if (displayed(page) && !turning()) { work(); return; }
    const { style } = leafOf(page), was = style.cssText;
    style.cssText += "; display: block; visibility: hidden; transform: none";
    work();
    style.cssText = was;
  }

  // Bring a place into view inside its page, and open it if it is closed. A page that is only laid
  // out anew (`still`) opens nothing.
  function reveal(element, still) {
    if (!element) return;
    if (!still) unfold(element);
    const box = element.closest(".text, .body");
    if (!box) return;
    laidOut(element.closest(".page"), () => {
      const margin = parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
      box.scrollTop += element.getBoundingClientRect().top - frameOf(box).top - margin;
    });
  }

  // What an entry opens under the edge of its page would not be seen: the page scrolls, but
  // never so far that the name leaves it.
  function showAll(entry) {
    const box = entry.closest(".text");
    laidOut(box.closest(".page"), () => {
      const { top, bottom } = entry.getBoundingClientRect(), frame = frameOf(box);
      box.scrollTop += Math.max(0, Math.min(bottom - frame.bottom, top - frame.top));
    });
  }

  book.addEventListener("toggle", (e) => {
    if (e.target.closest("[data-opf-clone]")) return; // the library's copy of a turning page tells of its open entries
    if (e.target.matches("[data-people][open]")) {
      chosen = e.target;
      showAll(chosen);
    }
    soon();
  }, true);

  // A link on a page is followed: the address that is left keeps the link and how far its page or
  // notes were scrolled, because the notes close with their page. The way back restores them. Sideways the
  // link may be on the other page of the spread (`from`) than the one that the address names; that one
  // stays the page of this address, or the other would be in the history twice. During
  // a turn the link may be on the page that is being left: the address is already that of the other.
  function keep(a) {
    const page = a.closest(".page");
    if (stopOf(page) !== stopOf(named())) return;
    history.replaceState({ page: named().id, from: page.id, link: [...page.querySelectorAll("a")].indexOf(a),
                           top: a.closest(".text, .body")?.scrollTop }, "");
  }

  function putBack(stop) {
    const { from, link, top } = history.state ?? {};
    const page = document.getElementById(from ?? ""), a = page?.querySelectorAll("a")[link];
    if (!a) return null;
    if (!stop.includes(page)) { // upright the page of the link stays closed, and the other one is read now
      history.replaceState({ page: history.state.page }, "");
      return null;
    }
    unfold(a);
    if (top !== undefined) laidOut(page, () => { a.closest(".text, .body").scrollTop = top; });
    return a;
  }

  // The address has changed: a link on a page, or the browser's back and forward.
  function follow(atOnce) {
    const { page, element } = find(location.hash);
    const to = stopOf(document.getElementById(history.state?.page ?? "") || page);
    if (to !== aim || at === aim) land();
    reveal(element);
    goal = putBack(stops[to]) ?? element;
    held ??= last; // a change of address makes the browser drop the focus, before or after it tells
    if (to !== aim) { if (atOnce) show(to); else go(to, false); return; }
    if (turning()) return; // the focus is given when the sheet has landed
    locate();
    found = here;
    giveFocus();
  }

  // The link to the other language opens the same place. Only what is open counts, and in a
  // page of text the entry that was opened, or else the last entry or section that has reached its top.
  function locate() {
    if (turning()) return;
    const open = stops[at], section = sectionOf(open[0]);
    const first = pagesOf(section).find((p) => !blank(p));
    for (const page of open) where.set(page, placeOn(page));
    const places = open.map((page) => where.get(page)).filter(Boolean);
    here = (places.find((p) => p === chosen) ?? places.at(-1))?.id
      ?? (sideways.matches || open[0] === first ? section.id : open[0].id);
    link.setAttribute("href", `${elsewhere}#${here}`);
  }

  function placeOn(page) {
    const box = page.querySelector(".text");
    if (!box) return null;
    const frame = frameOf(box);
    const seen = (e) => { const r = e.getBoundingClientRect(); return r.top < frame.bottom - 40 && r.bottom > frame.top + 24; };
    if (chosen?.open && box.contains(chosen) && seen(chosen)) return chosen;
    // The last sections cannot reach the top. The one the reader was at when the phone was turned counts as
    // long as nothing scrolls the page, or else the one that was asked for.
    if (stayed?.top === box.scrollTop && box.contains(stayed.entry) && seen(stayed.entry)) return stayed.entry;
    if (box.scrollTop + box.clientHeight >= box.scrollHeight - 2) {
      const asked = find(location.hash).element?.closest("[data-place]");
      if (asked && box.contains(asked) && seen(asked)) return asked;
    }
    // A place reached by its link stands 16 px under the edge; allow for rounding. The first entry
    // of a page that has not been scrolled is at the edge too, but there the page itself is the place.
    return box.scrollTop > 0 ? [...box.querySelectorAll("[data-place]")]
      .filter((p) => p.getBoundingClientRect().top <= frame.top + 24).pop() : null;
  }

  // Clicks and keys

  let selected = false; // there was selected text when the button went down
  const zoomed = () => (window.visualViewport?.scale ?? 1) > 1.02;
  const marked = () => !(getSelection()?.isCollapsed ?? true);

  // -1 or 1 on the outer edge of the left or the right page.
  function edgeAt(x) {
    const { left, right, width } = stage.getBoundingClientRect(), edge = EDGE * width / stops[at].length;
    return x < left + edge ? -1 : x > right - edge ? 1 : 0;
  }

  // A page that is given the focus shows no ring to a reader who uses a mouse or a finger.
  addEventListener("pointerdown", () => { root.classList.add("pointed"); selected = marked(); }, true);
  addEventListener("keydown", () => root.classList.remove("pointed"), true);

  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || e.buttons) return;
    const way = edgeAt(e.clientX);
    book.toggleAttribute("data-edge", way !== 0 && book.contains(e.target) && !!stops[aim + way]);
  });

  // The click that ends a drag. One that a key makes has no detail.
  book.addEventListener("click", (e) => {
    if (!hand.dragged() || !e.detail) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);

  book.addEventListener("click", (e) => {
    if (selected || marked() || zoomed()) return;
    if (e.target.closest("a, button, summary, .notes[open]")) return;
    const way = edgeAt(e.clientX);
    if (way) press(way);
  });

  // Quick clicks at the edge are presses, not the choice of a word.
  book.addEventListener("mousedown", (e) => {
    if (e.detail > 1 && edgeAt(e.clientX) && !e.target.closest(".notes[open]")) e.preventDefault();
  });

  for (const [button, way] of buttons) button.addEventListener("click", () => press(way));

  addEventListener("keydown", (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) return;
    const notes = stops[at].map((p) => p.querySelector(".notes[open]")).find(Boolean);
    if (e.key === "Escape" && notes) {
      notes.open = false;
      notes.querySelector("summary").focus();
    }
    const way = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!way || notes && !turning()) return; // the notes of a page that is being left do not count
    e.preventDefault();
    if (!(e.repeat && turning())) press(way); // a key held down turns one sheet after the other
  });

  // The hint, on a phone held upright until it is dismissed or the phone is turned

  function hintOrNot() {
    if (sideways.matches && !told) dismiss();
    hint.hidden = told || !narrow.matches;
    root.classList.toggle("hinted", !hint.hidden);
  }

  function dismiss() {
    told = true;
    try { sessionStorage.setItem("hint", "seen"); } catch { /* storage is off */ }
  }

  hint.querySelector("button").addEventListener("click", () => { dismiss(); hintOrNot(); });

  // The phone is turned: the same page, and in a page of text the same entry. Sideways two pages are open.
  // Upright the one that the address names opens, or if the reader has gone to an entry since, the page of that
  // entry, and so does the page of a link that was followed and come back to. This is then a place of its own:
  // the one in the address stays in the history.
  function rotated() {
    const moving = at !== aim, were = new Map(where); // the lines break elsewhere already
    land();
    const place = here === found ? null : document.getElementById(here)?.closest(".page");
    const page = place ?? document.getElementById(history.state?.from ?? "") ?? named(), entry = moving ? null : were.get(page);
    hintOrNot();
    holdFocus();
    build(page);
    settled();
    if (stopOf(named()) !== at) tell(at);
    if (entry) {
      reveal(entry, true);
      stayed = { entry, top: entry.closest(".text").scrollTop };
      locate();
    }
    found = here;
  }

  let waiting = false, resized = false;
  function soon() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      waiting = false;
      locate();
      if (resized) found = here;
      resized = false;
    });
  }

  addEventListener("scroll", soon, { passive: true, capture: true }); // the pages of text scroll, not the window
  // The library keeps the size of the page that it was given. In a window of another size the lines break
  // elsewhere: another entry at the top is not the reader's choice.
  new ResizeObserver(() => {
    if (size === sizeNow()) return;
    land();
    resized ||= here === found;
    build(stops[at][0]);
    soon();
  }).observe(book); // not the stage: the library, made anew in here, observes that, and Safari calls two in one frame an error
  // One change brings two events. Between them the browser scrolls to the place in the address, and the
  // reader may have turned on.
  let popped = "";
  addEventListener("popstate", (e) => { popped = location.href; follow(e.hasUAVisualTransition); });
  addEventListener("hashchange", (e) => {
    bandOnce(); // now the browser has the new target
    if (e.newURL !== popped) { follow(false); return; }
    const a = putBack(stops[aim]);
    if (turning()) { // the focus is given when the sheet has landed
      const { element } = find(location.hash);
      if (a || !element) return;
      reveal(element, true); // the browser has scrolled to it on a page that lay askew
      if (element.matches("[data-people][open]")) showAll(element);
      return;
    }
    goal = a;
    held ??= last; // Chrome has dropped the focus once more
    giveFocus();
  });
  // A link to the address that is already there changes nothing the browser would tell of.
  book.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    last = a; // Safari gives a link that is clicked no focus
    if (a.hash === location.hash) follow(false); else keep(a);
  });
  link.addEventListener("click", () => { land(); locate(); });
  sideways.addEventListener("change", rotated);
  narrow.addEventListener("change", hintOrNot);
  window.visualViewport?.addEventListener("resize", () => book.toggleAttribute("data-zoomed", zoomed()));

  // Open the book

  // The keys can scroll these. Each has a name, or a screen reader would read out all that is in it.
  for (const box of book.querySelectorAll(".text, .notes .body")) {
    const name = box.matches(".body") ? box.parentElement.querySelector(".open") : box.querySelector("h2");
    box.tabIndex = 0;
    if (!name) continue;
    name.id ||= `${box.closest("[id]").id}-name`;
    box.setAttribute("role", "group");
    box.setAttribute("aria-labelledby", name.id);
  }
  settled();
  reveal(asked.element);
  locate();
  // The font can change where the lines break. If the reader has not moved yet, look again.
  const box = asked.element?.closest(".text, .body"), top = box?.scrollTop;
  document.fonts?.ready.then(() => {
    if (box && box.scrollTop === top) { reveal(asked.element); locate(); }
  });
})();
