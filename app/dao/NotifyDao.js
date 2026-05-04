/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const {tServerNotifys} = require('./db').db_tars;
const Sequelize = require('sequelize');
const Op = Sequelize.Op;
const Db = require('../dao/db/index')
const NotifyDao = {};


NotifyDao.getServerNotifyList = async (serverIds, curPage, pageSize) => {
	let where = {};
	where.server_id = serverIds || [];
	let options = {
		raw: true,
		where: where,
		order: [['notifytime', 'DESC']]
	};
	if (curPage && pageSize) {
		options.limit = pageSize;
		options.offset = pageSize * (curPage - 1);
	}
	return await tServerNotifys.findAndCountAll(options);
};

NotifyDao.getServerLastNotify = async (server_id) => {
	let where = {};
	where.server_id = server_id;
	let options = {
		where: where,
		order: [['notifytime', 'DESC']]
	};
	options.limit = 1;
	options.offset = 0;
	return await tServerNotifys.findAll(options);
};

module.exports = NotifyDao;