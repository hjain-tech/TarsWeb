/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const {tNodeInfo} = require('./db').db_tars;
const {tRegistryInfo} = require('./db').db_tars;

const ResourceDao = {};

ResourceDao.getNodeInfo = async (endpointIps) => {
	return await tNodeInfo.findAll({
		where: {
			endpoint_ip: endpointIps
		}
	})
};

ResourceDao.getRegistryAddress = async () => {
	return await tRegistryInfo.findAll({
		where: {
			servant: 'tars.tarsregistry.QueryObj'
		}
	})
};


module.exports = ResourceDao;