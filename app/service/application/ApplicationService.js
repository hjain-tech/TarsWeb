/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const Dao = require('../../dao/ApplicationDao');
const Service = {};

Service.add = async (name, uid) => {
	let obj = {
		f_name: name,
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

Service.getList = async (name) => {
	return await Dao.getList(name);
};

Service.getAll = async () => {
	return await Dao.getAll();
};

module.exports = Service;