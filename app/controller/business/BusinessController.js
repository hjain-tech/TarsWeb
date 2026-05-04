/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const logger = require('../../../logger');
const Service = require('../../service/business/BusinessService');
const util = require('../../../tools/util');

const Struct = {
	f_id: '',
	f_name: '',
	f_show_name: '',
	f_create_person: '',
	f_create_time: {
		formatter: util.formatTimeStamp
	},
	f_update_person: '',
	f_update_time: {
		formatter: util.formatTimeStamp
	},
	f_order: 1,
};

const Controller = {};

Controller.add = async (ctx) => {
	try {
		let name = ctx.paramsObj.f_name;
		let show_name = ctx.paramsObj.f_show_name;
		let order = ctx.paramsObj.f_order;
		ctx.makeResObj(200, '', util.viewFilter(await Service.add(name, show_name, order, ctx.uid), Struct));
	} catch (e) {
		logger.error('[addBusiness]', e, ctx);
		ctx.makeErrResObj();
	}
};

Controller.delete = async (ctx) => {
	try {
		let id = ctx.paramsObj.f_id;
		await Service.delete(id);
		ctx.makeResObj(200, '', [id]);
	} catch (e) {
		logger.error('[addBusiness]', e, ctx);
		ctx.makeErrResObj();
	}
};

Controller.update = async (ctx) => {
	try {
		let params = ctx.paramsObj;
		ctx.makeResObj(200, '', util.viewFilter(await Service.update(params), Struct));
	} catch (e) {
		logger.error('[updateBusiness]', e, ctx);
		ctx.makeErrResObj();
	}
};

Controller.getList = async (ctx) => {
	try {
		let name = ctx.paramsObj.f_name || '';
		ctx.makeResObj(200, '', util.viewFilter(await Service.getList(name), Struct));
	} catch (e) {
		logger.error('[getBusinessList]', e, ctx);
		ctx.makeErrResObj();
	}
};

module.exports = Controller;