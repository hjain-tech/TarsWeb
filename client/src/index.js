/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

import Vue from 'vue';

import store from "../store/store"

//调用链需要
import vuescroll from "vuescroll"; //引入vuescroll
import "vuescroll/dist/vuescroll.css"; //引入vuescroll样式

import ElementUI from 'element-ui';
import "./assets/theme/element-to-let/index.css"

import './plugins/ui';
import './plugins/ajax';
import './plugins/common';

import $ from "n-zepto";

import indexApp from './indexApp';
import router from './router';
import {
  i18n,
  loadLang
} from './locale/i18n'

Vue.config.productionTip = false;

/* eslint-disable no-new */
loadLang.call(this).then(() => {

  Vue.use(ElementUI, {
    i18n: (key, value) => i18n.t(key, value)
  });

  Vue.use(vuescroll); //使用
  new Vue({
    i18n: i18n,
    el: '#app',
    store,
    router,
    components: {
      indexApp
    },
    template: '<indexApp/>'
  });
})