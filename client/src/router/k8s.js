/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

import Vue from 'vue';
import Router from 'vue-router';

Vue.use(Router);

// 重写路由的push方法
const routerPush = Router.prototype.push;
Router.prototype.push = function push(location) {
  return routerPush.call(this, location).catch(error => error)
}
const routerReplace = Router.prototype.replace;
Router.prototype.replace = function replace(location) {
  return routerReplace.call(this, location).catch(error => error)
}

// 服务管理
import Server from '@/k8s/server/index';
import ServerManage from '@/k8s/server/manage';
import HistoryManage from '@/k8s/server/history';
import ServerPublish from '@/k8s/server/publish';
import ServerConfig from '@/k8s/server/config';

// import AlarmConfig from '@/common/alarm';
import AuthManage from '@/common/user-manage';
// import InterfaceDebuger from '@/common/interface-debuger';
import ServerServerMonitor from '@/common/monitor-server';
import ServerPropertyMonitor from '@/common/monitor-property';

// 运维管理
import Operation from '@/k8s/operation/index';
import OperationDeploy from '@/k8s/operation/deploy';
import OperationHistory from '@/k8s/operation/history';
import OperationUndeploy from '@/k8s/operation/undeploy';
import OperationTemplates from '@/k8s/operation/templates';
import OperationImage from '@/k8s/operation/image';
import OperationApplication from '@/k8s/operation/application';
import OperationBusiness from '@/k8s/operation/business';
import OperationNode from '@/k8s/operation/node';
import OperationEvent from '@/k8s/operation/event';
import OperationTfc from '@/k8s/operation/frameworkConfig';

import PluginsManage from '@/common/plugins-manage.vue';
//服务级别插件
import ServerPlugins from '@/common/serverPlugins';
//运维级别插件
import OperationPlugins from '@/common/operationPlugins';
//全局插件
import Plugin from '@/common/plugins.vue';

//市场
import Market from '@/market/market';

const getComponent = (component) => {
    return {
        default: component,
        market: Market,
    }
}

export default new Router({
  routes: [{
      path: '/server',
      name: 'Server',
      components: getComponent(Server),
      children: [{
          path: ':treeid/manage',
          component: ServerManage,
        },
        {
          path: ':treeid/history',
          component: HistoryManage,
        },
        {
          path: ':treeid/publish',
          component: ServerPublish,
        },
        {
          path: ':treeid/config',
          component: ServerConfig,
        },
        {
          path: ':treeid/server-monitor',
          component: ServerServerMonitor,
        },
        {
          path: ':treeid/property-monitor',
          component: ServerPropertyMonitor,
        },
        {
          path: ':treeid/user-manage',
          component: AuthManage,
        },
        {
          path: ':treeid/plugins',
          component: ServerPlugins,
        },
      ],
    },
    {
      path: '/operation',
      name: 'Operation',
      components: getComponent(Operation),
      redirect: '/operation/deploy',
      children: [{
          path: 'deploy',
          component: OperationDeploy,
        },
        {
          path: 'history',
          component: OperationHistory,
        },
        {
          path: 'undeploy',
          component: OperationUndeploy,
        },
        {
          path: 'templates',
          component: OperationTemplates,
        },
        {
          path: 'image',
          component: OperationImage,
        },
        {
          path: 'application',
          component: OperationApplication,
        },
        {
          path: 'business',
          component: OperationBusiness,
        },
        {
          path: 'node',
          component: OperationNode,
        },
        {
          path: 'event',
          component: OperationEvent,
        },
        {
          path: 'tfc',
          component: OperationTfc
        }
      ],
    },
    {
      path: '/market',
      name: 'Market',
      components: getComponent()
    }, {
      path: '/plugins/*',
      name: 'Plugin',
      components: getComponent(Plugin)
    },
    {
      path: '/plugins-manage',
      name: 'PluginManage',
      components: getComponent(PluginsManage)
    },
    {
      path: '*',
      redirect: '/server',
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    return {
      x: 0,
      y: 0
    }
  }
});