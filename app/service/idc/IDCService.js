/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const IDCDao = require('../../dao/IDCDao');
const ServerService = require('../../service/server/ServerService');
const logger = require('../../../logger');
const util = require('../../../tools/util');
const IDCService = {};


IDCService.getIDCGroupList = async (groupName) => {
    return await IDCDao.getIDCGroupList(groupName);
};

IDCService.getIDCGroupDict = async () => {
    return await IDCDao.getIDCGroupDict();
};


IDCService.addIDCGroup = async (params) => {
    return await IDCDao.addIDCGroup(params);
};


IDCService.updateIDCGroup = async (params) => {
    return await IDCDao.updateIDCGroup(params);
};


IDCService.deleteIDCGroup = async (group_id) => {
    return await IDCDao.deleteIDCGroup(group_id);
};


module.exports = IDCService;
