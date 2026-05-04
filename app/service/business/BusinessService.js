/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const Dao = require('../../dao/BusinessDao');
const Service = {};

Service.add = async (name, show_name, f_order, uid) => {
	let obj = {
		f_name: name,
		f_show_name: show_name,
		f_create_person: uid,
		f_create_time: new Date(),
		f_update_person: uid,
		f_update_time: new Date(),
		f_order: f_order || 1,
	};
	return await Dao.add(obj);
}

Service.delete = async (id) => {
	return await Dao.delete(id);
};

Service.update = async (params) => {
	return await Dao.update(params);
};

Service.getList = async (name) => {
	return await Dao.getList(name);
};


module.exports = Service;