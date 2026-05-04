/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const {tServerGroupRule} = require('./db').db_tars;
const Sequelize = require('sequelize');
const IDCDao = {};

IDCDao.getIDCGroupList = async (groupName) => {
    return await tServerGroupRule.findAll({
        where: {
            group_name: {
                [Sequelize.Op.like]: '%' + groupName + '%'
            }
        }
    });
};

IDCDao.getIDCGroupDict = async () => {
    return await tServerGroupRule.findAll();
};

IDCDao.addIDCGroup = async (params) => {
    return await tServerGroupRule.create({
        group_name: params.group_name,
        group_name_cn: params.group_name_cn,
        ip_order: params.ip_order,
        allow_ip_rule: params.allow_ip_rule,
        denny_ip_rule: params.denny_ip_rule,
        lastuser:params.lastuser
    });
};

IDCDao.updateIDCGroup = async (params) => {
    return await tServerGroupRule.update({
        group_name_cn: params.group_name_cn,
        ip_order: params.ip_order,
        allow_ip_rule: params.allow_ip_rule,
        denny_ip_rule: params.denny_ip_rule,
        lastuser:params.lastuser
    }, {
        where: {
            group_id: params.group_id,
        }
    });
};

IDCDao.deleteIDCGroup = async (group_id) => {
    return await tServerGroupRule.destroy({
        where: {
            group_id: group_id
        }
    });
};

module.exports = IDCDao;




