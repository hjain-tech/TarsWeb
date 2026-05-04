/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const Dao = require('../../dao/BusinessRelationDao');
const Service = {};

Service.add = async (business_name, application_name, uid) => {
	let obj = {
		f_business_name: business_name,
		f_application_name: application_name,
		f_create_person: uid,
		f_create_time: new Date(),
		f_update_person: uid,
		f_update_time: new Date(),
	};
	return await Dao.add(obj);
}

Service.delete = async (id) => {
	return await Dao.delete(id);
};

Service.update = async (params) => {
	return await Dao.update(params);
};

Service.getList = async (business_name, application_name) => {
	return await Dao.getList(business_name, application_name);
};


module.exports = Service;