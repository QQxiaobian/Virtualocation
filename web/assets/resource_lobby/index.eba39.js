System.register("chunks:///_virtual/Layout_UILogo.ts",["./rollupPluginModLoBabelHelpers.js","cc"],(function(o){var t,n,e,r;return{setters:[function(o){t=o.inheritsLoose},function(o){n=o.cclegacy,e=o._decorator,r=o.Component}],execute:function(){var u;n._RF.push({},"e75689zuYdPp71HOs+pJYS2","Layout_UILogo",void 0);var c=e.ccclass;e.property,o("Layout_UILogo",c("Layout_UILogo")(u=function(o){function n(){return o.apply(this,arguments)||this}t(n,o);var e=n.prototype;return e.start=function(){},e.update=function(o){},n}(r))||u);n._RF.pop()}}}));

System.register("chunks:///_virtual/resource_lobby",["./Layout_UILogo.ts","./UI_Logo.ts"],(function(){return{setters:[null,null],execute:function(){}}}));

System.register("chunks:///_virtual/UI_Logo.ts",["./rollupPluginModLoBabelHelpers.js","cc","./Layout_UILogo.ts"],(function(o){var t,n,e;return{setters:[function(o){t=o.inheritsLoose},function(o){n=o.cclegacy},function(o){e=o.Layout_UILogo}],execute:function(){var u;n._RF.push({},"e5380WtFVdHUp2O57Rv/E0h","UI_Logo",void 0);o("UI_Logo",nt.DefineUI("UI_Logo")(u=nt_class(nt.ModuleDef.RESOURCE_LOBBY)(u=function(o){function n(){return o.call(this,"ui/logo/UI_Logo",nt.GameUILayers.HUD,e)||this}return t(n,o),n.prototype.onCreated=function(){},n}(tgx.UIController))||u)||u);n._RF.pop()}}}));

(function(r) {
  r('virtual:///prerequisite-imports/resource_lobby', 'chunks:///_virtual/resource_lobby'); 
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