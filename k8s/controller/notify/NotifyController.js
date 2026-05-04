/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const logger = require('../../../logger');
const axios = require('axios');
const ServerController = require("../../controller/server/ServerController")
const CommonService = require('../../service/common/CommonService');
const NotifyController = {};
const TemplateService = require("../../service/template/TemplateService")

const queryNotify = async (app, server, page, size) => {
    if (page <= 0) {
        page = 1;
    }
    try {
        let search = {
            query: {
                bool: {
                    must: [{
                        match: {
                            app: app
                        }
                    }]
                }
            },
            sort: [{
                notifyTime: "desc"
            }],
            from: (page - 1) * size,
            size: size
        };
        server && (search.query.bool.must.push({
            match: {
                server: server
            }
        }))

        let esConfig = await TemplateService.getEsConfig();

        let esNodes = Object.keys(esConfig.tars.elk.nodes)[0].split(",");

        let res = await CommonService.request(esConfig.tars.protocol, esNodes[0], `${esConfig.tars.elk.index.notify}/_search`, search);

        return {
            ret: 0,
            msg: res.hits
        };
    } catch (e) {
        logger.error('[queryNotify]', e)
        return {
            ret: -1,
            msg: e.message || e.response.body.error
        };
    }
}

NotifyController.NotifySelect = async (ctx) => {

    let {
        tree_node_id,
        page = 1,
        size = 10
    } = ctx.paramsObj
    try {

        let serverData = ServerController.formatTreeNodeId(tree_node_id);

        let data = await queryNotify(serverData.application, serverData.serverName, page, size)

        if (data.ret === 0) {
            ctx.makeResObj(200, "", data.msg)
        } else {
            ctx.makeResObj(500, data.msg)
        }
    } catch (e) {
        logger.error('[NotifySelect]', e.body ? e.body.message : e, ctx)
        ctx.makeResObj(500, e.body ? e.body.message : e);
    }
}

module.exports = NotifyController;