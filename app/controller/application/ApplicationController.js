/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const logger = require('../../../logger');
const Service = require('../../service/application/ApplicationService');
const util = require('../../../tools/util');

const Struct = {
	f_id: '',
	f_name: '',
	f_create_person: '',
	f_create_time: {
		formatter: util.formatTimeStamp
	},
	f_update_person: '',
	f_update_time: {
		formatter: util.formatTimeStamp
	}
};

const Controller = {};

Controller.add = async (ctx) => {
	try {
		let name = ctx.paramsObj.f_name;
		ctx.makeResObj(200, '', util.viewFilter(await Service.add(name, ctx.uid), Struct));
	} catch (e) {
		logger.error('[addApplication]', e, ctx);
		ctx.makeErrResObj();
	}
};

Controller.delete = async (ctx) => {
	try {
		let id = ctx.paramsObj.f_id;
		await Service.delete(id);
		ctx.makeResObj(200, '', [id]);
	} catch (e) {
		logger.error('[addApplication]', e, ctx);
		ctx.makeErrResObj();
	}
};

Controller.getList = async (ctx) => {
	try {
		let name = ctx.paramsObj.f_name || '';
		ctx.makeResObj(200, '', util.viewFilter(await Service.getList(name), Struct));
	} catch (e) {
		logger.error('[getApplicationList]', e, ctx);
		ctx.makeErrResObj();
	}
};

module.exports = Controller;