/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const logger = require('../../../logger');
const TreeService = require('../../service/server/TreeService');
const _ = require('lodash');

const TreeController = {};

TreeController.listTree = async (ctx) => {
	try {
		const {
			searchKey,
			type
		} = ctx.paramsObj
		if (type && type === '1') {
			await TreeService.setCacheData(1)
		}

		let tree = await TreeService.getTreeNodes(searchKey, ctx.uid, '1');

		ctx.makeResObj(200, '', tree);
	} catch (e) {
		logger.error('[listTree]', e, ctx);
		ctx.makeErrResObj();
	}
};

module.exports = TreeController;