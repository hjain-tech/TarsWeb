/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const ImageDao = require('../../dao/BaseImageDao');
const DockerRegistryDao = require('../../dao/DockerRegistryDao');
const ServerDao = require('../../dao/ServerDao');

const AdminService = require('../../service/admin/AdminService');

const Service = {};

Service.addRegistry = async (registry, username, password, remark) => {
	let obj = {
		registry: registry,
		username: username,
		password: password,
		remark: remark,
	};
	return await DockerRegistryDao.add(obj);
}

Service.deleteRegistry = async (id) => {
	if (await ImageDao.findRegistryId(id)) {
		return false;
	}
	return await DockerRegistryDao.delete(id);
};

Service.updateRegistry = async (params) => {
	return await DockerRegistryDao.update(params);
};

Service.checkRegistry = async (params) => {
	return await DockerRegistryDao.update(params);
};


Service.getRegistryList = async () => {
	return await DockerRegistryDao.getList();
};

////////////////////////////////////////////////////////////////

Service.addImage = async (image, registryId, remark) => {
	let obj = {
		image: image,
		remark: remark,
		registryId: registryId,
	};
	return await ImageDao.add(obj);
}

Service.deleteImage = async (id) => {
	if (await ServerDao.findBaseImageId(id)) {
		return false;
	}
	return await ImageDao.delete(id);
};

Service.updateImage = async (params) => {
	return await ImageDao.update(params);
};

Service.getImageList = async (offset, limit) => {
	return await ImageDao.getList(offset, limit);
};

Service.getImageRegistryList = async () => {
	return await ImageDao.getImageRegistryList();
};

Service.forceDockerLogin = async (nodeName) => {
	return await AdminService.forceDockerLogin(nodeName);
};

Service.checkDockerRegistry = async (registry, userName, password) => {
	return await AdminService.checkDockerRegistry(registry, userName, password);
};

Service.dockerPull = async (baseImageId) => {
	return await AdminService.dockerPull("" + baseImageId);
};


module.exports = Service;