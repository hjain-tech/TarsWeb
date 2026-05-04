/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

import Vue from 'vue';
import App from './logView.vue';

import './plugins/ajax';

Vue.config.productionTip = false;

new Vue({
  el: '#app',
  components: {App},
  template: '<App/>'
});