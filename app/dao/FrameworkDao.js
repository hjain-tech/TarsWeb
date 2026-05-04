/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

const {
	tFrameworkKey
} = require('./db').db_tars;
const Sequelize = require('sequelize');
const FrameworkIdDao = {};

FrameworkIdDao.getFrameworkKey = async () => {
	return await tFrameworkKey.findOne({
		raw: true,
		where: {
			key: 'key'
		}
	})
};

FrameworkIdDao.update = async (cuid, priKey) => {
	return await tFrameworkKey.upsert({
		key: 'key',
		cuid: cuid,
		autologin: 1,
		pri_key: priKey,
		update_time: new Date(),
	})
};

FrameworkIdDao.updateAutoLogin = async (autologin) => {
	return await tFrameworkKey.update({
		autologin: autologin,
		update_time: new Date(),
	}, {
		where: {
			key: 'key'
		}
	});

};

module.exports = FrameworkIdDao;