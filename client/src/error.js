/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

import Vue from 'vue';

import ElementUI from 'element-ui';
import "./assets/theme/element-to-let/index.css"

import errorApp from './errorApp';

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

  new Vue({
    i18n: i18n,
    el: '#app',
    components: {
      errorApp
    },
    template: '<errorApp/>'
  });
})