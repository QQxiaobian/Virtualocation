System.register("chunks:///_virtual/HeartSharedComponent.ts",["./rollupPluginModLoBabelHelpers.js","cc"],(function(t){var e,n,o,r,a,i,s,u,d;return{setters:[function(t){e=t.inheritsLoose,n=t.asyncToGenerator,o=t.regeneratorRuntime},function(t){r=t.cclegacy,a=t.Layout,i=t.instantiate,s=t.Animation,u=t.Component,d=t.Prefab}],execute:function(){r._RF.push({},"c954eKH3JJFJ6xjDZzDXcx1","HeartSharedComponent",void 0);t("HeartSharedComponent",function(t){function r(){for(var e,n=arguments.length,o=new Array(n),r=0;r<n;r++)o[r]=arguments[r];return(e=t.call.apply(t,[this].concat(o))||this).count=0,e.lastCount=0,e.maxDisplayCount=3,e.heartNode=void 0,e.loaded=!1,e}e(r,t);var u=r.prototype;return u.start=function(){this.loadPrefab(),this.initComponent()},u.initComponent=function(){this.node.getComponent(a)||this.node.addComponent(a);var t=this.node.getComponent(a);t.type=a.Type.HORIZONTAL,t.resizeMode=a.ResizeMode.CONTAINER,t.spacingX=24},u.loadPrefab=function(){var t=n(o().mark((function t(){return o().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!this.loaded){t.next=2;break}return t.abrupt("return");case 2:return t.next=4,nt.ResourceMgr.inst.loadBundleRes("ui_player_shared_heart","Prefab/HeartItem",d);case 4:this.heartNode=t.sent,this.loaded=!0,this.updateHeart();case 7:case"end":return t.stop()}}),t,this)})));return function(){return t.apply(this,arguments)}}(),u.setCount=function(t){this.count=t,this.updateHeart()},u.updateHeart=function(){var t=this;if(this.loaded&&this.node.isValid){var e=this.count>this.maxDisplayCount?this.maxDisplayCount:this.count,n=this.lastCount-e;this.lastCount=e,this.node.removeAllChildren();for(var o=0;o<e;o++){var r=i(this.heartNode);this.node.addChild(r)}for(var a=function(){var e=i(t.heartNode);t.node.addChild(e);var n=e.getComponent(s);n.on(s.EventType.FINISHED,(function(){e.destroy()})),n.play()},u=0;u<n;u++)a()}},r}(u));r._RF.pop()}}}));

System.register("chunks:///_virtual/index3.ts",["cc","./HeartSharedComponent.ts"],(function(){var e,t;return{setters:[function(t){e=t.cclegacy},function(e){t=e.HeartSharedComponent}],execute:function(){e._RF.push({},"0510e6VkRFA+ZH1ebu8AuNT","index",void 0),nt.GameMgr.registerShared("Heart",{Component:t}),e._RF.pop()}}}));

System.register("chunks:///_virtual/ui_player_shared_heart",["./HeartSharedComponent.ts","./index3.ts"],(function(){return{setters:[null,null],execute:function(){}}}));

(function(r) {
  r('virtual:///prerequisite-imports/ui_player_shared_heart', 'chunks:///_virtual/ui_player_shared_heart'); 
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