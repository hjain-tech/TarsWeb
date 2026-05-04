/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

import Vue from 'vue';
// import './assets/icon-font/iconfont.css'
import store from "../store/store"

import './plugins/ajax';
import './plugins/common';

import k8sApp from './k8sApp';
import router from './router/k8s';

//调用链需要
import vuescroll from "vuescroll"; //引入vuescroll
import "vuescroll/dist/vuescroll.css"; //引入vuescroll样式

import {
  i18n,
  loadLang
} from './locale/i18n'

import ElementUI from 'element-ui';

import "./assets/theme/element-to-let/index.css"

import './plugins/ui';

import $ from "n-zepto";

import 'viewerjs/dist/viewer.css';
import Viewer from 'v-viewer';

Vue.config.productionTip = false;

/* eslint-disable no-new */
loadLang.call(this).then(() => {
  Vue.use(Viewer);

  Vue.use(ElementUI, {
    i18n: (key, value) => i18n.t(key, value)
  });

  Vue.use(vuescroll); //使用

  new Vue({
    i18n: i18n,
    el: '#app',
    router,
    store,
    components: {
      k8sApp
    },
    template: '<k8sApp/>'
  });
})