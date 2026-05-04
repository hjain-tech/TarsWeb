/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const dbTable = require('./db').db_tars_web.tApplication;
const Sequelize = require('sequelize');

const Dao = {};

Dao.add = async (params) => {
	return await dbTable.create({
		f_name: params.f_name,
		f_create_person: params.f_create_person,
		f_create_time: params.f_create_time,
		f_update_person: params.f_update_person,
		f_update_time: params.f_update_time
	});
};

Dao.delete = async (id) => {
	return await dbTable.destroy({
		where: {
			f_id: id
		}
	});
};

Dao.getAll = async () => {
	return await dbTable.findAll();
};


Dao.getList = async (name) => {
	const where = {}
	if(name) {
		where.f_name = {
				//syntax breaking changes after V5, should be:
			[Sequelize.Op.like]: `%${name}%`,
		}
		}
	return await dbTable.findAll({ where, order: [['f_name' , 'ASC']]});
};

module.exports = Dao;
