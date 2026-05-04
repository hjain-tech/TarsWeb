/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const {tServerPatchs} = require('./db').db_tars;
const {tCodeInterfaceConf, tPatchTask} = require('./db').db_tars_web;

const PatchDao = {}

PatchDao.find = async (where) => {
	return await tServerPatchs.findOne({
		where
	})
},
PatchDao.insertServerPatch = async (params) => {
		return await tServerPatchs.create(params);
	},

PatchDao.insertPatchTask = async (params) => {
	return await tPatchTask.create(params);
},

PatchDao.getServerPatch = async (server, curPage, pageSize) => {
	var opts = {
		order: [
			['id', 'desc']
		],
		where: {
			server: server
		}
	};
	// if (package_type !== undefined) opts.where.package_type = package_type;
	if (curPage && pageSize) {
		Object.assign(opts, {
			limit: pageSize,
			offset: pageSize * (curPage - 1)
		})
	}
	return await tServerPatchs.findAndCountAll(opts);
},

PatchDao.destroyServePatch = async (id) => {
	return await tServerPatchs.destroy({where: {id: id}});
},

PatchDao.setPatchPackageDefault = async ({id, application, module_name}) => {
	await tServerPatchs.update({
		default_version: 0
	}, {
		where: {
			server: application + '.' + module_name,
			default_version: 1,
			// package_type
		}
	});
	return await tServerPatchs.update({
		default_version: 1
	}, {
		where: {id}
	});
},

PatchDao.getServerPatchByPkgName = async (name) => {
	return await tServerPatchs.findOne({
		where: {
			tgz: name
		},
		raw: true
	});
},

PatchDao.getPackageByTaskId = async (taskId) => {
	return await tPatchTask.findOne({
		where: {
			task_id: taskId
		},
		raw: true
	});
},

PatchDao.getCodeInfConf = async (app, module_name) => {
	return await tCodeInterfaceConf.findOne({
		where: {
			server: `${app}.${module_name}`
		},
		raw: true
	});
},

PatchDao.setCodeInfConf = async (params) => {
	return await tCodeInterfaceConf.upsert({
		server: `${params.application}.${params.module_name}`,
		path: params.path
	}, {
		server: `${params.application}.${params.module_name}`
	});
}

module.exports = PatchDao;