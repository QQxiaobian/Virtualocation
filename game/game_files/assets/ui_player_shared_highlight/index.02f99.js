System.register("chunks:///_virtual/index4.ts",["cc","./SharedHighlight.ts"],(function(){var e,t;return{setters:[function(t){e=t.cclegacy},function(e){t=e.SharedHighlightComponent}],execute:function(){e._RF.push({},"00cd2jJ1INKN5PjianFA8FC","index",void 0),nt.GameMgr.registerShared("Highlight",{Component:t}),e._RF.pop()}}}));

System.register("chunks:///_virtual/SharedHighlight.ts",["./rollupPluginModLoBabelHelpers.js","cc"],(function(t){var i,e,n,h,o,r,a,c,l,g,s,d;return{setters:[function(t){i=t.inheritsLoose,e=t.extends,n=t.asyncToGenerator,h=t.regeneratorRuntime},function(t){o=t.cclegacy,r=t._decorator,a=t.Node,c=t.UITransform,l=t.Graphics,g=t.Vec3,s=t.tween,d=t.Component}],execute:function(){var u,f;o._RF.push({},"bbfd8UrjyhNbrV8nxNFy03I","SharedHighlight",void 0);var p=r.ccclass;r.property,t("SharedHighlightComponent",p("SharedHighlightComponent")(((f=function(t){function o(){for(var i,e=arguments.length,n=new Array(e),h=0;h<e;h++)n[h]=arguments[h];return(i=t.call.apply(t,[this].concat(n))||this).theme="default",i.highlightNode=null,i}i(o,t);var r=o.prototype;return r.start=function(){},o.clearHighlight=function(){o.highlightList.forEach((function(t){o.unhighlight(t)}))},o.highlight=function(t,i){void 0===i&&(i={});var e=t.getComponent(o);e||(e=t.addComponent(o)),i.theme&&(e.theme=i.theme),e.highlight(i),o.highlightList.push(t)},o.unhighlight=function(t){var i=t.getComponent(o);i||(i=t.addComponent(o)),i.unhighlight(),o.highlightList=o.highlightList.filter((function(i){return i!==t}))},r.highlight=function(t){switch(void 0===t&&(t={}),this.theme){case"default":this.drawCircle(this.node,e({color:"29FF00",duration:.5},t));break;case"scale":this.scale()}},r.unhighlight=function(){switch(this.theme){case"default":this.hideCircle()}},r.drawCircle=function(t,i){var e=this;return void 0===i&&(i={}),new Promise((function(n){var h=t.getChildByName("highlightNode")||t.getChildByName("highlight/highlightNode"),o=i,r=o.duration,s=void 0===r?.5:r,d=o.color,u=void 0===d?"29FF00":d,f=o.minLineWidth,p=void 0===f?10:f;h||((h=new a("highlightNode")).addComponent(c),h.addComponent(l),t.addChild(h),h.layer=t.layer),e.highlightNode=h,e.highlightNode.active=!0;var m=h.getComponent(l);if(m||(m=h.addComponent(l)),!h||!m)return n(null);var v=new g(0,0,0),C=h.parent.getComponent(c),w=.8*Math.min(C.contentSize.width,C.contentSize.height);h.getComponent(c).setContentSize(w,w),h.setPosition(v),h.active=!0;var y=i.lineWidth||Math.max(w/20,p);e.anim(s,(function(t){if(m){m.clear(),m.lineWidth=y;var i=w/2;m.strokeColor.fromHEX(u);var e=Math.PI/2,n=e+2*Math.PI*t;m.arc(0,0,i,e,n,!0),m.stroke()}})).then(n,n)}))},r.hideCircle=function(){this.highlightNode&&(this.highlightNode.active=!1)},r.scale=function(){var t=n(h().mark((function t(){return h().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:1.2,s(this.node).to(.2,{scale:new g(1.2,1.2,1)}).to(.1,{scale:new g(1,1,1)}).start();case 2:case"end":return t.stop()}}),t,this)})));return function(){return t.apply(this,arguments)}}(),r.anim=function(t,i){return void 0===t&&(t=0),void 0===i&&(i=function(t){}),new Promise((function(e){t<=0?e():s({n:0}).to(t,{n:100},{onUpdate:function(t,e){i(e)},onComplete:function(){e()}}).start()}))},r.update=function(t){},o}(d)).highlightList=[],u=f))||u);o._RF.pop()}}}));

System.register("chunks:///_virtual/SharedHighlightDef.ts",["cc"],(function(){var e;return{setters:[function(c){e=c.cclegacy}],execute:function(){e._RF.push({},"9bcccJKLUBDUofUFn0YNPiV","SharedHighlightDef",void 0),e._RF.pop()}}}));

System.register("chunks:///_virtual/ui_player_shared_highlight",["./SharedHighlight.ts","./SharedHighlightDef.ts","./index4.ts"],(function(){return{setters:[null,null,null],execute:function(){}}}));

(function(r) {
  r('virtual:///prerequisite-imports/ui_player_shared_highlight', 'chunks:///_virtual/ui_player_shared_highlight'); 
})(function(mid, cid) {
    System.register(mid, [cid], function (_export, _context) {
    return {
        setters: [function(_m) {
            var _exportObj = {};

            for (var _key in _m) {
              if (_key !== "default" && _key !== "__esModule") _exportObj[_key] = _m[_key];
            }
      
            _export(_exportObj);
        }],
        execute: function () { }
    };
    });
});