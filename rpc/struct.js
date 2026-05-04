/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const AdminRegProxy = require("./proxy/AdminRegProxy");
const ConfigFProxy = require("./proxy/ConfigFProxy");
const MonitorQueryProxy = require("./proxy/MonitorQueryProxy");
const PatchProxy = require("./proxy/PatchProxy");
// const WebConf = require("../config/webConf");
const {
    RPCStruct
} = require('./service');
const TopologyProxy = require("./topology/TopologyProxy");

module.exports = {

    adminRegStruct: RPCStruct(AdminRegProxy, 'tars'),

    configFStruct: RPCStruct(ConfigFProxy, 'tars'),

    monitorQueryStruct: RPCStruct(MonitorQueryProxy, 'tars'),

    PatchStruct: RPCStruct(PatchProxy, 'tars'),

    topologyStruct: RPCStruct(TopologyProxy, 'tars')
};