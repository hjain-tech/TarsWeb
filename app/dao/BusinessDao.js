/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const dbTable = require('./db').db_tars_web.tBusiness;
const Sequelize = require('sequelize');

const Dao = {};

Dao.add = async (params) => {
	return await dbTable.create({
		f_name: params.f_name,
		f_show_name: params.f_show_name,
		f_create_person: params.f_create_person,
		f_create_time: params.f_create_time,
		f_update_person: params.f_update_person,
		f_update_time: params.f_update_time,
		f_order: params.f_order,
	});
};

Dao.delete = async (id) => {
	return await dbTable.destroy({
		where: {
			f_id: id
		}
	});
};

Dao.update = async (params) => {
	return await dbTable.update({
		f_name: params.f_name,
		f_show_name: params.f_show_name,
		f_order: params.f_order,
	}, {
		where: {
			f_id: params.f_id
		}
	});
};

Dao.getById = async (id) => {
	return await dbTable.findOne({
		where: {
			f_id: id,
		}
	});
};

Dao.getList = async (name) => {
	const where = {}
	if(name) {
		where.f_name = {
			[Sequelize.Op.like]: `%${name}%`,
		}
	}
	return await dbTable.findAll({ where, order: [['f_order', 'DESC'], ['f_name', 'ASC']] });
};

module.exports = Dao;
