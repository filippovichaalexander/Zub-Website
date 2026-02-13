import { mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';
import { _ as _export_sfc } from './server.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'vue-router';

const _sfc_main$1 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
  _push(`<svg${ssrRenderAttrs(mergeProps({
    class: "svg-defs",
    "aria-hidden": "true"
  }, _attrs))}><defs><clipPath id="about-tile-main" clipPathUnits="objectBoundingBox"><path d="
          M 0.742,1.000
          L 0.046,1.000
          C 0.021,1.000 0.000,0.966 0.000,0.927
          L 0.000,0.073
          C 0.000,0.034 0.021,0.000 0.046,0.000
          L 0.945,0.000
          C 0.978,0.000 1.000,0.051 0.989,0.098
          L 0.785,0.952
          C 0.778,0.981 0.761,1.000 0.742,1.000
          Z
        "></path></clipPath><clipPath id="about-tile-reliability" clipPathUnits="objectBoundingBox"><path d="
          M 0.820,0.952
          C 0.814,0.981 0.798,1.000 0.781,1.000
          L 0.041,1.000
          C 0.012,1.000 -0.007,0.948 0.003,0.900
          L 0.181,0.048
          C 0.187,0.019 0.203,0.000 0.220,0.000
          L 0.959,0.000
          C 0.988,0.000 1.007,0.052 0.997,0.100
          L 0.820,0.952
          Z
        "></path></clipPath><clipPath id="about-tile-photo" clipPathUnits="objectBoundingBox"><path d="
          M 1.000,0.926
          C 1.000,0.967 0.989,1.000 0.947,1.000
          L 0.062,1.000
          C 0.025,1.000 -0.001,0.948 0.013,0.900
          L 0.240,0.048
          C 0.248,0.019 0.267,0.000 0.289,0.000
          L 0.947,0.000
          C 0.989,0.000 1.000,0.033 1.000,0.074
          V 0.926
          Z
        "></path></clipPath><clipPath id="about-tile-tech" clipPathUnits="objectBoundingBox"><path d="
          M 0.875,0.952
          C 0.872,0.981 0.859,1.000 0.850,1.000
          L 0.027,1.000
          C 0.012,1.000 0.000,0.967 0.000,0.926
          V 0.074
          C 0.000,0.033 0.012,0.000 0.027,0.000
          L 0.968,0.000
          C 0.987,0.000 1.000,0.052 0.994,0.100
          L 0.876,0.952
          Z
        "></path></clipPath><clipPath id="about-tile-area" clipPathUnits="objectBoundingBox"><path d="
          M 0.960,1.000
          L 0.048,1.000
          C 0.019,1.000 -0.007,0.949 0.010,0.902
          L 0.187,0.047
          C 0.193,0.019 0.208,0.000 0.225,0.000
          L 0.960,0.000
          C 0.986,0.000 1.000,0.073 1.000,0.146
          V 0.927
          C 1.000,0.967 0.986,1.000 0.960,1.000
          Z
        "></path></clipPath><clipPath id="about-tile-main--sm" clipPathUnits="objectBoundingBox"><path d="
          M 0.049,0.003
          C 0.023,0.003 0.002,0.037 0.002,0.08
          L 0.002,0.919
          C 0.002,0.965 0.026,1.000 0.053,0.996
          L 0.956,0.852
          C 0.980,0.848 0.998,0.815 0.998,0.775
          L 0.998,0.08
          C 0.998,0.037 0.977,0.003 0.951,0.003
          L 0.049,0.003
          Z
        "></path></clipPath><clipPath id="about-tile-reliability--sm" clipPathUnits="objectBoundingBox"><path d="
          M 0.951,0.929
          C 0.978,0.929 1.000,0.894 1.000,0.849
          L 1.000,0.08
          C 1.000,0.033 0.975,0 0.946,0.000
          L 0.044,0.145
          C 0.019,0.149 0.000,0.183 0.000,0.224
          L 0.000,0.849
          C 0.000,0.894 0.022,0.929 0.049,0.929
          L 0.951,0.929
          Z
        "></path></clipPath><clipPath id="about-tile-photo--sm" clipPathUnits="objectBoundingBox"><path d="
          M 0.951,0.000
          C 0.978,0.000 1.000,0.036 1.000,0.08
          L 1.000,0.895
          C 1.000,0.939 0.978,0.975 0.951,0.975
          L 0.049,0.975
          C 0.022,0.975 0.000,0.939 0.000,0.895
          L 0.000,0.08
          C 0.000,0.036 0.022,0.000 0.049,0.000
          L 0.951,0.000
          Z
        "></path></clipPath><clipPath id="about-tile-tech--sm" clipPathUnits="objectBoundingBox"><path d="
          M 0.951,0.000
          C 0.978,0.000 1.000,0.031 1.000,0.071
          L 1.000,0.788
          C 1.000,0.825 0.981,0.855 0.956,0.859
          L 0.054,0.996
          C 0.025,1.000 0.000,0.968 0.000,0.925
          L 0.000,0.071
          C 0.000,0.032 0.022,0.000 0.049,0.000
          L 0.951,0.000
          Z
        "></path></clipPath><clipPath id="about-tile-area--sm" clipPathUnits="objectBoundingBox"><path d="
          M 0.951,0.996
          C 0.978,0.996 0.998,0.963 0.998,0.924
          L 0.998,0.075
          C 0.998,0.032 0.974,0 0.946,0.003
          L 0.044,0.146
          C 0.020,0.150 0.002,0.181 0.002,0.218
          L 0.002,0.924
          C 0.002,0.964 0.023,0.996 0.049,0.996
          L 0.951,0.996
          Z
        "></path></clipPath></defs></svg>`);
}
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AboutClipPaths.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_0 = /* @__PURE__ */ Object.assign(_export_sfc(_sfc_main$1, [["ssrRender", _sfc_ssrRender$1]]), { __name: "AboutClipPaths" });
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_AboutClipPaths = __nuxt_component_0;
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "landing" }, _attrs))}><section class="landing__section about"><div class="about__grid">`);
  _push(ssrRenderComponent(_component_AboutClipPaths, null, null, _parent));
  _push(`<article class="about__tile about__tile--main"><div class="about__tile-content"><div class="about__value">15<span>+</span></div><p class="about__kicker">лет на рынке недвижимости</p></div></article><article class="about__tile about__tile--reliability"><div class="about__tile-content"><h2 class="about__title">НАДЕЖНОСТЬ</h2><p class="about__text"> Стабильная работа без задержек, прозрачные договоры и честные отношения с каждым покупателем <br> на протяжении всего сотрудничества. </p></div></article><article class="about__tile about__tile--photo"><div class="about__photo-content"><h2 class="about__photo-count">6000</h2><p class="about__photo-caption">Довольных семей <br> в сданных объектах</p></div></article><article class="about__tile about__tile--tech"><div class="about__tile-content"><h2 class="about__subtitle">СОВРЕМЕННЫЕ ТЕХНОЛОГИИ</h2><p class="about__text"> Применение качественных материалов и передовых строительных решений для создания энергоэффективного и экологически чистого жилья. </p></div></article><article class="about__tile about__tile--area"><div class="about__tile-content"><p class="about__value about__value--large">1<span class="about__value about__value--small">млн м<sup>2</sup></span></p><p class="about__area-caption">коттеджных поселков и жилых районов</p></div></article></div></section></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { index as default };
//# sourceMappingURL=index-BEeOBFe3.mjs.map
