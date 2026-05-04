/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const logger = require('../../../logger');
const _ = require('lodash');
const util = require('../../../tools/util');
const AuthService = require('../../service/auth/AuthService');
const authConf = require('../../../config/authConf');
const loginConf = require('../../../config/loginConf');

const AuthController = {};

AuthController.isEnableAuth = async (ctx) => {
	try {
		ctx.makeResObj(200, '', {enableAuth: authConf.enableAuth});
	} catch (e) {
		logger.error('[isEnableAuth]', e, ctx);
		ctx.makeErrResObj();
	}
};

AuthController.userCenter = async(ctx) => {
	logger.info('redirect:', loginConf.userCenterUrl);
	await ctx.redirect(loginConf.userCenterUrl);
}

AuthController.getRoles = async (ctx) => {
	try {
		ctx.makeResObj(200, '', {roles: await AuthService.getRoles(ctx.uid)});
	} catch (e) {
		logger.error('[getRoles]', e, ctx);
		ctx.makeErrResObj();
	}
};

AuthController.isAdmin = async (ctx) => {
	// console.log(ctx);
	try {
		ctx.makeResObj(200, '', {admin: await AuthService.isAdmin(ctx.uid)});
	} catch (e) {
		logger.error('[isAdmin]', e, ctx);
		ctx.makeErrResObj();
	}
};


AuthController.hasAuth = async (ctx) => {
	try {
		let application = ctx.paramsObj.application;
		let serverName = ctx.paramsObj.server_name;
		let role = ctx.paramsObj.role;
		let func = '';
		switch (role) {
			case 'developer':
				func = AuthService.hasDevAuth;
				break;
			case 'operator':
				func = AuthService.hasOpeAuth;
				break;
			default:
				func = AuthService.hasAdminAuth;
				break;
		}
		ctx.makeResObj(200, '', {has_auth: await func(application, serverName, ctx.uid)});
	} catch (e) {
		logger.error('[isEnableAuth]', e, ctx);
		ctx.makeErrResObj();
	}
};

AuthController.getAuthList = async (ctx) => {
	try {
		let application = ctx.paramsObj.application;
		let serverName = ctx.paramsObj.server_name;
		let rst = await AuthService.getAuthList(application, serverName);
		ctx.makeResObj(200, '', rst);
	} catch (e) {
		logger.error('[getUidList]', e, ctx);
		ctx.makeErrResObj();
	}
};

AuthController.updateAuth = async (ctx) => {
	try {
		let application = ctx.paramsObj.application;
		let serverName = ctx.paramsObj.server_name;
		let operator = ctx.paramsObj.operator || '';
		let developer = ctx.paramsObj.developer || '';
		await AuthService.updateAuth(application, serverName, operator, developer);
		ctx.makeResObj(200, '', {});
	} catch (e) {
		logger.error('[getUidList]', e, ctx);
		ctx.makeErrResObj();
	}
};

module.exports = AuthController;