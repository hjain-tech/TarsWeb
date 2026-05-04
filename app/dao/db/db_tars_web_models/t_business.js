/**
 * Author: Himanshu Jain
 *
 * TarsWeb - Web Management Platform for TARS Framework
 */
 
/* jshint indent: 1 */

module.exports = function(sequelize, DataTypes) {
	return sequelize.define('t_business', {
		f_id: {
			type: DataTypes.INTEGER(11),
			allowNull: false,
			autoIncrement: true,
			primaryKey: true
		},
		f_name: {
			type: DataTypes.STRING(64),
			allowNull: false,
			defaultValue: ''
		},
		f_show_name: {
			type: DataTypes.STRING(64),
			allowNull: false,
			defaultValue: ''
		},
		f_create_person: {
			type: DataTypes.STRING(64),
			allowNull: false,
			defaultValue: ''
		},
		f_create_time: {
			type: DataTypes.DATE,
			allowNull: false,
			defaultValue: sequelize.literal('CURRENT_TIMESTAMP')
		},
		f_update_person: {
			type: DataTypes.STRING(64),
			allowNull: false,
			defaultValue: ''
		},
		f_update_time: {
			type: DataTypes.DATE,
			allowNull: false,
			defaultValue: sequelize.literal('CURRENT_TIMESTAMP')
		},
		f_order: {
			type: DataTypes.INTEGER(11),
			allowNull: false,
			primaryKey: true,
			defaultValue: 1
		},
	}, {
		tableName: 't_business',
		timestamps: false
	});
};
