/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const {tNodeInfo} = require('./db').db_tars;
const Sequelize = require('sequelize');
const NodeInfoDao = {};

NodeInfoDao.getNodeInfo = async (endpointIps) => {
	return await tNodeInfo.findAll({
		where: {
			endpoint_ip: endpointIps
		}
	})
};

NodeInfoDao.hasNodeNode = async (nodeName) => {
	return await tNodeInfo.findOne({
		where: {
			node_name: nodeName
		}
	})
};

NodeInfoDao.updateNodeLabel = async (nodeName, label) => {
	return await tNodeInfo.update({
		label: label
	}, {
		where: {
			node_name: nodeName
		}
	})
};

NodeInfoDao.deleteNodeInfo = async (nodeName) => {
	return await tNodeInfo.destroy({
		where: {node_name: nodeName}
	});
};

NodeInfoDao.getNodeList = async () => {
	return await tNodeInfo.findAll({
		attributes: [[Sequelize.literal('distinct `node_name`'), 'node_name']],
	})
};

NodeInfoDao.getNodeInfoList = async (nodeName, curPage, pageSize) => {
	let where = {
		node_name: {
			//$like: '%' + templateName + '%'
			//syntax breaking changes after V5, should be:
			[Sequelize.Op.like]: '%' + nodeName + '%'
		}
	}
	// let where = {};
	let options = {
		raw: true,
		where,
		order: [['node_name', 'DESC']]
	};
	if (curPage && pageSize) {
		options.limit = pageSize;
		options.offset = pageSize * (curPage - 1);
	}
	return await tNodeInfo.findAndCountAll(options);
};


module.exports = NodeInfoDao;