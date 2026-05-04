/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const dbTable = require('./db').db_tars.tDockerRegistry;
const Sequelize = require('sequelize');

const Dao = {};

Dao.add = async (params) => {
	return await dbTable.create({
		registry: params.registry,
		username: params.username,
		password: params.password,
		remark: params.remark,
		create_time: new Date(),
		update_time: new Date(),
	});
};

Dao.delete = async (id) => {
	return await dbTable.destroy({
		where: {
			id: id
		}
	});
};

Dao.update = async (params) => {
	return await dbTable.update({
		registry: params.registry || '',
		username: params.username || '',
		password: params.password || '',
		remark: params.remark,
		update_time: new Date(),
	}, {
		where: {
			id: params.id
		}
	});
};

Dao.getList = async () => {

	return await dbTable.findAll({
		raw: true,
	});
};

module.exports = Dao;