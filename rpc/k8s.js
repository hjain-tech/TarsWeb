/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const {
    RPCClientPrx
} = require('./service');

const client = require("@tars/rpc/protal.js").Communicator.New();
const AdminRegProxy = require("./proxy/AdminRegProxy");
const MonitorQueryProxy = require("./proxy/MonitorQueryProxy");
const TopologyProxy = require("./topology/TopologyProxy");
const EndpointManager = require("./proxy/getservant/lib/getEndpoint");
const WebConf = require('../config/webConf');

client.initialize(WebConf.k8s.client);

let TARS_K8S_PROXY = "";

let registry;

if (process.env.NODE_ENV == "all" && process.env.TARS_K8S_PROXY) {
    TARS_K8S_PROXY = process.env.TARS_K8S_PROXY;
    registry = new EndpointManager("tars.tarsregistry.QueryObj" + TARS_K8S_PROXY).getQueryPrx();
} else {
    registry = new EndpointManager(client.getProperty('locator')).getQueryPrx();
}

module.exports = {
    adminRegPrx: RPCClientPrx(client, AdminRegProxy, 'tars', 'AdminReg', 'tars.tarsAdminRegistry.AdminRegObj'),

    statQueryPrx: RPCClientPrx(client, MonitorQueryProxy, 'tars', 'MonitorQuery', 'tars.tarsquerystat.QueryObj' + TARS_K8S_PROXY),
    propertyQueryPrx: RPCClientPrx(client, MonitorQueryProxy, 'tars', 'MonitorQuery', 'tars.tarsqueryproperty.QueryObj' + TARS_K8S_PROXY),

    topologyPrx: RPCClientPrx(client, TopologyProxy, 'tars', 'Topology', 'tars.tarslog.TopologyObj' + TARS_K8S_PROXY),

    client: client,

    registry: registry
};