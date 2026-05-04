/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */

/* jshint indent: 1 */

module.exports = function (sequelize, DataTypes) {
	return sequelize.define('t_base_image', {
		id: {
			type: DataTypes.INTEGER(11).UNSIGNED,
			allowNull: false,
			primaryKey: true,
			autoIncrement: true
		},
		image: {
			type: DataTypes.STRING(255),
			allowNull: true,
		},
		registryId: {
			type: DataTypes.INTEGER,
			allowNull: true,
		},
		sha: {
			type: DataTypes.STRING(255),
			allowNull: true,
		},
		remark: {
			type: DataTypes.STRING(255),
			allowNull: true
		},
		result: {
			type: DataTypes.TEXT,
			allowNull: true
		},
		create_time: {
			type: DataTypes.DATE,
			allowNull: true
		},
		update_time: {
			type: DataTypes.DATE,
			allowNull: true
		}
	}, {
		tableName: 't_base_image',
		timestamps: false
	});
};