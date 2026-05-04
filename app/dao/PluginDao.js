/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const {
	tPlugin
} = require('./db').db_tars_web;
// const Sequelize = require('sequelize');
const PluginDao = {};

PluginDao.listPlugins = async (type) => {

	// console.log(type);

	if (type) {
		return await tPlugin.findAll({
			raw: true,
			where: {
				f_type: type
			}
		});
	} else {
		return await tPlugin.findAll({
			raw: true,
		});
	}
};

PluginDao.updatePlugin = async (paramsObj) => {
	return await tPlugin.upsert(paramsObj, {
		where: {
			f_obj: paramsObj.f_obj
		}
	})
};

PluginDao.deletePlugin = async (id) => {
	return await tPlugin.destroy({
		where: {
			f_id: id
		}
	});
};


module.exports = PluginDao;