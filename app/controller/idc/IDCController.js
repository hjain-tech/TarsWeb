/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const logger = require('../../../logger');
const IDCService = require('../../service/idc/IDCService');
const _ = require('lodash');
const util = require('../../../tools/util');

const IDCController = {};
const IDCStruct = {
    group_id: '',
    ip_order: '',
    allow_ip_rule: {
        formatter: (value) => {
            return value == null ? "" : value;
        }
    },
    denny_ip_rule: {
        formatter: (value) => {
            return value == null ? "" : value;
        }
    },
    lastuser: '',
    modify_time: {formatter: util.formatTimeStamp},
    group_name: '',
    group_name_cn: ''
}

IDCController.getIDCGroupList = async (ctx) => {
    try {
        let groupName = ctx.paramsObj.group_name || '';
        ctx.makeResObj(200, '', util.viewFilter(await IDCService.getIDCGroupList(groupName), IDCStruct));
    } catch (e) {
        logger.error('[getIDCGroupList]', e, ctx);
        ctx.makeErrResObj();
    }
};

IDCController.getIDCGroupDict = async (ctx) => {
    try {
        const IDCDictStruct = {group_name: '', group_name_cn: ''}
        ctx.makeResObj(200, '', util.viewFilter(await IDCService.getIDCGroupDict(), IDCDictStruct));
    } catch (e) {
        logger.error('[getIDCGroupList]', e, ctx);
        ctx.makeErrResObj();
    }
};


IDCController.addIDCGroup = async (ctx) => {
    try {
        let params = {
            group_name: ctx.paramsObj.group_name,
            group_name_cn: ctx.paramsObj.group_name_cn,
            ip_order: ctx.paramsObj.ip_order,
            allow_ip_rule: ctx.paramsObj.allowList.join("|"),
            denny_ip_rule: ctx.paramsObj.dennyList.join("|"),
            lastuser: ctx.uid
        }
        ctx.makeResObj(200, '', util.viewFilter(await IDCService.addIDCGroup(params), IDCStruct));
    } catch (e) {
        logger.error('[addIDCGroup]', e, ctx);
        ctx.makeErrResObj();
    }
}

IDCController.deleteIDCGroup = async (ctx) => {
    try {
        let group_id = ctx.paramsObj.group_id;
        await IDCService.deleteIDCGroup(group_id);
        ctx.makeResObj(200, '', [group_id]);
    } catch (e) {
        logger.error('[deleteIDCGroup]', e, ctx);
        ctx.makeErrResObj();
    }
};

IDCController.updateIDCGroup = async (ctx) => {
    try {
        let params = {
            group_id: ctx.paramsObj.group_id,
            group_name: ctx.paramsObj.group_name,
            group_name_cn: ctx.paramsObj.group_name_cn,
            ip_order: ctx.paramsObj.ip_order,
            allow_ip_rule: ctx.paramsObj.allowList.join("|"),
            denny_ip_rule: ctx.paramsObj.dennyList.join("|"),
            lastuser: ctx.uid
        }
        ctx.makeResObj(200, '', util.viewFilter(await IDCService.updateIDCGroup(params), IDCStruct));
    } catch (e) {
        logger.error('[updateIDCGroup]', e, ctx);
        ctx.makeErrResObj();
    }
}


module.exports = IDCController;
