/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

/* jshint indent: 1 */

module.exports = function (sequelize, DataTypes) {
	return sequelize.define('t_framework_key', {
		id: {
			type: DataTypes.INTEGER(11),
			allowNull: false,
			primaryKey: true,
			autoIncrement: true
		},
		key: {
			type: DataTypes.STRING(16),
			allowNull: false,
			unique: 'idx_key',
		},
		cuid: {
			type: DataTypes.STRING(128),
			allowNull: false,
			defaultValue: '',
		},
		pri_key: {
			type: DataTypes.TEXT,
			allowNull: false,
			defaultValue: '',
		},
		autologin: {
			type: DataTypes.INTEGER,
			defaultValue: 1,
			allowNull: true,
		},
		update_time: {
			type: DataTypes.DATE,
			allowNull: false,
			defaultValue: sequelize.literal('CURRENT_TIMESTAMP')
		}
	}, {
		tableName: 't_framework_key',
		timestamps: false
	});
};