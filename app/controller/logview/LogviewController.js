/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const logger = require('../../../logger');
const LogviewService = require('../../service/logview/LogviewService');
const AuthService = require('../../service/auth/AuthService');
const WebConf = require('../../../config/webConf');
// const util = require('../../../tools/util');
const fs = require('fs-extra');

const LogviewController = {};

LogviewController.getLogFileList = async (ctx) => {
    try {
        const {application, server_name, node_name} = ctx.paramsObj;
        //     logger.error("======getLogFileList:", application, server_name, node_name, ctx.uid);
        if (!await AuthService.hasOpeAuth(application, server_name, ctx.uid)) {
            ctx.makeNotAuthResObj();
        } else {

            let rsp = await LogviewService.getLogFileList(
                application,
                server_name,
                node_name
            );

            ctx.makeResObj(200, '', JSON.stringify(rsp));
        }
    } catch (e) {
        logger.error('[getLogFileList]:', e, ctx);
        console.error(e);
        ctx.makeResObj(500, e.message);
    }
}

LogviewController.getLogData = async (ctx) => {
    try {
        const {application, server_name, node_name, log_file, interface_params} = ctx.paramsObj;
        if (!await AuthService.hasOpeAuth(application, server_name, ctx.uid)) {
            ctx.makeNotAuthResObj();
        } else {
            let rsp = await LogviewService.getLogData(
                application,
                server_name,
                node_name,
                log_file,
                interface_params
            );
            ctx.makeResObj(200, '', JSON.stringify(rsp));
        }
    } catch (e) {
        logger.error('[getLogData]:', e, ctx);
        console.error(e);
        ctx.makeResObj(500, e.message);
    }
}

module.exports = LogviewController;