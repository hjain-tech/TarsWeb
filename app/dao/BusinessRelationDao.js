/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const dbTable = require('./db').db_tars_web.tBusinessApplicationRelation;
const Sequelize = require('sequelize');

const Dao = {};

Dao.add = async (params) => {
	return await dbTable.create({
		f_business_name: params.f_business_name,
		f_application_name: params.f_application_name,
		f_create_person: params.f_create_person,
		f_create_time: params.f_create_time,
		f_update_person: params.f_update_person,
		f_update_time: params.f_update_time,
	});
};

Dao.replace = async (params) => {
	return await dbTable.replace({
		f_business_name: params.f_business_name,
		f_application_name: params.f_application_name,
		f_create_person: params.f_create_person,
		f_create_time: params.f_create_time,
		f_update_person: params.f_update_person,
		f_update_time: params.f_update_time,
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
		f_business_name: params.f_business_name,
		f_application_name: params.f_application_name,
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

Dao.getList = async (business_name, application_name) => {
    const where = {}
    if (business_name) {
        where.f_business_name = {
            [Sequelize.Op.like]: `%${business_name}%`
        }
    }

    if (application_name) {
        where.f_application_name = {
            [Sequelize.Op.like]: `%${application_name}%`
        }
    }
    return await dbTable.findAll({where, order: ["f_business_name", "f_application_name"]});
};

module.exports = Dao;
